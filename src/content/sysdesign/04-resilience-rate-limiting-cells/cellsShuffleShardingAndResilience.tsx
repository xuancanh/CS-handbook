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

function StaticStabilitySvg() {
  return (
    <svg
      viewBox="0 0 840 274"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of fragile reactive autoscaling recovery that relies on control planes during an Availability Zone outage versus Static Stability with pre-provisioned N+1 capacity and zero control-plane calls"
    >
      <defs>
        <marker id="ss-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ss-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Reactive Recovery (Fragile) */}
      <rect x="14" y="10" width="396" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="212" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Reactive Recovery (Control Plane on Critical Path)
      </text>
      <text x="212" y="49" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Steady-state run hot (80% util) → relies on autoscaler during outage
      </text>

      <rect x="34" y="64" width="118" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="93" y="83" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        AZ-1 Fails
      </text>
      <text x="93" y="98" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        33% capacity lost
      </text>

      <rect x="230" y="64" width="160" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="310" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Control Plane API
      </text>
      <text x="310" y="98" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Autoscaler / K8s / DNS
      </text>

      <line x1="152" y1="86" x2="224" y2="86" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ss-arr-bad)" />
      <text x="188" y="79" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        API flood!
      </text>

      <rect x="34" y="138" width="356" height="74" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="212" y="159" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Control Plane Throttles / Stalls (10–30 min)
      </text>
      <text x="212" y="177" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Every tenant calls Launch/Schedule simultaneously; AZ-2 &amp; AZ-3
      </text>
      <text x="212" y="193" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        jump 80% → 120% load → M/M/1 collapse before new pods boot!
      </text>

      {/* Right: Static Stability */}
      <rect x="430" y="10" width="396" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="628" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Static Stability (Pre-Provisioned AZ Headroom)
      </text>
      <text x="628" y="49" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Data plane recovers locally with ZERO control-plane API calls
      </text>

      {[
        { az: 'AZ-1', status: 'DARK / EVACUATED', util: '0%', bad: true },
        { az: 'AZ-2', status: '45% → 67.5% Load', util: 'Pre-warmed', bad: false },
        { az: 'AZ-3', status: '45% → 67.5% Load', util: 'Pre-warmed', bad: false },
      ].map((z, idx) => {
        const y = 64 + idx * 38;
        return (
          <g key={z.az}>
            <rect
              x="448"
              y={y}
              width="360"
              height="31"
              rx="6"
              fill={z.bad ? 'var(--warn-soft)' : 'var(--ok-soft)'}
              stroke={z.bad ? 'var(--warn)' : 'var(--ok-border)'}
            />
            <text x="462" y={y + 20} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={z.bad ? 'var(--warn)' : 'var(--ok)'}>
              {z.az}
            </text>
            <text x="530" y={y + 20} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
              {z.status}
            </text>
            <text x="794" y={y + 20} textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill={z.bad ? 'var(--warn)' : 'var(--ok)'}>
              {z.util}
            </text>
          </g>
        );
      })}

      <rect x="448" y="182" width="360" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="628" y="202" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cached routes/certs + local LB drain → sub-second failover!
      </text>

      {/* Bottom Invariant */}
      <rect x="14" y="236" width="812" height="30" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="255" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Static Stability Law: Never depend on a control-plane write/scale API to restore a failing data plane
      </text>
    </svg>
  );
}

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
      <text x="566" y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Shuffle Sharding: N = 8 Cells, K = 2/Tenant → C(8, 2) = 28 Shards
      </text>
      <text x="566" y="51" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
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
      <text x="566" y="298" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Blast Radius: 1 / C(8, 2) = 3.6% full outage · 96.4% of shards stay healthy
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
        'Static Stability',
        'Cell-Based Architecture',
        'Shuffle Sharding',
        'Poison Pill',
      ],
      slides: [
        {
          id: 'bulkheads-cells-motivating-primer',
          title: 'Why Multi-AZ Still Fails Globally: Bulkheads & Cell Primer',
          subtitle:
            'Motivating problem and plain-English vocabulary before designing share-nothing Cells and Shuffle Sharding',
          tag: 'Primer · Motivating Problem & Vocabulary',
          fragments: 0,
          takeaway:
            'Multi-AZ deployments isolate hardware and power cuts—not bad config pushes or poison-pill payloads; Bulkheads, Cells, Static Stability, and Shuffle Sharding C(N, K) bound software blast radius.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)', padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Motivating Problem: When 3 Datacenters Still Go Down Together
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Suppose your API runs across three separate datacenters (Multi-AZ). A power cut in one building won’t
                  hurt you—yet one customer sends a malformed <strong>Poison Pill</strong> query that crashes worker
                  memory, or a bad config rollout breaks routing. Because all three datacenters share one control plane
                  and database pool, <strong>100% of customers fail at once</strong>.
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Fault Isolation Vocabulary</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                    <li>
                      <strong>Availability Zone (AZ):</strong> A physically isolated datacenter (separate power,
                      cooling, and network) within a cloud region.
                    </li>
                    <li>
                      <strong>Poison Pill:</strong> A single malformed or pathological request that deterministically
                      crashes or hangs any worker handling it.
                    </li>
                    <li>
                      <strong>Bulkhead:</strong> A watertight barrier (like ship hull compartments) ensuring a breach in
                      one unit cannot sink the rest of the fleet.
                    </li>
                    <li>
                      <strong>Cell:</strong> A self-contained, share-nothing slice of your stack (compute + storage +
                      queues) serving a capped subset of tenants.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Static Stability &amp; Tiny 4-Cell Shuffle Example
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                    <li>
                      <strong>Static Stability:</strong> Surviving an AZ failure using pre-provisioned spare capacity
                      and locally cached routes—making <em>zero</em> control-plane API calls.
                    </li>
                    <li>
                      <strong>Shuffle Sharding <MathFormula tex="C(N, K)" />:</strong> Giving each tenant{' '}
                      <MathFormula tex="K" /> out of <MathFormula tex="N" /> Cells (<MathFormula tex="N" /> choose{' '}
                      <MathFormula tex="K" /> combinations).
                    </li>
                    <li>
                      <strong>Tiny 4-Cell Example (<MathFormula tex="N=4,\; K=2" />):</strong> There are{' '}
                      <MathFormula tex="C(4, 2) = 6" /> pairs (<code>{'{0,1}, {0,2}, {0,3}, {1,2}, {1,3}, {2,3}'}</code>).
                      If Tenant A poisons <code>{'{0,1}'}</code>, Tenant B on <code>{'{0,2}'}</code> fails over to{' '}
                      <code>Cell 2</code>, and only <code>1/6</code> (<code>16.7%</code>) lose both cells!
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Keep this distinction sharp: <strong>Availability Zones (AZs)</strong> protect against physical
              infrastructure faults (power, fiber cuts), whereas <strong>Cells</strong> and{' '}
              <strong>Shuffle Sharding</strong> protect against logical software faults (poison pills, noisy neighbors,
              corrupt configs). Next, we quantify the exact blast radius from shared fleets down to{' '}
              <MathFormula tex="C(8, 2) = 28" /> virtual shards.
            </p>
          ),
        },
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
          id: 'static-stability-az-preprovisioning',
          title: 'Static Stability: Keeping Control Planes Off the Outage Critical Path',
          subtitle:
            'Why reactive autoscaling and dynamic config pushes fail during Availability Zone (AZ) grey failures—and how pre-provisioned capacity recovers locally',
          tag: 'Staff · Static Stability',
          fragments: 2,
          takeaway:
            'A statically stable data plane survives losing an Availability Zone with zero control-plane API calls by pre-provisioning N/(N − 1) spare capacity and caching routing/auth state locally.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.5rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Acronym Key:</strong> <strong>AZ</strong> = Availability Zone (isolated datacenter);{' '}
                  <strong>K8s</strong> = Kubernetes (container scheduler); <strong>VM</strong> = Virtual Machine;{' '}
                  <strong>DNS</strong> = Domain Name System; <strong>LB</strong> = Load Balancer;{' '}
                  <strong>M/M/1</strong> = single-queue latency model where response time spikes exponentially near 100%
                  utilization.
                </div>
              </div>
              <StaticStabilitySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Control Plane vs. Data Plane Independence</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Control planes (autoscalers, Kubernetes schedulers, VM launch APIs, dynamic DNS writers) have lower
                      availability than data planes and suffer <strong>thundering-herd congestion</strong> right when an
                      AZ fails. Data planes must continue serving and draining unhealthy AZs even if the control plane
                      is completely unreachable.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Pre-Provisioned AZ Capacity Math
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Across <MathFormula tex="N" /> equal AZs, losing 1 AZ multiplies survivor load by{' '}
                      <MathFormula tex="\frac{N}{N-1}" /> (<code>1.5×</code> for 3 AZs; <code>2.0×</code> for 2 AZs).
                      Running 3 AZs at <code>&le; 45%–50%</code> steady-state utilization caps post-evacuation load at{' '}
                      <code>67.5%–75%</code>—staying below the M/M/1 tail cliff with <strong>zero</strong> scaling API
                      calls.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Static Stability</strong> (AWS Builders’ Library) is one of the highest-leverage Staff/Principal
                resilience checks. Walk both halves of the diagram:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Reactive Recovery Fails Under Load):</strong> Running at <code>80%</code> utilization
                  means losing <code>AZ-1</code> (33% capacity) immediately drives <code>AZ-2</code> and{' '}
                  <code>AZ-3</code> to <code>80% × 1.5 = 120%</code> load—triggering an <code>M/M/1</code> latency
                  collapse while every tenant floods the Control Plane (<code>Autoscaler / K8s / DNS</code>), stalling
                  new VM/pod launches for 10–30 minutes.
                </li>
                <li>
                  <strong>Panel B (Static Stability Succeeds Locally):</strong> Pre-warming <code>AZ-1..3</code> at{' '}
                  <code>45%</code> steady-state utilization absorbs the <code>1.5×</code> evacuation shift at{' '}
                  <code>67.5%</code> load, while cached routes/certificates and local Load Balancer (LB) health draining
                  shift traffic in under a second with zero control-plane API calls.
                </li>
              </ul>
              <Callout kind="invariant" title="Static Stability Checklist: Cached State & Pre-Warmed Pools">
                Data-plane proxies and cells must hold locally cached routing maps, TLS certificates, and auth/quota
                snapshots with long fallback TTLs (hours, not seconds). If the control plane freezes during an incident,
                stale-but-valid local state keeps existing customers online while passive health checks route around the
                broken AZ.
              </Callout>
            </>
          ),
          terms: ['Static Stability'],
          references: [
            {
              label: 'Static Stability Using Availability Zones',
              authors: 'Amazon Web Services (AWS)',
              venue: "Amazon Builders' Library",
              year: 2020,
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
              <div className="panel-box" style={{ padding: '0.5rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-Canvas Terms:</strong> <strong>Multi-AZ</strong> = running one shared cluster across
                  multiple Availability Zones (survives hardware faults, NOT bad payloads);{' '}
                  <strong><MathFormula tex="C(8, 2)" /></strong> = &ldquo;8 choose 2&rdquo; unordered combinations (
                  <code>(8 × 7) / 2 = 28</code> two-cell virtual shards out of 8 physical cells);{' '}
                  <strong>SHA-256</strong> = Secure Hash Algorithm 256-bit (deterministic hash mapping{' '}
                  <code>tenant_id</code> directly to its <MathFormula tex="K = 2" /> cells without a central lookup DB).
                </div>
              </div>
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
                <strong>Diagram &amp; Derivation Walkthrough:</strong>
              </p>
              <ul>
                <li>
                  <strong>SVG Panel A vs. Panel B:</strong> In a shared global fleet (Panel A), Tenant A’s poison pill
                  crashes every worker across all zones (<code>100%</code> blast radius). Under 8-cell Shuffle Sharding
                  (Panel B), Tenant A crashes only <code>{'{Cell 1, Cell 5}'}</code>; Tenant B on{' '}
                  <code>{'{Cell 1, Cell 3}'}</code> fails over cleanly to healthy <code>Cell 3</code>; and Tenant C on{' '}
                  <code>{'{Cell 2, Cell 6}'}</code> sees zero impact.
                </li>
                <li>
                  <strong>Combinatorial Bounds (Derivation Steps 1–3):</strong> Choosing <MathFormula tex="K = 2" /> from{' '}
                  <MathFormula tex="N = 8" /> creates <MathFormula tex="S = \binom{8}{2} = 28" /> virtual shards (scaling
                  to <MathFormula tex="3.92 \times 10^6" /> at <MathFormula tex="(100, 4)" />). Exact full-outage overlap
                  is <MathFormula tex="1/28 = 3.57\%" />, while{' '}
                  <MathFormula tex="\binom{6}{2}/\binom{8}{2} = 15/28 = 53.6\%" /> share zero cells and{' '}
                  <code>42.8%</code> retain one healthy failover cell.
                </li>
                <li>
                  <strong>Why <MathFormula tex="K \ge 2" /> &amp; Deterministic Hashing Matter:</strong> If{' '}
                  <MathFormula tex="K = 1" />, losing 1 cell causes a 100% outage for its tenants. Using{' '}
                  <code>SHA-256(tenant_id)</code> (or hash-seeded Fisher–Yates) assigns <MathFormula tex="K" /> distinct
                  cells locally with zero centralized lookup state.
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
            <>
              <p>
                If <MathFormula tex="N = 100" /> and <MathFormula tex="K = 4" />,{' '}
                <MathFormula tex="C(100, 4) \approx 3.92 \times 10^6" />—virtually guaranteeing zero full-outage overlap
                across thousands of enterprise tenants.
              </p>
              <ul>
                <li>
                  <strong>Why (C) is correct:</strong> Unordered pairs from 10 cells give{' '}
                  <MathFormula tex="C(10, 2) = (10 \times 9) / 2 = 45" /> virtual shards; only tenants sharing the exact
                  same 2-cell pair lose both cells (<code>1/45 = 2.2%</code>).
                </li>
                <li>
                  <strong>Why (A) fails:</strong> <code>2/10 = 20%</code> counts the fraction of physical cells down,
                  ignoring client failover across each tenant’s remaining healthy cell.
                </li>
                <li>
                  <strong>Why (B) fails:</strong> <code>1/10 = 10%</code> assumes <MathFormula tex="K = 1" /> single-cell
                  fixed partitioning without dual-cell redundancy.
                </li>
                <li>
                  <strong>Why (D) fails:</strong> <code>1/90</code> uses ordered permutations{' '}
                  <MathFormula tex="P(10, 2)" />, double-counting <code>{'{Cell 2, Cell 7}'}</code> and{' '}
                  <code>{'{Cell 7, Cell 2}'}</code> as separate shards even though both cells fail together.
                </li>
              </ul>
            </>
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
        'FMEA (Failure Modes & Effects Analysis)',
        'STAMP / STPA Hazard Analysis',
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
              <div className="panel-box" style={{ padding: '0.5rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-Canvas Terms:</strong> <strong>RLS (Rate Limit Service)</strong> = centralized Redis-backed
                  gRPC quota service checked by Envoy proxies; <strong><code>CRITICAL_PLUS</code></strong> = highest
                  traffic criticality tier (payments/checkout writes); <strong>RPS</strong> = Requests Per Second.
                </div>
              </div>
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
                <strong>Sequence Diagram Walkthrough (Steps 1–4):</strong>
              </p>
              <ol>
                <li>
                  <strong>Step 1 (<code>0.2 ms</code>):</strong> Client sends <code>POST /v1/orders</code> with{' '}
                  <code>tenant_id</code> and <code>CRITICAL_PLUS</code> header to the per-pod Envoy sidecar.
                </li>
                <li>
                  <strong>Step 2 (<code>1 ms</code> normal):</strong> Envoy fires a non-blocking gRPC{' '}
                  <code>ShouldRateLimit</code> check to the global Redis-backed RLS with a strict <code>5 ms</code>{' '}
                  timeout cap.
                </li>
                <li>
                  <strong>Step 3 (<code>5 ms</code> fault cap):</strong> Global Redis stalls past <code>5 ms</code>;
                  Envoy aborts waiting instead of hanging request threads.
                </li>
                <li>
                  <strong>Step 4 (<code>0.01 ms</code> fallback):</strong> Envoy fails open to its in-memory local Token
                  Bucket (e.g., <code>100 RPS/pod</code>), keeping <code>CRITICAL_PLUS</code> traffic flowing.
                </li>
              </ol>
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
          id: 'systematic-hazard-analysis-fmea-stamp',
          title: 'Systematic Hazard Analysis: FMEA vs. STAMP / STPA Checklists',
          subtitle:
            'Combining bottom-up component checklists (FMEA) with top-down control-loop hazard analysis (STAMP/STPA) before incidents occur',
          tag: 'Staff · Hazard Analysis',
          fragments: 2,
          takeaway:
            'Use FMEA to audit single-component failures (timeouts, certs, disks) and STAMP/STPA to catch emergent feedback-loop failures (retry storms, flapping health checks) where every component is healthy in isolation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--teal-border)' }}>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-Canvas Hazard Glossary:</strong>{' '}
                  <strong>FMEA</strong> = <em>Failure Modes &amp; Effects Analysis</em> (bottom-up component audit);{' '}
                  <strong>STAMP / STPA</strong> = <em>Systems-Theoretic Accident Model and Processes / System-Theoretic
                  Process Analysis</em> (top-down control-loop hazard analysis). <strong>Terms:</strong>{' '}
                  <strong>RLS</strong> = Rate Limit Service; <strong>AZ</strong> = Availability Zone;{' '}
                  <strong>P99</strong> = 99th-percentile latency; <strong>14.4× Burn Rate</strong> = multi-window
                  error-budget alert (burns 2% of a 30-day budget in 1 hour); <strong>TLS</strong> = Transport Layer
                  Security certificates; <strong>DNS</strong> = Domain Name System; <strong>TTL</strong> = Time To Live;{' '}
                  <strong>WAL</strong> = database Write-Ahead Log.
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.75rem 0.9rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.45rem' }}>
                  Bottom-Up FMEA Matrix (Component → Failure Mode → Blast Radius → Mitigation)
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                        <th style={{ padding: '0.3rem 0.45rem' }}>Component</th>
                        <th style={{ padding: '0.3rem 0.45rem' }}>Failure Mode</th>
                        <th style={{ padding: '0.3rem 0.45rem' }}>System Effect</th>
                        <th style={{ padding: '0.3rem 0.45rem' }}>Detection</th>
                        <th style={{ padding: '0.3rem 0.45rem' }}>Deterministic Mitigation</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.32rem 0.45rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>Redis RLS</td>
                        <td style={{ padding: '0.32rem 0.45rem' }}>100 ms network stall</td>
                        <td style={{ padding: '0.32rem 0.45rem', color: 'var(--danger)' }}>Proxy worker threads block</td>
                        <td style={{ padding: '0.32rem 0.45rem', fontFamily: 'var(--font-mono)' }}>RLS p99 &gt; 5 ms</td>
                        <td style={{ padding: '0.32rem 0.45rem', color: 'var(--ok)' }}>5 ms timeout + fail-open local bucket</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.32rem 0.45rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>Autoscaler</td>
                        <td style={{ padding: '0.32rem 0.45rem' }}>API 503 on AZ evacuation</td>
                        <td style={{ padding: '0.32rem 0.45rem', color: 'var(--danger)' }}>Surviving AZs saturate</td>
                        <td style={{ padding: '0.32rem 0.45rem', fontFamily: 'var(--font-mono)' }}>Scale lag &gt; 60 s</td>
                        <td style={{ padding: '0.32rem 0.45rem', color: 'var(--ok)' }}>Static stability N+1 pre-provisioning</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.32rem 0.45rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>Cell Router</td>
                        <td style={{ padding: '0.32rem 0.45rem' }}>Corrupt config push</td>
                        <td style={{ padding: '0.32rem 0.45rem', color: 'var(--danger)' }}>100% fleet 5xx outage</td>
                        <td style={{ padding: '0.32rem 0.45rem', fontFamily: 'var(--font-mono)' }}>Canary burn &gt; 14.4×</td>
                        <td style={{ padding: '0.32rem 0.45rem', color: 'var(--ok)' }}>Canary rings + frozen local config</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. FMEA: Component-Level Failure Checklists</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Failure Modes and Effects Analysis (FMEA)</strong> walks every box in your architecture
                      diagram (DB primary, TLS cert, DNS TTL, WAL disk, queue consumer) and scores{' '}
                      <code>Severity × Occurrence × Detection</code>. Ideal for catching missing timeouts, expired certs,
                      and unmonitored single points of failure.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. STAMP / STPA: Control-Loop Feedback Hazards
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>STAMP / STPA</strong> (Leveson) treats outages as <em>unsafe control actions</em> across
                      feedback loops when <strong>no component broke</strong>: (1) shedder acts too late, (2) blind
                      retries amplify load, (3) flapping health checks oscillate traffic, or (4) stale circuit breaker
                      stays open too long. Feed both FMEA &amp; STPA directly into Chaos Game Days!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>FMEA Matrix &amp; STAMP/STPA Control-Loop Walkthrough:</strong>
              </p>
              <ul>
                <li>
                  <strong>Bottom-Up FMEA Matrix (3 Audited Components):</strong> (1) <em>Redis RLS</em> stalls 100 ms →
                  detected via <code>RLS p99 &gt; 5 ms</code> → mitigated by a <code>5 ms</code> timeout + fail-open
                  local bucket; (2) <em>Autoscaler</em> returns 503 during AZ evacuation → detected via{' '}
                  <code>Scale lag &gt; 60 s</code> → mitigated by Static Stability pre-provisioning; (3) <em>Cell
                  Router</em> receives a corrupt config push → caught early by <code>Canary burn &gt; 14.4×</code> →
                  contained by staged canary rings + frozen local routing state.
                </li>
                <li>
                  <strong>Top-Down STAMP/STPA Control Loops (4 Unsafe Control Actions):</strong> Even when every part
                  meets unit spec (TLS, DNS, TTL, WAL all healthy), control loops fail if: (1) load shedder triggers
                  too late, (2) blind retries amplify traffic, (3) flapping health checks oscillate traffic between
                  zones, or (4) a stale circuit breaker stays open after recovery.
                </li>
              </ul>
              <Callout kind="research" title="From Hazard Checklists to Game Day Invariants">
                Every row in your FMEA table and every unsafe control action in your STPA loop review becomes a concrete{' '}
                <strong>Game Day test case</strong>: inject the exact stall, verify telemetry detects it within budget,
                and confirm automated static-stability / shedding guardrails hold without human intervention.
              </Callout>
            </>
          ),
          terms: ['FMEA (Failure Modes & Effects Analysis)', 'STAMP / STPA Hazard Analysis'],
          references: [
            {
              label: 'Engineering a Safer World: Systems Thinking Applied to Safety (STAMP / STPA)',
              authors: 'Leveson, N. G.',
              venue: 'MIT Press',
              year: 2011,
            },
            {
              label: 'Chaos Engineering',
              authors: 'Basiri, A., Behnam, N., de Rooij, R., Hochstein, L., Kosewski, L., Reynolds, J., & Rosenthal, C.',
              venue: 'IEEE Software, 33(3), 35–41',
              year: 2016,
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
            <>
              <p>
                Trace each of the three simultaneous Game Day faults against the options:
              </p>
              <ul>
                <li>
                  <strong>Why (D) is correct:</strong> <code>C(8, 2)</code> Shuffle Sharding bounds Tenant X’s OOM poison
                  pill to <code>1/28 = 3.6%</code> exact-pair overlap; Envoy’s fail-open local Token Bucket absorbs the
                  100 ms Redis stall; and AIMD/CoDel priority shedding drops <code>SHEDDABLE</code> traffic so{' '}
                  <code>CRITICAL_PLUS</code> payments remain ~100% healthy.
                </li>
                <li>
                  <strong>Why (A) fails:</strong> A shared Multi-AZ fleet propagates Tenant X’s OOM globally, a static
                  Circuit Breaker drops payments too, and fail-closed Redis halts all traffic.
                </li>
                <li>
                  <strong>Why (B) fails:</strong> Regional silos lose 33.3% of users to the poison pill, unbounded FIFO
                  stalls payments behind low-priority work, and 3× blind retries across 2 hops trigger a{' '}
                  <code>9×</code> retry storm.
                </li>
                <li>
                  <strong>Why (C) fails:</strong> Fixed Windows allow 2× edge bursts, equal-priority LIFO drops
                  payments randomly alongside logs, and single-cell <MathFormula tex="K = 1" /> mapping removes
                  failover.
                </li>
              </ul>
              <p>
                With Chapter 6 complete, you have finished the core resilience arc—preparing directly for{' '}
                <strong>Chapter 7 (Multi-Tenant SaaS Isolation, API Gateways &amp; Usage Metering / Billing)</strong> and
                the 11 end-to-end Staff/Principal case studies across Chapters 8–10.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
