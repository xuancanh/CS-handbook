import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { LakehouseIcebergLab } from './labs/LakehouseIcebergLab';

function NextGenLakehouseAndAiSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Architectural comparison of S3 Manifest Chains in Iceberg v3, SQL-Native Metadata in DuckLake, and O(1) random row layout in Lance and Vortex streaming zero-copy to PyTorch and Ray GPU workers"
    >
      <defs>
        <marker id="lk10_arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Col 1: Iceberg v3 Manifest Chain */}
      <rect x="10" y="8" width="256" height="182" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="138" y="28" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. Apache Iceberg v3 (S3 Manifest Chain)
      </text>
      <text x="138" y="42" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Multi-engine standard · Multi-GET planning
      </text>
      {[
        { y: 52, t: 'REST Catalog CAS Pointer', bg: 'var(--accent-soft)', c: 'var(--accent)' },
        { y: 80, t: 'vN.metadata.json → Manifest List', bg: 'var(--bg-elevated)', c: 'var(--text)' },
        { y: 108, t: 'Manifest Avro → Parquet + Puffin DVs', bg: 'var(--bg-elevated)', c: 'var(--text)' },
      ].map((b) => (
        <g key={b.t}>
          <rect x="24" y={b.y} width="228" height="22" rx="4" fill={b.bg} stroke="var(--border)" />
          <text x="138" y={b.y + 14} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="600" fill={b.c}>
            {b.t}
          </text>
        </g>
      ))}
      <rect x="24" y="138" width="228" height="42" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="138" y="154" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--accent)">
        v3 Upgrades (2025):
      </text>
      <text x="138" y="169" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Deletion Vectors · Shredded VARIANT · _row_id
      </text>

      {/* Col 2: DuckLake SQL Metadata */}
      <rect x="282" y="8" width="256" height="182" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="410" y="28" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        2. DuckLake (SQL-Native Metadata)
      </text>
      <text x="410" y="42" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Replaces JSON/Avro trees with ACID SQL!
      </text>
      <rect x="296" y="52" width="228" height="46" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="410" y="70" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Postgres / DuckDB / SQLite Catalog
      </text>
      <text x="410" y="86" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Snapshots + File Stats + Small-Row Buffer
      </text>
      <rect x="296" y="106" width="228" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="122" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        1 ms SQL Plan → Bulk Parquet on S3
      </text>
      <rect x="296" y="138" width="228" height="42" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="410" y="154" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--purple)">
        Zero Manifest Bloat:
      </text>
      <text x="410" y="169" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Multi-table ACID commits &amp; micro-batch ingest
      </text>

      {/* Col 3: Lance / Vortex AI & GPU Streaming */}
      <rect x="554" y="8" width="256" height="182" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="682" y="28" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        3. Lance / Vortex → AI &amp; GPU Pipelines
      </text>
      <text x="682" y="42" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        O(1) random row layout · Zero-copy Arrow
      </text>
      <rect x="568" y="52" width="228" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="682" y="70" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--ok)">
        Lance O(1) Offset Index / Vortex SIMD
      </text>
      <text x="682" y="86" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        100× faster takes (no 128 MB decode!)
      </text>
      <path d="M 682 98 L 682 114" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#lk10_arr)" />
      <rect x="568" y="116" width="228" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="682" y="132" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Ray Data / PyTorch GPU Workers (DLPack)
      </text>
      <rect x="568" y="146" width="228" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="682" y="167" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Zero-copy Arrow streams straight to GPU HBM!
      </text>
    </svg>
  );
}

/* =========================
   Inline SVG Diagrams (10.1)
   ========================= */

function CoupledVsDecoupledSvg() {
  return (
    <svg
      viewBox="0 0 800 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of legacy coupled Shared-Nothing MPP warehouse versus cloud-native decoupled compute and object storage architecture"
    >
      {/* Left: Coupled Shared-Nothing MPP */}
      <rect x="8" y="8" width="378" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="197" y="29" textAnchor="middle" fontSize="11.8" fontWeight="750" fill="var(--danger)">
        Legacy Shared-Nothing MPP (Coupled)
      </text>
      <text x="197" y="44" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Teradata · Netezza · Classic Redshift (DC2/DS2)
      </text>

      {[0, 1, 2].map((i) => {
        const x = 26 + i * 118;
        return (
          <g key={i}>
            <rect x={x} y="56" width="104" height="100" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.3" />
            <text x={x + 52} y="73" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)" className="mono">
              Node {i + 1}
            </text>
            <rect x={x + 10} y="80" width="84" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
            <text x={x + 52} y="97" textAnchor="middle" fontSize="8.3" fontWeight="650" fill="var(--warn)">
              CPU + RAM (Idle!)
            </text>
            <rect x={x + 10} y="114" width="84" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
            <text x={x + 52} y="129" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
              Local Disk 95%
            </text>
            <text x={x + 52} y="141" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)" className="mono">
              Shard {i + 1}
            </text>
          </g>
        );
      })}

      <text x="197" y="177" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Need +100 TB cold data? Forced to buy idle CPUs &amp; reshuffle cluster!
      </text>
      <text x="197" y="194" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        BI dashboards &amp; ETL jobs fight over the exact same CPU/RAM pool
      </text>

      {/* Right: Decoupled Cloud-Native */}
      <rect x="410" y="8" width="382" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="601" y="29" textAnchor="middle" fontSize="11.8" fontWeight="750" fill="var(--ok)">
        Cloud-Native Decoupled Storage &amp; Compute
      </text>
      <text x="601" y="44" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Snowflake · BigQuery · Iceberg + Trino / Spark / DuckDB
      </text>

      {/* Independent Elastic Compute Clusters */}
      <rect x="428" y="56" width="106" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="481" y="74" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--accent)">
        BI Cluster (S)
      </text>
      <text x="481" y="89" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)" className="mono">
        2 nodes · Always On
      </text>

      <rect x="548" y="56" width="108" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="602" y="74" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--purple)">
        ETL Cluster (XL)
      </text>
      <text x="602" y="89" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)" className="mono">
        16 nodes · $0 idle
      </text>

      <rect x="670" y="56" width="106" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="723" y="74" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--teal)">
        ML Ad-Hoc (M)
      </text>
      <text x="723" y="89" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)" className="mono">
        Zero contention!
      </text>

      {/* Arrows down to Shared Object Storage */}
      {[481, 602, 723].map((cx) => (
        <g key={cx}>
          <line x1={cx} y1="100" x2={cx} y2="124" stroke="var(--ok)" strokeWidth="1.8" />
          <polygon points={`${cx},126 ${cx - 4},119 ${cx + 4},119`} fill="var(--ok)" />
        </g>
      ))}

      {/* Shared Object Storage */}
      <rect x="428" y="128" width="348" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="602" y="147" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        Shared Object Storage (S3 / GCS / Azure Blob)
      </text>
      <text x="602" y="164" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)" className="mono">
        11 nines · ~$23/TB/mo · Immutable Columnar Files
      </text>

      <text x="601" y="194" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--ok)">
        Scale compute &amp; storage independently · Zero-interference workload isolation
      </text>
    </svg>
  );
}

function SnowflakeArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Snowflake three-layer architecture: Cloud Services on FoundationDB, Elastic Virtual Warehouses with Consistent-Hash NVMe SSD caches, and Immutable S3 Micro-Partitions"
    >
      {/* Layer 1: Cloud Services */}
      <rect x="16" y="8" width="768" height="52" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="34" y="29" fontSize="11" fontWeight="750" fill="var(--purple)">
        1. Cloud Services Layer (Stateless Brain + FoundationDB Metadata)
      </text>
      <text x="34" y="47" fontSize="8.6" fill="var(--text-secondary)" className="mono">
        Auth / RBAC (Role-Based Access Control) · SQL Optimizer · ACID Txn Mgr · Min/Max Pruning · Zero-Copy Clones
      </text>

      {/* Arrows L1 -> L2 */}
      {[170, 400, 630].map((cx) => (
        <g key={cx}>
          <line x1={cx} y1="60" x2={cx} y2="78" stroke="var(--purple)" strokeWidth="1.6" />
          <polygon points={`${cx},80 ${cx - 4},73 ${cx + 4},73`} fill="var(--purple)" />
        </g>
      ))}

      {/* Layer 2: Virtual Warehouses */}
      <rect x="16" y="82" width="768" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="32" y="99" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        2. Query Processing Layer — Ephemeral Virtual Warehouses (Consistent Hashing by File ID → Warm NVMe Cache)
      </text>

      {[
        { x: 32, name: 'Node A (VW-1)', files: 'NVMe: [MP#1, MP#4]', color: 'var(--accent)' },
        { x: 222, name: 'Node B (VW-1)', files: 'NVMe: [MP#2, MP#5]', color: 'var(--accent)' },
        { x: 412, name: 'Node C (VW-1)', files: 'NVMe: [MP#3, MP#6]', color: 'var(--accent)' },
        { x: 602, name: 'VW-2 (Isolated ETL)', files: 'Independent SSD/CPU', color: 'var(--teal)' },
      ].map((n) => (
        <g key={n.name}>
          <rect x={n.x} y="108" width="170" height="38" rx="6" fill="var(--bg-elevated)" stroke={n.color} strokeWidth="1.4" />
          <text x={n.x + 85} y="124" textAnchor="middle" fontSize="9.1" fontWeight="700" fill={n.color}>
            {n.name}
          </text>
          <text x={n.x + 85} y="139" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)" className="mono">
            {n.files}
          </text>
        </g>
      ))}

      {/* Arrows L2 -> L3 */}
      {[117, 307, 497, 687].map((cx) => (
        <g key={cx}>
          <line x1={cx} y1="154" x2={cx} y2="172" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="3 2" />
          <polygon points={`${cx},174 ${cx - 4},167 ${cx + 4},167`} fill="var(--ok)" />
        </g>
      ))}

      {/* Layer 3: Immutable Micro-Partitions on S3 */}
      <rect x="16" y="176" width="768" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="34" y="195" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        3. Database Storage Layer — Immutable Columnar Micro-Partitions on S3/GCS (50–500 MB uncompressed)
      </text>
      <text x="34" y="211" fontSize="8.4" fill="var(--text-secondary)" className="mono">
        [MP#1: dt=Mar01] [MP#2: dt=Mar02] [MP#3: dt=Mar03] · Copy-on-Write updates enable instant Time Travel &amp; Zero-Copy Clones
      </text>
    </svg>
  );
}

function BigQueryDremelSvg() {
  return (
    <svg
      viewBox="0 0 800 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Google BigQuery and Dremel architecture separating Colossus Capacitor columnar storage, serverless compute slots, and disaggregated RAM Shuffle-as-a-Service over Jupiter Clos fabric"
    >
      {/* Left: Nested Shredding (2-level r and d) */}
      <rect x="8" y="8" width="318" height="196" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="167" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--purple)">
        Dremel 2-Level Columnar Shredding
      </text>
      <text x="167" y="41" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        items[] (depth 1) → tags[] (depth 2) encoded via (val, r, d)
      </text>

      <rect x="18" y="49" width="298" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="65" fontSize="8" fill="var(--text)" className="mono">
        {'Doc1: { items: [ {tags:["a","b"]}, {tags:[]} ] }'}
      </text>
      <text x="26" y="82" fontSize="8" fill="var(--text)" className="mono">
        {'Doc2: { items: [] }   (empty parent array!)'}
      </text>

      <rect x="18" y="101" width="298" height="94" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="167" y="117" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)" className="mono">
        Column: items.tags (max r=2, max d=2)
      </text>
      <text x="26" y="134" fontSize="8" fill="var(--text)" className="mono">
        &quot;a&quot;  | r=0 (new Doc1)    | d=2 (tags present)
      </text>
      <text x="26" y="150" fontSize="8" fill="var(--text)" className="mono">
        &quot;b&quot;  | r=2 (repeat tags) | d=2 (tags present)
      </text>
      <text x="26" y="166" fontSize="8" fill="var(--warn)" fontWeight="650" className="mono">
        NULL | r=1 (next item!)  | d=1 (tags=[] empty)
      </text>
      <text x="26" y="182" fontSize="8" fill="var(--danger)" fontWeight="650" className="mono">
        NULL | r=0 (new Doc2)    | d=0 (items=[] empty)
      </text>

      {/* Right: Disaggregated Shuffle */}
      <rect x="338" y="8" width="454" height="196" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="565" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--accent)">
        BigQuery Disaggregated Execution &amp; Shuffle-as-a-Service
      </text>
      <text x="565" y="41" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Jupiter Petabit Clos Fabric decouples Slots from Shuffle RAM &amp; Colossus Storage
      </text>

      {/* Stage 1 Slots */}
      <rect x="352" y="54" width="114" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="409" y="73" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Stage 1 Slots
      </text>
      <text x="409" y="88" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)" className="mono">
        Scan Capacitor
      </text>
      <text x="409" y="101" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Stateless · Elastic
      </text>

      {/* Arrow to Shuffle */}
      <line x1="466" y1="83" x2="496" y2="83" stroke="var(--teal)" strokeWidth="2" />
      <polygon points="498,83 491,79 491,87" fill="var(--teal)" />

      {/* Disaggregated RAM Shuffle */}
      <rect x="500" y="50" width="136" height="66" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="568" y="70" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--teal)">
        In-Memory Shuffle
      </text>
      <text x="568" y="86" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)" className="mono">
        Dedicated RAM Fleet
      </text>
      <text x="568" y="101" textAnchor="middle" fontSize="7.6" fill="var(--teal)" fontWeight="650">
        Survives Slot Preemption!
      </text>

      {/* Arrow to Stage 2 */}
      <line x1="636" y1="83" x2="664" y2="83" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="666,83 659,79 659,87" fill="var(--ok)" />

      {/* Stage 2 Slots */}
      <rect x="668" y="54" width="110" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="723" y="73" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Stage 2 Slots
      </text>
      <text x="723" y="88" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)" className="mono">
        Join / Aggregate
      </text>
      <text x="723" y="101" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Dynamic Repartition
      </text>

      {/* Bottom Colossus bar */}
      <rect x="352" y="138" width="426" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="565" y="158" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Colossus Distributed Filesystem (Capacitor Columnar Storage)
      </text>
      <text x="565" y="175" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)" className="mono">
        Non-blocking Clos network gives full any-to-any bandwidth across 10,000+ slots!
      </text>
    </svg>
  );
}

function DataSwampVsLakehouseSvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Schematic comparing raw Hive S3 directory LIST storms and partial writes versus Open Lakehouse atomic Catalog CAS manifest trees"
    >
      {/* Left: Raw S3 Hive Directory Swamp */}
      <rect x="8" y="8" width="380" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="198" y="27" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--danger)">
        Raw S3 Data Lake (Hive Directory Layout)
      </text>

      {/* Query planner firing LIST storm */}
      <rect x="22" y="40" width="96" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="70" y="56" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)" className="mono">
        Spark / Presto
      </text>
      <text x="70" y="69" textAnchor="middle" fontSize="7.3" fill="var(--danger)" className="mono">
        50,000 LISTs!
      </text>

      {/* LIST storm arrows */}
      {[52, 86, 120].map((ty, idx) => (
        <g key={ty}>
          <line x1="118" y1="58" x2="174" y2={ty} stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
          <polygon points={`176,${ty} 169,${ty - 3} 169,${ty + 3}`} fill="var(--danger)" />
          {idx === 1 && (
            <text x="145" y="75" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--danger)" className="mono">
              503!
            </text>
          )}
        </g>
      ))}

      {/* Hive tree boxes */}
      <rect x="178" y="38" width="196" height="30" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="186" y="52" fontSize="7.8" fontWeight="700" fill="var(--text)" className="mono">
        s3://lake/dt=2025-03-01/
      </text>
      <text x="186" y="63" fontSize="7.2" fill="var(--danger)" className="mono">
        part-01.parquet · part-02.tmp (CORRUPT!)
      </text>

      <rect x="178" y="74" width="196" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="186" y="88" fontSize="7.8" fontWeight="700" fill="var(--text)" className="mono">
        s3://lake/dt=2025-03-02/
      </text>
      <text x="186" y="99" fontSize="7.2" fill="var(--text-muted)" className="mono">
        50,000 sub-prefixes scanned linearly
      </text>

      <rect x="178" y="110" width="196" height="30" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="186" y="124" fontSize="7.8" fontWeight="700" fill="var(--warn)" className="mono">
        GDPR DELETE user=8842:
      </text>
      <text x="186" y="135" fontSize="7.2" fill="var(--text-secondary)">
        Non-atomic rewrite of 365 daily partitions!
      </text>

      <text x="198" y="160" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        No atomic commits · Readers see half-written files · Schema drift
      </text>
      <text x="198" y="175" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        S3 limits each prefix to 3,500 PUT/s &amp; 5,500 GET/s (HTTP 503 SlowDown)
      </text>

      {/* Right: Open Lakehouse Tree */}
      <rect x="410" y="8" width="382" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="601" y="27" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--ok)">
        Open Lakehouse (Catalog CAS + Metadata Tree)
      </text>

      <rect x="424" y="42" width="100" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="474" y="57" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)" className="mono">
        Catalog (CAS)
      </text>
      <text x="474" y="70" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)" className="mono">
        ptr → v42.json
      </text>

      <line x1="524" y1="60" x2="548" y2="60" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="550,60 543,56 543,64" fill="var(--ok)" />

      <rect x="552" y="42" width="104" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="604" y="57" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--purple)" className="mono">
        Manifest Tree
      </text>
      <text x="604" y="70" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)" className="mono">
        0 S3 LIST calls!
      </text>

      <line x1="656" y1="60" x2="680" y2="60" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="682,60 675,56 675,64" fill="var(--ok)" />

      <rect x="684" y="38" width="96" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="732" y="54" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)" className="mono">
        Open Parquet
      </text>
      <text x="732" y="66" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)" className="mono">
        + 4 KB Delete
      </text>
      <text x="732" y="76" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)" className="mono">
        Immutable S3
      </text>

      {/* Engine Consumers */}
      <rect x="424" y="96" width="356" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="602" y="114" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Multi-Engine Zero-Copy Interop on 1 S3 Table
      </text>
      <text x="602" y="130" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)" className="mono">
        Spark ETL · Trino SQL · Flink CDC · DuckDB · Snowflake / BigQuery
      </text>

      <text x="601" y="160" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        Serializable MVCC Snapshots · Time Travel · 4 KB MoR Deletes
      </text>
      <text x="601" y="175" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        1–2 metadata GETs prune 99% of files before opening a single Parquet footer!
      </text>
    </svg>
  );
}

function IcebergTreeSvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Apache Iceberg 4-layer metadata hierarchy showing Catalog CAS pointer, metadata.json, Manifest List level-1 pruning, Manifest Files level-2 zone map pruning, and Parquet files"
    >
      {/* Layer 1: Catalog */}
      <rect x="10" y="18" width="132" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="76" y="36" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--accent)">
        1. Catalog (CAS)
      </text>
      <text x="76" y="52" textAnchor="middle" fontSize="7.8" fill="var(--text)" className="mono">
        prod.orders
      </text>
      <text x="76" y="66" textAnchor="middle" fontSize="7.6" fill="var(--accent)" className="mono">
        v41 → v42 (CAS)
      </text>
      <text x="76" y="81" textAnchor="middle" fontSize="7.1" fill="var(--text-muted)">
        1 atomic table ptr
      </text>

      <line x1="142" y1="54" x2="168" y2="54" stroke="var(--purple)" strokeWidth="1.8" />
      <polygon points="170,54 163,50 163,58" fill="var(--purple)" />

      {/* Layer 2: Metadata JSON */}
      <rect x="172" y="18" width="146" height="72" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="245" y="36" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--purple)">
        2. Metadata JSON
      </text>
      <text x="245" y="52" textAnchor="middle" fontSize="7.6" fill="var(--text)" className="mono">
        v42.metadata.json
      </text>
      <text x="245" y="66" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Column IDs · Partition Spec
      </text>
      <text x="245" y="81" textAnchor="middle" fontSize="7.3" fill="var(--purple)" className="mono">
        HEAD → Snapshot S42
      </text>

      <line x1="318" y1="54" x2="344" y2="54" stroke="var(--teal)" strokeWidth="1.8" />
      <polygon points="346,54 339,50 339,58" fill="var(--teal)" />

      {/* Layer 3: Manifest List (Avro) */}
      <rect x="348" y="18" width="144" height="72" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="420" y="36" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--teal)">
        3. Manifest List
      </text>
      <text x="420" y="52" textAnchor="middle" fontSize="7.6" fill="var(--text)" className="mono">
        snap-42.avro
      </text>
      <text x="420" y="66" textAnchor="middle" fontSize="7.3" fill="var(--teal)" fontWeight="700">
        L1 Partition Pruning:
      </text>
      <text x="420" y="80" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)" className="mono">
        Skip M1 [Jan..Feb]!
      </text>

      {/* Arrows L3 -> L4 */}
      <line x1="492" y1="40" x2="522" y2="34" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="492" y1="68" x2="522" y2="96" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="524,97 516,95 520,89" fill="var(--ok)" />

      {/* Layer 4: Manifest Files (Avro) */}
      <rect x="526" y="12" width="128" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 2" opacity="0.55" />
      <text x="590" y="29" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text-muted)" className="mono">
        M1.avro (PRUNED)
      </text>
      <text x="590" y="44" textAnchor="middle" fontSize="7.2" fill="var(--text-faint)" className="mono">
        dt: 2025-01..02
      </text>

      <rect x="526" y="70" width="128" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="590" y="87" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--ok)" className="mono">
        M2.avro (READ)
      </text>
      <text x="590" y="101" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)" className="mono">
        dt: 2025-03
      </text>
      <text x="590" y="116" textAnchor="middle" fontSize="7.1" fill="var(--ok)" fontWeight="700">
        L2 Col Min/Max Pruning
      </text>

      {/* Arrows L4 -> Parquet */}
      <line x1="654" y1="88" x2="682" y2="60" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="654" y1="108" x2="682" y2="118" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="684,119 676,120 679,113" fill="var(--ok)" />

      {/* Layer 5: Parquet files */}
      <rect x="686" y="34" width="104" height="44" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 2" opacity="0.55" />
      <text x="738" y="51" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)" className="mono">
        F3.parquet
      </text>
      <text x="738" y="65" textAnchor="middle" fontSize="7.1" fill="var(--text-faint)" className="mono">
        SKIP: max=$500
      </text>

      <rect x="686" y="92" width="104" height="48" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="738" y="110" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--ok)" className="mono">
        F4.parquet
      </text>
      <text x="738" y="124" textAnchor="middle" fontSize="7.1" fill="var(--ok)" fontWeight="700" className="mono">
        S3 GET ($501..1250)
      </text>

      {/* Footer note */}
      <rect x="10" y="146" width="780" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="400" y="164" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        <tspan fontWeight="700" fill="var(--teal)">Why Apache Avro for Manifests?</tspan> Avro is a compact row-oriented binary format with embedded schema — ideal for fast
      </text>
      <text x="400" y="179" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        sequential full-file reads during query planning (unlike verbose JSON or columnar Parquet footer overhead on tiny files).
      </text>
    </svg>
  );
}

function CowVsMorSvg() {
  return (
    <svg
      viewBox="0 0 800 132"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Copy-on-Write full file rewrite versus Merge-on-Read Positional Delete, Equality Delete, and Iceberg v3 Puffin Deletion Vector Roaring Bitmap"
    >
      {/* 1. CoW */}
      <rect x="8" y="8" width="186" height="116" rx="7" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="101" y="25" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--accent)">
        Copy-on-Write (CoW)
      </text>
      <rect x="20" y="34" width="162" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="101" y="49" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)" className="mono">
        Old F4.parquet (128 MB)
      </text>
      <text x="101" y="70" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">
        ↓ Rewrites 128 MB for 1 row!
      </text>
      <rect x="20" y="78" width="162" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="101" y="94" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--accent)" className="mono">
        F4_v2.parquet (128 MB)
      </text>
      <text x="101" y="107" textAnchor="middle" fontSize="7.1" fill="var(--ok)">
        0% read overhead
      </text>

      {/* 2. Positional Delete */}
      <rect x="206" y="8" width="186" height="116" rx="7" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="299" y="25" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--purple)">
        MoR: Positional Delete
      </text>
      <rect x="218" y="34" width="162" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="299" y="49" textAnchor="middle" fontSize="7.5" fill="var(--text)" className="mono">
        F4.parquet (Untouched!)
      </text>
      <rect x="218" y="64" width="162" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="299" y="79" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--danger)" className="mono">
        + D1: (F4.parquet, pos=419021)
      </text>
      <text x="299" y="104" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        4 KB write · Reader does
      </text>
      <text x="299" y="115" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        sorted merge-skip on scan
      </text>

      {/* 3. Equality Delete */}
      <rect x="404" y="8" width="186" height="116" rx="7" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="497" y="25" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--warn)">
        MoR: Equality Delete
      </text>
      <rect x="416" y="34" width="162" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="497" y="49" textAnchor="middle" fontSize="7.5" fill="var(--text)" className="mono">
        F1..F4 (No write-time lookup!)
      </text>
      <rect x="416" y="64" width="162" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="497" y="79" textAnchor="middle" fontSize="7.3" fontWeight="700" fill="var(--warn)" className="mono">
        + EqDel: (user_id = 8842)
      </text>
      <text x="497" y="104" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Zero-read streaming CDC ·
      </text>
      <text x="497" y="115" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Reader probes hash anti-join
      </text>

      {/* 4. Iceberg v3 / Delta Deletion Vector */}
      <rect x="602" y="8" width="190" height="116" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="697" y="25" textAnchor="middle" fontSize="9.1" fontWeight="750" fill="var(--ok)">
        v3 / Delta Deletion Vector
      </text>
      <rect x="614" y="34" width="166" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="697" y="49" textAnchor="middle" fontSize="7.5" fill="var(--text)" className="mono">
        F4.parquet (Untouched!)
      </text>
      <rect x="614" y="64" width="166" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="697" y="79" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--ok)" className="mono">
        Puffin Roaring Bitmap [0010…1]
      </text>
      <text x="697" y="104" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        1 compressed bitmap per file
      </text>
      <text x="697" y="115" textAnchor="middle" fontSize="7.2" fill="var(--ok)" fontWeight="650">
        O(1) SIMD bitmask on scan!
      </text>
    </svg>
  );
}

function ZOrderClusteringSvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 1D lexicographic sorting versus worked 4x4 2-bit Morton Z-Order bit-interleaving clustering for multi-column Parquet file skipping"
    >
      {/* Left: 1D Sort */}
      <rect x="8" y="8" width="352" height="182" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="184" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--warn)">
        1D Sort by (date, tenant_id)
      </text>
      <text x="184" y="42" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Query: WHERE tid = 3 → scans ALL 4 files!
      </text>

      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <rect x="24" y={52 + row * 26} width="320" height="21" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
          <text x="34" y={66 + row * 26} fontSize="8" fontWeight="700" fill="var(--danger)" className="mono">
            File {row + 1}: dt={row} · tid:[0..3] (HIT!)
          </text>
        </g>
      ))}
      <text x="184" y="170" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Only leading sort key (dt) gets tight min/max zone maps.
      </text>
      <text x="184" y="182" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Secondary column tid spans [0..3] in every single file.
      </text>

      {/* Right: 2D Worked 4x4 Morton Z-Order */}
      <rect x="372" y="8" width="420" height="182" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="582" y="27" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        2D Z-Order (Morton) Bit-Interleaving: 4×4 Worked Grid
      </text>
      <text x="582" y="42" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)" className="mono">
        Bits z=(dt₁,tid₁,dt₀,tid₀): (dt=2 [10₂], tid=3 [11₂]) → 1101₂ = 13
      </text>

      {/* 4x4 Grid (cells 0..15) */}
      <text x="415" y="61" fontSize="7.3" fill="var(--text-muted)" className="mono">dt\tid</text>
      {[0, 1, 2, 3].map((c) => (
        <text key={c} x={456 + c * 32} y="61" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--text-secondary)" className="mono">
          {c}({c.toString(2).padStart(2, '0')})
        </text>
      ))}
      {[0, 1, 2, 3].map((r) => (
        <text key={r} x="434" y={79 + r * 24} textAnchor="end" fontSize="7.4" fontWeight="700" fill="var(--text-secondary)" className="mono">
          {r}({r.toString(2).padStart(2, '0')})
        </text>
      ))}
      {[
        [0, 1, 4, 5],
        [2, 3, 6, 7],
        [8, 9, 12, 13],
        [10, 11, 14, 15],
      ].map((rowVals, r) =>
        rowVals.map((z, c) => {
          const isMatch = c === 3;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={441 + c * 32}
                y={66 + r * 24}
                width="30"
                height="21"
                rx="3"
                fill={z === 13 ? 'var(--accent-soft)' : isMatch ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                stroke={z === 13 ? 'var(--accent)' : isMatch ? 'var(--ok)' : 'var(--border)'}
                strokeWidth={z === 13 ? 1.7 : 1}
              />
              <text
                x={456 + c * 32}
                y={80 + r * 24}
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fill={z === 13 ? 'var(--accent)' : isMatch ? 'var(--ok)' : 'var(--text-muted)'}
                className="mono"
              >
                {z}
              </text>
            </g>
          );
        })
      )}

      {/* Z-curve trace overlay on top-left quadrant (0->1->2->3) */}
      <polyline
        points="456,76 488,76 456,100 488,100"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.6"
        strokeDasharray="2 2"
      />

      {/* Right legend boxes */}
      <rect x="580" y="66" width="198" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="679" y="83" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text-muted)" className="mono">
        Files A,C (z=0..3, 8..11): SKIP!
      </text>
      <text x="679" y="98" textAnchor="middle" fontSize="7.3" fill="var(--text-faint)" className="mono">
        tid ∈ [0..1] → pruned by zone map!
      </text>

      <rect x="580" y="116" width="198" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="679" y="133" textAnchor="middle" fontSize="8" fontWeight="750" fill="var(--ok)" className="mono">
        Files B,D (z=4..7, 12..15): SCAN!
      </text>
      <text x="679" y="148" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)" className="mono">
        tid=3 hits only 50% (95% at 1K files!)
      </text>

      <text x="582" y="178" textAnchor="middle" fontSize="7.4" fontWeight="650" fill="var(--ok)">
        Hilbert curves eliminate Morton&apos;s diagonal Z-jumps (e.g., 3→4, 7→8) for tighter 2D locality!
      </text>
    </svg>
  );
}

/* =========================
   Topic 11.1 Export
   ========================= */

