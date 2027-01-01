import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function PipelinePrimerSvg() {
  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Data pipeline flow from operational app database and click events through extract, clean and join, to analytical tables for dashboards and machine learning"
    >
      <defs>
        <marker id="pipeArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="14" y="24" width="165" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="96" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">1. App Sources (OLTP)</text>
      <rect x="28" y="60" width="137" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="96" y="77" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--text)">Checkout DB (Postgres)</text>
      <text x="96" y="91" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">1 row = 1 live order</text>
      <rect x="28" y="110" width="137" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="96" y="127" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--text)">App Events / Logs</text>
      <text x="96" y="141" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Clicks, payments, APIs</text>

      <line x1="179" y1="95" x2="225" y2="95" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pipeArrow)" />

      <rect x="229" y="34" width="170" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="314" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">2. Ingestion &amp; Cleaning</text>
      <text x="314" y="78" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">• Copy safely without slowing</text>
      <text x="314" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">  customer checkouts</text>
      <text x="314" y="112" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">• Deduplicate retries, fix</text>
      <text x="314" y="126" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">  nulls &amp; timezones (UTC)</text>
      <text x="314" y="144" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--accent)">Preserve raw history!</text>

      <line x1="399" y1="95" x2="445" y2="95" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pipeArrow)" />

      <rect x="449" y="34" width="168" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="533" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">3. Analytical Store (OLAP)</text>
      <text x="533" y="78" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">• Columnar tables built for</text>
      <text x="533" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">  multi-year scans</text>
      <text x="533" y="112" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">• Joins orders + customers</text>
      <text x="533" y="126" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">  into trusted metrics</text>
      <text x="533" y="144" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--ok)">Repeatable &amp; audited</text>

      <line x1="617" y1="95" x2="663" y2="95" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pipeArrow)" />

      <rect x="667" y="24" width="139" height="142" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="736" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">4. Consumers</text>
      <rect x="680" y="62" width="113" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="736" y="84" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--text)">BI &amp; Finance KPIs</text>
      <rect x="680" y="108" width="113" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="736" y="130" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--text)">ML &amp; AI Features</text>
    </svg>
  );
}

function RowVsColumnDiskSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Physical byte layout comparison for 3 rows of orders stored row-oriented vs column-oriented on disk"
    >
      {/* Top tiny 3-row table */}
      <rect x="14" y="10" width="792" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="28" y="30" fontSize="10" fontWeight="700" fill="var(--text)">Logical 3-Row Table: orders(id, country, total_usd) — Query: SELECT SUM(total_usd) FROM orders;</text>
      <text x="28" y="50" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Row 1: (1, "US", 50)   |   Row 2: (2, "US", 80)   |   Row 3: (3, "US", 40)     [24 bytes logical data]
      </text>

      {/* Left: Row-oriented */}
      <rect x="14" y="80" width="388" height="136" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="208" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Row-Oriented Page (OLTP: Postgres / MySQL)</text>
      <rect x="30" y="114" width="356" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="208" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [1,"US",50] [2,"US",80] [3,"US",40]
      </text>
      <text x="208" y="170" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Fast to write or fetch 1 entire order (1 contiguous read).
      </text>
      <text x="208" y="187" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--warn)">
        SUM(total_usd) MUST read ALL 24 bytes (100% of columns)!
      </text>
      <text x="208" y="203" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        With 150 columns, 99% of disk I/O is wasted skipping unused fields.
      </text>

      {/* Right: Column-oriented */}
      <rect x="418" y="80" width="388" height="136" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="612" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Column-Oriented File (OLAP: Parquet / Snowflake)</text>
      <rect x="434" y="114" width="110" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="489" y="130" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text-muted)">id col</text>
      <text x="489" y="143" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">[1, 2, 3]</text>

      <rect x="554" y="114" width="114" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="611" y="130" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text-muted)">country col</text>
      <text x="611" y="143" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">["US" x 3]</text>

      <rect x="678" y="114" width="112" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="734" y="130" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">total_usd</text>
      <text x="734" y="143" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">[50, 80, 40]</text>

      <text x="612" y="170" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        SUM(total_usd) reads ONLY the 3rd chunk (skips id &amp; country)!
      </text>
      <text x="612" y="187" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--ok)">
        Identical neighbors ("US"x3) compress 5–20x via Run-Length Encoding.
      </text>
      <text x="612" y="203" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Contiguous numbers [50,80,40] feed CPU vector instructions (SIMD).
      </text>
    </svg>
  );
}

