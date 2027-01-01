import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';
import { FunctionalPipelineScdLab } from './labs/FunctionalPipelineScdLab';

function InmonVaultObtSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Inmon 3NF Corporate Information Factory, Data Vault 2.0 Hubs Links Satellites, and One Big Table denormalization"
    >
      {/* Column 1: Inmon */}
      <rect x="14" y="14" width="246" height="236" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="137" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Inmon (CIF · Top-Down 3NF)
      </text>
      <rect x="36" y="52" width="202" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="137" y="71" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">Enterprise 3NF EDW</text>
      <text x="137" y="85" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Normalized atomic subject areas</text>
      <line x1="137" y1="96" x2="137" y2="118" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="36" y="120" width="202" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="137" y="139" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--accent)">Departmental Data Marts</text>
      <text x="137" y="153" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">Derived Star schemas for BI</text>
      <text x="137" y="190" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">High upfront modeling rigor;</text>
      <text x="137" y="205" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">slow to absorb new sources.</text>

      {/* Column 2: Data Vault 2.0 */}
      <rect x="287" y="14" width="256" height="236" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="415" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Data Vault 2.0 (Hub / Link / Sat)
      </text>

      <rect x="303" y="54" width="102" height="46" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="354" y="73" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">HUB_CUST</text>
      <text x="354" y="88" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">hk, bk, load_dts</text>

      <rect x="425" y="54" width="102" height="46" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="476" y="73" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">HUB_ORDER</text>
      <text x="476" y="88" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">hk, bk, load_dts</text>

      <rect x="364" y="114" width="102" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="415" y="131" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">LNK_CUST_ORD</text>
      <text x="415" y="145" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">M:N hash keys</text>

      <line x1="354" y1="100" x2="386" y2="114" stroke="var(--text-muted)" strokeWidth="1.2" />
      <line x1="476" y1="100" x2="444" y2="114" stroke="var(--text-muted)" strokeWidth="1.2" />

      <rect x="303" y="168" width="224" height="42" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="415" y="185" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">SAT_CUST_PROFILE (Insert-Only)</text>
      <text x="415" y="199" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">hk + load_dts + hash_diff + attrs</text>
      <text x="415" y="232" textAnchor="middle" fontSize="8" fill="var(--text-muted)">hk=hash key · bk=business key · load_dts=load time</text>

      {/* Column 3: OBT */}
      <rect x="570" y="14" width="236" height="236" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="688" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        One Big Table (OBT)
      </text>
      <rect x="588" y="54" width="200" height="106" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="688" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        obt_order_lines
      </text>
      <text x="688" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        order_id, line_id, qty, usd
      </text>
      <text x="688" y="110" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        + cust_tier_at_order, region
      </text>
      <text x="688" y="126" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        + sku, brand, category
      </text>
      <text x="688" y="144" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Pre-joined at ETL/Gold build time
      </text>
      <text x="688" y="188" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Zero query-time joins!</text>
      <text x="688" y="204" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Fastest BI / ML feature scan,</text>
      <text x="688" y="220" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">but dimension edits rewrite history.</text>
    </svg>
  );
}

