import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, SequenceDiagram } from '@/primitives';

function ColumnLineageGraphSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="OpenLineage column-level lineage graph showing forward blast radius and backward root cause across raw, staging, and mart tables"
    >
      <defs>
        <marker id="linBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="linWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Raw Dataset */}
      <rect x="16" y="24" width="210" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="121" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        raw.checkout_events
      </text>
      <rect x="28" y="60" width="186" height="32" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="121" y="80" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        amount_cents (INT64)
      </text>
      <rect x="28" y="102" width="186" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="121" y="122" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        tax_cents (INT64)
      </text>
      <rect x="28" y="144" width="186" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="121" y="164" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        user_email (PII)
      </text>

      {/* Job 1 edge */}
      <line x1="226" y1="76" x2="294" y2="76" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#linWarn)" />
      <line x1="226" y1="118" x2="294" y2="86" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="226" y1="160" x2="294" y2="160" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#linBlue)" />
      <text x="260" y="62" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--warn)">
        DERIVED
      </text>
      <text x="260" y="150" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--accent)">
        MASKED
      </text>

      {/* Staging Dataset */}
      <rect x="298" y="24" width="224" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="410" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        stg.clean_orders
      </text>
      <rect x="310" y="60" width="200" height="40" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="410" y="77" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        net_usd = (amt-tax)/100
      </text>
      <text x="410" y="92" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Type: TRANSFORM (SQLGlot AST)
      </text>
      <rect x="310" y="144" width="200" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="410" y="166" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        user_token = HMAC(email)
      </text>

      {/* Job 2 edges */}
      <line x1="522" y1="80" x2="590" y2="80" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#linWarn)" />
      <line x1="522" y1="162" x2="590" y2="162" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#linBlue)" />

      {/* Mart / Feature Targets */}
      <rect x="594" y="24" width="210" height="92" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="699" y="46" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        mart.fct_revenue
      </text>
      <text x="699" y="68" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        daily_net_usd (SUM)
      </text>
      <text x="699" y="96" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Impacted if amount_cents breaks!
      </text>

      <rect x="594" y="130" width="210" height="90" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="699" y="152" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        feat.churn_signals
      </text>
      <text x="699" y="174" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        user_token, tx_count_7d
      </text>
      <text x="699" y="198" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Isolated from PII email plaintext
      </text>
    </svg>
  );
}