export const warehousesAndLakehousesTopic: Topic = {
  id: 'cloud-warehouses-and-open-lakehouses',
  number: '11.1',
  title: 'Cloud Data Warehouses & Open Lakehouse Table Formats',
  summary:
    'From coupled Shared-Nothing MPP warehouses to cloud-native decoupled compute & object storage: Snowflake micro-partitions & Virtual Warehouses, Google BigQuery/Dremel nested shredding & Shuffle-as-a-Service, ClickHouse MergeTree & DuckDB, why raw S3 Data Lakes devolved into Data Swamps, Apache Iceberg ACID internals (CoW vs. MoR, Hidden Partitioning, interactive simulator), Z-Order/Liquid Clustering, and S3 storage economics.',
  status: 'ready',
  sections: [
    /* -------------------------
       Section 11.1.1 — Concept
       ------------------------- */
    {
      id: 'cloud-data-warehouses-and-realtime-olap',
      number: '11.1.1',
      title: 'Cloud-Native Data Warehouses & Real-Time OLAP',
      depth: 'concept',
      summary:
        'Why coupled MPP clusters failed cloud economics, how Snowflake and BigQuery decoupled compute, shuffle, and columnar object storage, and where ClickHouse MergeTree and single-node DuckDB dominate.',
      prerequisites: [
        'Chapter 3: PAX columnar-within-page layout & NVMe SSD latency',
        'Chapter 5: Columnar storage (Parquet), RLE/dictionary compression, min/max zone maps, LSM-Trees',
        'Chapter 8: Vectorized SIMD execution, Grace Hash Join, Morsel-Driven Parallelism',
        'Chapter 10: Consistent hashing, FoundationDB, Shared-Nothing vs. Disaggregated Storage architectures',
      ],
      terms: [
        'MPP data warehouse',
        'decoupled storage and compute',
        'Snowflake Virtual Warehouse',
        'micro-partition',
        'consistent hashing SSD cache',
        'Zero-Copy Cloning',
        'Time Travel',
        'BigQuery',
        'Dremel',
        'Capacitor',
        'definition and repetition levels',
        'Shuffle-as-a-Service',
        'ClickHouse MergeTree',
        'sparse primary index',
        'DuckDB',
      ],
      slides: [
        {
          id: 'shared-nothing-to-decoupled',
          title: 'From Coupled Shared-Nothing MPP to Decoupled Cloud Storage',
          subtitle:
            'Legacy on-premises warehouses bolted local disks directly to CPUs — forcing teams to buy idle compute just to store cold petabytes.',
          tag: 'Evolution',
          fragments: 2,
          takeaway:
            'Decoupling ephemeral compute from durable S3/GCS object storage (~$23/TB/mo, 11 nines) broke the rigid CPU-to-storage ratio forever.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CoupledVsDecoupledSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">1. Coupled Capacity Trap</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In classic <strong>OLAP (Online Analytical Processing)</strong> appliances using{' '}
                      <strong>MPP (Massively Parallel Processing)</strong> (Teradata, Netezza, Redshift classic), each
                      node owns fixed local disk shards. Doubling cold history doubles your CPU bill!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">2. Workload Interference</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A heavy nightly <strong>ETL (Extract, Transform, Load)</strong> backfill saturates local disk IOPS and CPU, starving executive <strong>BI (Business Intelligence)</strong> dashboards and <strong>ML (Machine Learning)</strong> jobs sharing the same cluster.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">3. Cloud Object Storage Shift</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Object Storage</strong> — <strong>S3 (Amazon Simple Storage Service)</strong> and{' '}
                      <strong>GCS (Google Cloud Storage)</strong> — offers elastic exabyte capacity, 99.999999999% durability, and huge aggregate read bandwidth across stateless compute fleets.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Key Trade-off:</strong> Object storage has high per-request latency (30–80 ms <strong>TTFB — Time To First Byte</strong>) and is <em>immutable</em> (no in-place byte overwrites) — so cloud warehouses rely on large columnar blobs, aggressive metadata pruning, and local <strong>NVMe SSD (Non-Volatile Memory Express Solid-State Drive)</strong> caching.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Data Warehouse</strong> is an analytical database optimized for <strong>OLAP</strong>{' '}
                (Online Analytical Processing): scanning billions of historical rows across a few columns to compute
                aggregations, window functions, and multi-way star-schema joins. For thirty years, warehouses scaled via{' '}
                <strong>Shared-Nothing MPP</strong>: partitioning tables across <MathFormula tex="N" /> server nodes,
                each pairing CPUs, RAM, and local disks.
              </p>
              <p>
                In the cloud, Shared-Nothing MPP hit three operational walls: (1) <strong>storage-compute coupling</strong>{' '}
                (enterprises keep 7 years of compliance data that is rarely queried, yet paid 24/7 for attached CPUs),
                (2) <strong>painful cluster resizes</strong> (adding nodes required copying terabytes across the network
                to re-hash shards), and (3) <strong>bursty concurrency</strong> (Monday 9 AM dashboard spikes needed
                10× the compute of Sunday 3 AM).
              </p>
              <Callout kind="invariant" title="Cloud-Native Elasticity Principle">
                Because S3/GCS replicates data across multiple availability zones transparently at ~$23/TB/month, compute
                nodes become completely disposable. You can spin up a 64-node cluster for a 90-second petabyte backfill
                and suspend it to $0/hr the moment the query completes.
              </Callout>
            </>
          ),
          terms: ['MPP data warehouse', 'decoupled storage and compute'],
        },
        {
          id: 'snowflake-three-layer-architecture',
          title: 'Snowflake Architecture: Three Decoupled Layers',
          subtitle:
            'Dageville et al. (SIGMOD 2016) pioneered the multi-cluster shared-data cloud warehouse: stateless brain, elastic NVMe-cached compute, and immutable S3 micro-partitions.',
          tag: 'Snowflake',
          fragments: 2,
          takeaway:
            'Consistent hashing by file ID keeps Virtual Warehouse NVMe SSD caches warm across scale-out, while immutable micro-partitions make Zero-Copy Cloning and Time Travel O(1) metadata ops.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SnowflakeArchitectureSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Consistent-Hash NVMe SSD Cache</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      S3 reads cost 30–80 ms, so each <strong>Virtual Warehouse (VW)</strong> node caches hot columnar
                      headers &amp; stripes on local NVMe SSD. The scheduler assigns micro-partitions to nodes via{' '}
                      <strong>consistent hashing on file ID</strong> — if a node is added or fails, only{' '}
                      <MathFormula tex="1/N" /> of cached files remap!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Zero-Copy Cloning &amp; Time Travel</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Because <strong>Micro-Partitions</strong> (50–500 MB uncompressed columnar PAX blobs) are{' '}
                      <em>immutable</em>, <code>CREATE TABLE dev CLONE prod</code> merely copies metadata pointers in
                      FoundationDB (&lt;1 s, $0 storage!). Old micro-partitions stay on S3 for 1–90 days for instant{' '}
                      <code>AT (TIMESTAMP =&gt; ...)</code> <strong>Time Travel</strong>.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Cloud Services Brain:</strong> Manages <strong>ACID (Atomicity, Consistency, Isolation, Durability)</strong> transactions and stores per-micro-partition min/max/<strong>NDV (Number of Distinct Values)</strong> metadata in a distributed transactional KV store (FoundationDB), pruning 99%+ of S3 files before a single compute node wakes up!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Snowflake (Dageville et al., SIGMOD 2016) introduced the canonical three-tier cloud warehouse blueprint:
              </p>
              <ul>
                <li>
                  <strong>Database Storage Layer:</strong> Tables are automatically sliced into{' '}
                  <strong>Micro-Partitions</strong> (50–500 MB uncompressed, ~16 MB compressed in Snowflake&apos;s PAX-style
                  columnar format) stored as immutable objects in S3/GCS/Azure Blob. Each micro-partition stores a footer
                  plus metadata headers (min/max values, distinct counts, NULL counts per column) synced to Cloud Services.
                </li>
                <li>
                  <strong>Virtual Warehouses (Compute Layer):</strong> Independent MPP clusters (XS = 1 node up to 6XL = 512
                  nodes) that share read/write access to the exact same S3 tables with <em>zero</em> CPU/RAM interference.
                  Work stealing handles straggler skew dynamically during scans.
                </li>
                <li>
                  <strong>Cloud Services Layer:</strong> Multi-tenant stateless services handling authentication, SQL
                  parsing, cost-based optimization, ACID snapshot isolation, and metadata persistence (backed by{' '}
                  <strong>FoundationDB</strong> from Ch. 10).
                </li>
              </ul>
              <Callout kind="production" title="Why Consistent Hashing Matters on S3 Warehouses">
                If you round-robin assign 10,000 micro-partitions across 8 nodes, adding a 9th node shifts almost every
                modulo assignment (<code>file_id % 9 != file_id % 8</code>), causing an 89% NVMe cache miss storm against
                S3. Consistent hashing moves only ~1/9th of assignments, preserving warm SSD hit rates.
              </Callout>
            </>
          ),
          terms: [
            'Snowflake Virtual Warehouse',
            'micro-partition',
            'consistent hashing SSD cache',
            'Zero-Copy Cloning',
            'Time Travel',
          ],
          references: [
            {
              label: 'The Snowflake Elastic Data Warehouse',
              authors: 'Benoit Dageville, Thierry Cruanes, Marcin Zukowski, et al.',
              venue: 'ACM SIGMOD',
              year: 2016,
              note: 'Canonical 3-layer cloud warehouse paper: micro-partitions, Virtual Warehouses, consistent-hash SSD caching.',
            },
          ],
        },
        {
          id: 'bigquery-dremel-disaggregated',
          title: 'Google BigQuery & Dremel: Nested Shredding & Disaggregated Shuffle',
          subtitle:
            'Melnik et al. (VLDB 2010, PVLDB 2020) pushed disaggregation even further: serverless slots, columnar nested records, and RAM Shuffle-as-a-Service.',
          tag: 'BigQuery / Dremel',
          fragments: 2,
          takeaway:
            'Dremel shreds nested JSON/Protobuf into columnar stripes via (Repetition, Definition) levels, while Disaggregated RAM Shuffle decouples fault tolerance from compute slots.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BigQueryDremelSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">Nested Columnar Shredding (Capacitor / Parquet)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Every nested leaf value stores two tiny integers alongside it: <strong>Repetition Level (<MathFormula tex="r" />)</strong>{' '}
                      (which repeated ancestor field just started a new entry) and <strong>Definition Level (<MathFormula tex="d" />)</strong>{' '}
                      (how many optional ancestors are non-NULL). This exact algorithm became <strong>Apache Parquet</strong>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">Disaggregated Shuffle-as-a-Service</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Instead of shuffling join data on compute-node local disks, BigQuery writes intermediate shuffle
                      partitions into a dedicated <strong>in-memory Shuffle Tier</strong> over Google&apos;s Jupiter{' '}
                      <strong>Clos fabric</strong> (a non-blocking multi-stage Fat-Tree network giving full any-to-any
                      rack bandwidth) — letting 10,000+ serverless <strong>Slots</strong> autoscale or preempt mid-query!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Dynamic Query Re-Planning:</strong> Because the Shuffle Tier observes exact intermediate byte counts between stages, BigQuery dynamically adjusts downstream parallelism and detects skew before Stage 2 even launches.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                While Snowflake exposes explicit Virtual Warehouses that you size and scale, <strong>Google BigQuery</strong>{' '}
                (built on the <strong>Dremel</strong> query engine, Melnik et al. VLDB 2010 &amp; PVLDB 2020) abstracts
                compute completely into a shared multi-tenant pool of <strong>Slots</strong> (virtual CPU + RAM units)
                backed by Google&apos;s distributed filesystem <strong>Colossus</strong> and columnar format{' '}
                <strong>Capacitor</strong>.
              </p>
              <p>
                <strong>Why Nested Shredding Changed Analytics:</strong> Real-world web/event telemetry is deeply nested
                (an <code>Order</code> contains an array of <code>LineItems</code>, each with optional <code>PromoCodes</code>).
                Flattening nested structures into normalized tables forces expensive joins; storing raw JSON blobs destroys
                columnar compression and requires parsing every field. Dremel&apos;s{' '}
                <strong>Definition and Repetition Level</strong> encoding shreds every nested leaf field into its own
                contiguous column stripe—so summing <code>items.price</code> reads <em>only</em> the <code>price</code>{' '}
                column while still preserving exact parent-child nesting when reconstructed.
              </p>
              <Callout kind="research" title="Dremel 2010 vs. Dremel 2020 (PVLDB)">
                Original Dremel (2010) used fixed multi-level serving trees that excelled at scans/aggregates but struggled
                with huge joins. Modern BigQuery (Melnik et al., PVLDB 2020) replaced fixed trees with a general DAG engine
                connected by <strong>Disaggregated In-Memory Shuffle</strong> over the Jupiter petabit fabric—unlocking
                petabyte joins and dynamic mid-query repartitioning.
              </Callout>
            </>
          ),
          terms: ['BigQuery', 'Dremel', 'Capacitor', 'definition and repetition levels', 'Shuffle-as-a-Service'],
          references: [
            {
              label: 'Dremel: Interactive Analysis of Web-Scale Datasets',
              authors: 'Sergey Melnik, Andrey Gubarev, Jing Jing Long, et al.',
              venue: 'VLDB',
              year: 2010,
              note: 'Introduced nested columnar shredding with repetition/definition levels (the blueprint for Apache Parquet).',
            },
            {
              label: 'Dremel: A Decade of Interactive SQL Analysis at Web Scale',
              authors: 'Sergey Melnik, Andrey Gubarev, Jing Jing Long, et al.',
              venue: 'PVLDB',
              year: 2020,
              note: 'Evolution to Capacitor storage, disaggregated RAM Shuffle-as-a-Service, and dynamic query execution.',
            },
          ],
        },
        {
          id: 'realtime-olap-clickhouse-duckdb',
          title: 'Real-Time OLAP & "Big Data Is Dead": ClickHouse, Pinot & DuckDB',
          subtitle:
            'Cloud warehouses take 1–5 seconds per query — too slow for user-facing 50 ms dashboards and overkill for the 95% of datasets under 1 TB.',
          tag: 'Real-Time & Single-Node',
          fragments: 2,
          takeaway:
            'ClickHouse MergeTree delivers sub-100 ms OLAP via sorted LSM columnar parts & sparse indexes; DuckDB crushes sub-terabyte analytics on 1 node with zero cluster overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>ClickHouse MergeTree</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      LSM-inspired immutable sorted columnar <strong>Parts</strong>. A <strong>Sparse Primary Index</strong>{' '}
                      stores <strong>1 key per 8,192 rows</strong> (1 granule, ~20 MB RAM for 10B rows!), binary-searching
                      into <code>.mrk2</code> marks → <code>.bin</code> compressed blocks.{' '}
                      <strong>Batch writes:</strong> unbatched single-row inserts trigger{' '}
                      <code>Too many parts (Code: 252)</code> unless <code>async_insert = 1</code>!
                    </div>
                </div>
                <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Apache Pinot &amp; StarRocks</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Built for <strong>high-QPS user-facing analytics</strong> (10,000+ QPS at &lt;50 ms P99, e.g., Uber
                    Eats merchant dashboards). Combine Kafka ingestion with <strong>inverted indexes</strong>{' '}
                    (term-to-row-ID posting bitmaps), <strong>Star-Tree pre-aggregations</strong> (hybrid materialized
                    rollup trees), and local NVMe segments.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>DuckDB ("Big Data Is Dead")</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Embedded in-process OLAP engine (like SQLite for analytics). Modern single cloud nodes pack{' '}
                    <strong>128 cores, 1 TB RAM &amp; 10 GB/s NVMe</strong>. Using vectorized SIMD + morsel-driven
                    parallelism (Ch. 8), DuckDB scans 100 GB Parquet in seconds with <strong>zero network shuffle</strong>!
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <MetricChart
                  title="Typical Query Startup + P50 Latency (Selective 100 GB Analytical Dashboard Query)"
                  defaultScale="log"
                  items={[
                    { label: 'Apache Pinot / StarRocks', sublabel: 'Pre-indexed NVMe real-time OLAP', value: 35, displayValue: '35 ms', tone: 'teal' },
                    { label: 'ClickHouse MergeTree', sublabel: 'Sparse granule index + SIMD scan', value: 85, displayValue: '85 ms', tone: 'warn' },
                    { label: 'DuckDB (Single Node)', sublabel: 'In-process NVMe/Parquet, zero RPC', value: 420, displayValue: '420 ms', tone: 'ok' },
                    { label: 'Snowflake / BigQuery', sublabel: 'Cloud metadata + distributed dispatch', value: 1800, displayValue: '1,800 ms', tone: 'accent' },
                  ]}
                  footnote="Approximate latency regimes for selective indexed/pruned queries; Snowflake & BigQuery win when scanning 10–500 TB across hundreds of nodes."
                />
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Staff Engineer Rule of Thumb:</strong> Don&apos;t pay distributed shuffle and cloud coordinator overhead for a 50 GB table! Scale <em>up</em> (DuckDB / ClickHouse) before scaling <em>out</em> (Snowflake / Spark / Trino).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Cloud data warehouses like Snowflake and BigQuery optimize for <strong>throughput on multi-terabyte queries</strong>,
                not sub-100 ms P99 latency at 5,000 concurrent QPS. Their distributed query planner, metadata lookups, and
                S3 cold-read tail latencies impose a ~500 ms–2 s floor.
              </p>
              <p>
                <strong>ClickHouse MergeTree Internals:</strong> Borrowing the append-only immutability of LSM-Trees (Ch. 5)
                and pairing it with columnar storage, every batch insert writes a sorted columnar <em>Part</em>. Instead
                of indexing every row (which would consume tens of gigabytes of RAM like a B+Tree), ClickHouse creates a{' '}
                <strong>Sparse Primary Index</strong> recording only the primary-key tuple at the start of every 8,192-row{' '}
                <em>granule</em>. Binary searching the tiny RAM index locates exact byte offsets inside compressed column
                files (<code>.mrk2</code> marks → <code>.bin</code> blocks).
              </p>
              <Callout kind="pitfall" title="ClickHouse 'Too Many Parts' (Code: 252) Write-Rejection Cliff">
                Every <code>INSERT</code> creates a brand-new immutable part directory on disk. Sending unbatched
                1-row HTTP inserts at 500 QPS outpaces background merges, hits{' '}
                <code>parts_to_throw_insert</code> (default 300 active parts per partition), and hard-rejects all
                writes with <code>DB::Exception: Too many parts (Code: 252)</code>! Always batch inserts
                (10k–100k rows) or enable server-side buffering with <code>async_insert = 1</code> and{' '}
                <code>wait_for_async_insert = 1</code>.
              </Callout>
              <Callout kind="pitfall" title="ClickHouse ReplacingMergeTree Eventual Deduplication Trap">
                <code>ReplacingMergeTree</code> only deduplicates duplicate primary keys asynchronously when background
                compaction merges parts! If your SQL query omits the <code>FINAL</code> modifier (or an explicit{' '}
                <code>argMax()</code>), readers will temporarily observe duplicate versions of updated rows.
              </Callout>
              <Callout kind="invariant" title="OLAP Schema Modeling: Star Schema vs. Wide Denormalized Tables">
                Cloud warehouses (Snowflake/BigQuery) handle <strong>Star Schemas</strong> (one huge <code>Fact</code>{' '}
                event table joined to small <code>Dimension</code> tables via Broadcast Hash Joins) cleanly. By contrast,
                real-time OLAP engines (ClickHouse/Pinot) penalize multi-node distributed joins, favoring{' '}
                <strong>Wide Denormalized Tables</strong> (pre-joining dimensions at Kafka/Flink ingestion time so queries
                hit 1 local columnar scan).
              </Callout>
            </>
          ),
          terms: ['ClickHouse MergeTree', 'sparse primary index', 'DuckDB'],
        },
        {
          id: 'warehouse-tradeoffs-comparison',
          title: 'Architectural Matrix: Choosing the Right Analytical Engine',
          subtitle:
            'Every analytical engine optimizes a different corner of Latency, Concurrency (QPS), Working-Set Scale, and Storage Ownership.',
          tag: 'Synthesis',
          fragments: 2,
          takeaway:
            'Match the engine to the bottleneck: DuckDB for <1 TB single-node speed, ClickHouse/Pinot for <100 ms high-QPS dashboards, Snowflake/BigQuery for petabyte enterprise BI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem', overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>Engine</th>
                      <th>Storage Format</th>
                      <th>Compute / Shuffle</th>
                      <th>Latency / QPS Sweet Spot</th>
                      <th>Primary Limitation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Snowflake</td>
                      <td>Proprietary Micro-Partitions (S3) + Iceberg</td>
                      <td>Elastic VWs + Consistent-Hash SSD Cache</td>
                      <td>1–30 s · Multi-cluster BI/ETL</td>
                      <td>Credit cost on high-QPS tiny queries</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>BigQuery</td>
                      <td>Colossus Capacitor (nested columnar)</td>
                      <td>Serverless Slots + RAM Shuffle Tier</td>
                      <td>1–60 s · Ad-hoc PB scans</td>
                      <td>High per-TB scan cost if unclustered</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>ClickHouse</td>
                      <td>MergeTree sorted columnar parts (NVMe/S3)</td>
                      <td>Shared-Nothing / SharedMergeTree (S3-backed Cloud)</td>
                      <td>10–200 ms · Logs &amp; Real-Time OLAP</td>
                      <td>Weak large distributed joins / ACID updates</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>DuckDB</td>
                      <td>In-process columnar / Direct Parquet &amp; Iceberg</td>
                      <td>Single-node Vectorized Morsel-Driven</td>
                      <td>5 ms–5 s · Working set &lt;1 TB</td>
                      <td>Bounded by 1 machine&apos;s NVMe/RAM/CPU</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">Why Vendor Lock-In Sparked the Lakehouse</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Proprietary cloud warehouses keep data inside closed formats (Snowflake micro-partitions, BigQuery
                      Capacitor). Running PyTorch ML training, Spark ETL, or DuckDB notebooks requires expensive{' '}
                      <strong>data egress &amp; duplication</strong>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">Bridge to Section 11.1.2</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Can we get Snowflake&apos;s ACID transactions, Time Travel, and partition pruning directly on{' '}
                      <strong>open Parquet files in our own S3 bucket</strong>? That is the Open Lakehouse!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Open Convergence:</strong> Both Snowflake and BigQuery now natively query external <strong>Apache Iceberg</strong> tables so enterprises avoid copying petabytes across silos.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A Principal Engineer evaluating an analytical stack asks four concrete questions: (1) What is the{' '}
                <em>active working set</em> size (not total cold archive—usually 10–100× smaller)? (2) Is the workload{' '}
                <em>internal BI/ETL</em> (tens of concurrent users, seconds latency OK) or <em>customer-facing</em>{' '}
                (thousands of QPS, &lt;100 ms P99 SLA)? (3) Do non-SQL engines (Spark, Ray, PyTorch) need direct zero-copy
                read access to the same tables? (4) Are row-level ACID updates/deletes frequent?
              </p>
              <Callout kind="production" title="The Two-Tier Architecture Anti-Pattern">
                Historically, companies loaded raw events into an S3 Data Lake for Spark/ML, then ran fragile nightly ETL
                pipelines copying subsets into Snowflake/Redshift for SQL BI—doubling storage costs, creating stale/divergent
                metrics, and maintaining two governance systems. Open Lakehouses (Section 11.1.2) collapse these two tiers
                into one.
              </Callout>
            </>
          ),
        },
        {
          id: 'warehouse-check',
          title: 'Retrieval Check: Consistent-Hash Caches & Zero-Copy Clones',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A Snowflake production database holds 500 TB across 30 million immutable micro-partitions on S3. Before a risky schema migration, an engineer runs CREATE DATABASE staging CLONE prod, and scales an 8-node Virtual Warehouse to 9 nodes to handle extra load."
              prompt="Why does the 500 TB CLONE finish in under 1 second at $0 extra initial storage, AND why does adding the 9th compute node preserve ~89% of the warm local NVMe SSD cache?"
              options={[
                {
                  id: 'a',
                  label: 'S3 performs an instant server-side byte copy, and the 9th node copies RAM from Node 1',
                  detail: 'Relies on object-level physical duplication inside S3',
                },
                {
                  id: 'b',
                  label: 'CLONE copies only metadata pointers to immutable micro-partitions; Consistent Hashing by file ID remaps only ~1/9th of cached files',
                  detail: 'Immutability enables Copy-on-Write clones; consistent hashing minimizes cache churn on topology change',
                },
                {
                  id: 'c',
                  label: 'CLONE creates a SQL VIEW over prod, and modulo hashing (file_id % 9) preserves 89% of cache keys',
                  detail: 'Assumes modulo hashing is stable under node additions',
                },
                {
                  id: 'd',
                  label: 'Cloud Services caches all 500 TB in FoundationDB RAM so S3 is never read during migration',
                  detail: 'Treats FoundationDB as the bulk data store',
                },
              ]}
              correctId="b"
              explanation="Because micro-partitions on S3 are strictly immutable, Zero-Copy Cloning only duplicates metadata pointers in Cloud Services (FoundationDB); new storage is billed solely when staging mutates rows and writes new micro-partitions. Meanwhile, consistent hashing on file ID ensures that growing from 8 to 9 nodes moves only ~1/9 (~11%) of files to the new node, keeping ~89% of local NVMe caches warm (whereas modulo hashing file_id % 9 would invalidate ~89%!)."
            />
          ),
          notes: (
            <>
              <p>
                Notice how two foundational CS primitives—<strong>Copy-on-Write (CoW) immutable blobs</strong> and{' '}
                <strong>Consistent Hashing</strong>—combine to solve both operational agility and S3 latency masking.
                For <code>CREATE DATABASE staging CLONE prod</code>, Option (b) is exact: Cloud Services duplicates only
                the FoundationDB metadata pointers to the 30 million immutable micro-partitions on S3 (&lt;1 s, $0 extra
                data copies), billing new storage only when <code>staging</code> mutates rows and writes new files—unlike
                Option (a)&apos;s physical S3 byte copy, Option (c)&apos;s read-only <code>VIEW</code>, or Option (d)&apos;s
                impossible 500 TB RAM claim.
              </p>
              <p>
                On the compute scaling half, growing an 8-node Virtual Warehouse to 9 nodes under consistent hashing by
                file ID moves only ~1/9th (~11%) of cached micro-partitions to the new node, preserving ~89% of warm
                local NVMe SSD hit rates—whereas Option (c)&apos;s naive <code>file_id % 9</code> modulo re-mapping
                would invalidate ~89% of every node&apos;s cache simultaneously!
              </p>
            </>
          ),
        },
      ],
    },

    /* -------------------------
       Section 11.1.2 — Mechanism
       ------------------------- */
    {
      id: 'open-lakehouses-and-apache-iceberg',
      number: '11.1.2',
      title: 'From S3 Data Swamps to Open Lakehouses & Apache Iceberg',
      depth: 'mechanism',
      summary:
        'Why Hive-style raw S3 lakes failed reliability & GDPR, how Apache Iceberg brings ACID snapshots, 2-level metadata pruning, Hidden Partitioning, and CoW vs. MoR deletes onto open Parquet files, plus an interactive Lakehouse Simulator.',
      prerequisites: [
        'Section 11.1.1: Decoupled Object Storage, Columnar Micro-Partitions, Time Travel',
        'Chapter 4: Hardware Compare-And-Swap (CAS) in Bw-Tree (Catalog CAS defined below)',
        'Chapter 6: MVCC Snapshot Isolation',
      ],
      terms: [
        'Data Swamp',
        'Hive partitioning',
        'S3 LIST bottleneck',
        'Lakehouse',
        'Apache Iceberg',
        'metadata.json',
        'Manifest List',
        'Manifest File',
        'Hidden Partitioning',
        'Partition Evolution',
        'Copy-on-Write (CoW)',
        'Merge-on-Read (MoR)',
        'Positional Delete File',
        'Equality Delete File',
        'Delta Lake',
        'Deletion Vectors',
        'Apache Hudi',
      ],
      slides: [
        {
          id: 'why-raw-data-lakes-failed',
          title: 'Why Raw S3 Data Lakes Failed (The Data Swamp)',
          subtitle:
            'Dumping Parquet files into Hive-style S3 directories solved storage cost — but threw away 40 years of database ACID guarantees.',
          tag: 'Problem Statement',
          fragments: 2,
          takeaway:
            'Treating S3 prefixes as database tables breaks atomicity, destroys query planning via O(partitions) S3 LIST storms, and makes GDPR row deletes catastrophically expensive.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DataSwampVsLakehouseSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">The S3 LIST Planning Disaster</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In <strong>Hive-style partitioning</strong>, the directory tree <em>is</em> the table definition.
                      To plan a query across 50,000 hourly partitions, Spark/Presto issues thousands of sequential{' '}
                      <code>LIST</code> calls (max 1,000 keys per response), spending minutes just discovering which
                      Parquet files exist!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">Why GDPR Broke Append-Only Lakes</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Under <strong>GDPR (General Data Protection Regulation)</strong> &quot;Right to Be Forgotten,&quot; deleting 1 user&apos;s events scattered across 365 daily
                      partitions required a non-atomic read-filter-overwrite of hundreds of gigabytes — risking partial
                      table corruption if the job failed halfway!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>The Lakehouse Thesis (Armbrust et al., CIDR 2021):</strong> Keep cheap, open Parquet files on S3, and add an atomic <strong>Catalog CAS (Compare-And-Swap)</strong> metadata tree for <strong>ACID (Atomicity, Consistency, Isolation, Durability)</strong>, <strong>MVCC (Multi-Version Concurrency Control)</strong> snapshots, <strong>CDC (Change Data Capture)</strong> streams, and tiny <strong>MoR (Merge-on-Read)</strong> deletes.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                First-generation Hadoop/S3 Data Lakes (circa 2012–2019) tracked tables via the <strong>Hive Metastore</strong>,
                which stored only coarse directory pointers (e.g., <code>dt=2025-03-01/</code>)—never individual files.
                Because object storage has no multi-file rename or transaction primitive, writing a batch job involved
                dumping temporary files and executing non-atomic S3 copy+delete loops.
              </p>
              <p>
                Worse, concurrent readers querying the directory while a job was overwriting files saw{' '}
                <strong>FileNotFoundException</strong> errors or half-written duplicates. Over time, unvalidated schemas,
                orphaned partial writes, and broken partitions turned Data Lakes into untrusted{' '}
                <strong>Data Swamps</strong>.
              </p>
              <Callout kind="research" title="Lakehouse: A New Generation of Open Platforms (CIDR 2021)">
                Armbrust, Ghodsi, Xin, and Zaharia (CIDR 2021) formalized the <strong>Lakehouse</strong> architecture:
                unifying Data Lake economics/ML openness with Data Warehouse ACID transactions, MVCC snapshot isolation,
                indexing, and caching on open formats like Parquet.
              </Callout>
            </>
          ),
          terms: ['Data Swamp', 'Hive partitioning', 'S3 LIST bottleneck', 'Lakehouse'],
          references: [
            {
              label: 'Lakehouse: A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics',
              authors: 'Michael Armbrust, Ali Ghodsi, Reynold Xin, Matei Zaharia',
              venue: 'CIDR',
              year: 2021,
              note: 'Defines the Lakehouse paradigm bringing ACID transactions and indexing directly onto open object storage.',
            },
          ],
        },
        {
          id: 'open-lakehouse-architecture',
          title: 'Apache Iceberg Internals: 4-Layer Metadata Tree & Hidden Partitioning',
          subtitle:
            'Originally built at Netflix to replace Hive at petabyte scale, Iceberg tracks every single Parquet file in an immutable snapshot tree.',
          tag: 'Iceberg Internals',
          fragments: 2,
          takeaway:
            'An atomic Catalog CAS swap of metadata.json gives serializable ACID commits on S3, while Manifest min/max bounds eliminate 100% of S3 LIST calls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <IcebergTreeSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title">Hidden Partitioning (No Analyst Footguns!)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      In Hive, users had to query a separate string column <code>WHERE dt=&apos;2025-03-01&apos;</code>;
                      querying <code>WHERE event_ts &gt;= &apos;2025-03-01&apos;</code> triggered a full petabyte scan!
                      Iceberg defines transforms like <code>days(event_ts)</code> in metadata and derives partition predicates automatically.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.6rem 0.82rem' }}>
                    <div className="panel-box-title">Partition Evolution (Zero Petabyte Rewrites!)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      Traffic grew 10×? Switch partitioning from <code>month(ts)</code> to <code>day(ts)</code> via an
                      instant metadata update. Old Parquet files stay partitioned by month; new files write by day; Iceberg
                      prunes both specs transparently in one query!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Zero-Copy Metadata Sharing:</strong> Appending a batch writes 1 new Manifest File + 1 new Manifest List + 1 new Metadata JSON — all unchanged historical Manifests are reused by pointer!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Iceberg choose a <strong>tree</strong> of metadata files instead of one flat list of files?
                A petabyte table may contain 2 million Parquet files. Listing all 2 million file paths in a single JSON
                would require rewriting hundreds of megabytes on every single commit. By grouping files into immutable{' '}
                <strong>Manifest Files</strong> (each covering ~1,000–5,000 files) referenced by a{' '}
                <strong>Manifest List</strong>, appending 10 new files only creates one tiny new Manifest File while
                pointing to the existing 500 unchanged Manifests.
              </p>
              <p>
                <strong>Column-ID Schema Evolution:</strong> In raw Parquet/Hive, columns were matched by name or ordinal
                position. Dropping <code>col_b</code> and adding a new <code>col_b</code> caused old Parquet data to
                silently resurrect under the new column! Iceberg assigns every column a permanent integer{' '}
                <code>field_id</code> inside both metadata and Parquet headers, making <code>RENAME</code>,{' '}
                <code>DROP</code>, <code>REORDER</code>, and type widening (<code>int → long</code>) instant, safe
                metadata-only operations.
              </p>
              <Callout kind="invariant" title="Optimistic Concurrency Control on Object Storage">
                Writers build new Parquet files, a new Manifest, and <code>v(N+1).metadata.json</code> completely in
                isolation. At commit time, they ask the Catalog for an atomic CAS: &quot;Set pointer to{' '}
                <code>v(N+1)</code> ONLY IF it still equals <code>v(N)</code>.&quot; If another writer committed first,
                the loser checks for file-level conflicts, rebases its manifest list onto <code>v(N+1)</code>, and retries.
              </Callout>
            </>
          ),
          terms: [
            'Apache Iceberg',
            'metadata.json',
            'Manifest List',
            'Manifest File',
            'Hidden Partitioning',
            'Partition Evolution',
          ],
        },
        {
          id: 'iceberg-occ-commit-and-tree',
          title: 'Optimistic Concurrency Control (OCC): Concurrent Catalog CAS & Rebase',
          subtitle:
            'How Spark ETL and Flink CDC commit simultaneously to the same S3 Iceberg table without distributed locks.',
          tag: 'OCC Commit Trace',
          takeaway:
            'Writers build immutable S3 files in isolation and race a single atomic Catalog CAS swap — losers check file-level conflicts, rebase onto the winner, and retry.',
          visual: (
            <SequenceDiagram
              title="Two Concurrent Writers Racing on prod.orders (Catalog CAS + Rebase)"
              actors={[
                { id: 'spark', label: 'Writer A (Spark)', sublabel: 'Hourly Batch Append' },
                { id: 'flink', label: 'Writer B (Flink)', sublabel: 'Streaming CDC' },
                { id: 's3', label: 'S3 Object Store', sublabel: 'Immutable Files' },
                { id: 'cat', label: 'Iceberg Catalog', sublabel: 'Atomic CAS Pointer' },
              ]}
              steps={[
                {
                  from: 'spark',
                  to: 'cat',
                  label: 'Read HEAD pointer → v41.metadata.json',
                  detail: 'Both Spark and Flink start from base snapshot S41 (v41.metadata.json) simultaneously without acquiring any lock.',
                  cost: 'Read HEAD',
                },
                {
                  from: 'flink',
                  to: 's3',
                  label: 'Write F_cdc.parquet + M_cdc.avro + v42_B.json',
                  detail: 'Writer B stages immutable Parquet & Avro metadata files in S3 — invisible to all readers until Catalog CAS succeeds.',
                  cost: 'Isolated S3 PUTs',
                },
                {
                  from: 'spark',
                  to: 's3',
                  label: 'Write F_etl.parquet + M_etl.avro + v42_A.json',
                  detail: 'Writer A stages its own disjoint Parquet & manifest files in parallel with zero S3 contention.',
                  cost: 'Isolated S3 PUTs',
                },
                {
                  from: 'spark',
                  to: 'cat',
                  label: 'CAS(expected=v41 → new=v42_A) → 200 OK!',
                  detail: 'Spark wins the race! Catalog atomically swaps table pointer from v41 to v42_A. Readers now see S42.',
                  cost: 'Winner',
                },
                {
                  from: 'flink',
                  to: 'cat',
                  label: 'CAS(expected=v41 → new=v42_B) → 409 Conflict!',
                  detail: 'Flink arrives 5 ms later; pointer is no longer v41! Catalog rejects swap cleanly without corrupting v42_A.',
                  cost: 'CAS Retry',
                  kind: 'fault',
                },
                {
                  from: 'flink',
                  to: 'cat',
                  label: 'Check file conflict → Rebase on v42_A → CAS(v42_A → v43) OK!',
                  detail: 'Flink verifies Spark did not overwrite rows it depends on, writes a tiny new Manifest List combining M_etl + M_cdc into v43.json, and commits without rewriting F_cdc.parquet!',
                  cost: 'Zero data rewrite',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why Iceberg&apos;s Optimistic Concurrency Control (OCC) is so cheap on retry: Flink never rewrites
                its heavy Parquet data files (<code>F_cdc.parquet</code>)! It only reads <code>v42_A.metadata.json</code>,
                verifies that no conflicting delete/compaction touched overlapping partitions under Serializable/Snapshot
                Isolation rules, and writes a tiny new Manifest List + <code>v43.metadata.json</code>.
              </p>
              <Callout kind="pitfall" title="High-Frequency Commit Contention">
                If 40 independent streaming jobs commit to the <em>same</em> Iceberg table every 5 seconds, CAS retry
                storms degrade throughput. Consolidate concurrent writers through one Flink sink or use Catalog-side
                commit queues.
              </Callout>
            </>
          ),
        },
        {
          id: 'cow-vs-mor-and-formats',
          title: 'Copy-on-Write vs. Merge-on-Read & Lakehouse Format Comparison',
          subtitle:
            'How do you UPDATE or DELETE a single row inside an immutable 256 MB Parquet file on S3?',
          tag: 'Mutations & Formats',
          fragments: 2,
          takeaway:
            'Copy-on-Write pays write amplification once for fast reads; Merge-on-Read emits tiny 4 KB Delete Files for instant streaming/CDC writes and defers cleanup to Compaction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CowVsMorSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.45rem 0.72rem', overflowX: 'auto' }}>
                  <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                    <thead>
                      <tr>
                        <th>Table Format</th>
                        <th>Metadata Architecture</th>
                        <th>MoR Delete Mechanism</th>
                        <th>Ecosystem Sweet Spot</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Apache Iceberg</td>
                        <td>Catalog CAS + Hierarchical Manifest Tree</td>
                        <td>Positional &amp; Equality Deletes (v3 Puffin Deletion Vectors)</td>
                        <td>Broadest multi-engine standard (Snowflake, BigQuery, Trino, Spark, Flink)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>Delta Lake</td>
                        <td><code>_delta_log/</code> JSON commits + Parquet checkpoints</td>
                        <td><strong>Deletion Vectors</strong> (compressed Roaring bitmaps)</td>
                        <td>Databricks / Spark; Liquid Clustering &amp; <strong>UniForm</strong> (auto-generates Iceberg metadata)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>Apache Hudi</td>
                        <td>Timeline log + Record Index (<strong>HFile</strong> sorted KV)</td>
                        <td>Avro Delta Log files attached to Parquet base slices</td>
                        <td>High-frequency streaming <strong>CDC (Change Data Capture)</strong> upserts</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.8rem' }}>
                    <strong>Iceberg v3 Convergence:</strong> Stores <strong>Roaring bitmaps</strong> (hybrid 16-bit container bitsets compressing sparse/dense row IDs) inside <strong>Puffin</strong> sidecar binary files — giving O(1) <strong>SIMD (Single Instruction, Multiple Data)</strong> bitmasking during scans!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the classic <strong>RUM Conjecture</strong> (Read, Update, Memory/Space trade-off from Ch. 5)
                reappearing at petabyte cloud scale!
              </p>
              <ul>
                <li>
                  <strong>Positional Delete Files</strong> store sorted pairs <code>(file_path, row_position)</code>.
                  Writers must first locate the row&apos;s exact position (usually during a batch <code>MERGE</code> or
                  indexed lookup), so readers can merge them cheaply in a single streaming merge-skip pass without hashing.
                </li>
                <li>
                  <strong>Equality Delete Files</strong> store predicate values like <code>user_id = 8842</code> without
                  reading existing Parquet files at write time—ideal for ultra-fast Flink streaming CDC upserts! However,
                  readers pay a heavier price: every data file with a lower sequence number must probe an in-memory hash
                  table of equality deletes until compaction rewrites the files.
                </li>
              </ul>
              <Callout kind="production" title="Delta Lake _delta_log & Deletion Vectors">
                Delta Lake writes sequential JSON transaction logs (<code>000000.json</code>, <code>000001.json</code>)
                in S3, periodically checkpointing state into Parquet every 10–100 commits. Its{' '}
                <strong>Deletion Vectors</strong> store a compact Roaring bitmap of deleted row indices per Parquet file,
                allowing O(1) bit-masking during vectorized scans.
              </Callout>
            </>
          ),
          terms: [
            'Copy-on-Write (CoW)',
            'Merge-on-Read (MoR)',
            'Positional Delete File',
            'Equality Delete File',
            'Delta Lake',
            'Deletion Vectors',
            'Apache Hudi',
          ],
        },
        {
          id: 'lakehouse-iceberg-lab',
          title: 'Interactive Lab: Apache Iceberg Lakehouse Engine Simulator',
          subtitle:
            'Experiment with CoW vs. MoR deletes, Compaction, Time Travel to S1, and 2-level Manifest/Zone-Map pruning with zero S3 LIST calls.',
          tag: 'Interactive Lab',
          takeaway:
            'Toggle CoW vs. MoR before clicking Update/Delete 1 Row to compare 128 MB vs. 4 KB writes, then run the filtered query to watch M1 & F3 get pruned without touching S3.',
          visual: <LakehouseIcebergLab />,
          notes: (
            <>
              <p>
                <strong>Guided Lab Experiments:</strong>
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — Write Amplification (CoW vs. MoR):</strong> Click <code>Insert Batch (S2)</code>,
                  ensure <code>Copy-on-Write (CoW)</code> is selected, and click <code>Update/Delete 1 Row (S3)</code>.
                  Observe that deleting 1 row rewrites <strong>128 MB</strong> (<code>F4_v2.parquet</code>). Now click{' '}
                  <code>Reset</code>, switch to <code>Merge-on-Read (MoR)</code>, repeat <code>Insert Batch</code> and{' '}
                  <code>Update/Delete 1 Row</code>: only <strong>4 KB</strong> (<code>D1_pos.parquet</code>) is written,
                  but the read-side merge penalty lights up!
                </li>
                <li>
                  <strong>Experiment 2 — 2-Level Metadata Pruning:</strong> Click{' '}
                  <code>Run WHERE date=&apos;2025-03&apos; AND amount&gt;900</code>. Watch Layer 3 prune{' '}
                  <code>M1.avro</code> via partition bounds (skipping <code>F1</code> and <code>F2</code> without even
                  reading <code>M1</code>), and Layer 4 prune <code>F3.parquet</code> via its column zone map{' '}
                  (<code>max=500 &le; 900</code>) — scanning only matching files with <strong>0 S3 LIST calls</strong>!
                </li>
                <li>
                  <strong>Experiment 3 — Compaction &amp; Time Travel:</strong> Click <code>Run Compaction (S4)</code> to
                  fold delete files and bin-pack <code>2025-03</code>, dropping read merge overhead back to zero. Then
                  toggle <code>Time Travel: S1 vs. Latest</code> to see how Snapshot <code>S1</code> remains completely
                  queryable through its immutable manifest list.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'lakehouse-mechanism-check',
          title: 'Retrieval Check: Copy-on-Write vs. Merge-on-Read Trade-Offs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A fintech platform runs a streaming GDPR deletion pipeline deleting ~500 scattered rows every minute from a 200 TB Apache Iceberg table composed of 512 MB Parquet files. Under Copy-on-Write (CoW), S3 PUT volume explodes to 250 GB/minute and deletes fall behind."
              prompt="Why does switching to Merge-on-Read (MoR) with Positional Delete Files immediately cure the write bottleneck, and what failure mode occurs if you forget to schedule background Compaction?"
              options={[
                {
                  id: 'a',
                  label: 'MoR modifies bytes in-place inside S3 Parquet files; forgetting Compaction causes S3 checksum errors',
                  detail: 'Assumes S3 supports random in-place byte overwrites',
                },
                {
                  id: 'b',
                  label: 'MoR writes tiny 4 KB delete files instead of rewriting 512 MB files; without Compaction, delete files accumulate and readers suffer escalating anti-join merge latency',
                  detail: 'Shifts work from synchronous writes to read-time merging until async compaction folds them',
                },
                {
                  id: 'c',
                  label: 'MoR bypasses the Iceberg Catalog CAS lock; without Compaction, Time Travel snapshots disappear',
                  detail: 'Conflates delete mode with catalog concurrency control',
                },
                {
                  id: 'd',
                  label: 'MoR drops all column zone maps to speed up writes; without Compaction, S3 LIST calls return',
                  detail: 'Conflates delete files with Hive directory listing',
                },
              ]}
              correctId="b"
              explanation="Under CoW, deleting 500 scattered rows touching 500 different 512 MB Parquet files forces rewriting 500 × 512 MB = 256 GB every minute! Under MoR, the writer emits tiny Positional Delete Files (kilobytes), slashing write amplification by >10,000×. However, every reader must anti-join all uncompacted delete files on scan—so without periodic asynchronous Compaction, read P99 latency steadily degrades."
            />
          ),
          notes: (
            <>
              <p>
                Walk the numbers to see why Option (b) is the only physically sound answer: under{' '}
                <strong>Copy-on-Write (CoW)</strong>, deleting 500 scattered rows across 500 separate 512 MB Parquet
                files forces rewriting <MathFormula tex="500 \times 512\text{ MB} = 256\text{ GB}" /> every single minute!
                Switching to <strong>Merge-on-Read (MoR)</strong> emits tiny ~4 KB Positional Delete Files instead—a
                &gt;10,000× reduction in write amplification because S3 objects are strictly immutable (ruling out Option
                (a)&apos;s in-place byte edit, Option (c)&apos;s unrelated CAS claim, and Option (d)&apos;s Hive{' '}
                <code>LIST</code> claim).
              </p>
              <p>
                However, MoR shifts work to query time: every reader must anti-join uncompacted delete files against base
                Parquet rows. That is why production Lakehouses pair MoR ingestion with an automated{' '}
                <strong>async compaction service</strong> (Spark <code>rewrite_data_files</code>, S3 Tables
                auto-compaction, or Apache Polaris maintenance) tuned to read-SLA budgets.
              </p>
            </>
          ),
        },
      ],
    },

    /* -------------------------
       Section 11.1.3 — Internals
       ------------------------- */
    {
      id: 'lakehouse-maintenance-clustering-economics',
      number: '11.1.3',
      title: 'Lakehouse Maintenance, Clustering & Cloud Storage Economics',
      depth: 'internals',
      summary:
        'Solving the Small-File Problem via bin-packing compaction, multi-dimensional Z-Order/Liquid Clustering, Snapshot Expiration & safe Orphan File GC, Open REST Catalogs, and S3 Express / NVMe caching economics.',
      prerequisites: [
        'Section 11.1.2: Apache Iceberg 4-layer metadata tree, CoW vs. MoR deletes',
        'Chapter 5: Columnar zone maps and LSM compaction amplification',
      ],
      terms: [
        'Small-File Problem',
        'bin-packing compaction',
        'Z-Order curve',
        'Hilbert curve',
        'Liquid Clustering',
        'Snapshot Expiration',
        'Orphan File GC',
        'Iceberg REST Catalog',
        'Apache Polaris',
        'Unity Catalog',
        'S3 Express One Zone',
        'S3 Conditional Writes',
        'Iceberg v3',
        'DuckLake',
        'Lance',
        'Vortex',
      ],
      slides: [
        {
          id: 'small-file-problem-and-compaction',
          title: 'The Small-File Problem, Bin-Packing & Multi-Dimensional Clustering',
          subtitle:
            'Streaming 100 KB Parquet files every second destroys S3 query performance — and 1D sorting only prunes one filter column.',
          tag: 'Compaction & Clustering',
          fragments: 2,
          takeaway:
            'Compact streaming micro-files into 128–512 MB Parquet targets, and apply Z-Order / Liquid Clustering so multi-column queries skip 95%+ of files.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <ZOrderClusteringSvg />
              <Fragment index={1}>
                <Derivation
                  title="Why 100 KB Streaming Files Crush S3 Throughput (10 GB Scan)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '100,000 tiny 100 KB Parquet files (Uncompacted)',
                      tex: '100{,}000\\text{ GETs} \\times 40\\text{ ms TTFB} \\div 64\\text{ threads} \\approx 62.5\\text{ s} \\;\\;(+\\text{ huge footer/manifest parse!})',
                      note: 'Dominated completely by S3 HTTP round-trip latency and Parquet footer metadata overhead, not disk bandwidth.',
                    },
                    {
                      label: '40 compacted 256 MB Parquet files (Bin-Packed)',
                      tex: '40\\text{ GETs} \\times 40\\text{ ms} + \\frac{10\\text{ GB}}{4\\text{ GB/s}} \\approx 2.6\\text{ s} \\;\\;(\\mathbf{24\\times\\text{ faster}},\\; 2{,}500\\times\\text{ fewer S3 API calls!})',
                      note: 'Optimal Lakehouse target file size is 128–512 MB: large enough to amortize S3 TTFB, small enough for fine-grained parallelism & zone-map pruning.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Z-Order &amp; Liquid Clustering:</strong> Interleaving the binary bits of <code>(date, tenant_id)</code> maps 2D proximity onto a 1D space-filling curve (Morton/Hilbert). <strong>Liquid Clustering</strong> (Delta Lake / Iceberg clustering) incrementally re-clusters only newly ingested data without rewriting old partitions!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The <strong>Small-File Problem</strong> is the single most common production failure in streaming
                Lakehouses. Suppose a Flink job commits a checkpoint every 10 seconds across 64 parallel subtasks into 4
                partitions: that generates <MathFormula tex="64 \times 6 \times 60 \times 24 = 552{,}960" /> tiny files
                every single day! Even if total data is only 50 GB, planning queries over half a million manifest entries
                OOMs query coordinators and triggers S3 503 SlowDown throttling.
              </p>
              <p>
                <strong>Bin-Packing vs. Sorting vs. Z-Ordering:</strong>
              </p>
              <ul>
                <li>
                  <strong>Bin-Packing Compaction:</strong> Cheapest rewrite—merges small files into 128–512 MB targets
                  without sorting (fixes S3 GET overhead only).
                </li>
                <li>
                  <strong>1D Sort Compaction:</strong> Sorts rows by one column (e.g., <code>event_ts</code>). Great for
                  time-range pruning, useless for <code>WHERE tenant_id = 42</code>.
                </li>
                <li>
                  <strong>Z-Order / Hilbert Space-Filling Curves:</strong> Interleaves bits of 2–4 high-cardinality filter
                  columns so each Parquet file covers a tight multi-dimensional bounding box, giving every clustered column
                  tight min/max zone maps simultaneously.
                </li>
              </ul>
              <Callout kind="pitfall" title="Diminishing Returns Past 3–4 Z-Order Columns">
                Because space-filling curves divide resolution across <MathFormula tex="k" /> dimensions, Z-Ordering on 8+
                columns dilutes locality on every column. Stick to the 2–4 highest-selectivity filter/join keys!
              </Callout>
            </>
          ),
          terms: ['Small-File Problem', 'bin-packing compaction', 'Z-Order curve', 'Hilbert curve', 'Liquid Clustering'],
        },
        {
          id: 'snapshot-gc-and-open-catalogs',
          title: 'Table Maintenance Lifecycle, Orphan GC & Open Catalogs',
          subtitle:
            'Immutable snapshots never delete old S3 objects automatically — without lifecycle hygiene, storage bills grow forever.',
          tag: 'Maintenance & Catalogs',
          fragments: 1,
          takeaway:
            'Production Lakehouses run 4 continuous hygiene jobs (Compact Data, Rewrite Manifests, Expire Snapshots, Delete Orphans) coordinated through an Open REST Catalog.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <StateTrace
                title="Production Iceberg Table Maintenance Lifecycle"
                columns={['Subsystem / Counter', 'State Value', 'State Transition']}
                steps={[
                  {
                    label: '1. Data Compaction',
                    summary: 'Bin-pack 10,000 tiny 200 KB streaming files + fold MoR delete files into 8 clean 256 MB Z-Ordered Parquet files.',
                    status: 'ok',
                    state: {
                      'Active Data Files': '8 compacted Parquet (256 MB each)',
                      'Fragmented Manifests': '400 micro-manifests (still unmerged)',
                      'Historical S3 Objects': '10,000 old files retained (Time Travel)',
                      'Uncommitted Orphans': '14 dead temp files (age > 72h)',
                      'Catalog Pointer': 'v90.metadata.json (S90)',
                    },
                  },
                  {
                    label: '2. Rewrite Manifests',
                    summary: 'Merge 400 fragmented micro-manifests into 4 sorted Manifest Files aligned by partition bounds for <50 ms query planning.',
                    status: 'normal',
                    state: {
                      'Active Data Files': '8 compacted Parquet (256 MB each)',
                      'Fragmented Manifests': '4 aligned manifests (50× faster planning)',
                      'Historical S3 Objects': '10,000 old files retained (Time Travel)',
                      'Uncommitted Orphans': '14 dead temp files (age > 72h)',
                      'Catalog Pointer': 'v91.metadata.json (S91)',
                    },
                  },
                  {
                    label: '3. Expire Snapshots',
                    summary: 'Drop snapshots older than 7-day Time Travel SLA (S1..S50) and delete S3 files no longer referenced by surviving snapshots.',
                    status: 'ok',
                    state: {
                      'Active Data Files': '8 compacted Parquet (256 MB each)',
                      'Fragmented Manifests': '4 aligned manifests (50× faster planning)',
                      'Historical S3 Objects': 'Reclaimed! Only S51..S91 objects kept',
                      'Uncommitted Orphans': '14 dead temp files (age > 72h)',
                      'Catalog Pointer': 'v92.metadata.json (S51..S92 active)',
                    },
                  },
                  {
                    label: '4. Orphan File GC',
                    summary: 'Safely sweep uncommitted S3 files left by crashed jobs — strictly enforcing a >=72h age grace window so in-flight writers stay safe!',
                    status: 'ok',
                    state: {
                      'Active Data Files': '8 compacted Parquet (256 MB each)',
                      'Fragmented Manifests': '4 aligned manifests (50× faster planning)',
                      'Historical S3 Objects': 'Reclaimed! Only S51..S91 objects kept',
                      'Uncommitted Orphans': '0 (swept >72h orphans safely!)',
                      'Catalog Pointer': 'v92.metadata.json (S51..S92 active)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem' }}>
                    <div className="panel-box-title" style={{ fontSize: '0.8rem' }}>Iceberg REST &amp; STS Vending</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Open CAS commit API + short-lived, table-scoped STS tokens (zero raw bucket IAM keys on compute).
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem' }}>
                    <div className="panel-box-title" style={{ fontSize: '0.8rem' }}>Apache Polaris &amp; Unity</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Open governance with RBAC, column masking, and <strong>Delta UniForm</strong> dual Iceberg/Delta
                      metadata.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem' }}>
                    <div className="panel-box-title" style={{ fontSize: '0.8rem' }}>Managed S3 Tables</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Cloud object stores embed Iceberg compaction, expiration, and orphan GC directly inside buckets.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle operational reality of immutable Lakehouses: <strong>Compaction initially INCREASES your S3 bill!</strong>{' '}
                Compaction writes brand-new 256 MB Parquet files while leaving all 10,000 old small files intact so
                historical snapshots remain valid for Time Travel. Storage is only reclaimed once{' '}
                <code>expire_snapshots</code> drops the old snapshots referencing those files.
              </p>
              <Callout kind="pitfall" title="The Orphan File GC Data-Loss Catastrophe">
                Never run <code>remove_orphan_files</code> with <code>older_than = NOW()</code>! Any Spark or Flink job
                currently mid-execution has already written new Parquet files to S3 that are not yet referenced by the
                Catalog pointer. An aggressive orphan sweep will delete those in-flight files moments before the job
                commits, corrupting the table with permanent missing-file errors. Always keep a conservative grace window
                (e.g., 24–72 hours).
              </Callout>
              <Callout kind="invariant" title="Security: Why Direct S3 IAM Keys Bypass SQL RBAC">
                Granting Spark/Trino clusters broad S3 bucket IAM permissions lets any notebook user bypass SQL column
                masking or RBAC and read raw PII Parquet files directly via <code>aws s3 cp</code>. An{' '}
                <strong>Iceberg REST Catalog</strong> fixes this via <strong>STS Credential Vending</strong>: after
                verifying SQL RBAC, the catalog mints a temporary, table-prefix-scoped S3 token valid only for that query.
              </Callout>
            </>
          ),
          terms: ['Snapshot Expiration', 'Orphan File GC', 'Iceberg REST Catalog', 'Apache Polaris', 'Unity Catalog'],
        },
        {
          id: 'cloud-storage-economics-and-caching',
          title: 'Cloud Storage Economics: S3 Tiers, Conditional Writes & NVMe Caching',
          subtitle:
            'Understanding the 100× latency gap and 10× cost hierarchy across S3 Standard, S3 Express One Zone, and local NVMe SSDs.',
          tag: 'Cloud Economics',
          fragments: 2,
          takeaway:
            'Use S3 Standard ($23/TB/mo) for durable cold/warm Parquet, local NVMe SSDs or S3 Express for sub-10 ms hot caches/shuffle, and S3 Conditional Writes for serverless CAS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Cloud Analytical Storage Tier P50 First-Byte Read Latency (Lower = Faster)"
                defaultScale="log"
                items={[
                  { label: 'Local Instance NVMe SSD Cache', sublabel: 'Ephemeral, ~5 GB/s/drive, Snowflake/Velox cache', value: 0.15, displayValue: '0.15 ms', tone: 'ok' },
                  { label: 'S3 Express One Zone', sublabel: 'Single-AZ directory bucket, ~7× S3 Standard $/GB', value: 4, displayValue: '4 ms', tone: 'teal' },
                  { label: 'S3 Standard / GCS Standard', sublabel: 'Multi-AZ 11 nines, ~$23/TB/mo, durable base tier', value: 45, displayValue: '45 ms', tone: 'accent' },
                  { label: 'S3 Glacier Instant Retrieval', sublabel: 'Cold compliance archive, ~$4/TB/mo, higher GET fee', value: 180, displayValue: '180 ms', tone: 'purple' },
                ]}
                footnote="Note: Cross-AZ network egress ($0.01–$0.02/GB) often exceeds S3 storage costs if multi-AZ compute clusters shuffle petabytes across zones!"
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">S3 Conditional Writes (If-None-Match / If-Match)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Modern S3/GCS <strong>Conditional PUTs</strong> provide native single-object CAS with zero DynamoDB
                      locks! Example race for <code>00042.json</code>:<br />
                      <span className="mono" style={{ fontSize: '0.73rem' }}>
                        Writer A: PUT 00042.json (If-None-Match: *) → <strong style={{ color: 'var(--ok)' }}>200 OK</strong><br />
                        Writer B: PUT 00042.json (If-None-Match: *) → <strong style={{ color: 'var(--danger)' }}>412 Precondition Failed</strong> (rebase to 00043!)
                      </span>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.62rem 0.85rem' }}>
                    <div className="panel-box-title">Tiered Caching, Prefix Limits &amp; Egress Traps</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      S3 enforces <strong>3,500 PUT/s &amp; 5,500 GET/s</strong> per prefix before returning{' '}
                      <code>503 SlowDown</code>. Trino/Velox/Snowflake cache hot Parquet stripes on local NVMe and pin
                      compute to 1 AZ to avoid $0.02/GB cross-AZ shuffle fees!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Parquet + Object Storage Economics:</strong> Storing 1 PB raw JSON (~$23k/mo) shrinks to ~150 TB compressed Parquet (~$3.5k/mo) — and 95% zone-map pruning turns a $500 query scan into $25!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Cloud storage economics have three non-obvious cost drivers that routinely surprise teams migrating from
                on-premises clusters:
              </p>
              <ol>
                <li>
                  <strong>API Request Costs &amp; Throttling:</strong> S3 Standard bills ~$0.005 per 1,000 PUTs and
                  ~$0.0004 per 1,000 GETs. Millions of tiny streaming Parquet files burn more money on PUT/GET fees than
                  on actual gigabyte-months of storage!
                </li>
                <li>
                  <strong>Cross-AZ Transfer Fees:</strong> Reading from S3 Standard within the same AWS region is free,
                  but node-to-node network traffic across Availability Zones (e.g., Spark/Trino shuffles) costs $0.01/GB
                  each direction ($0.02/GB total). Pinning stateless analytical compute clusters into one AZ (while keeping
                  durable data in multi-AZ S3) eliminates cross-AZ shuffle tax.
                </li>
                <li>
                  <strong>S3 Express One Zone:</strong> Trades multi-AZ replication for single-digit millisecond latency
                  and 10× higher request throughput—ideal for ephemeral shuffle storage, hot ML checkpoints, and
                  low-latency Iceberg metadata caches.
                </li>
              </ol>
              <Callout kind="production" title="Serverless Lakehouse Commits via Conditional PUTs">
                With S3 <code>If-None-Match: *</code> (introduced 2024) and <code>If-Match: ETag</code>, engines like
                Delta Lake and single-table object-store databases (e.g., Turbopuffer) can execute lock-free optimistic
                commits directly against S3 without maintaining a separate ZooKeeper, DynamoDB, or PostgreSQL lock server.
              </Callout>
            </>
          ),
          terms: ['S3 Express One Zone', 'S3 Conditional Writes'],
        },
        {
          id: 'next-gen-lakehouse-and-ai-formats',
          title: '2025–2026 Frontier: Iceberg v3, DuckLake & AI Formats (Lance, Vortex)',
          subtitle:
            'Parquet & Avro manifest chains were built for 2015 BI — SQL catalogs and zero-copy GPU training pipelines are reshaping the stack.',
          tag: '2025–2026 Frontier',
          fragments: 1,
          takeaway:
            'Iceberg v3 adds Variant shredding & Row Lineage, DuckLake replaces S3 manifest chains with SQL transactions, and Lance/Vortex stream zero-copy Arrow batches to PyTorch/Ray GPUs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <NextGenLakehouseAndAiSvg />
              <Fragment index={1}>
                <div className="lab-banner lab-banner--ok" style={{ padding: '0.48rem 0.72rem', fontSize: '0.79rem' }}>
                  <strong>AI / GPU Training Bridge:</strong> Fetching shuffled multimodal batches or top-k vectors on
                  Parquet forces 10–100× Row-Group read amplification; <strong>Lance</strong>&apos;s{' '}
                  <MathFormula tex="O(1)" /> page-offset index + zero-copy <strong>Arrow / DLPack</strong> streaming
                  saturates PyTorch &amp; Ray GPU workers straight from S3/NVMe!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>DuckLake (May 2025)</strong> challenges the assumption that Lakehouse metadata must live as
                immutable JSON/Avro trees on S3: since modern teams already run a transactional database (PostgreSQL) as
                their catalog, putting file pointers and micro-batch rows inside SQL transactions turns multi-table
                commits, time travel, and small-file ingestion into millisecond SQL queries—while leaving multi-gigabyte
                Parquet files on cheap S3.
              </p>
              <Callout kind="production" title="AI / GPU Data-Pipeline Bridge: Zero-Copy Lance & Parquet → PyTorch / Ray">
                <strong>Apache Parquet</strong> was designed in 2013 for sequential full-column SQL scans over 64–256 MB
                row groups—when an LLM or multimodal PyTorch/Ray Data training job randomly shuffles 10M images/embeddings
                or fetches 100 top-k vector rows, Parquet must decode whole row groups (10–100× read amplification!).{' '}
                <strong>Lance</strong> (LanceDB) stores fixed-stride page-offset indexes for <MathFormula tex="O(1)" />{' '}
                random row takes, while <strong>Vortex</strong> (SpiralDB) executes SIMD filters directly on compressed
                arrays. Both export buffers via the <strong>Apache Arrow C Data Interface / DLPack</strong> directly into
                pinned host RAM and GPU HBM with zero Python serialization copies!
              </Callout>
            </>
          ),
          terms: ['Iceberg v3', 'DuckLake', 'Lance', 'Vortex'],
        },
        {
          id: 'lakehouse-olap-3am-triage',
          title: 'Live 3 AM Triage: Iceberg Metadata Tables & ClickHouse system.parts',
          subtitle:
            'Inspect small-file/delete-file bloat, manifest fragmentation, and ClickHouse merge backlogs directly with SQL before jobs crash or S3 throttles.',
          tag: '3 AM Triage Playbook',
          fragments: 3,
          takeaway:
            'Query Iceberg .files/.manifests/.snapshots and ClickHouse system.parts + EXPLAIN indexes=1 to catch compaction backlogs and granule pruning failures in seconds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.58rem 0.78rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Apache Iceberg (.files / .manifests / .snapshots)
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.32rem', lineHeight: 1.42 }}>
                      SELECT content, count(*),<br />
                      &nbsp;&nbsp;round(avg(file_size_in_bytes)/1048576.0, 2) AS avg_mb<br />
                      FROM prod.orders.files GROUP BY 1;<br />
                      SELECT count(*), sum(added_delete_files_count)<br />
                      FROM prod.orders.manifests;
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      <code>content = 0</code> (data) with <code>avg_mb &lt; 10</code> or <code>content IN (1,2)</code>{' '}
                      (delete files) &gt; 1,000 proves MoR/small-file bloat; check <code>.snapshots</code> count for
                      expired-snapshot debt!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.58rem 0.78rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. ClickHouse system.parts &amp; Granule Pruning Check
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.32rem', lineHeight: 1.42 }}>
                      SELECT table, partition, count() AS active_parts,<br />
                      &nbsp;&nbsp;round(sum(bytes_on_disk)/1e9, 2) AS gb<br />
                      FROM system.parts WHERE active<br />
                      GROUP BY 1, 2 ORDER BY active_parts DESC LIMIT 8;
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      If <code>active_parts</code> approaches <code>150–300</code>, <code>Code: 252</code> is
                      imminent! Pair with <code>EXPLAIN indexes=1, actions=1</code> to verify{' '}
                      <code>PrimaryKey</code> granule pruning isn&apos;t doing full-table scans.
                    </p>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.8rem' }}>
                    <strong>Emergency Triage Actions:</strong> Iceberg → run <code>rewrite_data_files</code>,{' '}
                    <code>rewrite_manifests</code>, then <code>expire_snapshots</code>. ClickHouse → enable{' '}
                    <code>SETTINGS async_insert=1, wait_for_async_insert=1</code> and inspect{' '}
                    <code>system.merges</code> for stalled background compactions.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Iceberg metadata tables', 'system.parts', 'EXPLAIN indexes=1'],
          notes: (
            <>
              <p>
                Walk the two triage panels in order when a 3 AM alert fires: in <strong>Panel 1 (Iceberg)</strong>,
                querying <code>.files</code> and <code>.manifests</code> inspects metadata in Spark SQL, Trino, or DuckDB
                without touching Parquet data blobs. Seeing <code>content = 0</code> (data files) with{' '}
                <code>avg_mb &lt; 10</code> exposes the Small-File Problem, while high <code>content IN (1, 2)</code>{' '}
                (positional/equality delete files) proves MoR anti-join debt; run <code>rewrite_data_files</code>, then{' '}
                <code>rewrite_manifests</code>, then <code>expire_snapshots</code>.
              </p>
              <p>
                In <strong>Panel 2 (ClickHouse)</strong>, <code>system.parts WHERE active</code> tracks MergeTree
                partition part counts—if <code>active_parts</code> climbs toward <code>150–300</code>,{' '}
                <code>Code: 252 (Too many parts)</code> write rejections are imminent, so immediately enable{' '}
                <code>async_insert = 1</code> and check <code>system.merges</code> plus{' '}
                <code>EXPLAIN indexes=1, actions=1</code> to verify sparse granule pruning.
              </p>
              <Callout kind="production" title="Watch Iceberg .snapshots Accumulation">
                Run <code>SELECT count(*), min(committed_at) FROM prod.orders.snapshots;</code> alongside{' '}
                <code>.files</code>: even after <code>rewrite_data_files</code> finishes, un-expired snapshots keep old
                small files referenced in metadata and pin S3 storage bills.
              </Callout>
            </>
          ),
        },
        {
          id: 'lakehouse-internals-check',
          title: 'Retrieval Check: Diagnosing a Degraded Streaming Iceberg Table',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An Iceberg table ingests continuous 1-minute micro-batches from Kafka via Flink. After 3 months, the active table holds only 20 GB of data, yet SELECT COUNT(*) takes 45 seconds and triggers S3 503 SlowDown throttling. Running expire_snapshots barely improves query latency."
              prompt="What is the exact root cause of the 45-second latency, and why did expire_snapshots alone fail to fix it?"
              options={[
                {
                  id: 'a',
                  label: 'Iceberg fell back to Hive S3 LIST calls; fixing it requires increasing Catalog RAM',
                  detail: 'Misdiagnoses manifest-driven planning as Hive directory listing',
                },
                {
                  id: 'b',
                  label: 'The Small-File Problem: ~130,000+ tiny active Parquet files & fragmented manifests belong to the CURRENT snapshot — you must run Data Compaction (bin-packing) + Rewrite Manifests BEFORE expiring old snapshots',
                  detail: 'expire_snapshots only removes historical unreferenced files, never merging active tiny files',
                },
                {
                  id: 'c',
                  label: 'Z-Order clustering corrupted the Parquet footers; fixing it requires switching from Iceberg to Delta Lake',
                  detail: 'Unrelated to clustering or table format choice',
                },
                {
                  id: 'd',
                  label: 'S3 Standard throttles single 20 GB files; fixing it requires splitting the table into 10 KB chunks',
                  detail: 'Backwards — smaller files worsen S3 request amplification',
                },
              ]}
              correctId="b"
              explanation="1-minute streaming commits over 3 months (~130,000 minutes) produce hundreds of thousands of tiny kilobyte-sized Parquet files and fragmented manifests that are ALL still live in the latest snapshot! Because expire_snapshots never touches files referenced by the current snapshot, it cannot cure the Small-File Problem. You must first run Data File Compaction (bin-packing into ~80 clean 256 MB files) and Rewrite Manifests, and THEN expire the old pre-compaction snapshots to reclaim S3 space."
            />
          ),
          notes: (
            <>
              <p>
                Think carefully about why <code>expire_snapshots</code> did almost nothing in this scenario: 3 months of
                1-minute Flink commits generated ~130,000 tiny kilobyte-sized Parquet files and fragmented manifests that
                all belong to the <strong>latest active snapshot</strong>! Because <code>expire_snapshots</code> only
                garbage-collects files unreferenced by any surviving snapshot, it cannot merge or remove live tiny files
                (ruling out Option (a)&apos;s Hive <code>LIST</code> claim, Option (c)&apos;s Z-Order guess, and Option
                (d)&apos;s backwards 10 KB chunk claim).
              </p>
              <p>
                Notice also that even for <code>SELECT COUNT(*)</code>, Iceberg can answer from manifest record-count
                metadata only when there are no uncompacted delete files—and parsing 130,000 tiny manifest files still
                hammers S3 with 130,000 GETs. The fix is always the strict sequence: (1) <code>rewrite_data_files</code>{' '}
                (bin-pack to ~80 clean 256 MB files), (2) <code>rewrite_manifests</code>, and (3){' '}
                <code>expire_snapshots</code> to reclaim S3 space.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
