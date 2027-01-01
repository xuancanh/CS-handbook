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
import { MultiRegionFailoverLab } from './labs/MultiRegionFailoverLab';

function ConsistentHashRingSvg() {
  // 4-node ring on [0, 2^32 - 1] (4.29B) with 3 keys + inserting N4
  const cx = 636;
  const cy = 148;
  const r = 82;

  const angleToXY = (deg: number, radius = r) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  };

  const nodes = [
    { label: 'N0 @ 1.0B', deg: 84, color: 'var(--accent)', bg: 'var(--accent-soft)' },
    { label: 'N1 @ 2.0B', deg: 168, color: 'var(--teal)', bg: 'var(--teal-soft)' },
    { label: 'N2 @ 3.0B', deg: 252, color: 'var(--ok)', bg: 'var(--ok-soft)' },
    { label: 'N3 @ 4.0B', deg: 336, color: 'var(--purple)', bg: 'var(--purple-soft)' },
  ];

  const keys = [
    { label: 'k1 (0.4B) → N0', deg: 34, tone: 'var(--accent)' },
    { label: 'k2 (1.6B) → N1', deg: 134, tone: 'var(--teal)' },
    { label: 'k3 (2.7B) → N2', deg: 226, tone: 'var(--ok)' },
  ];

  const newNode = angleToXY(201);

  return (
    <svg
      viewBox="0 0 840 282"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive hash(key) modulo N remapping versus a 4-node consistent hashing ring on 0 to 2^32 minus 1"
    >
      {/* Left Panel: Naive Modulo Breakdown */}
      <rect x="14" y="12" width="388" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <rect x="14" y="12" width="388" height="32" rx="10" fill="var(--danger-soft)" />
      <text x="208" y="33" textAnchor="middle" fontSize="11.1" fontWeight="700" fill="var(--danger)">
        A. Naive Modulo: hash(key) mod N (3 → 4 Nodes)
      </text>

      <text x="28" y="64" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Worked Trace for 3 Sample Keys:
      </text>

      {[
        { k: 'k1 (hash = 10)', m3: '10 % 3 = Node 1', m4: '10 % 4 = Node 2', moved: true },
        { k: 'k2 (hash = 14)', m3: '14 % 3 = Node 2', m4: '14 % 4 = Node 2', moved: false },
        { k: 'k3 (hash = 21)', m3: '21 % 3 = Node 0', m4: '21 % 4 = Node 1', moved: true },
      ].map((row, idx) => {
        const y = 76 + idx * 46;
        return (
          <g key={row.k}>
            <rect
              x="28"
              y={y}
              width="360"
              height="38"
              rx="6"
              fill={row.moved ? 'var(--danger-soft)' : 'var(--ok-soft)'}
              stroke={row.moved ? 'var(--danger-border)' : 'var(--ok-border)'}
            />
            <text x="38" y={y + 15} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.k}
            </text>
            <text x="38" y={y + 30} fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              N=3: {row.m3}  →  N=4: {row.m4}
            </text>
            <text
              x="378"
              y={y + 23}
              textAnchor="end"
              fontSize="8.9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={row.moved ? 'var(--danger)' : 'var(--ok)'}
            >
              {row.moved ? 'MOVED ✗' : 'STAYED ✓'}
            </text>
          </g>
        );
      })}

      <rect x="28" y="218" width="360" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="208" y="234" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2/3 keys moved (at N=10→11, 10/11 = 90.9% miss!)
      </text>
      <text x="208" y="249" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Changing N alters almost every key&rsquo;s divisor output
      </text>

      {/* Right Panel: [0, 2^32 - 1] Ring */}
      <rect x="418" y="12" width="408" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <rect x="418" y="12" width="408" height="32" rx="10" fill="var(--ok-soft)" />
      <text x="622" y="33" textAnchor="middle" fontSize="11.1" fontWeight="700" fill="var(--ok)">
        B. Consistent Hashing Ring [0, 2³² − 1] (4 Nodes, 3 Keys)
      </text>

      {/* Circular Ring */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border-strong)" strokeWidth="3" />
      <text x={cx} y={cy - r - 12} textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 / 2³²−1 (wrap)
      </text>
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Clockwise Walk
      </text>
      <text x={cx} y={cy + 11} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Key owns first node ≥ hash(k)
      </text>

      {/* Physical Nodes */}
      {nodes.map((n) => {
        const pt = angleToXY(n.deg);
        const lbl = angleToXY(n.deg, r + 32);
        return (
          <g key={n.label}>
            <circle cx={pt.x} cy={pt.y} r="7.5" fill={n.bg} stroke={n.color} strokeWidth="2.2" />
            <text x={lbl.x} y={lbl.y + 3} textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill={n.color}>
              {n.label}
            </text>
          </g>
        );
      })}

      {/* 3 Keys */}
      {keys.map((k) => {
        const pt = angleToXY(k.deg);
        const lbl = angleToXY(k.deg, r - 24);
        return (
          <g key={k.label}>
            <rect x={pt.x - 4} y={pt.y - 4} width="8" height="8" rx="1.5" fill={k.tone} />
            <text x={lbl.x} y={lbl.y} textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill={k.tone}>
              {k.label}
            </text>
          </g>
        );
      })}

      {/* Optional New Node N4 */}
      <circle cx={newNode.x} cy={newNode.y} r="6.5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" strokeDasharray="3 2" />
      <text x={newNode.x - 54} y={newNode.y + 18} textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        +N4 @ 2.4B (steals only (2.0B, 2.4B])
      </text>

      <rect x="432" y="234" width="380" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="622" y="250" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Adding N4 leaves k1, k2, and k3 untouched — only ~1/N keys move!
      </text>
    </svg>
  );
}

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
          id: 'sharding-consistent-hashing-ring',
          title: 'Horizontal Sharding & Consistent Hashing Ring (Vocabulary Primer)',
          subtitle:
            'Naive hash(key) mod N remaps almost every key on resize; Consistent Hashing maps nodes and keys onto a circular [0, 2^32 - 1] ring',
          tag: 'Foundation · Hash Ring',
          fragments: 2,
          takeaway:
            'Consistent Hashing places servers and keys on a [0, 2^32 - 1] ring so adding or removing 1 node only moves ~1/N of keys, while Virtual Nodes (vnodes) shrink load standard deviation σ by 1/sqrt(V).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ConsistentHashRingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Sharding &amp; Ring Vocabulary (Plain English)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Shard / Partition:</strong> An independent horizontal slice of data (1 of <code>N</code>{' '}
                        database or cache nodes) storing a disjoint subset of keys.
                      </li>
                      <li>
                        <strong>Consistent Hashing:</strong> Hashing both servers and keys onto a circular integer ring{' '}
                        <code>[0, 2³² − 1]</code> (approx. <code>0..4.29B</code>). Each key walks clockwise to the
                        first server it meets—so adding <code>N4 @ 2.4B</code> only steals keys in{' '}
                        <code>(2.0B, 2.4B]</code> from <code>N2</code>, leaving <code>k1, k2, k3</code> untouched!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Virtual Nodes &amp; Load Balance Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Virtual Nodes (vnodes):</strong> Giving each physical server <code>V = 100–256</code>{' '}
                        distinct token positions around the ring instead of 1 position, interleaving small arc slices
                        from every server.
                      </li>
                      <li>
                        <strong>Variance (<MathFormula tex={String.raw`\sigma^2`} />) &amp; Standard Deviation (<MathFormula tex={String.raw`\sigma`} />):</strong>{' '}
                        Measures how unevenly keys or RAM spread across nodes. With <code>V</code> vnodes per server,
                        standard deviation <MathFormula tex={String.raw`\sigma`} /> drops by{' '}
                        <MathFormula tex={String.raw`1/\sqrt{V}`} /> (e.g., <code>256</code> vnodes cuts imbalance{' '}
                        <code>16×</code>!).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of the diagram to see why naive modulo hashing fails in elastic clusters:
              </p>
              <ol>
                <li>
                  <strong>Panel A (<code>hash(key) mod N</code>):</strong> With <code>N = 3</code> nodes, keys with
                  hashes <code>10, 14, 21</code> land on Nodes <code>1, 2, 0</code>. Adding a 4th server changes the
                  divisor to <code>N = 4</code>, shifting them to <code>2, 2, 1</code>—<code>2 out of 3</code> keys
                  move immediately. At <code>N = 10 → 11</code>, <code>10/11 = 90.9%</code> of cache keys miss at once!
                </li>
                <li>
                  <strong>Panel B (<code>[0, 2³² − 1]</code> Ring):</strong> Place 4 nodes at <code>1.0B, 2.0B, 3.0B, 4.0B</code>.
                  Key <code>k1 @ 0.4B</code> walks clockwise to <code>N0</code>; <code>k2 @ 1.6B</code> walks to{' '}
                  <code>N1</code>; <code>k3 @ 2.7B</code> walks to <code>N2</code>. Inserting <code>N4 @ 2.4B</code>{' '}
                  only reassigns keys in <code>(2.0B, 2.4B]</code> from <code>N2</code> to <code>N4</code>—leaving{' '}
                  <code>k1, k2, k3</code> completely undisturbed.
                </li>
              </ol>
              <p>
                With only 1 token per physical node, random hash placement still leaves uneven arc lengths (some nodes
                own 2× more keys). Splitting each server into <code>100–256</code> <strong>vnodes</strong> averages out
                arc lengths and shrinks load standard deviation <code>σ</code> by <code>1/√V</code>.
              </p>
            </>
          ),
          terms: ['Shard / Partition', 'Consistent Hashing', 'Virtual Nodes (vnodes)', 'Standard Deviation (σ)'],
          references: [
            {
              label: 'Consistent Hashing and Random Trees',
              authors: 'David Karger et al.',
              venue: 'ACM STOC',
              year: 1997,
              note: 'Original ring hashing formulation proving O(1/N) key movement.',
            },
          ],
        },
        {
          id: 'range-vs-hash-consistent-hashing',
          title: 'Range vs. Hash Sharding & Consistent Hashing with Virtual Nodes',
          subtitle:
            'When scaling a 10-node cluster to 11 nodes, modulo hashing invalidates 91% of keys; Virtual Nodes (vnodes) bound movement to ~9%',
          tag: 'Concept · Partitioning',
          fragments: 2,
          takeaway:
            'Consistent Hashing with 100–256 Virtual Nodes (vnodes) per physical server limits key movement to ~1/(N+1) on resize and shrinks load standard deviation σ by 1/sqrt(V), while Range Sharding preserves ordered scans at the risk of hot tails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.55rem 0.8rem', borderLeft: '4px solid var(--teal)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Before Reading the Chart:</strong>{' '}
                <strong>Virtual Nodes (vnodes)</strong> assign <code>V</code> ring positions (e.g., <code>256</code>) to
                each physical machine instead of 1; <strong>Load Standard Deviation (σ, sigma)</strong> measures the
                key/RAM skew across machines, shrinking by{' '}
                <MathFormula tex={String.raw`1/\sqrt{V}`} /> (at <code>V = 256</code>, skew drops{' '}
                <code>16×</code>!).
              </div>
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
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Consistent Hashing + Vnodes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Place each physical node at <code>V = 100–256</code> hashed positions on a <code>[0, 2³²−1]</code>{' '}
                      ring. Adding an 11th server steals tiny slices evenly from all 10 existing peers rather than
                      overloading a single neighbor—critical for Redis/Memcache clusters and Dynamo-style stores.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Range Sharding &amp; Append Hotspots
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Range partitioning (e.g., Spanner, HBase) keeps keys sorted on disk so{' '}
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
                Walk through all four rows in the <code>MetricChart</code> from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Naive Modulo (<code>90.9% moved</code>):</strong> Resizing <code>10 → 11</code> nodes flips
                  almost every key&rsquo;s <code>hash(k) % N</code> bucket, causing a cluster-wide cache miss storm and
                  massive backfill traffic.
                </li>
                <li>
                  <strong>Consistent Hash with 1 Token/Node (<code>9.1%</code>, high skew):</strong> Key movement drops
                  tenfold to <code>1/11 = 9.1%</code>, but random placement leaves huge arc disparities (<code>±40%</code>{' '}
                  RAM skew) and forces one neighbor to stream all data when recovering a dead node.
                </li>
                <li>
                  <strong>Consistent Hash with 256 Vnodes/Node (<code>9.1%</code>, uniform):</strong> Same optimal{' '}
                  <code>9.1%</code> movement, while load standard deviation <code>σ</code> shrinks by{' '}
                  <code>1/√256 = 16×</code>. Heterogeneous hosts can simply hold proportional vnodes (e.g., a 2× RAM
                  server owns 512 vnodes), and node recovery streams small segments from many peers in parallel.
                </li>
                <li>
                  <strong>Range Sharding (<code>~4.5%</code> local split):</strong> Splits a single overloaded key range
                  in half and keeps keys sorted for fast <code>ORDER BY</code> or range scans—at the cost of write
                  hotspots on monotonic keys like timestamps or auto-increment IDs.
                </li>
              </ol>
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
                { id: 'slow', label: 'Shard 27', sublabel: '99th Percentile Latency (P99) GC stall' },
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
                  label: 'Fan-out SELECT to Shard 27 (hits 1% P99 tail!)',
                  detail: 'With k = 32 shards and a 1% per-shard 99th Percentile Latency (P99) stall (145 ms), 1 − 0.99^32 = 27.5% of parent queries hit at least one slow shard!',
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
                Walk through the 4-step scatter–gather failure and fix in the sequence diagram:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Missing Shard Key):</strong> Sharding by <code>order_id</code> scatters one
                  tenant&rsquo;s orders across all 32 partitions, so <code>GET /orders?tenant=t_9</code> cannot route to
                  a single node.
                </li>
                <li>
                  <strong>Step 2 (31× Wasted Work):</strong> The router fans out <code>SELECT</code> to 31 healthy shards
                  in parallel, burning <code>31×</code> CPU and disk IOPS just to return mostly empty rows.
                </li>
                <li>
                  <strong>Step 3 (Tail Amplification):</strong> Because the parent gateway waits for the slowest leaf, a
                  <code>1%</code> per-shard <strong>99th Percentile Latency (P99)</strong> Garbage Collection (GC) pause
                  on Shard 27 affects <code>1 − 0.99³² = 27.5%</code> of all user requests!
                </li>
                <li>
                  <strong>Step 4 (Compound Key Fix):</strong> Using a compound key <code>(tenant_id, order_id)</code>{' '}
                  makes <code>tenant_id</code> the <strong>partition/shard key</strong> (deciding <em>which</em> physical
                  machine owns the row) and <code>order_id</code> the <strong>clustering/sort key</strong> (sorting rows
                  inside that shard)—collapsing latency back to a single-shard <code>8 ms</code> lookup.
                </li>
              </ol>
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
          id: 'celebrity-hot-key-vocab',
          title: 'Why Consistent Hashing Melts on One Viral Key (Vocabulary)',
          subtitle:
            'Consistent hashing distributes distinct keys across shards—it cannot split traffic when millions of clients hit the exact same key',
          tag: 'Foundation · Vocabulary',
          fragments: 2,
          takeaway:
            'Consistent hashing maps one viral key to one physical shard regardless of vnode count; protect reads with short-TTL L1 in-process RAM caches and scatter writes across salted key#0..N-1 sub-keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.3rem' }}>
                  Motivating Problem: The Viral Celebrity / World Cup Single-Shard Meltdown
                </div>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Even with <code>256</code> virtual nodes across <code>64</code> shards,{' '}
                  <code>hash("worldcup:final")</code> deterministically produces <strong>one</strong> ring position—so
                  all traffic for that viral key hits <strong>one</strong> physical server while 63 peers sit idle.
                </p>
                <div style={{ fontSize: '0.81rem', color: 'var(--text)', background: 'var(--bg-subtle)', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                  <strong>Worked Small-Number Split:</strong> Suppose a single key receives{' '}
                  <code>200,000 RPS</code> (Requests Per Second) while one shard maxes out at <code>25,000 RPS</code>{' '}
                  (<code>8×</code> overload!). Salting writes across <code>10</code> sub-keys (<code>key#0..key#9</code>)
                  drops per-shard load to <code>200,000 ÷ 10 = 20,000 RPS</code> (<code>80%</code>, safe), while a{' '}
                  <code>2 s</code> <strong>L1 in-process cache</strong> on <code>100</code> app pods turns{' '}
                  <code>200,000 RPS</code> of reads into <code>100 ÷ 2 = 50 QPS</code>!
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Skew &amp; Expiration Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Hot Key / Celebrity Partition:</strong> Single-key traffic skew where one entity (a viral
                        creator, breaking news post, or live match) saturates its owning shard&rsquo;s CPU and network.
                      </li>
                      <li>
                        <strong>Time-To-Live (TTL):</strong> Short expiration window (e.g., <code>1–5 s</code>) inside
                        pod RAM that bounds staleness while shielding remote shards from viral read floods.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Mitigation Vocabulary (Read &amp; Write)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>L1 In-Process Cache:</strong> A small local Random Access Memory (RAM) dictionary inside
                        each app pod (Level 1, ahead of L2 Redis/Memcache) serving viral reads at nanosecond speed.
                      </li>
                      <li>
                        <strong>Write Salting (<code>key#0..N-1</code>):</strong> Appending a random bucket suffix{' '}
                        <code>0..N-1</code> on writes so updates fan out across <code>N</code> shards; readers merge
                        the <code>N</code> sub-keys on L1 miss.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Students often assume virtual nodes prevent all shard hotspots. Vnodes only balance{' '}
                <em>across many distinct keys</em>; they do nothing when traffic concentrates on{' '}
                <em>one single key</em>.
              </p>
              <p>
                Walk through the two halves of the worked <code>200,000 RPS</code> example:
              </p>
              <ul>
                <li>
                  <strong>Read Skew → L1 In-Process Cache:</strong> If 100 app pods each cache the celebrity payload in
                  local process RAM for <code>TTL = 2 s</code>, the Redis shard sees at most{' '}
                  <code>100 pods / 2 s = 50 QPS</code> instead of <code>200,000 QPS</code> (a <code>4,000×</code>{' '}
                  reduction).
                </li>
                <li>
                  <strong>Write Skew → Write Salting (<code>key#0..9</code>):</strong> Caches cannot absorb mutations
                  without losing updates, so appending a random suffix <code>#0..#9</code> turns{' '}
                  <code>200,000 RPS</code> of counter increments into <code>20,000 RPS</code> on 10 different shards.
                  Apply salting selectively using a hot-key detector (such as a Count–Min Sketch) so normal cold keys do
                  not pay a 10× read-merge tax.
                </li>
              </ul>
            </>
          ),
          terms: ['Hot Key / Celebrity Partition', 'Write Salting', 'L1 In-Process Cache', 'Time-To-Live (TTL)'],
        },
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
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Read Skew: Level-1 (L1) In-Process RAM Cache
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Even with <code>200</code> <strong>virtual nodes (vnodes)</strong>, one key still pins Shard #19 at{' '}
                      <code>100%</code> <strong>Central Processing Unit (CPU)</strong>. Caching the viral profile in
                      each app pod&rsquo;s local <strong>Level-1 (L1) Random Access Memory (RAM)</strong> for a{' '}
                      <code>2 s</code> <strong>Time-To-Live (TTL)</strong> turns <code>400,000</code>{' '}
                      <strong>Requests Per Second (RPS)</strong> across <code>200</code> pods into{' '}
                      <code>200 / 2 = 100</code> remote <strong>Queries Per Second (QPS)</strong>—a{' '}
                      <strong>4,000×</strong> drop!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Write Skew: Salted Write-Sharding
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      If <code>12,000 likes/sec</code> target one post, append a random suffix{' '}
                      <code>post_99#0 .. post_99#15</code> so increments scatter across <code>16</code> shards (
                      <code>750 writes/sec</code> each, ~<code>21–24% CPU</code>). Readers sum the 16 sub-keys on L1
                      miss (~1×/sec per pod)—paying the read-merge cost <em>only</em> for flagged hot keys.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of <code>CelebrityHotKeySvg</code> side by side:
              </p>
              <ol>
                <li>
                  <strong>Panel A (Unsharded Celebrity Key):</strong> <code>400,000 RPS</code> of reads plus{' '}
                  <code>12,000/s</code> writes on <code>celeb:1</code> all hash to Shard #19, pinning it at{' '}
                  <code>100% CPU ✗</code> while Shards #18 and #20 sit idle at <code>8% CPU</code>. Notice that adding
                  200 virtual nodes per shard did not help because all traffic shares one key string.
                </li>
                <li>
                  <strong>Panel B (L1 Cache + Salted Write-Sharding):</strong> App pods serve <code>99%</code> of reads
                  from local <strong>L1 RAM</strong> (<code>2 s TTL</code>). Meanwhile, the Write Salter appends{' '}
                  <code>#0..#15</code> so <code>12k/s</code> writes divide evenly to <code>750/s</code> across Shards
                  #18 (<code>celeb#0..5</code>), #19 (<code>celeb#6..10</code>), and #20 (<code>celeb#11..15</code>),
                  bringing all three nodes down to a healthy <code>21–24% CPU</code>.
                </li>
              </ol>
              <p>
                Only activate <code>key#0..N</code> salting dynamically when a key&rsquo;s QPS exceeds a hot-key
                detector threshold (e.g., via a lightweight Count–Min Sketch on cache proxies), so cold keys avoid
                unnecessary 16× read fan-out.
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
                <strong>Why Option D is correct:</strong> Virtual nodes spread <em>distinct keys</em> uniformly around the
                ring, not repeated requests to the <em>same</em> key. Adding a short-TTL in-process <strong>L1 cache</strong>{' '}
                absorbs viral reads locally in app RAM, while salting writes as <code>key#0..N</code> scatters updates
                across multiple physical shards.
              </p>
              <p>
                <strong>Why the distractors fail:</strong> Option A (2,000 vnodes) still hashes one key string to one
                owner shard; Option B (monotonic timestamps) creates an even worse append hotspot on the newest shard;
                and Option C (Scatter–Gather) multiplies cluster read load by <code>64×</code> instead of reducing it.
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
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      When to Use Each Conflict Model
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Follow-the-Sun Read Replicas</strong> give fast local reads with single-region writes.{' '}
                      <strong>Active-Active with Conflict-Free Replicated Data Types (CRDTs)</strong> handles carts,
                      likes, and counters via <strong>PN-Counters</strong> with zero cross-region blocking.{' '}
                      <strong>Spanner / CockroachDB Regional Pinning</strong> places a user&rsquo;s{' '}
                      <strong>Paxos/Raft</strong> leaseholder in their home region for <code>2 ms</code> local{' '}
                      <strong>ACID</strong> writes—paying ~<code>75 ms</code> cross-ocean latency only on cross-region
                      transfers.
                    </p>
                  </div>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Geo-Distribution Terms (Plain English)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>WAN &amp; RTT:</strong> <strong>Wide Area Network</strong> long-haul fiber linking regions;{' '}
                        <strong>Round-Trip Time</strong> (~<code>75 ms</code> US-East ↔ EU-Central).
                      </li>
                      <li>
                        <strong>GDPR &amp; PII:</strong> <strong>General Data Protection Regulation</strong> restricting{' '}
                        <strong>Personally Identifiable Information</strong> (EU user data) to EU shards.
                      </li>
                      <li>
                        <strong>CRDT &amp; PN-Counter:</strong> <strong>Conflict-Free Replicated Data Type</strong>; a{' '}
                        <strong>Positive-Negative Counter</strong> merges per-region increments/decrements commutatively
                        (<code>+1, +1 → +2</code>).
                      </li>
                      <li>
                        <strong>TrueTime, Paxos/Raft &amp; ACID:</strong> <strong>TrueTime</strong> bounds clock drift{' '}
                        (<code>ε ≈ 1–7 ms</code> via GPS + atomic clocks); <strong>Paxos/Raft</strong> elect a majority
                        leaseholder for strict <strong>ACID</strong> (Atomic, Consistent, Isolated, Durable) transactions.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <code>MultiRegionActiveActiveSvg</code> panel-by-panel:
              </p>
              <ol>
                <li>
                  <strong>Top-Left (US-East) &amp; Top-Right (EU-Central):</strong> Both regions accept local writes in{' '}
                  <code>2 ms</code> RTT, while EU <strong>GDPR Personally Identifiable Information (PII)</strong> stays
                  pinned strictly to <code>eu-central-1</code> shards.
                </li>
                <li>
                  <strong>Center Link (WAN Async Replication):</strong> Updates cross the transatlantic{' '}
                  <strong>Wide Area Network (WAN)</strong> in ~<code>75 ms RTT</code>, creating concurrent conflict
                  windows (<code>t = 10:00.012</code> in US-East vs. <code>t = 10:00.009</code> in EU-Central).
                </li>
                <li>
                  <strong>Bottom Card 1 (Last-Write-Wins, LWW):</strong> Picks whichever write has the larger physical
                  clock timestamp—silently dropping concurrent inventory or balance updates!
                </li>
                <li>
                  <strong>Bottom Card 2 (CRDTs — Merge Lattice):</strong> A <strong>PN-Counter</strong> stores separate
                  per-region counts so merging <code>+1</code> from US-East and <code>+1</code> from EU-Central
                  deterministically converges to <code>+2</code> with zero cross-region locks, limited to algebraic types.
                </li>
                <li>
                  <strong>Bottom Card 3 (Spanner / Regional Pinning):</strong> Combines <strong>TrueTime</strong>{' '}
                  (GPS + atomic clocks bounding uncertainty <code>ε ≈ 1–7 ms</code>) with <strong>Paxos/Raft</strong>{' '}
                  quorums to provide linearizable <strong>ACID</strong> transactions per home shard.
                </li>
              </ol>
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
                    note: 'PII = Personally Identifiable Information (user names, emails, addresses). Geo-partitioning ties EU PII rows to eu-central-1 storage + EU Key Management Service (KMS) keys so outages fail-closed locally rather than replicating regulated data into US shards.',
                  },
                  {
                    label: '2. 2-Region Active-Active Failover Utilization (N + 1 Rule)',
                    tex: String.raw`\rho_{\text{failover}} = 2 \cdot \rho_0 \;\le\; 0.80 \quad \Longrightarrow \quad \rho_0 \le 0.40 \text{ steady-state}`,
                    note: 'ρ (rho) = server CPU utilization (arrival rate ÷ capacity). ρ₀ is steady-state baseline utilization; ρ_failover is post-evacuation utilization. If two regions each run at ρ₀ = 0.65 (65% CPU), losing one dumps 130% demand onto the survivor (ρ > 1.0 → queueing collapse!).',
                  },
                  {
                    label: '3. Cold-Cache Miss Amplification Surge',
                    tex: String.raw`\text{QPS}_{\text{DB, failover}} = 2 \cdot \text{RPS}_0 \cdot (1 - H_{\text{failover}}) \quad (\text{vs. } \text{RPS}_0 \cdot (1 - H_0))`,
                    note: 'RPS₀ = steady-state Requests Per Second per healthy region; H₀ = baseline cache hit ratio (e.g., 0.98 = 98%); H_failover = hit ratio right after failover on a cold standby cache (e.g., 0.35 = 35%). Dropping from H₀ = 98% to H_failover = 35% while traffic doubles spikes DB QPS by (2 × 0.65) / 0.02 = 65×!',
                  },
                  {
                    label: '4. Domain Name System (DNS) Time-To-Live (TTL) vs. Border Gateway Protocol (BGP) Anycast',
                    tex: String.raw`T_{\text{evac}}(\text{DNS}) \ge \text{TTL}_{\text{DNS}} + T_{\text{resolver\_cache}} \quad \text{vs.} \quad T_{\text{evac}}(\text{Anycast}) \approx 1\text{–}5\text{ s}`,
                    note: 'High DNS TTLs (300 s) trap clients on dead regions; BGP Anycast withdraws routes in 1–5 s—requiring pre-provisioned N+1 capacity (ρ₀ ≤ 0.40), warm caches, and progressive load shedding.',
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
                Walk through the failover surge arithmetic step-by-step:
              </p>
              <ol>
                <li>
                  <strong>Compute Headroom (<code>2 × ρ₀ ≤ 0.80</code>):</strong> Keeping steady-state utilization at{' '}
                  <code>ρ₀ ≤ 0.40</code> ensures a 2-region evacuation peaks at <code>ρ_failover ≤ 0.80</code> (leaving
                  breathing room before the <code>ρ = 1.0</code> queueing cliff). At <code>ρ₀ = 0.65</code>, doubling
                  traffic pushes demand to <code>1.30</code>—guaranteed collapse.
                </li>
                <li>
                  <strong>Cold-Cache Amplification (<code>65×</code> DB surge):</strong> In steady state at{' '}
                  <code>H₀ = 0.98</code>, only <code>1 − 0.98 = 0.02</code> (2%) of <code>RPS₀</code> reaches the DB. If
                  evacuated sessions hit an empty cache (<code>H_failover = 0.35</code>, so 65% miss) while traffic
                  doubles (<code>2 × RPS₀</code>), surviving DB QPS jumps by{' '}
                  <code>(2 × 0.65) / 0.02 = 1.30 / 0.02 = 65×</code>!
                </li>
                <li>
                  <strong>3-Region Economics:</strong> Moving from 2 regions to 3 active-active regions cuts per-survivor
                  evacuation surge from <code>+100%</code> to <code>+50%</code>, letting steady-state utilization rise
                  safely from <code>ρ₀ ≤ 0.40</code> up to <code>ρ₀ ≈ 0.55</code>.
                </li>
              </ol>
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
                Commit a prediction at <strong>Step 0</strong> before stepping through each of the four presets:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Unprotected Stampede):</strong> Watch <code>10,000 RPS</code> bypass an expired key
                  and overwhelm a <code>2,000 QPS</code> PostgreSQL primary (<code>ρ &gt; 5.0</code>), causing cascading
                  pool exhaustion.
                </li>
                <li>
                  <strong>Preset 2 (Singleflight + Lease):</strong> Notice how per-pod Singleflight shrinks{' '}
                  <code>10,000</code> misses to <code>50</code> pod leaders, and Memcache&rsquo;s 64-bit lease throttles
                  those <code>50</code> down to <code>1</code> DB query while rejecting late stale writes. Try toggling{' '}
                  <strong>XFetch + Jitter</strong> to see probabilistic early refresh smooth even that 1-query dip!
                </li>
                <li>
                  <strong>Preset 3 (Cold Failover Collapse):</strong> See two 65%-utilized regions collapse into{' '}
                  <code>130%</code> compute demand plus a <code>65×</code> cold-cache DB read surge when BGP Anycast
                  evacuates US-East instantaneously.
                </li>
                <li>
                  <strong>Preset 4 (N+1 Headroom + Shedding):</strong> Observe how <code>40%</code> steady-state headroom
                  (<code>ρ = 0.80</code> post-failover), pre-warmed caches (<code>94%</code> hit rate), and priority
                  load shedding keep core traffic within SLO while EU GDPR data remains isolated.
                </li>
              </ul>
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
                <strong>Why Option C is right:</strong> Two compounding mechanisms hit US-West simultaneously—doubling{' '}
                <code>65%</code> app CPU yields <code>130%</code> demand (<code>ρ = 1.30 &gt; 1.0</code>), and displaced
                US-East user sessions miss US-West&rsquo;s cold cache, multiplying database read QPS by an order of
                magnitude.
              </p>
              <p>
                <strong>Why the distractors fail:</strong> Option A claims reconnects cut traffic in half (false—clients
                retry and add load); Option B invents a 30-second consistent-hashing ring freeze; and Option D claims
                CRDTs explode RAM on EU records (EU PII is GDPR-pinned to EU shards, not failing over to US-West).
              </p>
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
