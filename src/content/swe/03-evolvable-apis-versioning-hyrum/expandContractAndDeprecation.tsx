import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { ApiCompatDeprecationLab } from './labs/ApiCompatDeprecationLab';

const EXPAND_CONTRACT_SQL = `-- Phase 1 (EXPAND): Additive nullable column, zero table rewrite lock
ALTER TABLE charges ADD COLUMN amount_minor BIGINT NULL;
ALTER TABLE charges ADD COLUMN currency_iso CHAR(3) NULL;

-- Phase 2 (DUAL-WRITE + THROTTLED BACKFILL): App writes BOTH v1 & v2;
-- Backfill historical rows in small keyed batches to avoid replication lag
UPDATE charges
SET amount_minor = legacy_cents, currency_iso = 'USD'
WHERE id BETWEEN 100000 AND 105000 AND amount_minor IS NULL;

-- Phase 3 (VALIDATE WITHOUT FULL TABLE LOCK): PostgreSQL NOT VALID + VALIDATE
ALTER TABLE charges
  ADD CONSTRAINT chk_amount_minor_nn CHECK (amount_minor IS NOT NULL) NOT VALID;
ALTER TABLE charges VALIDATE CONSTRAINT chk_amount_minor_nn;

-- Phase 4 (CONTRACT - only after ALL old readers & rollback window close!):
-- Drop legacy triggers/dual-writes first, then drop legacy_cents.`;

const SUNSET_HTTP_HEADERS = `HTTP/1.1 200 OK
Content-Type: application/json
Deprecation: @1798761600
Sunset: Wed, 30 Jun 2027 23:59:59 GMT
Link: <https://api.example.com/docs/v2-migration>; rel="deprecation"; type="text/html"
X-API-Client-ID: billing-worker-sdk/2.1.4`;

