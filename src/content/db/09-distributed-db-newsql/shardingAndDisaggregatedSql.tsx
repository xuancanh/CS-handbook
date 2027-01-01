import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function PatroniFencingAndK8sSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Patroni and etcd consensus leader lease with Linux watchdog fencing preventing split-brain, alongside Kubernetes StatefulSet and cloud EBS failure boundaries"
    >
      <defs>
        <marker id="ha9_arrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ha9_arrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Patroni / etcd Lease & Watchdog Fencing */}
      <rect x="10" y="8" width="464" height="182" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="242" y="27" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Consensus Lease + Watchdog Fencing (Patroni / CloudNativePG)
      </text>

      {/* etcd quorum */}
      <rect x="148" y="38" width="188" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="242" y="55" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        etcd / K8s Lease Quorum (Raft)
      </text>
      <text x="242" y="69" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        /leader = Pod-0 · TTL = 30s
      </text>

      {/* Partitioned Old Primary */}
      <rect x="24" y="106" width="194" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="121" y="123" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Old Primary (Partitioned!)
      </text>
      <text x="121" y="139" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Renew fails → Watchdog fires!
      </text>
      <text x="121" y="153" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        Demotes RO / reboots BEFORE
      </text>
      <text x="121" y="167" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        TTL expires (zero split-brain!)
      </text>

      {/* New Promoted Standby */}
      <rect x="266" y="106" width="194" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="363" y="123" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Standby → New Primary
      </text>
      <text x="363" y="139" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        CAS /leader = Pod-1 (after TTL)
      </text>
      <text x="363" y="153" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        Sync WAL LSN ≥ old commit
      </text>
      <text x="363" y="167" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        VIP / K8s Service flips to Pod-1
      </text>

      <path d="M 190 78 L 135 104" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#ha9_arrRed)" />
      <path d="M 294 78 L 350 104" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ha9_arrOk)" />

      {/* Right: 4 Cloud / K8s Failure Traps */}
      <rect x="488" y="8" width="322" height="182" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="649" y="27" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        4 Real Cloud &amp; K8s Operator Failure Modes
      </text>
      {[
        { y: 40, t: '1. sync_standby_names Freeze:', d: '1-replica sync stalls writes if replica dies' },
        { y: 76, t: '2. K8s livenessProbe Kill Loop:', d: 'Kills slow-checkpointing primary mid-I/O' },
        { y: 112, t: '3. terminationGracePeriodSeconds:', d: 'SIGKILL < checkpoint_timeout → crash recovery!' },
        { y: 148, t: '4. EBS Burst Credit Exhaustion:', d: 'IOPS throttle starves Raft/WAL fsync → election!' },
      ].map((r) => (
        <g key={r.t}>
          <rect x="502" y={r.y} width="294" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="514" y={r.y + 13} fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            {r.t}
          </text>
          <text x="514" y={r.y + 24} fontSize="7.9" fill="var(--text-secondary)">
            {r.d}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* =========================
   Inline SVG Diagrams (9.1)
   ========================= */

function ThreeTopologiesSvg() {
  return (
    <svg
      viewBox="0 0 800 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Three distributed database topologies: Primary with Read Replicas, Shared-Nothing Sharded SQL, and Disaggregated Compute over Shared Storage"
    >
      {/* Topology 1: Read Replicas */}
      <rect x="8" y="8" width="250" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="133" y="28" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--warn)">
        1. Primary + Read Replicas
      </text>
      <text x="133" y="42" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        PostgreSQL / MySQL Async Streaming
      </text>

      {/* Primary */}
      <rect x="66" y="54" width="134" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="133" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Single Primary (R/W)
      </text>
      <text x="133" y="87" textAnchor="middle" fontSize="8" fill="var(--text-muted)" className="mono">
        Compute + Full Disk
      </text>

      {/* WAL stream arrows */}
      <line x1="104" y1="98" x2="72" y2="128" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
      <line x1="162" y1="98" x2="194" y2="128" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="133" y="117" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--warn)" className="mono">
        Async WAL (lag!)
      </text>

      {/* Replicas */}
      <rect x="22" y="130" width="102" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="73" y="147" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Replica 1 (RO)</text>
      <text x="73" y="161" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)" className="mono">Full Disk Copy</text>

      <rect x="142" y="130" width="102" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="193" y="147" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Replica 2 (RO)</text>
      <text x="193" y="161" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)" className="mono">Full Disk Copy</text>

      <text x="133" y="191" textAnchor="middle" fontSize="8.3" fill="var(--ok)" fontWeight="650">
        ✓ Scales read QPS cheaply
      </text>
      <text x="133" y="207" textAnchor="middle" fontSize="8.3" fill="var(--danger)" fontWeight="650">
        ✗ 1 writer ceiling · stale lag reads
      </text>

      {/* Topology 2: Shared-Nothing Sharded SQL */}
      <rect x="275" y="8" width="250" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="400" y="28" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--accent)">
        2. Shared-Nothing Sharded
      </text>
      <text x="400" y="42" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Vitess · Citus · CockroachDB · Spanner
      </text>

      {/* Router */}
      <rect x="315" y="52" width="170" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="400" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)" className="mono">
        SQL Router / Gateway
      </text>

      {/* Arrows to shards */}
      <line x1="355" y1="78" x2="320" y2="104" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="400" y1="78" x2="400" y2="104" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="445" y1="78" x2="480" y2="104" stroke="var(--accent)" strokeWidth="1.5" />

      {/* 3 Shards */}
      {[
        { x: 287, label: 'Shard 1', range: '[A–H]' },
        { x: 365, label: 'Shard 2', range: '[I–P]' },
        { x: 443, label: 'Shard 3', range: '[Q–Z]' },
      ].map((s) => (
        <g key={s.label}>
          <rect x={s.x} y="106" width="70" height="64" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x={s.x + 35} y="123" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
            {s.label}
          </text>
          <text x={s.x + 35} y="137" textAnchor="middle" fontSize="7.7" fill="var(--accent)" className="mono">
            {s.range}
          </text>
          <rect x={s.x + 6} y="145" width="58" height="19" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x={s.x + 35} y="158" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)" className="mono">
            CPU+NVMe
          </text>
        </g>
      ))}

      <text x="400" y="191" textAnchor="middle" fontSize="8.3" fill="var(--ok)" fontWeight="650">
        ✓ Linear write &amp; storage scaling
      </text>
      <text x="400" y="207" textAnchor="middle" fontSize="8.3" fill="var(--warn)" fontWeight="650">
        △ Cross-shard txns &amp; joins need coord.
      </text>

      {/* Topology 3: Disaggregated Compute & Storage */}
      <rect x="542" y="8" width="250" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="667" y="28" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--purple)">
        3. Disaggregated Cloud SQL
      </text>
      <text x="667" y="42" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Aurora · AlloyDB · Neon · Snowflake
      </text>

      {/* Stateless Compute */}
      <rect x="556" y="54" width="72" height="38" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="592" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">Writer</text>
      <text x="592" y="84" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)" className="mono">Stateless</text>

      <rect x="634" y="54" width="70" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="669" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">RO #1</text>
      <text x="669" y="84" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)" className="mono">Elastic</text>

      <rect x="710" y="54" width="70" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="745" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">RO #2</text>
      <text x="745" y="84" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)" className="mono">Elastic</text>

      {/* High-speed network */}
      <line x1="592" y1="92" x2="592" y2="118" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="669" y1="92" x2="669" y2="118" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="3 2" />
      <line x1="745" y1="92" x2="745" y2="118" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="3 2" />

      {/* Shared Log/Page Storage Layer */}
      <rect x="556" y="120" width="224" height="50" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="668" y="139" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--teal)">
        Shared Distributed Log/Page Store
      </text>
      <text x="668" y="155" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)" className="mono">
        4/6 Multi-AZ Quorum · S3 / Pageserver
      </text>

      <text x="667" y="191" textAnchor="middle" fontSize="8.3" fill="var(--ok)" fontWeight="650">
        ✓ Elastic compute · instant failover
      </text>
      <text x="667" y="207" textAnchor="middle" fontSize="8.3" fill="var(--warn)" fontWeight="650">
        △ Still 1 writer unless sharded on top
      </text>
    </svg>
  );
}

function RangeVsHashSvg() {
  return (
    <svg
      viewBox="0 0 800 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Range Partitioning versus Hash Partitioning showing sequential write hotspot versus broken range scans"
    >
      {/* Left: Range Partitioning */}
      <rect x="8" y="8" width="382" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="199" y="28" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--accent)">
        Range Partitioning (Sorted Key Intervals)
      </text>
      <text x="199" y="43" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Keys stay contiguous — auto-splits when a range exceeds 64–512 MiB
      </text>

      {[
        { x: 22, title: 'Range 1', keys: '[0001..2500]', load: '12% CPU', hot: false },
        { x: 144, title: 'Range 2', keys: '[2501..5000]', load: '14% CPU', hot: false },
        { x: 266, title: 'Range 3 (Tail!)', keys: '[5001..∞]', load: '99% HOTSPOT!', hot: true },
      ].map((r) => (
        <g key={r.title}>
          <rect
            x={r.x}
            y="58"
            width="110"
            height="72"
            rx="7"
            fill={r.hot ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
            stroke={r.hot ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth={r.hot ? '1.8' : '1.3'}
          />
          <text
            x={r.x + 55}
            y="76"
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="750"
            fill={r.hot ? 'var(--danger)' : 'var(--text)'}
          >
            {r.title}
          </text>
          <text x={r.x + 55} y="93" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)" className="mono">
            {r.keys}
          </text>
          <text
            x={r.x + 55}
            y="114"
            textAnchor="middle"
            fontSize="8.2"
            fontWeight="700"
            fill={r.hot ? 'var(--danger)' : 'var(--ok)'}
            className="mono"
          >
            {r.load}
          </text>
        </g>
      ))}

      <rect x="22" y="142" width="354" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="34" y="159" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        ✓ Fast Range Scan: WHERE id BETWEEN 2600..3100 → Range 2 only
      </text>
      <text x="34" y="176" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        ✗ Hotspot Trap: Monotonic SERIAL/timestamp writes hit Range 3!
      </text>
      <text x="34" y="191" fontSize="7.6" fill="var(--text-muted)">
        Fix: UUIDv4, hash prefix (hash(id)%16, id), or (tenant_id, ts).
      </text>

      {/* Right: Hash Partitioning */}
      <rect x="410" y="8" width="382" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="601" y="28" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--teal)">
        Hash Partitioning (Uniform Key Scatter)
      </text>
      <text x="601" y="43" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        shard = hash(key) mod N — spreads writes evenly across shards
      </text>

      {[
        { x: 424, title: 'Shard 0', keys: 'id=5001, 5004...', load: '33% CPU' },
        { x: 546, title: 'Shard 1', keys: 'id=5002, 5005...', load: '34% CPU' },
        { x: 668, title: 'Shard 2', keys: 'id=5003, 5006...', load: '33% CPU' },
      ].map((s) => (
        <g key={s.title}>
          <rect
            x={s.x}
            y="58"
            width="110"
            height="72"
            rx="7"
            fill="var(--teal-soft)"
            stroke="var(--teal)"
            strokeWidth="1.4"
          />
          <text x={s.x + 55} y="76" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--teal)">
            {s.title}
          </text>
          <text x={s.x + 55} y="93" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)" className="mono">
            {s.keys}
          </text>
          <text x={s.x + 55} y="114" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)" className="mono">
            {s.load} (Even!)
          </text>
        </g>
      ))}

      <rect x="424" y="142" width="354" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="436" y="159" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        ✓ Uniform Spread: Sequential keys distribute evenly across shards
      </text>
      <text x="436" y="176" fontSize="8.0" fontWeight="700" fill="var(--danger)">
        ✗ Broken Range Scans: BETWEEN 2600..3100 → queries ALL shards!
      </text>
      <text x="436" y="191" fontSize="7.6" fill="var(--text-muted)">
        Rebalance Trap: mod N moves ~100% keys (Consistent Hashing next!)
      </text>
    </svg>
  );
}

function ConsistentHashRingSvg() {
  return (
    <svg
      viewBox="0 0 800 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Consistent Hashing 0 to 360 degree ring with virtual nodes showing adding Node D moves only 1 over N keys versus naive mod N reshuffling"
    >
      {/* Left: Naive hash(k) mod N */}
      <rect x="8" y="8" width="340" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="178" y="28" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Naive Modulo: hash(k) mod 3 → mod 4
      </text>
      <text x="178" y="43" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Adding 1 node changes the divisor for almost EVERY key!
      </text>

      {[
        { k: 'k=10', from: '10%3 = S1', to: '10%4 = S2', moved: true },
        { k: 'k=11', from: '11%3 = S2', to: '11%4 = S3', moved: true },
        { k: 'k=12', from: '12%3 = S0', to: '12%4 = S0', moved: false },
        { k: 'k=13', from: '13%3 = S1', to: '13%4 = S1', moved: false },
        { k: 'k=14', from: '14%3 = S2', to: '14%4 = S2', moved: false },
        { k: 'k=15', from: '15%3 = S0', to: '15%4 = S3', moved: true },
        { k: 'k=16', from: '16%3 = S1', to: '16%4 = S0', moved: true },
      ].map((r, i) => (
        <g key={r.k}>
          <rect
            x="22"
            y={54 + i * 17}
            width="312"
            height="14.5"
            rx="3"
            fill={r.moved ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
          />
          <text x="30" y={64 + i * 17} fontSize="7.7" fontWeight="700" fill="var(--text)" className="mono">
            {r.k}
          </text>
          <text x="95" y={64 + i * 17} fontSize="7.6" fill="var(--text-secondary)" className="mono">
            {r.from} → {r.to}
          </text>
          <text
            x="326"
            y={64 + i * 17}
            textAnchor="end"
            fontSize="7.5"
            fontWeight="700"
            fill={r.moved ? 'var(--danger)' : 'var(--ok)'}
            className="mono"
          >
            {r.moved ? 'MOVED!' : 'stay'}
          </text>
        </g>
      ))}
      <text x="178" y="185" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--danger)" className="mono">
        Result: ~75%–100% of terabytes reshuffle across network!
      </text>

      {/* Right: Consistent Hash Ring (0..360 deg) */}
      <rect x="364" y="8" width="428" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="578" y="28" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Consistent Hashing Ring (0°–360° + Virtual Nodes)
      </text>
      <text x="578" y="43" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Keys walk clockwise to first virtual node (vnode); adding Node D moves ~1/N!
      </text>

      {/* Ring circle */}
      <circle cx="485" cy="112" r="54" fill="none" stroke="var(--border-strong)" strokeWidth="3" />
      {/* Node markers on ring */}
      {[
        { angle: -90, label: 'A₁', color: 'var(--accent)' },
        { angle: -30, label: 'B₁', color: 'var(--teal)' },
        { angle: 30, label: 'C₁', color: 'var(--purple)' },
        { angle: 90, label: 'A₂', color: 'var(--accent)' },
        { angle: 150, label: 'B₂', color: 'var(--teal)' },
        { angle: 210, label: 'C₂', color: 'var(--purple)' },
      ].map((n) => {
        const rad = (n.angle * Math.PI) / 180;
        const cx = 485 + 54 * Math.cos(rad);
        const cy = 112 + 54 * Math.sin(rad);
        const lx = 485 + 70 * Math.cos(rad);
        const ly = 112 + 70 * Math.sin(rad) + 3;
        return (
          <g key={n.label}>
            <circle cx={cx} cy={cy} r="5.5" fill={n.color} />
            <text x={lx} y={ly} textAnchor="middle" fontSize="8.2" fontWeight="750" fill={n.color} className="mono">
              {n.label}
            </text>
          </g>
        );
      })}
      {/* New Node D inserted at 0 deg */}
      <circle cx="539" cy="112" r="6.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="556" y="115" fontSize="8.6" fontWeight="800" fill="var(--ok)" className="mono">
        +D₁
      </text>

      {/* Explanation panel on right of ring */}
      <rect x="578" y="56" width="200" height="106" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="590" y="74" fontSize="8.4" fontWeight="750" fill="var(--ok)">
        Adding Node D (3 → 4 nodes):
      </text>
      <text x="590" y="91" fontSize="7.8" fill="var(--text-secondary)">
        • D₁ only steals arc (B₁..D₁] from C₁
      </text>
      <text x="590" y="106" fontSize="7.8" fill="var(--text-secondary)">
        • A, B, C keep 75% of keys untouched!
      </text>
      <text x="590" y="124" fontSize="7.8" fontWeight="700" fill="var(--accent)">
        Why Virtual Nodes (vnodes)?
      </text>
      <text x="590" y="139" fontSize="7.5" fill="var(--text-muted)">
        100+ vnodes/server smooth random
      </text>
      <text x="590" y="152" fontSize="7.5" fill="var(--text-muted)">
        arc gaps → even RAM/CPU balance!
      </text>
      <text x="578" y="185" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--ok)" className="mono">
        Result: Only 1/N (25%) of keys migrate!
      </text>
    </svg>
  );
}

function RaftQuorumElectionSvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="3-node Raft election walkthrough showing Term 1 commit on N1 and N2, N1 crash, and Term 2 election rejecting stale N3 via Log Matching"
    >
      {/* Left: Term 1 Commit */}
      <rect x="8" y="8" width="382" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="199" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--accent)">
        Term 1: N1 Commits [x=5] on Majority Quorum (2/3)
      </text>

      {[
        { y: 40, name: 'N1 ★ Leader (T1)', log: '[1:a=1] [1:b=2] [1:x=5] ✓', tone: 'ok' },
        { y: 86, name: 'N2 Follower', log: '[1:a=1] [1:b=2] [1:x=5] ACK', tone: 'ok' },
        { y: 132, name: 'N3 Follower (lagging)', log: '[1:a=1] [1:b=2]  (missing x=5)', tone: 'warn' },
      ].map((n) => (
        <g key={n.name}>
          <rect x="22" y={n.y} width="354" height="36" rx="6" fill="var(--bg-elevated)" stroke={`var(--${n.tone})`} />
          <text x="34" y={n.y + 15} fontSize="8.4" fontWeight="750" fill={`var(--${n.tone})`}>
            {n.name}
          </text>
          <text x="34" y={n.y + 29} fontSize="8" fill="var(--text)" className="mono">
            Log: {n.log}
          </text>
        </g>
      ))}
      <text x="199" y="182" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)" className="mono">
        Quorum {'{N1, N2}'} fsyncs x=5 → client ACK! N3 missed it.
      </text>

      {/* Right: N1 Crashes -> Term 2 Election */}
      <rect x="410" y="8" width="382" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="601" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        N1 Crashes → Term 2 Election Rejects Stale N3!
      </text>

      <rect x="424" y="40" width="354" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="436" y="55" fontSize="8.4" fontWeight="750" fill="var(--danger)">
        N1 (OFFLINE / CRASHED)
      </text>
      <text x="436" y="69" fontSize="7.8" fill="var(--text-muted)" className="mono">
        Cannot vote; Term 1 lease expires → N2 &amp; N3 start Term 2
      </text>

      <rect x="424" y="86" width="354" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="101" fontSize="8.4" fontWeight="750" fill="var(--ok)">
        N2 Candidate (idx=3, term=1) → WINS TERM 2! ★
      </text>
      <text x="436" y="115" fontSize="7.8" fill="var(--text)" className="mono">
        N3 grants vote to N2 (N2 log idx 3 ≥ N3 idx 2) → x=5 preserved!
      </text>

      <rect x="424" y="132" width="354" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="436" y="147" fontSize="8.4" fontWeight="750" fill="var(--warn)">
        If Stale N3 (idx=2) Runs First → REJECTED by N2!
      </text>
      <text x="436" y="161" fontSize="7.8" fill="var(--text-secondary)" className="mono">
        Log Matching Rule: N2 denies RequestVote because idx 2 &lt; 3!
      </text>

      <text x="601" y="182" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)" className="mono">
        Any 2 majorities overlap (N2) ⇒ committed x=5 is NEVER lost!
      </text>
    </svg>
  );
}

function MultiRaftConsensusSvg() {
  return (
    <svg
      viewBox="0 0 800 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Multi-Raft / Multi-Paxos replication showing independent 3-node consensus groups per shard across 3 nodes so leaders balance evenly"
    >
      <rect x="10" y="8" width="780" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="400" y="28" textAnchor="middle" fontSize="11.6" fontWeight="750" fill="var(--text)">
        Multi-Raft / Multi-Paxos: One Independent Consensus Group Per Shard (Range)
      </text>
      <text x="400" y="43" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Each shard replicates its WAL via a majority quorum (2 of 3) — surviving any 1 node crash with ZERO committed data loss
      </text>

      {/* 3 Physical Nodes */}
      {[
        {
          x: 28,
          node: 'Node 1 (AZ-a)',
          ranges: [
            { name: 'Range A [0..100]', role: 'LEADER ★', leader: true },
            { name: 'Range B [101..200]', role: 'Follower', leader: false },
            { name: 'Range C [201..300]', role: 'Follower', leader: false },
          ],
        },
        {
          x: 284,
          node: 'Node 2 (AZ-b)',
          ranges: [
            { name: 'Range A [0..100]', role: 'Follower (ACK)', leader: false },
            { name: 'Range B [101..200]', role: 'LEADER ★', leader: true },
            { name: 'Range C [201..300]', role: 'Follower', leader: false },
          ],
        },
        {
          x: 540,
          node: 'Node 3 (AZ-c)',
          ranges: [
            { name: 'Range A [0..100]', role: 'Follower (slow/down)', leader: false },
            { name: 'Range B [101..200]', role: 'Follower', leader: false },
            { name: 'Range C [201..300]', role: 'LEADER ★', leader: true },
          ],
        },
      ].map((n) => (
        <g key={n.node}>
          <rect x={n.x} y="56" width="232" height="114" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x={n.x + 116} y="74" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--text)">
            {n.node}
          </text>
          {n.ranges.map((rg, idx) => (
            <g key={rg.name}>
              <rect
                x={n.x + 12}
                y={82 + idx * 27}
                width="208"
                height="22"
                rx="4"
                fill={rg.leader ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={rg.leader ? 'var(--ok)' : 'var(--border)'}
              />
              <text x={n.x + 20} y={96 + idx * 27} fontSize="8.1" fontWeight="650" fill="var(--text)" className="mono">
                {rg.name}
              </text>
              <text
                x={n.x + 212}
                y={96 + idx * 27}
                textAnchor="end"
                fontSize="7.8"
                fontWeight={rg.leader ? '750' : '500'}
                fill={rg.leader ? 'var(--ok)' : 'var(--text-muted)'}
                className="mono"
              >
                {rg.role}
              </text>
            </g>
          ))}
        </g>
      ))}

      {/* Quorum Arrow for Range A */}
      <path d="M 248 93 C 266 93, 274 93, 296 93" stroke="var(--ok)" strokeWidth="2.2" fill="none" />
      <polygon points="298,93 291,89 291,97" fill="var(--ok)" />

      <text x="400" y="188" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--accent)" className="mono">
        Commit Rule: Leader appends WAL + receives ACK from ≥ ⌊N/2⌋ followers (2/3 total) ⇒ 1 Quorum RTT!
      </text>
    </svg>
  );
}

function ColocatedShardsSvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Co-located sharding by tenant_id keeping users and orders joins 100 percent local on a single shard with partition pruning"
    >
      {/* Query Router */}
      <rect x="185" y="8" width="430" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="400" y="25" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--accent)" className="mono">
        SELECT * FROM users u JOIN orders o USING (tenant_id, user_id)
      </text>
      <text x="400" y="42" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)" className="mono">
        WHERE u.tenant_id = 42  →  Partition Pruning: hash(42) = Shard 2 ONLY!
      </text>

      {/* Arrows */}
      <line x1="310" y1="52" x2="145" y2="82" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />
      <line x1="400" y1="52" x2="400" y2="82" stroke="var(--ok)" strokeWidth="2.4" />
      <polygon points="400,84 395,76 405,76" fill="var(--ok)" />
      <line x1="490" y1="52" x2="655" y2="82" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />

      <text x="215" y="72" fontSize="8" fill="var(--text-faint)" className="mono">Pruned (0 RPC)</text>
      <text x="585" y="72" fontSize="8" fill="var(--text-faint)" className="mono">Pruned (0 RPC)</text>

      {/* Shard 1 (Pruned) */}
      <rect x="22" y="86" width="236" height="98" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" opacity="0.55" />
      <text x="140" y="106" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text-muted)">
        Shard 1 (Tenants 1..41)
      </text>
      <text x="140" y="128" textAnchor="middle" fontSize="8.3" fill="var(--text-faint)" className="mono">users_s1 · orders_s1</text>
      <text x="140" y="156" textAnchor="middle" fontSize="8.5" fill="var(--text-faint)">Skipped completely!</text>

      {/* Shard 2 (Co-located Local Join!) */}
      <rect x="282" y="86" width="236" height="98" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="400" y="105" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--ok)">
        Shard 2 (Tenant 42 — Co-Located ★)
      </text>
      <rect x="296" y="114" width="96" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="344" y="134" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)" className="mono">users (t=42)</text>

      <rect x="408" y="114" width="96" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="456" y="134" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)" className="mono">orders (t=42)</text>

      <text x="400" y="134" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ok)">⋈</text>
      <text x="400" y="168" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)" className="mono">
        100% Local RAM Join · 0 Network Shuffle!
      </text>

      {/* Shard 3 (Pruned) */}
      <rect x="542" y="86" width="236" height="98" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" opacity="0.55" />
      <text x="660" y="106" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text-muted)">
        Shard 3 (Tenants 43..99)
      </text>
      <text x="660" y="128" textAnchor="middle" fontSize="8.3" fill="var(--text-faint)" className="mono">users_s3 · orders_s3</text>
      <text x="660" y="156" textAnchor="middle" fontSize="8.5" fill="var(--text-faint)">Skipped completely!</text>
    </svg>
  );
}

function BroadcastVsShuffleSvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Broadcast Join shipping a small 10 MB table to all P shards versus Shuffle Repartition Join hashing two large tables across all P shards"
    >
      {/* Left: Broadcast Join */}
      <rect x="8" y="8" width="382" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="199" y="28" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--ok)">
        Broadcast Join (Small R ⋈ Huge S)
      </text>
      <text x="199" y="43" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Copy small R (10 MB) to all P = 16 shards; S (10 GB) NEVER moves!
      </text>

      <rect x="132" y="54" width="134" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="199" y="73" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)" className="mono">
        Small R (10 MB)
      </text>

      {/* Fanout lines */}
      <line x1="168" y1="84" x2="74" y2="112" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="199" y1="84" x2="199" y2="112" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="230" y1="84" x2="324" y2="112" stroke="var(--ok)" strokeWidth="1.7" />

      {[
        { x: 24, label: 'Shard 1: S₁ ⋈ R' },
        { x: 148, label: 'Shard 2: S₂ ⋈ R' },
        { x: 272, label: 'Shard P: Sₚ ⋈ R' },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x} y="114" width="102" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x={b.x + 51} y="135" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)" className="mono">
            {b.label}
          </text>
        </g>
      ))}

      <text x="199" y="165" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--ok)" className="mono">
        Net Bytes = (P − 1)·|R| = 15 × 10 MB = 150 MB
      </text>
      <text x="199" y="179" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        (R copied to all shards; 10 GB S stays local!)
      </text>

      {/* Right: Shuffle / Repartition Join */}
      <rect x="410" y="8" width="382" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="601" y="28" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--purple)">
        Shuffle / Repartition Join (Huge R ⋈ Huge S)
      </text>
      <text x="601" y="43" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Re-hash BOTH R (2 GB) &amp; S (10 GB) by join key k → all-to-all exchange
      </text>

      {[
        { x: 432, label: 'Node 1 (R₁, S₁)' },
        { x: 552, label: 'Node 2 (R₂, S₂)' },
        { x: 672, label: 'Node P (Rₚ, Sₚ)' },
      ].map((n) => (
        <g key={n.label}>
          <rect x={n.x} y="54" width="100" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x={n.x + 50} y="72" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--text)" className="mono">
            {n.label}
          </text>
        </g>
      ))}

      {/* All-to-all mesh */}
      {[482, 602, 722].map((x1) =>
        [482, 602, 722].map((x2) => (
          <line
            key={`${x1}-${x2}`}
            x1={x1}
            y1="82"
            x2={x2}
            y2="114"
            stroke="var(--purple)"
            strokeWidth={x1 === x2 ? '1.2' : '1.4'}
            opacity={x1 === x2 ? '0.4' : '0.85'}
          />
        ))
      )}

      {[
        { x: 432, label: 'h(k)=0: HashJoin' },
        { x: 552, label: 'h(k)=1: HashJoin' },
        { x: 672, label: 'h(k)=P−1: Join' },
      ].map((n) => (
        <g key={n.label}>
          <rect x={n.x} y="114" width="100" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x={n.x + 50} y="135" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--purple)" className="mono">
            {n.label}
          </text>
        </g>
      ))}

      <text x="601" y="165" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--purple)" className="mono">
        Net Bytes = ((P−1)/P)·(|R|+|S|) ≈ 11.25 GB
      </text>
      <text x="601" y="179" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--purple)">
        (vs. 30 GB Broadcast → Shuffle wins 2.7×!)
      </text>
    </svg>
  );
}