function EtlVsEltVsZeroEtlSvg() {
  return (
    <svg
      viewBox="0 0 820 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Batch ETL, ELT, and Zero-ETL architectures showing where transformation compute runs and where raw data lands"
    >
      <defs>
        <marker id="deArrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="deArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="deArrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Row 1: Classic Batch ETL */}
      <rect x="14" y="12" width="792" height="76" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
        1. Classic Batch ETL (Extract → Transform → Load)
      </text>
      <rect x="28" y="40" width="130" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="93" y="62" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">OLTP / SaaS API</text>
      <line x1="158" y1="58" x2="216" y2="58" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#deArrowBlue)" />
      <rect x="220" y="40" width="215" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="327" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">External ETL Server</text>
      <text x="327" y="69" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Cleans, joins &amp; aggregates pre-load</text>
      <line x1="435" y1="58" x2="496" y2="58" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#deArrowBlue)" />
      <rect x="500" y="40" width="170" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="585" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">Data Warehouse (Curated)</text>
      <text x="585" y="69" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Raw history NOT retained</text>
      <text x="684" y="61" fontSize="8.5" fontWeight="650" fill="var(--warn)">Bug = re-extract</text>

      {/* Row 2: Modern ELT */}
      <rect x="14" y="98" width="792" height="76" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="28" y="117" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Modern ELT (Extract → Load Raw → Transform Inside Warehouse / Lakehouse)
      </text>
      <rect x="28" y="126" width="130" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="93" y="148" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">OLTP / Events</text>
      <line x1="158" y1="144" x2="216" y2="144" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#deArrowOk)" />
      <rect x="220" y="126" width="180" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="310" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Raw / Bronze Landing</text>
      <text x="310" y="155" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Immutable append-only partitions</text>
      <line x1="400" y1="144" x2="458" y2="144" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#deArrowOk)" />
      <rect x="462" y="126" width="210" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="567" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">SQL / Spark Engine (Silver→Gold)</text>
      <text x="567" y="155" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Elastic MPP compute on raw bytes</text>
      <text x="684" y="147" fontSize="8.5" fontWeight="650" fill="var(--ok)">Replayable locally</text>

      {/* Row 3: Zero-ETL */}
      <rect x="14" y="184" width="792" height="76" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="28" y="203" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. Zero-ETL (Managed Storage / WAL Log Replication Directly to Analytics)
      </text>
      <rect x="28" y="212" width="150" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="103" y="228" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">OLTP Engine + WAL</text>
      <text x="103" y="241" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Pg / MySQL / DynamoDB</text>
      <line x1="178" y1="230" x2="266" y2="230" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="5 3" markerEnd="url(#deArrowPurple)" />
      <rect x="270" y="212" width="200" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="370" y="228" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">Managed CDC / Columnar Mirror</text>
      <text x="370" y="241" textAnchor="middle" fontSize="8" fill="var(--text-muted)">No user-managed ingestion DAGs</text>
      <line x1="470" y1="230" x2="528" y2="230" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#deArrowPurple)" />
      <rect x="532" y="212" width="142" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="603" y="228" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Mirrored Tables</text>
      <text x="603" y="241" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Still needs Silver/Gold!</text>
      <text x="684" y="233" fontSize="8.5" fontWeight="650" fill="var(--purple)">Zero-Ops ≠ Zero-Transform</text>
    </svg>
  );
}

function FunctionalDagPartitionSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Functional data engineering DAG showing pure task execution from immutable raw date partitions to staging and atomic partition swap"
    >
      <defs>
        <marker id="fnArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="16" y="18" width="190" height="184" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="111" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Immutable Raw Inputs
      </text>
      <rect x="30" y="52" width="162" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="111" y="69" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">raw_orders/ds=2025-03-01</text>
      <text x="111" y="82" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Read-only object prefix</text>

      <rect x="30" y="100" width="162" height="38" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="111" y="117" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">raw_orders/ds=2025-03-02</text>
      <text x="111" y="130" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Selected slice for run(ds)</text>

      <rect x="30" y="148" width="162" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="111" y="165" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">dim_fx_rates/ds=2025-03-02</text>
      <text x="111" y="178" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Snapshot input (never SELECT *)</text>

      <line x1="206" y1="119" x2="258" y2="119" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fnArrow)" />

      <rect x="262" y="42" width="236" height="138" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="380" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Pure Transform f(ds)
      </text>
      <text x="380" y="84" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        stage = transform(raw[ds], fx[ds])
      </text>
      <text x="380" y="106" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        1. Zero side effects / no global counters
      </text>
      <text x="380" y="124" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        2. Never reads target table’s own past
      </text>
      <text x="380" y="142" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        3. Writes isolated staging path first
      </text>
      <text x="380" y="162" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Retry or Backfill ⇒ Bitwise Identical
      </text>

      <line x1="498" y1="119" x2="550" y2="119" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fnArrow)" />

      <rect x="554" y="28" width="250" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="679" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Atomic Partition Publish
      </text>
      <rect x="568" y="64" width="222" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="679" y="83" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        INSERT OVERWRITE PARTITION (ds)
      </text>
      <text x="679" y="100" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        or Iceberg/Delta metadata pointer swap
      </text>
      <rect x="568" y="124" width="222" height="54" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="679" y="143" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Invariant: f(f(ds)) = f(ds)
      </text>
      <text x="679" y="160" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Readers never observe partial files
      </text>
    </svg>
  );
}

