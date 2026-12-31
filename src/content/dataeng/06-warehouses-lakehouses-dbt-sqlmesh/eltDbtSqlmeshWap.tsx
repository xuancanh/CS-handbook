import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';
import { LakehouseCowMorWapLab } from './labs/LakehouseCowMorWapLab';

const MERGE_TRAP_SQL = `-- Incremental MERGE Idempotency Trap vs. Deterministic Windowed Pattern
-- BAD: Using CURRENT_TIMESTAMP() or non-deterministic lookback without dedup
MERGE INTO silver.orders AS tgt
USING (
    SELECT * FROM bronze.orders_cdc
    WHERE ingested_at >= (SELECT MAX(ingested_at) FROM silver.orders)
) AS src
ON tgt.order_id = src.order_id
WHEN MATCHED THEN UPDATE SET status = src.status, updated_at = CURRENT_TIMESTAMP()
WHEN NOT MATCHED THEN INSERT *;
-- TRAP 1: If src contains 2 updates for the same order_id -> MERGE throws "nondeterministic row"!
-- TRAP 2: Late-arriving event with ingested_at < MAX(ingested_at) is skipped forever!

-- GOOD: Deterministic interval window + QUALIFY ROW_NUMBER() dedup + event_ts guard
MERGE INTO silver.orders AS tgt
USING (
    SELECT * FROM bronze.orders_cdc
    WHERE ingested_at BETWEEN '{{ start_ds }}' - INTERVAL '3' DAY AND '{{ end_ds }}'
    QUALIFY ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY event_ts DESC, seq DESC) = 1
) AS src
ON tgt.order_id = src.order_id
WHEN MATCHED AND src.event_ts >= tgt.event_ts THEN
    UPDATE SET status = src.status, event_ts = src.event_ts
WHEN NOT MATCHED THEN
    INSERT *;`;

