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
import { VectorSearchLab } from './labs/VectorSearchLab';

/* =========================
   Inline SVG Diagrams (10.2)
   ========================= */

function MapReduceVsSparkSvg() {
  return (
    <svg
      viewBox="0 0 800 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of MapReduce HDFS disk materialization barriers versus Apache Spark in-memory pipelined DAG execution with narrow and wide edges"
    >
      {/* Top: MapReduce */}
      <rect x="8" y="8" width="784" height="84" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="22" y="27" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Hadoop MapReduce (OSDI 2004) — Every Stage Flushes 3× Replicated to HDFS Disk
      </text>

      {[
        { x: 22, label: 'HDFS Read', tone: 'var(--border-strong)', bg: 'var(--bg-elevated)', fg: 'var(--text)' },
        { x: 144, label: 'Map → Reduce 1', tone: 'var(--accent)', bg: 'var(--accent-soft)', fg: 'var(--accent)' },
        { x: 298, label: 'HDFS Write (3×!)', tone: 'var(--danger)', bg: 'var(--danger-soft)', fg: 'var(--danger)' },
        { x: 454, label: 'Map → Reduce 2', tone: 'var(--accent)', bg: 'var(--accent-soft)', fg: 'var(--accent)' },
        { x: 608, label: 'HDFS Write (3×!)', tone: 'var(--danger)', bg: 'var(--danger-soft)', fg: 'var(--danger)' },
      ].map((b, i) => (
        <g key={b.label}>
          <rect x={b.x} y="38" width={i === 0 ? 96 : 128} height="34" rx="5" fill={b.bg} stroke={b.tone} strokeWidth="1.4" />
          <text x={b.x + (i === 0 ? 48 : 64)} y="59" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={b.fg} className="mono">
            {b.label}
          </text>
          {i < 4 && (
            <>
              <line x1={b.x + (i === 0 ? 96 : 128)} y1="55" x2={b.x + (i === 0 ? 120 : 152)} y2="55" stroke="var(--danger)" strokeWidth="1.8" />
              <polygon points={`${b.x + (i === 0 ? 122 : 154)},55 ${b.x + (i === 0 ? 115 : 147)},51 ${b.x + (i === 0 ? 115 : 147)},59`} fill="var(--danger)" />
            </>
          )}
        </g>
      ))}
      <text x="400" y="85" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Multi-join SQL &amp; iterative ML spend 90%+ of wall time serializing intermediate data to spinning disks &amp; network replicas!
      </text>

      {/* Bottom: Spark DAG */}
      <rect x="8" y="104" width="784" height="90" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="22" y="123" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Apache Spark DAG (NSDI 2012) — Narrow Ops Pipelined in RAM; Fault Recovery via Lineage
      </text>

      {/* Stage 1 fused box */}
      <rect x="22" y="133" width="292" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="168" y="149" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--ok)" className="mono">
        Stage 1 (Narrow Pipeline — 1 Tight Loop!)
      </text>
      <text x="168" y="164" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)" className="mono">
        Scan Parquet → Filter → Project → Map (RAM only)
      </text>

      {/* Wide Shuffle Edge */}
      <line x1="314" y1="153" x2="432" y2="153" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="4 2" />
      <polygon points="434,153 426,149 426,157" fill="var(--warn)" />
      <rect x="330" y="135" width="88" height="16" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="374" y="146" textAnchor="middle" fontSize="7.6" fontWeight="750" fill="var(--warn)" className="mono">
        WIDE SHUFFLE
      </text>

      {/* Stage 2 fused box */}
      <rect x="436" y="133" width="336" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="604" y="149" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--accent)" className="mono">
        Stage 2 (Whole-Stage Codegen in Tungsten Off-Heap)
      </text>
      <text x="604" y="164" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)" className="mono">
        HashJoin / HashAgg → Final Project (No HDFS Barrier!)
      </text>

      <text x="400" y="187" textAnchor="middle" fontSize="8.2" fill="var(--ok)" fontWeight="650">
        If a node crashes, Spark replays only the lost partition&apos;s deterministic lineage — zero 3× intermediate replication!
      </text>
    </svg>
  );
}

function ShuffleSkewAqeSvg() {
  return (
    <svg
      viewBox="0 0 800 188"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a skewed distributed join causing one straggler reducer to OOM versus Spark AQE dynamically splitting the skewed partition across multiple subtasks"
    >
      {/* Left: Skew Straggler */}
      <rect x="8" y="8" width="380" height="172" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="198" y="28" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--danger)">
        Shuffle Skew Disaster (Hot Key: user_id = NULL)
      </text>
      <text x="198" y="43" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        hash(NULL) % 200 always lands on Partition #147 → 199 idle cores!
      </text>

      {[
        { label: 'Task #001', w: 38, color: 'var(--ok)', text: '2.5 GB (18 s)' },
        { label: 'Task #002', w: 36, color: 'var(--ok)', text: '2.4 GB (17 s)' },
        { label: 'Task #147', w: 230, color: 'var(--danger)', text: '185 GB → 14 min → OOM CRASH!' },
        { label: 'Task #200', w: 39, color: 'var(--ok)', text: '2.6 GB (19 s)' },
      ].map((t, idx) => (
        <g key={t.label}>
          <text x="22" y={70 + idx * 24} fontSize="8.3" fontWeight="700" fill="var(--text)" className="mono">
            {t.label}
          </text>
          <rect x="86" y={58 + idx * 24} width={t.w} height="16" rx="3" fill={t.color} opacity="0.85" />
          <text
            x={t.w > 120 ? 94 : 92 + t.w}
            y={70 + idx * 24}
            fontSize="7.9"
            fontWeight="700"
            fill={t.w > 120 ? '#ffffff' : 'var(--text-secondary)'}
            className="mono"
          >
            {t.text}
          </text>
        </g>
      ))}
      <text x="198" y="168" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--danger)">
        Adding 1,000 more cluster cores does NOT speed up 1 skewed partition!
      </text>

      {/* Right: AQE Skew Split + Remote Shuffle */}
      <rect x="410" y="8" width="382" height="172" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="601" y="28" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--ok)">
        Spark AQE Skew Join Split + Remote Shuffle
      </text>
      <text x="601" y="43" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Runtime shuffle stats detect Task #147 &gt; 5× median → split into sub-tasks!
      </text>

      {[
        { label: 'Task #147-a', w: 68, text: '46 GB · Join w/ replicated probe' },
        { label: 'Task #147-b', w: 68, text: '46 GB · Parallel core #2' },
        { label: 'Task #147-c', w: 68, text: '46 GB · Parallel core #3' },
        { label: 'Task #147-d', w: 68, text: '47 GB · Parallel core #4' },
      ].map((t, idx) => (
        <g key={t.label}>
          <text x="424" y={70 + idx * 24} fontSize="8.2" fontWeight="700" fill="var(--ok)" className="mono">
            {t.label}
          </text>
          <rect x="502" y={58 + idx * 24} width={t.w} height="16" rx="3" fill="var(--ok)" opacity="0.85" />
          <text x="576" y={70 + idx * 24} fontSize="7.9" fill="var(--text-secondary)" className="mono">
            {t.text}
          </text>
        </g>
      ))}
      <text x="601" y="168" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--ok)">
        Celeborn / Uniffle push shuffle off Spot nodes so autoscaling never drops state!
      </text>
    </svg>
  );
}

function CatalystTungstenSvg() {
  return (
    <svg
      viewBox="0 0 800 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Spark Catalyst 4-phase optimizer pipeline and Tungsten off-heap UnsafeRow binary layout versus boxed JVM objects"
    >
      {/* Top: Catalyst 4-stage pipeline */}
      <rect x="8" y="8" width="784" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="20" y="25" fontSize="10" fontWeight="750" fill="var(--purple)">
        1. Catalyst Optimizer Pipeline (SQL / DataFrame Tree Rewrites)
      </text>
      {[
        { x: 20, title: 'Unresolved Plan', sub: 'AST from SQL parser' },
        { x: 208, title: 'Analyzed Plan', sub: 'Catalog resolves cols' },
        { x: 396, title: 'Optimized Logical', sub: 'Filter/Proj Pushdown' },
        { x: 584, title: 'Physical Plan(s)', sub: 'WSCG / Photon / Comet' },
      ].map((st, idx) => (
        <g key={st.title}>
          <rect x={st.x} y="34" width="166" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.3" />
          <text x={st.x + 83} y="47" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)" className="mono">
            {st.title}
          </text>
          <text x={st.x + 83} y="59" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
            {st.sub}
          </text>
          {idx < 3 && (
            <>
              <line x1={st.x + 166} y1="50" x2={st.x + 186} y2="50" stroke="var(--purple)" strokeWidth="1.6" />
              <polygon points={`${st.x + 188},50 ${st.x + 181},46 ${st.x + 181},54`} fill="var(--purple)" />
            </>
          )}
        </g>
      ))}

      {/* Bottom Left: Boxed JVM Object */}
      <rect x="8" y="84" width="320" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="168" y="102" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--danger)">
        Classic JVM Row (Heap + GC Pauses)
      </text>
      <rect x="18" y="112" width="118" height="28" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="77" y="124" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--danger)" className="mono">
        Row Obj
      </text>
      <text x="77" y="135" textAnchor="middle" fontSize="6.9" fill="var(--text-muted)" className="mono">
        16B hdr + ptrs
      </text>
      <line x1="136" y1="126" x2="162" y2="126" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 2" />
      <rect x="164" y="112" width="148" height="28" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="238" y="125" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)" className="mono">
        String &quot;abc&quot; (~48 B!)
      </text>
      <text x="238" y="136" textAnchor="middle" fontSize="6.9" fill="var(--text-muted)" className="mono">
        12B hdr + char[] ptr + hash
      </text>
      <text x="168" y="160" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        5× RAM bloat · CPU cache misses · 30 s Stop-the-World GC!
      </text>

      {/* Bottom Right: Tungsten UnsafeRow */}
      <rect x="342" y="84" width="450" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="567" y="102" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--ok)">
        2. Tungsten Off-Heap UnsafeRow (Zero JVM GC, L1/L2 Cache Contiguous)
      </text>
      <rect x="358" y="112" width="96" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="406" y="126" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--accent)" className="mono">
        Null Bitset
      </text>
      <text x="406" y="138" textAnchor="middle" fontSize="7" fill="var(--text-muted)" className="mono">
        8 B (1 bit/col)
      </text>

      <rect x="458" y="112" width="154" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="535" y="126" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--ok)" className="mono">
        Fixed 8 B Words (col0, col1)
      </text>
      <text x="535" y="138" textAnchor="middle" fontSize="7" fill="var(--text-secondary)" className="mono">
        inline int64 or (offset, len)
      </text>

      <rect x="616" y="112" width="160" height="32" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="696" y="126" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--teal)" className="mono">
        Var-Len UTF-8 Payload
      </text>
      <text x="696" y="138" textAnchor="middle" fontSize="7" fill="var(--text-secondary)" className="mono">
        &quot;abc&quot; = 3 bytes raw!
      </text>

      <text x="567" y="162" textAnchor="middle" fontSize="7.3" fontWeight="650" fill="var(--ok)">
        Whole-Stage Codegen (Janino) fuses Filter+Agg into 1 register loop · Photon/Velox run C++/Rust SIMD!
      </text>
    </svg>
  );
}

function SparkVsTrinoPipelineSvg() {
  return (
    <svg
      viewBox="0 0 800 172"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Execution timeline comparing Spark stage-barrier shuffle materialization against Trino all-stages-live pipelined MPP streaming"
    >
      {/* Top: Spark Stage Barrier */}
      <rect x="8" y="8" width="784" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="20" y="25" fontSize="10" fontWeight="750" fill="var(--accent)">
        Apache Spark: Stage-Barrier Execution (Stage 1 Finishes &amp; Spills Shuffle → Stage 2 Starts)
      </text>
      <rect x="20" y="34" width="240" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="140" y="52" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)" className="mono">
        Stage 1 (Scan + Map) [t=0..8s]
      </text>
      <rect x="274" y="34" width="110" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="329" y="52" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)" className="mono">
        Shuffle Barrier
      </text>
      <line x1="260" y1="48" x2="274" y2="48" stroke="var(--warn)" strokeWidth="1.8" />
      <line x1="384" y1="48" x2="404" y2="48" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="406,48 399,44 399,52" fill="var(--accent)" />
      <rect x="408" y="34" width="240" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="528" y="52" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)" className="mono">
        Stage 2 (Join / Agg) [t=8..15s]
      </text>
      <text x="720" y="52" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--text-secondary)" className="mono">
        Task-level retry
      </text>

      {/* Bottom: Trino Pipelined MPP */}
      <rect x="8" y="90" width="784" height="74" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="20" y="107" fontSize="10" fontWeight="750" fill="var(--teal)">
        Presto / Trino: Pure In-Memory Pipelined MPP (All Stages Concurrent; HTTP Columnar Pages)
      </text>
      <rect x="20" y="116" width="230" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="135" y="134" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--teal)" className="mono">
        Stage 1 (Live Scan) [t=0..2s]
      </text>
      <line x1="250" y1="130" x2="362" y2="130" stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="364,130 357,126 357,134" fill="var(--teal)" />
      <text x="306" y="124" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--teal)" className="mono">
        HTTP Pages (RAM)
      </text>
      <rect x="366" y="116" width="230" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="481" y="134" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)" className="mono">
        Stage 2 (Concurrent Join!) [t=0..2.2s]
      </text>
      <rect x="610" y="116" width="166" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="693" y="128" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--text)" className="mono">
        FTE Mode (ETL):
      </text>
      <text x="693" y="139" textAnchor="middle" fontSize="7" fill="var(--text-muted)">
        Optional S3 spooling
      </text>
    </svg>
  );
}

function KafkaAndWindowsSvg() {
  return (
    <svg
      viewBox="0 0 800 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Kafka partitioned append-only offset log feeding Tumbling, Hopping/Sliding, and Session stream windows"
    >
      {/* Left: Kafka Partitioned Log */}
      <rect x="8" y="8" width="318" height="168" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="167" y="27" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--accent)">
        Apache Kafka: Partitioned Append-Only Log
      </text>
      <text x="167" y="41" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Ordered per-key offsets enable deterministic replay
      </text>

      {[
        { y: 52, p: 'Partition 0', cells: ['off=10', 'off=11', 'off=12', 'off=13'] },
        { y: 92, p: 'Partition 1', cells: ['off=40', 'off=41', 'off=42', 'off=43'] },
      ].map((row) => (
        <g key={row.p}>
          <text x="20" y={row.y + 18} fontSize="8.1" fontWeight="700" fill="var(--text)" className="mono">
            {row.p}
          </text>
          {row.cells.map((c, idx) => (
            <g key={c}>
              <rect x={96 + idx * 54} y={row.y} width="50" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
              <text x={121 + idx * 54} y={row.y + 18} textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--accent)" className="mono">
                {c}
              </text>
            </g>
          ))}
        </g>
      ))}
      <text x="167" y="146" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Producers hash key → partition; consumers track integer offset.
      </text>
      <text x="167" y="162" textAnchor="middle" fontSize="7.6" fill="var(--ok)" fontWeight="650">
        Replaying offset 10..13 under Event Time yields 100% identical state!
      </text>

      {/* Right: 3 Window Types */}
      <rect x="338" y="8" width="454" height="168" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="565" y="27" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--purple)">
        Core Unbounded Stream Window Semantics
      </text>

      {/* 1. Tumbling */}
      <text x="352" y="54" fontSize="8.3" fontWeight="700" fill="var(--ok)" className="mono">
        1. Tumbling (Fixed, Non-Overlapping)
      </text>
      <rect x="352" y="60" width="128" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="416" y="74" textAnchor="middle" fontSize="7.5" fill="var(--ok)" className="mono">[10:00, 10:05)</text>
      <rect x="484" y="60" width="128" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="548" y="74" textAnchor="middle" fontSize="7.5" fill="var(--ok)" className="mono">[10:05, 10:10)</text>
      <text x="624" y="74" fontSize="7.3" fill="var(--text-muted)">Each event in 1 window</text>

      {/* 2. Sliding / Hopping */}
      <text x="352" y="98" fontSize="8.3" fontWeight="700" fill="var(--accent)" className="mono">
        2. Hopping / Sliding (Overlapping: size=5m, slide=2m)
      </text>
      <rect x="352" y="104" width="136" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="420" y="115" textAnchor="middle" fontSize="7.1" fill="var(--accent)" className="mono">[10:00..10:05)</text>
      <rect x="412" y="122" width="136" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="480" y="133" textAnchor="middle" fontSize="7.1" fill="var(--accent)" className="mono">[10:02..10:07)</text>
      <text x="562" y="124" fontSize="7.3" fill="var(--text-muted)">Rolling 5-min averages</text>

      {/* 3. Session */}
      <text x="352" y="152" fontSize="8.3" fontWeight="700" fill="var(--teal)" className="mono">
        3. Session (Activity-Gap Driven)
      </text>
      <rect x="352" y="157" width="110" height="14" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="407" y="167" textAnchor="middle" fontSize="6.9" fill="var(--teal)" className="mono">User A burst</text>
      <text x="498" y="167" textAnchor="middle" fontSize="7.1" fill="var(--danger)" className="mono">gap &gt; 30m</text>
      <rect x="536" y="157" width="84" height="14" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="578" y="167" textAnchor="middle" fontSize="6.9" fill="var(--teal)" className="mono">New session</text>
    </svg>
  );
}