function ClosedTimestampTimelineSvg() {
  return (
    <svg
      viewBox="0 0 800 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Closed-timestamp follower read timeline showing US-East Leaseholder advancing t_closed to 7.0s and Tokyo follower serving consistent reads locally in 1.5 ms"
    >
      <rect x="8" y="8" width="784" height="170" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="400" y="27" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--text)">
        Closed-Timestamp Follower Reads: 1.5 ms Local Consistent Snapshots Across Oceans
      </text>

      {/* Time Axis */}
      <line x1="42" y1="68" x2="758" y2="68" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="42" y="54" width="440" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="262" y="72" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--ok)" className="mono">
        t ≤ t_closed = 7.0 s (IMMUTABLE: ZERO future commits allowed!)
      </text>

      <rect x="488" y="54" width="270" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="623" y="72" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--warn)" className="mono">
        7.0 s &lt; t ≤ now (10.0 s) — Active Writes
      </text>

      {/* Leaseholder US-East */}
      <rect x="28" y="98" width="336" height="68" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="196" y="116" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--accent)">
        US-East Leaseholder (Leader Lease = 9 s)
      </text>
      <text x="196" y="132" textAnchor="middle" fontSize="8" fill="var(--text)" className="mono">
        • Serves fresh t=10.0 s reads locally (0 RTT)
      </text>
      <text x="196" y="147" textAnchor="middle" fontSize="8" fill="var(--text-secondary)" className="mono">
        • Ships Raft log + broadcasts t_closed = 7.0 s
      </text>

      {/* Replication Arrow */}
      <line x1="364" y1="132" x2="436" y2="132" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="438,132 430,127 430,137" fill="var(--ok)" />
      <text x="400" y="122" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)" className="mono">
        Raft + t_closed
      </text>

      {/* Tokyo Follower */}
      <rect x="440" y="98" width="332" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="606" y="116" textAnchor="middle" fontSize="9.4" fontWeight="750" fill="var(--ok)">
        Tokyo Non-Voting Follower (1.5 ms from User!)
      </text>
      <text x="606" y="132" textAnchor="middle" fontSize="8" fill="var(--text)" className="mono">
        SELECT ... AS OF SYSTEM TIME 7.0 s → 1.5 ms!
      </text>
      <text x="606" y="147" textAnchor="middle" fontSize="8" fill="var(--ok)" className="mono">
        (Saves 160 ms RTT to US-East · 100% consistent!)
      </text>
    </svg>
  );
}

function GeoPartitioningSvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Row-level geo-partitioning pinning US rows in us-east-1 and EU rows in eu-central-1 for local 2 ms access and GDPR compliance"
    >
      <rect x="8" y="8" width="784" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="400" y="27" textAnchor="middle" fontSize="11.4" fontWeight="750" fill="var(--text)">
        One Logical Global SQL Table — Physically Geo-Partitioned by Row Region
      </text>
      <text x="400" y="42" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)" className="mono">
        ALTER TABLE users SET LOCALITY REGIONAL BY ROW;  (Primary Key prefixed by crdb_region)
      </text>

      {/* US Region */}
      <rect x="24" y="54" width="356" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="202" y="73" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        us-east-1 (Virginia) — US Rows Domiciled Here
      </text>
      <rect x="38" y="82" width="328" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="202" y="98" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)" className="mono">
        Range ['us-east', 0001..9999]  ★ Raft Leaseholder + Voters
      </text>
      <text x="202" y="112" textAnchor="middle" fontSize="8" fill="var(--ok)" className="mono">
        US User Read/Write = 2–4 ms (stays inside US!)
      </text>
      <text x="202" y="140" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Optional non-voting replica of EU catalog for stale follower reads
      </text>
      <text x="202" y="160" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)" className="mono">
        Zero cross-Atlantic RTT for US checkout!
      </text>

      {/* EU Region */}
      <rect x="420" y="54" width="356" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="598" y="73" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        eu-central-1 (Frankfurt) — EU Rows Domiciled Here
      </text>
      <rect x="434" y="82" width="328" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="598" y="98" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--text)" className="mono">
        Range ['eu-central', 0001..9999] ★ Leaseholder + Voters
      </text>
      <text x="598" y="112" textAnchor="middle" fontSize="8" fill="var(--ok)" className="mono">
        EU User Read/Write = 2–4 ms (stays inside EU!)
      </text>
      <text x="598" y="140" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        EU personal data pinned strictly to Frankfurt disks (GDPR residency)
      </text>
      <text x="598" y="160" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)" className="mono">
        Cross-region SQL joins still work (at 80 ms WAN cost)!
      </text>

      {/* Transatlantic Link (rendered LAST so neither region rect clips the 80 ms WAN badge!) */}
      <line x1="380" y1="114" x2="420" y2="114" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="366" y="104" width="68" height="20" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="400" y="117" textAnchor="middle" fontSize="7.9" fontWeight="750" fill="var(--warn)" className="mono">
        80 ms WAN
      </text>
    </svg>
  );
}

/* =========================
   Topic 10.1 Definition
   ========================= */

