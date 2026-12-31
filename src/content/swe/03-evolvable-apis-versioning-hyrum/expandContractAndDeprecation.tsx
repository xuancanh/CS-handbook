import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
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
          id: 'swe-03-s1-expand-contract-flow',
          title: 'The Expand–Contract Protocol Across Databases & RPCs',
          subtitle: 'Never mutate or drop an active contract in-place while live writers and readers depend on it',
          tag: 'Migration Pattern',
          fragments: 2,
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
                        'Adding nullable columns without volatile defaults is an instant catalog-only operation—avoiding ACCESS EXCLUSIVE table rewrites.',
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
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Never Combine Expand & Contract in One Deploy">
                  If a single PR both adds the new column/endpoint and removes the old one, rolling deployments or
                  emergency rollbacks will hit missing-column SQL crashes or 404s. Separate Expand, Switch, and Contract
                  across distinct releases.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Coined &ldquo;Parallel Change&rdquo; by Danilo Sato / Martin Fowler, Expand–Contract applies identically
                to SQL schemas, Kafka topics, REST payloads, and internal library APIs (e.g., adding a new function
                signature, migrating callers across PRs or codemods, then deleting the deprecated signature).
              </p>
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
          id: 'swe-03-s2-hazards',
          title: 'Three Subtle Failure Modes Inside Expand–Contract',
          subtitle: 'Most migration outages happen during Phase 2–3 when old writers, new writers, and backfill overlap',
          tag: 'Edge Cases',
          fragments: 2,
          takeaway:
            'Guard backfills with `WHERE v2 IS NULL` (never blindly overwrite newer dual-writes) and keep dual-writing until the rollback window expires.',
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
                The backfill overwrite race is the #1 bug in database migrations. Because a batch job reads a snapshot
                and writes moments later, any concurrent user update in between gets clobbered unless the backfill query
                explicitly checks <code>WHERE new_col IS NULL</code> (or uses a DB trigger / optimistic version check).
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
          id: 'swe-03-s3-deprecation-lifecycle',
          title: 'Multi-Quarter Deprecation, RFC 9745/8594 Headers & Dark Brownouts',
          subtitle: 'Email announcements get ignored; telemetry + progressive dark brownouts find every hidden cron job safely',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'Combine machine-readable Deprecation (RFC 9745) & Sunset (RFC 8594) headers, per-caller telemetry attribution, and progressive dark brownouts before hard 410 Gone removal.',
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
                      'Structured Field Date (`@unix_timestamp`) signaling when the endpoint became or becomes deprecated so client middleware can fire automated CI/observability alerts.',
                  },
                  {
                    title: 'RFC 8594 Sunset Header + Migration Link',
                    lines: [4, 5],
                    tag: 'RFC 8594',
                    explanation:
                      'HTTP-date telling callers when the resource is expected to become unresponsive, paired with `Link: rel="deprecation"` pointing to migration docs.',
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
                      Even after 2 quarters of emails, 2% of traffic always remains—often forgotten cron jobs or zombie
                      scripts whose owners left. A <strong>Dark Brownout</strong> intentionally returns{' '}
                      <span className="mono">410 Gone</span> (or <span className="mono">503</span>) for short, announced
                      windows (e.g., 15 min -&gt; 2h -&gt; 12h). Stragglers wake up immediately while the platform can
                      still flip the endpoint back on cleanly—avoiding a catastrophic permanent outage.
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2024–2026 SOTA: Date-Pinned API Gates</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Following Stripe&apos;s API versioning architecture, modern platforms avoid coarse{' '}
                      <span className="mono">/v1 -&gt; /v2</span> rewrites. Instead, each request carries a pinned date
                      version (e.g., <span className="mono">2025-10-01</span>), and a chain of small reversible{' '}
                      <strong>request/response compatibility transformers</strong> translates payloads at the edge—keeping
                      core business logic on a single latest model.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <CheckQuestion
                  prompt="Your platform announced `/v1/exports` deprecation 6 months ago with RFC 9745/8594 headers. Telemetry shows 99.4% of callers migrated to `/v2/exports`, but 3 legacy enterprise API keys still send 1,200 requests/day and have not replied to emails. What is the safest next step before hard removal?"
                  scenario="Staff engineer executing final sunset phase for a public REST endpoint."
                  options={[
                    { id: 'a', label: 'Delete the `/v1/exports` database table and route immediately since 6 months elapsed.' },
                    { id: 'b', label: 'Maintain `/v1/exports` forever with no further action so nobody complains.' },
                    {
                      id: 'c',
                      label:
                        'Run announced, reversible progressive dark brownouts (e.g., 15-min then 2-hour 410 Gone windows) targeting those 3 keys, verifying 14 days of zero traffic before permanent deletion.',
                    },
                    { id: 'd', label: 'Silently return HTTP 200 with empty JSON arrays on `/v1/exports` so clients stop erroring.' },
                  ]}
                  correctId="c"
                  explanation="Hard-deleting immediately risks a high-severity customer outage with no quick rollback, while returning fake empty 200 OKs causes silent data loss. Progressive, reversible dark brownouts surface unmonitored callers safely while keeping instant restoration available until traffic hits zero."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Verify the two RFCs: <strong>RFC 8594</strong> (Erik Wilde, May 2019) defines the <code>Sunset</code>{' '}
                HTTP response header using IMF-fixdate, and <strong>RFC 9745</strong> (Sanjay Dalal &amp; Erik Wilde,
                March 2025) standardizes the <code>Deprecation</code> HTTP response header using RFC 8941/9651 Structured
                Field Dates (<code>@timestamp</code>). Together they let API gateways and client SDKs automate sunset
                countdowns directly in CI and telemetry dashboards.
              </p>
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
                Explore both tabs of the lab: first test how seemingly innocent edits (reusing tag 3, adding an unguarded
                enum value, changing a 422 error string) cause real client breakage despite optimistic SemVer labels.
                Then step through Phases 0–4 of Expand–Contract and note the exact phase where instant rollback ceases to
                be safe (Phase 4 Contraction).
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