export const lineageAndQualityCircuitsTopic: Topic = {
  id: 'lineage-and-quality-circuits',
  number: '7.2',
  title: 'OpenLineage Column Impact & Data Quality Circuit Breakers',
  summary:
    'Understand the OpenLineage RunEvent protocol and AST-based column-level lineage, derive formal statistical circuit-breaker bounds (MAD, z-score, PSI, Jensen–Shannon), and implement zero-contamination Write-Audit-Publish (WAP) quarantine branches.',
  status: 'ready',
  sections: [
    {
      id: 'openlineage-column-impact',
      number: '7.2.1',
      title: 'OpenLineage Specification & Column-Level Impact Analysis',
      depth: 'mechanism',
      summary:
        'How OpenLineage decouples lineage emission from compute engines using RunEvents, Jobs, Datasets, and ColumnLineage facets for automated blast-radius and root-cause traversal.',
      terms: ['OpenLineage', 'RunEvent', 'Facet', 'ColumnLineageFacet', 'SQLGlot', 'Marquez', 'blast radius'],
      slides: [
        {
          id: 'what-is-data-lineage-primer',
          title: 'Basics: Table vs. Column Lineage & Why OpenLineage Exists',
          subtitle: 'Before inspecting RunEvents and AST visitors, understand how lineage answers "who breaks if I drop this column?"',
          tag: 'Basics & Vocabulary',
          takeaway: 'Column-level lineage maps exact field-to-field transformations so schema changes flag only affected downstream owners without noisy regex scraping.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Lineage Directions (Plain English)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Forward Blast Radius:</strong> “If my team renames <code>amount_cents</code> in <code>raw.checkout_events</code>, which 2 dashboards or ML features actually break?”</li>
                  <li><strong>Backward Root Cause:</strong> “Executive revenue spiked 40% today—which upstream ingestion job or SQL model feeds <code>daily_net_usd</code>?”</li>
                  <li><strong>Table vs. Column Granularity:</strong> Table lineage says 40 tables touch <code>raw_orders</code>; column lineage proves only 2 read <code>discount_pct</code>.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>OpenLineage Protocol Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>RunEvent:</strong> Standard JSON telemetry event emitted when a job starts, finishes, or fails.</li>
                  <li><strong>Job &amp; Dataset:</strong> Canonical graph nodes identified by <code>(namespace, name)</code> across Spark, Trino, dbt, and Airflow.</li>
                  <li><strong>Facet:</strong> Typed JSON attachment carrying schema, row counts, SQL query text, or column-to-column lineage edges.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['OpenLineage', 'RunEvent', 'Facet', 'blast radius'],
          notes: (
            <>
              <p>
                Start on the left panel to anchor why column-level lineage matters in real organizations: without it,
                engineers changing one upstream microservice column either break downstream dashboards blindly or stall
                deployments out of fear.
              </p>
              <p>
                Look at the right panel: instead of brittle regex scripts parsing SQL logs after the fact,{' '}
                <strong>OpenLineage</strong> gives every engine (Spark, dbt, Trino, Flink, Airflow) one shared{' '}
                <code>RunEvent</code> schema so lineage graphs stay accurate across heterogeneous stacks.
              </p>
            </>
          ),
        },
        {
          id: 'openlineage-model',
          title: 'The OpenLineage Wire Model & Column-Level Graph',
          subtitle: 'Table-level lineage tells you 40 tables depend on raw_orders; column-level lineage tells you only 2 actually read discount_pct.',
          tag: 'Metadata Protocol',
          takeaway: 'OpenLineage standardizes RunEvent telemetry (Job + Run + Input/Output Datasets + ColumnLineage Facets) emitted by Spark, dbt, Trino, and Airflow to power pre-merge CI blast-radius checks.',
          visual: <ColumnLineageGraphSvg />,
          terms: ['OpenLineage', 'RunEvent', 'ColumnLineage', 'transformationType'],
          notes: (
            <>
              <p>
                Historically, every tool built proprietary lineage scrapers (regexes on SQL logs) that broke whenever
                query syntax evolved. <strong>OpenLineage</strong> (LF AI &amp; Data standard, supported natively by
                Apache Spark, Trino, dbt, Airflow, Dagster, and Flink, and consumed by catalogs like Marquez, DataHub,
                and OpenMetadata) defines an open JSON-Schema event model:
              </p>
              <ul>
                <li>
                  <strong><code>RunEvent</code>:</strong> Emitted at lifecycle transitions (<code>START</code>,{' '}
                  <code>RUNNING</code>, <code>COMPLETE</code>, <code>FAIL</code>, <code>ABORT</code>) with an ISO-8601
                  timestamp and a <code>runId</code> UUID.
                </li>
                <li>
                  <strong><code>Job</code> &amp; <code>Dataset</code>:</strong> Identified uniquely by{' '}
                  <code>(namespace, name)</code>—e.g., <code>namespace="iceberg://prod-warehouse"</code>,{' '}
                  <code>name="mart.fct_revenue"</code>.
                </li>
                <li>
                  <strong><code>Facets</code>:</strong> Extensible typed JSON payloads attached to Runs, Jobs, or
                  Datasets (e.g., <code>schema</code>, <code>dataQualityMetrics</code>, <code>sql</code>, and{' '}
                  <code>columnLineage</code>).
                </li>
              </ul>
              <p>
                Within <code>columnLineage</code>, each output column maps to its upstream{' '}
                <code>inputFields[]</code> with a transformation classification: <code>IDENTITY</code> (direct copy),{' '}
                <code>TRANSFORMATION</code> (e.g., <code>SUM</code>, arithmetic), or <code>MASKING</code>/<code>AGGREGATION</code>{' '}
                (useful to prove PII columns do not leak unmasked into public marts).
              </p>
            </>
          ),
        },
        {
          id: 'openlineage-runtime-emission',
          title: 'How Engines Emit Column Lineage Without Regex Fragility',
          subtitle: 'Tracing Spark Catalyst LogicalPlan & SQLGlot AST visitors emitting an OpenLineage RunEvent.',
          tag: 'Protocol Sequence',
          visual: (
            <SequenceDiagram
              title="OpenLineage Emission & CI Blast-Radius Check"
              actors={[
                { id: 'engine', label: 'Compute Engine', sublabel: 'Spark / dbt / SQLGlot' },
                { id: 'listener', label: 'OL Listener', sublabel: 'LogicalPlan / AST' },
                { id: 'catalog', label: 'Lineage Store', sublabel: 'Marquez / DataHub' },
                { id: 'ci', label: 'PR CI Gate', sublabel: 'Schema Change Check' },
              ]}
              steps={[
                {
                  from: 'engine',
                  to: 'listener',
                  label: '1. Execute LogicalPlan / Parse SQL AST',
                  detail: 'Engine resolves catalog schemas and binds every column reference (e.g. raw.amount_cents → Expression ID #42).',
                  cost: '0.5–4 ms',
                },
                {
                  from: 'listener',
                  to: 'listener',
                  label: '2. Walk Expression DAG → ColumnLineageFacet',
                  detail: 'Visitor maps output attr net_usd to inputs [(raw.checkout_events, amount_cents), (raw.checkout_events, tax_cents)] with transformationType=TRANSFORM.',
                  cost: 'in-memory',
                },
                {
                  from: 'listener',
                  to: 'catalog',
                  label: '3. POST /api/v1/lineage (RunEvent COMPLETE)',
                  detail: 'Emits RunEvent with inputFacets, outputFacets, and row/byte counts asynchronously so job completion never blocks if catalog is slow.',
                  cost: 'async HTTP/Kafka',
                },
                {
                  from: 'ci',
                  to: 'catalog',
                  label: '4. Query Downstream Column Graph on PR',
                  detail: 'Before merging a PR that drops or retypes amount_cents, CI traverses column-level edges forward and flags exact broken owners (mart.fct_revenue).',
                  kind: 'return',
                  cost: 'O(|V|+|E|)',
                },
              ]}
            />
          ),
          terms: ['Catalyst LogicalPlan', 'SQLGlot', 'Marquez', 'DataHub', 'forward traversal'],
          notes: (
            <>
              <p>
                Follow the 4-step sequence diagram top to bottom: (1) the engine parses and binds column references in its
                logical plan; (2) the OpenLineage listener walks expression IDs to construct a{' '}
                <code>ColumnLineageFacet</code> without fragile regexes; (3) the listener emits the{' '}
                <code>RunEvent</code> asynchronously to Marquez or DataHub; and (4) on future pull requests, CI queries
                that graph forward to warn exact downstream owners before breaking changes merge.
              </p>
              <Callout kind="production" title="Avoid Blocking Production Jobs on Lineage HTTP Calls">
                Never configure an OpenLineage HTTP transport with synchronous retries on the Spark driver critical path.
                If the metadata server experiences a 30-second GC pause, synchronous lineage emission stalls every query.
                Emit OpenLineage events via a bounded-queue async HTTP client or Kafka topic transport with drop-on-full
                backpressure so compute SLAs remain isolated from metadata availability.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'data-quality-circuit-breakers',
      number: '7.2.2',
      title: 'Data Quality Circuit Breakers: Statistical Anomaly Bounds & WAP Quarantine',
      depth: 'internals',
      summary:
        'Formulate robust freshness, volume, and distribution-drift thresholds (MAD z-score, PSI, Jensen–Shannon divergence) and wire them into Write-Audit-Publish (WAP) quarantine branches.',
      terms: ['circuit breaker', 'WAP', 'Write-Audit-Publish', 'PSI', 'Jensen-Shannon', 'MAD', 'quarantine branch'],
      slides: [
        {
          id: 'statistical-circuit-breakers',
          title: 'Formal Circuit-Breaker Metrics: Volume, Freshness & Distribution Drift',
          subtitle: 'Replacing brittle hardcoded row-count checks with seasonal robust statistics and bounded divergence.',
          tag: 'Formal Theory',
          takeaway: 'Use Median Absolute Deviation (MAD) instead of naive mean/stddev for volume anomalies, and Jensen–Shannon divergence or PSI for bounded distribution drift.',
          visual: (
            <Derivation
              title="Robust Anomaly & Distribution Drift Circuit Breakers"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Freshness SLA Slack Invariant',
                  tex: '\\Delta_{\\text{fresh}}(t) = t_{\\text{now}} - \\max_{r \\in \\text{Table}} (r.\\text{event\\_ts}) \\le \\text{SLA}_{\\text{fresh}}',
                  note: 'Compares wall-clock time against max ingested event_ts (watermark), NOT just job completion time—catching upstream stalls where an empty job "succeeds" on time.',
                },
                {
                  label: '2. Robust Volume Anomaly (Modified Z-Score via MAD)',
                  tex: 'Z_{\\text{MAD}}(x_t) = \\frac{0.6745 \\cdot (x_t - \\text{median}(X_{\\text{same-dow}}))}{\\text{median}(|X_{\\text{same-dow}} - \\text{median}(X)|)}',
                  note: 'Comparing Tuesday against the trailing 8 Tuesdays with MAD resists prior outage spikes (unlike sample σ, which blows up after a single bad day and blinds future alerts!). Trip if |Z_MAD| > 3.5.',
                },
                {
                  label: '3. Population Stability Index (PSI) for Feature/Column Drift',
                  tex: '\\text{PSI}(P \\parallel Q) = \\sum_{i=1}^{B} (p_i - q_i) \\ln\\!\\left(\\frac{p_i}{q_i}\\right), \\quad p_i, q_i \\ge \\epsilon',
                  note: 'Symmetric KL-style score over B quantile bins comparing current batch P vs baseline Q. Rule of thumb: PSI < 0.10 stable; 0.10–0.25 monitor; > 0.25 trip circuit breaker.',
                },
                {
                  label: '4. Jensen–Shannon Divergence (Always Finite & Bounded)',
                  tex: 'D_{\\text{JS}}(P \\parallel Q) = \\frac{1}{2} D_{\\text{KL}}(P \\parallel M) + \\frac{1}{2} D_{\\text{KL}}(Q \\parallel M), \\quad M = \\frac{P + Q}{2}, \\quad 0 \\le D_{\\text{JS}} \\le \\ln 2',
                  note: 'Unlike raw KL divergence, D_JS never explodes to ∞ when a category bin has zero count in Q, making it safe for automated production alerting.',
                },
              ]}
            />
          ),
          terms: ['MAD', 'Modified Z-Score', 'PSI', 'Jensen-Shannon divergence', 'freshness SLA'],
          notes: (
            <>
              <p>
                Why does standard <code>(x - μ) / σ</code> fail in production data quality monitoring? Because data
                volumes have strong day-of-week seasonality (Saturday B2B traffic drops 60%) and occasional outliers. If
                one holiday spike enters a 30-day rolling window, sample standard deviation <code>σ</code> inflates
                3x—and the detector becomes blind to a subsequent 50% data drop! Stratifying by day-of-week and using{' '}
                <strong>Median Absolute Deviation (MAD)</strong> gives a breakdown point of 50%.
              </p>
              <p>
                Similarly, for categorical or binned numerical columns (e.g., <code>payment_provider</code> or{' '}
                <code>order_amount_usd</code>), raw KL divergence blows up to infinity if a new category appears with{' '}
                <code>q_i = 0</code>. Either clamp bins with Laplace smoothing (<code>ε = 10⁻⁶</code>) in{' '}
                <strong>PSI</strong> or compute <strong>Jensen–Shannon divergence</strong>, which is strictly bounded in{' '}
                <code>[0, ln 2]</code>.
              </p>
            </>
          ),
        },
        {
          id: 'wap-quarantine-pattern',
          title: 'Zero-Contamination Write-Audit-Publish (WAP) & Quarantine Branches',
          subtitle: 'Never let downstream dashboards or ML training jobs observe unverified rows—audit on a lakehouse branch first.',
          tag: 'Production Pattern',
          fragments: 2,
          takeaway: 'Write-Audit-Publish isolates new commits on a zero-copy table branch (Iceberg/Nessie/LakeFS) and promotes main via atomic fast-forward only if all circuit breakers pass.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Phase 1: WRITE (Branch)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      ETL writes new Parquet files and commits a snapshot exclusively onto branch{' '}
                      <code>wap_run_20260301</code>. Readers querying <code>main</code> see zero uncommitted bytes.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Phase 2: AUDIT (Gate)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Quality runner queries <code>FOR SYSTEM_VERSION AS OF 'wap_run_20260301'</code>: checks PK
                      uniqueness, NOT NULL contracts, MAD volume bounds, and PSI drift in one scan.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Phase 3: PUBLISH / QUARANTINE
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If all gates pass: atomic pointer fast-forward on <code>main</code> (O(1) metadata swap). If any
                      gate trips: halt downstream DAG, keep <code>wap_run_20260301</code> as an inspectable{' '}
                      <strong>quarantine branch</strong>, and page on-call.
                    </p>
                  </div>
                </Fragment>
              </div>
              <pre
                className="mono"
                style={{
                  margin: 0,
                  padding: '0.65rem 0.85rem',
                  borderRadius: 8,
                  background: 'var(--bg-code)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  overflowX: 'auto',
                }}
              >
{`-- Apache Iceberg WAP Branching (Spark SQL)
ALTER TABLE prod.mart.fct_revenue CREATE BRANCH IF NOT EXISTS wap_20260301;
INSERT OVERWRITE prod.mart.fct_revenue.branch_wap_20260301 PARTITION (dt='2026-03-01') SELECT ...;
-- Run Audit SQL / Soda / Great Expectations against branch_wap_20260301 ...
CALL prod.system.fast_forward('prod.mart.fct_revenue', 'main', 'wap_20260301'); -- Atomic only if Audit == PASS`}
              </pre>
            </div>
          ),
          terms: ['Write-Audit-Publish', 'fast_forward', 'Iceberg branches', 'quarantine'],
          notes: (
            <p>
              Without WAP, a "test-after-write" pipeline writes bad data to the production table, triggers a Great
              Expectations alert 2 minutes later, and leaves BI dashboards &amp; ML inference serving garbage until an
              engineer manually rolls back the snapshot. With Iceberg branches (or SQLMesh virtual environments / Nessie
              / lakeFS), staging and production share 100% of historical Parquet files zero-copy while isolating the
              unverified commit until circuit breakers clear.
            </p>
          ),
        },
        {
          id: 'check-circuit-breaker',
          title: 'Retrieval Check: Circuit-Breaker Failure Mode',
          subtitle: 'Why a naive 30-day mean ± 3σ alert missed a catastrophic 65% ingestion drop.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A payments table normally receives ~1.0M rows/day (stddev ≈ 40k). Two weeks ago, a backfill bug duplicated rows for 2 days, pushing those 2 days to 4.5M rows. Today, an upstream Kafka connector crashed silently and only 320k rows arrived, yet the automated 30-day mean ± 3σ quality gate passed without paging anyone."
              prompt="Why did the volume gate fail to trip, and what fixes BOTH the detector and downstream contamination?"
              options={[
                {
                  id: 'a',
                  label: 'The 2 spike days inflated 30-day sample σ from 40k to ~900k, pushing (μ - 3σ) below zero! Fix: use day-of-week Median Absolute Deviation (MAD) + Write-Audit-Publish (WAP) branching so unverified batches stay quarantined off main',
                  detail: 'Sample mean/stddev have a 0% breakdown point; MAD resists outliers up to 50%',
                },
                {
                  id: 'b',
                  label: 'KL divergence is unbounded below zero, so volume drops must be checked with Jensen–Shannon divergence instead of counts',
                  detail: 'Divergence measures categorical distribution shifts, not scalar daily volume',
                },
                {
                  id: 'c',
                  label: 'OpenLineage RunEvents automatically suppress alerts whenever a previous backfill run exists in Marquez',
                  detail: 'OpenLineage tracks lineage metadata, not anomaly statistics',
                },
                {
                  id: 'd',
                  label: 'Setting spark.sql.adaptive.enabled=true eliminates silent connector drops during Iceberg fast-forward commits',
                  detail: 'AQE optimizes shuffle execution, not upstream Kafka completeness',
                },
              ]}
              correctId="a"
              explanation="A single 4.5M outlier in a 30-day window inflates sample standard deviation σ dramatically—here enough that (μ - 3σ) becomes negative, making the lower-bound alert mathematically impossible to fire! Switching to a Median + MAD detector (50% breakdown point) keeps the baseline immune to prior spikes, and pairing it with Iceberg WAP branches ensures that a tripped circuit breaker quarantines the 320k partial batch instead of publishing it to main."
            />
          ),
          terms: ['breakdown point', 'MAD', 'outlier masking', 'WAP quarantine'],
          notes: (
            <p>
              In addition to MAD, always maintain a simple sanity floor (e.g., hard minimum row threshold or ratio vs
              trailing 4-week same-weekday median) and test freshness via <code>MAX(event_ts)</code> rather than just
              table commit time.
            </p>
          ),
        },
      ],
    },
  ],
};
