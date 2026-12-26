import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { MultiRegionFailoverLab } from './labs/MultiRegionFailoverLab';

function CelebrityHotKeySvg() {
  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Celebrity hot-key mitigation showing single-shard saturation on Shard 19 versus salted write-sharding across sub-keys and in-process L1 read caching"
    >
      <defs>
        <marker id="hk-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="hk-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Unmitigated Celebrity Key */}
      <rect x="14" y="12" width="398" height="254" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <rect x="14" y="12" width="398" height="32" rx="10" fill="var(--danger-soft)" />
      <text x="213" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Unsharded Celebrity Key (Consistent Hash Fails!)
      </text>

      <rect x="30" y="62" width="142" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="101" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        400k RPS Read
      </text>
      <text x="101" y="104" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        + 12k/s Write on 1 key
      </text>

      {/* 3 Shards on right of Left Panel */}
      <rect x="226" y="56" width="170" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="311" y="76" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shard #18: 8% CPU (idle)
      </text>
      <text x="311" y="91" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        200 vnodes did not help!
      </text>

      <rect x="226" y="112" width="170" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="311" y="135" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Shard #19: 100% CPU ✗
      </text>
      <text x="311" y="153" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        hash("celeb:1") pins here
      </text>

      <rect x="226" y="182" width="170" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="311" y="202" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shard #20: 8% CPU (idle)
      </text>
      <text x="311" y="217" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Cluster appears healthy avg
      </text>

      <line x1="172" y1="91" x2="220" y2="136" stroke="var(--danger)" strokeWidth="2.8" markerEnd="url(#hk-arr-bad)" />

      <rect x="30" y="236" width="366" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="213" y="250" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1 hot key = 1 physical shard limit (vertical ceiling)
      </text>

      {/* Right: L1 Cache + Salted Write-Sharding */}
      <rect x="428" y="12" width="398" height="254" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="428" y="12" width="398" height="32" rx="10" fill="var(--ok-soft)" />
      <text x="627" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Local L1 Read Cache + Salted Write-Sharding
      </text>

      <rect x="444" y="60" width="152" height="72" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="520" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        App Pod L1 Cache
      </text>
      <text x="520" y="99" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        In-process RAM (2 s TTL)
      </text>
      <text x="520" y="116" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Absorbs 99% reads!
      </text>

      <rect x="444" y="148" width="152" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="520" y="170" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Write Salter (0..N-1)
      </text>
      <text x="520" y="187" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        key#0 .. key#15
      </text>
      <text x="520" y="204" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        12k/s ÷ 16 = 750/s each
      </text>

      <rect x="646" y="60" width="164" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="728" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Shard #18: celeb#0..5
      </text>
      <text x="728" y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        22% CPU (balanced)
      </text>

      <rect x="646" y="116" width="164" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="728" y="136" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Shard #19: celeb#6..10
      </text>
      <text x="728" y="151" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        24% CPU (balanced)
      </text>

      <rect x="646" y="172" width="164" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="728" y="192" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Shard #20: celeb#11..15
      </text>
      <text x="728" y="207" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        21% CPU (balanced)
      </text>

      <line x1="596" y1="92" x2="640" y2="82" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#hk-arr-ok)" />
      <line x1="596" y1="178" x2="640" y2="138" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#hk-arr-ok)" />
      <line x1="596" y1="190" x2="640" y2="194" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#hk-arr-ok)" />

      <rect x="444" y="236" width="366" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="627" y="250" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Reads merge N sub-keys on L1 miss (~1/sec per pod)
      </text>
    </svg>
  );
}

