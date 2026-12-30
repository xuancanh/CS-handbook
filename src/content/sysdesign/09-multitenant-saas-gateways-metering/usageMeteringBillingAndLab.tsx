import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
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
                Notice why integer <strong>micro-dollars</strong> (or 1/1000th of a cent, <code>1 USD = 1,000,000 micros</code>)
                are essential in AI and SaaS metering: a single LLM API call of 150 tokens at $0.15 per 1M tokens costs{' '}
                <code>$0.0000225 = 22.5 micros</code> (or bill in nano-dollars <code>10^-9</code>). Never store
                usage money in IEEE-754 floats!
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
                Notice the partition key choice in Step 1: partitioning Kafka by <code>tenant_id</code> preserves per-tenant
                event order, unless one whale tenant generates 50% of all events—in which case append a sub-shard salt{' '}
                <code>(tenant_id, hash(event_id) % 16)</code> because commutative <code>SUM</code> rollups merge cleanly
                across partitions!
              </p>
            </>
          ),
        },
        {
          id: 'metering-dedup-sql-walkthrough',
          title: 'Internals: Idempotent Rollup & Atomic Credit Grant Burn (SQL)',
          subtitle:
            'Schema and transactional SQL for duplicate-proof usage ingestion and earliest-expiry grant consumption',
          tag: 'Internals · SQL & Schema',
          fragments: 0,
          takeaway:
            'Enforce uniqueness on (tenant_id, idempotency_key) in the event ledger and consume prepaid grants inside a short serialized transaction ordered by priority and expires_at.',
          visual: (
            <CodeWalkthrough
              title="Idempotent Usage Ingestion & FIFO Grant Burn"
              filename="metering_ledger.sql"
              language="sql"
              code={`-- 1. Idempotent event sink (dedup at write)
INSERT INTO usage_events (tenant_id, idempotency_key, metric, qty, occurred_at)
VALUES ($1, $2, $3, $4, $5)
ON CONFLICT (tenant_id, idempotency_key) DO NOTHING
RETURNING event_id;

-- 2. Select active prepaid grants (promo first, earliest expiry)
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
                  title: '2. Deterministic Grant Burn Order',
                  lines: [8, 9, 10, 11, 12, 13],
                  tag: 'FIFO',
                  explanation:
                    'Locks only the tenant’s active grants in deterministic (priority, expires_at) order so promotional credits burn before paid top-ups and concurrent sweepers never deadlock.',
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
                In high-throughput systems (50,000+ API calls/sec), you do <strong>not</strong> run the SQL grant burn per
                individual HTTP request! Instead, the streaming rollup aggregates usage into 1-minute or 5-minute
                micro-batches per tenant (or settles a Redis reservation hold), turning 50,000/s calls into ~1–20 ledger
                settlements/sec.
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
                Notice the clean distinction between <strong>enforcement</strong> (preventing abuse/overspend in real
                time using leases or Redis Lua) and <strong>accounting</strong> (computing the exact customer bill from
                deduplicated usage events). Enforcement tolerates tiny bounded slack ($0.50/pod) in exchange for 0.1 ms
                local checks; accounting must have <strong>zero</strong> double-charges.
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
                In financial compliance (SOC 2 / ASC 606), mutating a finalized historical invoice breaks accounting
                reconciliation. Instead, append a transparent <strong>prior-period usage adjustment</strong> line item
                onto the next open invoice (or emit a credit note if overbilled).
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
                One subtle telemetry trap in multi-tenant gateways: <strong>high-cardinality Prometheus labels</strong>!
                Never attach raw <code>tenant_id</code> directly to high-cardinality Prometheus histograms across
                100,000 tenants (it will OOM Prometheus). Instead, emit <code>plan_tier</code> + <code>shard_id</code>{' '}
                to Prometheus metrics, and send full <code>tenant_id</code> attribution to structured logs / ClickHouse
                / OpenTelemetry sampled spans!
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
                Step through all 4 presets starting at Step 0 (Predict), then toggle the policy switches in Step 2 to
                observe exact latency, overshoot, KV-cache, and billing-integrity deltas.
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
                With Chapter 7 complete, you now have the full building-blocks toolkit (Chapters 1–7) before diving into
                the 11 worked Staff/Principal Flagship Case Studies across Chapters 8–10!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