export const eltDbtSqlmeshWapTopic: Topic = {
  id: 'elt-dbt-sqlmesh-wap',
  number: '6.3',
  title: 'ELT Engineering (dbt vs. SQLMesh), MERGE Traps & Write-Audit-Publish',
  summary:
    'Compare dbt’s schema-per-PR builds against SQLMesh’s virtual data environments and AST-fingerprinted plans, fix incremental MERGE idempotency bugs, and implement zero-downtime Write-Audit-Publish (WAP) branching via Iceberg/Nessie.',
  status: 'ready',
  sections: [
    {
      id: 'dbt-vs-sqlmesh-virtual-envs',
      number: '6.3.1',
      title: 'dbt vs. SQLMesh: Virtual Data Environments & Fingerprinted Plans',
      depth: 'mechanism',
      summary:
        'Why naive dbt PR environments re-compute terabytes of unchanged models, and how SQLMesh uses SQLGlot AST fingerprinting + virtual view swaps for zero-copy dev/prod promotion.',
      terms: ['ELT', 'dbt', 'SQLMesh', 'Virtual Data Environment', 'AST fingerprinting', 'state-aware backfill'],
      slides: [
        {
          id: 'dbt-vs-sqlmesh-comparison',
          title: 'dbt vs. SQLMesh: Physical Copies vs. Virtual Data Environments',
          subtitle: 'How AST-level semantic understanding eliminates redundant warehouse rebuilds in CI/CD.',
          tag: 'Transformation DAGs',
          fragments: 1,
          takeaway:
            'SQLMesh parses SQL into ASTs (via SQLGlot) to fingerprint structural changes, reusing unchanged production physical tables in virtual dev/staging views until a real logic diff forces a new snapshot.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Classic dbt (`ref()` + Jinja Macros)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Opaque SQL Strings:</strong> Treats SQL files as Jinja text templates; does not deeply parse column lineage or semantic equivalence natively.</li>
                    <li><strong>PR / Dev Cost:</strong> Typically clones or rebuilds upstream models into <code>dbt_alice.*</code> schemas (unless carefully wired with <code>--defer --state</code> manifest artifacts).</li>
                    <li><strong>Backfill Blindness:</strong> Incremental models track only the latest run; changing SQL logic requires manual <code>--full-refresh</code> or custom date variables.</li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    SQLMesh (Virtual Data Environments + SQLGlot AST)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Semantic AST Fingerprinting:</strong> Parses SQL into ASTs; whitespace/comment edits produce the <em>exact same fingerprint</em> (zero rebuild!).</li>
                    <li><strong>Virtual Environments:</strong> Physical tables live in content-addressed versioned snapshots; <code>prod</code> and <code>pr_104</code> are lightweight <strong>views</strong> pointing to shared physical snapshots.</li>
                    <li><strong>State-Aware Interval Tracking:</strong> Tracks exact audited date intervals per model snapshot and promotes PR → Prod via O(1) atomic view swap!</li>
                  </ul>
                </div>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  scenario="An engineer opens a PR formatting SQL indentation and adding a comment to a 10 TB incremental model `fct_events`, plus adding a new column to downstream `mart_revenue`."
                  prompt="How does SQLMesh’s Virtual Data Environment avoid rebuilding `fct_events` in the PR while testing `mart_revenue` safely?"
                  options={[
                    {
                      id: 'a',
                      label: 'SQLMesh hashes the parsed SQL AST of `fct_events` (ignoring whitespace/comments), sees the fingerprint matches production, and points the PR’s virtual view directly at the existing physical prod snapshot of `fct_events`',
                      detail: 'Only `mart_revenue` gets a new physical snapshot built in the PR; `fct_events` costs $0.',
                    },
                    {
                      id: 'b',
                      label: 'SQLMesh truncates `fct_events` in production and rebuilds both in place',
                      detail: 'Never touches production tables during PR development.',
                    },
                    {
                      id: 'c',
                      label: 'SQLMesh disables SQL compilation and copies Parquet files via `scp`',
                      detail: 'Uses warehouse views over content-addressed snapshots, not file copying.',
                    },
                    {
                      id: 'd',
                      label: 'SQLMesh runs `LIMIT 10` on all models automatically',
                      detail: 'Full PR accuracy is preserved via shared physical snapshots without sampling.',
                    },
                  ]}
                  correctId="a"
                  explanation="Because SQLMesh normalizes SQL into an AST (via SQLGlot) before hashing, cosmetic changes leave `fct_events`'s fingerprint unchanged. The PR environment's view points directly to the already-computed production physical table for `fct_events`, and only `mart_revenue` is built and audited before atomic promotion."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Note that modern <strong>dbt</strong> has also added <code>dbt clone</code> (zero-copy Snowflake/BigQuery/Iceberg clones) and <code>state:modified+</code> deferral to narrow this gap—yet managing external <code>manifest.json</code> state artifacts remains brittle compared to SQLMesh’s built-in state database and AST-based plan/apply workflow (similar to Terraform for SQL transformations).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'merge-idempotency-and-wap',
      number: '6.3.2',
      title: 'Incremental MERGE Traps, Write-Audit-Publish (WAP) & Lakehouse Lab',
      depth: 'sota',
      summary:
        'Eliminate non-deterministic incremental MERGE bugs, enforce zero-bad-data SLAs with Write-Audit-Publish (WAP) branching via Project Nessie / Iceberg tags, and experiment in the interactive simulator.',
      terms: ['MERGE idempotency', 'Write-Audit-Publish', 'Project Nessie', 'Iceberg branches', 'compaction', 'snapshot expiration'],
      slides: [
        {
          id: 'merge-idempotency-walkthrough',
          title: 'Incremental `MERGE` Idempotency Traps (And How to Fix Them)',
          subtitle: 'Why naïve `WHERE ingested_at >= MAX(ingested_at)` fails silently under retries, out-of-order CDC, and duplicate keys.',
          tag: 'Correctness',
          visual: (
            <CodeWalkthrough
              title="Fixing Incremental MERGE Non-Determinism"
              filename="incremental_merge.sql"
              language="sql"
              code={MERGE_TRAP_SQL}
              steps={[
                {
                  title: 'Trap 1: Multiple Source Keys Crash MERGE',
                  lines: [3, 4, 5, 6, 7, 8, 9, 10, 11],
                  tag: 'Failure',
                  explanation:
                    'If two CDC updates for `order_id=42` land in the same micro-batch, SQL `MERGE` throws a runtime ambiguity error (or picks arbitrarily). Plus `WHERE ingested_at >= MAX(...)` permanently misses late events.',
                },
                {
                  title: 'Fix 1: Bounded Lookback Window + QUALIFY Dedup',
                  lines: [14, 15, 16, 17, 18, 19],
                  tag: 'Idempotent',
                  explanation:
                    'Use an explicit Airflow/Dagster/SQLMesh partition interval with a safe lookback (e.g., `- 3 DAY`) and `QUALIFY ROW_NUMBER() ... = 1` so every `order_id` appears at most once in `src`.',
                },
                {
                  title: 'Fix 2: Monotonic Event-Time Guard on Update',
                  lines: [20, 21, 22, 23],
                  tag: 'Out-of-Order Safe',
                  explanation:
                    'Guard `WHEN MATCHED AND src.event_ts >= tgt.event_ts` so replaying an older partition or receiving an out-of-order CDC record never overwrites newer state with stale data!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="invariant" title="Functional Data Engineering Rule">
                Re-running yesterday’s pipeline partition twice must produce the <strong>exact same table state</strong> as running it once. Never embed <code>CURRENT_TIMESTAMP()</code> in business state columns or filter exclusively against <code>MAX(target_ts)</code> when backfilling!
              </Callout>
            </>
          ),
        },
        {
          id: 'write-audit-publish-branching',
          title: 'Write-Audit-Publish (WAP) via Iceberg Branches & Project Nessie',
          subtitle: 'Git-for-data semantics: stage unverified data on a zero-copy branch, run quality gates, and atomically fast-forward `main`.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'WAP prevents corrupt batches from ever becoming visible to BI/ML consumers by isolating writes on a branch until automated audits pass and trigger an O(1) metadata pointer fast-forward.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Iceberg Native Branching / Project Nessie WAP Lifecycle
                </div>
                <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.65 }}>
                  1. <strong>WRITE:</strong> <code>SET spark.wap.branch = wap_2026_01_15; INSERT OVERWRITE ...</code> (<code>main</code> untouched!)
                  <br />
                  2. <strong>AUDIT:</strong> Run dbt / SQLMesh / Soda checks directly against <code>SELECT * FROM orders VERSION AS OF &apos;wap_2026_01_15&apos;</code>.
                  <br />
                  3. <strong>PUBLISH:</strong> If 0 failures → <code>CALL system.fast_forward(&apos;orders&apos;, &apos;main&apos;, &apos;wap_2026_01_15&apos;)</code>. If failed → alert on-call while <code>main</code> stays 100% clean!
                </div>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  scenario="Your team adopts Write-Audit-Publish (WAP) using Project Nessie / Iceberg branches across a multi-table financial pipeline (`stg_txns -> fct_ledger -> mart_balance_sheet`). At 02:15 UTC, an upstream CSV drop duplicates 50,000 rows in `stg_txns`."
                  prompt="What is the primary operational guarantee of WAP when the audit check on `fct_ledger` fails?"
                  options={[
                    {
                      id: 'a',
                      label: 'Nessie/Iceberg automatically rolls back the upstream Kafka topic',
                      detail: 'WAP governs lakehouse table branches, not external source brokers.',
                    },
                    {
                      id: 'b',
                      label: 'Downstream readers query the branch anyway with a warning banner',
                      detail: 'Production BI queries `main`, which never sees un-audited staging snapshots.',
                    },
                    {
                      id: 'c',
                      label: 'The staging job deletes all historical partitions to clean up',
                      detail: 'Historical snapshots on `main` remain untouched.',
                    },
                    {
                      id: 'd',
                      label: 'Production `main` remains pinned to yesterday’s clean snapshot across ALL three tables simultaneously—zero bad rows ever reach dashboards while engineers inspect the failed staging branch',
                      detail: 'Multi-table atomic branching (Nessie) or per-table fast-forward gates isolate failures cleanly.',
                    },
                  ]}
                  correctId="d"
                  explanation="With WAP branching, all writes land on an isolated branch while production queries read `main`. When the audit fails, publishing is aborted—keeping `main` clean across dashboards and preserving the failed branch for root-cause debugging."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle difference between <strong>Iceberg native branches</strong> (per-table branch/tag atomic fast-forward) and <strong>Project Nessie</strong> (a Git-like catalog that spans <em>multiple tables</em> in a single atomic commit/merge!). If your executive dashboard joins <code>fct_orders</code> and <code>dim_customers</code>, multi-table Nessie commits guarantee both tables publish together atomically without cross-table skew.
              </p>
            </>
          ),
        },
        {
          id: 'lakehouse-cow-mor-wap-lab-slide',
          title: 'Interactive Lab: CoW vs. MoR Delete Amplification & WAP Branching',
          subtitle: 'Compare Copy-on-Write vs. Positional/Equality Delete amplification, trigger OCC conflicts, and test Write-Audit-Publish gates.',
          tag: 'Interactive Lab',
          visual: <LakehouseCowMorWapLab />,
          notes: (
            <>
              <p>
                Explore both tabs in the lab:
              </p>
              <ol>
                <li>
                  <strong>CoW vs. MoR Tab:</strong> Select <code>1% Across ALL 4 Files</code> and run <code>GDPR DELETE</code> under CoW (rewrites 400 MB!) vs. MoR Equality Deletes (writes 0.4 MB, but watch <code>SELECT Read Amplification</code> climb until you click <code>Compact Delete Files</code>).
                </li>
                <li>
                  <strong>WAP Branching Tab:</strong> Test both a <code>Corrupt Batch</code> (audit blocks <code>main</code> promotion!) and a <code>Clean Batch</code> (atomic O(1) fast-forward).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'lakehouse-maintenance-recipes',
          title: 'Production Lakehouse Maintenance: Compaction & Snapshot Expiration',
          subtitle: 'Staff checklists to prevent small-file storms, orphaned S3 blobs, and runaway metadata bloat.',
          tag: 'Production Ops',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  1. Compaction (`rewrite_data_files`) &amp; Z-Order / Sort
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Target <strong>128–512 MB</strong> Parquet files; rewrite small streaming files &amp; merge MoR delete files using binpack or sort/Z-order clustering on common filter columns. Always also run <code>rewrite_manifests()</code> when manifest count balloons!
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  2. Snapshot Expiration &amp; Orphan File Cleanup
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Old snapshots never delete S3 files until you run <code>expire_snapshots(older_than=...)</code>. Run <code>remove_orphan_files()</code> with a safety window ≥3 days so you NEVER delete Parquet files currently being written by an active Spark/Flink job!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="The `remove_orphan_files` Data-Loss Incident">
                Running <code>remove_orphan_files(older_than = NOW() - 1 hour)</code> while a 3-hour Spark job is still writing uncommitted Parquet files to S3 will delete live in-flight data files before the job even commits! Always set the orphan-file retention safety margin to at least <strong>72 hours</strong> (well above your longest batch job + retry window).
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