export const expandContractAndDeprecationTopic: Topic = {
  id: 'swe-03-expand-contract-deprecation',
  number: '3.2',
  title: 'Expand–Contract Migrations & Multi-Quarter API/SDK Sunsetting',
  summary:
    'Executing zero-downtime parallel Expand–Contract migrations across databases and APIs, avoiding dual-write race and rollback traps, and running telemetry-verified deprecation lifecycles with RFC 9745/8594 headers and dark brownouts.',
  status: 'ready',
  sections: [
    {
      id: 'swe-03-expand-contract-protocol',
      number: '3.2.1',
      title: 'Expand–Contract (Parallel Change) Zero-Downtime Migrations',
      depth: 'mechanism',
      summary:
        'Replacing disruptive big-bang schema/API cuts with the 4-stage Expand -> Dual-Write + Backfill -> Dual-Read -> Contract protocol.',
      terms: ['Expand-Contract', 'Parallel Change', 'Dual-Write', 'Shadow Dual-Read'],
      slides: [
        {
          id: 'swe-03-s1a-why-inplace-fails',
          title: 'Why In-Place Renames Fail & The 4-Phase Expand–Contract Arc',
          subtitle: 'What breaks when you rename a SQL column or RPC field while v1 pods are still serving live traffic',
          tag: 'Problem Motivation',
          fragments: 2,
          takeaway:
            'In-place renames crash skewed v1/v2 pods during rolling deploys; Expand–Contract overlaps both shapes across four safe, reversible phases.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why In-Place Rename Crashes Production
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Suppose you run <span className="mono">ALTER TABLE charges RENAME legacy_cents TO amount_minor</span>{' '}
                    (or rename a JSON/RPC field) right before deploying <span className="mono">v2</span> app pods:
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem' }}>
                      <li><strong>Before v2 finishes rolling out:</strong> remaining <span className="mono">v1</span> pods still query <span className="mono">legacy_cents</span> and fail with SQL 500s.</li>
                      <li><strong>If you deploy v2 before DB migration:</strong> new <span className="mono">v2</span> pods query <span className="mono">amount_minor</span> and crash immediately.</li>
                      <li><strong>Emergency rollback:</strong> rolling back <span className="mono">v2 -&gt; v1</span> fails too because the old column name is already gone!</li>
                    </ul>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    The 4-Phase Expand–Contract Solution
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li><strong>Expand:</strong> Add <span className="mono">amount_minor</span> as nullable alongside <span className="mono">legacy_cents</span> (zero breakage).</li>
                    <li><strong>Dual-Write + Backfill:</strong> New writes populate both; throttled job fills historical rows.</li>
                    <li><strong>Dual-Read &amp; Switch:</strong> Shadow-compare <span className="mono">v1 == v2</span>, then cut primary reads to <span className="mono">v2</span>.</li>
                    <li><strong>Contract:</strong> Only after the rollback window closes, stop writing and drop <span className="mono">legacy_cents</span>.</li>
                  </ol>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Never Combine Expand & Contract in One Deploy">
                  If a single PR both adds the new column/endpoint and removes the old one, rolling deployments or
                  emergency rollbacks will hit missing-column SQL crashes or 404s. Separate Expand, Switch, and Contract
                  across distinct releases.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Same Pattern Beyond SQL">
                  Coined &ldquo;Parallel Change&rdquo; by Danilo Sato and Martin Fowler, Expand–Contract applies
                  identically to REST endpoints (<span className="mono">/v1 -&gt; /v2</span>), Kafka topics, and
                  internal library signatures (add new method, migrate callers via codemods, delete old method later).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Whenever a database migration or API change must happen with zero downtime, think of the{' '}
                <strong>rolling-deploy overlap</strong>: there is always a window where old application pods and new
                application pods share the exact same database or message queue.
              </p>
              <p>
                Because code and storage cannot switch atomically on the same millisecond, the storage schema must
                temporarily be a <em>superset</em> of both <code>v1</code> and <code>v2</code>. That temporary overlap
                is the heart of Expand–Contract.
              </p>
            </div>
          ),
        },
        {
          id: 'swe-03-s1-expand-contract-flow',
          title: 'The Expand–Contract Protocol Across Databases & RPCs',
          subtitle: 'Step-by-step deploy sequence keeping every release independently reversible',
          tag: 'Migration Pattern',
          fragments: 1,
          takeaway:
            'Overlap old and new shapes via Expand -> Dual-Write + Backfill -> Dual-Read Parity Verification -> Contract so every deploy step is independently reversible.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Zero-Downtime Expand–Contract Lifecycle"
                actors={[
                  { id: 'app', label: 'Service (v1->v2)', sublabel: 'App Fleet' },
                  { id: 'db', label: 'Storage / Contract', sublabel: 'Schema v1 + v2' },
                  { id: 'job', label: 'Backfill & Parity', sublabel: 'Async Verifier' },
                ]}
                steps={[
                  {
                    from: 'app',
                    to: 'db',
                    label: '1. EXPAND: Add nullable v2 fields/endpoints alongside v1',
                    detail: 'v1 writers & readers remain 100% untouched; zero lock contention.',
                    cost: 'Deploy 1',
                  },
                  {
                    from: 'app',
                    to: 'db',
                    label: '2. DUAL-WRITE: New writes populate BOTH v1 and v2',
                    detail: 'Old rows still lack v2, so readers continue reading v1 as source of truth.',
                    cost: 'Deploy 2',
                  },
                  {
                    from: 'job',
                    to: 'db',
                    label: '3. BACKFILL + DUAL-READ: Populate history & shadow-compare',
                    detail: 'Throttled batches fill historical rows; readers verify v1 == v2 parity at 100%.',
                    cost: 'Hours–Days',
                  },
                  {
                    from: 'app',
                    to: 'db',
                    label: '4. SWITCH + CONTRACT: Read v2, wait rollback window, drop v1',
                    detail: 'Keep dual-write alive until rollback window closes; only then drop v1 column/route.',
                    kind: 'return',
                    cost: 'Final Deploy',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Reversibility Boundary">
                  Through Steps 1, 2, and 3—and even after switching reads to <span className="mono">v2</span> while
                  reverse dual-write stays enabled—you can roll back application pods to <span className="mono">v1</span>{' '}
                  in seconds with zero data loss. Only Step 4 (dropping <span className="mono">v1</span>) is a one-way
                  door.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through each stage of the sequence diagram in deploy order:
              </p>
              <ol>
                <li>
                  <strong>Deploy 1 (Expand):</strong> Apply additive schema migration (new nullable column, new RPC
                  endpoint, or new event field). Running <code>v1</code> pods ignore the new empty space completely.
                </li>
                <li>
                  <strong>Deploy 2 (Dual-Write):</strong> Deploy app code that writes both <code>v1</code> and{' '}
                  <code>v2</code> on every insert/update, while still reading <code>v1</code>. If you must roll back to{' '}
                  <code>v1</code> right now, nothing breaks.
                </li>
                <li>
                  <strong>Hours–Days (Backfill + Shadow Dual-Read):</strong> An async worker backfills old rows created
                  before Deploy 2. Once complete, enable shadow dual-read: read both <code>v1</code> and <code>v2</code>,
                  return <code>v1</code> to users, and emit metrics on any discrepancy until mismatch rate is{' '}
                  <code>0.00%</code>.
                </li>
                <li>
                  <strong>Final Deploys (Switch -&gt; Wait -&gt; Contract):</strong> Switch primary reads to{' '}
                  <code>v2</code> while keeping writes to <code>v1</code> alive during your rollback window (e.g., 24h–7d).
                  Once confident, remove <code>v1</code> writes/ORM references, then drop the legacy column or route.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'swe-03-s1b-sql-expand-contract',
          title: 'Zero-Downtime SQL Internals: Locks, WAL Lag & NOT VALID',
          subtitle: 'Executing PostgreSQL Expand–Contract on 100M-row tables without stalling live queries or replicas',
          tag: 'SQL Internals',
          fragments: 1,
          takeaway:
            'Add nullable columns in O(1), backfill in throttled keyed batches to protect WAL and replicas, and enforce NOT NULL via NOT VALID + VALIDATE CONSTRAINT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Zero-Downtime SQL Expand–Contract Without Table Locks"
                filename="migrations/042_expand_amount_minor.sql"
                language="sql"
                code={EXPAND_CONTRACT_SQL}
                steps={[
                  {
                    title: 'Phase 1: Metadata-Only Expand',
                    lines: [1, 2, 3],
                    tag: 'O(1) Lock',
                    explanation:
                      'Adding nullable columns without volatile defaults is an instant catalog-only operation—avoiding long ACCESS EXCLUSIVE table rewrites.',
                  },
                  {
                    title: 'Phase 2: Throttled Keyed Backfill',
                    lines: [5, 6, 7, 8, 9],
                    tag: 'Replica Safe',
                    explanation:
                      'Updating 100M rows in one transaction causes WAL bloat and replica lag. Keyed batches (5k rows + sleep) stay invisible to tail latency.',
                  },
                  {
                    title: 'Phase 3: Online Constraint Validation',
                    lines: [11, 12, 13, 14],
                    tag: 'Non-Blocking',
                    explanation:
                      'NOT VALID blocks only new bad writes instantly, while VALIDATE CONSTRAINT scans existing rows under a ShareUpdateExclusiveLock without blocking reads or writes.',
                  },
                  {
                    title: 'Phase 4: Delayed Contraction',
                    lines: [16, 17],
                    tag: 'Rollback Safe',
                    explanation:
                      'Never drop legacy_cents in the same sprint as switching readers—stop reading v1 first, verify zero code references, then contract.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="Watch the ACCESS EXCLUSIVE Lock Queue">
                  Even a fast <span className="mono">ALTER TABLE</span> requests an{' '}
                  <span className="mono">ACCESS EXCLUSIVE</span> lock: if a slow analytics query holds a{' '}
                  <span className="mono">READ</span> lock ahead of it, the <span className="mono">ALTER</span> waits—and
                  every subsequent <span className="mono">SELECT/INSERT</span> queues behind the{' '}
                  <span className="mono">ALTER</span>! Always set a short <span className="mono">lock_timeout = &apos;2s&apos;</span>{' '}
                  with retries.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every line of <code>042_expand_amount_minor.sql</code> avoids a classic database outage mechanism:
              </p>
              <ul>
                <li>
                  <strong>ACCESS EXCLUSIVE lock avoidance:</strong> Adding a <code>NULL</code> column (or a constant
                  non-volatile default in PostgreSQL 11+) updates only system catalogs in milliseconds. Adding a{' '}
                  <code>volatile</code> default (like <code>random()</code> or <code>clock_timestamp()</code>) or
                  changing a column type forces a full table rewrite while holding an <code>ACCESS EXCLUSIVE</code>{' '}
                  lock that blocks all traffic.
                </li>
                <li>
                  <strong>WAL &amp; replica lag protection:</strong> A single unbounded <code>UPDATE charges SET ...</code>{' '}
                  generates gigabytes of Write-Ahead Log (WAL) in one commit, saturating disk IOPS, stalling read
                  replicas, and triggering massive dead-tuple bloat for <code>VACUUM</code>. Keyed batches (e.g., 5,000
                  IDs per transaction with a brief pause) keep WAL and replica lag flat.
                </li>
                <li>
                  <strong>NOT VALID + VALIDATE CONSTRAINT:</strong> Adding <code>NOT NULL</code> directly scans the
                  entire table under <code>ACCESS EXCLUSIVE</code>. Instead, add a <code>CHECK (col IS NOT NULL) NOT VALID</code>{' '}
                  constraint (instant metadata lock that enforces new/updated rows immediately), then run{' '}
                  <code>VALIDATE CONSTRAINT</code>, which scans existing rows under{' '}
                  <code>ShareUpdateExclusiveLock</code>—allowing concurrent reads and writes to proceed normally.
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-03-migration-hazards',
      number: '3.2.2',
      title: 'Internals & Failure Modes: Dual-Write Races, Backfill Skew & Rollback Asymmetry',
      depth: 'internals',
      summary:
        'Why naive dual-writes corrupt state under concurrency, how backfill races overwrite fresh updates, and preserving rollback safety until contraction.',
      terms: ['Dual-Write Race', 'Backfill Overwrite', 'Rollback Asymmetry'],
      slides: [
        {
          id: 'swe-03-s2a-backfill-race-trace',
          title: 'Tracing the #1 Migration Bug: Backfill Overwrite Race',
          subtitle: 'Step-by-step state trace on row id=42 showing how a naive backfill clobbers a concurrent dual-write',
          tag: 'Concurrency Trace',
          fragments: 1,
          takeaway:
            'Because a backfill job reads a stale value and writes moments later, concurrent updates get clobbered unless the UPDATE includes AND v2 IS NULL (or a monotonic version check).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Row id=42 Under Concurrent App Dual-Write & Backfill"
                columns={['Row / Job State', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: '1. Pre-Migration State',
                    summary: 'Row id=42 was created before Deploy 2, so v1=100 and v2 is still NULL.',
                    status: 'normal',
                    state: {
                      v1_legacy_cents: '100',
                      v2_amount_minor: 'NULL',
                      BackfillWorker: 'Idle',
                    },
                  },
                  {
                    label: '2. Backfill Reads Snapshot',
                    summary: 'Backfill selects id=42 (v1=100, v2=NULL) into memory and prepares batch UPDATE.',
                    status: 'normal',
                    state: {
                      v1_legacy_cents: '100',
                      v2_amount_minor: 'NULL',
                      BackfillWorker: 'Buffered (id=42 -> 100)',
                    },
                  },
                  {
                    label: '3. Concurrent App Update!',
                    summary: 'Before backfill commits, live user updates charge id=42 to 250 via v2 dual-write.',
                    status: 'ok',
                    state: {
                      v1_legacy_cents: '250',
                      v2_amount_minor: '250',
                      BackfillWorker: 'Stale in memory (100)!',
                    },
                  },
                  {
                    label: '4. FAULT: Naive Backfill Overwrite',
                    summary: 'Naive query UPDATE charges SET v2=100 WHERE id=42 blindly overwrites 250 with 100!',
                    status: 'fault',
                    state: {
                      v1_legacy_cents: '250',
                      v2_amount_minor: '100 (CORRUPTED!)',
                      BackfillWorker: '1 row updated (silent drift)',
                    },
                  },
                  {
                    label: '5. FIX: Guarded Idempotent Backfill',
                    summary: 'Guarded query adds AND v2 IS NULL: row id=42 already has v2=250, so 0 rows touched!',
                    status: 'ok',
                    state: {
                      v1_legacy_cents: '250',
                      v2_amount_minor: '250 (PRESERVED)',
                      BackfillWorker: '0 rows updated (safe skip)',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Backfill Idempotency Rule">
                  Never write <span className="mono">SET v2 = v1 WHERE id BETWEEN ...</span> without a guard. Require{' '}
                  <span className="mono">AND v2 IS NULL</span> (when dual-write always populates{' '}
                  <span className="mono">v2</span>) or compare monotonic <span className="mono">updated_at</span> / row
                  version inside the <span className="mono">WHERE</span> clause so stale snapshots never overwrite newer
                  updates.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Step through States 1–5 carefully—this race happens even with single-row transactions because the
                backfill worker performs a <em>read-then-write across two separate statements</em> (or reads a snapshot
                before issuing an update):
              </p>
              <ul>
                <li>
                  In <strong>Step 4</strong>, the database now holds <code>v1 = 250</code> and <code>v2 = 100</code> on
                  the exact same row! Worse, nothing threw an error—silent financial corruption sits in storage until
                  shadow dual-read or a customer invoice catches it.
                </li>
                <li>
                  In <strong>Step 5</strong>, adding <code>AND v2 IS NULL</code> makes the backfill strictly monotonic:
                  once the dual-writing app sets <code>v2 = 250</code>, the backfill&apos;s conditional update matches
                  zero rows and safely leaves <code>250</code> intact. (Note: if <code>v2</code> can also be updated
                  from <code>NULL</code> to a newer value multiple times, or if a single-statement{' '}
                  <code>UPDATE ... SET v2 = v1 WHERE id BETWEEN ... AND v2 IS NULL</code> runs inside the database, it
                  reads the current committed <code>v1</code> atomically under row lock.)
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-03-s2-hazards',
          title: 'Three Subtle Failure Modes Inside Expand–Contract',
          subtitle: 'Most migration outages happen during Phase 2–3 when old writers, new writers, and backfill overlap',
          tag: 'Edge Cases',
          fragments: 2,
          takeaway:
            'Guard backfills with WHERE v2 IS NULL, prefer CDC/Outbox over cross-store dual-writes, keep reverse dual-write alive through the rollback window, and audit ORM SELECT * caches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>1. Backfill Overwrite Race</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Backfill reads row <span className="mono">id=42 (v1=100)</span>, pauses, app updates{' '}
                    <span className="mono">v1=250, v2=250</span>, then backfill writes stale{' '}
                    <span className="mono">v2=100</span>!
                  </p>
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.76rem', color: 'var(--ok)', fontWeight: 650 }}>
                    Fix: Always gate backfill with <span className="mono">AND v2 IS NULL</span> or monotonic{' '}
                    <span className="mono">updated_at</span> CAS.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>2. Cross-Store Dual-Write Skew</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Dual-writing across two separate DBs (Postgres + Elasticsearch/Dynamo) lacks atomic commit: request
                    A wins DB1 while concurrent request B wins DB2.
                  </p>
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.76rem', color: 'var(--ok)', fontWeight: 650 }}>
                    Fix: Prefer single-DB CDC / Outbox stream over application-level dual-writes across stores.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>3. Premature Dual-Write Stop</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    You switch readers to v2 and immediately delete v1 writes. Three hours later, a v2 bug forces a
                    rollback to v1—which now misses 3 hours of writes!
                  </p>
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.76rem', color: 'var(--ok)', fontWeight: 650 }}>
                    Fix: Flip to <em>reverse dual-write</em> (v2 primary writes v1 shadow) until rollback window closes.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="pitfall" title="Code-Split + ORM Caching Hazard">
                  Watch out for ORMs running <span className="mono">SELECT *</span> or caching compiled table schemas in
                  memory: dropping a legacy column in Phase 4 can crash running app instances that still include that
                  column in cached <span className="mono">SELECT</span> lists even if no business logic reads it!
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Dual-Read Parity Threshold">
                  Before flipping primary reads from v1 to v2, run shadow dual-reads in production logging mismatches as
                  a metric. Do not cut over until parity mismatch rate stays at <span className="mono">0.00%</span>{' '}
                  across a full business cycle (e.g., 24h–7d).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Review why each of these four production hazards catches experienced teams:
              </p>
              <ul>
                <li>
                  <strong>Cross-Store Dual-Write Skew:</strong> Within a single ACID database, writing both columns{' '}
                  <code>v1</code> and <code>v2</code> in one <code>INSERT/UPDATE</code> is atomic. Across two separate
                  databases (e.g., PostgreSQL + Elasticsearch), there is no shared commit: network retries or concurrent
                  updates invert ordering across stores. Use Change Data Capture (CDC, e.g. Debezium) or a transactional
                  Outbox table instead.
                </li>
                <li>
                  <strong>ORM SELECT * Caching:</strong> ActiveRecord, Hibernate, and SQLAlchemy often inspect table
                  columns at boot or generate <code>SELECT col1, col2, legacy_cents</code>. Deploy a release that
                  explicitly ignores/unmaps <code>legacy_cents</code> (and restart all workers) <em>before</em> issuing{' '}
                  <code>ALTER TABLE DROP COLUMN legacy_cents</code>.
                </li>
                <li>
                  <strong>Dual-Read Parity Threshold:</strong> Shadow dual-reads prove that 100% of production read paths
                  get identical answers from <code>v2</code> and <code>v1</code> over a full weekly/daily traffic cycle
                  (including nightly batch jobs and rare edge-case tenants) before users ever rely on <code>v2</code>.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-03-s2b-migration-check',
          title: 'Reverse Dual-Write Windows & Migration Safety Check',
          subtitle: 'How keeping v1 shadow writes alive after read cutover preserves instant, lossless rollback',
          tag: 'Rollback Safety',
          fragments: 1,
          takeaway:
            'After cutting reads to v2, keep reverse dual-writes populating v1 throughout your rollback window so any emergency rollback to v1 pods reads complete, up-to-date state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Worked Reverse Dual-Write Rollback Window</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                    gap: '0.55rem',
                    fontSize: '0.76rem',
                    lineHeight: 1.45,
                  }}
                >
                  <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text)' }}>T1: Forward Dual-Write</div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Read: <strong>v1</strong> · Write: <strong>v1 + v2</strong>. Safe to roll back app anytime.
                    </div>
                  </div>
                  <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--accent-border)', background: 'var(--accent-soft)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--accent)' }}>T2: Cut Reads to v2</div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Read: <strong>v2</strong> · Write: <strong>v2 + v1 (reverse)</strong>. Rollback window starts (24h–7d).
                    </div>
                  </div>
                  <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--ok)' }}>T3: Emergency Rollback</div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Revert pods to <strong>v1</strong> reads: zero missing writes because T2 kept v1 fresh!
                    </div>
                  </div>
                  <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--danger)' }}>T4: Contract (v1 Dropped)</div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Stop v1 writes &amp; drop column only after T2 burns in cleanly. Irreversible!
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="You added amount_minor (v2), enabled dual-writes, backfilled old rows with AND amount_minor IS NULL, verified 0.00% dual-read parity mismatch, and switched primary reads to v2 at 10:00 AM. At 10:15 AM you also deploy a commit removing writes to legacy_cents (v1). At 1:00 PM a subtle currency bug forces an immediate rollback to the v1 reader. What happens?"
                  scenario="Post-cutover incident during an Expand–Contract database migration."
                  options={[
                    { id: 'a', label: 'Rollback is completely lossless because v2 still contains the data.' },
                    {
                      id: 'b',
                      label:
                        'The rolled-back v1 reader silently misses or serves stale data for every transaction written between 10:15 AM and 1:00 PM, because reverse dual-writes to v1 were stopped prematurely.',
                    },
                    { id: 'c', label: 'PostgreSQL automatically copies amount_minor back into legacy_cents on rollback.' },
                    { id: 'd', label: 'Only rows created before 10:00 AM are affected; new writes fail with foreign-key errors.' },
                  ]}
                  correctId="b"
                  explanation="Stopping writes to v1 immediately upon cutting reads to v2 creates rollback asymmetry: any writes during the v2 window are invisible to a rolled-back v1 reader. Keep reverse dual-writes alive until your full rollback window has passed safely."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the key asymmetry in migrations: flipping a feature flag from reading <code>v1</code> to reading{' '}
                <code>v2</code> feels reversible, yet it is only <em>actually</em> reversible if <code>v1</code> has
                received every write made while <code>v2</code> was serving traffic.
              </p>
              <p>
                In practice, separate the <strong>read cutover PR</strong> from the <strong>stop-writing-v1 PR</strong>{' '}
                by at least 24 hours to 7 days (depending on your service&apos;s slowest batch/reconciliation cycle), and
                separate <strong>stop-writing-v1</strong> from <strong>DROP COLUMN</strong> so ORM schema caches drain
                cleanly first.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-03-deprecation-sunsetting-sota',
      number: '3.2.3',
      title: 'Multi-Quarter SDK/API Sunsetting, Dark Brownouts & 2024–2026 SOTA',
      depth: 'sota',
      summary:
        'Using RFC 9745 Deprecation + RFC 8594 Sunset headers, date-pinned version transformers, telemetry-attributed client outreach, and scheduled dark brownouts before irreversible removal.',
      terms: ['RFC 8594 Sunset', 'RFC 9745 Deprecation', 'Dark Brownout', 'Date-Pinned Versioning'],
      slides: [
        {
          id: 'swe-03-s3a-rfc-sunset-headers',
          title: 'Machine-Readable Sunsets: RFC 9745, RFC 8594 & Per-Caller Telemetry',
          subtitle: 'Why passive deprecation emails fail—and how standard HTTP headers turn sunsets into automated CI signals',
          tag: 'RFC Standards',
          fragments: 1,
          takeaway:
            'Broadcast passive emails get ignored; emit RFC 9745 Deprecation and RFC 8594 Sunset headers paired with per-API-key telemetry to notify exact owning teams.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Machine-Readable HTTP Deprecation & Sunset Headers"
                filename="http_response_headers.http"
                language="bash"
                code={SUNSET_HTTP_HEADERS}
                steps={[
                  {
                    title: 'RFC 9745 Deprecation Header (March 2025)',
                    lines: [1, 2, 3],
                    tag: 'RFC 9745',
                    explanation:
                      'Structured Field Date (@unix_timestamp) signaling when the endpoint became or becomes deprecated so client middleware can fire automated CI/observability alerts.',
                  },
                  {
                    title: 'RFC 8594 Sunset Header + Migration Link',
                    lines: [4, 5],
                    tag: 'RFC 8594',
                    explanation:
                      'HTTP-date telling callers when the resource is expected to become unresponsive, paired with Link: rel="deprecation" pointing to migration docs.',
                  },
                  {
                    title: 'Per-Caller Telemetry Attribution',
                    lines: [6],
                    tag: 'Observability',
                    explanation:
                      'Log API key + SDK version + User-Agent on every deprecated call so you message exact owning teams instead of broadcasting generic emails.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Passive Emails & Changelogs Always Leave Stragglers">
                  Mailing lists reach managers, not the forgotten cron job written by an engineer who left 18 months
                  ago. Without <strong>per-caller telemetry</strong> (mapping API keys/SDK versions to active owners) and{' '}
                  <strong>machine-readable headers</strong> logged by client SDKs in staging/CI, 2–5% of zombie callers
                  never discover a deprecation until something breaks.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Verify the two IETF HTTP standards shown here:
              </p>
              <ul>
                <li>
                  <strong>RFC 9745 (March 2025):</strong> Defines the <code>Deprecation</code> HTTP response header
                  using RFC 9651 Structured Field Dates (<code>@1798761600</code>, Unix epoch seconds). Client SDKs and
                  API gateways can parse this deterministically and surface warnings directly in test suites and logs.
                </li>
                <li>
                  <strong>RFC 8594 (May 2019):</strong> Defines the <code>Sunset</code> HTTP response header using an
                  IMF-fixdate (e.g., <code>Wed, 30 Jun 2027 23:59:59 GMT</code>) to advertise when the resource is
                  expected to stop working, alongside a <code>Link</code> header with <code>rel=&quot;deprecation&quot;</code>{' '}
                  (or <code>rel=&quot;sunset&quot;</code>) pointing engineers directly to migration instructions.
                </li>
              </ul>
            </div>
          ),
          references: [
            {
              label: 'RFC 8594: The Sunset HTTP Response Header Field',
              authors: 'Erik Wilde',
              venue: 'IETF Informational RFC',
              year: 2019,
            },
            {
              label: 'RFC 9745: The Deprecation HTTP Response Header Field',
              authors: 'Sanjay Dalal, Erik Wilde',
              venue: 'IETF Standards Track RFC',
              year: 2025,
            },
          ],
        },
        {
          id: 'swe-03-s3-deprecation-lifecycle',
          title: 'Progressive Dark Brownouts & Date-Pinned API Transformers',
          subtitle: 'Finding the final 2% of zombie callers reversibly—and avoiding /v2 rewrites with Stripe-style version gates',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'Use progressive, reversible dark brownouts (15m -> 2h -> 12h 410 Gone windows) before permanent deletion, and prefer date-pinned edge transformers over /v1 -> /v2 code forks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Why Dark Brownouts Beat Hard Cutoffs</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Even after 2 quarters of headers and targeted outreach, ~2% of traffic often remains—forgotten cron
                    jobs or unmonitored scripts. A <strong>Dark Brownout</strong> intentionally returns{' '}
                    <span className="mono">410 Gone</span> (or <span className="mono">503</span>) for short, announced
                    windows (<span className="mono">15 min -&gt; 2h -&gt; 12h</span>). Stragglers alert their owners
                    immediately while the platform can still flip the endpoint back on cleanly—avoiding a catastrophic
                    permanent outage.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2024–2026 SOTA: Date-Pinned API Gates</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Following Stripe&apos;s API versioning architecture, modern platforms avoid coarse{' '}
                    <span className="mono">/v1 -&gt; /v2</span> rewrites. Instead, each account pins a date version
                    (e.g., <span className="mono">2025-10-01</span>), and a chain of small reversible{' '}
                    <strong>request/response compatibility transformers</strong> translates payloads at the edge—keeping
                    core business logic on a single latest model.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="Your platform announced /v1/exports deprecation 6 months ago with RFC 9745/8594 headers. Telemetry shows 99.4% of callers migrated to /v2/exports, but 3 legacy enterprise API keys still send 1,200 requests/day and have not replied to emails. What is the safest next step before hard removal?"
                  scenario="Staff engineer executing final sunset phase for a public REST endpoint."
                  options={[
                    { id: 'a', label: 'Delete the /v1/exports database table and route immediately since 6 months elapsed.' },
                    { id: 'b', label: 'Maintain /v1/exports forever with no further action so nobody complains.' },
                    {
                      id: 'c',
                      label:
                        'Run announced, reversible progressive dark brownouts (e.g., 15-min then 2-hour 410 Gone windows) targeting those 3 keys, verifying 14 days of zero traffic before permanent deletion.',
                    },
                    { id: 'd', label: 'Silently return HTTP 200 with empty JSON arrays on /v1/exports so clients stop erroring.' },
                  ]}
                  correctId="c"
                  explanation="Hard-deleting immediately risks a high-severity customer outage with no quick rollback, while returning fake empty 200 OKs causes silent data loss. Progressive, reversible dark brownouts surface unmonitored callers safely while keeping instant restoration available until traffic hits zero."
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="Why Edge Version Gates Scale Better Than Code Forks">
                  Maintaining separate <span className="mono">v1</span> and <span className="mono">v2</span> handler
                  trees doubles bug-fix and security-patch cost. Walking a small list of declarative request/response
                  transformers from the caller&apos;s pinned date to <span className="mono">HEAD</span> keeps all new
                  features on one codebase while isolating legacy quirks in auditable edge modules.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how <strong>Dark Brownouts</strong> and <strong>Date-Pinned Transformers</strong> complement each
                other in mature API organizations:
              </p>
              <ul>
                <li>
                  <strong>Dark Brownout mechanics:</strong> Schedule short announced windows (15 min during business hours
                  in the caller&apos;s timezone, then 2h, then 12h) using feature flags at the API gateway. When a
                  caller&apos;s unmonitored batch script fails with <code>410 Gone</code> and a link to the migration
                  guide, their pager fires—and if it blocks a critical payroll run, you toggle the flag off in seconds
                  and grant a temporary extension while they migrate.
                </li>
                <li>
                  <strong>Date-Pinned Transformers (Stripe model):</strong> Every breaking change is isolated as a named
                  compatibility module (for example, &ldquo;Rename <code>cents</code> back to <code>amount</code> for
                  versions prior to <code>2025-10-01</code>&rdquo;). Core handlers stay clean, and retiring an old
                  pinned date means deleting only that transformer once telemetry shows zero active keys on it.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-03-s4-lab',
          title: 'Interactive Lab: Wire Compatibility, Hyrum’s Law & Expand–Contract Sunset',
          subtitle: 'Simulate Protobuf/JSON breaking edits and step through a zero-downtime migration with dark brownouts',
          tag: 'Interactive Lab',
          takeaway:
            'Safe evolution requires wire-level tag discipline, tolerant readers, parallel Expand–Contract phases, and brownout-verified sunsetting.',
          visual: <ApiCompatDeprecationLab />,
          notes: (
            <div>
              <p>
                Follow this guided walkthrough across both tabs of the lab:
              </p>
              <ol>
                <li>
                  <strong>Tab 1 — Wire &amp; Hyrum Simulator:</strong>
                  <ul>
                    <li>
                      Start on <em>Add optional field tag = 5 (currency_iso)</em>: notice Backward = <code>PASS</code>,
                      Forward = <code>PASS</code>, and Hyrum Breakage = <code>0%</code>.
                    </li>
                    <li>
                      Click <em>Delete field 3 (int32 cents) &amp; reuse tag 3 as string memo</em>: observe both
                      Backward and Forward flip to <code>BREAK</code> (<code>100%</code> breakage) because{' '}
                      <code>0x18</code> (varint) collides with <code>0x1a</code> (length-delimited).
                    </li>
                    <li>
                      Click <em>Add enum Status = 3 (DISPUTED)</em>: Backward passes, but Forward breaks (<code>38%</code>)
                      because strict old switches reject unknown enum values.
                    </li>
                    <li>
                      Compare the two <code>PATCH</code> edits (<em>Reorder JSON keys</em> and{' '}
                      <em>Improve HTTP 422 message</em>): both report Backward = <code>PASS</code> and Forward ={' '}
                      <code>PASS</code> syntactically, yet trigger <code>14%</code> and <code>22%</code> Hyrum breakage!
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Tab 2 — Expand–Contract &amp; Brownout:</strong>
                  <ul>
                    <li>
                      Step through Phases <code>0 -&gt; 1 -&gt; 2 -&gt; 3</code> and watch <em>Remaining v1 Traffic</em>{' '}
                      drop (<code>100% -&gt; 45% -&gt; 4%</code>) while <em>Instant Rollback Possible?</em> stays{' '}
                      <code>YES</code> because dual-writes keep <code>v1</code> populated.
                    </li>
                    <li>
                      Click <code>4. Contract (Hard Sunset)</code>: notice <em>Instant Rollback Possible?</em> flips to{' '}
                      <code>NO (v1 dropped — irreversible)</code>—this is why Phase 4 only runs after brownouts confirm
                      14 days of <code>0%</code> legacy traffic.
                    </li>
                  </ul>
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
  ],
};
