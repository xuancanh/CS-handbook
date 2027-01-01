import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { SerializationContractLab } from './labs/SerializationContractLab';

function SchemaRegistryCompatibilitySvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Schema Registry compatibility modes showing BACKWARD, FORWARD, FULL, and TRANSITIVE verification across v1, v2, and v3"
    >
      {/* Card 1: BACKWARD */}
      <rect x="14" y="14" width="248" height="198" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="138" y="36" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        BACKWARD (Consumer First)
      </text>
      <text x="138" y="54" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        New Consumer (v2) reads Old Data (v1)
      </text>
      <rect x="30" y="68" width="216" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="138" y="88" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">ALLOWED: Delete field, Add optional</text>
      <text x="138" y="103" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">BLOCKED: Add required (no default)</text>
      <text x="138" y="138" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Deploy consumers BEFORE producers.</text>
      <text x="138" y="155" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Required for Kafka/Lakehouse replay!</text>
      <rect x="30" y="170" width="216" height="28" rx="4" fill="var(--accent-soft)" />
      <text x="138" y="188" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">Confluent Default Mode</text>

      {/* Card 2: FORWARD */}
      <rect x="286" y="14" width="248" height="198" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="410" y="36" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        FORWARD (Producer First)
      </text>
      <text x="410" y="54" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Old Consumer (v1) reads New Data (v2)
      </text>
      <rect x="302" y="68" width="216" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="88" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">ALLOWED: Add field, Del w/ default</text>
      <text x="410" y="103" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">BLOCKED: Delete required field</text>
      <text x="410" y="138" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Deploy producers BEFORE consumers.</text>
      <text x="410" y="155" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Protects slow mobile/batch readers.</text>
      <rect x="302" y="170" width="216" height="28" rx="4" fill="var(--warn-soft)" />
      <text x="410" y="188" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">Harder on multi-version replay alone</text>

      {/* Card 3: FULL + TRANSITIVE */}
      <rect x="558" y="14" width="248" height="198" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="682" y="36" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        FULL + *_TRANSITIVE
      </text>
      <text x="682" y="54" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Both Directions Across ALL Versions
      </text>
      <rect x="574" y="68" width="216" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="682" y="88" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">ALLOWED: Add/Del w/ default ONLY</text>
      <text x="682" y="103" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">BLOCKED: Any type reuse v1→v2→v3</text>
      <text x="682" y="138" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Any deploy order; zero-downtime.</text>
      <text x="682" y="155" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Non-transitive checks ONLY v_n vs v_&#123;n-1&#125;!</text>
      <rect x="574" y="170" width="216" height="28" rx="4" fill="var(--ok-soft)" />
      <text x="682" y="188" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">Gold Std: FULL_TRANSITIVE</text>
    </svg>
  );
}