export const dataeng01Topic03VaultObtLab: Topic = {
  id: 'inmon-datavault-obt-and-lab',
  number: '1.3',
  title: 'Inmon vs. Data Vault 2.0 vs. One Big Table (OBT) & Interactive Lab',
  summary:
    'Compare macro-modeling architectures (Inmon 3NF, Data Vault 2.0 Hubs/Links/Satellites, and OBT), quantify join-shuffle vs. denormalization costs, and experiment in the interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'inmon-datavault-obt-comparison',
      number: '1.3.1',
      title: 'Inmon, Data Vault 2.0 & One Big Table: Architecture & Cost Physics',
      depth: 'sota',
      summary:
        'See when enterprise auditability justifies Data Vault 2.0, why OBT dominates columnar BI read latency, and how to size the trade-off mathematically.',
      prerequisites: ['Section 1.2.1 (Kimball Star Schema)', 'Section 1.2.2 (SCD Type 2)'],
      terms: ['Inmon', 'Data Vault 2.0', 'Hub', 'Link', 'Satellite', 'PIT table', 'Bridge table', 'One Big Table', 'hash_diff'],
      slides: [
        {
          id: 'macro-modeling-paradigms',
          title: 'Three Macro-Modeling Paradigms: Inmon vs. Data Vault 2.0 vs. OBT',
          subtitle: 'Each paradigm optimizes a different axis: enterprise normalization, parallel audit ingestion, or zero-join query speed.',
          tag: 'Architecture',
          takeaway: 'Keep Data Vault / Kimball Star in the Silver warehouse core and materialize OBT Gold marts only for hot, join-heavy BI & ML read patterns.',
          visual: <InmonVaultObtSvg />,
          terms: ['Inmon', 'Data Vault 2.0', 'Hub', 'Link', 'Satellite', 'One Big Table'],
          notes: (
            <>
              <p>
                Beyond Kimball’s Star Schema, three enterprise modeling approaches dominate Staff-level architecture
                reviews:
              </p>
              <ul>
                <li>
                  <strong>Bill Inmon (Corporate Information Factory):</strong> Top-down enterprise{' '}
                  <strong>3NF</strong> integration layer first, then project-specific Star data marts downstream. Gives a
                  single normalized source of truth, but demands heavy upfront enterprise consensus before delivering BI
                  value.
                </li>
                <li>
                  <strong>Data Vault 2.0 (Dan Linstedt):</strong> Designed for regulated enterprises (banking, healthcare,
                  defense) ingesting dozens of rapidly changing source systems with strict <strong>100% insert-only
                  auditability</strong>:
                  <ul>
                    <li>
                      <strong>Hubs:</strong> Unique business keys (e.g., <code>customer_id</code>) paired with a
                      deterministic hash key (<code>hk_customer = MD5/SHA256(bk)</code>), <code>load_dts</code>, and{' '}
                      <code>record_source</code>.
                    </li>
                    <li>
                      <strong>Links:</strong> Many-to-many associations between Hubs (<code>hk_customer</code> +{' '}
                      <code>hk_order</code>) — absorbing cardinality changes (1:N becoming M:N) without altering existing
                      tables!
                    </li>
                    <li>
                      <strong>Satellites:</strong> Descriptive attributes hanging off a Hub or Link, storing insert-only
                      history keyed by <code>(hk, load_dts)</code> with a <code>hash_diff</code> over all attribute
                      columns for fast change detection.
                    </li>
                  </ul>
                  <em>Cost:</em> Querying a raw Vault directly requires 6–12 joins; teams build{' '}
                  <strong>PIT (Point-In-Time)</strong> and <strong>Bridge</strong> helper tables in the Business Vault
                  to assemble Star/OBT views quickly.
                </li>
                <li>
                  <strong>One Big Table (OBT):</strong> Pre-join the fact table with all conformed dimensions into a
                  single wide, flat, columnar table (50–300 columns). On cloud columnar warehouses (BigQuery,
                  Snowflake, ClickHouse, DuckDB), OBT eliminates network hash-join shuffles at query time and works
                  seamlessly with self-serve BI tools — at the cost of rewriting historical OBT partitions whenever a
                  dimension attribute changes retroactively (e.g., Type-1 category rename).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Building a Scalable Data Warehouse with Data Vault 2.0',
              authors: 'Daniel Linstedt & Michael Olschimke',
              year: 2015,
              note: 'Defines Hubs, Links, Satellites, deterministic hash keys, and PIT/Bridge performance patterns.',
            },
            {
              label: 'The Data Warehouse Toolkit (3rd Ed.)',
              authors: 'Ralph Kimball & Margy Ross',
              year: 2013,
              note: 'Canonical specification of Bus Matrix, Conformed Dimensions, and SCD Types 1–6.',
            },
          ],
        },
        {
          id: 'obt-vs-star-cost-math',
          title: 'First-Principles Sizing: Star Join Shuffle vs. OBT Columnar Scan',
          subtitle: 'Why OBT wins on read throughput in columnar formats — and where wide-table update amplification bites back.',
          tag: 'Cost Model',
          visual: (
            <Derivation
              title="Analytic Read vs. Dimension-Mutation Amplification"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Columnar Projection Cost (Scan Bytes)',
                  tex: 'B_{\\text{scan}} \\approx \\sum_{c \\in Q_{\\text{cols}}} \\frac{N_{\\text{rows}} \\cdot w_c}{\\rho_c}',
                  note: 'Because Parquet/Snowflake/BigQuery read ONLY projected columns Q_cols with compression ratio ρ_c (often 5–20× via RLE/dictionary on repeated dimension strings), adding 80 unused dimension columns to OBT adds ~0 bytes to selective scans!',
                },
                {
                  label: '2. Star Schema Distributed Join Tax',
                  tex: 'T_{\\text{star}} = T_{\\text{scan}}(F) + \\sum_{i} \\big(T_{\\text{build}}(D_i) + T_{\\text{probe/shuffle}}(F, D_i)\\big)',
                  note: 'Small dimensions fit in broadcast joins (~low cost), but large dimensions (e.g., 200M-row dim_customer) exceed broadcast thresholds and trigger distributed hash-shuffle of the terabyte fact table.',
                },
                {
                  label: '3. OBT Write Amplification on Type-1 Dimension Edits',
                  tex: 'W_{\\text{OBT}} = |F_{\\text{total}}| \\gg W_{\\text{Star}} = |D_{\\text{changed}}|',
                  note: 'Renaming 1 product category in Star updates 100 rows in dim_product. In OBT, updating that Type-1 attribute forces rewriting multi-terabyte historical fact partitions!',
                },
              ]}
            />
          ),
          terms: ['columnar projection', 'broadcast join', 'shuffle join', 'write amplification'],
          notes: (
            <>
              <p>
                Notice how each step of the derivation compares read speed against write cost using concrete numbers.
                Imagine a 100-million-row orders table (<code>N_rows = 10^8</code>) with 200 columns, where a dashboard
                reads 4 columns (<code>Q_cols</code>) averaging 8 bytes each (<code>w_c</code>) compressed 8× (
                <code>rho_c = 8</code>) by columnar dictionary/RLE encoding:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Columnar Scan):</strong> Scanning those 4 columns reads{' '}
                  <code>10^8 × 4 × 8 / 8 = 400 MB</code>—ignoring the other 196 OBT columns completely!
                </li>
                <li>
                  <strong>Step 2 (Star Join Shuffle):</strong> Joining a 200M-row customer dimension that exceeds
                  broadcast memory forces the query engine to hash-partition and shuffle gigabytes across the network.
                </li>
                <li>
                  <strong>Step 3 (OBT Write Amplification):</strong> If 1 product category gets renamed in place (Type 1),
                  updating Star touches 100 rows in <code>dim_product</code> (<code>|D_changed|</code>), whereas updating
                  OBT forces rewriting every historical partition of the fact table (<code>|F_total|</code>).
                </li>
              </ul>
              <p>
                This asymmetry explains the modern hybrid pattern: keep your canonical <strong>Silver</strong> core as a
                Star Schema (or Data Vault in regulated firms) so updates stay <code>O(|D|)</code>, and materialize
                targeted <strong>Gold OBT</strong> marts for latency-critical BI dashboards and ML training sets.
              </p>
            </>
          ),
        },
        {
          id: 'modeling-workload-benchmarks',
          title: 'Engineering Trade-Offs Across Modeling Approaches',
          subtitle: 'Comparing ingestion parallelism, query join complexity, and schema-change blast radius.',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Relative Engineering Characteristics by Modeling Style"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                {
                  label: 'OBT — Query-Time Join Hops',
                  sublabel: 'Pre-joined flat table; 0 joins per BI query',
                  value: 5,
                  displayValue: '0 joins',
                  tone: 'ok',
                },
                {
                  label: 'Kimball Star — Query-Time Join Hops',
                  sublabel: '1-hop star joins from fact to conformed dims',
                  value: 35,
                  displayValue: '3–6 joins',
                  tone: 'accent',
                },
                {
                  label: 'Data Vault 2.0 (Raw) — Query Join Hops',
                  sublabel: 'Hub ↔ Link ↔ Satellite traversal (needs PIT)',
                  value: 88,
                  displayValue: '8–18 joins',
                  tone: 'warn',
                },
                {
                  label: 'OBT — Type-1 Backfill Write Amplification',
                  sublabel: 'Must rewrite historical fact partitions on dim edit',
                  value: 95,
                  displayValue: 'O(Fact rows)',
                  tone: 'danger',
                },
              ]}
              footnote="Use PIT/Bridge views over Data Vault or materialize Gold OBT marts from a Kimball Star Silver layer."
            />
          ),
          terms: ['PIT table', 'Gold OBT', 'Silver Star'],
          notes: (
            <>
              <p>
                Read the four horizontal bars from top to bottom as a trade-off between query-time join work and write-time
                rewrite cost. Notice the green top bar: <strong>OBT</strong> runs with 0 query-time joins, which makes BI
                dashboards fast. Contrast that with the orange third bar: raw <strong>Data Vault 2.0</strong> requires
                traversing 8–18 Hub/Link/Satellite tables unless you build pre-joined <strong>PIT (Point-In-Time)</strong>{' '}
                and <strong>Bridge</strong> helper tables.
              </p>
              <p>
                Finally, look at the red bottom bar: OBT’s Achilles heel is write amplification—changing a single
                Type-1 dimension attribute forces rewriting historical fact partitions. Combining a normalized Silver Star
                (or Data Vault) with targeted Gold OBT marts captures the best of both worlds.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'interactive-lab-and-triage',
      number: '1.3.2',
      title: 'Interactive Lab & Staff Production Triage',
      depth: 'sota',
      summary:
        'Experiment hands-on with partition overwrites, zombie-row MERGE traps, and SCD Types 1–6 row versioning, then test your intuition on a production sizing check.',
      prerequisites: ['Section 1.1.2 (Functional Pipelines)', 'Section 1.2.2 (SCD Types 1–6)'],
      terms: ['backfill storm', 'partition granularity', 'small-file explosion', 'SCD Type 6'],
      slides: [
        {
          id: 'functional-pipeline-scd-lab-slide',
          title: 'Interactive Lab: Functional Backfills & SCD Types 1–6',
          subtitle: 'Switch between Pipeline Determinism (Tab 1) and SCD Row Versioning (Tab 2) to observe failures and invariants live.',
          tag: 'Interactive Lab',
          visual: <FunctionalPipelineScdLab />,
          terms: ['partition overwrite', 'idempotency', 'SCD Type 2', 'SCD Type 6'],
          notes: (
            <>
              <p>
                <strong>Try these experiments in the lab above:</strong>
              </p>
              <ol>
                <li>
                  In <strong>Functional Backfills</strong>, select <em>Naive Append</em> and click{' '}
                  <em>Retry Batch ds=2025-03-02</em> — watch revenue double silently. Switch to{' '}
                  <em>Mutable Upsert (MERGE)</em> and click <em>Backfill v2 (Drop Canceled ORD-101)</em> — observe how{' '}
                  <code>ORD-101</code> remains as a permanent zombie row! Finally test{' '}
                  <em>Functional Partition Overwrite</em> across all three actions.
                </li>
                <li>
                  In <strong>SCD Types 1–6</strong>, step through the 3 tier upgrades and compare{' '}
                  <em>Point-in-Time Revenue</em> under Type 1 (misattributes Jan/Feb revenue), Type 3 (forgets Silver
                  after the 2nd upgrade), Type 2 (exact history), and Type 6 (exposes both historical and current tier in
                  every row).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'staff-production-triage-ch1',
          title: 'Staff Production Playbook: Partition Sizing & Backfill Triage',
          subtitle: 'Avoid the two most expensive production incidents in functional batch pipelines: over-partitioning and unthrottled backfill storms.',
          tag: 'Production Ops',
          fragments: 1,
          takeaway: 'Target 128 MB–1 GB files per partition; too-fine hourly/user partitions cause metadata explosions, while unbounded backfills DoS downstream warehouses.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Partition Granularity Sizing Math
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Anti-pattern:</strong> Partitioning a 50 GB/day table by <code>(ds, hour, country)</code> with 200 countries creates <code>4,800</code> partitions/day (~10 KB each!).</li>
                    <li><strong>Consequence:</strong> Object-store <code>LIST</code>/<code>HEAD</code> metadata latency + Spark/Trino planning overhead dominates actual query I/O (10× slower scans, 100× higher S3 API cost).</li>
                    <li><strong>Rule of thumb:</strong> Size partitions for <code>&gt; 128 MB–1 GB</code> per partition/file (daily <code>ds</code> for &lt;50 GB/day; hourly only at TB/day scale; push high-cardinality keys like <code>country</code> into clustering/Z-order sort keys).</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Backfill Storm Mitigation Checklist
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>1. Concurrency caps:</strong> Cap backfill DAG parallelism (<code>max_active_runs</code> / dedicated warehouse pool) so 365 parallel days don’t starve live SLA pipelines.</li>
                    <li><strong>2. Incremental vs. range-coalesced backfill:</strong> Combine 30 days into 1–3 multi-day Spark/SQL jobs with dynamic partition overwrite instead of 30 separate cluster spin-ups.</li>
                    <li><strong>3. Dry-run row-count diff:</strong> Validate staging partition vs. production before swapping metadata pointers (Write-Audit-Publish).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['over-partitioning', 'small-file explosion', 'backfill storm', 'Write-Audit-Publish'],
          notes: (
            <>
              <p>
                Walk through both panels as a production checklist before launching any daily or hourly pipeline:
              </p>
              <p>
                On the left, check your file-size math: dividing 50 GB/day across <code>24 hours × 200 countries</code>{' '}
                yields 4,800 tiny ~10 KB files per day. Object stores like S3 charge per <code>LIST</code>/<code>GET</code>{' '}
                request and spend more time opening tiny files than reading data! Keep partitions coarse enough to yield{' '}
                <strong>128 MB–1 GB files</strong>, and push high-cardinality filter keys into clustering/sorting.
              </p>
              <p>
                On the right, protect production SLAs before launching a multi-month backfill by capping concurrency and
                coalescing date ranges, then verify staging row counts before swapping pointers.
              </p>
              <Callout kind="production" title="Production Incident Signature: 100,000 Tiny Parquet Files">
                When a query scanning 10 GB takes 4 minutes instead of 2 seconds, check file count first:{' '}
                <code>SELECT COUNT(*), AVG(file_size_bytes) FROM table$files</code>. Almost every time, functional
                sub-partitioning by a high-cardinality column shattered data into sub-megabyte files. Coalesce partitions
                and move high-cardinality columns into table clustering/sorting!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-vault-obt-partitioning',
          title: 'Retrieval Check: Modeling Choice & Partition Granularity',
          subtitle: 'Synthesize Chapter 1 trade-offs across Data Vault, OBT, and partition physics.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A fintech platform ingests 40 GB/day of transaction events from 12 microservice databases into a cloud lakehouse. Compliance demands an immutable, source-traceable audit log of every historical attribute change, while analysts complain their Looker dashboards time out scanning 10-way joins. Meanwhile, an engineer proposes partitioning fact_tx by (ds, hour, merchant_id) with 8,000 merchants."
              prompt="Which architecture and partitioning decision is sound?"
              options={[
                {
                  id: 'a',
                  label: 'Skip modeling completely and partition raw JSON by (ds, hour, merchant_id) for maximum pruning',
                  detail: 'Smaller partitions always accelerate queries',
                },
                {
                  id: 'b',
                  label: 'Use OBT as the only storage layer with Type-1 updates in place so audit history is collapsed',
                  detail: 'Compliance only needs current attribute values',
                },
                {
                  id: 'c',
                  label: 'Keep an immutable insert-only Silver core (Data Vault 2.0 or SCD2 Star) for auditability, materialize Gold OBT/Star marts for BI dashboards, and partition by daily ds (clustering/sorting by merchant_id) instead of 192,000 tiny partitions/day',
                  detail: '40 GB/day ÷ (24 × 8,000) ≈ 200 KB/partition creates catastrophic metadata/small-file overhead; daily ds + clustering preserves 128 MB+ files',
                },
                {
                  id: 'd',
                  label: 'Run Looker directly against the 12 production OLTP PostgreSQL primaries via federated queries',
                  detail: 'Federated OLTP queries eliminate ETL latency',
                },
              ]}
              correctId="c"
              explanation="40 GB/day split across 24 hours × 8,000 merchants generates up to 192,000 micro-partitions per day (~200 KB each), causing catastrophic object-store metadata and small-file planning overhead. Partitioning by daily ds (40 GB/day) while clustering/sorting by merchant_id keeps file sizes healthy while still enabling min/max zone-map pruning (Ch 2). Keeping an immutable Silver layer (Data Vault 2.0 or SCD2 Star) satisfies auditability while Gold OBT marts eliminate BI join timeouts."
            />
          ),
          terms: ['Data Vault 2.0', 'Gold OBT', 'partition granularity', 'clustering'],
          notes: (
            <p>
              With data modeling and functional pipeline invariants locked in, Chapter 2 dives down to the physical byte
              layer: binary wire serialization, Parquet/ORC/Lance/Vortex columnar layouts, and data contracts.
            </p>
          ),
        },
      ],
    },
  ],
};
