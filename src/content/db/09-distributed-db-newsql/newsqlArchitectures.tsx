import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { NewSqlTransactionLab } from './labs/NewSqlTransactionLab';

/* =========================
   Inline SVG Diagrams (9.2)
   ========================= */

function SpannerArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Google Spanner architecture layering 2PC Transaction Managers and 2PL Lock Tables on top of Multi-Paxos groups backed by Colossus distributed storage"
    >
      <rect x="8" y="8" width="784" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="400" y="27" textAnchor="middle" fontSize="11.4" fontWeight="750" fill="var(--text)">
        Google Spanner: Layering 2PC + 2PL Over Replicated Multi-Paxos Groups
      </text>
      <text x="400" y="42" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Every 2PC participant AND coordinator is a replicated Paxos group — eliminating classic single-node 2PC blocking!
      </text>

      {/* Paxos Group A (Coordinator) */}
      <rect x="24" y="54" width="356" height="128" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="202" y="72" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--accent)">
        Paxos Group A (US-East) — 2PC Coordinator Group
      </text>

      {/* Leader Box */}
      <rect x="38" y="80" width="166" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="121" y="95" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--accent)">
        Paxos Leader ★
      </text>
      <text x="121" y="110" textAnchor="middle" fontSize="7.9" fill="var(--text)" className="mono">
        2PL Lock Table + Txn Mgr
      </text>
      <text x="121" y="124" textAnchor="middle" fontSize="7.7" fill="var(--ok)" className="mono">
        TrueTime Commit-Wait
      </text>
      <text x="121" y="136" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)" className="mono">
        Tablet LSM on Colossus
      </text>

      {/* Followers */}
      <rect x="216" y="80" width="150" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="291" y="98" textAnchor="middle" fontSize="8" fill="var(--text-secondary)" className="mono">
        Replica 2 (Paxos Log)
      </text>
      <rect x="216" y="114" width="150" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="291" y="132" textAnchor="middle" fontSize="8" fill="var(--text-secondary)" className="mono">
        Replica 3 (Paxos Log)
      </text>

      <text x="202" y="166" textAnchor="middle" fontSize="8.1" fontWeight="650" fill="var(--accent)" className="mono">
        If Leader A dies → Replica 2 inherits durable Commit log!
      </text>

      {/* Paxos Group B (Participant) */}
      <rect x="420" y="54" width="356" height="128" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="598" y="72" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--teal)">
        Paxos Group B (US-West) — 2PC Participant Group
      </text>

      <rect x="434" y="80" width="166" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="517" y="95" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--teal)">
        Paxos Leader ★
      </text>
      <text x="517" y="110" textAnchor="middle" fontSize="7.9" fill="var(--text)" className="mono">
        2PL Lock Table + Participant
      </text>
      <text x="517" y="124" textAnchor="middle" fontSize="7.7" fill="var(--warn)" className="mono">
        Logs PREPARE to Paxos!
      </text>
      <text x="517" y="136" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)" className="mono">
        Tablet LSM on Colossus
      </text>

      <rect x="612" y="80" width="150" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="687" y="98" textAnchor="middle" fontSize="8" fill="var(--text-secondary)" className="mono">
        Replica 2 (Paxos Log)
      </text>
      <rect x="612" y="114" width="150" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="687" y="132" textAnchor="middle" fontSize="8" fill="var(--text-secondary)" className="mono">
        Replica 3 (Paxos Log)
      </text>

      <text x="598" y="166" textAnchor="middle" fontSize="8.1" fontWeight="650" fill="var(--teal)" className="mono">
        Multi-version LSM (key, timestamp) → lock-free RO reads!
      </text>

      {/* 2PC Arrow between Groups (rendered LAST so Group B never clips arrowheads or badge!) */}
      <line x1="380" y1="104" x2="420" y2="104" stroke="var(--purple)" strokeWidth="2.2" />
      <polygon points="420,104 413,100 413,108" fill="var(--purple)" />
      <polygon points="380,104 387,100 387,108" fill="var(--purple)" />
      <rect x="366" y="112" width="68" height="20" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="400" y="125" textAnchor="middle" fontSize="8" fontWeight="750" fill="var(--purple)" className="mono">
        2PC RPC
      </text>
    </svg>
  );
}

function HlcAndUncertaintySvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Hybrid Logical Clock 2-node RPC update rule and Read Uncertainty Interval timeline showing why a write at 108 ms triggers a restart for a reader at 100 ms"
    >
      {/* Left: Worked HLC Update Rule */}
      <rect x="8" y="8" width="382" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="199" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--purple)">
        HLC RPC Trace: Fast Node A → Lagging Node B
      </text>
      <text x="199" y="42" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)" className="mono">
        Hybrid Logical Clock (l, c): l = max(wall, msg.l, prev.l); c++ on tie
      </text>

      <rect x="22" y="54" width="150" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="97" y="72" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--accent)">
        Node A (NTP Fast)
      </text>
      <text x="97" y="88" textAnchor="middle" fontSize="8" fill="var(--text)" className="mono">
        wall = 100 ms
      </text>
      <text x="97" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)" className="mono">
        HLC_A = (100, 0)
      </text>

      <line x1="172" y1="83" x2="224" y2="83" stroke="var(--purple)" strokeWidth="2.1" />
      <polygon points="226,83 219,79 219,87" fill="var(--purple)" />
      <text x="199" y="75" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--purple)" className="mono">
        RPC(100,0)
      </text>

      <rect x="228" y="54" width="148" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="302" y="72" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--purple)">
        Node B (NTP Slow)
      </text>
      <text x="302" y="88" textAnchor="middle" fontSize="8" fill="var(--danger)" className="mono">
        wall = 95 ms (lag!)
      </text>
      <text x="302" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)" className="mono">
        HLC_B = (100, 1)
      </text>

      <rect x="22" y="122" width="354" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="34" y="139" fontSize="8" fontWeight="700" fill="var(--text)" className="mono">
        B receives msg (100, 0) while B’s NTP wall = 95 ms:
      </text>
      <text x="34" y="154" fontSize="7.8" fill="var(--text-secondary)" className="mono">
        l' = max(95, 100, 95) = 100 ms  |  c' = 0 + 1 = 1
      </text>
      <text x="34" y="169" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        ✓ Causal order preserved (100,1) &gt; (100,0) without waiting!
      </text>

      {/* Right: Read Uncertainty Interval Timeline */}
      <rect x="410" y="8" width="382" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="601" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Read Uncertainty Window: (t_read, t_read + max_offset]
      </text>
      <text x="601" y="42" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Without Commit-Wait, an earlier write on a fast node can carry a higher HLC!
      </text>

      {/* Uncertainty Band */}
      <line x1="432" y1="88" x2="770" y2="88" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="478" y="68" width="236" height="40" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="596" y="83" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--danger)" className="mono">
        Uncertainty Window (100, 250] ms
      </text>
      <text x="596" y="99" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)" className="mono">
        max_offset = 150 ms
      </text>

      {/* T2 Read Marker */}
      <circle cx="478" cy="88" r="5.5" fill="var(--accent)" />
      <text x="478" y="59" textAnchor="middle" fontSize="7.9" fontWeight="750" fill="var(--accent)" className="mono">
        T₂ starts @ 100
      </text>

      {/* T1 Write Marker */}
      <circle cx="556" cy="88" r="5.5" fill="var(--warn)" />
      <text x="556" y="124" textAnchor="middle" fontSize="7.9" fontWeight="750" fill="var(--warn)" className="mono">
        T₁ write @ 108!
      </text>

      <rect x="424" y="132" width="354" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="436" y="149" fontSize="8" fontWeight="700" fill="var(--danger)">
        Ambiguous: Did T₁ (@ 108) happen BEFORE or AFTER T₂ (@ 100)?
      </text>
      <text x="436" y="165" fontSize="7.8" fill="var(--text-secondary)">
        Fix: T₂ bumps read ts → (108, 1) (after T₁) and performs a Read Restart!
      </text>
    </svg>
  );
}

function CockroachParallelCommitSvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="CockroachDB Parallel Commits cutting multi-range transaction commit latency from 2 sequential consensus RTTs down to 1 consensus RTT"
    >
      {/* Left: Naive 2-RTT Commit */}
      <rect x="8" y="8" width="380" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="198" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--warn)">
        Classic Intent Commit: 2 Sequential RTTs
      </text>

      <rect x="24" y="42" width="348" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="36" y="59" fontSize="8.6" fontWeight="700" fill="var(--text)" className="mono">
        RTT 1: Write Intents (Key A, Key B) via Multi-Raft
      </text>
      <text x="36" y="75" fontSize="7.9" fill="var(--text-muted)">
        Must wait until ALL intents are Raft-committed before flipping Txn Record!
      </text>

      <line x1="198" y1="86" x2="198" y2="104" stroke="var(--warn)" strokeWidth="2" />
      <polygon points="198,106 193,99 203,99" fill="var(--warn)" />

      <rect x="24" y="108" width="348" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="36" y="125" fontSize="8.6" fontWeight="700" fill="var(--warn)" className="mono">
        RTT 2: Flip Txn Record (PENDING → COMMITTED)
      </text>
      <text x="36" y="141" fontSize="7.9" fill="var(--text-secondary)">
        Client blocked for 2× WAN RTT (~120+ ms across US-East ↔ US-West)!
      </text>

      <text x="198" y="175" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--warn)" className="mono">
        Total Client Commit Wait = 2 Consensus RTTs
      </text>

      {/* Right: Parallel Commits (SIGMOD 2020) */}
      <rect x="412" y="8" width="380" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="602" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Parallel Commits (Taft et al., SIGMOD 2020): 1 RTT!
      </text>

      <rect x="428" y="42" width="166" height="68" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="511" y="60" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--accent)" className="mono">
        Parallel RPC 1
      </text>
      <text x="511" y="76" textAnchor="middle" fontSize="7.9" fill="var(--text)" className="mono">
        Write Intents (A, B)
      </text>
      <text x="511" y="92" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        In-flight via Multi-Raft
      </text>

      <rect x="610" y="42" width="166" height="68" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="693" y="60" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--ok)" className="mono">
        Parallel RPC 2
      </text>
      <text x="693" y="76" textAnchor="middle" fontSize="7.9" fill="var(--text)" className="mono">
        Txn Record = STAGING
      </text>
      <text x="693" y="92" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Lists keys {'{A, B}'} inline!
      </text>

      <rect x="428" y="120" width="348" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="602" y="136" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--ok)" className="mono">
        Both ACKed → IMPLICITLY COMMITTED! Return to Client!
      </text>
      <text x="602" y="149" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        (STAGING → COMMITTED flip &amp; intent cleanup happen asynchronously!)
      </text>

      <text x="602" y="175" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--ok)" className="mono">
        Total Client Commit Wait = 1 Consensus RTT (50% faster!)
      </text>
    </svg>
  );
}

function TidbHtapArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="TiDB HTAP architecture with stateless TiDB SQL nodes, Placement Driver TSO, TiKV Multi-Raft RocksDB row storage, and TiFlash Raft Learner columnar replicas"
    >
      <rect x="8" y="6" width="784" height="172" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="400" y="24" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--text)">
        TiDB / TiKV / TiFlash: Centralized TSO + Percolator 2PC + Real-Time HTAP (OLTP + OLAP)
      </text>

      {/* Top Left: Stateless TiDB SQL */}
      <rect x="26" y="36" width="340" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="196" y="53" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--accent)">
        TiDB Stateless SQL Layer (MySQL Wire Protocol)
      </text>
      <text x="196" y="68" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)" className="mono">
        Optimizer routes OLTP → TiKV · Heavy OLAP → TiFlash!
      </text>

      {/* Top Right: PD Central TSO */}
      <rect x="434" y="36" width="340" height="42" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="604" y="53" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--purple)">
        Placement Driver (PD) — Timestamp Oracle (TSO)
      </text>
      <text x="604" y="68" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)" className="mono">
        Issues monotonic 64-bit start_ts &amp; commit_ts (1-DC Raft)
      </text>

      {/* TSO link */}
      <line x1="366" y1="57" x2="434" y2="57" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="400" y="51" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--purple)" className="mono">
        GetTS()
      </text>

      {/* Down arrows */}
      <line x1="196" y1="78" x2="196" y2="102" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="196,104 191,97 201,97" fill="var(--accent)" />
      <line x1="320" y1="78" x2="540" y2="102" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 3" />
      <polygon points="542,103 534,98 536,106" fill="var(--teal)" />

      {/* Bottom Left: TiKV Row Store */}
      <rect x="26" y="104" width="382" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="217" y="122" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--ok)">
        TiKV Row Store (Multi-Raft Regions on RocksDB)
      </text>
      <text x="217" y="138" textAnchor="middle" fontSize="7.9" fill="var(--text)" className="mono">
        3 Column Families: Lock CF · Default CF (values) · Write CF (commits)
      </text>
      <text x="217" y="154" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Percolator 2PC: Prewrite → Commit Primary → Async Secondaries
      </text>

      {/* Async Raft Learner Replication */}
      <line x1="408" y1="135" x2="466" y2="135" stroke="var(--teal)" strokeWidth="2.2" strokeDasharray="5 2" />
      <polygon points="468,135 461,131 461,139" fill="var(--teal)" />
      <text x="437" y="126" textAnchor="middle" fontSize="7.4" fontWeight="750" fill="var(--teal)" className="mono">
        Raft Learner
      </text>

      {/* Bottom Right: TiFlash Columnar */}
      <rect x="470" y="104" width="304" height="62" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="622" y="122" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--teal)">
        TiFlash Columnar Replicas (Real-Time OLAP)
      </text>
      <text x="622" y="138" textAnchor="middle" fontSize="7.8" fill="var(--text)" className="mono">
        Non-voting Raft Learner (0 OLTP quorum stall!)
      </text>
      <text x="622" y="154" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        DeltaTree columnar SIMD + Raft Read Index freshness
      </text>
    </svg>
  );
}

function FoundationDbUnbundledSvg() {
  return (
    <svg
      viewBox="0 0 800 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="FoundationDB strictly unbundled architecture separating Sequencer, Commit Proxies, in-memory OCC Resolvers, append-only Transaction Logs, and Storage Servers"
    >
      <rect x="8" y="8" width="784" height="170" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="400" y="27" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--text)">
        FoundationDB (Zhou et al., SIGMOD 2021): Strictly Unbundled Commit Pipeline
      </text>

      {/* 5 Pipeline Stages */}
      {[
        {
          x: 20,
          w: 126,
          title: '1. Sequencer',
          sub: 'Master Oracle',
          detail: 'Assigns read_ver & commit_ver',
          tone: 'purple',
        },
        {
          x: 168,
          w: 136,
          title: '2. Commit Proxy',
          sub: 'Stateless Batcher',
          detail: 'Batches txns → Resolvers → TLogs',
          tone: 'accent',
        },
        {
          x: 326,
          w: 146,
          title: '3. Resolvers',
          sub: 'In-Memory OCC!',
          detail: 'Lock-free R/W conflict check (last 5 s)',
          tone: 'warn',
        },
        {
          x: 494,
          w: 136,
          title: '4. Txn Logs',
          sub: 'Append-Only WAL',
          detail: 'Fsyncs committed batch → ACK!',
          tone: 'ok',
        },
        {
          x: 652,
          w: 128,
          title: '5. Storage Srv',
          sub: 'Async Pull (MVCC)',
          detail: 'Redwood B-Tree / SQLite shards',
          tone: 'teal',
        },
      ].map((b, idx) => (
        <g key={b.title}>
          <rect
            x={b.x}
            y="44"
            width={b.w}
            height="92"
            rx="7"
            fill={`var(--${b.tone}-soft)`}
            stroke={`var(--${b.tone})`}
            strokeWidth="1.5"
          />
          <text x={b.x + b.w / 2} y="64" textAnchor="middle" fontSize="9.4" fontWeight="750" fill={`var(--${b.tone})`}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y="80" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--text)" className="mono">
            {b.sub}
          </text>
          <text x={b.x + b.w / 2} y="102" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
            {b.detail.split(' ').slice(0, 3).join(' ')}
          </text>
          <text x={b.x + b.w / 2} y="116" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
            {b.detail.split(' ').slice(3).join(' ')}
          </text>
          {idx < 4 && (
            <>
              <line
                x1={b.x + b.w}
                y1="90"
                x2={b.x + b.w + 20}
                y2="90"
                stroke="var(--text-muted)"
                strokeWidth="1.8"
                strokeDasharray={idx === 3 ? '3 2' : undefined}
              />
              <polygon
                points={`${b.x + b.w + 22},90 ${b.x + b.w + 15},86 ${b.x + b.w + 15},94`}
                fill="var(--text-muted)"
              />
            </>
          )}
        </g>
      ))}

      <text x="400" y="162" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--ok)" className="mono">
        Write path NEVER touches Storage Servers on commit! Storage Servers pull asynchronously from TLogs!
      </text>
    </svg>
  );
}

function DstSingleThreadEventLoopSvg() {
  return (
    <svg
      viewBox="0 0 800 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Deterministic Simulation Testing single-threaded event loop driven by a 64-bit PRNG seed simulating 20 virtual nodes, network faults, disk corruption, and virtual time"
    >
      <rect x="8" y="8" width="784" height="170" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="400" y="27" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--text)">
        Flow / DST Architecture: 20 Virtual Nodes Inside 1 Single-Threaded Deterministic Event Loop
      </text>

      {/* Left: Seeded PRNG */}
      <rect x="24" y="46" width="152" height="92" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="100" y="66" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--purple)">
        64-Bit PRNG Seed
      </text>
      <text x="100" y="83" textAnchor="middle" fontSize="8.2" fill="var(--text)" className="mono">
        --seed 0x9f3a1c8e
      </text>
      <text x="100" y="101" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Drives ALL scheduling,
      </text>
      <text x="100" y="114" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        packet drops &amp; faults!
      </text>
      <text x="100" y="129" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--purple)" className="mono">
        Zero OS nondeterminism
      </text>

      <line x1="176" y1="92" x2="210" y2="92" stroke="var(--purple)" strokeWidth="2" />
      <polygon points="212,92 205,88 205,96" fill="var(--purple)" />

      {/* Center: Single-Thread Event Loop + Sim Interfaces */}
      <rect x="214" y="42" width="370" height="100" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="399" y="60" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--accent)">
        1 Single-Threaded Deterministic Event Loop (Virtual Clock 100×)
      </text>
      {[
        { x: 226, label: '20 Virtual Nodes', sub: 'Sequencer/TLog/SS', tone: 'ok' },
        { x: 344, label: 'Sim Network', sub: 'Drops / Partitions', tone: 'warn' },
        { x: 462, label: 'Sim Disk & Clock', sub: 'Torn fsync / Skew', tone: 'danger' },
      ].map((m) => (
        <g key={m.label}>
          <rect x={m.x} y="70" width="110" height="58" rx="6" fill={`var(--${m.tone}-soft)`} stroke={`var(--${m.tone})`} />
          <text x={m.x + 55} y="90" textAnchor="middle" fontSize="8.3" fontWeight="750" fill={`var(--${m.tone})`}>
            {m.label}
          </text>
          <text x={m.x + 55} y="106" textAnchor="middle" fontSize="7.4" fill="var(--text)" className="mono">
            {m.sub}
          </text>
          <text x={m.x + 55} y="120" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)">
            Actor Coroutines
          </text>
        </g>
      ))}

      <line x1="584" y1="92" x2="618" y2="92" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="620,92 613,88 613,96" fill="var(--ok)" />

      {/* Right: Invariant Checker & Exact Replay */}
      <rect x="622" y="46" width="154" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="699" y="66" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--ok)">
        Oracle &amp; 100% Replay
      </text>
      <text x="699" y="84" textAnchor="middle" fontSize="7.6" fill="var(--text)">
        Checks Linearizability
      </text>
      <text x="699" y="98" textAnchor="middle" fontSize="7.6" fill="var(--text)">
        &amp; Strict Serializability
      </text>
      <text x="699" y="115" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--danger)">
        Fail? Replay exact bug
      </text>
      <text x="699" y="129" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--ok)" className="mono">
        bit-for-bit in gdb!
      </text>

      <text x="400" y="164" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)" className="mono">
        5-second Raft timeout advances in 10 ns of CPU time → simulates cluster-years nightly!
      </text>
    </svg>
  );
}