function WatermarkTimelineSvg() {
  return (
    <svg
      viewBox="0 0 800 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Left-to-right stream processing event-time timeline showing out-of-order events, monotonic watermark advancement W(t) = max_event_ts - 3m, window emission, and late event side output"
    >
      <rect x="8" y="8" width="784" height="168" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="400" y="27" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--text)">
        Apache Flink Event-Time Stream: Out-of-Order Events &amp; Watermark W(t) = max_event_ts − 3m
      </text>

      {/* Stream Conveyor Line (Left -> Right Arrival Order into Operator) */}
      <line x1="24" y1="84" x2="684" y2="84" stroke="var(--accent)" strokeWidth="2.4" />
      <polygon points="686,84 677,79 677,89" fill="var(--accent)" />
      <text x="26" y="47" fontSize="8.1" fill="var(--accent)" fontWeight="700" className="mono">
        Arrival Order (Processing Time →)
      </text>

      {/* Operator box on right */}
      <rect x="690" y="54" width="90" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="735" y="79" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--accent)">
        Window Op
      </text>
      <text x="735" y="94" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)" className="mono">
        [10:00, 10:05)
      </text>
      <text x="735" y="107" textAnchor="middle" fontSize="7.1" fill="var(--ok)" fontWeight="700">
        Fires on W≥10:05
      </text>

      {/* Events flowing strictly LEFT -> RIGHT into the Operator */}
      {[
        { x: 64, label: 'e1', ts: '10:01', kind: 'ok', sub: 'On-time (W=09:58)' },
        { x: 168, label: 'e2', ts: '10:04', kind: 'ok', sub: 'On-time (W=10:01)' },
        { x: 274, label: 'e3', ts: '10:02', kind: 'warn', sub: 'Out-of-order! ≥W' },
        { x: 380, label: 'e4', ts: '10:08', kind: 'ok', sub: 'max=10:08 → W=10:05' },
        { x: 492, label: 'W(10:05)', ts: 'Watermark', kind: 'wm', sub: 'Closes [10:00,10:05)' },
        { x: 604, label: 'e5 (Late!)', ts: '10:03', kind: 'danger', sub: '10:03 < W(10:05)!' },
      ].map((n) => {
        const isWm = n.kind === 'wm';
        const stroke =
          n.kind === 'wm'
            ? 'var(--purple)'
            : n.kind === 'danger'
            ? 'var(--danger)'
            : n.kind === 'warn'
            ? 'var(--warn)'
            : 'var(--ok)';
        const fill =
          n.kind === 'wm'
            ? 'var(--purple-soft)'
            : n.kind === 'danger'
            ? 'var(--danger-soft)'
            : n.kind === 'warn'
            ? 'var(--warn-soft)'
            : 'var(--ok-soft)';
        return (
          <g key={n.label}>
            <rect
              x={n.x - (isWm ? 44 : 38)}
              y={isWm ? 57 : 64}
              width={isWm ? 88 : 76}
              height={isWm ? 54 : 40}
              rx={isWm ? 4 : 18}
              fill={fill}
              stroke={stroke}
              strokeWidth={isWm ? 2 : 1.5}
            />
            <text x={n.x} y={isWm ? 77 : 81} textAnchor="middle" fontSize="9" fontWeight="750" fill={stroke} className="mono">
              {n.label}
            </text>
            <text x={n.x} y={isWm ? 94 : 96} textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)" className="mono">
              {n.ts}
            </text>
            <text x={n.x} y="131" textAnchor="middle" fontSize="7.6" fontWeight="650" fill={stroke}>
              {n.sub}
            </text>
          </g>
        );
      })}

      <text x="400" y="159" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        e4 (10:08) advances W(t) = 10:08 − 3m = 10:05; e5 (10:03) arrives AFTER W(10:05) → handled via Allowed Lateness or Side Output!
      </text>
    </svg>
  );
}

function RocksDbIncrementalCheckpointSvg() {
  return (
    <svg
      viewBox="0 0 800 144"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Flink embedded RocksDB incremental checkpointing reusing immutable SSTable references on S3"
    >
      {/* Left: Worker Local NVMe */}
      <rect x="8" y="8" width="356" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="186" y="25" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--ok)">
        TaskManager Local NVMe (RocksDB LSM-Tree)
      </text>
      <rect x="22" y="34" width="126" height="30" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="85" y="53" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)" className="mono">
        MemTable → Flush
      </text>
      <line x1="148" y1="49" x2="174" y2="49" stroke="var(--ok)" strokeWidth="1.7" />
      <polygon points="176,49 169,45 169,53" fill="var(--ok)" />

      {[
        { y: 34, id: 'sst-1.sst (Ckpt N)', bg: 'var(--bg-elevated)', border: 'var(--border-strong)', fg: 'var(--text-muted)' },
        { y: 66, id: 'sst-2.sst (Ckpt N)', bg: 'var(--bg-elevated)', border: 'var(--border-strong)', fg: 'var(--text-muted)' },
        { y: 98, id: 'sst-3.sst (NEW N+1!)', bg: 'var(--ok-soft)', border: 'var(--ok)', fg: 'var(--ok)' },
      ].map((s) => (
        <g key={s.id}>
          <rect x="178" y={s.y} width="170" height="25" rx="4" fill={s.bg} stroke={s.border} strokeWidth="1.3" />
          <text x="263" y={s.y + 16} textAnchor="middle" fontSize="7.7" fontWeight="700" fill={s.fg} className="mono">
            {s.id}
          </text>
        </g>
      ))}
      <text x="85" y="96" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Zero-copy POSIX hardlinks
      </text>
      <text x="85" y="108" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        freeze SSTables in µs!
      </text>

      {/* Arrows to S3 */}
      <line x1="364" y1="60" x2="424" y2="60" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="394" y="52" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)" className="mono">ref-count</text>
      <line x1="364" y1="108" x2="424" y2="108" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="426,108 419,104 419,112" fill="var(--ok)" />
      <text x="394" y="100" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--ok)" className="mono">UPLOAD</text>

      {/* Right: S3 Incremental Checkpoints */}
      <rect x="428" y="8" width="364" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="610" y="25" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--purple)">
        S3 Checkpoint Store (Ref-Counted SSTable Delta)
      </text>
      <rect x="442" y="36" width="160" height="86" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="522" y="53" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)" className="mono">
        Checkpoint N
      </text>
      <text x="522" y="70" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)" className="mono">
        → sst-1.sst (ref=2)
      </text>
      <text x="522" y="85" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)" className="mono">
        → sst-2.sst (ref=2)
      </text>
      <text x="522" y="108" textAnchor="middle" fontSize="7" fill="var(--text-muted)">
        Deleted only when ref=0
      </text>

      <rect x="616" y="36" width="162" height="86" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="697" y="53" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--ok)" className="mono">
        Checkpoint N+1
      </text>
      <text x="697" y="70" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)" className="mono">
        reuses sst-1, sst-2
      </text>
      <text x="697" y="86" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--ok)" className="mono">
        + ONLY sst-3.sst!
      </text>
      <text x="697" y="108" textAnchor="middle" fontSize="7.1" fill="var(--ok)">
        5 TB state → ~200 MB upload
      </text>
    </svg>
  );
}

function AlignedVsUnalignedSvg() {
  return (
    <svg
      viewBox="0 0 800 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Aligned Checkpoints stalling behind backpressured FIFO buffers versus Unaligned Checkpoints overtaking in-flight buffers"
    >
      {/* Top: Aligned Checkpoint under Backpressure */}
      <rect x="8" y="8" width="784" height="82" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="20" y="25" fontSize="10.2" fontWeight="750" fill="var(--danger)">
        Aligned Checkpoint Under Backpressure — Barrier B(42) Stalls Behind Full FIFO Buffers!
      </text>

      <text x="20" y="47" fontSize="7.7" fontWeight="700" fill="var(--text)" className="mono">Ch 0:</text>
      <rect x="60" y="36" width="38" height="16" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="79" y="47" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--purple)" className="mono">B(42)</text>
      <rect x="104" y="36" width="220" height="16" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="214" y="47" textAnchor="middle" fontSize="7.1" fill="var(--warn)" className="mono">Blocked! Buffering post-B(42) msgs</text>

      <text x="20" y="71" fontSize="7.7" fontWeight="700" fill="var(--text)" className="mono">Ch 1:</text>
      <rect x="60" y="60" width="200" height="16" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="160" y="71" textAnchor="middle" fontSize="7.1" fill="var(--danger)" className="mono">Full Backpressured Queue (100k msgs)</text>
      <rect x="266" y="60" width="44" height="16" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="288" y="71" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--purple)" className="mono">B(42)</text>

      <rect x="342" y="36" width="160" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="422" y="53" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        Join Operator Waits
      </text>
      <text x="422" y="66" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)">
        Must drain 100k msgs first!
      </text>
      <text x="646" y="58" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--danger)">
        Checkpoint stalls 15 min → TIMEOUT!
      </text>

      {/* Bottom: Unaligned Checkpoint */}
      <rect x="8" y="98" width="784" height="80" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="20" y="115" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        Unaligned Checkpoint — B(42) Overtakes In-Flight Buffers &amp; Snapshots Them to S3 Immediately!
      </text>

      <rect x="20" y="126" width="44" height="22" rx="4" fill="var(--purple)" />
      <text x="42" y="140" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#ffffff" className="mono">B(42)</text>
      <path d="M 42 126 Q 170 108 310 126" fill="none" stroke="var(--ok)" strokeWidth="2" strokeDasharray="3 2" />
      <text x="176" y="121" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--ok)">
        Overtakes buffer immediately!
      </text>
      <rect x="74" y="126" width="218" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="183" y="140" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--teal)" className="mono">
        In-flight msgs [m1, m2, m3...]
      </text>

      <rect x="314" y="122" width="196" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="412" y="140" textAnchor="middle" fontSize="8" fontWeight="750" fill="var(--ok)">
        Snapshot State + In-Flight Buffers
      </text>
      <text x="412" y="155" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)" className="mono">
        RocksDB SSTs + bypassed bytes → S3
      </text>

      <text x="646" y="146" textAnchor="middle" fontSize="8.1" fontWeight="750" fill="var(--ok)">
        Bounded &lt;1 s checkpoint latency!
      </text>
    </svg>
  );
}

function HnswGraphSvg() {
  return (
    <svg
      viewBox="0 0 800 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="HNSW 2D multi-layer proximity graph showing coarse long-range jumps in Layer 2, angular-diverse routing in Layer 1, and efSearch beam search in dense Layer 0"
    >
      {/* Left Legend / Layer Labels */}
      <rect x="10" y="8" width="196" height="54" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="20" y="27" fontSize="9.1" fontWeight="750" fill="var(--purple)" className="mono">
        Layer 2 (Sparse Express)
      </text>
      <text x="20" y="42" fontSize="7.5" fill="var(--text-secondary)">
        Long-range jumps from EP
      </text>
      <text x="20" y="54" fontSize="7.2" fill="var(--text-muted)" className="mono">
        q=(8,3): EP(1,1) → v7(6,2)
      </text>

      <rect x="10" y="72" width="196" height="56" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="20" y="91" fontSize="9.1" fontWeight="750" fill="var(--accent)" className="mono">
        Layer 1 (Regional 2D)
      </text>
      <text x="20" y="106" fontSize="7.5" fill="var(--text-secondary)">
        Angular-diverse neighbor links
      </text>
      <text x="20" y="118" fontSize="7.2" fill="var(--text-muted)" className="mono">
        v7(6,2) → v9(7,4) (d=1.41)
      </text>

      <rect x="10" y="138" width="196" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="20" y="157" fontSize="9.1" fontWeight="750" fill="var(--ok)" className="mono">
        Layer 0 (All N Vectors)
      </text>
      <text x="20" y="172" fontSize="7.5" fill="var(--text-secondary)">
        2D mesh + efSearch=4 beam
      </text>
      <text x="20" y="184" fontSize="7.2" fill="var(--ok)" fontWeight="700" className="mono">
        v9(7,4) → Q*(8,3) (d=0.0!)
      </text>

      {/* Right: 2D Spatial Graph Planes */}
      {/* Layer 2 2D plane */}
      <polygon points="240,10 778,10 742,60 218,60" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.3" />
      <line x1="286" y1="44" x2="540" y2="26" stroke="var(--purple)" strokeWidth="2.3" />
      <line x1="540" y1="26" x2="700" y2="42" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 2" />
      <circle cx="286" cy="44" r="9" fill="var(--purple)" />
      <text x="286" y="47" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#ffffff" className="mono">EP</text>
      <circle cx="540" cy="26" r="9" fill="var(--purple)" />
      <text x="540" y="29" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#ffffff" className="mono">v7</text>
      <circle cx="700" cy="42" r="6" fill="var(--bg-elevated)" stroke="var(--purple)" />

      {/* Drop L2 -> L1 */}
      <line x1="540" y1="35" x2="540" y2="85" stroke="var(--purple)" strokeWidth="1.7" strokeDasharray="3 2" />

      {/* Layer 1 2D plane */}
      <polygon points="240,72 778,72 742,128 218,128" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.3" />
      <line x1="286" y1="110" x2="412" y2="90" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="412" y1="90" x2="540" y2="92" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="540" y1="92" x2="626" y2="112" stroke="var(--accent)" strokeWidth="2.3" />
      <line x1="540" y1="92" x2="692" y2="84" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="626" y1="112" x2="692" y2="84" stroke="var(--border-strong)" strokeWidth="1.2" />
      {[
        { x: 286, y: 110, lbl: '' },
        { x: 412, y: 90, lbl: '' },
        { x: 540, y: 92, lbl: 'v7', active: true },
        { x: 626, y: 112, lbl: 'v9', active: true },
        { x: 692, y: 84, lbl: '' },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={p.active ? 8 : 5.5} fill={p.active ? 'var(--accent)' : 'var(--bg-elevated)'} stroke="var(--accent)" strokeWidth="1.4" />
          {p.lbl && (
            <text x={p.x} y={p.y + 3} textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#ffffff" className="mono">{p.lbl}</text>
          )}
        </g>
      ))}

      {/* Drop L1 -> L0 */}
      <line x1="626" y1="120" x2="626" y2="164" stroke="var(--accent)" strokeWidth="1.7" strokeDasharray="3 2" />

      {/* Layer 0 Dense 2D Mesh */}
      <polygon points="240,138 778,138 742,198 218,198" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      {/* 2D mesh background edges */}
      {[
        [286, 176, 360, 156],
        [360, 156, 445, 180],
        [445, 180, 520, 154],
        [520, 154, 626, 170],
        [445, 180, 570, 184],
        [570, 184, 626, 170],
        [626, 170, 680, 152],
        [680, 152, 718, 174],
      ].map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--border-strong)" strokeWidth="1.2" />
      ))}
      {/* Active beam search path to Q* */}
      <line x1="626" y1="170" x2="668" y2="184" stroke="var(--ok)" strokeWidth="2" />
      <line x1="668" y1="184" x2="718" y2="174" stroke="var(--ok)" strokeWidth="2.4" />
      {[
        [286, 176],
        [360, 156],
        [445, 180],
        [520, 154],
        [570, 184],
        [680, 152],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      ))}
      <circle cx="626" cy="170" r="7.5" fill="var(--accent)" />
      <text x="626" y="173" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff" className="mono">v9</text>
      <circle cx="668" cy="184" r="6" fill="var(--teal)" />
      <circle cx="718" cy="174" r="10.5" fill="var(--ok)" />
      <text x="718" y="177" textAnchor="middle" fontSize="7.8" fontWeight="750" fill="#ffffff" className="mono">Q*</text>
    </svg>
  );
}

