import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function CrontabVsDagSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of wall-clock Crontab blind schedules failing under latency vs dependency-aware DAG orchestrators"
    >
      <defs>
        <marker id="orchArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="orchRedArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Crontab */}
      <rect x="14" y="14" width="380" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="204" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Blind Wall-Clock Crontab (Implicit Coupling)
      </text>

      <rect x="30" y="52" width="160" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="110" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        00:00 ingest_orders
      </text>
      <text x="110" y="86" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Slow night: finishes 00:48!
      </text>

      <rect x="218" y="52" width="160" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="298" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        00:30 build_mart
      </text>
      <text x="298" y="86" textAnchor="middle" fontSize="8" fill="var(--danger)">
        Reads partial yesterday rows!
      </text>

      <line x1="190" y1="74" x2="215" y2="74" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#orchRedArrow)" />

      <rect x="30" y="114" width="348" height="116" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="44" y="135" fontSize="9" fontWeight="700" fill="var(--text)">
        Why Crontab Breaks at Scale:
      </text>
      <text x="44" y="154" fontSize="8.3" fill="var(--text-secondary)">
        • No state DB: crashes leave silent gaps or half-written tables.
      </text>
      <text x="44" y="172" fontSize="8.3" fill="var(--text-secondary)">
        • Blind time padding (00:30) races against upstream variance.
      </text>
      <text x="44" y="190" fontSize="8.3" fill="var(--text-secondary)">
        • Uses wall-clock NOW() instead of logical partition date.
      </text>
      <text x="44" y="208" fontSize="8.3" fill="var(--text-secondary)">
        • Backfilling 90 days requires manual bash loops with no concurrency cap.
      </text>

      {/* Right: DAG Orchestrator */}
      <rect x="416" y="14" width="390" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="611" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Declarative DAG Orchestrator (Explicit Contracts)
      </text>

      <rect x="434" y="54" width="106" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="487" y="72" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ingest[dt]
      </text>
      <text x="487" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Retries + Backoff
      </text>

      <line x1="540" y1="76" x2="564" y2="76" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#orchArrow)" />

      <rect x="568" y="54" width="106" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="621" y="72" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        audit[dt]
      </text>
      <text x="621" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Gate check
      </text>

      <line x1="674" y1="76" x2="698" y2="76" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#orchArrow)" />

      <rect x="702" y="54" width="88" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="746" y="72" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        mart[dt]
      </text>
      <text x="746" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Idempotent
      </text>

      <rect x="434" y="114" width="356" height="116" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="448" y="135" fontSize="9" fontWeight="700" fill="var(--text)">
        Orchestrator Invariants:
      </text>
      <text x="448" y="154" fontSize="8.3" fill="var(--text-secondary)">
        • Persistent Metadata DB (Postgres) tracks every task/asset state.
      </text>
      <text x="448" y="172" fontSize="8.3" fill="var(--text-secondary)">
        • Explicit topological edge G=(V,E) triggers mart ONLY after audit passes.
      </text>
      <text x="448" y="190" fontSize="8.3" fill="var(--text-secondary)">
        • Logical date T passed cleanly so T+10 re-runs match T.
      </text>
      <text x="448" y="208" fontSize="8.3" fill="var(--text-secondary)">
        • Bounded worker pools &amp; per-pool concurrency slots protect warehouses.
      </text>
    </svg>
  );
}

