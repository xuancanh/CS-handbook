import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { MultiTenantGatewayMeteringLab } from './labs/MultiTenantGatewayMeteringLab';

export const usageMeteringBillingAndLabTopic: Topic = {
  id: 'usage-metering-billing-and-lab',
  number: '7.2',
  title: 'Usage Metering, Double-Entry Credit Ledgers & Multi-Tenant Gateway Lab',
  summary:
    'Idempotent usage-event ingestion to windowed rollups (Lago / Orb streaming billing pattern), double-entry prepaid credit ledger invariants, stale-quota race windows under offline/edge caching, gateway overload & double-charge postmortems, and the interactive MultiTenantGatewayMeteringLab.',
  status: 'ready',
  sections: [
    {
      id: 'idempotent-metering-and-credit-ledger',
      number: '7.2.1',
      title: 'Idempotent Metering Pipelines & Double-Entry Prepaid Credit Ledgers',
      depth: 'mechanism',
      prerequisites: [
        'Section 7.1.1 (L7 API Gateway Pipeline)',
        'Section 3.2.1 (Idempotency Keys)',
        'Section 9.2.3 (Double-Entry Accounting Invariants)',
      ],
      summary:
        'Why mutable balance -= cost counters fail under retries and expirations, double-entry prepaid credit grant invariants, and the end-to-end streaming ingestion -> windowed rollup -> entitlement/invoice pipeline.',
      terms: [
        'Usage Metering',
        'Prepaid Credit Ledger',
        'Windowed Rollup',
        'Idempotency Key',
      ],
      slides: [
        {
          id: 'credit-ledger-motivating-primer',
          title: 'Why Mutable Balances Break Billing: $10 Grant Trace & Vocabulary',
          subtitle:
            'Concrete $10.00 (10,000,000 micro-dollars) prepaid grant burn trace plus plain-English ledger and streaming pipeline definitions',
          tag: 'Primer · Motivating Problem & Vocabulary',
          fragments: 0,
          takeaway:
            'Mutable balance -= cost counters lose auditability, break expiring promotional grants, and double-charge on retries; integer micro-dollar double-entry postings plus idempotency keys eliminate every cent of drift.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Concrete $10.00 (10,000,000 Micro-Dollars) Prepaid Grant Burn Trace
                </div>
                <p style={{ margin: '0 0 0.4rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Suppose a tenant holds two active grants: Promo Grant <code>G1</code> = <strong>2,000,000 micros</strong>{' '}
                  ($2.00, expires Day 7) and Paid Grant <code>G2</code> = <strong>8,000,000 micros</strong> ($8.00,
                  expires Day 365), so total <MathFormula tex="B_{\text{avail}}(t) = 10{,}000{,}000" /> micros:
                </p>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <li>
                    <strong>Call 1 (key = req_101, cost = 250,000 micros / $0.25):</strong> Burns earliest-expiring{' '}
                    <code>G1</code> down to <code>rem(G1) = 1,750,000</code> and writes balanced postings:{' '}
                    <code>DEBIT Tenant_Prepaid_Liability 250,000</code> /{' '}
                    <code>CREDIT Platform_Recognized_Revenue 250,000</code>.
                  </li>
                  <li>
                    <strong>Call 2 (key = req_102, cost = 2,000,000 micros / $2.00):</strong> Drains the remaining{' '}
                    <code>1,750,000</code> from <code>G1</code> (<code>rem(G1) = 0</code>) plus <code>250,000</code>{' '}
                    from <code>G2</code> (<code>rem(G2) = 7,750,000</code>). New balance = <strong>$7.75</strong>.
                  </li>
                  <li>
                    <strong>Retry of req_102:</strong> Hits <code>UNIQUE(tenant_id, idempotency_key)</code> &rarr;{' '}
                    <MathFormula tex="f(f(x)) = f(x)" /> returns the already-committed ledger transaction with{' '}
                    <strong>zero duplicate charge</strong>.
                  </li>
                </ul>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Ledger Symbols (Used on Next Slide)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <MathFormula tex="\mathcal{L}" />: Append-only double-entry ledger of immutable financial postings.
                    </li>
                    <li>
                      <code>amount_micros</code> <MathFormula tex="\in \mathbb{Z}_{>0}" />: Strictly positive integer
                      micro-dollars (<MathFormula tex="\$1 = 10^6" /> micros) so floating-point rounding never occurs.
                    </li>
                    <li>
                      <MathFormula tex="B_{\text{avail}}(t)" />: Spendable prepaid credit balance at timestamp{' '}
                      <MathFormula tex="t" />.
                    </li>
                    <li>
                      <MathFormula tex="\text{eff},\; \text{exp}_g,\; \text{rem}(g)" />: Grant <MathFormula tex="g" />{' '}
                      effective start time, expiration timestamp, and remaining unused balance.
                    </li>
                    <li>
                      <MathFormula tex="f(f(x)) = f(x)" />: Idempotency law—applying the same keyed usage event twice
                      produces the exact same ledger state as applying it once.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Streaming Rollup Terms (Slide 3)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Kafka:</strong> Durable, partitioned commit log decoupling high-RPS API gateways from SQL
                      billing databases.
                    </li>
                    <li>
                      <strong>ReplacingMergeTree:</strong> ClickHouse table engine that deduplicates rows sharing the
                      same sort key during background merges.
                    </li>
                    <li>
                      <strong>Flink:</strong> Stateful distributed stream processor computing sliding/tumbling 1-minute
                      and 1-hour usage windows.
                    </li>
                    <li>
                      <strong>HyperLogLog:</strong> Compact probabilistic sketch estimating unique active users/seats in
                      constant memory.
                    </li>
                    <li>
                      <strong>Iceberg:</strong> Open table format over S3/Parquet storing raw immutable events for
                      replay and invoice re-rating.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through why a naive mutable <code>balance -= cost</code> column fails in real SaaS billing: it
                cannot explain why $42 vanished, cannot enforce different expiration dates across promotional vs. paid
                grants, and silently double-charges whenever a gateway or Kafka worker retries after a timeout. Storing
                every dollar in strictly positive integer <strong>micro-dollars</strong> (<code>$1 = 1,000,000 micros</code>,
                or nano-dollars <code>10^-9</code> for tiny sub-cent LLM calls) avoids IEEE-754 floating-point drift.
              </p>
              <p>
                In the $10.00 trace, Grant <code>G1</code> ($2.00 expiring Day 7) burns before Grant <code>G2</code>{' '}
                ($8.00 expiring Day 365). After Call 1 (250,000 micros) and Call 2 (2,000,000 micros), <code>G1</code>{' '}
                hits zero and <code>G2</code> drops to 7,750,000 micros—while every movement is recorded as a balanced
                DEBIT/CREDIT pair inside <MathFormula tex="\mathcal{L}" />. If <code>req_102</code> replays, the unique
                idempotency constraint enforces <MathFormula tex="f(f(x)) = f(x)" /> with zero extra deduction.
              </p>
            </>
          ),
        },
        {
          id: 'double-entry-prepaid-credit-ledger',
          title: 'Prepaid Credit Ledger Invariants vs. Mutable Balance Columns',
          subtitle:
            'Enforcing ΣDebits = ΣCredits, grant expiration ordering, and non-negative balance invariants without losing auditability',
          tag: 'Basics & Ledger Theory',
          fragments: 1,
          takeaway:
            'Never mutate a single account.credits column in place; model prepaid credits as ordered, expiring Grants consumed by immutable Double-Entry Ledger Postings keyed by idempotency_key.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Prepaid Credit Grant & Double-Entry Ledger Invariants"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Immutable Double-Entry Conservation Law',
                    tex: String.raw`\sum_{e \in \mathcal{L}} \text{Debit}(e) \;=\; \sum_{e \in \mathcal{L}} \text{Credit}(e), \qquad \text{amount\_micros} \in \mathbb{Z}_{>0}`,
                    note: 'Every credit top-up or usage burn emits balanced postings (e.g., Debit Tenant_Prepaid_Liability, Credit Platform_Recognized_Revenue) in integer micro-dollars ($1 = 10^6 micros).',
                  },
                  {
                    label: '2. Ordered Grant Burn & Expiration Bound',
                    tex: String.raw`B_{\text{avail}}(t) = \sum_{g:\, \text{eff} \le t < \text{exp}_g} \text{rem}(g) \;\ge\; 0`,
                    note: 'Customers often hold promotional grants ($50 expiring in 30d) + paid grants ($500 expiring in 1y). Burn earliest-expiring / promo grants first in deterministic priority order.',
                  },
                  {
                    label: '3. Idempotent Consumption Key',
                    tex: String.raw`\text{UNIQUE}(\text{tenant\_id},\, \text{idempotency\_key}) \implies f(f(x)) = f(x)`,
                    note: 'Retries from L7 Gateways, Kafka consumers, or webhook replay hit the unique constraint and return the already-committed ledger transaction instead of double-charging.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Why UPDATE accounts SET balance = balance - 5 Breaks">
                  A naive <code>UPDATE</code> column cannot tell a customer <em>why</em> $42 disappeared on Tuesday,
                  cannot handle expiring promo grants cleanly, corrupts totals on partial retries, and forces single-row
                  locks on every billable API call!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk all three <code>Derivation</code> invariants from top to bottom.{' '}
                <strong>Invariant 1 (Double-Entry Conservation):</strong> Across the entire ledger{' '}
                <code>L</code>, total debits always equal total credits, and every line stores a strictly positive
                integer <code>amount_micros</code>. That precision matters in AI/SaaS metering: a 150-token LLM call at
                $0.15 per 1M tokens costs <code>$0.0000225 = 22.5 micros</code> (using nano-dollars <code>10^-9</code>{' '}
                or micro-dollar batches avoids IEEE-754 float rounding forever).{' '}
                <strong>Invariant 2 (Ordered Grant Burn):</strong> Spendable balance <code>B_avail(t)</code> sums{' '}
                <code>rem(g)</code> strictly over grants active at time <code>t</code> (<code>eff &lt;= t &lt; exp_g</code>),
                burning promotional or earliest-expiring grants first and never dropping below zero.
              </p>
              <p>
                <strong>Invariant 3 (Idempotent Consumption Key):</strong> Enforcing{' '}
                <code>UNIQUE(tenant_id, idempotency_key)</code> guarantees <code>f(f(x)) = f(x)</code>—so retries from
                L7 Gateways, Kafka consumers, or webhook replays return the committed transaction instead of charging twice.
                As the pitfall callout underscores, a single mutable <code>UPDATE accounts SET balance = balance - 5</code>{' '}
                loses audit history, breaks expiring promos, corrupts balances on retries, and creates hot-row lock
                contention on every API request.
              </p>
            </>
          ),
        },
        {
          id: 'streaming-metering-pipeline-lago-orb',
          title: 'End-to-End Streaming Metering Pipeline (Lago / Orb Pattern)',
          subtitle:
            'Idempotent event ingestion -> Kafka partitioned log -> ClickHouse / Flink windowed rollup -> real-time entitlement cache & Stripe invoice sync',
          tag: 'Mechanisms · Lago / Orb Pattern',
          fragments: 1,
          takeaway:
            'Decouple the low-latency data plane from billing SQL by streaming idempotent usage events through Kafka into an analytical rollup store (ClickHouse/Flink) that pushes updated entitlements back to the L7 Gateway.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Real-Time Usage Metering, Rollup & Entitlement Loop"
                actors={[
                  { id: 'gw', label: 'L7 Gateway / Worker', sublabel: 'Emits Usage' },
                  { id: 'ingest', label: 'Ingest + Kafka', sublabel: 'Partition: tenant_id' },
                  { id: 'olap', label: 'Rollup Engine', sublabel: 'ClickHouse / Flink' },
                  { id: 'ent', label: 'Entitlement Redis', sublabel: 'Gateway Sync' },
                  { id: 'bill', label: 'Ledger & Invoice', sublabel: 'Postgres / Stripe' },
                ]}
                steps={[
                  {
                    from: 'gw',
                    to: 'ingest',
                    label: '1. Async Emit (event_id, tenant_id, metric, qty)',
                    detail: 'Non-blocking local ring buffer flushes compressed JSON/Protobuf batches keyed by deterministic idempotency_key.',
                    cost: '0 ms on req path',
                  },
                  {
                    from: 'ingest',
                    to: 'olap',
                    label: '2. Deduplicate & Windowed Rollup (1m / 1h)',
                    detail: 'ReplacingMergeTree / Flink deduplicates replays and computes SUM, MAX, or HyperLogLog UNIQUE_COUNT over billing windows.',
                    cost: '1–3 s freshness',
                  },
                  {
                    from: 'olap',
                    to: 'ent',
                    label: '3. Update Remaining Quota & Soft/Hard Thresholds',
                    detail: 'Emits threshold events (80% warning webhook, 100% hard block or overage switch) to Edge Entitlement Redis.',
                    cost: '< 5 s propagation',
                  },
                  {
                    from: 'olap',
                    to: 'bill',
                    label: '4. Periodic Grant Burn & Invoice Line Items',
                    detail: 'Applies tiered/graduated pricing matrix to produce double-entry ledger postings and finalize end-of-cycle invoices.',
                    cost: 'Hourly / Monthly',
                    kind: 'return',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 SOTA: Raw Event Replayability (Orb / Lago Pattern)">
                  Modern open-source &amp; cloud metering engines (<strong>Lago</strong>, <strong>Orb</strong>,{' '}
                  <strong>Stripe Billing Meters</strong>) treat the <strong>immutable raw event log</strong> in object
                  storage (S3/Iceberg) as the source of truth—separating <em>raw usage capture</em> from{' '}
                  <em>pricing plans</em>. If a customer upgrades mid-month or you fix a metric bug, you can deterministically{' '}
                  <strong>re-rate</strong> the exact historical events without losing data.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all 4 steps of the streaming loop. <strong>Step 1 (Async Emit):</strong> The L7 Gateway
                buffers compressed JSON/Protobuf usage batches keyed by deterministic <code>idempotency_key</code> in a
                non-blocking ring buffer, adding 0 ms to the API request path. Partitioning Kafka by{' '}
                <code>tenant_id</code> preserves per-tenant order—unless a whale generates 50% of all events, in which
                case salt the key as <code>(tenant_id, hash(event_id) % 16)</code> because commutative <code>SUM</code>{' '}
                rollups merge cleanly across shards. <strong>Step 2 (Deduplicate &amp; Rollup):</strong> ClickHouse{' '}
                <code>ReplacingMergeTree</code> or Flink deduplicates replays and computes <code>SUM</code>,{' '}
                <code>MAX</code>, or <code>HyperLogLog UNIQUE_COUNT</code> across 1-minute and 1-hour windows (1–3 s
                freshness).
              </p>
              <p>
                <strong>Step 3 (Entitlement Sync):</strong> The rollup engine pushes updated remaining quotas and
                threshold triggers (80% warning webhook, 100% hard block) into Edge Entitlement Redis (&lt; 5 s propagation).{' '}
                <strong>Step 4 (Grant Burn &amp; Invoice):</strong> Hourly or monthly, pricing matrices convert rolled-up
                usage into double-entry ledger postings and Stripe invoice lines. Crucially, per the Orb/Lago callout,
                keeping immutable raw events in S3/Iceberg decouples raw capture from pricing plans so mid-month upgrades
                or metric bug fixes can deterministically re-rate history.
              </p>
            </>
          ),
        },
        {
          id: 'metering-dedup-sql-walkthrough',
          title: 'Internals: Idempotent Rollup & Atomic Credit Grant Burn (SQL)',
          subtitle:
            'Schema and transactional SQL for duplicate-proof usage ingestion and earliest-expiry FEFO grant consumption',
          tag: 'Internals · SQL & Schema',
          fragments: 0,
          takeaway:
            'Enforce uniqueness on (tenant_id, idempotency_key) in the event ledger and consume prepaid grants inside a short serialized transaction ordered by priority and expires_at (FEFO).',
          visual: (
            <CodeWalkthrough
              title="Idempotent Usage Ingestion & FEFO Grant Burn"
              filename="metering_ledger.sql"
              language="sql"
              code={`-- 1. Idempotent event sink (dedup at write)
INSERT INTO usage_events (tenant_id, idempotency_key, metric, qty, occurred_at)
VALUES ($1, $2, $3, $4, $5)
ON CONFLICT (tenant_id, idempotency_key) DO NOTHING
RETURNING event_id;

-- 2. Select active prepaid grants (promo first, earliest expiry = FEFO)
SELECT grant_id, remaining_micros
FROM credit_grants
WHERE tenant_id = $1 AND remaining_micros > 0
  AND effective_at <= now() AND expires_at > now()
ORDER BY priority ASC, expires_at ASC
FOR UPDATE;

-- 3. Emit balanced double-entry postings (Debit Liability, Credit Revenue)
INSERT INTO ledger_entries (tx_id, account_id, direction, amount_micros)
VALUES ($tx, $tenant_liability_acct, 'DEBIT',  $cost),
       ($tx, $platform_revenue_acct, 'CREDIT', $cost);`}
              steps={[
                {
                  title: '1. Write-Time Idempotency Guard',
                  lines: [2, 3, 4, 5],
                  tag: 'DEDUP',
                  explanation:
                    'ON CONFLICT DO NOTHING with RETURNING event_id tells the worker atomically whether this event is brand new or a Kafka replay—skipping downstream billing on duplicates.',
                },
                {
                  title: '2. Deterministic FEFO Grant Burn Order',
                  lines: [8, 9, 10, 11, 12, 13],
                  tag: 'FEFO',
                  explanation:
                    'ORDER BY priority ASC, expires_at ASC implements Earliest-Expiry-First-Out (FEFO—not creation-time FIFO), locking only the tenant’s active grants so expiring promos burn before paid top-ups without deadlocks.',
                },
                {
                  title: '3. Balanced Double-Entry Postings',
                  lines: [16, 17, 18],
                  tag: 'LEDGER',
                  explanation:
                    'Records equal DEBIT and CREDIT postings in integer micro-dollars; the sum across every transaction tx_id is provably zero.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk all three SQL statements line by line. <strong>Query 1 (Lines 2–5):</strong>{' '}
                <code>INSERT INTO usage_events ... ON CONFLICT (tenant_id, idempotency_key) DO NOTHING RETURNING event_id</code>{' '}
                performs write-time deduplication atomically—if <code>event_id</code> returns <code>NULL</code>, the
                worker knows it hit a Kafka replay and exits immediately without charging twice.{' '}
                <strong>Query 2 (Lines 8–13):</strong> <code>SELECT ... ORDER BY priority ASC, expires_at ASC FOR UPDATE</code>{' '}
                uses <strong>FEFO (First-Expired, First-Out / Earliest-Expiry-First-Out)</strong> rather than naive
                creation-time FIFO, ensuring a short-lived promotional grant burns before a 1-year paid grant while row
                locks acquire in deterministic order to avoid deadlocks.
              </p>
              <p>
                <strong>Query 3 (Lines 16–18):</strong> <code>INSERT INTO ledger_entries</code> writes balanced{' '}
                <code>DEBIT</code> (Tenant Prepaid Liability) and <code>CREDIT</code> (Platform Recognized Revenue) rows
                in integer <code>amount_micros</code> for the same <code>tx_id</code>. In high-throughput systems (50,000+
                calls/sec), you do <strong>not</strong> run this SQL transaction per HTTP request—the streaming rollup
                aggregates usage into 1-minute or 5-minute micro-batches (or settles Redis holds), turning 50,000/s calls
                into 1–20 ledger commits/sec.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'stale-quota-races-and-late-events',
      number: '7.2.2',
      title: 'Stale-Quota Race Windows, Bounded Leases & Late-Event Reconciliation',
      depth: 'internals',
      prerequisites: [
        'Section 7.2.1 (Idempotent Metering & Credit Ledgers)',
        'Section 4.1.2 (Local Caching vs. Central Consistency)',
      ],
      summary:
        'Solving the stale-quota race window ("wallet drain") under edge/offline caching using Bounded Micro-Leases, plus late-arriving event watermarks and tiered rating edge cases.',
      terms: [
        'Stale-Quota Race Window',
        'Bounded Micro-Lease',
        'Watermark & Late Arrivals',
        'Overage Drift',
      ],
      slides: [
        {
          id: 'stale-quota-motivating-primer',
          title: 'Why Local Quota Caches Overspend: 3-Pod Lease Trace & Vocabulary',
          subtitle:
            'Comparing uncoordinated TTL caches against Bounded Micro-Leases on a 3-pod, 1,000-token race plus quota and watermark definitions',
          tag: 'Primer · Motivating Problem & Vocabulary',
          fragments: 0,
          takeaway:
            'Passive TTL balance caches let N pods each spend the entire remaining quota concurrently; Bounded Micro-Leases cap max overspend to active leased authority while keeping gateway checks sub-millisecond.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)', padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Small-Number Race Trace: 3 API Gateway Pods vs. 1,000 Tokens Left
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <li>
                    <strong>Passive 5 s TTL Cache (Unbounded Drift):</strong> All 3 pods read{' '}
                    <MathFormula tex="B_{\text{rem}} = 1{,}000" /> tokens and cache it locally. During a sudden burst, each
                    pod approves 1,000 tokens before async sync runs &rarr; <strong>3,000 tokens spent</strong>{' '}
                    (<strong>2,000-token overspend</strong>!).
                  </li>
                  <li>
                    <strong>Bounded Micro-Lease (<MathFormula tex="L_{\text{unit}} = 500" /> tokens/pod):</strong> The 3
                    API gateway pods each hold a 500-token local lease when only 1,000 tokens remain centrally (total
                    in-flight authority = <MathFormula tex="3 \times 500 = 1{,}500" />) &rarr; worst-case{' '}
                    <strong>max overspend = 500 tokens</strong>, and once central Redis hits 0, no new leases issue!
                  </li>
                </ul>
              </div>

              <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
                  Plain-English Quota, Redis &amp; Watermark Vocabulary
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.45rem 0.9rem',
                    fontSize: '0.77rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>Lease:</strong> A small, time-bounded quota slice (e.g., 500 tokens or $0.50) checked out by
                    one gateway pod for fast local admission. <strong>TTL:</strong> Time-To-Live—how long a cached value
                    or lease stays valid before expiring. <strong>DECRBY:</strong> Atomic Redis command subtracting an
                    integer in one indivisible step. <strong>Lua:</strong> Embedded Redis scripting language running
                    multi-step check-and-debit logic atomically.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Watermark:</strong> Event-time progress marker asserting no older events are expected before
                    closing a billing window. <strong>UTC:</strong> Coordinated Universal Time—canonical timezone for
                    all billing timestamps and cutoffs. <strong>Rerating:</strong> Replaying immutable raw usage events
                    against updated plans or fixed metrics to recompute accurate totals.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3-pod, 1,000-token race to build intuition for Slide 2’s equations. Under a naive
                passive cache with a 5-second TTL, every gateway pod thinks the full <code>B_rem = 1,000</code> balance is
                still available—so 3 pods can burn 3,000 tokens (2,000 overspend), and 50 pods can burn 50,000!
              </p>
              <p>
                With <strong>Bounded Micro-Leases</strong>, each pod checks out a small local slice{' '}
                <code>L_unit = 500</code> via an atomic Redis <code>DECRBY</code> / <code>Lua</code> script. Even if 3
                pods each hold an active 500-token lease when 1,000 tokens remain, total concurrent authority across the
                entire fleet is <code>3 &times; 500 = 1,500</code>, capping worst-case overspend at{' '}
                <strong>500 tokens</strong>—and any request larger than <code>L_unit</code> falls back to a synchronous
                central Redis hold. Next slide formalizes these exact bounds in <code>N_pods</code>, <code>r_max</code>,
                and <code>L_unit</code>.
              </p>
            </>
          ),
        },
        {
          id: 'stale-quota-race-and-bounded-leases',
          title: 'Stale-Quota Race Windows & Bounded Micro-Lease Allocation',
          subtitle:
            'Why passive 5-second TTL balance caches leak thousands of dollars during bursts—and how Bounded Micro-Leases cap worst-case overshoot',
          tag: 'Deep Trade-Offs · Concurrency',
          fragments: 1,
          takeaway:
            'Passive TTL caches let N gateway pods each spend the entire remaining balance concurrently; Bounded Micro-Leases split central credits into small local leases so overshoot never exceeds N × lease_size.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Quota Overshoot Bounds: Passive Cache vs. Bounded Micro-Lease"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Passive TTL Cache Worst-Case Overshoot',
                    tex: String.raw`\text{Overshoot}_{\text{TTL}} \le (N_{\text{pods}} - 1) \cdot B_{\text{rem}} \;\cup\; N_{\text{pods}} \cdot r_{\text{max}} \cdot \Delta t_{\text{TTL}}`,
                    note: 'If 50 edge pods cache B_rem = $100 for Δt = 5 s, every pod independently passes checks until async sync completes—losing $3,900+ on a single burst.',
                  },
                  {
                    label: '2. Bounded Micro-Lease Allocation',
                    tex: String.raw`\text{Lease}_k = \min\!\big(L_{\text{unit}},\, B_{\text{central}}\big), \qquad \text{Overshoot}_{\text{lease}} \le N_{\text{active}} \cdot L_{\text{unit}}`,
                    note: 'Each pod requests a small local lease (e.g., L_unit = $0.50 or 5,000 tokens) via atomic Redis DECRBY, serves locally at 0 ms, and renews asynchronously at 80% exhaustion.',
                  },
                  {
                    label: '3. High-Cost / Zero-Drift Fallback',
                    tex: String.raw`\text{cost}(req) > L_{\text{unit}} \implies \text{Sync Redis Lua Hold + Settlement}`,
                    note: 'Expensive operations (e.g., $20 GPU video render or $50 bulk SMS send) bypass local leases and acquire an exact central reservation hold.',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--border)' }}>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Symbol Key:</strong> <MathFormula tex="N_{\text{pods}}" /> = total gateway pods (
                  <MathFormula tex="N_{\text{active}}" /> currently holding leases);{' '}
                  <MathFormula tex="B_{\text{rem}},\; B_{\text{central}}" /> = cached vs. authoritative central balance;{' '}
                  <MathFormula tex="r_{\text{max}}" /> = max per-pod burn rate;{' '}
                  <MathFormula tex="\Delta t_{\text{TTL}}" /> = cache TTL window; <MathFormula tex="L_{\text{unit}}" />{' '}
                  = per-pod micro-lease size.
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Offline / Edge Reconnect Reconciliation">
                  If a gateway pod crashes mid-lease or loses connectivity while holding an unused micro-lease, expire
                  leases automatically after <code>lease_ttl</code> (e.g., 15 s) and settle{' '}
                  <strong>actual consumed events</strong> from the durable Kafka usage log—never from unreturned lease
                  counters!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk all three <code>Derivation</code> bounds step-by-step. <strong>Bound 1 (Passive TTL Cache):</strong>{' '}
                If <code>N_pods</code> cache <code>B_rem</code> for <code>Δt_TTL</code>, every pod can simultaneously
                spend up to <code>B_rem</code> (or <code>r_max · Δt_TTL</code>), yielding up to{' '}
                <code>(N_pods - 1) · B_rem</code> unbacked overshoot ($3,900+ on 50 pods caching $100).{' '}
                <strong>Bound 2 (Bounded Micro-Lease):</strong> Each pod checks out{' '}
                <code>Lease_k = min(L_unit, B_central)</code> via atomic Redis <code>DECRBY</code>, admits locally at
                0 ms, and renews asynchronously at 80% exhaustion—capping total fleet overshoot at{' '}
                <code>N_active · L_unit</code>.
              </p>
              <p>
                <strong>Bound 3 (High-Cost Fallback):</strong> Whenever a single request costs more than{' '}
                <code>L_unit</code> (e.g., a $20 GPU video render or $50 bulk SMS send), skip local leases and acquire a
                synchronous Redis Lua reservation hold. Keep the clean separation highlighted by the reconnect callout:{' '}
                <strong>enforcement</strong> tolerates tiny bounded slack ($0.50/pod) in exchange for sub-millisecond
                local checks, whereas <strong>accounting</strong> always settles exact deduplicated events from the
                durable Kafka log (never unreturned expired leases).
              </p>
            </>
          ),
        },
        {
          id: 'late-events-watermarks-and-rerating',
          title: 'Late-Arriving Events, Watermarks & Invoice Re-Rating',
          subtitle:
            'Handling mobile/edge telemetry arriving after billing window close without corrupting already-finalized Stripe invoices',
          tag: 'Internals · Stream Semantics',
          fragments: 0,
          takeaway:
            'Close monthly billing cycles with an explicit watermark grace period (e.g., 1–4 hours) and book late straggler events into the next period’s adjustment ledger rather than mutating finalized invoices.',
          visual: (
            <StateTrace
              title="Billing Window Close: Event-Time Watermarks vs. Late Stragglers"
              columns={['Pipeline Stage', 'Window / Ledger State', 'Action Taken']}
              steps={[
                {
                  label: '1. Event-Time Window',
                  status: 'normal',
                  summary: 'Events stamped occurred_at = 23:58 UTC on Jan 31 stream into the Jan billing partition.',
                  state: {
                    'Current Watermark': 'Jan 31 23:59:00 UTC',
                    'Jan Invoice Status': 'OPEN (accruing)',
                    'Late Grace Buffer': 'Active until Feb 01 02:00 UTC',
                    'Ledger Adjustment': '$0.00',
                  },
                },
                {
                  label: '2. Grace Period Drain',
                  status: 'normal',
                  summary: 'Edge buffer flushes offline mobile usage from Jan 31 at Feb 01 00:45 UTC (inside 2 h grace window).',
                  state: {
                    'Current Watermark': 'Feb 01 01:59:59 UTC',
                    'Jan Invoice Status': 'OPEN (includes flushed events)',
                    'Late Grace Buffer': 'Draining remaining lag',
                    'Ledger Adjustment': '$0.00',
                  },
                },
                {
                  label: '3. Invoice Sealed',
                  status: 'ok',
                  summary: 'At Feb 01 02:00 UTC, watermark closes Jan invoice; immutable PDF + payment intent issued.',
                  state: {
                    'Current Watermark': 'Feb 01 02:00:00 UTC (CLOSED)',
                    'Jan Invoice Status': 'FINALIZED (Immutable $1,420.00)',
                    'Late Grace Buffer': 'Closed for Jan',
                    'Ledger Adjustment': 'Locked',
                  },
                },
                {
                  label: '4. 6-Hour Late Straggler',
                  status: 'fault',
                  summary: 'An offline edge node reconnects at 08:00 UTC with $3.20 of Jan 31 usage. Never mutate finalized Jan PDF!',
                  state: {
                    'Current Watermark': 'Feb 01 08:00:00 UTC',
                    'Jan Invoice Status': 'FINALIZED (Untouched)',
                    'Late Grace Buffer': 'Expired -> Route to Feb Adjustment',
                    'Ledger Adjustment': '+$3.20 Prior-Period Line on Feb',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk all four stages of the billing window close. <strong>Stage 1 (Event-Time Window):</strong> Events
                stamped <code>occurred_at = Jan 31 23:58 UTC</code> stream into January’s open partition while the 2-hour
                grace buffer remains active until <code>Feb 01 02:00 UTC</code>. <strong>Stage 2 (Grace Period Drain):</strong>{' '}
                Offline mobile clients flush delayed Jan 31 telemetry at <code>00:45 UTC</code>; because this sits inside
                the grace window before watermark cutoff, those events fold cleanly into the open January invoice with
                $0.00 adjustment needed.
              </p>
              <p>
                <strong>Stage 3 (Invoice Sealed):</strong> At <code>Feb 01 02:00 UTC</code>, the closing watermark seals
                January’s invoice as an immutable $1,420.00 PDF and triggers payment capture.{' '}
                <strong>Stage 4 (6-Hour Late Straggler):</strong> When an edge node reconnects at{' '}
                <code>08:00 UTC</code> carrying $3.20 of Jan 31 events, under financial compliance (SOC 2 / ASC 606) you{' '}
                <strong>never</strong> mutate the finalized January invoice—instead, route those events into February as
                an explicit <code>+$3.20 Prior-Period Usage Adjustment</code> line item (or issue a credit memo if an
                earlier estimate overbilled).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'postmortems-gateway-lab-and-synthesis',
      number: '7.2.3',
      title: 'Production Postmortems, Interactive Lab & Chapter 7 Synthesis',
      depth: 'sota',
      prerequisites: [
        'Section 7.1.2 (DRR & Shard Splitting)',
        'Section 7.1.3 (AI TPM Quotas)',
        'Section 7.2.2 (Bounded Leases & Watermarks)',
      ],
      summary:
        'Real-world multi-tenant gateway overload & billing double-charge postmortem forensics, OpenTelemetry/Prometheus SLO alerts, the interactive MultiTenantGatewayMeteringLab, and Chapter 7 synthesis check.',
      terms: [
        'Postmortem Forensics',
        'Noisy Neighbor Alerting',
        'Billing Double-Charge',
        'Observability',
      ],
      slides: [
        {
          id: 'postmortem-gateway-and-billing-double-charge',
          title: 'Incident Forensics: Gateway Overload & Billing Double-Charge',
          subtitle:
            'Reconstructing a compound production incident where a whale tenant retry storm triggered both a multi-tenant brownout and 2× metering double-charges',
          tag: 'Production Forensics',
          fragments: 1,
          takeaway:
            'Separate per-tenant SLO metrics (tenant_tier latency + 429 rate) from global averages, and couple gateway retry budgets with idempotent metering keys so overload never turns into billing corruption.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Compound Incident Forensics: Whale Overload + Metering Replay"
                columns={['Timeline / Signal', 'Observed Telemetry', 'Root Cause & Fix']}
                steps={[
                  {
                    label: 'T+00 min: Whale Spike',
                    status: 'fault',
                    summary: 'Whale Tenant X launches an unthrottled backfill at 40× quota; global average P99 looks fine at first because SMB volume dominates averages.',
                    state: {
                      'Global P99': '48 ms (Masks problem!)',
                      'Shard 07 CPU': '99% (Whale X lands here)',
                      'Gateway Retries': '3× on 504 timeout',
                      'Metering Queue': 'Lag +180k events',
                    },
                  },
                  {
                    label: 'T+06 min: Pool Collapse',
                    status: 'fault',
                    summary: 'Shard 07 fails health checks; gateway retries pile up across shared worker threads and metering consumer hits max.poll.interval.ms rebalance!',
                    state: {
                      'Global P99': '3,400 ms (All tenants hurt)',
                      'Shard 07 CPU': 'OOM CrashLoop',
                      'Gateway Retries': '9× retry storm',
                      'Metering Queue': 'Consumer rebalance (no idemp_key -> 2× bill!)',
                    },
                  },
                  {
                    label: 'T+18 min: Emergency Shed',
                    status: 'normal',
                    summary: 'On-call identifies top-K tenant_id via Prometheus topk(5, sum by (tenant_id)), enables L7 per-tenant cap + stops retries.',
                    state: {
                      'Global P99': '19 ms (SMB recovers)',
                      'Shard 07 CPU': '35% healthy',
                      'Gateway Retries': 'Capped at 10% budget',
                      'Metering Queue': 'Draining; billing paused for audit',
                    },
                  },
                  {
                    label: 'Post-Incident Hardening',
                    status: 'ok',
                    summary: 'Roll out DRR + sub-sharded whale escape hatch, deterministic idempotency_key dedup, and re-rate exact S3 raw event log.',
                    state: {
                      'Global P99': '14 ms (Per-tier SLOs)',
                      'Whale X Route': 'Sub-sharded K=8 escape hatch',
                      'Metering Dedup': 'UNIQUE(tenant_id, idempotency_key)',
                      'Customer Trust': 'Auto-refunded via S3 re-rating',
                    },
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
                  Plain-English Incident &amp; Observability Glossary
                </div>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>P99:</strong> 99th-percentile latency across requests. <strong>SMB:</strong> Small and Medium
                  Business tenants whose high aggregate request count can mask a single hot shard in global averages.{' '}
                  <strong>max.poll.interval.ms:</strong> Kafka consumer timeout; exceeding it triggers a group rebalance
                  and replays uncommitted offsets. <strong>OOM CrashLoop:</strong> Pod killed for Out-Of-Memory and
                  restarted continuously by Kubernetes. <strong>topk(5, sum by (tenant_id)):</strong> PromQL query
                  surfacing the top 5 heaviest tenants. <strong>SLO:</strong> Service Level Objective (e.g., per-tier
                  latency target). <strong>Canary:</strong> Continuous automated check comparing raw events against
                  billed ledger sums.
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Essential Gateway & Metering Observability Signals">
                  Never rely on fleet-wide average latency—one hot shard hides inside a 99% healthy average. Alert on{' '}
                  <strong>per-shard saturation</strong>, <strong>top-K tenant RPS / token share</strong>,{' '}
                  <strong>Kafka consumer lag</strong>, and a continuous <strong>billing reconciliation canary</strong>{' '}
                  asserting <code>|sum(raw_events) - sum(billed_ledger)| == 0</code> every 5 minutes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk all four timeline stages of the compound outage. <strong>T+00 min (Whale Spike):</strong> Whale
                Tenant X launches an unthrottled backfill at 40&times; quota, driving Shard 07 CPU to 99%, yet global
                average P99 stays at 48 ms because high-volume SMB traffic masks the single saturated shard.{' '}
                <strong>T+06 min (Pool Collapse):</strong> Shard 07 OOM CrashLoops; 3&times; gateway retries escalate
                into a 9&times; storm (3,400 ms global P99), while the slowed metering consumer exceeds{' '}
                <code>max.poll.interval.ms</code>, triggering a Kafka rebalance that replays uncommitted events and
                double-bills customers lacking <code>idempotency_key</code>.
              </p>
              <p>
                <strong>T+18 min (Emergency Shed):</strong> On-call runs <code>topk(5, sum by (tenant_id))</code>,
                throttles Whale X at L7, caps retries at 10%, and pauses billing for audit.{' '}
                <strong>Post-Incident Hardening:</strong> Roll out DRR + K=8 sub-sharding,{' '}
                <code>UNIQUE(tenant_id, idempotency_key)</code>, and re-rate exact S3 raw logs to auto-refund customers.
                Telemetry warning: never attach raw <code>tenant_id</code> directly to high-cardinality Prometheus
                histograms across 100k tenants (it OOMs Prometheus); emit <code>plan_tier</code> + <code>shard_id</code>{' '}
                to Prometheus, and send full <code>tenant_id</code> attribution to structured logs, ClickHouse, or
                OpenTelemetry sampled spans!
              </p>
            </>
          ),
        },
        {
          id: 'lab-multitenant-gateway-metering',
          title: 'Interactive Lab: Multi-Tenant Gateway Fairness, AI TPM & Metering',
          subtitle:
            'Run Predict -> Observe -> Explain (POE) across Noisy-Neighbor DRR, Stale-Quota Wallet Drain, AI API Two-Phase TPM, and Kafka Rebalance Double-Charge',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'DRR + concurrency caps isolate noisy neighbors, Bounded Micro-Leases cap credit overshoot, Two-Phase TPM protects GPU KV-cache, and idempotent double-entry ledgers eliminate double-billing.',
          visual: <MultiTenantGatewayMeteringLab />,
          notes: (
            <>
              <p>
                Walk through all four interactive presets using the 4-step Predict &rarr; Observe &rarr; Explain (POE)
                loop (Step 0 Predict, Step 1 System Topology, Step 2 Observe Simulation, Step 3 Explain &amp; Guardrail):{' '}
                <strong>1. Noisy Neighbor &amp; DRR</strong> contrasts a shared FIFO queue (where Whale Tenant A buries
                Tenant B at 1,850 ms P99) against Deficit Round Robin + per-tenant concurrency caps (18 ms P99).{' '}
                <strong>2. Stale-Quota Wallet Drain</strong> contrasts a 5 s local balance cache ($3,900 overshoot across
                50 pods) against Bounded Micro-Leases (&le; $25 cap).
              </p>
              <p>
                <strong>3. AI API RPM vs. TPM</strong> shows how 20 RPM &times; 104k-token prompts slip past a 60 RPM
                limiter to exhaust GPU KV-cache (9,400 ms TTFT), and how Two-Phase TPM + Context Guard restores 350 ms
                TTFT. <strong>4. Metering Double-Charge</strong> replays 10,000 uncommitted Kafka events to double-bill
                $1,000 unless <code>UNIQUE(tenant_id, idempotency_key)</code> + double-entry ledger postings keep the
                invoice exact at $500.00.
              </p>
            </>
          ),
        },
        {
          id: 'chapter-07-synthesis-check',
          title: 'Retrieval Check: Multi-Tenant Gateways & Metering Synthesis',
          subtitle: 'Synthesize tenancy isolation, DRR fairness, AI TPM accounting, and double-entry billing',
          tag: 'Check · Chapter 7 Synthesis',
          fragments: 0,
          takeaway:
            'True multi-tenant resilience combines L7 Gateway verified routing, cost-weighted DRR + concurrency caps, Two-Phase TPM reservations, bounded credit leases, and idempotent double-entry ledgers.',
          visual: (
            <CheckQuestion
              scenario="You are designing an AI SaaS API Gateway and prepaid billing platform serving 20,000 startups in Pool mode plus 50 enterprise tenants. A whale tenant triggers slow DB queries while also firing bursts of 100k-token LLM requests against a $100 prepaid credit balance."
              prompt="Which integrated design prevents noisy-neighbor starvation, GPU KV-cache OOM, prepaid wallet drain, and Kafka replay double-charging?"
              correctId="b"
              options={[
                {
                  id: 'a',
                  label: 'Shared FIFO gateway queue, RPM-only rate limits, 10 s local credit balance cache, and SQL balance -= cost updates',
                  detail: 'Suffers HoL starvation, 17× token overshoot, wallet drain races, and double-billing on retries.',
                },
                {
                  id: 'b',
                  label: 'Cost-weighted DRR + per-tenant concurrency caps, Two-Phase TPM reservation + context guard, Bounded Micro-Leases, and idempotent double-entry ledger postings',
                  detail: 'Isolates compute, bounds KV-cache and prepaid overshoot, and guarantees exact-once financial accounting.',
                },
                {
                  id: 'c',
                  label: 'Trust client-supplied X-Tenant-Id headers and provision 20,050 separate Silo Kubernetes clusters',
                  detail: 'Allows header spoofing and bankrupts unit economics on idle enterprise clusters.',
                },
                {
                  id: 'd',
                  label: 'Store usage events in IEEE-754 floats inside Redis only without a persistent event log or watermarks',
                  detail: 'Introduces rounding drift, data loss on eviction, and breaks invoice re-rating.',
                },
              ]}
              explanation="Cost-weighted DRR + per-tenant concurrency semaphores stop noisy-neighbor HoL starvation; Two-Phase TPM reservation bounds LLM KV-cache load before streaming; Bounded Micro-Leases cap edge credit overshoot; and idempotent double-entry postings from deduplicated usage events guarantee auditable exact-once billing."
            />
          ),
          notes: (
            <>
              <p>
                Review why each option succeeds or fails across all four dimensions of the scenario.{' '}
                <strong>Option A</strong> (shared FIFO, RPM-only limits, 10 s local cache, mutable{' '}
                <code>balance -= cost</code>) breaks on every axis: slow DB queries cause HoL starvation, 100k-token
                prompts bypass RPM to OOM GPU KV-cache, 10 s caches drain the $100 wallet across pods, and retries
                double-bill. <strong>Option C</strong> (trusting client <code>X-Tenant-Id</code> + 20,050 Silo clusters)
                invites header-spoofing attacks and bankrupts Pool startup margins.
              </p>
              <p>
                <strong>Option D</strong> (IEEE-754 floats in ephemeral Redis without a persistent log or watermarks)
                loses events on eviction, drifts from float rounding, and prevents invoice re-rating.{' '}
                <strong>Option B</strong> synthesizes the full Chapter 7 architecture: cost-weighted DRR + per-tenant
                concurrency caps for compute isolation, Two-Phase TPM + context guard for GPU safety, Bounded
                Micro-Leases for sub-millisecond edge enforcement, and idempotent double-entry postings for exact-once
                auditable billing—completing your Chapters 1–7 building-blocks toolkit before Chapters 8–10’s Staff/Principal
                case studies!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