function CalvinPipelineSvg() {
  return (
    <svg
      viewBox="0 0 800 194"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Calvin deterministic database pipeline contrasting upfront consensus sequencing before lock acquisition against traditional post-execution 2PC"
    >
      {/* Top: Traditional 2PC */}
      <rect x="12" y="8" width="776" height="60" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="26" y="27" fontSize="9.4" fontWeight="750" fill="var(--warn)">
        Traditional NewSQL (Spanner / CockroachDB): Execute First → Coordinate Commit Afterward
      </text>
      <text x="26" y="49" fontSize="8.5" fill="var(--text)" className="mono">
        [Acquire Locks / Execute across shards]  ──▶  [2PC Prepare + Paxos/Raft]  ──▶  [2PC Commit + Release Locks]
      </text>
      <text x="774" y="49" textAnchor="end" fontSize="8" fontWeight="700" fill="var(--danger)" className="mono">
        Locks held across WAN!
      </text>

      {/* Bottom: Calvin Deterministic */}
      <rect x="12" y="78" width="776" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="98" fontSize="9.6" fontWeight="750" fill="var(--ok)">
        Calvin (Thomson et al., SIGMOD 2012): Order First via Consensus → Execute Deterministically (ZERO 2PC!)
      </text>

      {[
        {
          x: 26,
          w: 224,
          title: '1. Sequencing Layer',
          line1: 'Orders tiny txn inputs into',
          line2: 'global Epoch log (1 Raft RTT)',
        },
        {
          x: 282,
          w: 226,
          title: '2. Deterministic Scheduler',
          line1: 'Acquires locks in strict log',
          line2: 'order → 0 deadlocks!',
        },
        {
          x: 540,
          w: 232,
          title: '3. Storage Execution',
          line1: '1-way remote read forward;',
          line2: 'local commit with ZERO 2PC!',
        },
      ].map((s, idx) => (
        <g key={s.title}>
          <rect x={s.x} y="110" width={s.w} height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x={s.x + s.w / 2} y="128" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--ok)">
            {s.title}
          </text>
          <text x={s.x + s.w / 2} y="144" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
            {s.line1}
          </text>
          <text x={s.x + s.w / 2} y="157" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
            {s.line2}
          </text>
          {idx < 2 && (
            <>
              <line x1={s.x + s.w} y1="140" x2={s.x + s.w + 30} y2="140" stroke="var(--ok)" strokeWidth="2" />
              <polygon points={`${s.x + s.w + 32},140 ${s.x + s.w + 25},136 ${s.x + s.w + 25},144`} fill="var(--ok)" />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}

/* =========================
   Topic 10.2 Definition
   ========================= */

export const newsqlArchitecturesTopic: Topic = {
  id: 'newsql-internals-modern-architectures',
  number: '10.2',
  title: 'NewSQL Internals: Spanner, CockroachDB, TiDB, FoundationDB & Calvin',
  summary:
    'Deep architectural breakdown of the five landmark distributed transaction engines: Google Spanner (Multi-Paxos + TrueTime Commit-Wait), CockroachDB (Multi-Raft + HLC + Parallel Commits), TiDB/TiKV/TiFlash (Central TSO + Percolator 2PC + HTAP), FoundationDB (unbundled OCC + Deterministic Simulation Testing), and Calvin/SLOG (deterministic upfront sequencing), plus an interactive 4-engine Commit Simulator and Staff Decision Matrix.',
  status: 'ready',
  sections: [
    /* -------------------------
       Section 10.2.1 — Internals
       ------------------------- */
    {
      id: 'spanner-cockroach-tidb-internals',
      number: '10.2.1',
      title: 'Production NewSQL Engines: Spanner, CockroachDB & TiDB',
      depth: 'internals',
      summary:
        'How Google Spanner engineers External Consistency with atomic clocks (TrueTime), how CockroachDB achieves 1-RTT commits on commodity NTP clouds (Parallel Commits), and how TiDB pairs a central TSO with Percolator 2PC and TiFlash columnar learners for real-time HTAP.',
      prerequisites: [
        'Section 10.1.1: Multi-Raft/Multi-Paxos consensus groups and Two-Phase Commit (2PC)',
        'Chapters 5–6: LSM-Trees, 2PL, MVCC, Snapshot Isolation, Serializability',
      ],
      terms: [
        'Google Spanner',
        'TrueTime',
        'Commit-Wait',
        'External Consistency',
        'strict serializability',
        'CockroachDB',
        'Hybrid Logical Clock',
        'Write Intent',
        'Parallel Commits',
        'Read Uncertainty Interval',
        'TiDB',
        'TiKV',
        'Timestamp Oracle (TSO)',
        'Percolator 2PC',
        'TiFlash',
        'HTAP',
      ],
      slides: [
        {
          id: 'google-spanner-architecture',
          title: 'Google Spanner: 2PC + 2PL Over Multi-Paxos Groups',
          subtitle:
            'Corbett et al. (OSDI 2012) & Bacon et al. (SIGMOD 2017) proved you can have global SQL, linear horizontal scale, AND strict ACID simultaneously.',
          tag: 'Spanner',
          fragments: 2,
          takeaway:
            'Spanner solves classic 2PC blocking by making every 2PC participant and coordinator a replicated Multi-Paxos group, storing multi-versioned (key, timestamp) data in LSM tablets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SpannerArchitectureSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Tablets &amp; Colossus + 2PL</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Data lives in range-partitioned <strong>LSM (Log-Structured Merge-Tree)</strong> Tablets stored on{' '}
                      <strong>Colossus</strong> (Google’s distributed filesystem). Read-write txns use{' '}
                      <strong>Wound-Wait 2PL (Two-Phase Locking)</strong>, buffer writes, then run{' '}
                      <strong>Two-Phase Commit (2PC)</strong> over Multi-Paxos leaders.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Read-Only Snapshots (MVCC)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>100% Lock-Free!</strong> Using <strong>MVCC (Multi-Version Concurrency Control)</strong>, a
                      read-only query picks a safe timestamp <MathFormula tex="s_{\text{read}}" /> and reads from{' '}
                      <em>any</em> up-to-date Paxos replica without touching the Lock Table!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Why Non-Blocking 2PC?</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      In classic 2PC, one coordinator crash blocks locks. Here, every participant’s{' '}
                      <code>PREPARE</code> and coordinator’s <code>COMMIT</code> RPC (Remote Procedure Call) replicate to{' '}
                      <strong>Multi-Paxos</strong> quorums — delivering global <strong>ACID</strong> (Atomicity,
                      Consistency, Isolation, Durability)!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>The Remaining Hard Question:</strong> How can two completely independent Paxos groups
                    (US-East and Tokyo) assign MVCC timestamps so that lock-free read-only snapshots ALWAYS reflect
                    real-world causal order across the planet? Answer: <strong>TrueTime &amp; Commit-Wait!</strong>
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before Google published the Spanner paper (Corbett et al., OSDI 2012), conventional industry
                wisdom held that globally distributed databases had to abandon multi-shard ACID transactions and
                settle for eventual consistency (NoSQL). Spanner shattered that assumption by combining four
                well-understood building blocks in an extraordinary new way:
              </p>
              <ol>
                <li>
                  <strong>Multi-Paxos Replication per Tablet:</strong> Data is range-partitioned into tablets
                  (backed by Google’s Colossus distributed filesystem and an LSM-like storage engine). Each
                  tablet belongs to a Paxos group with a long-lived Leader (using disjoint leader leases).
                </li>
                <li>
                  <strong>2PC Layered Over Paxos Groups:</strong> For transactions spanning multiple tablets,
                  one Paxos group’s leader acts as the 2PC Coordinator and the others act as Participants.
                  Because every 2PC state transition (<code>Prepared</code>, <code>Committed</code>) is logged
                  through Paxos rather than a single local disk, losing a coordinator machine triggers Paxos
                  failover in milliseconds instead of indefinite 2PC blocking.
                </li>
                <li>
                  <strong>Wound-Wait 2PL for Read-Write Transactions:</strong> To avoid distributed deadlock
                  detection, older transactions wound (abort) younger conflicting transactions. Writes are
                  buffered at the client until commit so locks are acquired cleanly and read-only queries never
                  stall on uncommitted writes.
                </li>
                <li>
                  <strong>SQL Evolution (Bacon et al., SIGMOD 2017):</strong> Originally a semi-relational
                  key-value store, Spanner evolved into a full ANSI SQL engine with a distributed relational
                  query optimizer, interleaved parent-child tables, and resilient restartable streaming
                  execution.
                </li>
              </ol>
              <Callout kind="research" title="Single-Shard Optimization">
                When a transaction touches only a single Paxos group (very common with Interleaved Tables),
                Spanner bypasses 2PC entirely and commits in a single Paxos round-trip plus Commit-Wait.
              </Callout>
            </>
          ),
          references: [
            {
              label: "Spanner: Google's Globally-Distributed Database",
              authors: 'Corbett et al.',
              venue: 'OSDI',
              year: 2012,
            },
            {
              label: 'Spanner: Becoming a SQL System',
              authors: 'Bacon et al.',
              venue: 'SIGMOD',
              year: 2017,
            },
          ],
          terms: ['Google Spanner'],
        },
        {
          id: 'truetime-commit-wait-external-consistency',
          title: 'TrueTime & Commit-Wait: Engineering External Consistency',
          subtitle:
            'Instead of pretending physical clocks agree, Google exposes clock uncertainty explicitly as an interval [earliest, latest] — and waits it out!',
          tag: 'External Consistency',
          fragments: 1,
          takeaway:
            'By bounding clock uncertainty ε (avg ~4 ms, range 1–7 ms) with GPS + atomic clocks and waiting 2ε before releasing locks (Commit-Wait), Spanner guarantees External Consistency: real-time order ALWAYS equals timestamp order.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.75rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                  Numerical Walkthrough (<span style={{ textTransform: 'none' }}>ε = 3 ms, 2ε = 6 ms</span>): T₁ Finishes → Alice Texts Bob → T₂ Starts
                </div>
                <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <div>
                    1. <strong>T₁ Commit-Start</strong> (true time <MathFormula tex="t_{\text{abs}} = 103\text{ ms}" />, error{' '}
                    <MathFormula tex="\pm 3\text{ ms}" />): <code>TT.now() = [100, 106]</code> → picks{' '}
                    <code>s₁ = 106 ms</code> (≥ max <code>prepare_ts</code>).
                  </div>
                  <div>
                    2. <strong>Commit-Wait (≤ 2ε = 6 ms)</strong>: holds 2PL locks until <code>earliest &gt; 106</code>{' '}
                    (at <MathFormula tex="t_{\text{abs}} = 110\text{ ms}" />, <code>TT = [107, 113]</code>), then releases locks &amp; ACKs Alice.
                  </div>
                  <div>
                    3. <strong>T₂ Starts After ACK</strong> (<MathFormula tex="t_{\text{abs}} \ge 110\text{ ms}" />):{' '}
                    <code>TT.now() = [108, 114]</code> (<code>earliest &gt; 106</code>) → picks{' '}
                    <code>s₂ = 114 &gt; 106 = s₁</code>!
                  </div>
                </div>
              </div>
              <Derivation
                title="Proof of External Consistency via TrueTime Commit-Wait (Corbett et al., OSDI 2012 §4.1.2)"
                revealAllByDefault
                steps={[
                  {
                    label: 'TrueTime API — Explicit Bounded Uncertainty Interval',
                    tex: '\\text{TT.now}() = [\\text{earliest},\\; \\text{latest}], \\quad t_{\\text{abs}} \\in [\\text{earliest},\\; \\text{latest}], \\quad \\varepsilon \\approx 4\\text{ ms avg } (1\\text{–}7\\text{ ms})',
                    note: 'Dual-redundant GPS receivers + Rubidium atomic clocks in every datacenter. Daemons poll every 30 s; ε grows at 200 μs/s between syncs.',
                  },
                  {
                    label: 'Start Rule — Evaluate at Commit-Start & Bound Prepare Timestamps',
                    tex: 's_1 \\ge \\max\\!\\left(\\text{TT.now}(e_1^{\\text{commit\\_start}}).\\text{latest},\\; \\max_p s_{1,p}^{\\text{prepare}}\\right) \\implies s_1 \\ge t_{\\text{abs}}(e_1^{\\text{commit\\_start}})',
                    note: 'Evaluated at e_1^{commit_start} (when coordinator begins committing after acquiring all 2PL locks), NOT txn start—ensuring s₁ ≥ absolute commit-start time and all participant prepare timestamps.',
                  },
                  {
                    label: 'Commit-Wait + 2PL Lock-Retention Rule (Sleep Until earliest > s₁, ≤ 2ε)',
                    tex: '\\text{Hold 2PL locks until } \\text{TT.now}(e_1^{\\text{commit}}).\\text{earliest} > s_1 \\implies t_{\\text{abs}}(e_1^{\\text{commit}}) > s_1',
                    note: 'Crucially, 2PL write locks remain held across the entire 2ε Commit-Wait interval so conflicting T₂ cannot commit before e₁^{commit}!',
                  },
                  {
                    label: 'External Consistency Invariant (Strict Serializability)',
                    tex: 't_{\\text{abs}}(e_1^{\\text{commit}}) < t_{\\text{abs}}(e_2^{\\text{begin}}) \\implies s_1 < t_{\\text{abs}}(e_1^{\\text{commit}}) < t_{\\text{abs}}(e_2^{\\text{begin}}) \\le t_{\\text{abs}}(e_2^{\\text{commit\\_start}}) \\le s_2 \\implies s_1 < s_2',
                    note: 'Combined with 2PL lock retention across Commit-Wait for conflicting writes, any real-time causal ordering T₁ → T₂ guarantees s₁ < s₂!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Why This Matters:</strong> Ordinary Serializability (Ch. 6) lets a distributed DB return
                    stale data to T₂ even if Alice texted Bob <em>“I transferred the money!”</em> before Bob clicked
                    Refresh. <strong>External Consistency</strong> (Serializability + Linearizability) forbids that!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Google install atomic clocks and GPS antennas inside every datacenter? Not to make clocks
                perfectly synchronized (relativity and network jitter make zero skew impossible), but to{' '}
                <strong>tightly bound the worst-case clock uncertainty <MathFormula tex="\varepsilon" /></strong>!
                In Corbett et al. (2012), <MathFormula tex="\varepsilon" /> varies from 1–7 ms (averaging ~4 ms),
                making the <MathFormula tex="2\varepsilon" /> Commit-Wait ~7–8 ms on average (up to ~14 ms).
              </p>
              <p>
                Consider what happens if you tried Spanner’s Commit-Wait algorithm on ordinary cloud VMs using
                commodity NTP clocks where <MathFormula tex="\varepsilon = 250\text{ ms}" />: every single
                write transaction would have to sleep <MathFormula tex="2\varepsilon = 500\text{ ms}" /> holding
                its 2PL locks before committing—destroying OLTP throughput! By shrinking{' '}
                <MathFormula tex="\varepsilon" /> to 1–7 ms via GPS + Rubidium atomic oscillators, Spanner’s
                Commit-Wait becomes smaller than a cross-region network RTT and overlaps with the Paxos write.
              </p>
              <p>
                Even more importantly, TrueTime unlocks <strong>globally consistent, lock-free read-only
                transactions</strong>: a client anywhere on Earth picks{' '}
                <MathFormula tex="s_{\text{read}} = \text{TT.now}().\text{latest}" /> and reads from the nearest
                Paxos replica whose <strong>safe time</strong>{' '}
                <MathFormula tex="t_{\text{safe}} = \min(t_{\text{Paxos}}, t_{\text{TM}}) \ge s_{\text{read}}" />,
                where <MathFormula tex="t_{\text{Paxos}}" /> is the highest committed Paxos log timestamp and{' '}
                <MathFormula tex="t_{\text{TM}}" /> is the minimum prepare timestamp of any active prepared 2PC
                transaction (blocking reads only if an in-flight 2PC write could still commit at{' '}
                <MathFormula tex="\le s_{\text{read}}" />).
              </p>
              <Callout kind="invariant" title="Dual-Failure-Mode Hardware Diversity">
                GPS receivers can suffer antenna faults, weather, or spoofing; atomic clocks drift slowly over
                months without external calibration. Putting <em>both</em> in every datacenter ensures that their
                failure modes are uncorrelated—and if a server’s local quartz crystal drifts beyond bounds, the
                TrueTime daemon automatically evicts the machine from the cluster!
              </Callout>
              <Callout kind="pitfall" title="WAN Inter-Node mTLS & Clock-Spoofing Defense">
                Geo-distributed clusters ship Raft/Paxos logs, 2PC votes, and customer rows across cloud regions:
                all inter-node RPCs must enforce strict mutual TLS (<code>mTLS</code>) so rogue nodes cannot join
                consensus groups. Equally critical, commodity clusters must protect time sync (authenticated
                NTP/NTS or hardware-isolated PTP) because an attacker who spoofs NTP packets to jump a node’s
                clock forward or backward can break Read-Uncertainty guarantees or trigger cluster-wide node
                self-termination!
              </Callout>
            </>
          ),
          references: [
            {
              label: "Spanner: Google's Globally-Distributed Database",
              authors: 'Corbett et al.',
              venue: 'OSDI',
              year: 2012,
            },
          ],
          terms: ['TrueTime', 'Commit-Wait', 'External Consistency', 'strict serializability'],
        },
        {
          id: 'cockroachdb-hlc-read-uncertainty',
          title: 'CockroachDB (1/2): Hybrid Logical Clocks (HLC) & Read Uncertainty',
          subtitle:
            'How CockroachDB replaces GPS/atomic TrueTime with commodity NTP clocks + Hybrid Logical Clocks — trading Commit-Wait for occasional Read-Uncertainty restarts.',
          tag: 'CockroachDB (1/2)',
          fragments: 2,
          takeaway:
            'HLC pairs NTP wall time with a logical counter (l, c) to track causal order across RPCs without waiting; Read Uncertainty Intervals catch ambiguous skewed writes by bumping the reader’s timestamp.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <HlcAndUncertaintySvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      HLC Update Rule (Kulkarni et al., OPODIS 2014)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Running on standard <strong>NTP (Network Time Protocol)</strong> clocks, each node tracks a{' '}
                      <strong>Hybrid Logical Clock</strong> <code>HLC = (l, c)</code>. On receiving an RPC with{' '}
                      <MathFormula tex="(l_m, c_m)" />, it sets <MathFormula tex="l' = \max(\text{wall}, l, l_m)" />{' '}
                      and increments <MathFormula tex="c'" /> if <MathFormula tex="l'" /> ties—guaranteeing monotonic
                      causality without blocking!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Read Uncertainty vs. Spanner’s Commit-Wait
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Because writers do <strong>zero Commit-Wait</strong>, a reader <MathFormula tex="T_2" /> at{' '}
                      <MathFormula tex="t_{\text{read}}" /> that hits a write in{' '}
                      <MathFormula tex="(t_{\text{read}}, t_{\text{read}} + \text{max\_offset}]" /> (~150–500 ms)
                      cannot know who went first—so <MathFormula tex="T_2" /> bumps its timestamp past the write and
                      restarts!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Cloud Hardware Evolution — PTP:</strong> On modern AWS/GCP VMs with{' '}
                    <strong>PTP (Precision Time Protocol)</strong> hardware clocks (e.g., AWS Nitro Time Sync),
                    clock skew drops under 1 ms—shrinking <code>max_offset</code> and making Read-Uncertainty
                    restarts virtually vanish!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Open-source and multi-cloud deployments cannot bolt Rubidium atomic clocks onto commodity cloud
                VMs. CockroachDB (Taft et al., SIGMOD 2020) runs on standard Linux instances synchronized with{' '}
                <strong>NTP (Network Time Protocol)</strong> or <code>chrony</code> (typically configured with{' '}
                <code>--max-offset=500ms</code>, or <code>150ms</code> with cloud time sync).
              </p>
              <ul>
                <li>
                  <strong>HLC Self-Defense:</strong> If a node’s local NTP clock drifts farther than{' '}
                  <code>max_offset</code> from peer heartbeats, the node immediately self-terminates to prevent
                  violating Serializability bounds.
                </li>
                <li>
                  <strong>Read Refresh Optimization:</strong> When <MathFormula tex="T_2" /> hits a value inside{' '}
                  <MathFormula tex="(t_{\text{read}}, t_{\text{read}} + \text{max\_offset}]" />, CockroachDB first
                  attempts an internal <em>Read Refresh</em> (verifying earlier-read keys weren’t modified before
                  bumping <MathFormula tex="t_{\text{read}}" />), avoiding a full client transaction retry whenever
                  possible.
                </li>
              </ul>
              <Callout kind="production" title="PTP (Precision Time Protocol) Closes the Gap">
                On modern cloud VMs equipped with AWS Time Sync Service / Nitro{' '}
                <strong>PTP (Precision Time Protocol)</strong> hardware clocks (microsecond-to-sub-millisecond
                bounds), tightening CockroachDB’s <code>max_offset</code> eliminates almost all Read-Uncertainty
                retries under contention.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Logical Physical Clocks and Consistent Snapshots in Globally Distributed Databases',
              authors: 'Kulkarni et al.',
              venue: 'OPODIS',
              year: 2014,
            },
          ],
          terms: ['CockroachDB', 'Hybrid Logical Clock', 'Read Uncertainty Interval'],
        },
        {
          id: 'cockroachdb-write-intents-parallel-commits',
          title: 'CockroachDB (2/2): Write Intents, Txn Records & Parallel Commits',
          subtitle:
            'How Taft et al. (SIGMOD 2020) store durable provisional locks in Pebble LSM-Trees and collapse 2-RTT distributed commits into 1 single WAN RTT.',
          tag: 'CockroachDB (2/2)',
          fragments: 2,
          takeaway:
            'CockroachDB replaces volatile 2PL locks with durable Write Intents pointing to a single Transaction Record, pipelines STAGING + Intents via Parallel Commits (1 RTT), and enforces Serializability (not External Consistency).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <CockroachParallelCommitSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Write Intents (Pebble LSM)</div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Durable provisional MVCC values written into <strong>Pebble</strong> (Go LSM-Tree), each
                      carrying a pointer to one authoritative <strong>Transaction Record</strong>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Txn Record &amp; Parallel Commits</div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Txn Record state: <code>PENDING → STAGING → COMMITTED</code>. Writing <code>STAGING</code>{' '}
                      (listing all keys) in parallel with intents commits in <strong>1 RTT</strong>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Serializability ≠ External</div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Enforces full <strong>Serializability</strong> across SQL, but without Commit-Wait, two txns
                      linked <em>only via Slack/WhatsApp</em> are not strictly ordered by wall time!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Recovery Invariant for <code>STAGING</code>:</strong> If the Coordinator crashes before
                    flipping <code>STAGING → COMMITTED</code>, any recovery reader checks the intent keys listed in
                    the <code>STAGING</code> record: if ALL intents exist in Raft logs, it finishes committing; if
                    any is missing, it aborts cleanly!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Storing provisional locks as durable <strong>Write Intents</strong> inside Pebble (alongside the
                data itself) unifies replication and concurrency control: whenever a Multi-Raft Range fails over to
                a new Leaseholder, all active write locks are already replicated inside the Raft log!
              </p>
              <p>
                <strong>Parallel Commits (Taft et al., SIGMOD 2020)</strong> solves the classic 2-RTT tax of
                Write-Intent 2PC: instead of committing all intents across Raft (RTT 1) and <em>then</em> flipping
                the Transaction Record from <code>PENDING</code> to <code>COMMITTED</code> (RTT 2), the gateway
                dispatches the final Write Intents AND sets the Transaction Record to <code>STAGING</code>{' '}
                (containing the list of every in-flight intent key) concurrently. The instant the last intent ACKs,
                the transaction is durably committed in <strong>1 WAN RTT</strong>!
              </p>
              <Callout kind="invariant" title="Single-Node / Single-Range Fast Path">
                Just like Spanner, if all writes of a transaction land on a single Multi-Raft Range, CockroachDB
                skips the Transaction Record and Write Intents entirely—committing in 1 local Raft log append.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'CockroachDB: The Resilient Geo-Distributed SQL Database',
              authors: 'Taft et al.',
              venue: 'SIGMOD',
              year: 2020,
            },
          ],
          terms: ['Write Intent', 'Parallel Commits'],
        },
        {
          id: 'tidb-tikv-percolator-tiflash',
          title: 'TiDB / TiKV: Central TSO, Percolator 2PC & TiFlash HTAP',
          subtitle:
            'Huang et al. (PVLDB 2020) combine a centralized Timestamp Oracle with Google Percolator 2PC and columnar Raft Learners for real-time HTAP (Hybrid Transactional/Analytical Processing).',
          tag: 'TiDB & HTAP',
          fragments: 2,
          takeaway:
            'TiDB uses a single-DC PD TSO + Percolator 3-CF storage on TiKV and isolates OLAP onto TiFlash DeltaTree learners (Read Index freshness) — note TiDB defaults to Snapshot Isolation (allowing Write Skew without SELECT FOR UPDATE).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <TidbHtapArchitectureSvg />
              <Fragment index={1}>
                <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
                  <thead>
                    <tr>
                      <th>Percolator Step (2-Key Transfer)</th>
                      <th>Lock CF (Active Locks)</th>
                      <th>Default CF (Values)</th>
                      <th>Write CF (Commit Metadata)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono"><strong>1. Prewrite</strong> (@ start=10)</td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>A: Primary · B: Sec→A</td>
                      <td className="mono">A=$400@10 · B=$600@10</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>(unchanged @ ts=5)</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>2. Commit Primary A</strong> (@ 12)</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>A cleared · B still locked</td>
                      <td className="mono">A=$400@10 · B=$600@10</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>A@12→start=10 (COMMITTED!)</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>3. Async Commit B</strong> (bg)</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>A cleared · B cleared</td>
                      <td className="mono">A=$400@10 · B=$600@10</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>A@12→10 · B@12→10</td>
                    </tr>
                  </tbody>
                </table>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.52rem 0.75rem', borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.15rem' }}>
                      Isolation Contrast: TiDB SI vs. Spanner/CRDB SSI &amp; Serializability
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Unlike Spanner and CockroachDB (full Serializability / stronger than{' '}
                      <strong>SSI — Serializable Snapshot Isolation</strong>), TiDB defaults to{' '}
                      <strong>Snapshot Isolation (SI)</strong> (Repeatable Read), which permits{' '}
                      <strong>Write Skew</strong> unless you use <code>SELECT ... FOR UPDATE</code>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.52rem 0.75rem', borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.15rem' }}>
                      Central TSO, Column Families &amp; TiFlash HTAP
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      PD’s centralized <strong>TSO (Timestamp Oracle)</strong> avoids clock skew inside one region.
                      RocksDB <strong>Column Families</strong> isolate Lock/Default/Write scans sharing one WAL.{' '}
                      <strong>TiFlash</strong> powers <strong>HTAP (Hybrid Transactional/Analytical Processing)</strong>{' '}
                      via columnar <strong>DeltaTree</strong> + <strong>Raft Read Index</strong> freshness!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                TiDB (Huang et al., PVLDB 2020) takes a third distinct point in the NewSQL design space:
                instead of specialized atomic clocks (Spanner) or decentralized NTP HLC uncertainty windows
                (CockroachDB), TiDB delegates global timestamp allocation to a centralized, Raft-replicated{' '}
                <strong>Placement Driver (PD)</strong> acting as a <strong>Timestamp Oracle (TSO)</strong>.
                Within a single cloud region, PD allocates blocks of timestamps in memory and serves batched
                <code>GetTS()</code> RPCs in under 1 ms at millions of timestamps per second—though across distant
                continents, remote transactions must pay a WAN RTT to reach the PD leader.
              </p>
              <p>
                On top of TiKV (a Rust Multi-Raft key-value store backed by RocksDB), TiDB implements{' '}
                <strong>Google Percolator’s decentralized 2PC</strong> (Peng &amp; Dabek, OSDI 2010), plus a
                pessimistic locking mode for MySQL compatibility:
              </p>
              <ul>
                <li>
                  Each TiKV RocksDB instance uses three <strong>Column Families</strong> (independent keyspaces
                  sharing one RocksDB WAL): <code>Lock CF</code> (active uncommitted locks),{' '}
                  <code>Default CF</code> (actual row values keyed by <code>(key, start_ts)</code>), and{' '}
                  <code>Write CF</code> (commit metadata keyed by <code>(key, commit_ts)</code> pointing to{' '}
                  <code>start_ts</code>).
                </li>
                <li>
                  Because the single <strong>Primary Key</strong> serves as the atomic transaction coordinator
                  record, committing the Primary Key in <code>Write CF</code> atomically commits the entire
                  distributed transaction! Secondary keys are resolved asynchronously—and if a concurrent
                  reader hits a lingering Secondary Lock, it follows the pointer to the Primary Key to check
                  whether the transaction committed or rolled back.
                </li>
                <li>
                  <strong>Real-Time HTAP (Hybrid Transactional / Analytical Processing) via TiFlash:</strong>{' '}
                  TiFlash replicates TiKV’s Raft log asynchronously as a non-voting <strong>Raft Learner</strong>{' '}
                  and writes updates into <strong>DeltaTree</strong> (an update-friendly columnar storage engine
                  optimized for SIMD scans). Before serving an analytical query, TiFlash runs{' '}
                  <strong>Raft Read Index</strong> (a lightweight heartbeat check to the TiKV Raft leader) to
                  wait until its local learner log has caught up to the committed index—giving strong consistency
                  with zero OLTP quorum interference!
                </li>
              </ul>
              <Callout kind="pitfall" title="Snapshot Isolation Write Skew Trap in TiDB">
                Percolator natively enforces Snapshot Isolation (first-committer-wins on overlapping writes), NOT
                Serializable Isolation. If two concurrent transactions read disjoint rows and update each other’s
                decision criteria (e.g., two doctors going off-call simultaneously), TiDB allows Write Skew unless
                explicit <code>SELECT ... FOR UPDATE</code> locks are acquired!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'TiDB: A Raft-based HTAP Database',
              authors: 'Huang et al.',
              venue: 'PVLDB',
              year: 2020,
            },
            {
              label: 'Large-scale Incremental Processing Using Distributed Transactions and Notifications (Percolator)',
              authors: 'Peng & Dabek',
              venue: 'OSDI',
              year: 2010,
            },
          ],
          terms: ['TiDB', 'TiKV', 'Timestamp Oracle (TSO)', 'Percolator 2PC', 'TiFlash', 'HTAP'],
        },
        {
          id: 'check-9-2-1-newsql-internals',
          title: 'Retrieval Check: Comparing Spanner, CockroachDB & TiDB Trade-Offs',
          subtitle: 'Diagnose subtle consistency and latency properties across the big three NewSQL engines.',
          tag: 'Check 9.2.1',
          takeaway:
            'Spanner’s Commit-Wait buys External Consistency across disjoint-key out-of-band causality; CockroachDB’s HLC + Read-Uncertainty gives 1-RTT Serializability on commodity NTP; TiDB’s central TSO avoids clock skew inside a region.',
          visual: (
            <CheckQuestion
              scenario="Alice runs T1 on a US-East CockroachDB node updating key X=1 (T1 commits at HLC = 105 ms). She immediately sends a WhatsApp message to Bob in US-West, whose local node has an NTP clock lagging by 30 ms (local HLC = 75 ms). Bob executes T2 writing a DISJOINT key Y=1 at HLC = 75 ms. Immediately after, a global snapshot read at timestamp 90 ms sees Y=1 WITHOUT X=1!"
              prompt="Why can this causal-reverse anomaly occur in CockroachDB (and NOT in Google Spanner), and does it violate Serializability?"
              options={[
                {
                  id: 'a',
                  label: 'CockroachDB’s HLC guarantees External Consistency even across out-of-band WhatsApp messages without Commit-Wait',
                  detail: 'HLC automatically syncs physical clocks to zero skew across continents.',
                },
                {
                  id: 'b',
                  label: 'It is valid Serializability (T2 → T1 is a valid serial order since X & Y are disjoint!), NOT External Consistency — Read-Uncertainty only catches overlapping keys, whereas Spanner’s Commit-Wait forces s2 > s1',
                  detail: 'CockroachDB trades TrueTime hardware & Commit-Wait for commodity NTP + Serializability.',
                },
                {
                  id: 'c',
                  label: 'CockroachDB fails Serializability and allows Write Skew because it lacks atomic clocks',
                  detail: 'Without GPS clocks, Multi-Raft cannot enforce Serializable isolation.',
                },
                {
                  id: 'd',
                  label: 'Spanner avoids waiting on writes by deferring clock uncertainty checks to readers',
                  detail: 'Spanner forces readers to restart instead of making writers wait.',
                },
              ]}
              correctId="b"
              explanation="HLC only tracks causality for RPCs passing THROUGH the database, never out-of-band WhatsApp messages (eliminating A). Because T1 touched only X and T2 touched only Y (disjoint keys!), CockroachDB’s Read-Uncertainty check on Y does not see X at 105 ms, and ordering T2 before T1 (75 < 90 < 105) is 100% valid Serializability (eliminating C)! However, it violates External Consistency (Strict Serializability) because T1 finished in real time before T2 began. Spanner’s Commit-Wait forces T1 to wait until real time passes 105 ms, guaranteeing Bob’s T2 gets s2 > 105 (B, eliminating D)."
            />
          ),
          notes: (
            <>
              <p>
                This distinction between <strong>Serializability</strong> and{' '}
                <strong>External Consistency (Strict Serializability)</strong> is a favorite Principal Engineer
                interview topic. In plain Serializability, if Alice’s write <MathFormula tex="T_1" /> finishes
                and then Bob runs a read <MathFormula tex="T_2" /> with no database-level causal link between
                them, ordering <MathFormula tex="T_2" /> <em>before</em> <MathFormula tex="T_1" /> is technically
                a valid serial schedule—even though it violates real-world wall-clock time!
              </p>
              <p>
                Spanner’s Commit-Wait exists specifically to forbid that real-time inversion. Meanwhile,
                CockroachDB’s Read Uncertainty Interval catches most practical inversions on overlapping keys
                without requiring GPS/atomic hardware, giving 99.9% of applications everything they need on
                commodity cloud VMs.
              </p>
            </>
          ),
        },
      ],
    },

    /* -------------------------
       Section 10.2.2 — SOTA
       ------------------------- */
    {
      id: 'foundationdb-calvin-decision-matrix',
      number: '10.2.2',
      title: 'Frontier Architectures: FoundationDB, Calvin/SLOG & Staff Decision Matrix',
      depth: 'sota',
      summary:
        'Beyond Multi-Raft 2PC: FoundationDB’s radically unbundled commit pipeline and Deterministic Simulation Testing (DST), Calvin & SLOG’s upfront deterministic consensus ordering with zero 2PC, and a complete Staff Engineer Architecture Decision Matrix.',
      prerequisites: [
        'Section 10.2.1: Spanner, CockroachDB, TiDB, 2PC over consensus, MVCC, OCC',
      ],
      terms: [
        'FoundationDB',
        'unbundled architecture',
        'OCC Resolver',
        'Deterministic Simulation Testing',
        'Calvin',
        'deterministic database',
        'Reconnaissance Read',
        'SLOG',
      ],
      slides: [
        {
          id: 'foundationdb-unbundled-architecture',
          title: 'FoundationDB: Radically Unbundled Transaction Processing',
          subtitle:
            'Zhou et al. (SIGMOD 2021) decouple read/write conflict resolution, WAL durability, and storage engines into independently scalable stateless & stateful roles.',
          tag: 'FoundationDB',
          fragments: 2,
          takeaway:
            'FoundationDB eliminates 2PC on the write path by routing batched OCC transactions through sharded in-memory Resolvers straight to append-only Transaction Logs — Storage Servers pull updates asynchronously!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <FoundationDbUnbundledSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                      Worked 2-Txn OCC (Optimistic Concurrency Control) Trace (5 s)
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      1. <strong>T₁</strong> reads <code>k</code> @ <code>read_ver=100</code>, writes <code>k</code>, commits @ <code>commit_ver=105</code> → Resolver logs <code>k:105</code>.<br />
                      2. <strong>T₂</strong> read <code>k</code> @ <code>read_ver=101</code>, tries commit @ <code>106</code> → Resolver sees <code>105 ∈ (101, 106)</code> ⇒ <strong>ABORT T₂!</strong>
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      Production Pedigree &amp; Record Layer
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <strong>FoundationDB (FDB)</strong> is an ultra-reliable ordered transactional KV core powering{' '}
                      <strong>Apple CloudKit</strong> (billions of iCloud users via Record Layer),{' '}
                      <strong>Snowflake</strong> (global metadata catalog), and <strong>Adobe / Tigris</strong>!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Key Contrast with Spanner / CockroachDB:</strong> In Spanner/CockroachDB, every storage
                    shard participates in consensus &amp; 2PC on every commit. In FoundationDB,{' '}
                    <strong>Transaction Logs (TLogs)</strong> absorb commits sequentially at blistering NVMe speed
                    with zero B-Tree random I/O, while Storage Servers asynchronously tail the TLogs!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                FoundationDB (Zhou et al., SIGMOD 2021) is widely admired by database internals engineers as one
                of the cleanest distributed systems ever built. Rather than coupling storage, replication, and
                concurrency control into monolithic Raft shards, FDB decomposes a database into five specialized
                microservices:
              </p>
              <ol>
                <li>
                  <strong>Sequencer (Master):</strong> Single lightweight process issuing monotonically
                  increasing <code>read_version</code> and <code>commit_version</code> numbers (at 1M versions/sec).
                </li>
                <li>
                  <strong>Commit Proxies:</strong> Stateless processes that batch thousands of client commits
                  together to amortize network overhead.
                </li>
                <li>
                  <strong>Resolvers:</strong> Sharded by key range, holding the last 5 seconds of modified key
                  ranges purely in RAM. They execute lock-free <strong>Optimistic Concurrency Control (OCC)</strong>{' '}
                  conflict detection at millions of keys/sec. (Enforcing a hard 5-second transaction limit keeps
                  Resolver RAM bounded and predictable!)
                </li>
                <li>
                  <strong>Transaction Logs (TLogs):</strong> Pure append-only WAL servers. Once Resolvers clear
                  a batch, the Commit Proxy performs a <strong>synchronous write-all to <MathFormula tex="k" /> TLogs</strong>{' '}
                  (e.g., <MathFormula tex="k=3" /> for 2-failure tolerance) and immediately replies{' '}
                  <code>COMMITTED</code> to the client! If any TLog fails or slows down, <strong>Paxos-replicated
                  Coordinators</strong> trigger a fast epoch reconfiguration to seal the old log epoch and spin up
                  fresh TLogs.
                </li>
                <li>
                  <strong>Storage Servers:</strong> Hold the actual MVCC key-value ranges (using SQLite B-Trees
                  or the custom <strong>Redwood</strong> copy-on-write B-Tree engine). They pull committed
                  mutations asynchronously from TLogs and serve strictly serializable reads at any recent
                  <code>read_version</code>.
                </li>
              </ol>
              <Callout kind="production" title="When FoundationDB Shines vs. When It Doesn’t">
                FDB excels at high-throughput, low-latency, short OLTP and metadata transactions inside a region
                or nearby regions (it powers Snowflake’s metadata service and Apple CloudKit). Because of its
                5-second transaction ceiling and centralized Sequencer/Resolver pipeline, it is <em>not</em>{' '}
                designed for multi-minute interactive SQL transactions or geo-partitioned write autonomy across
                continents.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'FoundationDB: A Distributed Unbundled Transactional Key Value Store',
              authors: 'Zhou et al.',
              venue: 'SIGMOD',
              year: 2021,
            },
          ],
          terms: ['FoundationDB', 'unbundled architecture', 'OCC Resolver'],
        },
        {
          id: 'deterministic-simulation-testing',
          title: 'FoundationDB’s Secret Weapon: Deterministic Simulation Testing (DST)',
          subtitle:
            'How do you prove a distributed ACID database survives simultaneous packet drops, disk bitflips, clock jumps, and power outages BEFORE shipping to production?',
          tag: 'Verification SOTA',
          fragments: 2,
          takeaway:
            'Deterministic Simulation Testing runs the entire cluster inside one single-threaded event loop driven by a seeded PRNG — compressing decades of faults into minutes, complemented in industry by Jepsen black-box verification.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <DstSingleThreadEventLoopSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why DST Catches 4-Way Fault Races
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      FDB’s <strong>Flow</strong> actor framework replaces threads, sockets, disks, and clocks with
                      simulations driven by a <strong>PRNG (Pseudorandom Number Generator)</strong> seed. If seed{' '}
                      <code>0x9f3a1c8e</code> triggers a <strong>linearizability bug</strong> (stale/out-of-order
                      read), re-running that exact seed replays the race bit-for-bit!
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      DST + Jepsen Black-Box Verification (SOTA)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Modern storage engines pair white-box DST — e.g., <strong>TigerBeetle’s VOPR</strong>{' '}
                      (Viewstamped Operation Replicator simulator) and <strong>Antithesis</strong> — with{' '}
                      <strong>Jepsen</strong> black-box nemesis testing on real Linux VMs to catch real-world
                      clock-skew &amp; isolation regressions!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Real-World Proof:</strong> Jepsen audits (Kyle Kingsbury) uncovered subtle clock-skew
                    and isolation edge cases in real distributed SQL releases (e.g., CockroachDB clock-jump &amp;
                    TiDB snapshot isolation edge cases) — proving both DST <em>and</em> external Jepsen testing are
                    essential!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Ask any veteran database engineer why FoundationDB earned a legendary reputation for zero data
                loss across Apple and Snowflake, and they will point immediately to{' '}
                <strong>Deterministic Simulation Testing (DST)</strong>. Rather than writing the database first
                and bolting tests on later, FDB’s founders wrote the deterministic simulator <em>first</em>!
              </p>
              <p>
                Because the entire simulated multi-node cluster executes inside a single deterministic OS
                thread, there are no real wall-clock sleeps: if a Raft/Paxos election timeout is 5 seconds, the
                simulator simply advances its virtual clock variable by 5,000 ms in 10 nanoseconds! This lets a
                small test farm simulate <strong>thousands of cluster-years of apocalyptic hardware failures</strong>{' '}
                before every release.
              </p>
              <p>
                Even more remarkably, FDB uses <strong>Buggify</strong> statements embedded directly inside
                production code paths (<code>if (BUGGIFY) delay(random())</code>, disabled in release builds)
                to intentionally push rare boundary conditions—full queues, tiny page sizes, immediate leader
                stepdowns—so the simulator discovers subtle recovery bugs that might otherwise hide for a decade
                in production.
              </p>
              <Callout kind="research" title="From Bespoke DST to Whole-VM Deterministic Hypervisors">
                Writing a codebase from scratch in a deterministic actor model (like FDB’s Flow or TigerBeetle’s
                Zig) is hard to retrofit onto legacy C/Go/Rust databases. Companies like Antithesis extend DST
                to unmodified binaries by running entire Linux VMs inside a deterministic hypervisor!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'FoundationDB: A Distributed Unbundled Transactional Key Value Store',
              authors: 'Zhou et al.',
              venue: 'SIGMOD',
              year: 2021,
              note: 'Section 4 details Flow and Deterministic Simulation Testing.',
            },
          ],
          terms: ['Deterministic Simulation Testing'],
        },
        {
          id: 'calvin-slog-deterministic-databases',
          title: 'Deterministic Databases: Calvin & SLOG (Eliminating 2PC Completely!)',
          subtitle:
            'Thomson et al. (SIGMOD 2012) & Ren et al. (PVLDB 2019) ask a radical question: why pay 2PC lock-holding overhead at all if every replica executes the same ordered input log?',
          tag: 'Deterministic DBs',
          fragments: 2,
          takeaway:
            'Calvin sequences transaction inputs via consensus BEFORE execution so shards lock deterministically with zero 2PC and zero deadlocks — trading away arbitrary interactive SQL for upfront key-set knowledge (Reconnaissance Reads).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CalvinPipelineSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Calvin’s Core Trade-Off: Dependent Reads &amp; Recon
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      To acquire locks in deterministic order, Calvin must know a transaction’s{' '}
                      <strong>read/write key set upfront</strong>! What about{' '}
                      <code>UPDATE users SET tier='VIP' WHERE email='a@b.com'</code> (secondary index lookup)?
                      <br />
                      <strong>Fix — Reconnaissance Read:</strong> Run a cheap pre-read to discover the Primary Key{' '}
                      <code>user_id=99</code>, submit <code>{'{email→99, user_id=99}'}</code> to the Sequencer,
                      and abort/retry only if the mapping changed before execution!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      SLOG (Ren et al., PVLDB 2019): Fixing Geo-Latency
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Vanilla Calvin requires a single global sequencing agreement across regions (~60–160 ms
                      latency even for single-region writes!). <strong>SLOG (Serializable, Low-latency, Geo-replicated)</strong>{' '}
                      assigns each data granule a <strong>Home Region</strong>: single-home transactions commit
                      deterministically inside their local region in <strong>2 ms</strong>, while rare multi-home
                      transactions use a global Paxos ordering layer!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>What Calvin Cannot Do Well:</strong> Interactive multi-statement sessions where the
                    application runs <code>BEGIN; SELECT ...;</code>, thinks for 200 ms in application code, and
                    then decides what to <code>UPDATE</code> next! Calvin requires <strong>one-shot stored-procedure
                    style transactions</strong> (adopted by FaunaDB [2017–2025]; distinct from Cassandra Accord’s
                    leaderless dependency-tracking consensus).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every system in Section 10.2.1 (Spanner, CockroachDB, TiDB) pays a fundamental tax on multi-shard
                transactions: <strong>holding locks (or write intents) across network round-trips during 2PC</strong>.
                Under high contention on hot keys across continents, holding a lock for 80–160 ms caps throughput
                on that hot key to fewer than 10 transactions per second!
              </p>
              <p>
                Daniel Abadi’s group at Yale introduced <strong>Calvin</strong> (Thomson et al., SIGMOD 2012) to
                eliminate 2PC entirely via <strong>Deterministic Execution</strong>:
              </p>
              <ul>
                <li>
                  <strong>Why do we normally need 2PC?</strong> Because two shards might encounter
                  <em>nondeterministic</em> aborts during execution (deadlocks, machine crashes, lock timeouts,
                  network drops). Therefore, Shard A cannot commit until it confirms Shard B didn’t abort.
                </li>
                <li>
                  <strong>Calvin’s Inversion:</strong> First replicate ONLY the tiny transaction inputs into a
                  globally ordered consensus log (Epoch batches). Once an input is in the log, every replica of
                  every shard executes the exact same deterministic function in the exact same lock order!
                  Deadlocks cannot happen; if a node crashes, it reboots and replays the deterministic log to
                  arrive at the exact same state. Because nondeterministic aborts are eliminated,{' '}
                  <strong>2PC is completely unnecessary</strong>, and locks are held only for local CPU
                  execution microseconds rather than across WAN 2PC rounds!
                </li>
              </ul>
              <Callout kind="research" title="Deterministic Execution vs. Calvin’s Limits">
                Deterministic aborts (like <code>IF balance &lt; 100 ABORT</code>) are completely fine in
                Calvin because every shard computes the exact same boolean result deterministically! The real
                constraints are (1) requiring one-shot transaction programs rather than interactive client
                think-time loops, and (2) extra Reconnaissance Reads for transactions whose write keys depend
                on runtime secondary-index lookups.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Calvin: Fast Distributed Transactions for Partitioned Database Systems',
              authors: 'Thomson et al.',
              venue: 'SIGMOD',
              year: 2012,
            },
            {
              label: 'SLOG: Serializable, Low-latency, Geo-replicated Transactions',
              authors: 'Ren et al.',
              venue: 'PVLDB',
              year: 2019,
            },
          ],
          terms: ['Calvin', 'deterministic database', 'Reconnaissance Read', 'SLOG'],
        },
        {
          id: 'newsql-transaction-lab-slide',
          title: 'Interactive Lab: Distributed SQL Commit Protocol Simulator',
          subtitle:
            'Now that all four engines are taught, step through Spanner (TrueTime 2ε), CockroachDB (Parallel Commits + Clock Skew), TiDB (TSO + Percolator), and Calvin side by side!',
          tag: 'Interactive Lab',
          takeaway:
            'Every NewSQL commit protocol trades off clock hardware, WAN round-trips, reader retries, and determinism — step through all four engines to see the exact RTT and lock-state difference.',
          visual: <NewSqlTransactionLab />,
          notes: (
            <>
              <p>
                Use this interactive simulator to compare how four landmark distributed database architectures
                execute the exact same cross-region transfer (<code>Range A [US-East] → Range B [US-West]</code>,
                60 ms WAN RTT):
              </p>
              <ul>
                <li>
                  <strong>Google Spanner:</strong> Runs 2PC over Multi-Paxos groups, then pays the bounded{' '}
                  <code>2ε = 7 ms</code> TrueTime Commit-Wait (partially overlapped with local Paxos!) before
                  releasing locks to mathematically guarantee <em>External Consistency</em>.
                </li>
                <li>
                  <strong>CockroachDB:</strong> Runs Multi-Raft on commodity NTP VMs. Watch how{' '}
                  <strong>Parallel Commits</strong> writes the <code>STAGING</code> transaction record alongside
                  the Write Intents to collapse commit latency from 2 WAN RTTs to 1 WAN RTT (~62 ms). Then click{' '}
                  <strong>“Inject Clock Skew”</strong> to observe a separate lagging reader T2 hitting an
                  uncertainty interval restart!
                </li>
                <li>
                  <strong>TiDB / TiKV:</strong> Fetches strictly monotonic <code>start_ts</code> and{' '}
                  <code>commit_ts</code> from the single-DC Placement Driver TSO, prewrites Primary + Secondary
                  locks via Percolator 2PC, commits the Primary key atomically, and commits Secondaries
                  asynchronously.
                </li>
                <li>
                  <strong>Calvin:</strong> Sequences the transaction input into an Epoch consensus log{' '}
                  <em>before</em> execution—so both regions lock deterministically in identical order and
                  commit locally with <strong>zero 2PC coordination</strong>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'aurora-dsql-and-online-schema-changes',
          title: '2024–2026 Frontier: Amazon Aurora DSQL & Online Schema Evolution',
          subtitle:
            'Serverless active-active Postgres via EC2 Time Sync + unbundled OCC — plus how Google F1’s 4-phase schema evolution prevents orphan index corruption.',
          tag: 'Frontier & Schema Ops',
          fragments: 1,
          takeaway:
            'Aurora DSQL unbundles serverless active-active PostgreSQL using EC2 Time Sync + OCC Adjudicators + Journals; Google F1’s absent → delete-only → write-only → public phases keep mixed v1+v2 gateways consistent.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', padding: '0.48rem 0.72rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.8rem', marginBottom: '0.15rem' }}>
                  Amazon Aurora DSQL (Distributed SQL, 2024–2025): Unbundled Serverless Postgres
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                  Stateless <strong>Firecracker Query Processors</strong> read local Storage at{' '}
                  <strong>AWS EC2 (Elastic Compute Cloud) Time Sync</strong> (µs hardware clock) snapshots, validate
                  write-write (WW) conflicts at sharded <strong>OCC (Optimistic Concurrency Control) Adjudicators</strong>,
                  and persist to a multi-region <strong>Journal</strong> — zero cross-WAN 2PL lock holding!
                </div>
              </div>

              <StateTrace
                title="Google F1 Online Schema Trace (2 Mixed Gateways: v1 Old vs. v2 New Index on email)"
                columns={['Schema Phase / Gateway', 'Active Behavior (Row ID=7)', 'Invariant Check']}
                steps={[
                  {
                    label: '1. ABSENT',
                    summary:
                      'All gateways hold schema v1 (no index on email). Jumping straight to PUBLIC while v1 nodes exist would let v1 DELETE row 7 without deleting its index entry → orphan corruption!',
                    state: {
                      'Gateway A (v1)': 'Ignores index completely',
                      'Gateway B (v1)': 'Ignores index completely',
                      'Index (email)': 'Does not exist yet',
                      'Orphan / Missing Risk': 'Safe (no index entries exist)',
                    },
                  },
                  {
                    label: '2. DELETE-ONLY',
                    summary:
                      'Lease window advances: Gateway B upgrades to v2 (delete-only), while lagging Gateway A stays on v1. Writes do NOT insert into the index yet, but v2 deletes clean any entry.',
                    state: {
                      'Gateway A (v1)': 'Writes/Deletes table only (no index entries exist to orphan!)',
                      'Gateway B (v2)': 'DELETE removes index entry; INSERT skips index',
                      'Index (email)': 'Still empty (0 writes allowed yet)',
                      'Orphan / Missing Risk': 'SAFE: v1 cannot orphan what nobody inserts yet!',
                    },
                  },
                  {
                    label: '3. WRITE-ONLY (+ Backfill)',
                    summary:
                      'All nodes are now at least delete-only; Gateway B (v2) enters write-only while lagging Gateway A (now delete-only) still cleans deletes! Background job backfills existing rows.',
                    status: 'normal',
                    state: {
                      'Gateway A (delete-only)': 'DELETE removes index entry (zero orphans if A deletes B’s insert!)',
                      'Gateway B (write-only)': 'INSERT/UPDATE/DELETE all maintain index; SELECT ignores it',
                      'Index (email)': 'Backfilling historical rows + live write-only updates',
                      'Orphan / Missing Risk': 'SAFE: max 2 adjacent versions (delete-only + write-only)!',
                    },
                  },
                  {
                    label: '4. PUBLIC',
                    summary:
                      'Backfill finishes and all lagging delete-only leases expire — every gateway is now at least write-only, so the index is 100% complete and safe for SQL queries!',
                    status: 'ok',
                    state: {
                      'Gateway A (v2+)': 'Reads & maintains index',
                      'Gateway B (v2+)': 'Reads & maintains index',
                      'Index (email)': '100% consistent with base table ✓',
                      'Orphan / Missing Risk': 'ZERO orphans, ZERO missing rows!',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok" style={{ padding: '0.42rem 0.68rem', fontSize: '0.76rem' }}>
                  <strong>Core F1 Rule (VLDB 2013):</strong> Enforce at most 2 adjacent schema leases live at once so
                  every phase transition preserves index invariants without a global table lock!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two topics frequently separate Staff/Principal candidates from senior engineers in distributed
                database design interviews:
              </p>
              <ul>
                <li>
                  <strong>Amazon Aurora DSQL (previewed Dec 2024, GA 2025):</strong> Aurora DSQL takes
                  FoundationDB’s unbundled OCC design and adapts it for serverless multi-region active-active
                  PostgreSQL. Transactions execute optimistically inside Firecracker microVM Query Processors
                  against a local Storage replica using timestamps from AWS’s microsecond-precision{' '}
                  <strong>EC2 Time Sync</strong> hardware clocks. At commit, writes are validated by sharded
                  in-memory <strong>Adjudicators</strong> (like FDB Resolvers) and appended to a multi-AZ/multi-region{' '}
                  <strong>Journal</strong> (like FDB TLogs) before Storage nodes materialize pages asynchronously.
                  Zero cross-region 2PL lock holding!
                </li>
                <li>
                  <strong>Distributed Online Schema Evolution (Rae et al., VLDB 2013 — Google F1):</strong>{' '}
                  Adopted verbatim by CockroachDB and TiDB, F1’s asynchronous schema-change protocol guarantees
                  that even when different SQL gateways hold schema <code>v_i</code> and <code>v_{'{i+1}'}</code>{' '}
                  simultaneously (bounded by schema lease expiration), no orphan index rows or missing constraints
                  can ever occur.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Online, Asynchronous Schema Change in F1',
              authors: 'Rae et al.',
              venue: 'VLDB',
              year: 2013,
            },
          ],
        },
        {
          id: 'staff-architecture-decision-matrix',
          title: 'Staff Engineer Architecture Decision Matrix',
          subtitle:
            'Choosing the simplest database architecture that meets your write TPS, dataset size, geographic latency, and consistency SLA.',
          tag: 'Production Synthesis',
          fragments: 1,
          takeaway:
            'Start with single-node Postgres or Disaggregated Cloud SQL (Aurora/Neon); graduate to Vitess/Citus for co-located write scale, TiDB for regional scale + HTAP, or Spanner/CockroachDB for global ACID.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
                <thead>
                  <tr>
                    <th>Architecture / Engine</th>
                    <th>Write Scaling</th>
                    <th>Cross-Shard ACID</th>
                    <th>Latency / Geo</th>
                    <th>Best Production Fit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>PostgreSQL + Replicas</strong></td>
                    <td className="mono">1 Writer (~50k TPS)</td>
                    <td>Full Local ACID</td>
                    <td style={{ color: 'var(--ok)' }}>0.2–2 ms (1 region)</td>
                    <td>90% of apps (≤10 TB); richest SQL</td>
                  </tr>
                  <tr>
                    <td><strong>Aurora / AlloyDB / Neon</strong></td>
                    <td className="mono">1 Writer + Read-Only</td>
                    <td>Full Local ACID</td>
                    <td style={{ color: 'var(--ok)' }}>1–3 ms · fast failover</td>
                    <td>Cloud Postgres; Neon CoW branching</td>
                  </tr>
                  <tr>
                    <td><strong>Vitess / Citus</strong></td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>Linear (100+ shards)</td>
                    <td style={{ color: 'var(--warn)' }}>Co-located fast</td>
                    <td>1–5 ms (local shard)</td>
                    <td>Multi-tenant SaaS with shard key</td>
                  </tr>
                  <tr>
                    <td><strong>Spanner / CockroachDB / YugabyteDB</strong></td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>Linear + Auto-Split</td>
                    <td style={{ color: 'var(--ok)', fontWeight: 700 }}>Global Serializability</td>
                    <td style={{ color: 'var(--warn)' }}>2 ms reg. · WAN global</td>
                    <td>Global ledgers, GDPR geo-pin, RPO = 0 (zero data loss)</td>
                  </tr>
                  <tr>
                    <td><strong>Amazon Aurora DSQL</strong></td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>Serverless Active</td>
                    <td style={{ color: 'var(--ok)' }}>Strong OCC</td>
                    <td>1–3 ms · active-active</td>
                    <td>Elastic serverless multi-region Postgres</td>
                  </tr>
                  <tr>
                    <td><strong>TiDB + TiKV + TiFlash</strong></td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>Linear (Multi-Raft)</td>
                    <td style={{ color: 'var(--ok)' }}>Percolator Snapshot Isolation</td>
                    <td>2–8 ms (1 region)</td>
                    <td>MySQL scale + real-time HTAP</td>
                  </tr>
                  <tr>
                    <td><strong>DynamoDB / Cassandra</strong></td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>Unlimited</td>
                    <td style={{ color: 'var(--danger)' }}>Single-key / basic</td>
                    <td style={{ color: 'var(--ok)' }}>1–5 ms p99</td>
                    <td>Carts, sessions, high-ingest telemetry</td>
                  </tr>
                </tbody>
              </table>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok" style={{ padding: '0.45rem 0.7rem', fontSize: '0.77rem' }}>
                  <strong>Bridge to Chapter 11:</strong> Every engine above optimizes operational <strong>OLTP</strong>.
                  To scan <strong>petabytes</strong> of analytical events at pennies per TB, move to decoupled cloud
                  warehouses &amp; open Lakehouses (Snowflake, BigQuery, Iceberg, Spark, Flink) next!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff and Principal engineers are rarely judged on whether they know the fanciest distributed
                algorithm—they are judged on whether they pick the <strong>right complexity tier</strong> for
                the business problem. Adopting a geo-distributed NewSQL engine for a 200 GB regional SaaS app
                adds 5–20× write latency and distributed-key-design burdens for zero benefit; conversely, trying
                to run a global multi-region financial ledger on async PostgreSQL read replicas invites split-brain
                and RPO &gt; 0 data loss during regional outages.
              </p>
              <Callout kind="invariant" title="The Three Questions Before Choosing a Distributed DB">
                <ol style={{ margin: '0.25rem 0 0 1.1rem', padding: 0 }}>
                  <li>
                    <strong>Does a single writer fit?</strong> If peak write TPS &lt; 20k and dataset &lt; 10 TB,
                    prefer PostgreSQL or Disaggregated Cloud SQL (Aurora / AlloyDB / Neon).
                  </li>
                  <li>
                    <strong>Do you have a natural co-location shard key (like <code>tenant_id</code>)?</strong>{' '}
                    If yes, Vitess / Citus gives near-single-node latency at massive horizontal scale.
                  </li>
                  <li>
                    <strong>Do you need global zero-RPO (zero data loss) ACID, GDPR row geo-partitioning, or serverless active-active?</strong>{' '}
                    Choose Spanner / CockroachDB / YugabyteDB (full PostgreSQL wire compatibility via DocDB on RocksDB + Raft + HLC) or Amazon Aurora DSQL for serverless multi-region OCC!
                  </li>
                </ol>
              </Callout>
            </>
          ),
        },
        {
          id: 'check-9-2-2-frontier-architectures',
          title: 'Retrieval Check: Matching Frontier Engines to Real Workload Constraints',
          subtitle: 'Synthesize FoundationDB, Calvin, TiDB, and Spanner trade-offs.',
          tag: 'Check 9.2.2',
          takeaway:
            'No single distributed architecture dominates every workload: Calvin needs upfront read/write sets, FoundationDB enforces short 5 s OCC transactions, and TiDB’s central TSO thrives within a single region.',
          visual: (
            <CheckQuestion
              scenario="A fintech team is evaluating Calvin (a deterministic database) for a complex interactive SQL workflow where clients open a transaction (BEGIN), run a SELECT, call an external fraud-scoring microservice taking 150 ms, and then conditionally UPDATE one of several dynamically chosen rows depending on the microservice response before calling COMMIT."
              prompt="Why is Calvin a poor fit for this specific interactive workflow, and which architectural property explains why?"
              options={[
                {
                  id: 'a',
                  label: 'Calvin cannot guarantee Serializability across more than one shard',
                  detail: 'Deterministic execution only supports Read Committed isolation.',
                },
                {
                  id: 'b',
                  label: 'Calvin requires knowing the transaction’s read/write set upfront (one-shot execution) before sequencing into the deterministic log — it cannot pause mid-transaction waiting on interactive client/microservice think time!',
                  detail: 'Holding a slot in a deterministic execution stream during a 150 ms external RPC would stall the entire shard’s deterministic pipeline.',
                },
                {
                  id: 'c',
                  label: 'Calvin requires GPS + Rubidium atomic clocks in every datacenter to order epochs',
                  detail: 'Without TrueTime hardware, Calvin cannot build its global input log.',
                },
                {
                  id: 'd',
                  label: 'Calvin uses Two-Phase Commit which blocks for 150 ms if the fraud microservice times out',
                  detail: '2PC coordinator blocking makes Calvin incompatible with external RPCs.',
                },
              ]}
              correctId="b"
              explanation="Calvin provides full Strict Serializability across shards (eliminating A), uses zero atomic clocks (eliminating C), and completely eliminates 2PC (eliminating D)! Its defining architectural requirement is that transactions must be submitted as self-contained one-shot programs whose read/write key sets are known (or discovered via a Reconnaissance Read) BEFORE entering the deterministic consensus log. You cannot pause mid-transaction for an external 150 ms fraud API call inside a deterministic scheduler — either call the fraud microservice BEFORE starting the one-shot DB transaction, or use a traditional interactive SQL engine (and still avoid holding DB locks during external HTTP calls!)."
            />
          ),
          notes: (
            <>
              <p>
                Notice the bonus production engineering rule hidden inside this scenario: even on PostgreSQL,
                Spanner, or CockroachDB, <strong>never make synchronous external HTTP/RPC calls while holding
                open database transaction locks</strong>! A slow downstream microservice will exhaust your
                connection pool and lock-hold budget, triggering cascading outages across the entire database.
                Always execute external I/O <em>outside</em> the transaction—or use the{' '}
                <strong>Transactional Outbox</strong> pattern (inserting an event row into an <code>outbox</code>{' '}
                table inside the exact same ACID database transaction as the business update, then letting an
                asynchronous relay publish that event to Kafka/HTTP after commit).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