export const dataeng01Topic01EtlFunctional: Topic = {
  id: 'etl-elt-and-functional-pipelines',
  number: '1.1',
  title: 'Batch ETL, ELT, Zero-ETL & Functional Data Engineering',
  summary:
    'Understand why pipelines corrupt data on retries, compare ETL vs. ELT vs. Zero-ETL economics, and formalize Maxime Beauchemin’s Functional Data Engineering paradigm.',
  status: 'ready',
  sections: [
    {
      id: 'etl-elt-zero-etl-tradeoffs',
      number: '1.1.1',
      title: 'OLTP vs. OLAP, Batch ETL, ELT & Zero-ETL Trade-Offs',
      depth: 'concept',
      summary:
        'Trace how analytical workloads differ from transactional databases and why industry moved from external ETL servers to ELT and managed Zero-ETL replication.',
      terms: ['data pipeline', 'OLTP', 'OLAP', 'p99', 'buffer pool', 'WAL', 'B+Tree', 'LSM-Tree', 'MVCC', 'CDC', 'MPP', 'ETL', 'ELT', 'Zero-ETL', 'Medallion Architecture', 'schema-on-write', 'schema-on-read'],
      slides: [
        {
          id: 'what-is-a-data-pipeline',
          title: 'First Principles: What Is a Data Pipeline?',
          subtitle: 'Before moving a single byte, define the gap between apps that run the business and analytics that measure it.',
          tag: 'Basics & Vocabulary',
          takeaway: 'A data pipeline safely extracts history from live app databases (OLTP) and reshapes it into fast, trustworthy analytical tables (OLAP) without harming user latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PipelinePrimerSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title">Core Terms (Plain English)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Data Pipeline:</strong> Automated steps that copy, clean, join, and publish data on a schedule or stream.</li>
                    <li><strong>OLTP (Online Transaction Processing):</strong> Databases built for live app actions (e.g., placing an order, updating a password) — thousands of small reads/writes per second.</li>
                    <li><strong>OLAP (Online Analytical Processing):</strong> Systems built for reporting and ML — scanning millions or billions of historical rows at once.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)' }}>
                  <div className="panel-box-title">Why We Cannot Share One Database</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>p99 Tail Latency:</strong> The slowest 1% of user requests (e.g., 99 of 100 checkouts finish in &le; 15 ms). Heavy analytics queries wreck p99 latency.</li>
                    <li><strong>Lost History:</strong> An app table overwrites status from <code>PENDING</code> to <code>CANCELED</code> in place; pipelines preserve every historical state.</li>
                    <li><strong>Siloed Truth:</strong> Finance needs Postgres orders joined with Stripe fees and ad spend — data that never lives in one app DB.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          terms: ['data pipeline', 'OLTP', 'OLAP', 'p99'],
          notes: (
            <>
              <p>
                Start at the left box of the diagram above: every software company runs operational databases (such as
                PostgreSQL or MySQL) and emits event logs (clicks, payments). That operational world is called{' '}
                <strong>OLTP (Online Transaction Processing)</strong> because it handles thousands of tiny, fast user
                transactions every second.
              </p>
              <p>
                Follow the arrows left to right: a <strong>data pipeline</strong> moves copies of that data into an{' '}
                <strong>OLAP (Online Analytical Processing)</strong> store designed for analysts, finance dashboards, and
                machine learning teams. Why not just run SQL dashboards directly on the checkout database? Because
                analytical queries scan millions of rows, steal disk bandwidth and memory, and spike{' '}
                <strong>p99 tail latency</strong> (the slowest 1% of customer checkouts). Worse, operational databases
                overwrite past values in place, erasing the history analysts need.
              </p>
            </>
          ),
        },
        {
          id: 'row-vs-column-disk-physics',
          title: 'Physical Storage: Row-Oriented vs. Column-Oriented Files',
          subtitle: 'How bytes sit on disk explains why OLTP and OLAP databases have completely different internal engines.',
          tag: 'Disk Physics',
          takeaway: 'Row stores group all fields of one record together (fast point writes); column stores group all values of one field together (fast analytical scans + compression).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <RowVsColumnDiskSvg />
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">Buffer Pool</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    A reserved slice of fast RAM holding hot 4–16 KiB disk pages so repeated lookups never wait for SSD/disk reads.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">WAL (Write-Ahead Log)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    An append-only file recording every insert/update/delete <em>before</em> data pages change, enabling crash recovery and change streaming.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">B+Tree vs. LSM-Tree</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Two OLTP index layouts: <strong>B+Tree</strong> updates sorted tree pages in place (fast reads); <strong>LSM-Tree</strong> buffers writes in RAM and merges immutable sorted files (fast writes).
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['row-oriented', 'column-oriented', 'buffer pool', 'WAL', 'B+Tree', 'LSM-Tree'],
          notes: (
            <>
              <p>
                Look at the 3-row table at the top of the visual: three orders with <code>id</code>, <code>country</code>,
                and <code>total_usd</code>. Now compare the two halves below it:
              </p>
              <ol>
                <li>
                  <strong>Left (Row-Oriented):</strong> All fields of Row 1 sit next to each other, followed by Row 2, then
                  Row 3. When a user checks out, the OLTP engine inserts one contiguous tuple into a{' '}
                  <strong>B+Tree</strong> or <strong>LSM-Tree</strong>, logs the change to the{' '}
                  <strong>WAL (Write-Ahead Log)</strong> for crash safety, and keeps the hot page in its{' '}
                  <strong>buffer pool</strong>. That makes single-order lookups blazingly fast—but running{' '}
                  <code>SUM(total_usd)</code> forces the engine to load all 24 bytes (or 150 columns in real tables!)
                  just to read one number, evicting hot checkout pages from the buffer pool.
                </li>
                <li>
                  <strong>Right (Column-Oriented):</strong> All <code>id</code> values are packed together, then all{' '}
                  <code>country</code> values, then all <code>total_usd</code> values. Running <code>SUM(total_usd)</code>{' '}
                  reads <em>only</em> the highlighted third chunk (<code>[50, 80, 40]</code>). Because values of the same
                  type sit side by side, repeated strings like <code>"US"</code> compress tightly and numbers feed CPU
                  vector instructions (<strong>SIMD</strong>, Single Instruction Multiple Data, which adds 8 or 16 numbers
                  in one CPU cycle).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'cdc-and-mpp-primer',
          title: 'Vocabulary Primer: CDC, MPP & Medallion Zones',
          subtitle: 'Define the remaining architectural terms on-canvas before comparing OLTP vs. OLAP and ETL vs. ELT.',
          tag: 'Vocabulary',
          takeaway: 'CDC streams row changes from the WAL without polling; MPP splits analytical scans across many worker nodes; Medallion zones separate raw history from curated business tables.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Ingestion &amp; Compute Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>CDC (Change Data Capture):</strong> Continuously reading an OLTP database’s <code>WAL</code> to emit every <code>INSERT</code>, <code>UPDATE</code>, and <code>DELETE</code> as a stream—avoiding heavy <code>SELECT *</code> queries on production.</li>
                  <li><strong>MPP (Massively Parallel Processing):</strong> Splitting one large analytical query across many independent worker nodes so each scans and aggregates a slice of files in parallel.</li>
                  <li><strong>MVCC (Multi-Version Concurrency Control):</strong> Keeping temporary row versions in OLTP so readers see a consistent snapshot without blocking writers—long analytics scans delay cleanup of old versions.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Storage Zones &amp; Schema Timing</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Medallion Architecture:</strong> Organizing analytical tables into <strong>Bronze</strong> (raw immutable history), <strong>Silver</strong> (cleaned, deduplicated, joined), and <strong>Gold</strong> (business-ready KPIs).</li>
                  <li><strong>Schema-on-Write:</strong> Enforcing strict column names and data types <em>before</em> writing bytes into the table (classic warehouses).</li>
                  <li><strong>Schema-on-Read:</strong> Landing raw JSON/files first and parsing column types at query time (flexible, but shifts validation downstream).</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['CDC', 'MPP', 'MVCC', 'Medallion Architecture', 'schema-on-write', 'schema-on-read'],
          notes: (
            <>
              <p>
                Every data engineering system mixes two ideas from this slide: how data leaves the source safely (
                <strong>CDC</strong> reading the <code>WAL</code> instead of polling the live tables) and how the warehouse
                chews through terabytes quickly (<strong>MPP</strong> fan-out across many workers).
              </p>
              <p>
                Notice also how <strong>MVCC</strong> interacts with analytical queries on OLTP replicas: when an analyst
                runs a 20-minute query on a PostgreSQL read replica, PostgreSQL must keep every dead row version created
                during those 20 minutes so the query sees a stable snapshot—causing table bloat and slowing down later
                point lookups. Moving analytics to an OLAP store eliminates that coupling completely.
              </p>
            </>
          ),
        },
        {
          id: 'oltp-vs-olap-first-principles',
          title: 'Comparing OLTP vs. OLAP Workloads Side by Side',
          subtitle: 'OLTP optimizes point mutations under strict locks; OLAP optimizes billion-row columnar scans.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'Separating OLTP from OLAP protects transactional tail latency (p99) while unlocking vectorized columnar scans across years of history.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    OLTP (Online Transaction Processing)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Workload:</strong> Thousands of short queries/sec touching 1–10 rows (checkout, ledger debit, session write).</li>
                    <li><strong>Storage layout:</strong> Row-oriented pages (B+Tree / LSM-Tree) so inserting one order touches one contiguous tuple.</li>
                    <li><strong>State model:</strong> Mutable <em>current state</em> via <code>UPDATE</code>/<code>DELETE</code>; yesterday’s customer tier is overwritten.</li>
                    <li><strong>Analytical hazard:</strong> A single <code>GROUP BY</code> over 200M rows evicts the OLTP buffer pool and stalls customer checkouts.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    OLAP (Online Analytical Processing)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Workload:</strong> Fewer concurrent queries, each scanning 10<sup>7</sup>–10<sup>11</sup> rows across 5 of 150 columns.</li>
                    <li><strong>Storage layout:</strong> Columnar files (Parquet, ORC, Capacitor) on cheap object storage (S3/GCS) with SIMD execution.</li>
                    <li><strong>State model:</strong> Historical, append-mostly time series &amp; versioned snapshots across multiple source systems.</li>
                    <li><strong>Cost metric:</strong> Bytes scanned from object storage, shuffle network I/O, and CPU decompression cycles.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['OLTP', 'OLAP', 'buffer pool', 'columnar scan'],
          notes: (
            <>
              <p>
                Walk through the left card first, then compare line-by-line with the right card. An operational database
                (<strong>OLTP</strong>, like PostgreSQL or MySQL) keeps complete rows on 8–16 KiB pages indexed by a{' '}
                <strong>B+Tree</strong> (or <strong>LSM-Tree</strong>) and caches hot pages in a RAM{' '}
                <strong>buffer pool</strong>. Under <strong>MVCC</strong> (Multi-Version Concurrency Control), readers
                see a consistent point-in-time snapshot without blocking writers, while old row versions are cleaned up in
                the background. Running a 200-million-row <code>GROUP BY</code> forces sequential scans that flush that
                buffer pool and stall vacuuming, hurting checkout <strong>p99</strong> latency.
              </p>
              <p>
                Now inspect the right card: <strong>OLAP</strong> engines (Snowflake, BigQuery, ClickHouse, Trino,
                DuckDB) accept ~100 ms of query planning startup in exchange for scanning tens of gigabytes per second
                across compressed columnar files on object storage.
              </p>
              <Callout kind="invariant" title="History Is Lost Unless Captured">
                An OLTP database is optimized for <em>what is true right now</em>. Once an order status flips from{' '}
                <code>PENDING</code> to <code>CANCELED</code> or a customer moves from <code>Silver</code> to{' '}
                <code>Gold</code>, the OLTP row loses its prior state unless an ingestion pipeline captures every
                transition or periodic snapshot.
              </Callout>
            </>
          ),
        },
        {
          id: 'etl-elt-zero-etl-architecture',
          title: 'Batch ETL vs. ELT vs. Zero-ETL Architecture',
          subtitle: 'Moving transformation inside the warehouse eliminated re-extraction, while Zero-ETL only eliminates the ingestion hop.',
          tag: 'Architecture',
          takeaway: 'ELT decouples raw data capture from business logic; Zero-ETL automates raw replication into analytics storage, NOT semantic modeling.',
          visual: <EtlVsEltVsZeroEtlSvg />,
          terms: ['ETL', 'ELT', 'Zero-ETL', 'Bronze', 'Silver', 'Gold'],
          notes: (
            <>
              <p>
                Read the diagram row by row from top to bottom. Suppose an operational PostgreSQL cluster records{' '}
                <code>orders(order_id, user_id, total_cents, currency, updated_at)</code>, and Finance needs daily net
                revenue in USD after excluding test accounts and refunds:
              </p>
              <ul>
                <li>
                  <strong>Row 1 — Classic Batch ETL (1990s–2010s):</strong> Follow the left-to-right arrows: rows leave
                  the OLTP source, enter a middle-tier ETL server that filters, joins, and aggregates in flight, and only
                  the final curated result lands in expensive coupled warehouse disks. <em>Why it hurts:</em> raw bytes
                  were thrown away before loading, so a currency-rounding bug forces painful re-extraction from upstream
                  sources (if history still exists).
                </li>
                <li>
                  <strong>Row 2 — Modern ELT:</strong> Notice the middle box swapped places! Extraction loads raw,
                  untransformed partitions straight into cheap object-storage <strong>Bronze</strong> (~$0.023/GB-month),
                  and then elastic <strong>MPP</strong> SQL/Spark engines transform Bronze into cleaned{' '}
                  <strong>Silver</strong> and business-ready <strong>Gold</strong> tables. Fix a bug? Just re-run SQL on
                  immutable Bronze bytes.
                </li>
                <li>
                  <strong>Row 3 — Zero-ETL (2023–2026 managed offerings):</strong> Follow the dashed arrow: cloud vendors
                  (Aurora → Redshift, BigQuery CDC/Datastream) ship <code>WAL</code> log deltas via managed{' '}
                  <strong>CDC</strong> directly into analytical storage with no user-managed ingestion DAGs. However,{' '}
                  <strong>Zero-ETL is really Zero-E(L)</strong>: mirrored tables still contain raw schemas, soft
                  deletes, and un-conformed keys, so you still run SQL transforms to build Gold metrics.
                </li>
              </ul>
              <Callout kind="pitfall" title="When Classic ETL Still Beats ELT">
                Never blindly load regulated PII (raw credit cards, unmasked SSNs, HIPAA fields) or 10 TB/day of
                high-entropy JSON debug payloads into a shared warehouse Bronze bucket just because “we do ELT.”
                Pre-load redaction, tokenization, and coarse projection (lightweight <strong>EtLT</strong>) shrinks
                egress, warehouse storage, and compliance blast radius.
              </Callout>
            </>
          ),
        },
        {
          id: 'etl-elt-cost-comparison',
          title: 'Trade-Off Profile: Latency, Re-Run Cost & Governance',
          subtitle: 'Quantitative comparison across the three ingestion-and-transformation topologies.',
          tag: 'Trade-Offs',
          visual: (
            <MetricChart
              title="Typical Operational Characteristics (Lower = Less Friction / Faster Recovery)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                {
                  label: 'ETL — Logic Bug Recovery',
                  sublabel: 'Must re-pull or backfill from upstream OLTP/APIs',
                  value: 92,
                  displayValue: 'Hours–Days',
                  tone: 'danger',
                },
                {
                  label: 'ELT — Logic Bug Recovery',
                  sublabel: 'Recompute SQL/Spark directly from Bronze raw prefix',
                  value: 18,
                  displayValue: 'Minutes',
                  tone: 'ok',
                },
                {
                  label: 'ELT — PII Exposure Blast Radius',
                  sublabel: 'Raw operational columns land before masking if unredacted',
                  value: 74,
                  displayValue: 'High (unless EtLT)',
                  tone: 'warn',
                },
                {
                  label: 'Zero-ETL — Ingestion Ops Overhead',
                  sublabel: 'Managed WAL/storage sync; still needs Gold SQL models',
                  value: 14,
                  displayValue: 'Near-Zero Ops',
                  tone: 'purple',
                },
              ]}
              footnote="Qualitative engineering friction index calibrated from typical multi-terabyte warehouse deployments."
            />
          ),
          terms: ['EtLT', 'backfill recovery', 'Bronze layer'],
          notes: (
            <>
              <p>
                Compare the first two bars of the chart: because <strong>ETL</strong> discards raw inputs before loading,
                fixing a bug in a revenue formula takes hours or days of upstream re-extraction. Switching to{' '}
                <strong>ELT</strong> keeps immutable raw partitions in Bronze so fixing the same bug takes minutes of
                recomputation.
              </p>
              <p>
                The third bar highlights ELT’s main operational trap: dumping unredacted tables into Bronze increases PII
                exposure unless you apply a tiny stateless masking step before landing (often called{' '}
                <strong>EtLT</strong>). The fourth bar shows why <strong>Zero-ETL</strong> shines when your OLTP and
                warehouse live inside one cloud provider—ingestion ops drop near zero, while Gold modeling remains your
                team’s responsibility.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'functional-data-engineering',
      number: '1.1.2',
      title: 'Functional Data Engineering: Pure Tasks, Idempotency & Backfills',
      depth: 'mechanism',
      summary:
        'Apply Maxime Beauchemin’s Functional Data Engineering axioms to eliminate duplicate-row corruption, non-deterministic retries, and brittle backfills.',
      prerequisites: ['Section 1.1.1 (ELT Bronze/Silver/Gold)'],
      terms: ['Functional Data Engineering', 'idempotency', 'pure function', 'partition overwrite', 'dynamic partition overwrite', 'backfill', 'mutability'],
      slides: [
        {
          id: 'why-imperative-pipelines-corrupt',
          title: 'Why Imperative Pipelines Corrupt Data Under Retries',
          subtitle: 'Real pipelines fail at 3 AM, retry partially, and re-run 30-day backfills. Mutable state turns retries into silent data corruption.',
          tag: 'Failure Trace',
          visual: (
            <StateTrace
              title="Trace: Naive APPEND vs. Functional Partition Overwrite on Retry + Late Event"
              columns={['Pipeline Property', 'Observed Table State', 'Transition']}
              steps={[
                {
                  label: 'Initial Run (ds=2025-03-02)',
                  status: 'normal',
                  summary: 'Batch job reads 1 order ($250) from raw_orders/ds=2025-03-02 and writes daily_rev.',
                  state: {
                    'raw_orders[03-02]': 'ORD-201 ($250)',
                    'APPEND target[03-02]': '1 row · SUM = $250',
                    'OVERWRITE target[03-02]': '1 row · SUM = $250',
                    'Idempotency f(f(x))=f(x)': 'Untested (1st run)',
                  },
                },
                {
                  label: 'Network Timeout + Scheduler Retry',
                  status: 'fault',
                  summary: 'Worker wrote rows then timed out before committing task ACK. Orchestrator retries ds=2025-03-02.',
                  state: {
                    'raw_orders[03-02]': 'ORD-201 ($250)',
                    'APPEND target[03-02]': '2 rows (ORD-201 x2) · SUM = $500 [CORRUPT!]',
                    'OVERWRITE target[03-02]': '1 row · SUM = $250',
                    'Idempotency f(f(x))=f(x)': 'APPEND VIOLATED · OVERWRITE HOLDS',
                  },
                },
                {
                  label: 'Logic v2 Backfill (Drop Canceled)',
                  status: 'ok',
                  summary: 'Engineering deploys v2 SQL filtering out canceled ORD-201 and backfills March.',
                  state: {
                    'raw_orders[03-02]': 'ORD-201 (CANCELED), ORD-202 ($90)',
                    'APPEND target[03-02]': '3 rows · SUM = $590 [ZOMBIES + DUPS!]',
                    'OVERWRITE target[03-02]': '1 row (ORD-202) · SUM = $90',
                    'Idempotency f(f(x))=f(x)': 'OVERWRITE BITWISE CLEAN',
                  },
                },
              ]}
            />
          ),
          terms: ['retry corruption', 'zombie row', 'idempotency'],
          notes: (
            <>
              <p>
                Distributed schedulers (Airflow, Dagster, Spark executors) provide <strong>at-least-once</strong> task
                execution: a network blip after committing data or a spot-instance preemption causes the task to run
                twice. If your transformation executes <code>INSERT INTO target SELECT ...</code> (append) or mutates a
                running cumulative counter in place, every retry silently inflates metrics.
              </p>
              <p>
                Even subtle <code>MERGE INTO</code> (upsert) pipelines fail during logic backfills: if v2 of your SQL
                starts excluding test users or canceled orders that v1 previously wrote, <code>MERGE</code> only
                updates or inserts keys present in the new query result — leaving deleted-by-filter{' '}
                <strong>zombie rows</strong> permanently behind in the target partition!
              </p>
            </>
          ),
        },
        {
          id: 'functional-data-engineering-axioms',
          title: 'Maxime Beauchemin’s Functional Data Engineering Paradigm',
          subtitle: 'Treat every pipeline task as a pure mathematical function mapping immutable input partitions to an immutable output partition.',
          tag: 'Formal Theory',
          takeaway: 'Pure tasks + immutable partitioned inputs + atomic partition overwrites guarantee determinism, safe parallel backfills, and f(f(P)) = f(P) idempotency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FunctionalDagPartitionSvg />
              <Derivation
                title="Formal Invariants of a Functional ETL Task"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Pure Partition Function',
                    tex: 'P_{\\text{out}}(d) = f\\!\\left(P_{\\text{in}}^{(1)}(d),\\; P_{\\text{in}}^{(2)}(d),\\; \\theta_{\\text{code}}\\right)',
                    note: 'Output for partition key d depends ONLY on explicit immutable input partitions and versioned code θ — never on wall-clock NOW(), random seeds, or the previous state of P_out(d).',
                  },
                  {
                    label: '2. Idempotency under Arbitrary Retries',
                    tex: '\\text{publish}\\big(f(x),\\; d\\big) \\circ \\text{publish}\\big(f(x),\\; d\\big) \\;\\equiv\\; \\text{publish}\\big(f(x),\\; d\\big)',
                    note: 'Publishing via atomic partition overwrite (INSERT OVERWRITE / metadata swap) guarantees that running task(d) 1 time or 10 times yields the exact same bytes and row counts.',
                  },
                  {
                    label: '3. Parallel Partition Independence (Commutative Backfill)',
                    tex: 'd_i \\neq d_j \\;\\implies\\; \\text{writes}(d_i) \\cap \\text{writes}(d_j) = \\emptyset',
                    note: 'Because day d_i never writes into day d_j, you can backfill 365 days across 365 parallel workers without locks, race conditions, or sequential order dependencies.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Functional Data Engineering', 'pure function', 'idempotency', 'atomic partition overwrite', 'backfill'],
          notes: (
            <>
              <p>
                In his landmark 2018 essay <em>Functional Data Engineering — a modern paradigm for batch data processing</em>,
                Maxime Beauchemin (creator of Apache Airflow and Superset) transferred functional programming guarantees
                (immutability, referential transparency, pure functions) to batch data pipelines:
              </p>
              <ol>
                <li>
                  <strong>Immutable Partitions (No <code>UPDATE</code> / <code>DELETE</code> in place):</strong>{' '}
                  Datasets are partitioned by logical execution date (e.g., <code>ds=2025-03-02</code>) or event hour.
                  Once materialized, a partition is never partially patched in place; it is replaced atomically as a
                  whole unit.
                </li>
                <li>
                  <strong>Pure Tasks (No <code>CURRENT_TIMESTAMP()</code> or Self-Reads):</strong> If a task filters
                  with <code>WHERE created_at &gt;= CURRENT_DATE - 7</code> instead of the scheduler’s explicit{' '}
                  <code>ds</code> parameter, re-running <code>2025-03-02</code> three months later produces totally
                  different results! Likewise, cumulative tables that read <code>target[ds-1]</code> break parallel
                  backfills unless explicitly modeled as sequential DAG chains.
                </li>
                <li>
                  <strong>Reproducibility &amp; Time-Travel:</strong> When upstream dimensions change over time, a pure
                  task joins against <em>dated dimension snapshots</em> (<code>dim_user/ds=&#123;&#123; ds &#125;&#125;</code>)
                  or SCD Type 2 ranges rather than an unversioned mutable table.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Functional Data Engineering — a modern paradigm for batch data processing',
              authors: 'Maxime Beauchemin',
              year: 2018,
              note: 'Formalized pure tasks, immutable partitions, and deterministic backfills in modern data engineering.',
            },
          ],
        },
        {
          id: 'atomic-partition-overwrite-code',
          title: 'Core Mechanism: Staging-to-Target Atomic Partition Swap',
          subtitle: 'Never delete target partitions and insert slowly while BI dashboards read the table — stage first, validate, then swap metadata atomically.',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="Idempotent Partition Overwrite via SQL / Iceberg-Style Staging"
              filename="daily_orders_gold.sql"
              language="sql"
              code={`-- 1. Build pure output in isolated partition-scoped stage
CREATE OR REPLACE TEMP TABLE stg_orders_day AS
SELECT
  o.order_id,
  o.user_id,
  o.total_cents / 100.0 * fx.usd_rate AS revenue_usd,
  DATE('{{ ds }}') AS ds
FROM bronze.raw_orders o
JOIN silver.dim_fx_rates fx
  ON o.currency = fx.currency AND fx.ds = DATE('{{ ds }}')
WHERE o.ds = DATE('{{ ds }}')
  AND o.status <> 'CANCELED';

-- 2. Data-quality gate before touching production readers
-- (Abort before publish if row_count = 0 or duplicate order_id)

-- 3. Atomic single-partition replacement (zero zombie rows)
INSERT OVERWRITE gold.fact_orders PARTITION (ds = DATE('{{ ds }}'))
SELECT order_id, user_id, revenue_usd
FROM stg_orders_day;`}
              steps={[
                {
                  title: 'Explicit Partition Parameter ({{ ds }})',
                  lines: [2, 10, 11],
                  tag: 'Purity',
                  explanation:
                    'Both raw_orders and dim_fx_rates are pinned strictly to {{ ds }} — never CURRENT_DATE(). Re-running this script in 2027 for 2025-03-02 reads the exact same inputs.',
                },
                {
                  title: 'Stage Before Publish (WAP Pattern)',
                  lines: [1, 2, 14, 15],
                  tag: 'Isolation',
                  explanation:
                    'Computing into a temporary/branch staging table prevents BI dashboards from reading an empty or half-written partition if the query fails mid-execution.',
                },
                {
                  title: 'Atomic Partition Overwrite',
                  lines: [17, 18, 19],
                  tag: 'Idempotency',
                  explanation:
                    'INSERT OVERWRITE (or Spark dynamic partition overwrite / Iceberg REPLACE PARTITIONS) atomically swaps the metadata pointer for ds={{ ds }}, eliminating both duplicates on retry and zombie rows from changed filters.',
                },
              ]}
            />
          ),
          terms: ['INSERT OVERWRITE', 'dynamic partition overwrite', 'Write-Audit-Publish', 'staging swap'],
          notes: (
            <>
              <p>
                Notice a critical Spark / Hive trap: in legacy Spark SQL, <code>INSERT OVERWRITE TABLE tbl PARTITION (ds)</code>{' '}
                with static mode or misconfigured <code>spark.sql.sources.partitionOverwriteMode=static</code> can wipe{' '}
                <strong>all partitions in the entire table</strong> rather than just the partitions present in the
                output DataFrame! Always set <code>partitionOverwriteMode=dynamic</code> — or better yet, use explicit
                transactional table formats (Apache Iceberg <code>REPLACE WHERE</code> / Delta Lake <code>replaceWhere</code>),
                which perform optimistic-concurrency metadata swaps with strict partition predicates.
              </p>
              <Callout kind="production" title="Handling Cross-Partition Late Arrivals">
                What if an order created on <code>2025-03-01</code> arrives in the <code>2025-03-03</code> ingestion
                batch? You have two principled options: (1) partition Bronze by <em>ingestion date</em> and Silver/Gold
                by <em>event date</em> using a rolling lookback window (e.g., recompute <code>[ds-3, ds]</code> via
                dynamic partition overwrite), or (2) use an open table format’s transactional <code>MERGE</code>{' '}
                paired with deterministic <code>ROW_NUMBER()</code> deduplication over the full window.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-functional-pipelines',
          title: 'Retrieval Check: Diagnosing a Broken Backfill',
          subtitle: 'Spot why a “seemingly idempotent” MERGE pipeline silently corrupts historical metrics after a filter change.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your team maintains gold.daily_revenue using MERGE INTO gold.daily_revenue USING (...) ON target.order_id = source.order_id WHEN MATCHED THEN UPDATE SET ... WHEN NOT MATCHED THEN INSERT .... Last month, fraud orders were included; today you push a SQL fix adding WHERE is_fraud = false and backfill the last 90 days."
              prompt="Why does Finance report that fraud revenue from last month STILL appears in gold.daily_revenue after the backfill succeeded?"
              options={[
                {
                  id: 'a',
                  label: 'MERGE only updates or inserts keys emitted by the new source query — rows excluded by WHERE is_fraud = false are never matched and remain as zombie rows in target',
                  detail: 'Without WHEN NOT MATCHED BY SOURCE THEN DELETE or full partition overwrite, removed records persist forever',
                },
                {
                  id: 'b',
                  label: 'ELT pipelines cannot recompute past partitions once data leaves the OLTP database',
                  detail: 'Bronze layer data is automatically purged after 24 hours',
                },
                {
                  id: 'c',
                  label: 'OLTP buffer pool eviction dropped the fraud flag during the warehouse MERGE',
                  detail: 'Warehouse SQL shares the OLTP RAM pool',
                },
                {
                  id: 'd',
                  label: 'Zero-ETL replication forbids WHERE filters inside Gold SQL views',
                  detail: 'Zero-ETL enforces read-only schemas',
                },
              ]}
              correctId="a"
              explanation="Standard MERGE INTO without a WHEN NOT MATCHED BY SOURCE THEN DELETE (scoped to the partition!) only mutates keys present in the new query output. When business logic tightens a WHERE filter to exclude fraud or canceled records, previously written rows are simply skipped and stay behind as zombie rows. Atomic partition overwrite (or Iceberg/Delta replaceWhere) guarantees the target partition equals f(inputs) with zero zombie state."
            />
          ),
          terms: ['MERGE INTO', 'zombie row', 'replaceWhere', 'partition overwrite'],
          notes: (
            <p>
              Whenever a pipeline changes filtering semantics (new exclusion rules, deduplication changes, bot filtering),
              <code>INSERT OVERWRITE</code> / <code>replaceWhere</code> is strictly safer than key-matched upserts.
            </p>
          ),
        },
      ],
    },
  ],
};