function PqLookupSvg() {
  return (
    <svg
      viewBox="0 0 800 132"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Worked 4-D Product Quantization Asymmetric Distance Computation lookup table example"
    >
      <rect x="8" y="8" width="784" height="116" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="20" y="26" fontSize="9.8" fontWeight="750" fill="var(--teal)">
        Worked 4-D Product Quantization (m = 2 Subspaces) — Asymmetric Distance Computation (ADC)
      </text>

      {/* Query split */}
      <rect x="20" y="36" width="184" height="76" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="112" y="53" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)" className="mono">
        Query q = [1.0, 2.0 | 0.5, 1.5]
      </text>
      <text x="112" y="70" textAnchor="middle" fontSize="7.6" fill="var(--accent)" className="mono">
        q₀ = [1.0, 2.0] (Subspace 0)
      </text>
      <text x="112" y="85" textAnchor="middle" fontSize="7.6" fill="var(--purple)" className="mono">
        q₁ = [0.5, 1.5] (Subspace 1)
      </text>
      <text x="112" y="102" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)">
        Compute 2×4 LUT once/query!
      </text>

      {/* Arrow */}
      <line x1="204" y1="74" x2="232" y2="74" stroke="var(--teal)" strokeWidth="1.8" />
      <polygon points="234,74 227,70 227,78" fill="var(--teal)" />

      {/* 2x4 Lookup Table */}
      <rect x="236" y="36" width="268" height="76" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="370" y="52" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--teal)" className="mono">
        L1-Cache Distance LUT (m=2 × k=4)
      </text>
      <text x="248" y="72" fontSize="7.7" fill="var(--text)" className="mono">
        LUT[0]: c0=0.4  c1=3.1  <tspan fontWeight="700" fill="var(--accent)">c2=0.2</tspan>  c3=5.0
      </text>
      <text x="248" y="90" fontSize="7.7" fill="var(--text)" className="mono">
        LUT[1]: c0=2.8  <tspan fontWeight="700" fill="var(--purple)">c1=0.3</tspan>  c2=4.2  c3=1.9
      </text>
      <text x="370" y="105" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">
        Squared L2 distance from qᵢ to each sub-centroid
      </text>

      {/* Arrow */}
      <line x1="504" y1="74" x2="532" y2="74" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="534,74 527,70 527,78" fill="var(--ok)" />

      {/* Compressed Vector Eval */}
      <rect x="536" y="36" width="244" height="76" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="658" y="53" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--ok)" className="mono">
        DB Vector x_code = [2, 1] (2 bytes!)
      </text>
      <text x="658" y="73" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--text)" className="mono">
        dist² ≈ LUT[0][2] + LUT[1][1]
      </text>
      <text x="658" y="90" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--ok)" className="mono">
        = 0.2 + 0.3 = 0.5 (0 float muls!)
      </text>
      <text x="658" y="105" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">
        At 1536-d (m=64): 64 adds instead of 1536 FMAs!
      </text>
    </svg>
  );
}

function DiskAnnPageSvg() {
  return (
    <svg
      viewBox="0 0 800 132"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="DiskANN co-located NVMe page layout pairing full vector payload with Vamana neighbor IDs for single-I/O async io_uring hops"
    >
      <rect x="8" y="8" width="784" height="116" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="20" y="26" fontSize="9.8" fontWeight="750" fill="var(--purple)">
        DiskANN (Vamana) Co-Located NVMe Node Layout + RAM PQ Guidance
      </text>

      {/* RAM PQ box */}
      <rect x="20" y="36" width="184" height="76" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="112" y="54" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--teal)">
        DRAM (~16–128 GB)
      </text>
      <text x="112" y="71" textAnchor="middle" fontSize="7.6" fill="var(--text)" className="mono">
        PQ Codes for ALL N nodes
      </text>
      <text x="112" y="86" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Ranks candidate neighbors
      </text>
      <text x="112" y="101" textAnchor="middle" fontSize="7.1" fill="var(--teal)" fontWeight="700">
        Beam W=4..8 async io_uring!
      </text>

      <line x1="204" y1="74" x2="246" y2="74" stroke="var(--purple)" strokeWidth="1.9" />
      <polygon points="248,74 241,70 241,78" fill="var(--purple)" />
      <text x="225" y="65" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--purple)" className="mono">O_DIRECT</text>

      {/* NVMe Co-Located Node Page */}
      <rect x="250" y="36" width="530" height="76" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="515" y="52" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--purple)" className="mono">
        1 Co-Located NVMe Read per Hop (1,536-D float32 = 8 KB [2×4KB]; halfvec = 4 KB [1×4KB]!)
      </text>

      <rect x="264" y="60" width="286" height="40" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="407" y="77" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)" className="mono">
        Full High-Precision Vector
      </text>
      <text x="407" y="92" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)" className="mono">
        float32: 6,144 B | halfvec (fp16): 3,072 B
      </text>

      <rect x="558" y="60" width="208" height="40" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="662" y="77" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)" className="mono">
        Vamana Neighbor IDs
      </text>
      <text x="662" y="92" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)" className="mono">
        R=64 edges (~256 B) inline!
      </text>
    </svg>
  );
}

function LuceneBm25Svg() {
  return (
    <svg
      viewBox="0 0 800 166"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Full-Text Search Engine internals: FST term dictionary in RAM mapping to inverted index posting lists compressed as Roaring Bitmaps and scored by BM25"
    >
      <rect x="8" y="8" width="784" height="150" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="400" y="27" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--accent)">
        Full-Text Search Internals (Apache Lucene / Elasticsearch / Tantivy)
      </text>

      {/* 1. FST Term Dictionary */}
      <rect x="20" y="38" width="212" height="106" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="126" y="55" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--purple)">
        1. FST Term Dictionary (RAM)
      </text>
      <text x="126" y="70" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Finite State Transducer shares
      </text>
      <text x="126" y="82" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        prefixes/suffixes in ~10× less RAM!
      </text>
      <rect x="32" y="92" width="188" height="42" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="126" y="108" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--purple)" className="mono">
        &quot;INV-90482&quot; → offset 0x4A20
      </text>
      <text x="126" y="123" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)" className="mono">
        &quot;timeout&quot;   → offset 0x8F10
      </text>

      <line x1="232" y1="91" x2="262" y2="91" stroke="var(--teal)" strokeWidth="1.8" />
      <polygon points="264,91 257,87 257,95" fill="var(--teal)" />

      {/* 2. Inverted Index & Roaring Bitmaps */}
      <rect x="266" y="38" width="256" height="106" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="394" y="55" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--teal)">
        2. Inverted Index + Roaring Bitmaps
      </text>
      <text x="278" y="74" fontSize="7.6" fontWeight="700" fill="var(--text)" className="mono">
        &quot;INV-90482&quot; → [doc 904] (idf=12.4)
      </text>
      <text x="278" y="91" fontSize="7.6" fontWeight="700" fill="var(--text)" className="mono">
        &quot;timeout&quot;   → [104, 219, 904…]
      </text>
      <rect x="278" y="101" width="232" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="394" y="115" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--teal)">
        Roaring Bitmaps (16-bit Containers)
      </text>
      <text x="394" y="128" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">
        SIMD AND/OR intersections in nanoseconds
      </text>

      <line x1="522" y1="91" x2="552" y2="91" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="554,91 547,87 547,95" fill="var(--ok)" />

      {/* 3. BM25 Scoring */}
      <rect x="556" y="38" width="224" height="106" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="668" y="55" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--ok)">
        3. BM25 Lexical Scoring
      </text>
      <text x="668" y="74" textAnchor="middle" fontSize="7.5" fill="var(--text)" className="mono">
        IDF(t) · [tf·(k₁+1)] / [tf + k₁·norm]
      </text>
      <text x="668" y="93" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • Rare terms (INV-90482) get huge IDF!
      </text>
      <text x="668" y="108" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • k₁≈1.2 saturates repeated keyword spam
      </text>
      <text x="668" y="123" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • b≈0.75 normalizes document length
      </text>
    </svg>
  );
}

/* =========================
   Topic 11.2 Export
   ========================= */