export const orchestrationParadigmsTopic: Topic = {
  id: 'orchestration-paradigms',
  number: '7.1',
  title: 'From Crontab to Task, Asset & Durable Orchestration',
  summary:
    'Trace why wall-clock cron jobs fail under variance, compare task-centric Airflow, asset-centric Dagster, and event-sourced Temporal durable execution, and master dynamic mapping & partition state machines.',
  status: 'ready',
  sections: [
    {
      id: 'crontab-fragility-vs-dags',
      number: '7.1.1',
      title: 'Crontab Fragility vs. Dependency-Aware DAG Orchestrators',
      depth: 'concept',
      summary:
        'Why fixed wall-clock schedules create silent data corruption, and how Directed Acyclic Graphs (DAGs) enforce topological ordering, logical-date determinism, and persistent state.',
      prerequisites: ['Chapters 1–6 (Batch/Streaming ETL, Idempotency, Lakehouse Snapshots)'],
      terms: ['crontab', 'DAG', 'idempotency', 'logical date', 'backfill', 'topological sort'],
      slides: [
        {
          id: 'what-is-orchestration-primer',
          title: 'Basics: Why Pipelines Need an Orchestrator Instead of Crontab',
          subtitle: 'Define DAGs, topological ordering, logical dates, and persistent state before tracing the midnight race condition.',
          tag: 'Basics & Vocabulary',
          takeaway: 'An orchestrator separates dependency ordering (what must succeed first) and logical data dates from wall-clock execution time.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Core Orchestration Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Crontab:</strong> Classic Unix timer running scripts at fixed wall-clock minutes (e.g., <code>00:30</code>) with zero awareness of whether upstream jobs succeeded or failed.</li>
                  <li><strong>DAG (Directed Acyclic Graph):</strong> A dependency graph with arrows pointing strictly forward (no loops) from upstream extraction to downstream marts.</li>
                  <li><strong>Topological Sort:</strong> Executing tasks in an order where every node runs only after all incoming dependency arrows succeed.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Determinism &amp; State Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Logical Date / Data Interval:</strong> The explicit business window a run is responsible for (e.g., <code>[2026-02-14, 2026-02-15)</code>), completely separate from when the server runs it.</li>
                  <li><strong>State Database:</strong> A transactional Postgres/MySQL DB tracking every task’s status, retries, and backfills so crashes don’t leave silent gaps.</li>
                  <li><strong>Control Plane vs. Data Plane:</strong> The orchestrator (control plane) triggers jobs; engines like Spark/DuckDB/Trino (data plane) crunch the rows.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['crontab', 'DAG', 'topological sort', 'logical date', 'state database'],
          notes: (
            <>
              <p>
                Read the left card first: when teams have only two scripts, running them at <code>00:00</code> and{' '}
                <code>00:30</code> in Unix <code>crontab</code> feels harmless. The moment an upstream API slows down to
                48 minutes, however, time-based padding silently fails—the second script reads half-written data and exits
                with code <code>0</code>!
              </p>
              <p>
                Look at the right card for the two pillars of every real orchestrator: an explicit{' '}
                <strong>state database</strong> tracking topological readiness, and an explicit{' '}
                <strong>logical data interval</strong> so re-running February 14 six months later processes the exact
                same data slice.
              </p>
            </>
          ),
        },
        {
          id: 'cron-failure-worked-example',
          title: 'First Principles: The 3-Job Midnight Race Condition',
          subtitle: 'Hand-tracing how a 20-minute upstream API slowdown corrupts executive dashboards under crontab.',
          tag: 'First Principles',
          takeaway: 'Time is not a dependency: scheduling downstream jobs by wall-clock offset creates silent partial-read races whenever upstream latency exceeds the slack buffer.',
          visual: <CrontabVsDagSvg />,
          terms: ['crontab', 'DAG', 'wall-clock race', 'topological edge'],
          notes: (
            <>
              <p>
                Suppose you have three nightly scripts: <code>ingest_orders.py</code> (pulls yesterday’s Stripe
                charges), <code>dedup_orders.sql</code> (merges into silver), and <code>build_revenue_mart.sql</code>{' '}
                (computes executive revenue). A naive team puts them in Unix <code>crontab</code>:
              </p>
              <ul>
                <li>
                  <code>00:00</code>: <code>ingest_orders.py</code> normally takes 15 minutes.
                </li>
                <li>
                  <code>00:30</code>: <code>dedup_orders.sql</code> runs, assuming 15 minutes of slack is enough.
                </li>
                <li>
                  <code>01:00</code>: <code>build_revenue_mart.sql</code> runs and snapshots daily revenue.
                </li>
              </ul>
              <p>
                On Black Friday, Stripe API rate limits slow <code>ingest_orders.py</code> to 48 minutes.{' '}
                <code>dedup_orders.sql</code> fires blindly at <code>00:30</code>, reads <strong>40% of yesterday’s orders</strong>,
                succeeds with exit code <code>0</code>, and <code>build_revenue_mart.sql</code> publishes a permanently
                undercounted dashboard. Worse: if you fix the ingestion at 09:00 and re-run <code>ingest_orders.py</code>,
                anything relying on <code>CURRENT_DATE()</code> inside SQL re-writes <em>today’s</em> partition instead
                of yesterday’s!
              </p>
              <Callout kind="invariant" title="Three Orchestrator Axioms">
                A production orchestrator replaces implicit time offsets with a{' '}
                <strong>Directed Acyclic Graph (DAG)</strong> <span className="mono">G = (V, E)</span> backed by a
                transactional state database: (1) edges enforce <strong>data readiness</strong> before execution, (2){' '}
                every run is parameterized by a deterministic <strong>logical interval</strong>{' '}
                <code>[data_interval_start, data_interval_end)</code> rather than wall-clock <code>NOW()</code>, and (3){' '}
                task outputs are <strong>idempotent</strong> (e.g., partition overwrite or <code>MERGE</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'logical-date-vs-wall-clock',
          title: 'Logical Interval Determinism & Bounded Concurrency',
          subtitle: 'Separating "when the data occurred" from "when the compute worker happened to run".',
          tag: 'Formal Invariant',
          fragments: 1,
          takeaway: 'Never query CURRENT_TIMESTAMP() to determine which partition to write; bind every job exclusively to its logical data interval so backfills on day T+30 match day T.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Broken: Wall-Clock Coupling
                  </div>
                  <pre
                    className="mono"
                    style={{
                      fontSize: '0.78rem',
                      margin: 0,
                      padding: '0.6rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      overflowX: 'auto',
                    }}
                  >
{`-- Fails during any backfill or late retry!
INSERT OVERWRITE TABLE mart.daily_rev
PARTITION (dt = CURRENT_DATE() - 1)
SELECT ... FROM raw.orders
WHERE event_ts >= CURRENT_DATE() - 1;`}
                  </pre>
                  <p style={{ margin: '0.55rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    If a worker restarts at <code>00:02</code> after midnight, <code>CURRENT_DATE() - 1</code> shifts
                    by 24 hours mid-DAG, silently writing into the wrong partition.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Pure: Functional Interval Binding
                  </div>
                  <pre
                    className="mono"
                    style={{
                      fontSize: '0.78rem',
                      margin: 0,
                      padding: '0.6rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      overflowX: 'auto',
                    }}
                  >
{`-- Identical result on Day 1 or Day 100
INSERT OVERWRITE TABLE mart.daily_rev
PARTITION (dt = '{{ ds }}')
SELECT ... FROM raw.orders
WHERE event_ts >= '{{ data_interval_start }}'
  AND event_ts <  '{{ data_interval_end }}';`}
                  </pre>
                  <p style={{ margin: '0.55rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Every task is a pure function <code>f(interval, inputs) → partition</code>. Retrying or backfilling
                    any historical window is atomic and reproducible.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['data_interval_start', 'data_interval_end', 'Functional Data Engineering', 'partition overwrite'],
          notes: (
            <>
              <p>
                Compare the two SQL panels side by side. On the left (broken), the query reads{' '}
                <code>CURRENT_DATE() - 1</code>—meaning if the job starts at <code>23:59</code> and retries at{' '}
                <code>00:02</code>, the target partition shifts by an entire day mid-run, and backfilling last month is
                impossible without editing code.
              </p>
              <p>
                On the right (pure), this discipline—<strong>Functional Data Engineering</strong> (covered in Chapter
                1)—binds every query strictly to the orchestrator’s half-open interval{' '}
                <code>[data_interval_start, data_interval_end)</code>. Whether a run executes on time or during a
                backfill 6 months later, it reads and replaces the exact same partition deterministically.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'airflow-dagster-temporal',
      number: '7.1.2',
      title: 'Task-Centric (Airflow) vs. Asset-Centric (Dagster) vs. Durable Execution (Temporal)',
      depth: 'mechanism',
      summary:
        'Compare the three dominant modern orchestration abstractions: Airflow Dynamic Task Mapping & Datasets, Dagster Software-Defined Assets & Partitions, and Temporal deterministic event-sourced replay.',
      terms: ['Airflow', 'Dynamic Task Mapping', 'Airflow Datasets', 'Dagster', 'Software-Defined Assets', 'Temporal', 'event history replay'],
      slides: [
        {
          id: 'three-paradigms-comparison',
          title: 'The Three Control-Plane Paradigms',
          subtitle: 'Task graphs model imperative steps; asset graphs model data artifacts; durable execution models reliable state machines.',
          tag: 'Architecture',
          fragments: 2,
          takeaway: 'Choose task graphs for imperative workflow steps, asset graphs for partitioned tables/models with freshness SLAs, and Temporal for fine-grained heterogeneous RPC/AI workflows.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Task-Centric (Apache Airflow)
                  </div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Node</span>
                      <strong className="mono">Operator / @task</strong>
                    </div>
                    <div className="kv-row">
                      <span>Scale-out</span>
                      <strong className="mono">.expand() Dynamic Mapping</strong>
                    </div>
                    <div className="kv-row">
                      <span>Cross-DAG</span>
                      <strong className="mono">Datasets / Assets (2.4–3.x)</strong>
                    </div>
                  </div>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Scheduler parses Python DAG files, resolves dependencies, and dispatches tasks to Celery/Kubernetes
                    executors. Broadest ecosystem of 1,000+ provider hooks.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Asset-Centric (Dagster)
                  </div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Node</span>
                      <strong className="mono">@asset (Persistent Table/Model)</strong>
                    </div>
                    <div className="kv-row">
                      <span>Scale-out</span>
                      <strong className="mono">PartitionsDefinition</strong>
                    </div>
                    <div className="kv-row">
                      <span>Scheduling</span>
                      <strong className="mono">Declarative Automation / Freshness</strong>
                    </div>
                  </div>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Graph nodes represent the actual tables, ML models, and Iceberg partitions rather than scripts. Tracks
                    per-partition materialization status and column schemas natively.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Durable Execution (Temporal)
                  </div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Node</span>
                      <strong className="mono">Workflow + Activities</strong>
                    </div>
                    <div className="kv-row">
                      <span>Recovery</span>
                      <strong className="mono">Event History Replay</strong>
                    </div>
                    <div className="kv-row">
                      <span>Latency</span>
                      <strong className="mono">Milliseconds (vs ~5–30s DAG poll)</strong>
                    </div>
                  </div>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Code execution state (local variables, loops, timers, sleeps for days) survives worker crashes by
                    replaying deterministic workflow code against an append-only Event History.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Airflow', 'Dagster', 'Temporal', 'Dynamic Task Mapping', 'Software-Defined Assets'],
          notes: (
            <>
              <p>
                In Airflow 2.3+, <strong>Dynamic Task Mapping</strong> (<code>task.expand(...)</code>) solved a classic
                limitation: previously, DAG topology had to be fixed at parse time, so fan-out over an unknown list of
                S3 files or tenant IDs required polling in a single monolith task. With <code>.expand()</code>, an
                upstream task returns <code>N</code> items via XCom/metadata, and the scheduler dynamically spawns{' '}
                <code>N</code> parallel mapped task instances at runtime. Airflow 2.4+ also added{' '}
                <strong>Datasets</strong> (expanded into <strong>Assets</strong> in Airflow 3.0) so a producer DAG
                updating <code>iceberg://prod/orders</code> can trigger consumer DAGs without brittle{' '}
                <code>ExternalTaskSensor</code> polling.
              </p>
              <p>
                <strong>Dagster</strong> flips the abstraction inside-out: you declare <strong>Software-Defined Assets</strong>{' '}
                (<code>@asset</code>). Instead of asking "did task <code>run_dbt</code> run at 02:00?", Dagster asks "is
                partition <code>2026-03-01</code> of <code>fct_revenue</code> stale relative to{' '}
                <code>stg_orders</code>?".
              </p>
            </>
          ),
        },
        {
          id: 'code-airflow-vs-dagster',
          title: 'Code Internals: Airflow .expand() + Datasets vs. Dagster @asset Partitions',
          subtitle: 'Compare how dynamic fan-out and data-driven scheduling look in real Python orchestration code.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Airflow Dynamic Task Mapping vs. Dagster Partitioned Asset"
              filename="orchestration_patterns.py"
              language="python"
              code={`# --- Pattern A: Airflow Dynamic Mapping & Dataset Producer ---
from airflow.decorators import dag, task
from airflow.datasets import Dataset

orders_ds = Dataset("iceberg://prod/clean_orders")

@dag(schedule="@hourly", catchup=False)
def ingest_tenants():
    @task
    def list_active_tenants() -> list[str]:
        return ["acme", "globex", "initech"]  # resolved at runtime

    @task(outlets=[orders_ds])
    def load_tenant(tenant_id: str, **ctx):
        # Mapped into N independent K8s pods by scheduler
        run_spark_merge(tenant_id, ctx["data_interval_start"])

    load_tenant.expand(tenant_id=list_active_tenants())

# --- Pattern B: Dagster Asset-Centric Partition + Auto-Materialize ---
from dagster import asset, DailyPartitionsDefinition, AutoMaterializePolicy

@asset(
    partitions_def=DailyPartitionsDefinition(start_date="2025-01-01"),
    auto_materialize_policy=AutoMaterializePolicy.eager(),
    deps=["stg_orders"],
)
def fct_revenue(context) -> None:
    dt = context.partition_key  # e.g. "2026-03-01"
    run_sql_wap_merge(partition_dt=dt)`}
              steps={[
                {
                  title: 'Runtime Fan-Out List (Airflow)',
                  lines: [9, 10, 11],
                  tag: 'Dynamic Mapping',
                  explanation:
                    'Upstream task returns a runtime list (e.g., active tenants or S3 prefixes). Warning: keep mapped count bounded (< ~1,000–2,000 per DAG run) to avoid overwhelming Airflow metadata DB row locks.',
                },
                {
                  title: '.expand() & Dataset Outlet',
                  lines: [13, 14, 15, 18],
                  tag: 'Data-Aware Trigger',
                  explanation:
                    '.expand(tenant_id=...) spawns N mapped task instances in parallel. Marking outlets=[orders_ds] emits a DatasetEvent upon success so downstream DAGs with schedule=[orders_ds] trigger automatically.',
                },
                {
                  title: 'Software-Defined Asset & Partitions (Dagster)',
                  lines: [23, 24, 25, 26, 27, 28, 29, 30],
                  tag: 'Asset Graph',
                  explanation:
                    'Dagster models the output table itself (fct_revenue) with explicit DailyPartitionsDefinition and eager auto-materialization whenever upstream partition stg_orders updates.',
                },
              ]}
            />
          ),
          terms: ['outlets', 'Dataset', 'DailyPartitionsDefinition', 'AutoMaterializePolicy'],
          notes: (
            <p>
              Notice the operational boundary: Airflow’s metadata database stores a row per{' '}
              <code>TaskInstance</code> (and per <code>map_index</code>), so mapping 50,000 tiny items in one Airflow
              DAG stalls scheduler loop latency. For tens of thousands of fine-grained items (like per-document PDF
              chunking or per-customer LLM calls), batch them into chunks or hand off to <strong>Temporal</strong> or{' '}
              <strong>Ray Data</strong>.
            </p>
          ),
        },
        {
          id: 'temporal-durable-replay',
          title: 'Internals: How Temporal Guarantees Durable Execution via Replay',
          subtitle: 'Step through a heterogeneous pipeline (Spark job + Vector DB API + Human Approval) surviving a worker crash mid-execution.',
          tag: 'State Machine',
          visual: (
            <StateTrace
              title="Temporal Workflow Event-History Replay State Machine"
              columns={['Runtime Component', 'State', 'Transition']}
              steps={[
                {
                  label: 'Start Workflow',
                  summary: 'Pipeline workflow starts for doc_batch_99; WorkflowTaskScheduled appended to Event History.',
                  status: 'normal',
                  state: {
                    EventHistoryLen: '2 (WorkflowStarted, TaskScheduled)',
                    WorkerMemory: 'step = 0 (fresh)',
                    SparkJobId: 'none',
                    VectorUpsert: 'pending',
                  },
                },
                {
                  label: 'Activity 1 Completed',
                  summary: 'Worker invokes runSparkExtract() activity; activity finishes and records ActivityTaskCompleted(result="s3://.../part.parquet") in durable Event History.',
                  status: 'ok',
                  state: {
                    EventHistoryLen: '5 (Activity1Completed recorded)',
                    WorkerMemory: 'path = "s3://.../part.parquet"',
                    SparkJobId: 'job_8841 (SUCCEEDED)',
                    VectorUpsert: 'executing Activity 2...',
                  },
                },
                {
                  label: 'Worker SIGKILL Crash!',
                  summary: 'Kubernetes evicts the Temporal worker pod mid-way through Activity 2 (VectorUpsert). All worker RAM is lost.',
                  status: 'fault',
                  state: {
                    EventHistoryLen: '6 (Activity2Started, no Completed)',
                    WorkerMemory: 'LOST (pod OOMKilled)',
                    SparkJobId: 'job_8841 (SUCCEEDED)',
                    VectorUpsert: 'heartbeat timed out → retrying',
                  },
                },
                {
                  label: 'Deterministic Replay',
                  summary: 'New worker pod replays Workflow code from line 1. When it hits runSparkExtract(), Temporal intercepts the call and injects cached result "s3://.../part.parquet" from Event History WITHOUT re-running Spark!',
                  status: 'ok',
                  state: {
                    EventHistoryLen: '8 (Activity2Completed)',
                    WorkerMemory: 'path = "s3://.../part.parquet" (replayed)',
                    SparkJobId: 'job_8841 (NOT re-executed!)',
                    VectorUpsert: 'SUCCEEDED on retry #1',
                  },
                },
              ]}
            />
          ),
          terms: ['Temporal', 'Workflow', 'Activity', 'Event History', 'determinism', 'heartbeat'],
          notes: (
            <>
              <p>
                Why is <strong>Temporal</strong> surging in 2024–2026 data &amp; AI platforms? Traditional DAG
                orchestrators excel at coarse-grained scheduled batch graphs (e.g., hourly SQL/Spark), where scheduler
                polling latency is seconds. By contrast, heterogeneous pipelines—combining API webhooks, long-running
                cloud data warehouse queries, multi-step LLM agent enrichment, and human-in-the-loop approvals—fit{' '}
                <strong>durable execution</strong>.
              </p>
              <Callout kind="pitfall" title="The Determinism Rule in Temporal Workflows">
                Because a Temporal Workflow recovers state by <strong>replaying</strong> its code from line 1 against the
                Event History, workflow code MUST be strictly deterministic: never call <code>random()</code>,{' '}
                <code>datetime.now()</code>, or direct network I/O inside the Workflow function itself. All
                non-deterministic I/O (Spark submission, S3 writes, API calls) MUST live inside{' '}
                <strong>Activities</strong>, whose outputs are memoized into the Event History, and use{' '}
                <code>workflow.now()</code> / <code>workflow.side_effect()</code> for timestamps. Violating determinism
                triggers a <code>NonDeterminismError</code> during replay!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-orchestration-paradigms',
          title: 'Retrieval Check: Choosing & Debugging Orchestrators',
          subtitle: 'Diagnose why a DAG pipeline failed to backfill cleanly and why an airflow dynamic map stalled the scheduler.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An e-commerce data team runs an Airflow DAG that calls task.expand(order_id=fetch_daily_orders()) for 120,000 individual orders per day, and inside each SQL/Python task uses WHERE updated_at >= CURRENT_DATE - 1. On Tuesday, the Airflow scheduler CPU hits 100%, tasks queue for 45 minutes, and re-running last Friday's failed run overwrites Monday's partition."
              prompt="Which diagnosis accurately identifies BOTH root causes and the production fix?"
              options={[
                {
                  id: 'a',
                  label: 'Airflow Datasets must be replaced by crontab to avoid scheduler overhead, and CURRENT_DATE should be replaced with datetime.utcnow()',
                  detail: 'Unix cron avoids database locking',
                },
                {
                  id: 'b',
                  label: 'Unbounded Dynamic Task Mapping (120k mapped rows) starves the Airflow metadata DB & scheduler loop (fix: chunk into batches of ~1,000 or use Temporal/Spark/Ray Data), and CURRENT_DATE breaks logical-date determinism (fix: bind explicitly to data_interval_start/end)',
                  detail: 'Control planes manage coarse orchestration units; data planes process row/item fan-out',
                },
                {
                  id: 'c',
                  label: 'Temporal Event History replay automatically fixes CURRENT_DATE non-determinism inside SQL queries without changing the SQL',
                  detail: 'Temporal parses SQL ASTs during replay',
                },
                {
                  id: 'd',
                  label: 'Dagster AutoMaterializePolicy limits Airflow mapped tasks automatically if you enable catchup=True',
                  detail: 'Dagster policies apply inside Airflow operators',
                },
              ]}
              correctId="b"
              explanation="Airflow tracks every mapped task instance as a row in its transactional metadata database and evaluates scheduling state in the scheduler loop; 120,000 mapped tasks in a single DAG run causes severe DB contention and scheduling lag. Batching items into chunks (or delegating per-record fan-out to Spark/Ray Data/Temporal) keeps the control plane healthy. Simultaneously, using CURRENT_DATE instead of the orchestrator's logical data_interval_start/end destroys idempotent backfills, causing Friday's retry to overwrite Monday's partition."
            />
          ),
          terms: ['Dynamic Task Mapping', 'scheduler contention', 'logical interval', 'idempotency'],
          notes: (
            <p>
              A core Staff-level rule of thumb: keep the <strong>control plane</strong> (Airflow/Dagster) managing tens
              to hundreds of coarse units per run, and let the <strong>compute plane</strong> (Spark, Trino, DuckDB,
              Ray Data) or a <strong>durable execution engine</strong> (Temporal) handle millions of fine-grained items.
            </p>
          ),
        },
        {
          id: 'check-temporal-determinism',
          title: 'Retrieval Check: Temporal Replay & Activity Heartbeats',
          subtitle: 'Verify what happens when a long-running multimodal batch Activity crashes without heartbeating.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Temporal Workflow invokes a single Activity transcode_video_batch() with StartToCloseTimeout=4h and HeartbeatTimeout=unset. At hour 2.5, the GPU worker node suffers a silent kernel panic and vanishes. Meanwhile, a developer puts uuid.uuid4() directly inside the Workflow code (outside any Activity) to name the output S3 key."
              prompt="What happens in production?"
              options={[
                {
                  id: 'a',
                  label: 'Temporal detects the dead TCP socket in 5 seconds and immediately retries, while uuid.uuid4() generates the exact same UUID on replay',
                  detail: 'Temporal hooks Python random/uuid automatically',
                },
                {
                  id: 'b',
                  label: 'The Activity runs to 4h without error because GPU crashes trigger automatic checkpointing in Event History',
                  detail: 'Activities stream memory frames to Temporal',
                },
                {
                  id: 'c',
                  label: 'Temporal waits the full 4-hour StartToCloseTimeout before retrying the dead worker (fix: set HeartbeatTimeout + call activity.heartbeat(progress)), AND uuid.uuid4() inside Workflow code produces a different key on replay, causing non-deterministic behavior or duplicate orphan writes (fix: use workflow.uuid4() or generate inside an Activity)',
                  detail: 'Liveness requires heartbeats; replay requires strict workflow determinism',
                },
                {
                  id: 'd',
                  label: 'Workflow code never replays once an Activity starts, so uuid.uuid4() is safe as long as StartToCloseTimeout > 1h',
                  detail: 'Replay only happens for failed workflows',
                },
              ]}
              correctId="c"
              explanation="Without HeartbeatTimeout and periodic activity.heartbeat(checkpoint) calls, Temporal's server has no signal that the worker died mid-activity until the full 4-hour StartToCloseTimeout expires. Furthermore, any new worker picking up the workflow replays the Workflow function from the beginning: calling standard uuid.uuid4() directly in Workflow code yields a fresh random UUID on replay, breaking determinism. Always use Temporal's deterministic workflow.uuid4() / workflow.now() or wrap non-deterministic calls inside an Activity."
            />
          ),
          terms: ['HeartbeatTimeout', 'StartToCloseTimeout', 'workflow.uuid4', 'replay determinism'],
          notes: (
            <p>
              Activity heartbeats also carry a small checkpoint payload (e.g., last processed S3 key index), so when a
              preemptible/spot GPU node dies and retries on a new node, the Activity resumes from{' '}
              <code>activity.info().heartbeat_details</code> instead of restarting from file 0.
            </p>
          ),
        },
      ],
    },
  ],
};