export const dataeng02Topic03ContractsRegistry: Topic = {
  id: 'schema-registry-and-data-contracts',
  number: '2.3',
  title: 'Schema Registry Compatibility, Data Contracts & Interactive Lab',
  summary:
    'Master BACKWARD, FORWARD, FULL, and TRANSITIVE compatibility rules, enforce semantic Data Contracts in CI/CD with quarantine routing, and explore the Wire & Contract lab.',
  status: 'ready',
  sections: [
    {
      id: 'schema-registry-compatibility',
      number: '2.3.1',
      title: 'Schema Registry Compatibility Modes & The Non-Transitive Trap',
      depth: 'mechanism',
      summary:
        'Map schema evolution rules to producer/consumer deployment order and uncover the classic v1 → v2 → v3 non-transitive replay bug.',
      prerequisites: ['Section 2.1.2 (Avro & Protobuf Wire Framing)'],
      terms: ['Schema Registry', 'BACKWARD', 'FORWARD', 'FULL', 'BACKWARD_TRANSITIVE', 'FULL_TRANSITIVE'],
      slides: [
        {
          id: 'what-is-a-schema-registry',
          title: 'Basics: What Is a Schema Registry & Why Wire Framing Needs It',
          subtitle: 'How producers and consumers evolve schemas independently without embedding schema text on every message.',
          tag: 'Basics & Vocabulary',
          takeaway: 'A Schema Registry assigns an immutable integer ID to every schema version and enforces compatibility rules before bad changes ever reach Kafka.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>How Registry Framing Works</div>
                <div className="mono" style={{ fontSize: '0.77rem', background: 'var(--bg-subtle)', padding: '0.55rem', borderRadius: 5, color: 'var(--text)' }}>
                  Wire Header (5 bytes) + Compact Binary Body<br />
                  [0x00] [schema_id = 42 (4B)] [Avro/Proto bytes]
                </div>
                <ol style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li>Producer registers schema once → receives <code>id = 42</code>.</li>
                  <li>Registry checks new schema against prior version(s) using the topic’s compatibility rule.</li>
                  <li>Every event prepends just 5 bytes (<code>0x00 + 42</code>); consumers cache schema 42 in RAM.</li>
                </ol>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Compatibility Terms (Plain English)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li><strong>BACKWARD:</strong> New code (v2) can read old messages (v1) — safe to upgrade consumers first and replay old topics.</li>
                  <li><strong>FORWARD:</strong> Old code (v1) can read new messages (v2) — safe to upgrade producers first.</li>
                  <li><strong>FULL:</strong> Both directions work simultaneously (any deploy order!).</li>
                  <li><strong>TRANSITIVE:</strong> Checks compatibility against <em>all</em> prior versions (<code>v1..v_n-1</code>), not just the single immediate predecessor.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['Schema Registry', 'BACKWARD', 'FORWARD', 'FULL', 'TRANSITIVE'],
          notes: (
            <>
              <p>
                Follow the numbered steps on the left panel: because Avro omits field names/tags (and Protobuf omits field
                names), a consumer reading raw bytes off Kafka needs to know the exact schema version the producer used.
                Sending the full JSON schema in every event would waste hundreds of bytes—so a{' '}
                <strong>Schema Registry</strong> replaces it with a 5-byte header containing a 4-byte integer{' '}
                <code>schema_id</code>.
              </p>
              <p>
                Now read the right panel carefully: compatibility modes answer one practical deployment question—
                <em>“Which service can I deploy first without crashing production?”</em> On the next slide, we map each
                mode onto exact legal vs. blocked field edits.
              </p>
            </>
          ),
        },
        {
          id: 'compatibility-modes-matrix',
          title: 'BACKWARD vs. FORWARD vs. FULL Compatibility',
          subtitle: 'Compatibility mode dictates which side (consumers or producers) can safely deploy first — and whether historical topics remain readable.',
          tag: 'Compatibility Rules',
          takeaway: 'BACKWARD lets new consumers read old data (upgrade consumers first); FULL_TRANSITIVE guarantees any-order deploys and multi-year topic replay.',
          visual: <SchemaRegistryCompatibilitySvg />,
          terms: ['BACKWARD', 'FORWARD', 'FULL', 'TRANSITIVE'],
          notes: (
            <>
              <p>
                A <strong>Schema Registry</strong> (Confluent Schema Registry, AWS Glue Schema Registry, Redpanda
                Schema Registry, Buf BSR) sits between producers and the event backbone, assigning immutable integer IDs
                to schemas and rejecting breaking evolutions <em>before</em> bad bytes ever enter Kafka:
              </p>
              <ul>
                <li>
                  <strong><code>BACKWARD</code> (Upgrade Consumers First):</strong> New schema <code>v2</code> can read
                  bytes written with <code>v1</code>. Legal changes: <em>delete</em> a field, or <em>add</em> an
                  optional field with a default value. Notice that if you have 3 years of historical events on Kafka or
                  S3, you <em>must</em> at least be backward-compatible to replay them!
                </li>
                <li>
                  <strong><code>FORWARD</code> (Upgrade Producers First):</strong> Old consumer <code>v1</code> can read
                  bytes written with <code>v2</code>. Legal changes: <em>add</em> a field (old consumer ignores it), or{' '}
                  <em>delete</em> a field that had a default in <code>v1</code>.
                </li>
                <li>
                  <strong><code>FULL</code> (Any Upgrade Order):</strong> Both <code>BACKWARD</code> and{' '}
                  <code>FORWARD</code> simultaneously — the only legal schema edits are adding or deleting fields that
                  carry explicit defaults (or nullable unions with default <code>null</code>).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'non-transitive-v1-v2-v3-trap',
          title: 'The Non-Transitive Compatibility Trap (v1 → v2 → v3)',
          subtitle: 'Non-transitive BACKWARD/FULL only checks v_n against v_{n-1} — allowing type changes that crash historical replay!',
          tag: 'Failure Trace',
          visual: (
            <StateTrace
              title="Why Non-Transitive Checks Pass a Breaking v1 → v2 → v3 Evolution"
              columns={['Version Transition', 'Registry Verdict', 'Transition']}
              steps={[
                {
                  label: 'v1: { order_id: long, discount: int = 0 }',
                  status: 'normal',
                  summary: 'Producer writes 10M events to Kafka topic orders.v1 with discount as an integer.',
                  state: {
                    'Active Schemas': 'v1',
                    'BACKWARD (non-trans)': 'Baseline registered',
                    'FULL_TRANSITIVE': 'Baseline registered',
                    'Historical Replayability': '100% readable',
                  },
                },
                {
                  label: 'v2: { order_id: long } (deleted discount)',
                  status: 'normal',
                  summary: 'Team removes discount cleanly. Because v1 had default=0, deleting discount is FULL compatible.',
                  state: {
                    'Active Schemas': 'v1, v2',
                    'BACKWARD (non-trans)': 'PASS (v2 ignores discount from v1)',
                    'FULL_TRANSITIVE': 'PASS (v1 fills 0; v2 ignores)',
                    'Historical Replayability': '100% readable',
                  },
                },
                {
                  label: 'v3: { order_id: long, discount: string = "0%" }',
                  status: 'fault',
                  summary: 'Months later, another engineer re-adds discount as a STRING! Non-transitive mode compares v3 ONLY to v2 and passes!',
                  state: {
                    'Active Schemas': 'v1, v2, v3',
                    'BACKWARD (non-trans)': 'FALSE GREEN! (v2 has no discount, so v3 vs v2 passes!)',
                    'FULL_TRANSITIVE': 'REJECTED! (v3 string conflicts with v1 int)',
                    'Historical Replayability': 'CRASHES on v1 events if non-transitive allowed v3!',
                  },
                },
              ]}
            />
          ),
          terms: ['BACKWARD_TRANSITIVE', 'FULL_TRANSITIVE', 'replay failure'],
          notes: (
            <>
              <p>
                Step through the three rows of the trace above from top to bottom. In Step 1 (<code>v1</code>),{' '}
                <code>discount</code> is an <code>int</code>. In Step 2 (<code>v2</code>), the team cleanly deletes{' '}
                <code>discount</code>—safe because <code>v1</code> gave it a default value of <code>0</code>.
              </p>
              <p>
                Look at Step 3 (<code>v3</code>), where the trap springs: months later, another engineer re-adds{' '}
                <code>discount</code> as a <code>string</code> (<code>&quot;0%&quot;</code>). Because non-transitive{' '}
                <code>BACKWARD</code> only compares <code>v3</code> against its immediate neighbor <code>v2</code> (which
                no longer has <code>discount</code>), the registry returns a false green! Any consumer replaying{' '}
                <code>v1</code> events from Kafka offset 0 immediately crashes trying to read an integer as a string.
              </p>
              <Callout kind="pitfall" title="Always Enable *_TRANSITIVE on Event Backbones">
                Non-transitive <code>BACKWARD</code> is Confluent Schema Registry’s historical default, yet it only checks{' '}
                <code>v_n</code> against <code>v_&#123;n-1&#125;</code>! On any Kafka topic or Bronze lakehouse table that
                retains more than two schema versions (or supports replaying from offset 0), always configure{' '}
                <code>BACKWARD_TRANSITIVE</code> or <code>FULL_TRANSITIVE</code>, and reserve deleted Protobuf field
                numbers/names with <code>reserved 5; reserved &quot;discount&quot;;</code>.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'data-contracts-and-lab',
      number: '2.3.2',
      title: 'Producer–Consumer Data Contracts, Quarantine & Interactive Lab',
      depth: 'sota',
      summary:
        'Go beyond syntactic wire types to enforce semantic SLAs, ownership, PII tags, and DLQ quarantine in CI/CD, then run the interactive Serialization & Contract lab.',
      prerequisites: ['Section 2.3.1 (Schema Registry)'],
      terms: ['Data Contract', 'semantic drift', 'quarantine', 'DLQ', 'ODCS', 'SLA'],
      slides: [
        {
          id: 'data-contracts-beyond-schemas',
          title: 'Data Contracts: Closing the Semantic Gap Schemas Miss',
          subtitle: 'A Schema Registry guarantees types; a Data Contract guarantees meaning, freshness, quality invariants, and explicit ownership.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway: 'Data Contracts bind upstream service teams and downstream analytics via versioned YAML/ODCS specs, CI breaking-change gates, and runtime quarantine.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    What Schema Registry Cannot Catch
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Unit flips:</strong> <code>amount: int</code> changes from USD dollars to cents — syntactically identical!</li>
                    <li><strong>Null explosion:</strong> Upstream deploys a bug emitting <code>user_id = &quot;&quot;</code> or <code>null</code> on 40% of events.</li>
                    <li><strong>Enum / timezone drift:</strong> <code>created_at</code> switches from UTC epoch ms to local time strings, or <code>status</code> adds <code>&quot;REFUND_PENDING&quot;</code> breaking downstream <code>CASE</code> logic.</li>
                    <li><strong>Orphan ownership:</strong> Upstream microservice drops or renames an internal column without knowing 14 ML models depend on it.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Anatomy of a Production Data Contract
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>1. Physical Schema + Compatibility:</strong> Versioned fields, <code>FULL_TRANSITIVE</code> wire types, explicit units (<code>USD_CENTS</code>).</li>
                    <li><strong>2. Semantic Quality Assertions:</strong> <code>amount_cents &gt;= 0</code>, <code>null_rate(user_id) &lt; 0.01%</code>, accepted enum sets.</li>
                    <li><strong>3. Governance &amp; Privacy:</strong> Column-level PII classification (<code>email: pii_direct</code>), retention TTL, owner Slack/PagerDuty.</li>
                    <li><strong>4. SLAs + Quarantine Policy:</strong> Freshness (&lt;15m), plus deterministic routing: drop, warn, or divert violating rows to a <strong>quarantine / DLQ</strong> table without poisoning Gold metrics!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Data Contract', 'quarantine', 'ODCS', 'semantic drift'],
          notes: (
            <>
              <p>
                Coined and popularized across modern data-mesh / platform engineering teams (and standardized by specs
                like the Linux Foundation’s <strong>Open Data Contract Standard — ODCS</strong>), a{' '}
                <strong>Data Contract</strong> treats analytical datasets as formal APIs owned by upstream producers
                rather than fragile exhaust scraped behind their backs.
              </p>
              <p>
                Crucially, contracts are enforced at <strong>two checkpoints</strong>: (1) <strong>Build-time CI</strong>{' '}
                (PR checks on upstream protobuf/Avro/SQL changes fail if a contracted column is altered or removed without
                a major-version bump), and (2) <strong>Runtime boundary</strong> (streaming validators or dbt/SQLMesh
                Write-Audit-Publish gates route malformed records to a quarantine table rather than halting the entire
                pipeline or silently corrupting revenue dashboards).
              </p>
            </>
          ),
        },
        {
          id: 'data-contract-enforcement-code',
          title: 'Enforcing Semantic Contracts & Quarantine Routing in Pipeline Code',
          subtitle: 'Split every incoming batch deterministically into valid Gold rows and inspectable contract-violation rows.',
          tag: 'Production Pattern',
          visual: (
            <CodeWalkthrough
              title="Runtime Contract Enforcement + Quarantine Split (SQL / Python)"
              filename="enforce_orders_contract.sql"
              language="sql"
              code={`-- Contract: orders.checkout.v2 (owner: @checkout-core, SLA: 15m)
-- Invariants: order_id IS NOT NULL, amount_cents BETWEEN 1 AND 50000000,
--             currency IN ('USD', 'EUR', 'GBP')
WITH classified AS (
  SELECT
    *,
    CASE
      WHEN order_id IS NULL THEN 'NULL_ORDER_ID'
      WHEN amount_cents <= 0 OR amount_cents > 50000000 THEN 'AMOUNT_OUT_OF_RANGE'
      WHEN currency NOT IN ('USD', 'EUR', 'GBP') THEN 'INVALID_CURRENCY'
      ELSE 'VALID'
    END AS contract_status
  FROM bronze.checkout_events
  WHERE ds = DATE('{{ ds }}')
)
-- Validated stream proceeds to Silver/Gold; violations route to quarantine
INSERT OVERWRITE silver.orders_valid PARTITION (ds = DATE('{{ ds }}'))
SELECT order_id, user_id, amount_cents, currency, event_ts
FROM classified
WHERE contract_status = 'VALID';`}
              steps={[
                {
                  title: 'Explicit Unit & Domain Bounds',
                  lines: [2, 3, 9, 10],
                  tag: 'Semantic Guard',
                  explanation:
                    'Checking amount_cents <= 50,000,000 ($500k) and explicit ISO currency sets catches silent dollar-to-cent unit shifts or upstream enum surprises before they corrupt finance tables.',
                },
                {
                  title: 'Deterministic Reason Tagging',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Observability',
                  explanation:
                    'Labelling each failing row with a concrete contract_status lets on-call engineers immediately group violations in a separate INSERT OVERWRITE quarantine.orders_violations query.',
                },
                {
                  title: 'Clean Downstream Boundary',
                  lines: [16, 17, 18, 19],
                  tag: 'Isolation',
                  explanation:
                    'Downstream Gold models and ML feature pipelines only read silver.orders_valid, while an alert fires if violation_rate > 0.5%.',
                },
              ]}
            />
          ),
          terms: ['quarantine table', 'Write-Audit-Publish', 'contract_status'],
          notes: (
            <>
              <p>
                Walk down the 3 highlighted steps in the SQL query above. Step 1 (lines 2–3 and 9–10) encodes the
                contract’s numeric and enum bounds directly into SQL so silent dollar-to-cent shifts or unexpected enum
                values fail immediately. Step 2 (lines 7–11) tags every bad record with a human-readable{' '}
                <code>contract_status</code> so on-call engineers can route bad rows into a quarantine table for
                inspection instead of losing them.
              </p>
              <p>
                Step 3 (lines 16–19) ensures downstream Silver/Gold tables only publish <code>VALID</code> rows. Always
                pair this pattern with a <strong>quarantine threshold alert</strong> (e.g., page the upstream owner if
                &gt;1% of rows fail) so a buggy upstream deploy cannot quietly quarantine 100% of orders while dashboards
                show $0 revenue.
              </p>
            </>
          ),
        },
        {
          id: 'serialization-contract-lab-slide',
          title: 'Interactive Lab: Wire Encodings, Dremel R/D & Schema Contracts',
          subtitle: 'Inspect exact JSON/Protobuf/Avro byte streams, Parquet R/D levels, and Schema Registry transitive compatibility.',
          tag: 'Interactive Lab',
          visual: <SerializationContractLab />,
          terms: ['Protobuf', 'Avro', 'ZigZag', 'Dremel', 'FULL_TRANSITIVE', 'Data Contract'],
          notes: (
            <>
              <p>
                <strong>Recommended Lab Experiments:</strong>
              </p>
              <ol>
                <li>
                  In <strong>Wire &amp; Dremel Inspector</strong>, set <code>amount_cents = -2</code> and toggle{' '}
                  <em>Protobuf field 2</em> between <code>sint32 (ZigZag)</code> and <code>int32 (Two&apos;s Comp)</code> —
                  watch field 2 jump from 2 bytes to 11 bytes!
                </li>
                <li>
                  In <strong>Registry &amp; Contracts</strong>, select{' '}
                  <em>3-Version Trap: v1(discount:int) → v2(removed) → v3(discount:string)</em> and compare{' '}
                  <code>BACKWARD</code> (false green!) vs <code>BACKWARD_TRANSITIVE</code> (caught!). Then test{' '}
                  <em>Silent Semantic Drift</em> to see why Schema Registry passes it while Data Contracts block it.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-contracts-and-registry',
          title: 'Retrieval Check: Non-Transitive Trap & Semantic Drift',
          subtitle: 'Verify the difference between syntactic schema compatibility and a full Data Contract.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Kafka topic uses Confluent Schema Registry in non-transitive BACKWARD mode with Avro. In v1, field `tax` was `int` (default 0). In v2, `tax` was removed. In v3, `tax` was re-added as `string` (default '0.00'). Meanwhile, on another topic, `price` stayed `int` across v1→v2, but the producer team quietly changed units from dollars to cents."
              prompt="What happens in BOTH cases?"
              options={[
                {
                  id: 'a',
                  label: 'Schema Registry blocks v3 in BACKWARD mode AND catches the dollar-to-cents shift via Avro annotations',
                  detail: 'BACKWARD checks all historical schemas and semantic units automatically',
                },
                {
                  id: 'b',
                  label: 'v3 breaks v2 readers but can always decode v1 events cleanly; the dollar-to-cents change fails FORWARD mode',
                  detail: 'Avro coerces int to string automatically during v1→v3 resolution',
                },
                {
                  id: 'c',
                  label: 'Non-transitive BACKWARD approves v3 (only comparing v3 vs v2) causing historical v1 replay crashes unless *_TRANSITIVE is enabled; and NO Schema Registry mode detects the dollar-to-cents shift — only a semantic Data Contract assertion catches it',
                  detail: 'Non-transitive checks miss v1 vs v3; wire schemas validate syntax/types, not business units',
                },
                {
                  id: 'd',
                  label: 'Switching from Avro to Protobuf eliminates semantic unit drift automatically',
                  detail: 'Protobuf wire tags encode currency units natively',
                },
              ]}
              correctId="c"
              explanation="Non-transitive BACKWARD only compares v3 against v2; because v2 deleted `tax`, re-adding `tax: string` in v3 passes against v2 — yet crashes any consumer replaying historical v1 records where `tax` was `int`! Enabling BACKWARD_TRANSITIVE or FULL_TRANSITIVE compares v3 against ALL prior versions. Meanwhile, changing `price` from dollars to cents keeps the wire type `int -> int` identical, so only a Data Contract (domain bounds, distribution checks, unit metadata) catches the break."
            />
          ),
          terms: ['BACKWARD_TRANSITIVE', 'Data Contract', 'semantic drift'],
          notes: (
            <p>
              With schemas, binary serialization, columnar formats, and contracts solid, Chapter 3 moves upstream to{' '}
              <strong>Ingestion, Change Data Capture (CDC), and Event Backbones</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