function MultiRegionActiveActiveSvg() {
  return (
    <svg
      viewBox="0 0 840 306"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Multi-region Active-Active architecture linking US-East and EU-Central across a 75 millisecond transatlantic link, comparing Last-Write-Wins, Conflict-Free Replicated Data Types, and Spanner regional pinning"
    >
      <defs>
        <marker id="mr-aa-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mr-aa-acc-rev" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 10 1 L 0 5 L 10 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* US-East Region */}
      <rect x="16" y="16" width="270" height="148" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="151" y="39" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Region A: US-East (us-east-1)
      </text>
      <text x="151" y="57" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Local write RTT: 2 ms (in-region)
      </text>
      <rect x="30" y="70" width="242" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="151" y="92" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Write: item_qty = +1 (t=10:00.012)
      </text>
      <rect x="30" y="114" width="242" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="151" y="136" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        Home shard: us_users (local lease)
      </text>

      {/* EU-Central Region */}
      <rect x="554" y="16" width="270" height="148" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="689" y="39" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Region B: EU-Central (eu-central-1)
      </text>
      <text x="689" y="57" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Local write RTT: 2 ms (in-region)
      </text>
      <rect x="568" y="70" width="242" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="689" y="92" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Write: item_qty = +1 (t=10:00.009)
      </text>
      <rect x="568" y="114" width="242" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="689" y="136" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--teal)">
        GDPR EU PII pinned here only!
      </text>

      {/* Transatlantic WAN bidirectional link */}
      <line
        x1="292"
        y1="88"
        x2="548"
        y2="88"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeDasharray="6 3"
        markerStart="url(#mr-aa-acc-rev)"
        markerEnd="url(#mr-aa-acc)"
      />
      {/* Pill routed cleanly ABOVE connector */}
      <rect x="314" y="52" width="212" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="420" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        WAN Async Repl (~75 ms RTT)
      </text>

      {/* Bottom 3 Conflict Resolution Strategy Cards */}
      {[
        {
          title: '1. Last-Write-Wins (LWW)',
          border: 'var(--danger)',
          bg: 'var(--danger-soft)',
          line1: 'Winner: higher wall-clock ts',
          line2: 'Hazard: silent lost updates &',
          line3: 'Network Time Protocol skew!',
        },
        {
          title: '2. CRDTs (Merge Lattice)',
          border: 'var(--teal)',
          bg: 'var(--teal-soft)',
          line1: 'PN-Counter: merge(+1,+1) = +2',
          line2: 'Commutative & coordination-free',
          line3: 'Limit: fixed algebraic types',
        },
        {
          title: '3. Spanner / Regional Pinning',
          border: 'var(--ok)',
          bg: 'var(--ok-soft)',
          line1: 'TrueTime (GPS+Atomic) + Paxos',
          line2: 'Linearizable ACID per home shard',
          line3: 'Cross-region quorum = ~75 ms',
        },
      ].map((card, idx) => {
        const x = 16 + idx * 274;
        return (
          <g key={card.title}>
            <rect x={x} y="182" width="260" height="112" rx="10" fill="var(--bg-elevated)" stroke={card.border} strokeWidth="1.7" />
            <rect x={x} y="182" width="260" height="30" rx="10" fill={card.bg} />
            <text x={x + 130} y="201" textAnchor="middle" fontSize="10.6" fontWeight="700" fill={card.border}>
              {card.title}
            </text>
            <text x={x + 130} y="232" textAnchor="middle" fontSize="9.3" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {card.line1}
            </text>
            <text x={x + 130} y="254" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
              {card.line2}
            </text>
            <text x={x + 130} y="274" textAnchor="middle" fontSize="9.1" fontWeight="600" fill={card.border}>
              {card.line3}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const shardingHotKeysAndMultiRegionTopic: Topic = {
  id: 'sharding-hot-keys-multi-region',
  number: '4.2',
  title: 'Sharding, Hot Partitions & Multi-Region Active-Active',
  summary:
    'Scale storage horizontally with consistent hashing virtual nodes, dodge scatter-gather tail amplification with compound shard keys, survive celebrity hot keys via write-sharding + L1 caches, and run Multi-Region Active-Active safely across CRDTs, Spanner pinning, GDPR residency, and Anycast failovers.',
  status: 'ready',
  sections: [
    {
      id: 'partitioning-consistent-hashing',
      number: '4.2.1',
      title: 'Consistent Hashing (Vnodes), Range Sharding & Scatter–Gather',
      depth: 'concept',
      summary:
        'See why naive modulo hashing shatters caches during resizes, how Virtual Nodes (vnodes) restore uniform balance, and why cross-shard Scatter–Gather amplifies tail latency.',
      prerequisites: ['Chapter 2 (Fan-Out Tail Amplification)', 'Section 4.1 (Caching)'],
      terms: ['Consistent Hashing', 'Virtual Nodes (vnodes)', 'Range Sharding', 'Scatter–Gather'],
      slides: [
        {
          id: 'range-vs-hash-consistent-hashing',
          title: 'Range vs. Hash Sharding & Consistent Hashing with Virtual Nodes',
          subtitle:
            'When scaling a 10-node cluster to 11 nodes, modulo hashing invalidates 91% of keys; Virtual Nodes (vnodes) bound movement to ~9%',
          tag: 'Concept · Partitioning',
          fragments: 2,
          takeaway:
            'Consistent Hashing with 100–256 Virtual Nodes (vnodes) per physical server limits key movement to ~1/(N+1) on resize and shrinks load standard deviation by 1/sqrt(V), while Range Sharding preserves ordered scans at the risk of hot tails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Keys Relocated When Scaling 10 Nodes → 11 Nodes (Lower Is Better)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Naive Modulo: hash(k) % N',
                    sublabel: 'Nearly every key remaps (10/11 = 90.9% cache miss wave)',
                    value: 90.9,
                    displayValue: '90.9% moved',
                    tone: 'danger',
                  },
                  {
                    label: 'Consistent Hash (1 token / node)',
                    sublabel: 'Only 1/11 moves, but severe key-range skew (±40% RAM)',
                    value: 9.1,
                    displayValue: '9.1% (high skew)',
                    tone: 'warn',
                  },
                  {
                    label: 'Consistent Hash (256 vnodes / node)',
                    sublabel: 'Minimal movement + uniform load (σ drops by 1/√256 = 16×)',
                    value: 9.1,
                    displayValue: '9.1% (uniform)',
                    tone: 'ok',
                  },
                  {
                    label: 'Range Sharding (Split 1 hot partition)',
                    sublabel: 'Moves half of 1 split range; preserves ORDER BY scans',
                    value: 4.5,
                    displayValue: '~4.5% (range local)',
                    tone: 'teal',
                  },
                ]}
                footnote="Virtual nodes (Karger et al. 1997; Amazon Dynamo 2007) also let heterogeneous hardware own proportional token counts (e.g., 2× Random Access Memory (RAM) = 512 vnodes) and shrink load standard deviation σ."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="slide-card">
                    <div className="slide-card-title">Consistent Hashing + Vnodes</div>
                    <p style={{ margin: 0, fontSize: '0.84rem' }}>
                      Place each physical node at <code>V = 100–256</code> hashed positions on a <code>[0, 2³²−1]</code>{' '}
                      ring. Adding an 11th server steals tiny slices evenly from all 10 existing peers rather than
                      overloading a single neighbor—critical for Redis/Memcache clusters and Dynamo-style stores.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="slide-card">
                    <div className="slide-card-title">Range Sharding &amp; Append Hotspots</div>
                    <p style={{ margin: 0, fontSize: '0.84rem' }}>
                      Range partitioning (e.g. Spanner, HBase) keeps keys sorted on disk so{' '}
                      <code>WHERE ts BETWEEN t1 AND t2</code> hits 1–2 shards. Beware monotonically increasing keys like{' '}
                      <code>created_at</code>: all new inserts land on the rightmost shard!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In practice, systems like Apache Cassandra and Amazon Dynamo combine <strong>Consistent Hashing</strong>{' '}
                with <strong>vnodes</strong> so rebalancing or replacing a failed node streams small segments from many
                healthy peers in parallel rather than hammering a single adjacent host.
              </p>
            </>
          ),
          terms: ['Consistent Hashing', 'Virtual Nodes (vnodes)', 'Range Sharding'],
          references: [
            {
              label: 'Consistent Hashing and Random Trees',
              authors: 'David Karger et al.',
              venue: 'ACM STOC',
              year: 1997,
              note: 'Original ring hashing formulation proving O(1/N) key movement.',
            },
            {
              label: "Dynamo: Amazon's Highly Available Key-value Store",
              authors: 'Giuseppe DeCandia et al.',
              venue: 'ACM SOSP',
              year: 2007,
              note: 'Introduces virtual nodes (vnodes) for load balancing and heterogeneous cluster capacity.',
            },
          ],
        },
        {
          id: 'compound-keys-and-scatter-gather',
          title: 'Compound Shard Keys & The Scatter–Gather Tail-Latency Trap',
          subtitle:
            'Querying by a non-shard attribute fans out to every partition—magnifying 99th Percentile Latency (P99) via 1 − (1 − p)^k',
          tag: 'Concept · Query Routing',
          takeaway:
            'Co-locate related rows with a compound shard key like (tenant_id, order_id) so queries hit 1 shard; Scatter–Gather across k shards multiplies Input/Output Operations Per Second (IOPS) by k× and collapses P99.',
          visual: (
            <SequenceDiagram
              title="Scatter–Gather Across 32 Shards vs. Compound Shard Key Co-Location"
              actors={[
                { id: 'api', label: 'Orders API', sublabel: 'Gateway' },
                { id: 'router', label: 'Shard Router', sublabel: 'Vitess / Citus' },
                { id: 'fast', label: 'Shards 1..31', sublabel: 'Normal (8 ms)' },
                { id: 'slow', label: 'Shard 27 (P99)', sublabel: 'Garbage Collection (GC)' },
              ]}
              steps={[
                {
                  from: 'api',
                  to: 'router',
                  label: 'GET /orders?tenant=t_9 (sharded ONLY by order_id)',
                  detail: 'Because the table is sharded by order_id, the router has no idea which shard holds tenant t_9.',
                  cost: '0.5 ms',
                },
                {
                  from: 'router',
                  to: 'fast',
                  label: 'Fan-out SELECT to 31 shards in parallel',
                  detail: '31 shards execute the index scan and return mostly empty results in 8 ms—wasting 31× Central Processing Unit (CPU) & Input/Output Operations Per Second (IOPS).',
                  cost: '8 ms',
                },
                {
                  from: 'router',
                  to: 'slow',
                  label: 'Fan-out SELECT to Shard 27 (hits 1% tail!)',
                  detail: 'With k=32 shards and 1% per-shard P99, 1 − 0.99^32 = 27.5% of parent queries hit at least one slow shard!',
                  kind: 'fault',
                  cost: '145 ms!',
                },
                {
                  from: 'router',
                  to: 'api',
                  label: 'FIX: Compound Key (tenant_id, order_id)',
                  detail: 'Shard ONLY by hash(tenant_id) and cluster by order_id inside the shard -> 100% single-shard route in 8 ms!',
                  kind: 'return',
                  cost: '8 ms ✓',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the distinction in compound keys: the <strong>partition/shard key</strong> (<code>tenant_id</code>)
                determines <em>which</em> physical machine owns the row, while the <strong>clustering/sort key</strong> (
                <code>order_id</code>) sorts rows on disk inside that shard.
              </p>
              <Callout kind="production" title="When You Truly Need Cross-Shard Lookups">
                If you must look up an order by <code>order_id</code> alone without knowing <code>tenant_id</code>,
                maintain an asynchronous <strong>Global Secondary Index</strong> (or embed the shard ID inside the
                generated <code>order_id</code> Snowflake/UUID bits!) rather than running Scatter–Gather on hot OLTP
                endpoints.
              </Callout>
            </>
          ),
          terms: ['Scatter–Gather', 'Compound Shard Key', 'Global Secondary Index'],
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Jeffrey Dean & Luiz André Barroso',
              venue: 'Communications of the ACM',
              year: 2013,
              note: 'Quantifies fan-out tail amplification 1 - (1 - p)^k across partitioned backends.',
            },
          ],
        },
      ],
    },
    {
      id: 'celebrity-hot-partitions',
      number: '4.2.2',
      title: 'Taming Celebrity Hot Partitions: Write-Sharding & L1 Read Caches',
      depth: 'mechanism',
      summary:
        'Fix the "Taylor Swift problem" where a single viral entity melts one shard while 99% of the cluster sits idle, using salted write-sharding (key#0..N) and local Level-1 (L1) caches.',
      prerequisites: ['Section 4.2.1 (Consistent Hashing)'],
      terms: ['Hot Partition', 'Write-Sharding', 'L1 Read Cache'],
      slides: [
        {
          id: 'celebrity-hot-key-mitigation',
          title: 'Celebrity Hot Keys: Write-Sharding (key#0..N) + Local L1 Read Cache',
          subtitle:
            'Consistent hashing spreads distinct keys—never single hot Requests Per Second (RPS) keys; scatter writes across N salted sub-keys and serve reads from Level-1 (L1) Random Access Memory (RAM) with a short Time-To-Live (TTL) to protect Central Processing Unit (CPU) pools',
          tag: 'Mechanism · Skew Mitigation',
          fragments: 2,
          takeaway:
            'Absorb viral read skew with a tiny-TTL (1–5 s) in-process Level-1 (L1) cache inside app pods, and spread viral write skew across N salted sub-keys (key#0..N-1) merged lazily on reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CelebrityHotKeySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="slide-card">
                    <div className="slide-card-title">Read Skew: In-Process L1 Cache</div>
                    <p style={{ margin: 0, fontSize: '0.84rem' }}>
                      At <code>400,000 RPS</code> across <code>200</code> app pods, caching a hot celebrity profile in
                      local pod RAM for just <code>2 seconds</code> reduces Redis/DB traffic from{' '}
                      <code>400,000 QPS</code> down to <code>200 / 2 = 100 QPS</code>—a <strong>4,000×</strong> load
                      drop at the cost of 2 s bounded staleness!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="slide-card">
                    <div className="slide-card-title">Write Skew: Salted Write-Sharding</div>
                    <p style={{ margin: 0, fontSize: '0.84rem' }}>
                      If <code>12,000 likes/sec</code> target one post, append a random suffix{' '}
                      <code>post_99#0 .. post_99#15</code> so increments scatter across 16 shards. Readers sum the 16
                      sub-keys (cached in L1!)—paying a small read-merge tax ONLY for flagged hot keys.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Only apply <code>key#0..N</code> salting dynamically to keys whose QPS crosses a hot-key detector
                threshold (e.g., tracked via a lightweight Count–Min Sketch on gateway/cache proxies); applying 16× read
                fan-out to cold keys would waste bandwidth unnecessarily.
              </p>
            </>
          ),
          terms: ['Celebrity Hot Key', 'Write-Sharding', 'Level-1 (L1) Cache', 'Count–Min Sketch'],
        },
        {
          id: 'sharding-check-question',
          title: 'Retrieval Check: Consistent Hashing & Celebrity Hot Keys',
          subtitle: 'Diagnose why virtual nodes fail on single-key hotspots and select the right mitigation',
          tag: 'Check · Section 4.2.2',
          takeaway:
            'Virtual nodes distribute distinct keys uniformly across shards, not traffic to a single key; combine in-process L1 read caching with salted key#0..N write-sharding.',
          visual: (
            <CheckQuestion
              scenario="A social app shards profiles and counters by hash(author_id) across 64 Redis shards with 200 virtual nodes (vnodes) each. During a live broadcast, one celebrity key hits 400,000 reads/sec and 12,000 writes/sec, maxing out Shard #19 Central Processing Unit (CPU) while 63 peers sit at 8% CPU."
              prompt="Why didn't 200 vnodes per shard prevent this bottleneck, and what Level-1 (L1) cache + write-sharding combination mitigates saturation?"
              correctId="d"
              options={[
                {
                  id: 'a',
                  label: 'Increase vnodes from 200 to 2,000 per shard via ring rebalance',
                  detail: 'Adding ten times more virtual nodes splits one celebrity key’s requests evenly across all 64 shards.',
                },
                {
                  id: 'b',
                  label: 'Switch hash(author_id) to monotonic timestamp range sharding',
                  detail: 'Range partitioning keeps each celebrity post contiguous and eliminates single-shard write hotspots.',
                },
                {
                  id: 'c',
                  label: 'Disable caching and route all reads via Scatter-Gather queries',
                  detail: 'Querying all 64 shards in parallel for every request spreads CPU evenly without extra cache RAM.',
                },
                {
                  id: 'd',
                  label: 'Add app-pod L1 read cache + salt writes across key#0..N subkeys',
                  detail: 'Vnodes balance distinct keys, not one hot key; L1 absorbs reads while salted subkeys fan out writes.',
                },
              ]}
              explanation="Consistent hashing (even with 2,000 vnodes) maps one key name deterministically to one primary shard. A short-TTL in-process L1 cache absorbs 99%+ of viral reads in app RAM, while salting writes as key#0..N scatters increments across N shards."
            />
          ),
          notes: (
            <>
              <p>
                Remember the mental boundary: <strong>vnodes</strong> solve <em>multi-key distribution skew</em> and{' '}
                <em>resize churn</em>; <strong>L1 + salted sub-keys</strong> solve <em>single-key traffic skew</em>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'multi-region-active-active',
      number: '4.2.3',
      title: 'Multi-Region Active-Active, GDPR Residency & Safe Failover',
      depth: 'sota',
      summary:
        'Reconcile concurrent cross-region writes via Last-Write-Wins (LWW), Conflict-Free Replicated Data Types (CRDTs), or Spanner regional pinning; enforce GDPR data residency; and evacuate regions without triggering a cold-standby collapse.',
      prerequisites: ['Section 4.1 (Stampede & Leases)', 'Section 4.2.1–4.2.2 (Sharding)'],
      terms: ['Active-Active', 'Last-Write-Wins (LWW)', 'CRDT', 'TrueTime', 'GDPR Pinning', 'BGP Anycast'],
      slides: [
        {
          id: 'multi-region-topologies-conflict-resolution',
          title: 'Multi-Region Active-Active: LWW vs. CRDTs vs. Spanner Pinning',
          subtitle:
            'Cross-ocean Wide Area Network (WAN) Round-Trip Time (RTT) (~75 ms) forces global Atomic, Consistent, Isolated, Durable (ACID) writes to choose between Last-Write-Wins (LWW), Conflict-Free Replicated Data Types (CRDTs), and General Data Protection Regulation (GDPR) Personally Identifiable Information (PII) pinning with Global Positioning System (GPS) clocks',
          tag: 'SOTA · Geo-Distribution',
          fragments: 1,
          takeaway:
            'Never rely on physical-clock Last-Write-Wins (LWW) for financial or inventory counters; use Conflict-Free Replicated Data Types (CRDTs) for mergeable state or Spanner-style regional leaseholder pinning for linearizable ACID writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MultiRegionActiveActiveSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="slide-card">
                  <div className="slide-card-title">When to Use Each Conflict Model</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    <strong>Follow-the-Sun Read Replicas</strong> give fast local reads with single-region writes.{' '}
                    <strong>Active-Active with CRDTs</strong> handles shopping carts, likes, and presence counters with
                    zero cross-Wide Area Network (WAN) blocking. <strong>Spanner / CockroachDB Regional Pinning</strong>{' '}
                    places a user’s Raft/Paxos leaseholder in their home region for 2 ms local{' '}
                    <strong>Atomic, Consistent, Isolated, Durable (ACID)</strong> transactions—paying the ~75 ms WAN
                    quorum RTT only for cross-region transfers.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does Google Spanner’s <strong>TrueTime</strong> matter? By bounding clock uncertainty{' '}
                <code>ε ≈ 1–7 ms</code> using Global Positioning System (GPS) receivers and atomic clocks in every
                datacenter, Spanner orders global transactions strictly (external consistency) without deadlocking on
                unbounded Network Time Protocol (NTP) drift.
              </p>
              <Callout kind="pitfall" title="LWW Silently Drops Concurrent Updates">
                Under Network Time Protocol (NTP) clock skew of just 50 ms, a slightly earlier write in US-East with a
                faster clock can carry a higher timestamp than a subsequent write in EU-Central—silently overwriting user
                changes without raising an error!
              </Callout>
            </>
          ),
          terms: ['Last-Write-Wins (LWW)', 'Conflict-Free Replicated Data Type (CRDT)', 'Spanner', 'TrueTime'],
          references: [
            {
              label: "Spanner: Google's Globally-Distributed Database",
              authors: 'James C. Corbett et al.',
              venue: 'USENIX OSDI',
              year: 2012,
              note: 'Introduces TrueTime bounded clock uncertainty and globally consistent external consistency.',
            },
            {
              label: 'Conflict-Free Replicated Data Types',
              authors: 'Marc Shapiro, Nuno Preguiça, Carlos Baquero, & Marek Zawirski',
              venue: 'Symposium on Self-Stabilizing Systems (SSS)',
              year: 2011,
              note: 'Formalizes state-based and operation-based join-semilattices for coordination-free convergence.',
            },
          ],
        },
        {
          id: 'gdpr-residency-and-failover-surge',
          title: 'GDPR Residency Pinning & Safe DNS / Anycast Failover',
          subtitle:
            'General Data Protection Regulation (GDPR) compliance pins Personally Identifiable Information (PII), while Domain Name System (DNS) / Anycast failover math requires ≥ 50% idle Central Processing Unit (CPU) headroom',
          tag: 'SOTA · Residency & Failover',
          fragments: 1,
          takeaway:
            'Pin European Union (EU) PII to EU shards with regional encryption keys so outages never spill regulated data abroad, and keep per-region utilization ρ₀ ≤ 0.40 with pre-warmed caches to survive 2× evacuation surges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Multi-Region Failover Capacity Math & Cold-Standby Amplification"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. General Data Protection Regulation (GDPR) Residency Pinning',
                    tex: String.raw`\text{shard\_route}(\text{user}) = (\text{home\_region},\; \text{hash}(\text{user\_id})) \;\land\; \text{KMS}_{\text{eu}} \not\subset \text{US}`,
                    note: 'Geo-partitioning ties EU rows to eu-central-1 storage + EU Key Management Service (KMS) keys. During an EU outage, EU PII writes fail-closed or queue locally rather than replicating into US shards!',
                  },
                  {
                    label: '2. 2-Region Active-Active Failover Utilization (N + 1 Rule)',
                    tex: String.raw`\rho_{\text{failover}} = 2 \cdot \rho_0 \;\le\; 0.80 \quad \Longrightarrow \quad \rho_0 \le 0.40 \text{ steady-state}`,
                    note: 'If two regions each run at 65% CPU (ρ₀ = 0.65), losing one region dumps 130% demand onto the survivor (ρ > 1.0 → queueing collapse from Chapter 2!).',
                  },
                  {
                    label: '3. Cold-Cache Miss Amplification Surge',
                    tex: String.raw`\text{QPS}_{\text{DB, failover}} = 2 \cdot \text{RPS}_0 \cdot (1 - H_{\text{failover}}) \quad (\text{vs. } \text{RPS}_0 \cdot (1 - H_0))`,
                    note: 'If a cold standby cache drops hit rate from H₀ = 98% to H_failover = 35%, surviving Database (DB) read Queries Per Second (QPS) explodes by (2 × 0.65) / 0.02 = 65×! Pre-warm hot keys + shed low-priority Requests Per Second (RPS).',
                  },
                  {
                    label: '4. Domain Name System (DNS) Time-To-Live (TTL) vs. Border Gateway Protocol (BGP) Anycast',
                    tex: String.raw`T_{\text{evac}}(\text{DNS}) \ge \text{TTL}_{\text{DNS}} + T_{\text{resolver\_cache}} \quad \text{vs.} \quad T_{\text{evac}}(\text{Anycast}) \approx 1\text{–}5\text{ s}`,
                    note: 'High DNS TTLs (300 s) trap clients on dead regions; BGP Anycast withdraws routes in seconds—requiring pre-provisioned N+1 capacity and progressive load shedding so the surviving region does not buckle.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why Active-Active N+1 Beats Active-Passive Cold Standby
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Idle <strong>Active-Passive Cold Standby</strong> regions rot silently until a 3 AM outage—failing
                    from unexercised Data Definition Language (DDL) or config drift, cold Operating System (OS) page
                    caches and database buffer pools, stale DNS/Transport Layer Security (TLS) state, and frozen
                    connection pools. Continuously serving live traffic in Active-Active regions (with regular failover
                    drills) proves evacuation paths work under real load.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how a <strong>3-region active-active</strong> deployment changes the N+1 headroom economics:
                instead of needing <code>50%</code> spare capacity per region (for 2 regions, <code>ρ₀ ≤ 0.40</code>), a
                3-region fleet only absorbs <code>+50%</code> load per surviving region when one dies—letting steady
                utilization rise safely to <code>ρ₀ ≈ 0.55</code>!
              </p>
            </>
          ),
          terms: ['GDPR', 'Personally Identifiable Information (PII)', 'BGP Anycast', 'N+1 Headroom'],
          references: [
            {
              label: 'The Site Reliability Workbook: Traffic Management & Overload',
              authors: 'Betsy Beyer, Niall Richard Murphy, David K. Rensin, Kent Kawahara, & Stephen Thorne',
              venue: "O'Reilly Media (Google SRE)",
              year: 2018,
              note: 'Analyzes N+1/N+2 regional failover capacity sizing, cold-cache warmup, and progressive traffic draining.',
            },
          ],
        },
        {
          id: 'lab-multi-region-failover',
          title: 'Interactive Lab: Cache Stampede Defense & Multi-Region Failover Surge',
          subtitle:
            'Run Predict -> Observe -> Explain (POE) across Singleflight + Memcache 64-bit leases and Active-Active regional evacuation',
          tag: 'SOTA · Interactive Lab',
          takeaway:
            'Singleflight + Memcache leases collapse hot-key miss storms to 1 DB query; N+1 headroom (≤40% steady CPU), pre-warmed caches, and priority load shedding prevent cascading regional collapse.',
          visual: <MultiRegionFailoverLab />,
          notes: (
            <>
              <p>
                Switch between all four presets and commit a prediction at <strong>Step 0</strong> before stepping
                through the simulation. Notice how Cache Stampedes and Cold-Standby Failovers share the exact same root
                failure physics: an abrupt 10×–65× amplification of origin database Queries Per Second (QPS) pushing
                utilization past <code>ρ = 1.0</code>.
              </p>
            </>
          ),
        },
        {
          id: 'multi-region-check-question',
          title: 'Retrieval Check: Multi-Region Active-Active & Failover Capacity',
          subtitle: 'Verify why under-provisioned Active-Active regions collapse when Anycast shifts traffic instantaneously',
          tag: 'Check · Chapter 4 Synthesis',
          takeaway:
            'Evacuating one of two 65%-utilized regions pushes compute to 130% while cold regional caches multiply DB QPS—requiring ≤40% steady utilization, pre-warmed caches, and load shedding.',
          visual: (
            <CheckQuestion
              scenario="An active-active service runs in US-East and US-West at 65% Central Processing Unit (CPU) utilization each during peak hours, with a 98% Redis hit rate shielding PostgreSQL Database (DB) at 20% CPU. US-East loses power and Border Gateway Protocol (BGP) Anycast shifts 100% of traffic to US-West."
              prompt="Why does US-West collapse within 30 seconds of failover even though its application pods previously ran at only 65% CPU?"
              correctId="c"
              options={[
                {
                  id: 'a',
                  label: 'BGP Anycast drops Transmission Control Protocol connections, causing retries',
                  detail: 'Stateless HTTP clients reconnect once and drop steady traffic by half, keeping US-West under 70% CPU.',
                },
                {
                  id: 'b',
                  label: 'Consistent hashing vnodes stall during US-East ring removal',
                  detail: 'Recomputing ring tokens pauses Redis for 30 seconds until all 64 shards agree on a new leader key.',
                },
                {
                  id: 'c',
                  label: 'Doubling 65% CPU exceeds 100% and cold cache floods DB Queries Per Second',
                  detail: 'Load jumps to 130% compute saturation while displaced sessions miss cache and spike DB query QPS.',
                },
                {
                  id: 'd',
                  label: 'Conflict-Free Replicated Data Types fill memory reconciling EU records',
                  detail: 'Cross-region state lattices expand Random Access Memory exponentially whenever one primary loses power.',
                },
              ]}
              explanation="With two regions at 65% steady-state CPU, shifting 100% of traffic to US-West creates 130% compute demand (ρ = 1.30 > 1.0). Simultaneously, US-East user sessions hit cold keys in US-West's cache, collapsing hit rate and amplifying DB read QPS by an order of magnitude."
            />
          ),
          notes: (
            <>
              <p>
                In Chapter 5 we decouple traffic bursts with asynchronous queues and partitioned logs, and in Chapter 6
                we build the final overload shield for surviving unexpected surges like this: adaptive concurrency
                limits, priority-based load shedding, and AWS-style shuffle-sharded bulkheads that isolate blast radius.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