export const bigDataStreamingAndVectorsTopic: Topic = {
  id: 'big-data-streaming-and-vector-storage',
  number: '11.2',
  title: 'Big Data Compute, Stateful Streaming & AI Vector Storage',
  summary:
    'Distributed batch & interactive engines (MapReduce → Spark Catalyst/Tungsten/AQE/Remote Shuffle → Trino pipelined MPP), Stateful Stream Processing (Apache Flink event-time watermarks, embedded RocksDB, Chandy–Lamport Asynchronous Barrier Snapshotting, 2PC exactly-once, Differential Dataflow IVM), and AI-Era Vector Databases (Curse of Dimensionality, HNSW, IVF-PQ, DiskANN Vamana, and Filtered BM25+Vector Hybrid Search with RRF).',
  status: 'ready',
  sections: [
    /* -------------------------
       Section 11.2.1 — Mechanism
       ------------------------- */
    {
      id: 'distributed-big-data-compute-engines',
      number: '11.2.1',
      title: 'Distributed Big Data Compute: MapReduce, Spark & Trino',
      depth: 'mechanism',
      summary:
        'Why MapReduce HDFS disk barriers broke iterative jobs, how Apache Spark Catalyst/Tungsten/AQE and Remote Shuffle Services scale petabyte ETL, and how Presto/Trino achieves sub-second pipelined MPP SQL.',
      prerequisites: [
        'Chapter 8: Volcano vs. Vectorized vs. JIT Codegen execution, Hash Join & Sort-Merge Join',
        'Chapter 9: Logical/physical query optimization and Adaptive Query Execution (AQE)',
        'Section 11.1.2: Open Lakehouse Parquet/Iceberg storage on S3',
      ],
      terms: [
        'MapReduce',
        'Apache Spark',
        'RDD lineage',
        'narrow vs. wide transformation',
        'Catalyst optimizer',
        'Tungsten engine',
        'Whole-Stage Code Generation',
        'distributed shuffle',
        'shuffle skew',
        'Adaptive Query Execution (AQE)',
        'Remote Shuffle Service',
        'Presto / Trino',
        'pipelined MPP execution',
        'Fault-Tolerant Execution (FTE)',
      ],
      slides: [
        {
          id: 'mapreduce-to-spark-dag',
          title: 'From MapReduce Disk Barriers to Spark In-Memory DAGs',
          subtitle:
            'MapReduce democratized petabyte cluster computing — but writing every intermediate step to replicated HDFS (Hadoop Distributed File System) disks crushed SQL and ML.',
          tag: 'Compute Evolution',
          fragments: 2,
          takeaway:
            'Spark replaced MapReduce disk checkpoints with deterministic RDD/DataFrame Lineage DAGs (Directed Acyclic Graphs): pipelining narrow transforms in RAM and spilling only at wide shuffles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MapReduceVsSparkSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">Narrow Transformations (Zero Network)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <code>map</code>, <code>filter</code>, <code>project</code>: each output partition depends on{' '}
                      <strong>exactly 1 parent partition</strong>. Spark fuses all narrow ops into one single-pass
                      in-memory pipeline (a <strong>Stage</strong> inside its execution <strong>DAG — Directed Acyclic Graph</strong>) with zero disk or network I/O!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">Wide Transformations (Shuffle Boundary)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <code>groupBy</code>, <code>join</code>, <code>orderBy</code>: each child partition reads keys
                      from <strong>all parent partitions</strong>. Spark cuts the DAG here, writes local shuffle files
                      (unlike <strong>HDFS — Hadoop Distributed File System</strong> 3× replication!), and launches the downstream stage.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Lineage Fault Tolerance (Zaharia et al., NSDI 2012):</strong> Instead of paying 3× disk replication after every step, Spark records the DAG recipe (<strong>RDD — Resilient Distributed Dataset Lineage</strong>). If executor #42 crashes, only its lost partitions are recomputed from upstream shuffle files or S3!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>MapReduce</strong> (Dean &amp; Ghemawat, OSDI 2004) solved an urgent problem: how to run
                petabyte-scale batch jobs across thousands of cheap commodity servers that fail constantly, without
                application engineers writing distributed failure recovery. Its rigid 2-stage{' '}
                <code>Map → Shuffle → Reduce</code> model achieved fault tolerance by writing every MapReduce job&apos;s
                output to HDFS with 3× replication.
              </p>
              <p>
                However, a 5-table SQL join or 20-iteration logistic regression required chaining 5–20 separate MapReduce
                jobs—spending 90%+ of execution time serializing/deserializing intermediate state to spinning disks and
                network replicas! <strong>Apache Spark</strong> (Zaharia et al., NSDI 2012) introduced{' '}
                <strong>Resilient Distributed Datasets (RDDs)</strong> and general multi-stage DAG scheduling, delivering
                10–100× speedups over Hadoop MapReduce.
              </p>
              <Callout kind="invariant" title="Narrow vs. Wide Dependency Boundary">
                Every distributed dataflow engine (Spark, Flink, BigQuery, Trino) obeys the same physical law: pipelining
                local operators inside a partition costs nanoseconds, while re-partitioning keys across machines (a{' '}
                <strong>Wide Shuffle</strong>) costs network bandwidth, serialization CPU, and tail-latency risk.
              </Callout>
            </>
          ),
          terms: ['MapReduce', 'Apache Spark', 'RDD lineage', 'narrow vs. wide transformation'],
          references: [
            {
              label: 'MapReduce: Simplified Data Processing on Large Clusters',
              authors: 'Jeffrey Dean, Sanjay Ghemawat',
              venue: 'USENIX OSDI',
              year: 2004,
              note: 'Landmark paper introducing fault-tolerant parallel Map/Shuffle/Reduce batch computation.',
            },
            {
              label: 'Resilient Distributed Datasets: A Fault-Tolerant Abstraction for In-Memory Cluster Computing',
              authors: 'Matei Zaharia, Mosharaf Chowdhury, Tathagata Das, et al.',
              venue: 'USENIX NSDI',
              year: 2012,
              note: 'Introduced Apache Spark in-memory DAG execution and lineage-based fault recovery.',
            },
          ],
        },
        {
          id: 'spark-catalyst-tungsten',
          title: 'Spark SQL Internals: Catalyst Optimizer & Tungsten Engine',
          subtitle:
            'Early Spark RDDs ran on boxed JVM objects — burning 5× memory and causing 30-second Java GC stop-the-world pauses.',
          tag: 'Catalyst & Tungsten',
          fragments: 2,
          takeaway:
            'Catalyst optimizes declarative DataFrames into pruned physical plans, while Tungsten eliminates JVM GC via off-heap UnsafeRow binary buffers and Whole-Stage Code Generation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CatalystTungstenSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.58rem 0.82rem' }}>
                  <div className="panel-box-title">Tungsten Cache-Aware Sorting &amp; Native Vectorized Engines (Photon / Gluten / Comet)</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Instead of chasing pointers across <strong>JVM (Java Virtual Machine)</strong> heap objects (which trigger{' '}
                    <strong>GC — Garbage Collection</strong> pauses), Tungsten sorts compact 16-byte{' '}
                    <code>(8-byte key prefix, 8-byte record address)</code> pairs sequentially inside L2 cache. Modern
                    accelerators (<strong>Databricks Photon</strong>, <strong>Apache DataFusion Comet</strong>,{' '}
                    <strong>Apache Gluten + Meta Velox</strong>) replace JVM execution with C++/Rust{' '}
                    <strong>SIMD (Single Instruction, Multiple Data)</strong> pipelines exchanging zero-copy{' '}
                    <strong>Apache Arrow</strong> (standardized columnar memory buffers) for 3–8× speedups!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Python UDF (User-Defined Function) Performance Cliff:</strong> Calling a row-by-row Python UDF forces Spark to serialize off-heap <code>UnsafeRow</code> over a local socket to a Python process — destroying Tungsten by 20–100×! Always prefer native Spark SQL or Arrow-backed <strong>Pandas/Vectorized UDFs</strong>.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Spark SQL</strong> (Armbrust et al., SIGMOD 2015) transformed Spark from a low-level functional
                RDD engine into a full-fledged relational query engine. Because RDD lambdas (e.g.,{' '}
                <code>rdd.filter(x =&gt; x.amount &gt; 900)</code>) were opaque JVM closures, Spark could not inspect
                what columns were used or push predicates down into Parquet/Iceberg readers. DataFrames and SQL exposed
                structured expressions to <strong>Catalyst</strong>, unlocking all the relational optimizations from Ch. 9.
              </p>
              <Callout kind="production" title="Native C++/Rust Engines Inside Spark">
                Even with Tungsten&apos;s <strong>Janino</strong> (embedded runtime Java bytecode compiler) Whole-Stage
                Codegen, the JVM struggles to emit reliable AVX-512 SIMD instructions. That is why the modern Spark
                frontier delegates physical plan stages to native C++/Rust vectorized libraries (<strong>Velox</strong>{' '}
                via Apache Gluten, <strong>DataFusion</strong> via Comet, or Databricks <strong>Photon</strong>)
                exchanging zero-copy <strong>Apache Arrow</strong> columnar batches.
              </Callout>
            </>
          ),
          terms: ['Catalyst optimizer', 'Tungsten engine', 'Whole-Stage Code Generation'],
          references: [
            {
              label: 'Spark SQL: Relational Data Processing in Spark',
              authors: 'Michael Armbrust, Reynold S. Xin, Cheng Lian, et al.',
              venue: 'ACM SIGMOD',
              year: 2015,
              note: 'Introduced Catalyst extensible query optimizer, DataFrames, and Tungsten binary memory execution.',
            },
          ],
        },
        {
          id: 'shuffle-skew-aqe-remote-shuffle',
          title: 'Distributed Shuffle, Data Skew, AQE & Remote Shuffle Services',
          subtitle:
            'The #1 killer of large Spark jobs is the All-to-All Shuffle: straggler skew OOMs and lost Spot executors forcing full stage recomputation.',
          tag: 'Shuffle & AQE',
          fragments: 2,
          takeaway:
            'Spark AQE dynamically coalesces small partitions, switches to Broadcast Joins, and splits skewed partitions at runtime — while Remote Shuffle Services decouple shuffle state from Spot executors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ShuffleSkewAqeSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title">1. AQE (Adaptive Query Execution) Coalesce</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Default <code>spark.sql.shuffle.partitions=200</code> creates 200 tiny tasks for small shuffles.
                      <strong>AQE (Adaptive Query Execution)</strong> merges adjacent small shuffle outputs and splits{' '}
                      <strong>OOM (Out of Memory)</strong> skew partitions dynamically at the stage boundary!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title">2. AQE Runtime Broadcast Join</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      If post-filter stats reveal one side of a Sort-Merge Join shrank to &lt;10 MB (missed by static
                      optimizer!), AQE switches to a <strong>Broadcast Hash Join</strong> — eliminating the big shuffle!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title">3. Remote Shuffle (Celeborn/Uniffle)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Mappers <em>push</em> sorted shuffle blocks to dedicated stateless shuffle servers (or S3 Express)
                      instead of local executor disks — enabling elastic Kubernetes/Spot autoscaling with zero recompute!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Why Classic Pull-Based Shuffle Breaks on Kubernetes:</strong> With <MathFormula tex="M = 2{,}000" /> mappers and <MathFormula tex="R = 2{,}000" /> reducers, pull-based shuffle creates <MathFormula tex="M \times R = 4{,}000{,}000" /> tiny random disk reads across executors — and losing 1 Spot pod wipes out its local shuffle files!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In a distributed hash join or aggregation, every mapper partitions its output by{' '}
                <code>hash(join_key) % R</code>. If one hot key (such as <code>user_id = NULL</code>,{' '}
                <code>bot_id = 0</code>, or a mega-merchant like Amazon) accounts for 30% of rows, a single reducer
                receives 30% of the entire table while 199 other reducers sit idle—causing <strong>straggler skew</strong>{' '}
                and executor <code>OutOfMemoryError</code> crashes.
              </p>
              <p>
                <strong>How AQE Skew Join Optimization Works:</strong> Because Spark executes stage-by-stage, at the
                shuffle barrier between Stage 1 and Stage 2 the driver sees exact byte sizes for all <MathFormula tex="R" />{' '}
                partitions. If partition #147 exceeds both a threshold (e.g., 256 MB) and 5× the median size, AQE splits
                partition #147 into <MathFormula tex="k" /> smaller sub-partitions and duplicates the matching partition
                from the <em>other</em> side of the join across those <MathFormula tex="k" /> parallel tasks (automating
                manual <strong>key-salting</strong>—appending a random suffix <code>0..k-1</code> to hot keys to spread
                reducer load!).
              </p>
              <Callout kind="production" title="Push-Based Remote Shuffle (Apache Celeborn & Uniffle)">
                By aggregating mapper blocks into contiguous, partition-merged streams on dedicated shuffle nodes, Remote
                Shuffle turns <MathFormula tex="M \times R" /> tiny random seeks into sequential streaming reads and
                allows compute executors to scale down or be preempted on cheap Spot VMs without triggering cascading
                stage-recompute storms.
              </Callout>
            </>
          ),
          terms: ['distributed shuffle', 'shuffle skew', 'Adaptive Query Execution (AQE)', 'Remote Shuffle Service'],
        },
        {
          id: 'presto-trino-pipelined-mpp',
          title: 'Presto & Trino: Pure In-Memory Pipelined MPP over Federated Storage',
          subtitle:
            'Sethi et al. (ICDE 2019) built Presto (now Trino) at Meta to run sub-second interactive SQL directly over Petabytes of S3, Iceberg, Kafka & Postgres.',
          tag: 'Interactive MPP',
          fragments: 2,
          takeaway:
            'Trino eliminates Spark stage disk barriers by streaming columnar pages directly between concurrent in-memory stages — adding optional Fault-Tolerant Execution (FTE) for massive ETL.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SparkVsTrinoPipelineSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.45rem 0.72rem', overflowX: 'auto' }}>
                  <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                    <thead>
                      <tr>
                        <th>Engine</th>
                        <th>Execution Model</th>
                        <th>Fault Tolerance Granularity</th>
                        <th>Sweet Spot</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Apache Spark</td>
                        <td>Stage-barrier batch DAG (shuffle materialized)</td>
                        <td>Task-level retry via Lineage / Remote Shuffle</td>
                        <td>Huge ETL, ML feature pipelines, Python/Scala + SQL</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>Trino / Presto</td>
                        <td>All-stages-live in-memory pipelined MPP</td>
                        <td>Query-level retry (or Task-level in FTE S3-spool mode)</td>
                        <td>Sub-second interactive BI &amp; federated Lakehouse SQL</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>Apache Flink</td>
                        <td>Continuous long-running stateful event operators</td>
                        <td>Chandy–Lamport async checkpoints (Section 11.2.2)</td>
                        <td>Millisecond real-time streaming, fraud, live aggregations</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Unified Lakehouse Payoff:</strong> Trino&apos;s pipelined <strong>MPP (Massively Parallel Processing)</strong> joins Iceberg + Postgres + Kafka in 1 query; for multi-hour ETL, <strong>FTE (Fault-Tolerant Execution)</strong> spools exchange buffers to S3 so task failures retry cleanly!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Presto</strong> (Sethi et al., ICDE 2019; later forked by its original creators into{' '}
                <strong>Trino</strong>, while Meta continued PrestoDB with C++ <strong>Prestissimo/Velox</strong>) was
                specifically engineered to escape Hive/MapReduce&apos;s multi-minute startup and disk-barrier latency for
                interactive human queries.
              </p>
              <p>
                Notice the classic latency-vs-resilience trade-off: pure in-memory pipelining eliminates disk I/O so
                interactive queries finish in 300 ms–5 s (where retrying a whole query on a rare node failure is cheap).
                For a 2-hour 500 TB ETL query, losing 1 of 500 workers at minute 119 would be unacceptable—which is why
                Trino introduced <strong>Fault-Tolerant Execution (FTE)</strong> to spool intermediate exchange buffers to
                S3/GCS, letting Trino behave like Spark when running multi-hour batch jobs!
              </p>
            </>
          ),
          terms: ['Presto / Trino', 'pipelined MPP execution', 'Fault-Tolerant Execution (FTE)'],
          references: [
            {
              label: 'Presto: SQL on Everything',
              authors: 'Raghav Sethi, Martin Traverso, Dain Sundstrom, David Phillips, et al.',
              venue: 'IEEE ICDE',
              year: 2019,
              note: 'Architecture of Presto/Trino pure in-memory pipelined MPP execution and federated connector model.',
            },
          ],
        },
        {
          id: 'bigdata-compute-check',
          title: 'Retrieval Check: Shuffle Skew & AQE Failure Diagnosis',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A Spark SQL job joins a 500 GB clicks table with a 500 GB users table on user_id across 200 reducer partitions. 199 tasks finish in 18 seconds, while Task #147 runs for 14 minutes and dies with ExecutorLostFailure (Container killed by YARN—Hadoop's cluster resource manager—or Kubernetes for exceeding memory limits)."
              prompt="Why does scaling the cluster from 200 to 1,000 CPU cores NOT fix Task #147, and what is the principled runtime fix?"
              options={[
                {
                  id: 'a',
                  label: 'Catalyst forgot to push down Parquet projections; doubling cluster RAM fixes it permanently',
                  detail: 'Ignores why 199 of 200 tasks already finished in 18 seconds',
                },
                {
                  id: 'b',
                  label: 'Data Skew on a hot join key (e.g., NULL or anonymous guest ID) hashes ~35% of rows to ONE reducer partition; enable Spark AQE Skew Join Optimization (or salt/filter NULL keys) to split Task #147 across multiple parallel tasks',
                  detail: 'One partition executes single-threaded on one executor regardless of total idle cluster cores',
                },
                {
                  id: 'c',
                  label: 'Spark is writing 3× HDFS replicas like MapReduce; switching to Trino pure pipelined mode eliminates skew',
                  detail: 'Trino hash-partitioned joins suffer the exact same hot-key skew OOM on a single worker!',
                },
                {
                  id: 'd',
                  label: 'The Iceberg Catalog CAS lock stalled Task #147; retrying with Copy-on-Write fixes it',
                  detail: 'Catalog CAS only happens once at commit time, not inside a join task',
                },
              ]}
              correctId="b"
              explanation="Hash partitioning routes every row with the exact same join key (such as user_id = NULL or an unauthenticated guest_id = 0) to the exact same single reducer task. Adding 800 extra cores leaves 800 extra cores sitting completely idle while Task #147 chokes on 185 GB and OOMs! Filtering non-matching NULL keys before the join and enabling AQE Skew Join Optimization (which splits oversized partitions into sub-partitions and replicates the matching partner partition) restores balanced parallelism."
            />
          ),
          notes: (
            <>
              <p>
                Always inspect the <strong>Spark UI Stage Summary</strong> (Min / Median / 75th / Max task duration and
                shuffle read size) when diagnosing straggler failures. In this scenario, Option (b) is the exact root
                cause: hash partitioning routes every row with the same hot key (such as <code>user_id = NULL</code> or
                an unauthenticated guest ID) via <code>hash(user_id) % 200</code> to Partition #147 alone. Because one
                partition executes single-threaded on one executor, adding 800 extra cores leaves 800 cores idle while
                Task #147 chokes on 185 GB and OOMs!
              </p>
              <p>
                Notice why the distractors fail: Option (a) ignores that 199 tasks finished in 18 s; Option (c) misses
                that Trino hash-partitioned joins hit the exact same single-worker skew trap; and Option (d) confuses
                table-level Iceberg CAS commit metadata with shuffle join execution. Filtering non-matching{' '}
                <code>NULL</code> keys and enabling <strong>AQE Skew Join</strong> (splitting Partition #147 into
                parallel sub-tasks) restores balanced parallelism.
              </p>
            </>
          ),
        },
      ],
    },

    /* -------------------------
       Section 11.2.2 — Internals
       ------------------------- */
    {
      id: 'stateful-stream-processing-and-ivm',
      number: '11.2.2',
      title: 'Stateful Stream Processing & Incremental View Maintenance',
      depth: 'internals',
      summary:
        'How Apache Flink processes unbounded out-of-order streams with Event-Time Watermarks, local RocksDB state, Chandy–Lamport Asynchronous Barrier Snapshotting (ABS), and 2PC End-to-End Exactly-Once — plus Differential Dataflow IVM in Materialize & RisingWave.',
      prerequisites: [
        'Chapter 5: LSM-Trees & immutable RocksDB SSTables',
        'Chapter 7: Write-Ahead Logging (WAL)',
        'Chapter 10: Two-Phase Commit (2PC) coordination',
      ],
      terms: [
        'Kafka offset log',
        'Tumbling / Sliding / Session window',
        'Event Time',
        'Processing Time',
        'Watermark',
        'Allowed Lateness',
        'Apache Flink',
        'RocksDB embedded state',
        'incremental checkpoint',
        'Chandy–Lamport Asynchronous Barrier Snapshotting (ABS)',
        'Barrier Alignment',
        'Unaligned Checkpoints',
        'End-to-End Exactly-Once',
        'Incremental View Maintenance (IVM)',
        'Differential Dataflow',
      ],
      slides: [
        {
          id: 'stream-windows-and-kafka',
          title: 'Stream Foundations: Kafka Offset Logs & Window Semantics',
          subtitle:
            'Before watermarks or checkpoints make sense, an engine needs deterministic replay (Kafka) and bounded aggregations (Windows) over infinite streams.',
          tag: 'Foundations',
          fragments: 2,
          takeaway:
            'Kafka stores keyed events in partitioned, replayable append-only offset logs, while Tumbling, Hopping/Sliding, and Session windows slice infinite streams into finite aggregations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <KafkaAndWindowsSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title">Kafka Partitioned Offset Log</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      A <strong>Kafka topic</strong> is split into ordered, append-only <strong>partitions</strong>{' '}
                      (<code>P0, P1…</code>) preserving <strong>FIFO (First-In, First-Out)</strong> order per key. Every
                      record gets a monotonic integer <strong>offset</strong> — allowing Flink to rewind and replay exact
                      ranges after failures!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title">Tumbling vs. Hopping/Sliding</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>Tumbling</strong> windows partition time into disjoint buckets (<code>[10:00, 10:05)</code>);{' '}
                      <strong>Hopping/Sliding</strong> windows overlap (e.g., 5-min total updated every 1 min) to smooth
                      rolling dashboards.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title">Session Windows</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      No fixed clock boundaries — a <strong>Session</strong> groups bursts of user clicks per key and
                      closes only after an inactivity gap (e.g., 30 min with zero events).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Next Question:</strong> If mobile events arrive out of order on Kafka partitions, how does Flink know when a <code>[10:00, 10:05)</code> Tumbling window is complete enough to emit? Answer: <strong>Event-Time Watermarks</strong>!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram from left to right. On the left, a durable <strong>partitioned log</strong>{' '}
                (Apache Kafka, Redpanda, AWS Kinesis) splits an unbounded stream into ordered partitions{' '}
                (<code>Partition 0</code> with offsets <code>10..13</code>, <code>Partition 1</code> with offsets{' '}
                <code>40..43</code>). Producers hash each key (e.g., <code>user_id</code>) to a single partition so
                per-key FIFO ordering holds while scaling horizontally across brokers, and consumers persist only an
                integer offset—making deterministic failure replay as simple as rewinding to offset <code>10</code>.
              </p>
              <p>
                On the right, three window semantics slice that infinite log into finite aggregations: (1){' '}
                <strong>Tumbling</strong> windows partition time into disjoint 5-minute buckets{' '}
                (<code>[10:00, 10:05)</code>, <code>[10:05, 10:10)</code>) where each event hits one window; (2){' '}
                <strong>Hopping/Sliding</strong> windows overlap (<code>size=5m, slide=2m</code>) for smooth rolling
                metrics; and (3) <strong>Session</strong> windows group user activity bursts dynamically until an
                inactivity gap (e.g., <code>gap &gt; 30m</code>) closes the session.
              </p>
            </>
          ),
          terms: ['Kafka offset log', 'Tumbling / Sliding / Session window'],
        },
        {
          id: 'event-time-and-watermarks',
          title: 'Event Time, Processing Time & Watermarks',
          subtitle:
            'In real-world streaming (mobile phones, IoT, global payments), events arrive out of order and arbitrarily late — breaking naive wall-clock windows.',
          tag: 'Time Semantics',
          fragments: 2,
          takeaway:
            'Watermarks W(t) declare a monotonic event-time frontier ("no more events < t expected"), letting Flink trade window latency against late-event completeness deterministically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <WatermarkTimelineSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title">Processing Time vs. Event Time</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>Processing Time</strong> (operator wall clock) is fast but <em>non-deterministic</em>:
                      replaying yesterday&apos;s Kafka log produces completely different hourly windows!{' '}
                      <strong>Event Time</strong> (embedded event timestamp) gives identical results on live or replayed streams.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title">Watermarks W(t)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      A monotonic timestamp flowing inline asserting:{' '}
                      <em>&quot;all events with ts &le; t have arrived.&quot;</em> Example above with{' '}
                      <MathFormula tex="\Delta = 3\text{m}" />:{' '}
                      <MathFormula tex="W(t) = \max(\text{seen\_ts}) - 3\text{m}" />.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title">Allowed Lateness &amp; Side Outputs</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Heuristics aren&apos;t magic — a phone emerging from a 20-minute subway tunnel arrives{' '}
                      <em>after</em> <MathFormula tex="W(t)" /> closes the window. Flink keeps window state alive for{' '}
                      <strong>Allowed Lateness</strong> (emitting updated retractions) or diverts stragglers to a{' '}
                      <strong>Side Output</strong>!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Idle Partition Watermark Stall Pitfall:</strong> An operator with 16 Kafka partitions advances its output watermark to <MathFormula tex="\min(W_1, \dots, W_{16})" />. If 1 low-traffic partition goes idle for an hour, ALL windows stall unless you configure <code>withIdleness()</code>!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why is streaming fundamentally harder than batch? In batch processing, the dataset is{' '}
                <em>bounded</em>—you know with 100% certainty when you have seen the last record for{' '}
                <code>10:00–10:05</code>. In an unbounded stream, you can <em>never</em> be 100% certain that a delayed
                mobile packet from <code>10:03</code> won&apos;t show up three hours later.
              </p>
              <p>
                <strong>Watermarks</strong> (formalized in Google Dataflow / MillWheel and Apache Flink, Carbone et al.
                2015) expose the exact trade-off between <strong>latency</strong> (small <MathFormula tex="\Delta" /> →
                windows emit quickly, more late events) and <strong>completeness</strong> (large <MathFormula tex="\Delta" /> →
                fewer late events, higher emit latency).
              </p>
            </>
          ),
          terms: ['Event Time', 'Processing Time', 'Watermark', 'Allowed Lateness', 'Apache Flink'],
          references: [
            {
              label: 'Apache Flink: Stream and Batch Processing in a Single Engine',
              authors: 'Paris Carbone, Asterios Katsifodimos, Stephan Ewen, Volker Markl, Seif Haridi, Kostas Tzoumas',
              venue: 'IEEE Data Engineering Bulletin',
              year: 2015,
              note: 'Architectural overview of Flink event-time windows, watermarks, and stateful stream execution.',
            },
          ],
        },
        {
          id: 'flink-state-and-rocksdb',
          title: 'Apache Flink State Architecture: Embedded RocksDB & Incremental Checkpoints',
          subtitle:
            'Querying an external Redis/Postgres database on every streaming event hits a 50k ops/s network wall — Flink puts RocksDB directly inside every worker.',
          tag: 'State Backend',
          fragments: 2,
          takeaway:
            'Co-locating RocksDB LSM state on local NVMe per keyBy partition delivers millions of stateful ops/s, while immutable SSTables enable fast incremental checkpoints to S3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <RocksDbIncrementalCheckpointSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.82rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Why External DB Lookups Collapse</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      At 1,000,000 events/sec, 1 network RPC to Postgres/Redis per event hits a 2–10 ms RTT wall and makes
                      consistent point-in-time recovery across Kafka + external DB nearly impossible!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.82rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Flink Embedded RocksDB Keyed State</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <code>stream.keyBy(user_id)</code> routes keys deterministically to TaskManagers running a local{' '}
                      <strong>RocksDB LSM-Tree (Ch. 5)</strong> on NVMe SSD — scaling to <strong>multi-TB state</strong>{' '}
                      with zero JVM GC pauses!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Key Groups &amp; Elastic Rescaling:</strong> Flink maps keys into fixed logical <strong>Key Groups</strong> (<code>maxParallelism=1024</code>) so rescaling 16 → 32 workers simply reassigns Key Group ranges cleanly on restore!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the deep architectural synergy with Chapter 5: RocksDB&apos;s LSM-Tree was not an arbitrary choice
                for Flink&apos;s state backend! Two LSM properties make it uniquely suited to distributed streaming:
              </p>
              <ol>
                <li>
                  <strong>Out-of-Core Capacity without JVM GC:</strong> RocksDB runs in native C++ off-heap memory backed
                  by local NVMe, so a single worker can hold 200+ GB of active sliding-window or streaming-join state
                  with zero JVM GC pauses.
                </li>
                <li>
                  <strong>Immutable SSTable Incremental Checkpointing:</strong> Uploading only newly flushed SSTables to
                  S3 shrinks a 5 TB full checkpoint into a ~200 MB incremental delta, completing in seconds while live
                  event processing continues uninterrupted.
                </li>
              </ol>
              <Callout kind="production" title="Flink 2.0 Disaggregated State (ForSt)">
                To eliminate local NVMe disk capacity limits and speed up Kubernetes pod rescaling (avoiding downloading
                terabytes of SSTables onto a cold pod before startup), Flink 2.0 introduces <strong>ForSt</strong> — a
                disaggregated remote state backend streaming directly over S3/object storage with local NVMe caching and
                async state I/O!
              </Callout>
            </>
          ),
          terms: ['RocksDB embedded state', 'incremental checkpoint'],
        },
        {
          id: 'chandy-lamport-abs-sequence',
          title: 'Chandy–Lamport Asynchronous Barrier Snapshotting (ABS) & 2PC',
          subtitle:
            'Carbone et al. (PVLDB 2017): how Flink snapshots terabytes of distributed streaming state with zero global pause and guarantees End-to-End Exactly-Once.',
          tag: 'Checkpoint Protocol',
          takeaway:
            'Checkpoint barriers flow inline with stream records so every operator snapshots its exact causal cut asynchronously, while 2PC sinks commit external outputs only after checkpoint completion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Flink Asynchronous Barrier Snapshotting (ABS) + 2PC (Two-Phase Commit) Exactly-Once Sink"
                actors={[
                  { id: 'coord', label: 'JobManager', sublabel: 'Checkpoint Coord' },
                  { id: 'src', label: 'Kafka Sources', sublabel: 'Partitions P0, P1' },
                  { id: 'op', label: 'Stateful Join Op', sublabel: '2 Inputs + RocksDB' },
                  { id: 'sink', label: '2PC Sink + S3', sublabel: 'Kafka / Iceberg' },
                ]}
                steps={[
                  {
                    from: 'coord',
                    to: 'src',
                    label: 'Trigger Checkpoint #42',
                    detail: 'Checkpoint Coordinator periodically triggers Checkpoint #42 without pausing the data plane.',
                    cost: 'Async RPC',
                  },
                  {
                    from: 'src',
                    to: 'op',
                    label: 'Snapshot Kafka offsets + inject Barrier B(42)',
                    detail: 'Each Kafka source records its exact partition offset (e.g., P0=9012, P1=4410) and emits special marker B(42) inline in the FIFO (First-In, First-Out) record stream.',
                    cost: 'Inline marker',
                  },
                  {
                    from: 'op',
                    to: 'op',
                    label: 'Barrier Alignment (P0 arrived, wait for P1)',
                    detail: 'B(42) arrives on Input Channel 0 first. Under Aligned Checkpoints, the operator buffers new post-B(42) records from Channel 0 while continuing to process pre-B(42) records from Channel 1 — ensuring zero mixing of pre/post state!',
                    cost: 'Exact causal cut',
                  },
                  {
                    from: 'op',
                    to: 'sink',
                    label: 'Async RocksDB SSTable Upload + Forward B(42)',
                    detail: 'Once B(42) arrives on BOTH inputs, the operator triggers a microsecond RocksDB snapshot (uploaded asynchronously to S3!) and immediately forwards B(42) downstream while resuming processing.',
                    cost: 'Zero global stop!',
                  },
                  {
                    from: 'sink',
                    to: 'coord',
                    label: 'Sink 2PC preCommit + ACK Checkpoint #42',
                    detail: 'Upon receiving B(42), the transactional sink flushes its pre-B(42) output into an uncommitted transaction (e.g., Kafka txn / Iceberg staging files) and ACKs the Coordinator.',
                    cost: '2PC Phase 1',
                  },
                  {
                    from: 'coord',
                    to: 'sink',
                    label: 'Checkpoint #42 Complete → Sink 2PC commit()',
                    detail: 'Once ALL tasks ACK, Coordinator persists checkpoint metadata to S3 and notifies sinks to execute commit() — making Kafka/Iceberg outputs visible atomically! End-to-End Exactly-Once achieved.',
                    cost: '2PC Phase 2',
                    kind: 'return',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.52rem 0.78rem' }}>
                <div className="panel-box-title">
                  Worked 2-Stream ABS (Asynchronous Barrier Snapshotting) Alignment Trace (Sum Operator)
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.73rem' }}>
                  <div className="kv-row">
                    <span>Input Stream Ch 0 / Ch 1</span>
                    <span>Ch 0: <code>[e1=+10, B(42), e3=+5]</code> · Ch 1: <code>[e2=+20, e4=+15, B(42)]</code></span>
                  </div>
                  <div className="kv-row">
                    <span>1. B(42) hits Ch 0 first</span>
                    <span>Operator processed <code>e1=+10, e2=+20</code> (sum=30); pauses Ch 0 and buffers <code>e3=+5</code> while draining <code>e4=+15</code> from Ch 1.</span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--ok)', fontWeight: 700 }}>2. B(42) hits Ch 1 → Snap!</span>
                    <span style={{ color: 'var(--ok)', fontWeight: 700 }}>Causal cut Ckpt #42 records sum = 10 + 20 + 15 = 45 (and offsets P0=9012, P1=4410); then unblocks e3=+5 for Ckpt #43!</span>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Flink&apos;s checkpointing algorithm (Carbone et al., PVLDB 2017) is a tailored variant of the{' '}
                <strong>Chandy–Lamport Distributed Snapshot</strong> algorithm (ACM TOCS 1985) for directed acyclic
                streaming graphs. Formally, a snapshot defines a <strong>consistent cut</strong>{' '}
                <MathFormula tex="C" /> in Lamport&apos;s happens-before (<MathFormula tex="\to" />) partial order
                satisfying:
              </p>
              <p>
                <MathFormula display tex="\forall e_1, e_2:\; (e_2 \in C \;\land\; e_1 \to e_2) \implies e_1 \in C" />
              </p>
              <p>
                That is, if a downstream operator snapshot includes receiving message <MathFormula tex="m" />, the
                upstream operator snapshot <em>must</em> include sending <MathFormula tex="m" /> (never recording an
                effect without its cause). Because FIFO channels enforce barrier markers <code>B(n)</code>, every record
                ahead of <code>B(n)</code> lies inside <MathFormula tex="C" /> and every record behind lies outside.
              </p>
              <p>
                <strong>Why Cyclic Dataflows Break Naive ABS (Naiad / Differential Dataflow):</strong> Standard
                barrier alignment assumes a <strong>DAG</strong>: in a cyclic graph (e.g., iterative PageRank or
                recursive SQL reachability), an operator&apos;s back-edge feeds back into its own input, so waiting for{' '}
                <code>B(n)</code> on all inputs before emitting <code>B(n)</code> <strong>deadlocks</strong>! Flink
                works around bounded iterations with special iteration-head/tail records; <strong>Naiad / Differential
                Dataflow</strong> (Murray et al., SOSP 2013) solves general arbitrary cycles natively using structured{' '}
                <strong>(epoch, loop_counter) pointstamps</strong> and distributed progress-tracking frontiers instead
                of blocking FIFO barriers.
              </p>
              <p>
                <strong>What Happens Under Heavy Backpressure? (Unaligned Checkpoints):</strong> Under Aligned
                Checkpoints, if Input Channel 1 is severely backpressured, Barrier <code>B(42)</code> takes minutes to
                crawl through full network buffers while Channel 0 sits blocked—causing checkpoints to time out!{' '}
                <strong>Unaligned Checkpoints</strong> allow <code>B(42)</code> to <em>overtake</em> in-flight network
                buffers immediately: the operator snapshots its RocksDB state <em>plus</em> the in-flight buffer bytes,
                guaranteeing bounded sub-second checkpoint latency even under extreme backpressure!
              </p>
              <Callout kind="invariant" title="End-to-End Exactly-Once Requires Transactional Sinks">
                Flink&apos;s internal ABS checkpoints only guarantee <em>internal</em> state exactly-once. If your sink
                simply fires HTTP POSTs or non-transactional writes, a crash before checkpoint completion will replay
                records and produce duplicate side effects! True End-to-End Exactly-Once requires either an{' '}
                <strong>idempotent sink</strong> (upsert by primary key) or a <strong>Two-Phase Commit Sink</strong>{' '}
                (Kafka transactional producer, Iceberg transactional commit) paired with downstream{' '}
                <code>read_committed</code> isolation.
              </Callout>
            </>
          ),
          terms: [
            'Chandy–Lamport Asynchronous Barrier Snapshotting (ABS)',
            'Consistent Cut',
            'Barrier Alignment',
            'End-to-End Exactly-Once',
          ],
          references: [
            {
              label: 'Distributed Snapshots: Determining Global States of Distributed Systems',
              authors: 'K. Mani Chandy, Leslie Lamport',
              venue: 'ACM Transactions on Computer Systems (TOCS)',
              year: 1985,
              note: 'Defined the consistent-cut invariant and marker-based asynchronous global state snapshots.',
            },
            {
              label: 'State Management in Apache Flink: Consistent Stateful Distributed Stream Processing',
              authors: 'Paris Carbone, Stephan Ewen, Gyula Fóra, Seif Haridi, Stefan Richter, Kostas Tzoumas',
              venue: 'PVLDB',
              year: 2017,
              note: 'Formalizes Asynchronous Barrier Snapshotting (ABS), RocksDB incremental state, and rescaling.',
            },
          ],
        },
        {
          id: 'aligned-vs-unaligned-checkpoints',
          title: 'Checkpoint Alignment Under Backpressure: Aligned vs. Unaligned',
          subtitle:
            'In Chandy–Lamport consistent cuts, aligned barriers keep checkpoints tiny — until backpressure fills FIFO network buffers and stalls barrier progress.',
          tag: 'Backpressure & ABS',
          fragments: 2,
          takeaway:
            'Under backpressure, Aligned Checkpoints stall behind full network buffers; Unaligned Checkpoints let barriers overtake in-flight buffers and snapshot those bytes to S3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <AlignedVsUnalignedSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.6rem 0.82rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Aligned Checkpoints (Default)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Barrier <code>B(42)</code> travels strictly in FIFO order behind queued records. When Channel 1 is
                      backpressured, <code>B(42)</code> can take 10–15 minutes to reach the operator while Channel 0 sits
                      blocked — causing checkpoint timeouts!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.6rem 0.82rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Unaligned Checkpoints (Chandy–Lamport Channel State)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <code>B(42)</code> jumps straight to the head of input/output network buffers! Flink snapshots
                      RocksDB state <em>plus</em> the overtaken in-flight buffer bytes — guaranteeing bounded sub-second
                      checkpoint completion under heavy skew/backpressure.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Production Best Practice:</strong> Set <code>execution.checkpointing.aligned-checkpoint-timeout: 30s</code> — checkpoints stay small &amp; aligned normally, and automatically switch to Unaligned if backpressure delays alignment past 30 s!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the top vs. bottom panels of the diagram carefully. In the <strong>top panel (Aligned Checkpoints)</strong>,{' '}
                <code>B(42)</code> reaches the Join operator early on <code>Ch 0</code>, so <code>Ch 0</code> blocks and
                buffers post-<code>B(42)</code> records while waiting for <code>Ch 1</code> to drain 100,000 queued
                backpressured messages ahead of <code>B(42)</code>—stretching checkpoint completion to 15 minutes and
                triggering timeouts.
              </p>
              <p>
                In the <strong>bottom panel (Unaligned Checkpoints)</strong>, Flink directly mirrors the 1985{' '}
                <strong>Chandy–Lamport</strong> distributed snapshot paper: <code>B(42)</code> jumps straight to the
                head of input/output network buffers, overtaking in-flight messages <code>[m1, m2, m3...]</code>. The
                operator snapshots its RocksDB SSTables <em>plus</em> those bypassed channel-buffer bytes to S3 in under
                a second without losing causal consistency. Using{' '}
                <code>execution.checkpointing.aligned-checkpoint-timeout: 30s</code> keeps checkpoints tiny during normal
                traffic and flips to Unaligned only during backpressure spikes.
              </p>
            </>
          ),
          terms: ['Barrier Alignment', 'Unaligned Checkpoints'],
        },
        {
          id: 'streaming-databases-ivm-differential',
          title: 'Modern Streaming Databases: IVM & Differential Dataflow',
          subtitle:
            'Traditional Materialized Views recompute entire tables from scratch — Materialize & RisingWave keep live SQL joins fresh in milliseconds.',
          tag: 'Streaming SQL & IVM',
          fragments: 2,
          takeaway:
            'Differential Dataflow models every change as a signed multiplicity delta (row, time, diff ∈ {+1, −1}), incrementally updating complex SQL JOINs & GROUP BY views in O(Δ) work.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, padding: '0.68rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Traditional Batch Materialized Views</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Running <code>REFRESH MATERIALIZED VIEW</code> in Postgres or Snowflake re-scans billions of rows
                    every 15 minutes even if only <strong>50 rows changed</strong>! Work is{' '}
                    <MathFormula tex="O(N)" /> per refresh, and data is always minutes-to-hours stale.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.68rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Incremental View Maintenance (IVM)</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Materialize</strong> (built on <strong>Differential Dataflow</strong>, McSherry et al. CIDR
                    2013) &amp; <strong>RisingWave</strong> maintain live SQL views continuously! Every{' '}
                    <strong>CDC (Change Data Capture)</strong> insert/update/delete emits signed deltas{' '}
                    <MathFormula tex="(\text{row}, t, \pm 1)" /> (formalized in <strong>DBSP — Z-set Algebraic Stream Processor</strong>) — work is{' '}
                    <MathFormula tex="O(|\Delta|)" />!
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.6rem 0.82rem' }}>
                  <div className="panel-box-title">Worked 2-Row Delta Join Trace: Orders ⋈ Users</div>
                  <MathFormula
                    tex="(R + \Delta R) \bowtie (S + \Delta S) \;=\; (R \bowtie S) \;+\; \underbrace{(\Delta R \bowtie S)}_{\text{probe indexed } S} \;+\; \underbrace{(R \bowtie \Delta S)}_{\text{probe indexed } R} \;+\; (\Delta R \bowtie \Delta S)"
                    display
                  />
                  <div className="kv-list mono" style={{ fontSize: '0.74rem', marginTop: '0.35rem' }}>
                    <div className="kv-row">
                      <span>Initial State (R, S)</span>
                      <span>Orders: <code>(o1, u1, $100)</code> · Users Arrangement: <code>(u1, &quot;Pro&quot;)</code> → View: <code>(&quot;Pro&quot;, SUM=$100)</code></span>
                    </div>
                    <div className="kv-row">
                      <span>UPDATE o1 → $120 (ΔR)</span>
                      <span>Emits <code>(o1, u1, $100, diff=−1)</code> &amp; <code>(o1, u1, $120, diff=+1)</code></span>
                    </div>
                    <div className="kv-row">
                      <span style={{ color: 'var(--ok)', fontWeight: 700 }}>Probe ΔR ⋈ S → O(1) Update</span>
                      <span style={{ color: 'var(--ok)', fontWeight: 700 }}>Matches (u1, &quot;Pro&quot;) → adds (−100 + 120) = +20 → View: (&quot;Pro&quot;, SUM=$120)!</span>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Memory Trade-off (Arrangements):</strong> Incremental joins must keep indexed state (<strong>Arrangements</strong> in Materialize, S3-backed Hummock LSM in RisingWave) for both <code>R</code> and <code>S</code> — great for live operational dashboards/feature stores, costly for unbounded unwindowed history!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Differential Dataflow</strong> (McSherry, Murray, Isaacs &amp; Isard, CIDR 2013) generalized
                incremental computation beyond simple linear filters and sums: by tagging records with partially ordered
                logical timestamps and integer multiplicities (<code>+1</code> insertion, <code>−1</code> retraction),
                Differential Dataflow incrementally maintains arbitrary multi-way SQL joins, subqueries, <code>MIN/MAX</code>,
                and even <strong>fixed-point recursive queries</strong> (like graph reachability)!
              </p>
              <p>
                <strong>DBSP (Budiu et al., PVLDB 2023):</strong> Formalizes incremental view maintenance cleanly as
                homomorphisms over <strong><MathFormula tex="\mathbb{Z}" />-sets</strong> (multisets with integer
                weights forming an Abelian group) using two stream operators — <em>differentiation</em>{' '}
                <MathFormula tex="D" /> and <em>integration</em> <MathFormula tex="I" /> — proving that any streaming
                operator <MathFormula tex="Q" /> incrementalizes automatically as{' '}
                <MathFormula tex="Q^\Delta = D \circ Q \circ I" /> (powering Feldera for exact relational SQL +
                recursion!). Meanwhile, <strong>Materialize</strong> keeps Differential Dataflow arrangements in
                RAM/NVMe for sub-millisecond SQL views, and <strong>RisingWave</strong> uses an S3-native shared-storage
                LSM state engine (<strong>Hummock</strong>).
              </p>
            </>
          ),
          terms: ['Incremental View Maintenance (IVM)', 'Differential Dataflow', 'DBSP (Z-sets)'],
          references: [
            {
              label: 'Differential Dataflow',
              authors: 'Frank McSherry, Derek G. Murray, Rebecca Isaacs, Michael Isard',
              venue: 'CIDR',
              year: 2013,
              note: 'Foundational paper on incremental computation with signed multiplicity deltas over partially ordered times.',
            },
            {
              label: 'DBSP: Automatic Incremental View Maintenance for Rich Query Languages',
              authors: 'Mihai Budiu, Tej Chajed, Frank McSherry, Leonid Ryzhyk, Val Tannen',
              venue: 'PVLDB (VLDB)',
              year: 2023,
              note: 'Algebraic Z-set framework proving Q^Δ = D ∘ Q ∘ I for arbitrary SQL and recursive queries.',
            },
          ],
        },
        {
          id: 'streaming-internals-check',
          title: 'Retrieval Check: Flink Barrier Alignment Under Backpressure',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A Flink streaming job joins two high-volume Kafka topics (clicks and impressions) across 64 parallel subtasks using Aligned Chandy–Lamport Checkpoints. During a sudden traffic spike, one downstream sink slows down, causing severe backpressure across Input Channel 1. Checkpoint duration spikes from 2 seconds to 15 minutes and repeatedly times out."
              prompt="Why did Aligned Checkpointing stall during backpressure, and how do Unaligned Checkpoints resolve it?"
              options={[
                {
                  id: 'a',
                  label: 'RocksDB locked all SSTables globally during compaction; switching to Processing Time fixes it',
                  detail: 'RocksDB SSTables are immutable and never lock globally for 15 minutes',
                },
                {
                  id: 'b',
                  label: 'Under Aligned Checkpoints, Barrier B(n) must crawl sequentially behind full backpressured network buffers on Channel 1 while Channel 0 waits; Unaligned Checkpoints let B(n) overtake in-flight buffers and persist those buffered bytes into the checkpoint',
                  detail: 'Trades slightly larger checkpoint size for bounded sub-second checkpoint latency under backpressure',
                },
                {
                  id: 'c',
                  label: 'Watermarks stopped flowing because Kafka offsets overflowed; disabling 2PC sinks fixes it',
                  detail: 'Conflates event-time watermarks with Chandy–Lamport checkpoint barriers',
                },
                {
                  id: 'd',
                  label: 'Chandy–Lamport requires stopping all Kafka producers globally until S3 finishes uploading',
                  detail: 'False — ABS is explicitly asynchronous and never pauses Kafka producers',
                },
              ]}
              correctId="b"
              explanation="In Aligned Checkpoints, barriers travel strictly behind queued data records in FIFO TCP/network buffers. When backpressure fills those buffers completely, a barrier can take minutes to reach the operator, blocking alignment and timing out checkpoints. Unaligned Checkpoints allow the barrier to jump to the head of the input/output buffers immediately and snapshot the bypassed in-flight records alongside RocksDB state—trading larger checkpoint payloads for predictable, bounded checkpoint completion."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option (b) captures the exact physical mechanism behind Flink&apos;s checkpoint timeout: under
                Aligned Checkpoints, barrier <code>B(n)</code> must travel strictly behind queued records in FIFO
                network buffers. When downstream backpressure fills Channel 1&apos;s buffers, <code>B(n)</code> takes 15
                minutes to arrive while Channel 0 sits paused waiting to align! Enabling{' '}
                <strong>Unaligned Checkpoints</strong> lets <code>B(n)</code> jump ahead of queued records and snapshot
                those in-flight buffer bytes alongside RocksDB SSTables.
              </p>
              <p>
                The distractors miss the actual bottleneck: RocksDB SSTables are immutable and never lock globally for 15
                minutes (Option a); watermarks track event-time progress rather than barrier markers (Option c); and ABS
                is explicitly asynchronous without pausing Kafka producers (Option d). In production, set{' '}
                <code>execution.checkpointing.aligned-checkpoint-timeout: 30s</code> so checkpoints stay compact during
                normal operation and fall back to Unaligned only during backpressure!
              </p>
            </>
          ),
        },
      ],
    },

    /* -------------------------
       Section 11.2.3 — SOTA
       ------------------------- */
    {
      id: 'ai-vector-databases-and-hybrid-search',
      number: '11.2.3',
      title: 'AI-Era Vector Databases, ANN Indexes & Hybrid Search',
      depth: 'sota',
      summary:
        'Why B+Trees collapse in 1,536-dimensional embedding space (Curse of Dimensionality), how HNSW graphs, IVF-PQ/RaBitQ/Binary Quantization, and NVMe-native DiskANN (Vamana) scale to 1B vectors, Graph CSR vs. Index-Free Adjacency, Lucene FST/Roaring/BM25, and Inline Filtered Traversal + Hybrid RRF with an interactive Vector Lab.',
      prerequisites: [
        'Chapter 3: RAM vs. NVMe SSD latency & io_uring asynchronous I/O',
        'Chapter 4: B+Trees and page-oriented random I/O',
        'Chapter 5: MemTable SkipLists (recapped for 2D proximity graphs below)',
      ],
      terms: [
        'vector embedding',
        'Curse of Dimensionality',
        'Approximate Nearest Neighbor (ANN)',
        'HNSW (Hierarchical Navigable Small World)',
        'efSearch',
        'IVF-PQ',
        'Product Quantization (PQ)',
        'RaBitQ / Binary Quantization (halfvec)',
        'SPFresh',
        'DiskANN / Vamana',
        'CSR vs. Index-Free Adjacency',
        'Lucene FST / Roaring Bitmaps / BM25',
        'Post-Filtering trap',
        'Pre-Filtering',
        'Iterative Filtered Graph Search',
        'Hybrid Search (BM25 + Vector)',
        'Reciprocal Rank Fusion (RRF)',
      ],
      slides: [
        {
          id: 'curse-of-dimensionality-ann',
          title: 'Why B+Trees Collapse on Embeddings: The Curse of Dimensionality',
          subtitle:
            'LLM & vision embeddings map documents to 768–3,072-dimensional float32 vectors (3–12 KB each) — breaking every classical database index.',
          tag: 'Curse of Dimensionality',
          fragments: 2,
          takeaway:
            'In high-dimensional space, pairwise distances concentrate and spatial trees visit ~100% of leaves — forcing Approximate Nearest Neighbor (ANN) indexes that trade 1–3% recall for 1,000× speed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Why Exact Spatial Indexes Fail in d = 1,536 Dimensions"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Similarity Metric (Cosine Similarity & Euclidean L₂ Distance over LLM Embeddings)',
                    tex: '\\text{cos}(\\mathbf{q}, \\mathbf{x}) = \\frac{\\mathbf{q} \\cdot \\mathbf{x}}{\\|\\mathbf{q}\\| \\|\\mathbf{x}\\|}, \\qquad \\mathbf{q}, \\mathbf{x} \\in \\mathbb{R}^{1536} \\;\\;(6{,}144\\text{ bytes/vector})',
                    note: 'LLM (Large Language Model) embeddings lack a 1D total order (a < b), so B+Trees cannot index neighborhood proximity in 1,536 dimensions.',
                  },
                  {
                    label: 'Distance Concentration (Beyer et al., ICDT 1999)',
                    tex: '\\lim_{d \\to \\infty} \\frac{\\operatorname{Var}\\!\\left(\\|X_d - \\mathbf{q}_d\\|^p\\right)}{\\mathbb{E}\\!\\left[\\|X_d - \\mathbf{q}_d\\|^p\\right]^2} = 0 \\;\\implies\\; \\frac{D_{\\max}(\\mathbf{q}) - D_{\\min}(\\mathbf{q})}{D_{\\min}(\\mathbf{q})} \\;\\xrightarrow{\\,p\\,}\\; 0',
                    note: 'Holds in probability whenever the normalized variance-to-mean ratio vanishes (e.g., i.i.d. isotropic coordinates): search hyperspheres intersect ~100% of KD-Tree / R-Tree boxes. Real embeddings live on lower intrinsic-dimensional manifolds (escaping total neighbor collapse!), yet axis-aligned trees still fail!',
                  },
                  {
                    label: 'Brute-Force Exact Scan Cost (100M Vectors × 1,536-D)',
                    tex: '10^8 \\times 6\\text{ KB} = 600\\text{ GB scanned per query} \\;\\Rightarrow\\; \\sim 6\\text{–}15\\text{ s/query (unusable for real-time RAG!)}',
                    note: 'Exact k-NN (k-Nearest Neighbors) is O(N·d). Real-time RAG (Retrieval-Augmented Generation) uses ANN (Approximate Nearest Neighbor) for 95–99% Recall@10 in 2–10 ms!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title">Graph Indexes (HNSW / Vamana)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Navigate proximity links in <MathFormula tex="O(\log N)" /> hops — highest recall &amp; lowest
                      latency, heavy RAM footprint.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title">Partition + Quantize (IVF-PQ)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Cluster space via <MathFormula tex="k" />-means centroids &amp; compress vectors 32–96× into tiny
                      quantized codes.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem' }}>
                    <div className="panel-box-title">Production Vector Stack</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>pgvector</code> / <code>pgvectorscale</code> (Postgres), Qdrant, Milvus, Pinecone, and
                      S3-native Turbopuffer!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Key Metric — Recall@k:</strong> Fraction of the true exact top-<MathFormula tex="k" /> nearest neighbors returned by the ANN index. Because embedding models themselves are approximate semantic representations, 96–98% Recall@10 is indistinguishable from 100% exact search to an LLM!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Vector Embedding</strong> maps unstructured data (documents, code snippets, images, user clicks)
                through a neural encoder into a dense floating-point vector where semantic similarity corresponds to
                geometric closeness (small Euclidean <MathFormula tex="L_2" /> distance or high Cosine / Inner Product
                similarity).
              </p>
              <p>
                Why can&apos;t we just use a B+Tree or PostGIS R-Tree? Spatial partitioning trees (KD-Trees, Ball Trees,
                R-Trees) work brilliantly in 2D or 3D geography, where a search circle overlaps only a few adjacent leaf
                tiles. Under <strong>Beyer, Goldstein, Ramakrishnan &amp; Shaft (ICDT 1999)</strong>, when data is
                drawn from high-dimensional distributions whose normalized distance variance-to-mean ratio vanishes as{' '}
                <MathFormula tex="d \to \infty" />, the relative contrast{' '}
                <MathFormula tex="(D_{\max}-D_{\min})/D_{\min}" /> converges <strong>in probability</strong> to zero.
                Crucially, real neural embeddings avoid <em>total</em> semantic collapse because they cluster on lower
                intrinsic-dimensional manifolds (violating i.i.d. isotropy)—which is why proximity graphs (HNSW) find
                meaningful neighbors even though axis-aligned KD-Trees/R-Trees still hit ~100% of bounding boxes!
              </p>
            </>
          ),
          references: [
            {
              label: "When Is 'Nearest Neighbor' Meaningful?",
              authors: 'K. Beyer, J. Goldstein, R. Ramakrishnan & U. Shaft',
              venue: 'ICDT',
              year: 1999,
            },
          ],
          terms: ['vector embedding', 'Curse of Dimensionality', 'Approximate Nearest Neighbor (ANN)'],
        },
        {
          id: 'hnsw-proximity-graph',
          title: 'HNSW: Hierarchical Navigable Small-World Graphs',
          subtitle:
            'Malkov & Yashunin (IEEE TPAMI 2020) generalized the SkipList into high-dimensional space — becoming the default in-memory ANN algorithm across pgvector, Qdrant, and Milvus.',
          tag: 'HNSW Index',
          fragments: 2,
          takeaway:
            'HNSW achieves O(log N) search and 98%+ recall via coarse-to-fine proximity graph layers — but 100M float32 vectors + edges demand ~760 GB of RAM!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <HnswGraphSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">How HNSW Works (1D SkipList Express-Lane → 2D Graph)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Recall from Ch. 5: a <strong>1D SkipList</strong> stacks sparse express-lane pointers above a sorted
                      linked list so lookups skip in <MathFormula tex="O(\log N)" /> hops.{' '}
                      <strong>HNSW (Hierarchical Navigable Small World)</strong> generalizes this to multi-dimensional
                      proximity graphs: for <MathFormula tex="\mathbf{q}=(8,3)" />, start at Entry Point (<code>EP(1,1)</code>,{' '}
                      <MathFormula tex="d=7.28" />) on Layer 2, jump to <code>v7(6,2)</code> (<MathFormula tex="d=2.24" />),
                      drop to Layer 1 → <code>v9(7,4)</code> (<MathFormula tex="d=1.41" />), then run{' '}
                      <strong>beam search</strong> (top <code>efSearch</code> priority queue) on Layer 0 to hit{' '}
                      <code>Q*(8,3)</code>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">The 3 Tuning Knobs &amp; RAM Sizing Formula</div>
                    <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                      <div className="kv-row"><span>M / efConstruction</span><span>16–32 edges/node · 100–200 build beam</span></div>
                      <div className="kv-row"><span>efSearch (query-time)</span><span>40–200 (recall vs. latency knob!)</span></div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--accent)', fontWeight: 700 }}>HNSW RAM Formula</span>
                        <span style={{ color: 'var(--accent)', fontWeight: 700 }}>N × (4d + 8M) × 1.2 bytes</span>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--danger)', fontWeight: 700 }}>100M × 1536-d, M=16</span>
                        <span style={{ color: 'var(--danger)', fontWeight: 700 }}>≈ 753 GB RAM (build needs ≥ this!)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Two HNSW Memory Cliffs:</strong> (1) At query time, spilling Layer 0 onto NVMe turns 500
                    random hops × 100 µs into 50 ms+ stalls. (2) At build time in <code>pgvector</code>, if the graph
                    exceeds <code>maintenance_work_mem</code>, index creation flips to random disk page I/O and slows{' '}
                    <strong>10–50×</strong>!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk the 3-layer diagram from top to bottom for query <MathFormula tex="\mathbf{q}=(8,3)" />. On{' '}
                <strong>Layer 2 (Sparse Express)</strong>, greedy search starts at the single entry point{' '}
                <code>EP(1,1)</code> (<MathFormula tex="\sqrt{7^2 + 2^2} \approx 7.28" />) and takes one long-range jump
                to <code>v7(6,2)</code> (<MathFormula tex="\sqrt{2^2 + 1^2} \approx 2.24" />). Dropping straight down to{' '}
                <strong>Layer 1</strong> at <code>v7</code>, greedy routing hops to <code>v9(7,4)</code> (distance{' '}
                <MathFormula tex="1.41" />). Finally, on dense <strong>Layer 0</strong> containing all <MathFormula tex="N" />{' '}
                vectors, HNSW runs a bounded <code>efSearch</code> beam queue from <code>v9</code> to reach exact match{' '}
                <code>Q*(8,3)</code>!
              </p>
              <p>
                <strong>HNSW</strong> (Malkov &amp; Yashunin, IEEE TPAMI 2020) assigns each inserted vector to layers{' '}
                <MathFormula tex="0 \dots l" /> where <MathFormula tex="l = \lfloor -\ln(\text{uniform}(0,1)) \cdot m_L \rfloor" />{' '}
                (exponentially decaying probability—identical to a 1D SkipList!). Crucially, when selecting a node&apos;s{' '}
                <MathFormula tex="M" /> edges, HNSW uses a <strong>diversity heuristic</strong>: it prefers neighbors
                pointing in <em>different angular directions</em> rather than clustering all edges into one tight clump,
                preventing disconnected graph islands.
              </p>
              <Callout kind="production" title="pgvector maintenance_work_mem Build Cliff">
                Use <MathFormula tex="\text{RAM}_{\text{HNSW}} \approx N \cdot (4d + 8M) \cdot 1.2" /> bytes (4 bytes per{' '}
                <code>float32</code> coordinate + <MathFormula tex="2M \times 4\text{ B} = 8M" /> bytes for Layer 0
                neighbor links + ~20% upper-layer/allocator overhead). During <code>CREATE INDEX ... USING hnsw</code>{' '}
                in <code>pgvector</code>, always set <code>SET maintenance_work_mem</code> above the graph size (plus{' '}
                <code>max_parallel_maintenance_workers</code>)—once the graph spills past{' '}
                <code>maintenance_work_mem</code>, random buffer-pool page faults trigger a 10–50× build slowdown!
              </Callout>
              <Callout kind="pitfall" title="HNSW Deletion & Memory Fragmentation">
                Deleting a vector from an HNSW graph cannot simply remove the node without breaking graph navigability
                paths! Most vector engines (Qdrant, pgvector, Milvus) mark deleted nodes as <strong>tombstones</strong>{' '}
                that are still traversed during search and skipped from results—requiring periodic segment compaction
                or re-indexing once tombstones exceed ~20–30%.
              </Callout>
            </>
          ),
          terms: ['HNSW (Hierarchical Navigable Small World)', 'efSearch'],
          references: [
            {
              label: 'Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs',
              authors: 'Yu A. Malkov, D. A. Yashunin',
              venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)',
              year: 2020,
              note: 'Canonical HNSW paper establishing multi-layer small-world proximity graphs.',
            },
          ],
        },
        {
          id: 'quantization-ivf-pq-rabitq',
          title: 'Breaking the RAM Wall: IVF-PQ, Binary Quantization & RaBitQ',
          subtitle:
            'How do you compress 1 billion 1,536-d float32 vectors (6 TB raw!) by 32–96× without destroying search recall?',
          tag: 'Quantization Frontier',
          fragments: 2,
          takeaway:
            'IVF-PQ splits vectors into subspace codes for L1 lookup-table scoring, while Binary Quantization (halfvec) and RaBitQ add unbiased error bounds for 32× RAM reduction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <PqLookupSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>IVF-PQ &amp; SPFresh</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>IVF-PQ (Inverted File + Product Quantization):</strong> <MathFormula tex="k" />-means partitions
                      vectors into <code>nlist</code> nearest-centroid <strong>Voronoi cells</strong>; search probes top{' '}
                      <code>nprobe</code> cells and scores compressed <strong>PQ (Product Quantization)</strong> codes via
                      the LUT above. <strong>SPFresh</strong> splits overflowing IVF cells in place without re-clustering!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Binary Quant &amp; halfvec</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>halfvec</strong> (<code>float16</code>) halves vector RAM 2× immediately.{' '}
                      <strong>1-bit Binary Quantization</strong> maps each sign bit (<code>xᵢ &gt; 0 ? 1 : 0</code>)
                      for <strong>32× compression</strong> — enabling CPU <code>POPCNT</code> Hamming distance + float32
                      re-rank of top-100!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>RaBitQ (SIGMOD 2024)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Naive 1-bit quantization loses accuracy on un-normalized dims. <strong>RaBitQ (Randomized Bit Quantization)</strong> applies a
                      random orthogonal rotation before quantizing, giving an <strong>unbiased distance estimator</strong>{' '}
                      with sharp theoretical error bounds &amp; zero codebook training!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Oversample + Re-Rank Pattern:</strong> Fetch top-100 candidates using cheap 1-bit Binary / RaBitQ / PQ codes in RAM, then re-score just those 100 full <code>float32</code> or <code>halfvec</code> vectors from NVMe/S3 — recovering 97%+ recall at 1/30th the RAM bill!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-D numerical diagram first: a query <MathFormula tex="\mathbf{q} = [1.0, 2.0 \mid 0.5, 1.5]" />{' '}
                is sliced into <MathFormula tex="m=2" /> subspaces (<MathFormula tex="q_0=[1.0, 2.0]" />,{' '}
                <MathFormula tex="q_1=[0.5, 1.5]" />). Once per query, the engine precomputes the <MathFormula tex="2 \times 4" />{' '}
                squared <MathFormula tex="L_2" /> lookup table <code>LUT</code> against each subspace&apos;s 4 centroids.
                Now every database vector stored as just a 2-byte code—say <code>x_code = [2, 1]</code>—needs zero
                floating-point multiplications: simply add{' '}
                <MathFormula tex="\text{LUT}[0][2] + \text{LUT}[1][1] = 0.2 + 0.3 = 0.5" />!
              </p>
              <p>
                <strong>Scaling to Production 1,536-D Vectors:</strong> Splitting 1,536 dimensions into{' '}
                <MathFormula tex="m=64" /> subspaces (24 dims each) with 256 centroids per subspace (1 byte ID each)
                shrinks the vector from <strong>6,144 B → 64 B</strong> (96× compression). The{' '}
                <MathFormula tex="64 \times 256" /> lookup table fits inside L1 CPU cache, reducing every candidate
                distance check to 64 fast additions.
              </p>
              <Callout kind="research" title="Theoretical Roots: Johnson–Lindenstrauss, LSH, RaBitQ & SPFresh">
                <p>
                  Modern quantization and ANN indexes rest on two classic randomized-geometry pillars: (1) the{' '}
                  <strong>Johnson–Lindenstrauss Lemma (1984)</strong> proves any <MathFormula tex="N" /> points in
                  high-dimensional Euclidean space embed via a random linear/orthogonal map into{' '}
                  <MathFormula tex="O(\varepsilon^{-2}\log N)" /> dimensions while preserving all pairwise distances
                  within <MathFormula tex="(1 \pm \varepsilon)" /> — directly inspiring <strong>RaBitQ</strong> (Gao &amp;
                  Long, SIGMOD 2024), which applies a random orthogonal rotation before 1-bit quantization for an
                  unbiased estimator with tight error bounds! (2) <strong>Locality-Sensitive Hashing (LSH — Indyk &amp;
                  Motwani, STOC 1998)</strong> proved sublinear <MathFormula tex="O(N^\rho)" /> (<MathFormula tex="\rho < 1" />)
                  worst-case ANN query complexity using similarity-preserving hash families before proximity graphs
                  (HNSW/Vamana) won empirically on real manifolds. Meanwhile, <strong>SPFresh</strong> (SOSP 2023)
                  replaces static IVF rebuilds with incremental local posting-list splits on object storage.
                </p>
              </Callout>
            </>
          ),
          terms: ['IVF-PQ', 'Product Quantization (PQ)', 'RaBitQ / Binary Quantization (halfvec)', 'SPFresh', 'Johnson-Lindenstrauss', 'LSH'],
          references: [
            {
              label: 'Extensions of Lipschitz Mappings into a Hilbert Space',
              authors: 'William B. Johnson, Joram Lindenstrauss',
              venue: 'Contemporary Mathematics',
              year: 1984,
            },
            {
              label: 'Approximate Nearest Neighbors: Towards Removing the Curse of Dimensionality',
              authors: 'Piotr Indyk, Rajeev Motwani',
              venue: 'ACM STOC',
              year: 1998,
            },
            {
              label: 'RaBitQ: Quantizing High-Dimensional Vectors with a Theoretical Error Bound for Approximate Nearest Neighbor Search',
              authors: 'Jianyang Gao, Cheng Long',
              venue: 'ACM SIGMOD',
              year: 2024,
              note: 'Unbiased randomized orthogonal binary/scalar quantization with provable distance error bounds.',
            },
          ],
        },
        {
          id: 'diskann-vamana-and-graph-storage',
          title: 'NVMe-Native DiskANN (Vamana), pgvectorscale & Graph Storage',
          subtitle:
            'Serving 1 billion vectors from a single NVMe node — and how graph engines store adjacency lists (CSR vs. Index-Free Adjacency).',
          tag: 'DiskANN & Graphs',
          fragments: 2,
          takeaway:
            'DiskANN co-locates Vamana graph edges + vectors on NVMe (8 KB float32 / 4 KB halfvec), while CSR adjacency arrays power static analytics/ANN and Index-Free Adjacency powers OLTP graph traversals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <DiskAnnPageSvg />
              <Fragment index={1}>
                <MetricChart
                  title="RAM Footprint for 100 Million 1,536-D Vectors (Lower = Cheaper Cloud Bill)"
                  defaultScale="log"
                  items={[
                    { label: 'HNSW (float32 in RAM)', sublabel: '98% recall · ~2 ms · full vectors + graph in DRAM', value: 760, displayValue: '760 GB RAM', tone: 'danger' },
                    { label: 'HNSW + Binary / halfvec', sublabel: '1-bit / fp16 in RAM + oversample re-rank', value: 170, displayValue: '170 GB RAM', tone: 'warn' },
                    { label: 'DiskANN / Vamana (pgvectorscale)', sublabel: 'PQ codes in RAM + Vamana pages on NVMe (~5 ms)', value: 16, displayValue: '16 GB RAM', tone: 'purple' },
                    { label: 'IVF-PQ (64-byte PQ codes)', sublabel: '96× compressed · re-rank top-100 from SSD/S3', value: 8, displayValue: '8 GB RAM', tone: 'ok' },
                  ]}
                  footnote="NeurIPS 2019 1B-in-64GB-RAM benchmark used 128-D uint8 SIFT1B (32 B PQ codes); 1B 1,536-D float32 LLM vectors need ~6 TB NVMe + 64–128 GB RAM for PQ codes."
                />
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.52rem 0.78rem' }}>
                  <div className="panel-box-title">Graph Storage Trade-Off: DiskANN (Vamana) CSR vs. Index-Free Adjacency</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>DiskANN (Disk-based Approximate Nearest Neighbor)</strong> co-locates full vectors and{' '}
                    <strong>Vamana</strong> (single-layer pruned proximity graph) edges on{' '}
                    <strong>NVMe (Non-Volatile Memory Express)</strong> SSDs.{' '}
                    <strong>CSR (Compressed Sparse Row):</strong> Packs all neighbor IDs into two flat contiguous arrays
                    (<code>offsets[]</code> + <code>edges[]</code>) — zero pointer-chasing and cache-line friendly for
                    read-heavy ANN/PageRank, expensive to mutate. <strong>Index-Free Adjacency:</strong> Each node
                    record stores direct physical pointers to its neighbors (like Neo4j) — O(1) per hop without global
                    index lookups for dynamic OLTP graph writes!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Page Sizing Reality Check on NVMe DiskANN:</strong> A 1,536-D <code>float32</code> vector takes{' '}
                <MathFormula tex="1536 \times 4 = 6{,}144\text{ bytes}" /> plus ~256 B of neighbor IDs (~6.4 KB total),
                requiring <strong>two 4 KB NVMe pages (8 KB)</strong> per node read. Quantizing vectors to{' '}
                <code>halfvec</code> (<code>float16</code>, 3,072 B + edges) or DiskANN&apos;s compressed storage fits
                cleanly inside <strong>one single 4 KB NVMe page</strong>!
              </p>
              <p>
                <strong>Why DiskANN Beats HNSW-on-SSD:</strong> DiskANN&apos;s <strong>Vamana</strong> graph uses a
                pruning factor <MathFormula tex="\alpha > 1" /> to retain long-range shortcuts inside a single flat graph,
                bounding search to ~5–10 parallel async NVMe reads via Linux <code>io_uring</code> /{' '}
                <code>O_DIRECT</code>. PostgreSQL&apos;s <strong><code>pgvectorscale</code></strong> implements
                StreamingDiskANN + Statistical Binary Quantization right inside Postgres!
              </p>
              <Callout kind="research" title="DiskANN (NeurIPS 2019) & GPU-Accelerated ANN (NVIDIA cuVS / CAGRA)">
                <p>
                  Subramanya et al. (NeurIPS 2019, Microsoft Research) demonstrated 95%+ Recall@1 on 1 billion 128-D
                  SIFT1B vectors in &lt;5 ms on a single 64 GB RAM + NVMe node. For 1B 1,536-D <code>float32</code> LLM
                  embeddings, the full vectors occupy ~6.4 TB on NVMe while 64-byte PQ codes fit in 64 GB RAM.
                </p>
                <p style={{ marginTop: '0.35rem' }}>
                  <strong>GPU-Accelerated ANN (NVIDIA cuVS / CAGRA):</strong> When building 100M-vector HNSW graphs on
                  CPUs takes hours (and saturates memory bandwidth), GPU graph algorithms like <strong>CAGRA</strong>{' '}
                  (inside <code>NVIDIA cuVS</code>) construct fixed-degree proximity graphs in massively parallel GPU HBM
                  in minutes and execute warp-parallel beam searches delivering &gt;100k QPS for high-throughput
                  embedding pipelines and AI batch inference!
                </p>
              </Callout>
            </>
          ),
          terms: ['DiskANN / Vamana', 'CSR vs. Index-Free Adjacency'],
          references: [
            {
              label: 'DiskANN: Fast Accurate Billion-Point Nearest Neighbor Search on a Single Node',
              authors: 'Suhas Jayaram Subramanya, Devvrit, Rohan Kadekodi, Ravishankar Krishnaswamy, Harsha Vardhan Simhadri',
              venue: 'NeurIPS',
              year: 2019,
              note: 'Introduced the Vamana proximity graph, RAM-resident PQ compression, and co-located NVMe layout.',
            },
          ],
        },
        {
          id: 'fulltext-search-lucene-bm25',
          title: 'Full-Text Search Internals: Lucene FST, Roaring Bitmaps & BM25',
          subtitle:
            'Before fusing keyword search with vector search, how does Apache Lucene / Elasticsearch find exact tokens across 100M docs in 5 ms?',
          tag: 'Lexical Search & BM25',
          fragments: 2,
          takeaway:
            'Full-text engines map compressed FST term dictionaries in RAM to Roaring-Bitmap inverted posting lists, then score exact term matches with BM25 TF-IDF saturation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <LuceneBm25Svg />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.58rem 0.82rem' }}>
                  <div className="panel-box-title">BM25 (Best Matching 25) Lexical Scoring Formula</div>
                  <MathFormula
                    tex="\text{BM25}(q, d) = \sum_{t \in q} \text{IDF}(t) \cdot \frac{\text{tf}(t, d) \cdot (k_1 + 1)}{\text{tf}(t, d) + k_1 \cdot \left(1 - b + b \cdot \frac{|d|}{\text{avgdl}}\right)}"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    <strong>BM25 Intuition:</strong> Rare terms (<code>INV-90482</code>) carry massive Inverse Document
                    Frequency (<code>IDF</code>), while <MathFormula tex="k_1 \approx 1.2" /> prevents keyword-stuffed
                    documents from dominating linearly and <MathFormula tex="b \approx 0.75" /> penalizes bloated docs!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Why Dense Embeddings Lose Exact IDs:</strong> Neural tokenizers split <code>INV-90482</code> into generic subwords and compress 1,000 tokens into 1 vector — whereas Lucene&apos;s inverted index locates <code>INV-90482</code> in O(1) FST hops!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern search engines (<strong>Apache Lucene</strong>, Elasticsearch, OpenSearch, Rust&apos;s{' '}
                <strong>Tantivy</strong>, Postgres <code>pg_search</code>) use three classic data structures: (1) an{' '}
                <strong>FST (Finite State Transducer)</strong>—a deterministic acyclic graph sharing both prefixes and
                suffixes of sorted terms in minimal RAM; (2) an <strong>Inverted Index</strong> mapping each term ID to
                sorted document IDs (<strong>posting lists</strong>); and (3) <strong>Roaring Bitmaps</strong> (16-bit
                chunk containers switching dynamically between sorted arrays, 8 KB bitsets, and run-length encoding) for
                SIMD-fast boolean filters.
              </p>
            </>
          ),
          terms: ['Lucene FST / Roaring Bitmaps / BM25'],
        },
        {
          id: 'filtered-hybrid-search-rrf',
          title: 'Production AI Search: Filtered ANN Traps & BM25 + Vector Hybrid RRF',
          subtitle:
            'Real RAG applications never run bare vector search — they combine SQL WHERE filters (tenant_id, ACLs) with BM25 + Vector Hybrid fusion.',
          tag: 'Filtered & Hybrid RAG',
          fragments: 2,
          takeaway:
            'Post-filtering starves selective queries and pure vectors miss exact SKUs — solve both with Inline/Iterative Filtered Search + BM25/Vector RRF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ padding: '0.55rem 0.72rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>1. Post-Filtering Trap</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    Fetch ANN top-<code>k=10</code> globally, <em>then</em> filter <code>WHERE tenant_id=&apos;acme&apos;</code>.
                    At 0.1% selectivity, all 10 fail → returns <strong>0 results!</strong>
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.72rem', borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>2. Pre-Filtering Trap</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    Evaluate SQL <code>WHERE</code> bitmap first, then brute-force vectors. Fast at 0.05%, catastrophic at
                    30% (30M unindexed scans!).
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.55rem 0.72rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>3. Inline / Iterative Search</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    Check predicate <strong>inside</strong> graph traversal (<code>pgvector 0.8</code> iterative scans,
                    Qdrant payload links, Filtered DiskANN) for <strong>ACLs (Access Control Lists)</strong> until <code>k</code> valid hits fill!
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.52rem 0.75rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: 0 }}>
                      Worked RRF (Reciprocal Rank Fusion) Table (Exact SKU &quot;INV-90482&quot;, k = 60)
                    </div>
                    <MathFormula tex="\text{RRF}(d) = \frac{1}{60 + r_{\text{BM25}}} + \frac{1}{60 + r_{\text{Vec}}}" />
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.74rem' }}>
                    <thead>
                      <tr>
                        <th>Document</th>
                        <th>BM25 Rank</th>
                        <th>Vector Rank</th>
                        <th>RRF Score</th>
                        <th>Final Rank</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ background: 'var(--ok-soft)' }}>
                        <td style={{ fontWeight: 700, color: 'var(--ok)' }}>doc_904: &quot;Audit: timeout on INV-90482&quot;</td>
                        <td className="mono">#1 (exact SKU — Stock Keeping Unit)</td>
                        <td className="mono">#4</td>
                        <td className="mono">1/61 + 1/64 = <strong>0.0320</strong></td>
                        <td className="mono" style={{ fontWeight: 750, color: 'var(--ok)' }}>#1 (Rescued!)</td>
                      </tr>
                      <tr>
                        <td>doc_219: &quot;Billing webhook 504 guide&quot;</td>
                        <td className="mono">#28</td>
                        <td className="mono">#2</td>
                        <td className="mono">1/88 + 1/62 = 0.0275</td>
                        <td className="mono">#2</td>
                      </tr>
                      <tr>
                        <td>doc_104: &quot;Gateway timeout retry SLA&quot;</td>
                        <td className="mono">#40</td>
                        <td className="mono">#1</td>
                        <td className="mono">1/100 + 1/61 = 0.0264</td>
                        <td className="mono">#3</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.8rem' }}>
                    <strong>Why RRF + Cross-Encoder + Blue/Green Indexing Win:</strong> RRF fuses unbounded BM25 and
                    vector ranks; a Cross-Encoder re-ranks top-30→5, while embedding model upgrades use{' '}
                    <strong>blue/green shadow indexes</strong> (dual-write + backfill, then atomic router flip) for
                    zero downtime!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Blue/Green Embedding-Model Re-Indexing Without Downtime:</strong> Neural embedding spaces are
                incompatible across model versions (you cannot compare a <code>v1</code> vector against a{' '}
                <code>v2</code> query vector!). Updating a 100M-document production RAG corpus never runs an in-place
                overwrite:
              </p>
              <ol>
                <li>
                  <strong>Expand (Shadow Index):</strong> Add a shadow vector column/collection (<code>vec_v2</code>)
                  or a separate blue/green index namespace.
                </li>
                <li>
                  <strong>Dual-Write + GPU Backfill:</strong> Write new/updated docs to both <code>vec_v1</code> and{' '}
                  <code>vec_v2</code> while streaming historical text chunks from Lance/Parquet to Ray/PyTorch GPU
                  embedding workers (plus cuVS/CAGRA GPU index build) to populate <code>vec_v2</code>.
                </li>
                <li>
                  <strong>Shadow Eval → Atomic Cutover:</strong> Validate Recall@10 and business metrics via canary
                  traffic, flip the query router atomically from <code>vec_v1</code> to <code>vec_v2</code>, and drop{' '}
                  <code>vec_v1</code> once rollback windows expire!
                </li>
              </ol>
              <p>
                <strong>Why Even Inline Filtered HNSW Can Still Fail at Ultra-Low Selectivity:</strong> Suppose a user
                queries <code>WHERE tenant_id = &apos;tiny_startup&apos;</code> matching only 0.01% of nodes in a single
                global HNSW graph. Even if you check the filter inline during traversal, two matching nodes for{' '}
                <code>tiny_startup</code> may be 15 hops apart through non-matching nodes, disconnecting the navigable
                subgraph!
              </p>
              <Callout kind="pitfall" title="Security: Multi-Tenant RAG PII Leakage & Stale ACLs">
                Never rely on LLM prompt instructions (&quot;only answer from tenant A&quot;) or unindexed post-filters
                for access control! If document ACLs change (e.g., an employee leaves a Slack channel) but the vector
                index metadata payload is updated asynchronously hours later, shared vector indexes leak restricted PII
                into LLM contexts. Enforce <strong>physical per-tenant namespaces</strong> (Turbopuffer, Qdrant tenant
                indexes, or Postgres RLS + partitioned tables) and join live SQL ACLs before returning chunks.
              </Callout>
              <Callout kind="production" title="Adaptive Cost-Based Filter Planner + Cross-Encoder Funnel">
                Production engines echo Ch. 9: use Pre-Filter + SIMD scan at &lt;1% selectivity, Inline/Iterative Graph
                Search (<code>pgvector 0.8 hnsw.iterative_scan = relaxed_order</code>) at 1–40%, and Post-Filter at
                &gt;40%—feeding parallel BM25 + Vector results through RRF and a neural Cross-Encoder Re-Ranker.
              </Callout>
            </>
          ),
          terms: [
            'Post-Filtering trap',
            'Pre-Filtering',
            'Iterative Filtered Graph Search',
            'Hybrid Search (BM25 + Vector)',
            'Reciprocal Rank Fusion (RRF)',
          ],
        },
        {
          id: 'pgvector-3am-triage-and-ops',
          title: 'Live 3 AM Triage: pgvector & Streaming Diagnostics',
          subtitle:
            'Verify HNSW RAM residency, ef_search recall/latency budgets, live index-build progress, and Flink checkpoint backpressure in production.',
          tag: '3 AM Triage Playbook',
          fragments: 3,
          takeaway:
            'Use pg_stat_progress_create_index to catch maintenance_work_mem build spills, EXPLAIN (ANALYZE, BUFFERS) + SET LOCAL hnsw.ef_search for query spills, and Flink alignment metrics for streaming stalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.58rem 0.78rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. pgvector Build Progress &amp; Spill Catch
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.32rem', lineHeight: 1.42 }}>
                      SELECT phase, blocks_done, blocks_total,<br />
                      &nbsp;&nbsp;tuples_done, tuples_total<br />
                      FROM pg_stat_progress_create_index;<br />
                      -- Before CREATE INDEX: SET maintenance_work_mem = &apos;8GB&apos;;
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      If <code>tuples_done/s</code> drops off a cliff mid-build, the HNSW graph exceeded{' '}
                      <code>maintenance_work_mem</code> and started random disk thrashing!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.58rem 0.78rem', borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Query Recall, RAM Spill &amp; Filter Diagnostics
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.32rem', lineHeight: 1.42 }}>
                      BEGIN; SET LOCAL hnsw.ef_search = 100;<br />
                      SET LOCAL hnsw.iterative_scan = relaxed_order;<br />
                      EXPLAIN (ANALYZE, BUFFERS) SELECT id FROM docs<br />
                      WHERE tenant_id = 42 ORDER BY emb &lt;=&gt; $1 LIMIT 10;
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      High <code>Buffers: shared read=</code> means index cold-misses on disk; high{' '}
                      <code>Rows Removed by Filter:</code> proves Post-Filter starvation!
                    </p>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.8rem' }}>
                    <strong>Flink Streaming Triage:</strong> Watch <code>checkpointAlignmentTime</code> and{' '}
                    <code>numBuffersInLocal</code> / <code>outPoolUsage</code>—spiking alignment time with high{' '}
                    <code>outPoolUsage</code> signals downstream sink/RocksDB backpressure (switch to{' '}
                    <code>execution.checkpointing.unaligned.enabled = true</code>).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['pg_stat_progress_create_index', 'hnsw.ef_search', 'checkpointAlignmentTime'],
          notes: (
            <>
              <p>
                Walk the three triage steps on-screen during a 3 AM latency or index-build incident. In{' '}
                <strong>Panel 1 (Build Triage)</strong>, polling <code>pg_stat_progress_create_index</code> shows whether
                an HNSW index build is progressing linearly or stalled in disk thrashing because the graph outgrew{' '}
                <code>maintenance_work_mem</code> (fix by raising <code>SET maintenance_work_mem</code> before building).
              </p>
              <p>
                In <strong>Panel 2 (Query Triage)</strong>, <code>EXPLAIN (ANALYZE, BUFFERS)</code> works identically for{' '}
                <code>pgvector</code> as for relational B+Trees (Ch. 9): if <code>shared hit</code> is 99%+ and P99 is 4 ms,
                your HNSW graph fits in RAM; if <code>shared read</code> spikes into the thousands per query, quantize
                (<code>halfvec</code>/binary), shard by tenant, or add RAM; and if <code>Rows Removed by Filter</code> is
                high while fewer than 10 rows return, enable <code>SET LOCAL hnsw.iterative_scan = relaxed_order</code>{' '}
                and tune <code>hnsw.ef_search</code>. Finally, for streaming jobs, watch Flink&apos;s{' '}
                <code>checkpointAlignmentTime</code> and <code>outPoolUsage</code> to catch backpressure-stalled
                checkpoints early.
              </p>
            </>
          ),
        },
        {
          id: 'vector-search-interactive-lab',
          title: 'Interactive Lab: Vector ANN, Filtered Search & Hybrid RRF Simulator',
          subtitle:
            'Test HNSW vs. DiskANN vs. IVF-PQ RAM trade-offs, trigger the 0.5% Post-Filtering starvation bug, and watch Hybrid RRF rescue exact SKU queries.',
          tag: 'Interactive Lab',
          takeaway:
            'Switch between Post-Filter, Pre-Filter, and Inline Search across 0.5% and 30% selectivity, then toggle Hybrid RRF to rescue INV-90482 to rank #1.',
          visual: <VectorSearchLab />,
          notes: (
            <>
              <p>
                <strong>Guided Lab Experiments:</strong>
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — Post-Filtering Starvation:</strong> Keep <code>Post-Filter</code> and{' '}
                  <code>Sel: 0.5%</code> selected: observe <strong>0/10 hits</strong> despite DiskANN taking 4.9 ms!
                  Switch to <code>Pre-Filter</code> at <code>Sel: 30%</code> and watch P99 spike to <strong>420 ms</strong>;
                  switch to <code>Inline / Iterative</code> to restore 10/10 hits at low latency across both selectivities.
                </li>
                <li>
                  <strong>Experiment 2 — Quantization &amp; DiskANN RAM Cliff:</strong> Compare{' '}
                  <code>HNSW (float32 RAM)</code> (760 GB DRAM) against <code>DiskANN / Vamana (NVMe)</code> (16 GB DRAM)
                  and <code>IVF-PQ</code> (8 GB DRAM).
                </li>
                <li>
                  <strong>Experiment 3 — Hybrid BM25 + Vector RRF:</strong> Toggle{' '}
                  <code>Hybrid (BM25 + Vector RRF, k=60)</code> to promote <code>doc_904</code> (&quot;INV-90482&quot;)
                  immediately to Rank #1.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'vector-capstone-check',
          title: 'Chapter 11 Capstone Check: Multi-Tenant Billion-Scale AI RAG Architecture',
          tag: 'Capstone Check',
          visual: (
            <CheckQuestion
              scenario="A B2B SaaS platform indexes 200 million 1,536-d document embeddings across 10,000 customer tenants in a single global float32 HNSW index using post-filtering (WHERE tenant_id = $1). Three incidents occur simultaneously: (1) RAM bills exceed $18,000/month (>1.5 TB DRAM), (2) small tenants (0.01% of rows) get 0 search results, and (3) users searching exact invoice IDs like INV-90482 get irrelevant conceptual docs."
              prompt="Which architectural redesign solves ALL THREE production failures cleanly from first principles?"
              options={[
                {
                  id: 'a',
                  label: 'Replace HNSW with a standard PostgreSQL B+Tree on the 1,536-d vector column and increase efSearch to 10,000',
                  detail: 'B+Trees cannot index high-dimensional vectors due to the Curse of Dimensionality',
                },
                {
                  id: 'b',
                  label: 'Move to tenant-partitioned/inline-filtered DiskANN (Vamana on NVMe) or PQ/Binary-quantized indexes with float32 re-ranking to slash RAM 20–50× and eliminate post-filtering starvation, paired with BM25 + Vector Hybrid Search fused via Reciprocal Rank Fusion (RRF)',
                  detail: 'Directly fixes RAM cost (quantization/DiskANN), filter starvation (tenant partitioning/iterative search), and exact-ID recall (BM25 + RRF)',
                },
                {
                  id: 'c',
                  label: 'Keep global float32 HNSW with post-filtering, disable BM25, and increase embedding dimensions from 1,536 to 3,072',
                  detail: 'Doubles RAM bills to $36k/month while making both filter starvation and exact-ID recall worse!',
                },
                {
                  id: 'd',
                  label: 'Store vectors as raw JSON inside an uncompacted Hive S3 directory and run brute-force Spark jobs per user query',
                  detail: 'Multi-second batch scans cannot serve interactive RAG search',
                },
              ]}
              correctId="b"
              explanation="Every failure maps directly to a core Chapter 11 invariant: (1) 200M × 1,536-d float32 HNSW burns >1.5 TB RAM → PQ/Binary Quantization or NVMe DiskANN (Vamana) cuts RAM 20–50× while preserving recall via float32 re-ranking; (2) Post-filtering a global HNSW for a 0.01% tenant returns empty sets → tenant-partitioned namespaces or inline/iterative filtered search guarantees full top-k recall per tenant; (3) Dense vectors lose exact token precision on invoice SKUs → Hybrid BM25 + Dense Vector fused with Reciprocal Rank Fusion (RRF) captures both exact IDs and semantic intent!"
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing <strong>Chapter 11</strong>! Next, in{' '}
                <strong>Chapter 12 (Specialized Database Engines: Time-Series, Graph, Spatial, Embedded &amp;
                In-Memory Stores)</strong>, we conclude the 12-chapter Databases &amp; Storage Engines track by examining
                the specialized engines where general B+Trees and cloud lakehouses yield to Gorilla/Chimp TSDBs, Neo4j/Kùzu
                graphs, PostGIS GiST/S2/H3 spatial indexes, single-file SQLite WAL, and sub-millisecond Redis/Valkey
                event loops.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