export const shardingAndDisaggregatedSqlTopic: Topic = {
  id: 'sharding-disaggregated-distributed-sql',
  number: '10.1',
  title: 'Scaling Beyond One Node: Sharding, Disaggregated Storage & Distributed Queries',
  summary:
    'Why single-node databases hit physical write/RAM/blast-radius walls, the three distributed database topologies (Read Replicas, Shared-Nothing Sharding, Disaggregated Cloud Storage), Range vs. Hash partitioning, self-contained primers on Consensus (Paxos/Raft) and Two-Phase Commit (2PC), co-located vs. broadcast vs. shuffle joins, geo-partitioning, and closed-timestamp follower reads.',
  status: 'ready',
  sections: [
    /* -------------------------
       Section 10.1.1 — Concept
       ------------------------- */
    {
      id: 'sharding-topologies-consensus-2pc',
      number: '10.1.1',
      title: 'Vertical Ceilings, Distributed Topologies, Partitioning & Consensus/2PC',
      depth: 'concept',
      summary:
        'What breaks when one node is no longer enough, Read Replicas vs. Shared-Nothing vs. Disaggregated Compute/Storage, Range vs. Hash sharding hotspots, and first-principles introductions to Quorum Consensus (Paxos/Raft) and Two-Phase Commit (2PC).',
      prerequisites: [
        'Chapters 6–7: ACID transactions, 2PL/MVCC, Write-Ahead Logging (WAL), and cloud-native storage intro',
      ],
      terms: [
        'vertical scaling ceiling',
        'Recovery Point Objective (RPO)',
        'replication lag',
        'shared-nothing architecture',
        'disaggregated storage',
        'range partitioning',
        'hash partitioning',
        'consistent hashing',
        'virtual nodes',
        'write hotspot',
        'dynamic range splitting',
        'quorum majority',
        'split-brain',
        'Linearizability',
        'Multi-Raft',
        'Multi-Paxos',
        'Two-Phase Commit',
        '2PC blocking',
        'Patroni fencing',
      ],
      slides: [
        {
          id: 'single-node-vertical-ceilings',
          title: 'Why a Single Database Eventually Hits Hard Physical Ceilings',
          subtitle:
            'Modern NVMe servers are remarkably fast (100k+ TPS on one box), yet four physical walls eventually force distribution.',
          tag: 'Motivation',
          fragments: 2,
          takeaway:
            'Do not shard prematurely — a single tuned PostgreSQL box handles millions of users, but write serialization, dataset size, blast radius, and speed-of-light latency eventually force distribution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.45rem 0.72rem', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Key Terms:</strong> <strong>NVMe</strong> (Non-Volatile Memory Express fast local SSD) ·{' '}
                  <strong>TPS</strong> (Transactions Per Second) · <strong>WAL</strong> (Write-Ahead Log) ·{' '}
                  <strong>IOPS</strong> (I/O Operations Per Second) · <strong>MVCC</strong> (Multi-Version Concurrency
                  Control) · <strong>AZ</strong> (Availability Zone: isolated datacenter fault domain) ·{' '}
                  <strong>RTT</strong> (network Round-Trip Time) · <strong>ACID</strong> (Atomicity, Consistency,
                  Isolation, Durability)
                </div>
              </div>
              <MetricChart
                title="Physical Latency & Throughput Ceilings on One Server vs. Global Users"
                defaultScale="log"
                items={[
                  {
                    label: 'Local RAM Buffer Pool Hit',
                    sublabel: 'Chapter 3 in-memory page lookup',
                    value: 0.0001,
                    displayValue: '100 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'NVMe WAL fsync (Group Commit)',
                    sublabel: 'Single serialized Write-Ahead Log stream ceiling',
                    value: 0.25,
                    displayValue: '0.25 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'Same-Region Cross-AZ Quorum',
                    sublabel: 'Multi-Availability-Zone durability RTT',
                    value: 2,
                    displayValue: '2 ms',
                    tone: 'teal',
                  },
                  {
                    label: 'US-East ↔ Frankfurt (Transatlantic)',
                    sublabel: 'Speed-of-light fiber floor',
                    value: 80,
                    displayValue: '80 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'US-East ↔ Tokyo (Intercontinental)',
                    sublabel: 'Impossible to fix with bigger CPU!',
                    value: 160,
                    displayValue: '160 ms',
                    tone: 'danger',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-4">
                  {[
                    {
                      title: '1. Write IOPS & WAL',
                      body: 'One primary has one WAL append tail and one lock/MVCC engine (~50–150k write TPS ceiling).',
                      tone: 'var(--accent)',
                    },
                    {
                      title: '2. Storage & RAM',
                      body: 'Working sets > 2–4 TB spill out of RAM; backups, VACUUM, and index builds take days.',
                      tone: 'var(--purple)',
                    },
                    {
                      title: '3. Blast Radius',
                      body: 'One bad kernel panic, AZ outage, or rogue migration takes down 100% of customers.',
                      tone: 'var(--danger)',
                    },
                    {
                      title: '4. Speed of Light',
                      body: 'A Tokyo user hitting a Virginia primary pays 160 ms per SQL round-trip — physics cannot be upgraded.',
                      tone: 'var(--warn)',
                    },
                  ].map((c) => (
                    <div key={c.title} className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: c.tone, marginBottom: '0.25rem' }}>
                        {c.title}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                        {c.body}
                      </div>
                    </div>
                  ))}
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Staff Rule of Thumb:</strong> Vertical scaling gets you 10× further than most engineers think (a modern 128-core NVMe server handles terabytes and tens of thousands of TPS). Distribute only when you genuinely hit one of these four walls — because distributed state introduces consensus RTTs, partial failure, and network partitions!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before reaching for a distributed database, Principal Engineers always ask: <em>which exact
                physical ceiling did we hit?</em> A single high-memory NVMe server (e.g., 128 vCPUs, 1 TB RAM,
                30 TB striped NVMe RAID) running PostgreSQL or MySQL/InnoDB can comfortably sustain 50,000+
                OLTP transactions/sec and serve multi-terabyte datasets with sub-millisecond tail latency,
                zero cross-node network hops, and effortless ACID joins.
              </p>
              <p>
                Yet four fundamental walls eventually appear at internet scale:
              </p>
              <ul>
                <li>
                  <strong>Single-Writer Serialization:</strong> Even with group commit (Chapter 7), every
                  mutating transaction funnels through one primary’s WAL stream, checkpoint bandwidth, and
                  buffer-pool lock contention.
                </li>
                <li>
                  <strong>Storage &amp; Maintenance Gravity:</strong> Beyond ~10–20 TB on a single node,
                  schema alterations, <code>VACUUM</code>, physical backup/restore, and crash recovery windows
                  stretch from minutes into hours.
                </li>
                <li>
                  <strong>Availability &amp; Blast Radius:</strong> A single primary is a single point of
                  failure. Even with hot standbys, an entire Availability Zone outage forces failover.
                </li>
                <li>
                  <strong>Speed-of-Light Geography &amp; Compliance:</strong> Light travels in optical fiber
                  at roughly <MathFormula tex="2 \times 10^8\text{ m/s}" /> (~200 km/ms). A round trip between
                  Virginia and Tokyo (~21,600 km round trip + router hops) has a hard physics floor above
                  140–160 ms. Furthermore, regulations like GDPR may legally require EU citizen data to stay
                  inside EU datacenters.
                </li>
              </ul>
              <Callout kind="production" title="Don’t Confuse Read Scale with Write Scale">
                Over 80% of production databases are read-heavy (10:1 to 100:1 reads-to-writes). Adding Read
                Replicas or a cache often defers sharding by years at a fraction of the operational complexity.
              </Callout>
            </>
          ),
          terms: ['vertical scaling ceiling'],
        },
        {
          id: 'three-distributed-db-topologies',
          title: 'Three Distributed Database Topologies',
          subtitle:
            'Every scaled SQL deployment falls into one of three fundamental architectural families — each trading write scalability against operational simplicity.',
          tag: 'Architecture',
          fragments: 2,
          takeaway:
            'Read Replicas scale reads; Disaggregated Storage decouples elastic compute & instant failover; only Shared-Nothing Sharding scales write throughput horizontally.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ThreeTopologiesSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Replication Lag Hazards (Async Replicas)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>1. Read-Your-Own-Writes Violation:</strong> User updates profile on Primary, refreshes
                      5 ms later hitting a lagging Replica, and sees stale data!<br />
                      <strong>2. Failover Data Loss (RPO &gt; 0):</strong> <em>RPO (Recovery Point Objective)</em> is the max committed data loss tolerated on a crash. Primary crashes before shipping its last
                      committed WAL bytes to Replica — acknowledged writes vanish!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why Disaggregated Storage Took Over Cloud SQL
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In <strong>Amazon Aurora</strong> (Verbitski et al., SIGMOD 2017), <strong>AlloyDB</strong>,
                      and <strong>Neon</strong> (Copy-on-Write S3 page branching), compute ships <em>only redo log records</em> to a shared multi-AZ
                      storage layer (Ch. 7). Adding a 10 TB replica or instant CoW branch takes seconds!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Key Insight:</strong> Disaggregated Cloud SQL (Aurora / Neon) solves <em>storage gravity, elastic read scaling, and instant failover</em> — but still has a <strong>single writer</strong>. To scale writes horizontally past one machine, you MUST partition (shard) the keyspace across multiple Shared-Nothing writers!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Understanding the three distributed topologies prevents the most common Staff architecture
                mistake: adopting a complex Shared-Nothing NewSQL engine when Disaggregated Storage (Aurora /
                Neon) would have solved the bottleneck, or expecting Aurora to scale single-table write TPS
                horizontally.
              </p>
              <ol>
                <li>
                  <strong>Primary + Read Replicas:</strong> Simplest extension of a single-node DBMS. The
                  primary streams physical WAL segments (PostgreSQL) or logical binlogs (MySQL) to standbys.
                  Asynchronous streaming adds zero latency to writes but exposes <strong>replication lag</strong>
                  (breaking read-after-write consistency) and potential committed-transaction loss on primary
                  crash. Synchronous replication fixes data loss at the cost of adding an AZ RTT to every
                  commit — and stalls all writes if the standby dies.
                </li>
                <li>
                  <strong>Shared-Nothing Sharded SQL:</strong> Each shard owns a disjoint subset of the data
                  along with its own CPU, RAM buffer pool, and local SSD/NVMe (replicated for fault tolerance).
                  Examples include middleware sharding (<strong>Vitess</strong> over MySQL, <strong>Citus</strong>{' '}
                  over PostgreSQL) and natively distributed NewSQL engines (<strong>Google Spanner</strong>,{' '}
                  <strong>CockroachDB</strong>, <strong>TiDB</strong>). Writes scale linearly with shard count,
                  at the cost of distributed transactions and cross-shard joins.
                </li>
                <li>
                  <strong>Disaggregated Compute &amp; Storage:</strong> Pioneered in OLTP by{' '}
                  <strong>Amazon Aurora</strong> (Verbitski et al., SIGMOD 2017) and extended by{' '}
                  <strong>Google AlloyDB</strong>, <strong>Neon</strong> (serverless copy-on-write Postgres
                  branching over S3), and <strong>Snowflake</strong> (OLAP). Compute nodes are stateless and
                  ephemeral; storage nodes independently materialize pages from the WAL stream across a 4-of-6
                  multi-AZ quorum. Because all read replicas share the same underlying storage layer, adding a
                  replica requires zero data copying, and failover skips ARIES crash recovery!
                </li>
              </ol>
              <Callout kind="pitfall" title="Read-After-Write Bugs Under Replication Lag">
                A classic production outage: a user clicks “Pay Now”, the write commits on Primary, and the
                redirect immediately reads <code>SELECT status FROM orders</code> from a Read Replica lagging
                by 400 ms—showing “Unpaid” and causing double charges! Mitigations: pin the user’s session to
                Primary for N seconds after a write, or pass the write’s <code>LSN</code> token so the replica
                waits until <code>replay_lsn &gt;= write_lsn</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases',
              authors: 'Verbitski et al.',
              venue: 'SIGMOD',
              year: 2017,
              note: 'Log-is-the-database disaggregated cloud storage architecture.',
            },
          ],
          terms: ['replication lag', 'shared-nothing architecture', 'disaggregated storage'],
        },
        {
          id: 'range-vs-hash-partitioning',
          title: 'Partitioning Data: Range vs. Hash Sharding',
          subtitle:
            'Once you adopt Shared-Nothing sharding, every row must map deterministically to a shard — creating an inescapable tension between range scans and write hotspots.',
          tag: 'Sharding',
          fragments: 2,
          takeaway:
            'Range partitioning preserves sorted scans (auto-splitting hot ranges) but suffers sequential-key hotspots; Hash partitioning spreads writes evenly but turns range queries into scatter-gather (querying every shard).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RangeVsHashSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem' }}>
                    <div className="panel-box-title">Dynamic Range Splitting &amp; Rebalancing</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Modern NewSQL systems (Spanner, CockroachDB, TiKV) default to <strong>Range Partitioning</strong>{' '}
                      over a global sorted KV space. When a 64–512 MiB range grows too large or exceeds a QPS
                      threshold (<em>load-based splitting</em>), the system splits it in two and migrates half to
                      a cooler node automatically!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem' }}>
                    <div className="panel-box-title">Defeating Sequential Hotspots in Range DBs</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Bad Primary Key (PK):</strong> <code>id BIGSERIAL</code> or <code>created_at</code> (100% writes hit right tail).<br />
                      <strong>Good PKs:</strong> <code>UUIDv4</code>, <strong>Hash-Sharded Index</strong>{' '}
                      <code>(hash(id) % 16, id)</code> (CockroachDB), or composite <code>(tenant_id, created_at)</code>{' '}
                      (spreads across tenants while keeping each tenant’s time-series contiguous!).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Best of Both Worlds:</strong> Composite keys like <code>(tenant_id, created_at)</code> or{' '}
                    <code>(bucket_hash, timestamp)</code> scatter concurrent writes across many ranges while still keeping
                    per-tenant range scans (<code>WHERE tenant_id = 42 AND created_at &gt; ...</code>) strictly on a single shard!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Sharding (horizontal partitioning) splits a table’s rows across <MathFormula tex="P" /> shards
                using a <strong>partition key (shard key)</strong>. Choosing the wrong partition key is the
                single most expensive schema mistake in distributed databases because changing it later
                requires rewriting the entire multi-terabyte table.
              </p>
              <ul>
                <li>
                  <strong>Range Partitioning:</strong> Assigns contiguous intervals of the sorted primary key
                  to shards (just like leaf pages of a giant distributed B+Tree). Point lookups and range scans
                  (<code>BETWEEN</code>, <code>ORDER BY</code>, prefix queries) touch only the overlapping
                  shards. The lethal pitfall is <strong>monotonic keys</strong> (<code>AUTO_INCREMENT</code>,
                  UUIDv7, or raw timestamps): every new insert appends to the single rightmost range, leaving
                  99% of your cluster idle while 1 node melts down. Even auto-splitting cannot save a pure
                  right-tail hotspot because all future writes immediately migrate to the new rightmost child!
                </li>
                <li>
                  <strong>Hash Partitioning:</strong> Applies a uniform hash function (e.g., MurmurHash3,
                  xxHash) to the shard key. Sequential keys are scattered evenly across every shard, eliminating
                  write hotspots. However, key adjacency is destroyed: any range predicate on the shard key must
                  <strong>scatter-gather</strong> across all <MathFormula tex="P" /> shards and merge-sort the
                  results. Furthermore, naive <code>hash(k) % N</code> reshuffles nearly 100% of keys when
                  <MathFormula tex="N" /> changes—which is why production hash-sharded stores use{' '}
                  <strong>Consistent Hashing</strong> (with virtual nodes) or a fixed virtual-bucket directory
                  (e.g., 1,024 logical buckets mapped onto physical nodes).
                </li>
              </ul>
              <Callout kind="production" title="How CockroachDB & Spanner Handle Monotonic Indexes">
                CockroachDB provides <code>USING HASH WITH BUCKET_COUNT = 16</code> on secondary indexes or
                primary keys: it transparently prepends a 1-byte deterministic hash bucket to the sorted range
                key. Writes fan out across 16 ranges instead of 1, while range scans only need to union 16
                contiguous sub-ranges rather than scanning the entire cluster.
              </Callout>
            </>
          ),
          terms: ['range partitioning', 'hash partitioning', 'write hotspot', 'dynamic range splitting'],
        },
        {
          id: 'consistent-hashing-virtual-nodes',
          title: 'Consistent Hashing & Virtual Nodes: Resizing Without Reshuffling 100% of Keys',
          subtitle:
            'Karger et al. (STOC 1997) solved the hash(key) % N rebalancing catastrophe by mapping both keys and servers onto a 0°–360° ring.',
          tag: 'Hash Ring Mechanics',
          fragments: 2,
          takeaway:
            'Consistent Hashing places servers on a 0°–360° hash ring so adding a node moves only ~1/N keys; Virtual Nodes (vnodes) split each physical server across 100+ ring positions to eliminate skew.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ConsistentHashRingSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Naive <code style={{ textTransform: 'none' }}>hash(key) % N</code> Breaks on Scale-Out
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Changing <MathFormula tex="N = 3 \to 4" /> changes the modulo divisor for nearly every key,
                      forcing a <strong>~75%–100% bulk data migration</strong> across the cluster—saturating NICs
                      (network interface cards) and NVMe drives right when traffic is already high!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Virtual Nodes (vnodes) Fix Ring Hotspots
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      With only 3 physical tokens on a ring, random hashing creates uneven arc sizes (one node owns
                      55% of keys!). Assigning <strong>100–256 virtual nodes per server</strong> (Cassandra, Dynamo,
                      Riak) evens out storage variance to &lt;5% and enables heterogeneous node weights!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Note on Scatter-Gather:</strong> Consistent Hashing solves <em>key rebalancing</em>, NOT
                    range-scan locality! A range query like <code>WHERE ts BETWEEN t1 AND t2</code> still requires{' '}
                    <strong>scatter-gather</strong> (broadcasting the query to all <MathFormula tex="N" /> shards and
                    merge-sorting responses) unless you use Range Partitioning!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In <strong>Consistent Hashing</strong> (Karger et al., STOC 1997; popularized in databases by
                Amazon’s Dynamo paper, SOSP 2007), the output space of a uniform hash function (e.g.,{' '}
                <MathFormula tex="[0, 2^{32}-1]" /> or <MathFormula tex="[0, 2^{128}-1]" />) is treated as a
                closed circle (0°–360°). Each physical server hashes its IP/ID to multiple token positions on the
                ring (<strong>virtual nodes</strong> or <em>vnodes</em>). A key <MathFormula tex="k" /> is hashed
                to the ring and walks clockwise until it hits the first token—that server owns <MathFormula tex="k" />.
              </p>
              <p>
                When a <MathFormula tex="N" />-th node joins with <MathFormula tex="v" /> vnodes, each vnode only
                takes over keys in the tiny counter-clockwise arc immediately preceding it—so total key movement
                is strictly <MathFormula tex="O(1/N)" /> of the dataset. Modern sharded SQL systems either use
                dynamic Range splitting (Spanner, CockroachDB, TiKV) or a fixed table of 1,024+ virtual buckets
                assigned to nodes (Vitess VSchema keyspace IDs, Citus shard placements).
              </p>
            </>
          ),
          references: [
            {
              label: 'Consistent Hashing and Random Trees: Distributed Caching Protocols',
              authors: 'Karger et al.',
              venue: 'STOC',
              year: 1997,
            },
          ],
          terms: ['consistent hashing', 'virtual nodes'],
        },
        {
          id: 'quorum-consensus-basics',
          title: 'Self-Contained Primer (1/2): Majority Quorums, Terms & FLP/Partial Synchrony',
          subtitle:
            'How 3+ machines agree on an identical Write-Ahead Log sequence — and the exact timing assumptions required to avoid FLP impossibility.',
          tag: 'Consensus Primer (1/2)',
          fragments: 3,
          takeaway:
            'Strict majority quorums (⌊N/2⌋ + 1) + monotonic Terms guarantee Safety always, while FLP (1985) proves Liveness requires Partial Synchrony (DLS 1988) via bounded timeouts after GST.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RaftQuorumElectionSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Split-Brain</div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Two nodes simultaneously believe they are Primary during a network partition and accept
                      conflicting writes. Majority quorums (<MathFormula tex="Q > N/2" />) make two leaders impossible!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Term / Ballot Number</div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Monotonically increasing election epoch (Raft <em>Term</em>, Paxos <em>Ballot</em>). Any node
                      seeing a higher Term immediately rejects stale messages from old leaders!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Replicated State Machine</div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Every replica starts identical and applies the exact same committed WAL entries in order—so
                      all replicas compute identical table state even across crashes!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Raft &amp; Paxos in One Sentence:</strong> Leader-based majority consensus protocols that
                    turn a fragile single-server WAL into a fault-tolerant <strong>Replicated State Machine</strong>.{' '}
                    <strong>Quorum Overlap Formula:</strong>{' '}
                    <MathFormula tex="Q = \lfloor N/2 \rfloor + 1 \implies Q + Q > N" />. For <MathFormula tex="N=3" />{' '}
                    (<MathFormula tex="Q=2" />), surviving 1 crash guarantees the new Term’s leader (<strong>N2</strong> above)
                    intersects the last write quorum and carries every committed WAL entry!
                  </span>
                </div>
              </Fragment>
              <Fragment index={3}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                    <strong>FLP Impossibility (1985) &amp; Partial Synchrony (DLS — Dwork–Lynch–Stockmeyer 1988):</strong>{' '}
                    Fischer–Lynch–Paterson proved no deterministic consensus protocol guarantees both <em>Safety</em> and{' '}
                    <em>Liveness</em> in a purely asynchronous network with even 1 crash failure. Raft &amp; Paxos
                    preserve <strong>Safety unconditionally</strong> (never corrupting state), and achieve{' '}
                    <strong>Liveness</strong> under <strong>Partial Synchrony</strong> (after an unknown Global
                    Stabilization Time <MathFormula tex="\text{GST}" />, message delays stay bounded by{' '}
                    <MathFormula tex="\Delta" /> so randomized election timeouts let one leader win).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This chapter does not assume you have studied Distributed Systems separately, so let’s trace{' '}
                <strong>Raft</strong> (Ongaro &amp; Ousterhout, USENIX ATC 2014) and{' '}
                <strong>Paxos</strong> (Lamport, 2001) on a 3-node shard <code>{'{N1, N2, N3}'}</code>:
              </p>
              <ol>
                <li>
                  <strong>Normal Write (Term 1):</strong> Leader <code>N1</code> appends <code>x=5</code> at
                  log index 3 and sends <code>AppendEntries</code> to <code>N2</code> and <code>N3</code>.
                  As soon as <code>N2</code> fsyncs and ACKs (2 of 3 = strict majority), <code>N1</code> commits
                  and ACKs the client—even if <code>N3</code> is slow or unreachable!
                </li>
                <li>
                  <strong>Leader Crash &amp; Term 2 Election:</strong> Suppose <code>N1</code> dies. After an
                  election timeout, followers increment the logical <strong>Term</strong> to 2 and request votes.
                  Crucially, Raft’s <strong>Log Matching / Election Restriction</strong> forbids any node from
                  voting for a candidate with a shorter or older log. Thus <code>N2</code> (index 3) wins{' '}
                  <code>N3</code>’s vote, whereas stale <code>N3</code> (index 2) is rejected by <code>N2</code>!
                </li>
                <li>
                  <strong>Fence Stale Leaders:</strong> If <code>N1</code> later wakes up still claiming Term 1,
                  every message it sends is rejected because peers are already on Term 2—preventing{' '}
                  <strong>split-brain</strong>.
                </li>
              </ol>
              <Callout kind="invariant" title="Safety vs. Liveness Under FLP & Partial Synchrony">
                <strong>FLP (Fischer, Lynch &amp; Paterson, JACM 1985)</strong> proves a slow node is
                indistinguishable from a dead node in pure asynchrony—so dueling Paxos proposers or Raft candidates
                can theoretically livelock forever. Raft/Paxos guarantee <strong>Safety</strong> unconditionally
                (majority intersection + monotonic Terms), and recover <strong>Liveness</strong> under{' '}
                <strong>Dwork–Lynch–Stockmeyer (DLS, JACM 1988) Partial Synchrony</strong> once network delay
                stabilizes after <MathFormula tex="\text{GST}" />.
              </Callout>
              <Callout kind="invariant" title="Bridge to Chapter 7 (WAL)">
                A consensus group turns a single fragile machine’s Write-Ahead Log into a{' '}
                <strong>Replicated State Machine</strong>: instead of committing on 1 local NVMe <code>fsync</code>,
                the leader commits only after <MathFormula tex="\lfloor N/2 \rfloor + 1" /> replicas fsync the
                exact same WAL sequence.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Impossibility of Distributed Consensus with One Faulty Process (FLP)',
              authors: 'Fischer, Lynch & Paterson',
              venue: 'JACM',
              year: 1985,
            },
            {
              label: 'Consensus in the Presence of Partial Synchrony (DLS)',
              authors: 'Dwork, Lynch & Stockmeyer',
              venue: 'JACM',
              year: 1988,
            },
            {
              label: 'In Search of an Understandable Consensus Algorithm (Raft)',
              authors: 'Ongaro & Ousterhout',
              venue: 'USENIX ATC',
              year: 2014,
            },
            {
              label: 'Paxos Made Simple',
              authors: 'Leslie Lamport',
              venue: 'ACM SIGACT News',
              year: 2001,
            },
          ],
          terms: ['quorum majority', 'split-brain', 'FLP impossibility', 'partial synchrony'],
        },
        {
          id: 'multi-raft-linearizability',
          title: 'Self-Contained Primer (2/2): Multi-Raft, Linearizability & Formal CAP',
          subtitle:
            'Running one consensus group per shard scales leadership across every machine and provides formal Linearizability per shard — clarifying CAP vs. ACID.',
          tag: 'Consensus Primer (2/2)',
          fragments: 3,
          takeaway:
            'Multi-Raft gives single-shard Herlihy–Wing Linearizability (which composes by locality for single-key ops, NOT multi-shard ACID); Gilbert–Lynch CAP forces CP vs. AP under partitions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <MultiRaftConsensusSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Formal Linearizability (Herlihy &amp; Wing, 1990)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Every operation takes effect atomically at one <strong>linearization point</strong> inside its{' '}
                      <MathFormula tex="[t_{\text{inv}}, t_{\text{resp}}]" /> interval, preserving real-time order.{' '}
                      <strong>Pending/crashed</strong> invocations either take effect (if observed later) or do not;{' '}
                      <strong>Locality</strong> means per-object linearizability composes globally—for single keys!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Multi-Raft / Multi-Paxos Scaling
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      A single Raft group bottlenecks on 1 leader’s CPU/NIC. <strong>Multi-Paxos</strong> (Spanner)
                      and <strong>Multi-Raft</strong> (CockroachDB, TiKV) slice the keyspace into thousands of
                      independent 64–512 MiB shards—balancing shard leaders evenly across all nodes!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                    <strong>Gilbert–Lynch CAP Theorem (2002) vs. ACID:</strong> Under a network Partition (<strong>P</strong>),
                    no system can guarantee both <strong>Atomic/Linearizable Consistency (C)</strong> and 100%{' '}
                    <strong>Availability (A)</strong> for every non-failing node. Note: CAP <strong>C</strong> is{' '}
                    <em>single-object Linearizability</em>, distinct from ACID <em>multi-object Serializability</em>!
                  </span>
                </div>
              </Fragment>
              <Fragment index={3}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                    <strong>Crucial Boundary:</strong> Multi-Raft gives <em>Range A alone</em> durability and
                    Linearizability, and <em>Range B alone</em> durability and Linearizability. It does{' '}
                    <strong>NOT</strong> make a transaction touching BOTH Range A and Range B atomic — that requires
                    Two-Phase Commit (next slide)!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why we carefully distinguish <strong>Linearizability</strong> (single-object real-time
                consistency, provided by a Raft/Paxos group for one shard) from <strong>Serializability</strong>{' '}
                (multi-object transaction isolation, Chapter 6). When Topic 10.2 introduces Google Spanner’s{' '}
                <strong>External Consistency (Strict Serializability)</strong>, it is literally the combination
                of <em>both</em>: Serializability across arbitrary SQL tables + Linearizability across real-time
                causality!
              </p>
              <p>
                In <strong>Herlihy &amp; Wing (1990)</strong>, handling pending/crashed operations is subtle: if a client
                sends a Raft write and crashes before receiving the ACK, the write is still in-flight—linearizability
                allows completing that pending invocation (if the Raft leader committed it) or dropping it (if a new
                Term overwrote an uncommitted entry), so long as every subsequent reader agrees consistently.
              </p>
              <Callout kind="production" title="Batching Heartbeats in Multi-Raft">
                If 1 node hosts 10,000 Raft ranges, naive per-range heartbeats every 100 ms would generate
                100,000 RPCs/sec just when idle! Production engines (CockroachDB’s Coalesced Heartbeats, TiKV’s
                RaftStore) multiplex heartbeats per node-pair and hibernate idle ranges.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linearizability: A Correctness Condition for Concurrent Objects',
              authors: 'Herlihy & Wing',
              venue: 'ACM TOPLAS',
              year: 1990,
            },
            {
              label: "Brewer's Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services",
              authors: 'Gilbert & Lynch',
              venue: 'ACM SIGACT News',
              year: 2002,
            },
          ],
          terms: ['Linearizability', 'Multi-Raft', 'Multi-Paxos', 'CAP theorem'],
        },
        {
          id: 'distributed-txn-problem-2pc',
          title: 'The Distributed Transaction Problem & 2PC Blocking',
          subtitle:
            'Single-node 2PL/MVCC (Ch. 6) and ARIES WAL (Ch. 7) break the instant one SQL transaction spans two independent machines.',
          tag: 'Atomicity Across Shards',
          fragments: 1,
          takeaway:
            'Classic Two-Phase Commit (2PC) ensures all-or-nothing atomicity across shards, but has a fatal flaw: if the Coordinator crashes after Prepare, participants stay BLOCKED holding locks indefinitely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Two-Phase Commit (2PC) — Normal Commit vs. Crash-After-Prepare Blocking Fault"
                actors={[
                  { id: 'coord', label: 'Coordinator', sublabel: 'Txn Manager' },
                  { id: 'shardA', label: 'Shard A', sublabel: 'accounts[A]' },
                  { id: 'shardB', label: 'Shard B', sublabel: 'accounts[B]' },
                ]}
                steps={[
                  {
                    from: 'coord',
                    to: 'shardA',
                    label: 'Phase 1: PREPARE (A -= 100)',
                    detail:
                      'Coordinator asks Shard A to validate constraints, acquire 2PL (Two-Phase Locking) locks, and fsync a durable PREPARE record to its WAL.',
                    cost: '1 RTT',
                  },
                  {
                    from: 'coord',
                    to: 'shardB',
                    label: 'Phase 1: PREPARE (B += 100)',
                    detail:
                      'In parallel, Shard B acquires locks on B, verifies balance/constraints, and fsyncs PREPARE to its local WAL.',
                    cost: 'parallel',
                  },
                  {
                    from: 'shardA',
                    to: 'coord',
                    label: 'Vote YES (Prepared — Locks Held!)',
                    detail:
                      'Shard A promises: "I can guarantee commit or abort even if I crash and reboot — I will NOT unilaterally abort."',
                    kind: 'return',
                  },
                  {
                    from: 'shardB',
                    to: 'coord',
                    label: 'Vote YES (Prepared — Locks Held!)',
                    detail:
                      'Shard B also votes YES. If EITHER shard had voted NO (e.g., constraint violation or deadlock), Coordinator would abort BOTH.',
                    kind: 'return',
                  },
                  {
                    from: 'coord',
                    to: 'shardA',
                    label: 'Phase 2 (Normal): Log COMMIT → Send COMMIT to A',
                    detail:
                      'Coordinator fsyncs COMMIT to its own WAL (the atomic commit point), ACKs the client, and tells Shard A to apply writes & release locks.',
                    cost: '2nd RTT',
                  },
                  {
                    from: 'coord',
                    to: 'shardB',
                    label: 'Phase 2 (Normal): Send COMMIT to B (Done!)',
                    detail:
                      'In parallel, Coordinator sends COMMIT to Shard B so B applies B += 100 and releases all row locks.',
                    cost: 'parallel',
                  },
                  {
                    from: 'coord',
                    to: 'coord',
                    label: 'FAULT: Coordinator Crashes After Prepare!',
                    detail:
                      'THE 2PC BLOCKING WINDOW: If Coordinator dies right after Step 4, both A & B voted YES and are stuck in-doubt holding all locks indefinitely until Coordinator reboots!',
                    kind: 'fault',
                    cost: 'BLOCKED ∞',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.52rem 0.78rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                    Blocking Proof: Why Can’t Shard A &amp; Shard B Just Ask Each Other?
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Even if Shard A asks Shard B and learns <em>“We BOTH voted YES!”</em>, they STILL cannot tell
                    two scenarios apart: (1) Coordinator logged <code>COMMIT</code> and told another observer before
                    dying (so they MUST commit), vs. (2) Coordinator timed out before logging <code>COMMIT</code> (so
                    it decided to abort). Running <strong>2PC on top of Consensus Groups</strong> (Topic 10.2) cures
                    this because a surviving replica always has the Coordinator’s durable decision!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                On a single machine (Chapters 6–7), atomicity is straightforward: a single WAL{' '}
                <code>COMMIT</code> record atomically flips every change made by transaction <MathFormula tex="T" />{' '}
                from uncommitted to durable. Once <MathFormula tex="T" /> updates row <code>A</code> on Shard A
                and row <code>B</code> on Shard B, there is no shared disk and no shared memory—Shard A could
                commit while Shard B crashes or violates a <code>UNIQUE</code> constraint, leaving $100 vanished
                into thin air!
              </p>
              <p>
                Jim Gray’s <strong>Two-Phase Commit (2PC)</strong> (1978) solves atomic commit across shards:
              </p>
              <ul>
                <li>
                  <strong>Phase 1 (Prepare / Voting):</strong> The Coordinator sends <code>PREPARE</code> to
                  every participant shard. Each shard acquires locks, checks constraints, writes a durable{' '}
                  <code>PREPARED</code> WAL record, and votes <code>YES</code> (surrendering its autonomy to
                  unilaterally abort) or <code>NO</code>.
                </li>
                <li>
                  <strong>Phase 2 (Commit / Abort):</strong> If <em>all</em> participants vote <code>YES</code>,
                  the Coordinator writes a durable <code>COMMIT</code> record to its own log—this single write
                  is the exact <strong>commit point</strong>—and broadcasts <code>COMMIT</code> to all shards.
                  If <em>any</em> participant votes <code>NO</code> or times out before voting, the Coordinator
                  broadcasts <code>ABORT</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Classic Single-Node 2PC Is a Blocking Protocol">
                Once a participant replies <code>YES</code> in Phase 1, it enters the <em>uncertain (in-doubt)</em>{' '}
                state. If the Coordinator machine loses power before sending Phase 2, participants cannot guess
                whether the Coordinator wrote <code>COMMIT</code> or died beforehand. They must hold all row
                locks indefinitely until the Coordinator’s disk comes back online—halting every other
                transaction touching those rows. Making the Coordinator itself a replicated Raft/Paxos group
                eliminates this single point of failure!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Notes on Data Base Operating Systems',
              authors: 'Jim Gray',
              venue: 'Operating Systems: An Advanced Course (LNCS 60)',
              year: 1978,
              note: 'Canonical formulation of Two-Phase Commit (2PC).',
            },
          ],
          terms: ['Two-Phase Commit', '2PC blocking'],
        },
        {
          id: 'paxos-commit-vs-3pc',
          title: 'Escaping 2PC Blocking: Paxos Commit (2006) vs. Skeen’s 3PC',
          subtitle:
            'Why Skeen’s Three-Phase Commit fails under network partitions, while Gray & Lamport’s Paxos Commit makes atomic commit non-blocking.',
          tag: 'Consensus Commit',
          fragments: 2,
          takeaway:
            'Skeen’s 3PC assumes synchronous failure detection and splits into split-brain under partitions; Paxos Commit replicates the coordinator’s state via Paxos/Raft to stay non-blocking under async partitions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, padding: '0.55rem 0.72rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.82rem', marginBottom: '0.2rem' }}>
                      1. Why Skeen’s Three-Phase Commit (3PC, 1981) Fails Partitions
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', background: 'var(--bg-code)', padding: '0.35rem 0.48rem', borderRadius: 5, marginBottom: '0.28rem', lineHeight: 1.48 }}>
                      Prepare → PreCommit (ACK!) → DoCommit<br />
                      Partition splits {'{PreCommitted}'} vs {'{Prepared}'}!
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Three-Phase Commit (<strong>3PC</strong>) adds a <code>PreCommit</code> round so survivors can elect a new coordinator and commit if
                      anyone reached <code>PreCommit</code>. Fatal flaw: under a real <strong>network partition</strong>{' '}
                      (asynchronous FLP world), one side can time out and <code>ABORT</code> while the other side
                      reached <code>PreCommit</code> and <code>COMMIT</code>s — violating atomicity!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, padding: '0.55rem 0.72rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.82rem', marginBottom: '0.2rem' }}>
                      2. Gray &amp; Lamport: Paxos Commit (TODS 2006)
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', background: 'var(--bg-code)', padding: '0.35rem 0.48rem', borderRadius: 5, marginBottom: '0.28rem', lineHeight: 1.48 }}>
                      N Participants = N Paxos Consensus Instances<br />
                      Tolerates F coordinator/acceptor failures · 5 msg delays!
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Instead of 1 volatile coordinator, run one <MathFormula tex="2F+1" /> Paxos instance per
                      resource manager (voting <code>Prepared</code> vs. <code>Aborted</code>). Classic 2PC is just the
                      degenerate <MathFormula tex="F=0" /> case! Fast Paxos Commit piggybacks Phase 1a for{' '}
                      <strong>zero extra WAN (Wide-Area Network) RTTs</strong> vs. 2PC in the common case.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2} focusMode="highlight">
                <div className="lab-banner lab-banner--ok" style={{ padding: '0.45rem 0.68rem', fontSize: '0.76rem' }}>
                  <strong>Production Bridge:</strong> Spanner, CockroachDB, and YugabyteDB follow Gray &amp; Lamport’s
                  exact insight — every shard <em>and</em> the transaction coordinator record live inside{' '}
                  <MathFormula tex="2F+1" /> Raft/Paxos consensus groups, never Skeen’s 3PC!
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Three-Phase Commit (3PC)', 'Paxos Commit', 'Non-Blocking Atomic Commit', 'Split-Brain'],
          notes: (
            <>
              <p>
                A classic distributed systems misconception is that <strong>Three-Phase Commit (3PC)</strong> (Dale
                Skeen, 1981) solves 2PC blocking in real networks. It does <em>not</em>!
              </p>
              <ul>
                <li>
                  <strong>Skeen&apos;s 3PC Assumption:</strong> 3PC is only non-blocking under a{' '}
                  <em>fail-stop synchronous</em> network (where timeouts distinguish a crashed node from a slow
                  link). When an asynchronous network partition isolates a subset of participants that never received{' '}
                  <code>PreCommit</code> from a subset that did, a naive timeout recovery on both halves can commit on
                  one side and abort on the other!
                </li>
                <li>
                  <strong>Gray &amp; Lamport (ACM TODS 2006) — Consensus on Transaction Commit:</strong> Jim Gray and
                  Leslie Lamport proved that atomic commit reduces to running consensus on each participant&apos;s
                  decision (<MathFormula tex="N" /> parallel Paxos instances over <MathFormula tex="2F+1" /> acceptors).
                  The transaction commits iff every instance chooses <code>Prepared</code>. With leader-driven Phase 1
                  pre-allocation, Paxos Commit matches 2PC&apos;s normal-case latency while surviving up to{' '}
                  <MathFormula tex="F" /> arbitrary node crashes without ever blocking!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Consensus on Transaction Commit',
              authors: 'Jim Gray, Leslie Lamport',
              venue: 'ACM Transactions on Database Systems (TODS)',
              year: 2006,
              note: 'Proved 2PC is the F=0 special case of Paxos Commit and explained why 3PC fails partitions.',
            },
          ],
        },
        {
          id: 'calm-theorem-and-i-confluence',
          title: 'When Can We Skip Coordination? The CALM Theorem & I-Confluence',
          subtitle:
            'Formalizing exactly which distributed database operations require 2PC/Raft consensus — and which converge safely with zero coordination.',
          tag: 'Coordination Theory',
          fragments: 2,
          takeaway:
            'CALM proves coordination is avoidable iff a program is monotonic; Bailis’s I-Confluence characterizes when concurrent invariant-safe transactions can commit locally and merge without 2PC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.52rem' }}>
                <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, padding: '0.52rem 0.68rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      1. The CALM Theorem (Hellerstein, PODS 2010 / CACM 2020)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Consistency As Logical Monotonicity:</strong> A distributed program has a{' '}
                      <strong>coordination-free</strong>, eventually consistent implementation <em>if and only if</em>{' '}
                      it is <strong>monotonic</strong> (new inputs only add facts; outputs are never retracted!).
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', background: 'var(--bg-code)', padding: '0.32rem 0.45rem', borderRadius: 5, marginTop: '0.28rem' }}>
                      Monotonic (0 sync): APPEND, UNION, CRDT G-Set<br />
                      Non-Monotonic (NEEDS sync): DELETE, NOT EXISTS, balance ≥ 0
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, padding: '0.52rem 0.68rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      2. Invariant Confluence (Bailis et al., PVLDB 2014)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      A set of transactions is <strong><MathFormula tex="\mathcal{I}" />-confluent</strong> under
                      application invariant <MathFormula tex="\mathcal{I}" /> iff whenever two states{' '}
                      <MathFormula tex="S_1, S_2" /> satisfy <MathFormula tex="\mathcal{I}" />, their merged state{' '}
                      <MathFormula tex="S_1 \sqcup S_2" /> also satisfies <MathFormula tex="\mathcal{I}" />!
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', background: 'var(--bg-code)', padding: '0.32rem 0.45rem', borderRadius: 5, marginTop: '0.28rem' }}>
                      ✓ I-Confluent (0 coord): Foreign Key (FK) with append-only IDs<br />
                      ✗ NOT I-Confluent (needs 2PC/Raft): bal ≥ 0, UNIQUE username!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2} focusMode="highlight">
                <div className="lab-banner" style={{ padding: '0.45rem 0.68rem', fontSize: '0.76rem' }}>
                  <strong>Engineering Payoff:</strong> Rather than putting <em>everything</em> behind slow global
                  consensus or abandoning safety for naive eventual consistency, use <strong>CALM / I-Confluence</strong>{' '}
                  to isolate the tiny non-monotonic core (<code>UNIQUE</code>, inventory decrement, balance{' '}
                  <code>&ge; 0</code>) behind consensus while running monotonic appends and{' '}
                  <strong>CRDTs (Conflict-Free Replicated Data Types)</strong> coordination-free!
                </div>
              </Fragment>
            </div>
          ),
          terms: ['CALM Theorem', 'Monotonicity', 'Invariant Confluence (I-Confluence)', 'CRDT', 'Coordination Avoidance'],
          notes: (
            <>
              <p>
                Two landmark results from UC Berkeley (Joe Hellerstein, Peter Alvaro, Peter Bailis) draw the exact
                mathematical boundary between operations that <em>must</em> pay Paxos/Raft/2PC latency and operations
                that can scale linearly with zero cross-node coordination:
              </p>
              <ul>
                <li>
                  <strong>CALM Theorem (Ameloot, Neven &amp; Van den Bussche, PODS 2011; Hellerstein &amp; Alvaro, CACM 2020):</strong>{' '}
                  Formalizes Joseph Hellerstein&apos;s PODS 2010 conjecture: a program computable in relational Datalog
                  has a consistent, coordination-free distributed implementation iff it is <em>monotonic</em> (adding
                  more input tuples never invalidates previously derived output tuples). Any non-monotonic operator
                  — negation (<code>NOT EXISTS</code>), universal quantification (<code>ALL</code>), deletion, or
                  threshold checks (<code>SUM &gt; 100</code>) — acts as a <em>synchronization barrier</em> where
                  replicas must wait for consensus to know no missing messages remain!
                </li>
                <li>
                  <strong>Invariant Confluence (<MathFormula tex="\mathcal{I}" />-Confluence, Bailis et al., PVLDB 2014):</strong>{' '}
                  Even stronger for OLTP databases: if every valid local transaction preserves invariant{' '}
                  <MathFormula tex="\mathcal{I}" /> (e.g., UUID primary keys, immutable audit logs, monotonically
                  increasing sequence counters, or partitioned escrow quotas), and merging two independently valid
                  database states <MathFormula tex="S_1 \sqcup S_2" /> is guaranteed to preserve{' '}
                  <MathFormula tex="\mathcal{I}" />, then distributed nodes can commit locally at memory speed and
                  replicate asynchronously. Conversely, global uniqueness (<code>UNIQUE(email)</code>) and shared
                  non-negative balances (<code>bal_1 + bal_2 &ge; 0</code>) are <em>not</em>{' '}
                  <MathFormula tex="\mathcal{I}" />-confluent — proving mathematically why NewSQL consensus + 2PC is
                  unavoidable for them!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Keeping CALM: When Distributed Consistency Is Easy',
              authors: 'Joseph M. Hellerstein, Peter Alvaro',
              venue: 'Communications of the ACM',
              year: 2020,
            },
            {
              label: 'Coordination Avoidance in Database Systems',
              authors: 'Peter Bailis, Alan Fekete, Michael J. Franklin, Ali Ghodsi, Joseph M. Hellerstein, Ion Stoica',
              venue: 'PVLDB (VLDB)',
              year: 2014,
            },
          ],
        },
        {
          id: 'ha-failover-fencing-k8s-operators',
          title: 'Production HA Operations: Fencing, K8s Operators & Cloud Failure Modes',
          subtitle:
            'Even single-primary Postgres/MySQL relies on consensus leases (etcd) for safe failover — and cloud/K8s deployments expose four subtle operational cliffs.',
          tag: 'HA & Cloud Ops',
          fragments: 2,
          takeaway:
            'Safe HA requires majority-quorum leader leases + watchdog fencing (Patroni/CloudNativePG), calibrated K8s probe/shutdown timeouts, and careful sync-standby & EBS burst budgeting.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <PatroniFencingAndK8sSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.5rem 0.72rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.79rem', marginBottom: '0.15rem' }}>
                      Kubernetes (K8s) Operators, PVCs &amp; EBS Traps
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <strong>CloudNativePG</strong> &amp; <strong>Vitess</strong> run each shard inside a{' '}
                      <strong>Kubernetes (K8s)</strong> Pod bound to a <strong>PVC (PersistentVolumeClaim)</strong>{' '}
                      backed by <strong>Amazon EBS (Elastic Block Store)</strong>. Always set{' '}
                      <code>terminationGracePeriodSeconds &gt; checkpoint_timeout</code> and guard{' '}
                      <code>livenessProbe</code> against checkpoint I/O stalls!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', padding: '0.5rem 0.72rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.79rem', marginBottom: '0.15rem' }}>
                      Git-Style Branching: Neon CoW vs. Dolt Prolly Trees
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <strong>Neon</strong> creates instant zero-copy branches via <strong>CoW (Copy-on-Write)</strong>{' '}
                      PageServer <strong>LSN (Log Sequence Number)</strong> pointers; <strong>Dolt</strong> stores
                      MySQL tables in content-addressed Merkle <strong>Prolly Trees</strong> for true SQL{' '}
                      <code>diff</code>, <code>branch</code> &amp; 3-way <code>merge</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before jumping into native NewSQL engines in Topic 10.2, Staff Engineers must master both{' '}
                <strong>fencing</strong> and the real-world <strong>cloud / Kubernetes failure modes</strong> that trip
                up production HA clusters:
              </p>
              <ul>
                <li>
                  <strong>Patroni + etcd Fencing &amp; GitHub Oct 2018 Split-Brain:</strong> Patroni stores a TTL leader
                  lease inside a Raft-backed <code>etcd</code> quorum. If the primary loses its lease, a Linux{' '}
                  <code>softdog</code> watchdog reboots or demotes it <em>before</em> promoting a standby. During
                  GitHub&apos;s Oct 2018 43-second partition, Orchestrator promoted West Coast MySQL replicas while East
                  Coast primaries kept accepting writes — causing 24+ hours of divergent binlog reconciliation.
                </li>
                <li>
                  <strong><code>synchronous_standby_names</code> Availability Freeze:</strong> Setting{' '}
                  <code>synchronous_standby_names = &apos;standby1&apos;</code> with only 1 sync replica guarantees{' '}
                  <code>RPO = 0</code>, but turns any single replica reboot or AZ blip into a <strong>total write
                  outage</strong> on the primary (commits hang forever waiting for ACK!). Always pair sync replication
                  with quorum syntax (<code>ANY 1 (s1, s2)</code> across 2+ standbys) or automated Patroni sync-fallback!
                </li>
                <li>
                  <strong>Kubernetes <code>livenessProbe</code> &amp; <code>terminationGracePeriodSeconds</code> Traps:</strong>{' '}
                  A naive <code>livenessProbe</code> running <code>SELECT 1</code> with a 3-second timeout will{' '}
                  <em>kill and restart</em> a healthy primary during a heavy checkpoint or vacuum I/O burst — turning a
                  minor latency blip into a crash recovery! Similarly, if a Pod&apos;s{' '}
                  <code>terminationGracePeriodSeconds</code> (default 30 s!) is shorter than PostgreSQL&apos;s{' '}
                  <code>checkpoint_timeout</code> / fast shutdown flush, Kubernetes sends <code>SIGKILL</code> mid-flush,
                  forcing minutes of WAL crash replay on the replacement pod.
                </li>
                <li>
                  <strong>Cloud EBS Burst Credit Exhaustion:</strong> On AWS gp2/gp3 or similar burstable cloud volumes,
                  exhausting IOPS burst credits during compaction or backups drops disk throughput to baseline — starving
                  Raft/etcd heartbeat and WAL <code>fsync()</code> writes past election timeouts and triggering false
                  failover storms!
                </li>
              </ul>
            </>
          ),
          terms: ['Patroni fencing', 'CloudNativePG', 'Vitess', 'Neon', 'Dolt Prolly Tree', 'synchronous_standby_names'],
        },
        {
          id: 'check-9-1-1-hotspot',
          title: 'Retrieval Check: Diagnosing a 16-Node Distributed Write Cliff',
          subtitle: 'Apply your partitioning mental model to a real production incident.',
          tag: 'Check 9.1.1',
          takeaway:
            'Monotonic primary keys (BIGSERIAL / raw timestamps) defeat Range Partitioning by funneling 100% of inserts onto the single rightmost range — fixing the shard key restores linear cluster throughput.',
          visual: (
            <CheckQuestion
              scenario="Cluster: 16-node Range-Partitioned distributed SQL database (CockroachDB / Spanner). Table: CREATE TABLE audit_events (event_id BIGSERIAL PRIMARY KEY, tenant_id INT, created_at TIMESTAMPTZ, payload JSONB). Workload: 40,000 INSERTs/sec across 5,000 tenants. Monitoring shows Node 14 at 100% CPU with p99 write latency spiking to 1.8 s, while Nodes 1–13 and 15–16 sit at 4% CPU."
              prompt="What is the root cause of this single-node meltdown, and which schema redesign fixes write throughput WITHOUT breaking per-tenant time-range queries?"
              options={[
                {
                  id: 'a',
                  label: 'Add 16 more nodes so auto-rebalancing splits the hot range further',
                  detail: 'Double cluster size from 16 to 32 nodes to increase total CPU.',
                },
                {
                  id: 'b',
                  label: 'Right-tail range hotspot on BIGSERIAL; change PK to (tenant_id, created_at, event_id) or hash-sharded index',
                  detail: 'Distributes writes across all tenants/buckets while keeping each tenant’s events sorted by time.',
                },
                {
                  id: 'c',
                  label: 'Increase Raft replication factor from 3 to 5 on Node 14',
                  detail: 'Add more quorum replicas to spread the write workload.',
                },
                {
                  id: 'd',
                  label: 'Switch to pure Hash Partitioning on event_id alone',
                  detail: 'Hash event_id uniformly across all 16 nodes.',
                },
              ]}
              correctId="b"
              explanation="Every new BIGSERIAL value is strictly larger than the previous one, so 100% of inserts target the single rightmost key range hosted by Node 14’s Raft leader. Adding more nodes (A) fails because the new tail range still lives on one leader; increasing Raft replicas (C) actually increases write work. Pure hash partitioning on event_id (D) spreads writes evenly but turns per-tenant time-range queries (WHERE tenant_id = ? AND created_at > ?) into full 16-node scatter-gather scans! A composite PK (tenant_id, created_at, event_id) spreads writes across 5,000 tenants while keeping each tenant’s timeline contiguous on a single range."
            />
          ),
          notes: (
            <>
              <p>
                This is one of the most frequent real-world incidents when teams migrate a PostgreSQL schema
                verbatim onto Spanner, CockroachDB, or TiDB. On single-node Postgres, a monotonic{' '}
                <code>BIGSERIAL</code> primary key is actually <em>great</em> because B+Tree leaf splits happen
                cleanly at the right edge with high buffer-pool hit rates. On a Range-Partitioned distributed
                database, that exact same pattern becomes an anti-pattern that collapses a 16-node cluster back
                into a 1-node bottleneck!
              </p>
              <Callout kind="production" title="Watch Out for Secondary Indexes on created_at Too!">
                Even if you fix the primary key to <code>UUIDv4</code>, adding a global secondary index{' '}
                <code>CREATE INDEX idx_created ON audit_events (created_at)</code> re-introduces the exact same
                right-tail hotspot on the index’s Raft range! Always scope secondary time indexes by{' '}
                <code>(tenant_id, created_at)</code> or use a hash-sharded bucket prefix.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-9-1-1b-consensus-2pc',
          title: 'Retrieval Check: Consensus Quorums & 2PC Blocking',
          subtitle: 'Verify why majority overlap and replicated coordinators are essential for distributed safety.',
          tag: 'Check 9.1.1b',
          takeaway:
            'In 2PC, two participants that both voted YES still cannot commit or abort if a single-node Coordinator crashes — only replicating the Coordinator via Consensus eliminates blocking.',
          visual: (
            <CheckQuestion
              scenario="A distributed transfer ($100 from Shard A to Shard B) uses classic single-node Two-Phase Commit (2PC). Both Shard A and Shard B acquire row locks, write PREPARED to their local WALs, and reply YES to the Coordinator. Immediately afterward, the Coordinator server suffers a permanent power supply failure before sending Phase 2 messages. Shard A queries Shard B over the network and discovers Shard B also voted YES."
              prompt="Can Shard A and Shard B safely commit (or abort) the transaction together without waiting for the Coordinator’s disk?"
              options={[
                {
                  id: 'a',
                  label: 'Yes — since both voted YES, they know all participants agreed and can safely commit together',
                  detail: 'Phase 1 unanimous YES means the Coordinator definitely decided to commit.',
                },
                {
                  id: 'b',
                  label: 'No — both shards remain BLOCKED holding locks because they cannot tell if the Coordinator timed out and aborted OR logged COMMIT before crashing',
                  detail: 'Only the Coordinator’s durable log holds the authoritative commit/abort decision.',
                },
                {
                  id: 'c',
                  label: 'Yes — they can run a 2-node majority Raft vote between Shard A and Shard B to abort',
                  detail: 'A 2-node tie-breaker overrides the Coordinator’s decision safely.',
                },
                {
                  id: 'd',
                  label: 'No — Shard A should commit immediately and Shard B should abort to break the tie',
                  detail: 'Partial commit preserves availability at the cost of $100.',
                },
              ]}
              correctId="b"
              explanation="Even knowing that BOTH shards voted YES does not resolve the ambiguity! The Coordinator may have timed out on one of the replies and written ABORT to its WAL, OR it may have written COMMIT to its WAL and already replied success to an external client before crashing (eliminating A, C, and D). Therefore, classic single-node 2PC forces Shard A and Shard B to stay BLOCKED holding locks until the Coordinator recovers. Replicating the Coordinator as a Raft/Paxos quorum (Topic 10.2) eliminates this blocking window."
            />
          ),
          notes: (
            <>
              <p>
                Notice why this ambiguity cannot be resolved by peer-to-peer gossip between Shard A and Shard B: once a
                participant writes <code>PREPARED</code> to its WAL and votes <code>YES</code>, it has surrendered the
                right to unilaterally decide the outcome. From Shard A and Shard B’s perspective, two completely
                opposite global realities look identical:
              </p>
              <ul>
                <li>
                  <strong>Reality 1 (Committed):</strong> The Coordinator received both <code>YES</code> votes, wrote{' '}
                  <code>COMMIT</code> to its local WAL, sent an ACK to the client (or told another gateway), and lost
                  power before sending <code>COMMIT</code> to A and B. If A and B abort, $100 disappears or clients see
                  acknowledged writes vanish.
                </li>
                <li>
                  <strong>Reality 2 (Aborted):</strong> One <code>YES</code> packet was delayed past the Coordinator’s
                  timeout, so the Coordinator wrote <code>ABORT</code> to its local WAL and died before broadcasting
                  <code>ABORT</code>. If A and B commit anyway, they violate atomicity!
                </li>
              </ul>
              <Callout kind="invariant" title="Why Replicating the Coordinator via Consensus Solves Blocking">
                As Jim Gray and Leslie Lamport proved in <em>Paxos Commit</em> (TODS 2006), Skeen’s 3-Phase Commit
                (3PC) still splits under asynchronous network partitions. Real NewSQL systems (Spanner, CockroachDB,
                TiKV) instead replicate every participant <em>and</em> the Transaction Coordinator record inside{' '}
                <strong>Multi-Raft / Multi-Paxos quorum groups</strong>—so if one Coordinator server crashes, a
                surviving replica in its consensus group holds the durable decision and completes Phase 2 in
                milliseconds!
              </Callout>
            </>
          ),
        },
      ],
    },

    /* -------------------------
       Section 10.1.2 — Mechanism
       ------------------------- */
    {
      id: 'distributed-queries-geo-partitioning',
      number: '10.1.2',
      title: 'Distributed Query Execution, Geo-Partitioning & Follower Reads',
      depth: 'mechanism',
      summary:
        'How distributed SQL planners execute joins and predicates across nodes (Partition Pruning, Co-located Shards, Broadcast vs. Shuffle Joins), how row-level Geo-Partitioning defeats speed-of-light latency and satisfies GDPR, and how Closed Timestamps enable <2 ms Stale Follower Reads.',
      prerequisites: [
        'Section 10.1.1: Shared-Nothing sharding, Range vs. Hash partitioning, Multi-Raft consensus',
        'Chapter 8: Hash Join, Sort-Merge Join, Semi-Join',
      ],
      terms: [
        'partition pruning',
        'co-located shards',
        'broadcast join',
        'shuffle join',
        'repartition join',
        'distributed semi-join',
        'geo-partitioning',
        'leaseholder',
        'follower read',
        'closed timestamp',
      ],
      slides: [
        {
          id: 'partition-pruning-colocated-shards',
          title: 'Distributed Execution: Partition Pruning & Co-Located Shards',
          subtitle:
            'The fastest distributed query is one that never crosses the network — smart shard keys turn N-node queries into single-node local plans.',
          tag: 'Query Routing',
          fragments: 2,
          takeaway:
            'Partition Pruning eliminates untouched shards using WHERE predicates; Co-located Sharding places related tables on the same shard key so joins stay 100% local.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ColocatedShardsSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title">1. Partition Pruning (Predicate Routing)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If the query filters on the shard key (<code>WHERE tenant_id = 42</code>), the router sends
                      1 RPC to Shard 2 instead of scattering across all <MathFormula tex="P" /> shards. Missing the
                      shard key forces an <MathFormula tex="O(P)" /> scatter-gather whose tail latency equals the{' '}
                      <strong>slowest</strong> of all <MathFormula tex="P" /> shards!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title">2. Co-Located Shards (Zero-Shuffle Joins)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In multi-tenant SaaS (Citus, Vitess, Spanner <strong>Interleaved Tables</strong>), sharding{' '}
                      <code>users</code>, <code>orders</code>, and <code>line_items</code> on the exact same{' '}
                      <code>tenant_id</code> guarantees matching rows live on the same machine — allowing local
                      Chapter 8 Hash/Index Joins and even <strong>single-shard ACID transactions</strong> (0 2PC!).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Watch Out for Skewed Mega-Tenants:</strong> If Tenant #1 owns 40% of your entire platform’s
                    data, co-locating all of Tenant #1 onto one shard creates a <em>tenant hotspot</em>. Systems like
                    Citus support isolating giant tenants onto dedicated shards (<code>isolate_tenant_to_new_shard</code>).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 9, the single-node query optimizer minimized disk page I/O and CPU cycles. In a
                distributed database, <strong>network bytes and network round-trips</strong> dominate the cost
                model. Two schema-and-planner techniques eliminate network traffic entirely for OLTP workloads:
              </p>
              <ul>
                <li>
                  <strong>Partition Pruning:</strong> The distributed optimizer inspects filter predicates
                  against the partition catalog (hash ring or range metadata) at plan time and prunes every
                  shard that cannot possibly contain matching rows. This prevents tail-latency amplification:
                  if a single shard has a 1% chance of a 50 ms GC pause, a 100-shard scatter-gather query has a{' '}
                  <MathFormula tex="1 - 0.99^{100} = 63.4\%" /> chance of hitting that 50 ms stall!
                </li>
                <li>
                  <strong>Co-Located Sharding &amp; Interleaved Tables:</strong> By partitioning parent and
                  child tables on the same distribution key (<code>tenant_id</code> or <code>customer_id</code>),
                  all rows for a given tenant reside in the exact same shard. Google Spanner takes this even
                  further with <strong>Interleaved Tables</strong> (<code>INTERLEAVE IN PARENT users</code>),
                  physically storing child <code>orders</code> rows immediately adjacent to their parent{' '}
                  <code>users</code> row inside the exact same sorted LSM key range — giving both single-shard
                  locality AND single disk-block read locality!
                </li>
              </ul>
              <Callout kind="invariant" title="Co-Location Turns Distributed ACID into Local ACID">
                If a transaction reads and updates <code>users</code>, <code>orders</code>, and{' '}
                <code>ledger</code> all under <code>tenant_id = 42</code> on a co-located shard, the engine
                skips Two-Phase Commit completely and commits with a single local Raft/Paxos log write!
              </Callout>
              <Callout kind="pitfall" title="Multi-Tenant Shard Isolation & Scatter-Gather DoS Defense">
                In shared-nothing multi-tenant SQL clusters, forgetting <code>tenant_id</code> in a query
                predicate is both a security vulnerability and a stability hazard: it can leak cross-tenant rows
                and trigger a full-cluster <MathFormula tex="O(P)" /> scatter-gather DoS. Always enforce mandatory{' '}
                <code>tenant_id</code> predicates via PostgreSQL Row-Level Security (RLS) or query-router
                rewriting rules, and set strict per-tenant statement timeouts / concurrency caps.
              </Callout>
            </>
          ),
          terms: ['partition pruning', 'co-located shards'],
        },
        {
          id: 'broadcast-vs-shuffle-joins',
          title: 'Cross-Shard Joins: Broadcast vs. Shuffle (Repartition) Join',
          subtitle:
            'When two tables are NOT co-located on the join key, the distributed engine must move data across the network — choosing the wrong strategy wastes 100× bandwidth.',
          tag: 'Distributed Joins',
          fragments: 2,
          takeaway:
            'Broadcast Join ships a small table R to all P shards for (P−1)|R| bytes; Shuffle Join re-hashes two huge tables across the cluster for ((P−1)/P)(|R|+|S|) bytes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BroadcastVsShuffleSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title">Quantitative Crossover Math (P Shards)</div>
                    <MathFormula
                      tex="\text{Broadcast wins iff } (P - 1)|R| < \frac{P - 1}{P}(|R| + |S|) \iff |R| < \frac{|S|}{P - 1}"
                      display
                    />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      With <MathFormula tex="P = 16" /> and <MathFormula tex="|S| = 10\text{ GB}" />, Broadcast
                      transfers less network data whenever <MathFormula tex="|R| < 667\text{ MB}" /> (and stays fast
                      as long as <MathFormula tex="|R|" /> fits in each shard’s RAM hash table!).
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title">Optimization: Distributed Semi-Join (Bloom Filter)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      What if <MathFormula tex="R" /> is 500 MB (wide rows) but only 1% of <MathFormula tex="S" />{' '}
                      matches? Ship a tiny <strong>1 MB Bloom filter</strong> of <MathFormula tex="R" />’s join keys
                      to every shard holding <MathFormula tex="S" />, drop 99% of non-matching rows of{' '}
                      <MathFormula tex="S" /> <em>locally</em>, and shuffle only the 1% survivors!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Connection to Chapter 9 (Cardinality Estimation):</strong> Just like single-node Nested
                    Loop vs. Hash Join, if the distributed optimizer underestimates <MathFormula tex="|R|" /> as 5 MB
                    when it is actually 5 GB, choosing a <strong>Broadcast Join</strong> blasts 75 GB across the
                    network and OOM-kills (Out-Of-Memory) every worker node!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose an analytics or reporting query joins <code>orders</code> (sharded by{' '}
                <code>order_id</code>, 10 GB across <MathFormula tex="P = 16" /> nodes) with{' '}
                <code>products</code> (sharded by <code>product_id</code>) on <code>orders.product_id = products.id</code>.
                Because the two tables are partitioned on different keys, matching tuples live on different
                machines. Distributed SQL engines (CockroachDB DistSQL, Spanner, TiDB, Spark, Trino) pick
                between three physical network exchange operators:
              </p>
              <ol>
                <li>
                  <strong>Broadcast (Replicated) Join:</strong> Replicates the smaller input <MathFormula tex="R" />{' '}
                  in full to every node holding a partition of the larger table <MathFormula tex="S" />. Each node
                  builds an in-memory hash table on <MathFormula tex="R" /> and streams its local partition of{' '}
                  <MathFormula tex="S" /> through it. Total network bytes moved:{' '}
                  <MathFormula tex="(P - 1) \cdot |R|" /> (assuming <MathFormula tex="R" /> starts evenly split
                  across the <MathFormula tex="P" /> nodes, each node sends its <MathFormula tex="|R|/P" /> slice
                  to the other <MathFormula tex="P - 1" /> nodes).
                </li>
                <li>
                  <strong>Shuffle (Hash Repartition) Join:</strong> Every node hashes both its local rows of{' '}
                  <MathFormula tex="R" /> and <MathFormula tex="S" /> by <code>hash(join_key) mod P</code> and
                  sends each row to its target worker. Roughly <MathFormula tex="1/P" /> of rows happen to stay
                  local; the remaining <MathFormula tex="(P - 1)/P" /> cross the wire. Total network bytes:{' '}
                  <MathFormula tex="\frac{P - 1}{P}(|R| + |S|)" />. Once shuffled, all matching keys reside on the
                  same node and execute a standard local Grace Hash Join (Chapter 8).
                </li>
                <li>
                  <strong>Distributed Lookup Join (Index Join):</strong> When the outer side produces only a
                  handful of rows (e.g., 50 rows after a selective filter) and the inner table is indexed on the
                  join key, the engine batches those 50 keys into targeted key-lookup RPCs to the exact shards
                  owning those keys—avoiding scanning or shuffling the huge inner table at all!
                </li>
              </ol>
              <Callout kind="pitfall" title="Shuffle Skew (The Straggler Partition)">
                If 30% of all <code>orders</code> rows have <code>product_id = NULL</code> or belong to one viral
                SKU, a Shuffle Join hashes all 30% to a single worker node, causing disk spill and a 20× slowdown
                while 15 other workers sit idle. Production engines detect skew at runtime (AQE, Chapter 9) and
                split/salt hot keys.
              </Callout>
            </>
          ),
          terms: ['broadcast join', 'shuffle join', 'repartition join', 'distributed semi-join'],
        },
        {
          id: 'leaseholders-and-follower-reads',
          title: 'Beating Read Latency: Leaseholders & Stale Follower Reads',
          subtitle:
            'Even inside a consensus group, you don’t need a quorum round-trip for every read — and with Closed Timestamps, remote non-voting followers serve consistent reads in <2 ms!',
          tag: 'Read Optimization',
          fragments: 2,
          takeaway:
            'Leader Leases give 0-RTT strong reads at the Leaseholder; Closed Timestamps let any nearby non-leader replica (Follower / Learner) serve consistent historical snapshots without contacting the leader.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <ClosedTimestampTimelineSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Strong Local Reads via Leader Leases (0 RTT)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of pinging a quorum on every <code>SELECT</code>, the Raft/Paxos group grants one
                      node an exclusive time-bounded <strong>Leader Lease (Leaseholder)</strong> (e.g., 9 s). While
                      valid, no other node can accept writes—so the Leaseholder serves strictly fresh reads from
                      local RAM/disk in <strong>0 network RTTs</strong>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Global &lt;2 ms Follower Reads via Closed Timestamps
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      The Leaseholder periodically advances a <strong>Closed Timestamp</strong>{' '}
                      <MathFormula tex="t_{\text{closed}}" /> (~3 s behind <code>now()</code>), promising never to
                      accept writes at <MathFormula tex="\le t_{\text{closed}}" />. Any nearby{' '}
                      <strong>non-voting follower (Learner)</strong> caught up past{' '}
                      <MathFormula tex="t_{\text{closed}}" /> serves <code>AS OF SYSTEM TIME</code> queries locally
                      in <strong>1.5 ms</strong>!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Crucial Distinction from Async MySQL Replicas:</strong> A Follower Read at{' '}
                    <MathFormula tex="t_{\text{closed}}" /> is slightly stale in wall-clock time (~4.8 s),{' '}
                    <strong>NOT inconsistent</strong>! Unlike async read replicas that can show torn cross-shard
                    states, a closed-timestamp read across 50 shards sees an <em>exact, globally consistent MVCC snapshot</em> at timestamp <MathFormula tex="t" />!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception about strongly consistent distributed databases (Spanner, CockroachDB)
                is that every <code>SELECT</code> must run a slow cross-node consensus round. Two mechanisms
                make reads blazing fast in production:
              </p>
              <ol>
                <li>
                  <strong>Leader Leases (Leaseholders):</strong> In Raft/Paxos, a leader could lose leadership
                  during a network partition without immediately realizing it. To avoid checking a quorum on
                  every read, the Raft group elects a <strong>Leaseholder</strong> with an exclusive time lease
                  (e.g., 9 seconds, renewed via heartbeats). Because no other replica is permitted to become
                  leaseholder or commit writes until the previous lease expires (bounded by clock drift), the
                  leaseholder can serve linearizable/serializable reads straight from local memory with zero
                  extra network hops.
                </li>
                <li>
                  <strong>Stale / Follower Reads with Closed Timestamps:</strong> For global read-heavy tables
                  (product catalogs, configuration, dashboards, social feeds), reading data that is 5 seconds
                  old is completely acceptable—as long as it is <em>consistent</em> (no partial transactions,
                  no broken foreign keys). Every Leaseholder continuously emits a <strong>Closed Timestamp</strong>{' '}
                  <MathFormula tex="t_{\text{closed}}" /> (typically 3 seconds behind current time) and promises
                  to reject any future write whose timestamp is <MathFormula tex="\le t_{\text{closed}}" />.
                  Because MVCC keeps older versions (Chapter 6), a non-voting replica (Raft Learner) in Tokyo
                  that has applied the Raft log through <MathFormula tex="t_{\text{closed}}" /> knows with 100%
                  mathematical certainty that it holds the complete truth as of <MathFormula tex="t_{\text{closed}}" />—and
                  answers global queries in 1–2 ms!
                </li>
              </ol>
              <Callout kind="production" title="Global Tables in CockroachDB Use Non-Blocking Writes + Local Reads">
                CockroachDB’s <code>LOCALITY GLOBAL</code> tables take this a step further: writes wait slightly
                longer (pushing their commit timestamp slightly into the future past the uncertainty window) so
                that <em>every</em> region’s non-voting follower can serve <strong>fresh, zero-staleness</strong>{' '}
                reads locally in ~2 ms!
              </Callout>
            </>
          ),
          terms: ['leaseholder', 'follower read', 'closed timestamp'],
        },
        {
          id: 'geo-partitioning-multi-region',
          title: 'Geo-Partitioning & Multi-Region Latency Physics',
          subtitle:
            'How global NewSQL databases achieve 2 ms local reads/writes AND strict GDPR (EU General Data Protection Regulation) data residency inside a single globally serializable SQL database.',
          tag: 'Multi-Region',
          fragments: 2,
          takeaway:
            'Row-level Geo-Partitioning pins each user’s rows and Raft Leaseholders inside their home region — collapsing 80–160 ms cross-ocean RTTs to 2–4 ms while preserving global SQL semantics.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GeoPartitioningSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>REGIONAL BY ROW</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      User profiles, orders, bank accounts. Each row carries a hidden/explicit region column
                      pinning its Raft/Paxos Leaseholder + voters to the user’s home region (~2–4 ms writes).
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>GLOBAL TABLE</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Read-mostly reference catalogs (currencies, SKUs, feature flags). Replicated everywhere for
                      fast local reads in every region; rare writes pay global consensus RTT!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>SURVIVAL GOAL</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Zone Survival:</strong> all 3 voters in 3 AZs of 1 region (2 ms writes).<br />
                      <strong>Region Survival:</strong> voters spread across 3 regions (pays WAN RTT on every write!).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>The CAP / PACELC Physics Trade-Off Made Concrete:</strong> Under the{' '}
                    <strong>CAP / PACELC</strong> theorem (Brewer / Abadi: during a Partition choose Consistency vs.
                    Availability; Else choose Latency vs. Consistency), surviving an entire <em>region</em> outage
                    with zero data loss (<strong>RPO = 0</strong>) forces every write to wait for a remote-region
                    quorum ACK (30–80 ms WAN RTT)!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Running a single global database across North America, Europe, and Asia introduces a brutal
                latency trap: if a 3-replica Raft group places 1 replica in Virginia, 1 in Frankfurt, and 1 in
                Tokyo, then <em>every</em> write must collect a majority quorum (2 of 3), forcing at least an
                80 ms transatlantic RTT on every <code>INSERT</code> or <code>UPDATE</code>!
              </p>
              <p>
                Modern NewSQL engines (CockroachDB Multi-Region SQL, Google Spanner Geo-Partitioning /
                Placement) solve this with <strong>Row-Level Geo-Partitioning</strong>:
              </p>
              <ul>
                <li>
                  The table’s primary key is transparently prefixed with a region identifier (e.g.,{' '}
                  <code>(region, user_id)</code>). Because ranges are sorted by primary key, all{' '}
                  <code>eu-central-1</code> rows automatically group into contiguous ranges separate from{' '}
                  <code>us-east-1</code> rows.
                </li>
                <li>
                  Zone-placement policies pin the Raft/Paxos <strong>Leaseholder (Leader)</strong> and voting
                  replicas of <code>eu-central-1</code> ranges inside Frankfurt AZs. European users experience
                  2–4 ms local reads and writes, AND European personal data never touches disks outside the EU
                  (satisfying GDPR data domicile laws).
                </li>
                <li>
                  Meanwhile, applications still query one unified SQL table! A global billing job joining US
                  and EU rows still executes with full ACID serializability—paying the 80 ms WAN cost only on
                  the rare cross-region transactions that genuinely touch both continents.
                </li>
              </ul>
              <Callout kind="production" title="Watch Out for Global Secondary Indexes on Geo-Partitioned Tables">
                If you add <code>CREATE UNIQUE INDEX idx_email ON users(email)</code> without scoping or
                partitioning it, that secondary index spans all regions globally. Every EU user signup now has
                to reach across the Atlantic to check email uniqueness—destroying your 2 ms local write SLA!
              </Callout>
            </>
          ),
          terms: ['geo-partitioning'],
        },
        {
          id: 'check-9-1-2-distributed-join',
          title: 'Retrieval Check: Choosing the Right Distributed Join & Read Path',
          subtitle: 'Compute exact network bytes and diagnose a multi-region bottleneck.',
          tag: 'Check 9.1.2',
          takeaway:
            'Always compare (P−1)|R| vs. ((P−1)/P)(|R|+|S|) for cross-shard joins, and use Closed-Timestamp Follower Reads (or Global Tables) to keep cross-continent catalog lookups under 2 ms.',
          visual: (
            <CheckQuestion
              scenario="A 20-shard cluster holds two un-co-located tables: orders (20 GB total, sharded by order_id) and promo_campaigns (8 MB total, sharded by campaign_id). An analytics query runs: SELECT c.name, SUM(o.total) FROM orders o JOIN promo_campaigns c ON o.campaign_id = c.id GROUP BY c.name."
              prompt="Which distributed join strategy minimizes network transfer, and roughly how many bytes cross the network?"
              options={[
                {
                  id: 'a',
                  label: 'Shuffle (Repartition) Join — transfers ~19.0 GB across the cluster',
                  detail: 'Re-hash both orders and promo_campaigns by campaign_id across all 20 shards.',
                },
                {
                  id: 'b',
                  label: 'Broadcast Join — ships promo_campaigns to all 20 shards (~152 MB total)',
                  detail: 'orders (20 GB) stays completely stationary on its local shards; partial GROUP BY runs locally too!',
                },
                {
                  id: 'c',
                  label: 'Co-located Local Join — transfers 0 bytes',
                  detail: 'Both tables already share the same shard key so no network exchange is needed.',
                },
                {
                  id: 'd',
                  label: 'Pull both tables to the SQL Gateway node — transfers 20.008 GB',
                  detail: 'Execute a single-node Hash Join on the coordinator.',
                },
              ]}
              correctId="b"
              explanation="Because orders is sharded by order_id and promo_campaigns by campaign_id, they are NOT co-located (eliminating C). A Shuffle Join (A) would move (19/20) × (20 GB + 8 MB) ≈ 19.01 GB over the network! A Broadcast Join (B) ships only the tiny 8 MB promo_campaigns table to the other 19 shards: 19 × 8 MB = 152 MB — a 125× reduction in network traffic! Even better, each shard computes a local partial SUM(o.total) per campaign_id and sends only tiny aggregated totals back to the coordinator."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the crossover formula predicts the winner: Broadcast beats Shuffle whenever{' '}
                <MathFormula tex="|R| < \frac{|S|}{P - 1}" />. With <MathFormula tex="P = 20" /> shards and{' '}
                <MathFormula tex="|S| = 20\text{ GB}" />, the crossover threshold is{' '}
                <MathFormula tex="20\text{ GB} / 19 \approx 1.05\text{ GB}" />. Because{' '}
                <code>promo_campaigns</code> is only 8 MB (more than 130× below the threshold), broadcasting it moves
                just <MathFormula tex="19 \times 8\text{ MB} = 152\text{ MB}" /> instead of shuffling{' '}
                <MathFormula tex="(19/20) \times 20.008\text{ GB} \approx 19.01\text{ GB}" />.
              </p>
              <p>
                Combining a <strong>Broadcast Join</strong> with <strong>Two-Stage Distributed Aggregation</strong>{' '}
                (local partial <code>GROUP BY</code> on each shard followed by a final merge aggregation at the
                gateway) is the bread-and-butter plan shape in distributed SQL and{' '}
                <strong>MPP (Massively Parallel Processing)</strong> analytics engines—where many independent worker
                nodes process partitioned slices in parallel. Here, 20 GB of <code>orders</code> never leaves its
                local SSD/RAM—only 152 MB of <code>promo_campaigns</code> plus a few kilobytes of partial sums ever
                traverse the network!
              </p>
              <Callout kind="pitfall" title="Watch the Two Failure Modes of Broadcast Joins">
                First, if stale table statistics cause the planner to mis-estimate a 5 GB table as 8 MB, broadcasting
                it triggers cluster-wide Out-Of-Memory (OOM) crashes. Second, if <code>promo_campaigns</code> grows
                wide (e.g., 800 MB) and only 1% of <code>orders</code> matches, switch to a{' '}
                <strong>Distributed Semi-Join</strong> (send a 1 MB Bloom filter of keys first) before shipping rows.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-9-1-2b-geo-follower-reads',
          title: 'Retrieval Check: Geo-Partitioning & Closed-Timestamp Read Path',
          subtitle: 'Diagnose how to drop a 160 ms intercontinental catalog read down to <2 ms safely.',
          tag: 'Check 9.1.2b',
          takeaway:
            'Closed-Timestamp Follower Reads let remote non-voting replicas serve globally consistent MVCC snapshots in <2 ms without risking torn reads or moving write Leaseholders.',
          visual: (
            <CheckQuestion
              scenario="An e-commerce company stores its product_catalog table (5 GB, updated ~20 times/min) with all Raft Leaseholders in us-east-1 (Virginia). Checkout users in Tokyo complain that loading product details takes 160 ms per query because every SELECT crosses the Pacific to the US-East Leaseholder. Product specs can safely be up to 5 seconds stale, but foreign-key consistency across catalog + pricing tables must NEVER break."
              prompt="Which distributed read-path design cuts Tokyo read latency from 160 ms to <2 ms while preserving cross-table transactional consistency?"
              options={[
                {
                  id: 'a',
                  label: 'Move all Raft Leaseholders to Tokyo so Tokyo reads take 1.5 ms',
                  detail: 'Relocate primary consensus leadership from Virginia to Tokyo.',
                },
                {
                  id: 'b',
                  label: 'Place a non-voting Raft Learner replica in Tokyo and query AS OF SYSTEM TIME ≤ t_closed (Closed-Timestamp Follower Read)',
                  detail: 'Tokyo serves a globally consistent MVCC snapshot locally in ~1.5 ms with zero impact on US-East write quorums.',
                },
                {
                  id: 'c',
                  label: 'Stream asynchronous MySQL binlogs to a Tokyo replica and read at READ UNCOMMITTED',
                  detail: 'Allow Tokyo queries to read partial cross-shard updates without timestamps.',
                },
                {
                  id: 'd',
                  label: 'Change replication factor to 5 voters across US-East, EU, and Tokyo for every write',
                  detail: 'Add voting replicas in Tokyo so every write collects cross-Pacific ACKs.',
                },
              ]}
              correctId="b"
              explanation="Moving the Leaseholder to Tokyo (A) simply shifts the 160 ms RTT onto US-East users and writers. Async binlog replication (C) can expose replication-lag inconsistencies across shards. Adding Tokyo voters (D) slows down every write across the Pacific without making Tokyo the Leaseholder for fresh reads! Placing a non-voting Learner replica in Tokyo and querying with Closed Timestamps (B) lets Tokyo serve 100% transactionally consistent MVCC snapshots locally in ~1.5 ms while US-East writes pay zero extra quorum RTT."
            />
          ),
          notes: (
            <>
              <p>
                Why does a <strong>Closed-Timestamp Follower Read</strong> solve this cleanly where naive async read
                replicas fail? Every Raft Leaseholder in <code>us-east-1</code> continuously advances a{' '}
                <MathFormula tex="t_{\text{closed}}" /> watermark (~3 seconds behind wall time) and guarantees never to
                accept future writes at timestamps <MathFormula tex="\le t_{\text{closed}}" />. When the Tokyo
                non-voting Raft Learner has applied the Raft log past <MathFormula tex="t_{\text{closed}}" />, it holds
                the exact, complete MVCC state of all tables as of <MathFormula tex="t_{\text{closed}}" />—so a
                transactional join across <code>product_catalog</code> and <code>pricing</code> never observes torn
                half-committed updates!
              </p>
              <p>
                Notice how cleanly <strong>Closed-Timestamp Follower Reads</strong> and{' '}
                <strong>GLOBAL Tables</strong> compose:
              </p>
              <ul>
                <li>
                  <strong>5-second staleness acceptable (catalogs, configs, leaderboards):</strong> Place non-voting
                  Learners in each edge region and query <code>AS OF SYSTEM TIME</code> at{' '}
                  <MathFormula tex="t_{\text{closed}}" /> for ~1.5 ms local reads with zero write-latency penalty in
                  <code>us-east-1</code>.
                </li>
                <li>
                  <strong>Zero-staleness fresh reads required everywhere (feature flags, FX rates):</strong> Mark the
                  table <code>LOCALITY GLOBAL</code> (CockroachDB): rare writes wait slightly longer across the
                  uncertainty window so every regional Learner serves fresh local reads in ~2 ms.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
