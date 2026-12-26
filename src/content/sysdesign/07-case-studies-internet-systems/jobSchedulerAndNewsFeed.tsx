import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { NewsFeedFanoutDesignLab } from './labs/NewsFeedFanoutDesignLab';

function TimingWheelVsPollingSvg() {
  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of sharded database polling versus hierarchical hashed timing wheels and Temporal durable execution"
    >
      <defs>
        <marker id="tw-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tw-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Sharded DB Pollers */}
      <rect x="12" y="12" width="260" height="254" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="12" y="12" width="260" height="32" rx="10" fill="var(--accent-soft)" />
      <text x="142" y="33" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Sharded DB Polling (Simple)
      </text>
      <rect x="26" y="58" width="232" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="142" y="77" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        256 Shards · Poll every 1 s
      </text>
      <text x="142" y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        WHERE shard_id=k AND next_run &lt;= now()
      </text>
      <rect x="26" y="118" width="232" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="142" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        ✓ Strong SQL transactions + easy ops
      </text>
      <text x="142" y="156" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        10M rows / 256 = 39k rows/shard
      </text>
      <text x="142" y="171" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Jitter ±1 s precision; ~50k jobs/s cap
      </text>
      <rect x="26" y="194" width="232" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="142" y="214" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        ! Empty polls waste disk I/O Ops (IOPS)
      </text>
      <text x="142" y="232" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Needs SKIP LOCKED + fencing tokens
      </text>

      {/* Center: Hierarchical Timing Wheel */}
      <rect x="290" y="12" width="260" height="254" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <rect x="290" y="12" width="260" height="32" rx="10" fill="var(--teal-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        2. Hashed Timing Wheel (O(1))
      </text>
      <rect x="304" y="58" width="232" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="77" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        60×1s → 60×1m → 24×1h Buckets
      </text>
      <text x="420" y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        In-RAM wheel + Write-Ahead Log (WAL)
      </text>
      <rect x="304" y="118" width="232" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        ✓ O(1) insert &amp; sub-10 ms timer fire
      </text>
      <text x="420" y="156" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Zero periodic SQL polling scans
      </text>
      <text x="420" y="171" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Scales to 500k+ delayed timers/s
      </text>
      <rect x="304" y="194" width="232" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="214" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Warm-up: Replay near-term window
      </text>
      <text x="420" y="232" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Load next 5 min from DB/WAL on boot
      </text>

      {/* Right: SOTA Durable Execution (Temporal) */}
      <rect x="568" y="12" width="260" height="254" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="568" y="12" width="260" height="32" rx="10" fill="var(--ok-soft)" />
      <text x="698" y="33" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. Durable Execution (2024–2026)
      </text>
      <rect x="582" y="58" width="232" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="698" y="77" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Temporal / Restate Event History
      </text>
      <text x="698" y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Deterministic replay + durable timers
      </text>
      <rect x="582" y="118" width="232" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="698" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        ✓ Multi-step workflows survive crashes
      </text>
      <text x="698" y="156" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Built-in retry backoff, heartbeats,
      </text>
      <text x="698" y="171" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        and shard-pinned task queues
      </text>
      <rect x="582" y="194" width="232" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="698" y="214" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        External calls still need Idempotency!
      </text>
      <text x="698" y="232" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Pass deterministic activity_id key
      </text>
    </svg>
  );
}

function RankedFeedSotaSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="2024 to 2026 SOTA multi-stage ranked news feed pipeline from candidate generation to ML ranking and hydration"
    >
      <defs>
        <marker id="rf-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="rf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Stage 1: Dual Candidate Recall */}
      <rect x="12" y="16" width="212" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="12" y="16" width="212" height="30" rx="10" fill="var(--accent-soft)" />
      <text x="118" y="36" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. Candidate Recall (~1,500)
      </text>
      <rect x="24" y="60" width="188" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="118" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        In-Network (~750 IDs)
      </text>
      <text x="118" y="98" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Home ZSET (Push) + VIP Outbox (Pull)
      </text>
      <text x="118" y="114" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Latency: ~3 ms Redis pipeline
      </text>

      <rect x="24" y="140" width="188" height="72" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="118" y="160" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Out-of-Network (~750 IDs)
      </text>
      <text x="118" y="178" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Two-Tower Embedding + ANN Index
      </text>
      <text x="118" y="195" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Hierarchical Navigable Small World (~12 ms)
      </text>

      <line x1="224" y1="121" x2="254" y2="121" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#rf-arr-acc)" />

      {/* Stage 2: Feature Hydration + Heavy ML Ranker */}
      <rect x="260" y="16" width="278" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <rect x="260" y="16" width="278" height="30" rx="10" fill="var(--teal-soft)" />
      <text x="399" y="36" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        2. Light Filter + ML Scoring
      </text>

      <rect x="274" y="60" width="250" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="399" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L1 Filter &amp; Feature Hydration
      </text>
      <text x="399" y="98" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Strip blocked/muted/seen IDs; MGET
      </text>
      <text x="399" y="114" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        post engagement &amp; author embeddings
      </text>

      <rect x="274" y="140" width="250" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="399" y="160" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Heavy ML Ranker (Graphics Processing Unit)
      </text>
      <text x="399" y="178" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Predicts P(like), P(reply), P(dwell)
      </text>
      <text x="399" y="195" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Scores 1,500 candidates in ~25 ms
      </text>

      <line x1="538" y1="121" x2="568" y2="121" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#rf-arr-ok)" />

      {/* Stage 3: Diversity, Hydration & Cursor */}
      <rect x="574" y="16" width="254" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="574" y="16" width="254" height="30" rx="10" fill="var(--ok-soft)" />
      <text x="701" y="36" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        3. Blend, Hydrate &amp; Serve (Top 50)
      </text>

      <rect x="588" y="60" width="226" height="66" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="701" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Author Diversity + Ads Mix
      </text>
      <text x="701" y="98" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Cap consecutive posts per author
      </text>
      <text x="701" y="114" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Filter tombstones / deleted posts
      </text>

      <rect x="588" y="140" width="226" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="701" y="160" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Redis MGET Post Hydration
      </text>
      <text x="701" y="178" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Return 50 hydrated cards + cursor
      </text>
      <text x="701" y="195" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Total budget: &lt; 60 ms P99 ✓
      </text>
    </svg>
  );
}

export const jobSchedulerAndNewsFeedTopic: Topic = {
  id: 'job-scheduler-and-news-feed',
  number: '7.2',
  title: 'Distributed Job Scheduler & Social News Feed (Hybrid Fan-Out)',
  summary:
    'Two flagship operational systems: sharded cron scheduling with monotonic fencing lease tokens and retry-storm backoff, plus Twitter/Instagram hybrid fan-out timelines, post hydration, and interactive design simulation.',
  status: 'ready',
  sections: [
    {
      id: 'job-scheduler-sharding-and-leases',
      number: '7.2.1',
      title: 'Distributed Job Scheduler: Shard Polling & Fencing Lease Tokens',
      depth: 'mechanism',
      prerequisites: [
        'Section 1.2.1 (PostgreSQL OLTP & Indexes)',
        'Section 3.2.1 (Idempotency-Key Leases)',
        'Section 4.2.1 (Hash Sharding)',
      ],
      summary:
        'Sizing a 10M-job distributed cron/delayed scheduler, shard-partitioned SQL schema with SKIP LOCKED, and eliminating split-brain zombie workers via monotonic fencing lease tokens.',
      terms: ['Shard Polling', 'Fencing Token', 'Split-Brain Zombie Worker', 'Worker Heartbeat', 'SKIP LOCKED'],
      slides: [
        {
          id: 'scheduler-requirements-and-schema',
          title: 'Case Study 3: Distributed Job Scheduler Sizing & Sharded SQL Schema',
          subtitle:
            'Scheduling 10M recurring Coordinated Universal Time (UTC) cron & delayed jobs (50k/s top-of-minute spikes) via shard-partitioned Structured Query Language (SQL) tables',
          tag: 'Case Study 3 · Sizing & Schema',
          fragments: 1,
          takeaway:
            'Hash-partitioning jobs into 256 logical shards isolates pollers to ~39k rows/shard while separate execution leases track retries, heartbeats, and idempotency keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Sharded Jobs & Execution Lease Schema (PostgreSQL)"
                filename="job_scheduler.sql"
                language="sql"
                code={`CREATE TABLE scheduled_jobs (
  job_id       BIGINT       PRIMARY KEY,
  shard_id     SMALLINT     NOT NULL,      -- hash(job_id) % 256
  cron_expr    TEXT,                       -- NULL for one-shot jobs
  next_run_at  TIMESTAMPTZ  NOT NULL,
  status       TEXT         NOT NULL,      -- 'ACTIVE' | 'PAUSED'
  max_retries  SMALLINT     NOT NULL DEFAULT 5
);
CREATE INDEX ix_jobs_poll ON scheduled_jobs (shard_id, status, next_run_at)
  WHERE status = 'ACTIVE';

CREATE TABLE job_executions (
  exec_id          BIGINT       PRIMARY KEY,
  job_id           BIGINT       NOT NULL REFERENCES scheduled_jobs(job_id),
  fence_token      BIGINT       NOT NULL,  -- strictly monotonic per job_id
  worker_id        TEXT         NOT NULL,
  lease_expires_at TIMESTAMPTZ  NOT NULL,
  attempt          SMALLINT     NOT NULL DEFAULT 0,
  idempotency_key  TEXT         NOT NULL UNIQUE
);`}
                steps={[
                  {
                    title: 'Time-Bucketed Shard Partitioning (256 Shards)',
                    lines: [1, 2, 3, 9, 10],
                    tag: 'SHARDING',
                    explanation:
                      '10M active jobs split across 256 shards (~39k jobs/shard). Each scheduler pod owns a small subset of shard_ids via etcd/Consul leases, avoiding global lock contention.',
                  },
                  {
                    title: 'Hot-Index Claim Query with SKIP LOCKED',
                    lines: [5, 6, 9, 10],
                    tag: 'CLAIM',
                    explanation:
                      'Each poller executes SELECT ... WHERE shard_id = $1 AND status = ACTIVE AND next_run_at <= now() ORDER BY next_run_at LIMIT 100 FOR UPDATE SKIP LOCKED—scanning only due active rows.',
                  },
                  {
                    title: 'Monotonic fence_token & Idempotency Key',
                    lines: [14, 15, 17, 19],
                    tag: 'SAFETY',
                    explanation:
                      'Every execution increments fence_token monotonically and attaches idempotency_key = sha256(job_id + scheduled_ts) so retries or zombie workers never double-charge or corrupt state.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Quantitative Sizing: 10M Jobs & Top-of-Minute (:00) Skew">
                  Average rate: <strong>100k triggers/min</strong> (<code>1,667 jobs/s</code>). However, if 50% of cron
                  jobs target <code>0 * * * *</code> (top of minute <code>:00</code>), instantaneous burst reaches{' '}
                  <strong>50,000 triggers/sec</strong> (a <code>30×</code> spike!). With <strong>512 B/row</strong>,{' '}
                  <code>10M</code> jobs use only <strong>5 GB</strong> of SQL storage (fitting wholly in database Random
                  Access Memory (RAM) buffer pool!), so the bottleneck is lock acquisition and downstream webhook Queries
                  Per Second (QPS)—not disk bytes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why keeping <code>scheduled_jobs</code> separate from <code>job_executions</code> matters: a cron
                definition updates <code>next_run_at</code> immediately in the same transaction that inserts a new
                execution row, so recurring schedules never drift or double-fire across scheduler restarts.
              </p>
            </>
          ),
        },
        {
          id: 'scheduler-fencing-lease-sequence',
          title: 'Worker Heartbeats, Lease Expiry & Monotonic Fencing Tokens',
          subtitle:
            'Stopping a paused Garbage Collection (GC) zombie worker from overwriting newer work after its Time-To-Live (TTL) lease expires',
          tag: 'Case Study 3 · Correctness Invariant',
          fragments: 1,
          takeaway:
            'Heartbeats extend leases for slow healthy jobs, but ONLY a downstream-checked monotonic fencing token prevents a stalled zombie worker from corrupting state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Split-Brain Zombie Worker Defeated by Monotonic Fencing Token"
                actors={[
                  { id: 'sched', label: 'Scheduler', sublabel: 'Lease Authority' },
                  { id: 'wa', label: 'Worker A', sublabel: 'Stalls in GC' },
                  { id: 'wb', label: 'Worker B', sublabel: 'Backup Worker' },
                  { id: 'store', label: 'Downstream DB', sublabel: 'Checks fence_token' },
                ]}
                steps={[
                  {
                    from: 'sched',
                    to: 'wa',
                    label: 'Grant Lease (fence_token = 41, TTL = 30 s)',
                    detail: 'Worker A claims job J9 and starts running. Healthy workers renew heartbeat every 10 s.',
                    cost: 't = 0 s',
                  },
                  {
                    from: 'wa',
                    to: 'wa',
                    label: 'FAULT: 35-second Stop-the-World GC Pause!',
                    detail: 'Worker A freezes before renewing its heartbeat; it still believes its lease is valid.',
                    cost: 't = 5..40 s',
                    kind: 'fault',
                  },
                  {
                    from: 'sched',
                    to: 'wb',
                    label: 'Lease Expired → Grant fence_token = 42',
                    detail: 'At t = 30 s, Scheduler reclaims expired lease, bumps monotonic token to 42, and dispatches to Worker B.',
                    cost: 't = 30 s',
                  },
                  {
                    from: 'wb',
                    to: 'store',
                    label: 'Commit Result (fence_token = 42)',
                    detail: 'Downstream DB checks 42 > last_fence_token (40), commits result, and stores last_fence_token = 42.',
                    cost: 't = 34 s ✓',
                    kind: 'return',
                  },
                  {
                    from: 'wa',
                    to: 'store',
                    label: 'ZOMBIE WRITE: Commit Result (fence_token = 41)',
                    detail: 'Worker A unfreezes at t = 40 s and attempts write with stale token 41. Downstream DB sees 41 < 42 and REJECTS (409 Conflict)!',
                    cost: 'BLOCKED ✓',
                    kind: 'fault',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Kleppmann’s Fencing Invariant: Leases Alone Are Never Mutual Exclusion">
                  A worker checking its own local clock (<code>now &lt; lease_expires_at</code>) can pause for 35
                  seconds right <em>between</em> the check and the network write! Only when the{' '}
                  <strong>storage server itself validates monotonic tokens</strong> (<code>WHERE last_token &lt; :new_token</code>)
                  is split-brain corruption mathematically impossible.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                What if the job triggers an external third-party REST API (like Stripe or an email provider) that does not
                understand your <code>fence_token</code>? Then you must send a deterministic{' '}
                <code>Idempotency-Key</code> derived from <code>(job_id, scheduled_epoch)</code>—not from{' '}
                <code>exec_id</code>—so Worker A and Worker B share the exact same deduplication key!
              </p>
            </>
          ),
          references: [
            {
              label: 'Designing Data-Intensive Applications (Chapter 8: The Trouble with Distributed Systems)',
              authors: 'Martin Kleppmann',
              venue: "O'Reilly Media",
              year: 2017,
              note: 'Proves why stop-the-world GC pauses break lease timers and introduces monotonic fencing tokens.',
            },
          ],
        },
      ],
    },
    {
      id: 'scheduler-retry-storms-and-sota',
      number: '7.2.2',
      title: 'Retry Storms, Cron Jitter, Timing Wheels & SOTA Durable Execution',
      depth: 'internals',
      prerequisites: [
        'Section 7.2.1 (Shard Polling & Fencing Leases)',
        'Section 5.1.3 (Dead Letter Queues & Backpressure)',
        'Section 5.2.2 (Temporal Durable Execution)',
        'Section 6.1.2 (Full Jitter & Retry Storm Defense)',
      ],
      summary:
        'Defeating top-of-minute (:00) cron thundering herds and exponential retry storms, scaling from SQL polling to O(1) Hierarchical Timing Wheels, and 2024–2026 Temporal/Restate workflows.',
      terms: ['Cron Jitter', 'Full Jitter Backoff', 'Dead-Letter Queue (DLQ)', 'Timing Wheel', 'Durable Execution'],
      slides: [
        {
          id: 'scheduler-retry-storms-and-jitter',
          title: 'Defeating Top-of-Minute (:00) Stampedes & Retry Storms',
          subtitle:
            'Smoothing 30× cron spikes via hash-jittered offsets, Full Jitter exponential backoff, and Dead-Letter Queue (DLQ) isolation',
          tag: 'Case Study 3 · Overload Defense',
          fragments: 1,
          takeaway:
            'Spread rigid :00 cron triggers across the minute with deterministic hash(job_id) % 60 s jitter, and cap retries with Full Jitter backoff + DLQ quarantine.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Cron Thundering Herd & Retry Storm Amplification Math"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Deterministic Cron Jitter (Breaks :00 Spike)',
                    tex: String.raw`t_{\text{fire}} = t_{\text{cron}} + (\operatorname{hash}(\text{job\_id}) \bmod W_{\text{jitter}}), \quad W_{\text{jitter}} = 60\text{ s}`,
                    note: 'Reduces 50,000 jobs/s at :00 to 50,000 / 60 ≈ 833 jobs/s steady rate without breaking "hourly" or "daily" Service Level Objectives (SLOs).',
                  },
                  {
                    label: '2. Metastable Fixed-Retry Amplification vs. Full Jitter Backoff',
                    tex: String.raw`t_{\text{sleep}} = \operatorname{rand}\!\left(0,\; \min\!\left(T_{\text{cap}},\; T_{\text{base}} \cdot 2^{\text{attempt}}\right)\right)`,
                    note: 'Fixed-interval retries synchronize failed workers into repeated waves (3x-10x load). AWS Full Jitter spreads retries uniformly over [0, cap] and routes jobs exceeding max_retries to a Dead-Letter Queue (DLQ).',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Peak Downstream Webhook / DB Load Under 50k Hourly Cron Spike"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Naive :00 + Immediate Fixed Retry',
                      sublabel: 'Synchronized waves → metastable collapse',
                      value: 150000,
                      displayValue: '150,000 QPS ✗',
                      tone: 'danger',
                    },
                    {
                      label: 'Full Jitter Backoff (on :00 failure)',
                      sublabel: 'Desynchronized recovery over 60 s',
                      value: 18000,
                      displayValue: '18,000 QPS',
                      tone: 'warn',
                    },
                    {
                      label: 'Hash-Jittered Cron (60 s) + Full Jitter + DLQ',
                      sublabel: 'Flat steady throughput within SLO',
                      value: 1800,
                      displayValue: '1,800 QPS ✓',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Per-tenant Token Bucket quotas additionally prevent one noisy customer's failing webhooks from starving other tenants' First-In First-Out (FIFO) queues."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Marc Brooker’s classic AWS Architecture study showed that <strong>Full Jitter</strong>{' '}
                (<code>random_between(0, min(cap, base * 2^attempt))</code>) achieves the lowest total work and fastest
                recovery time under contention compared to Decorrelated Jitter or Equal Jitter.
              </p>
            </>
          ),
          references: [
            {
              label: 'Exponential Backoff And Jitter',
              authors: 'Marc Brooker',
              venue: 'AWS Architecture Blog / Builders’ Library',
              year: 2015,
              note: 'Demonstrates mathematically and via simulation why Full Jitter prevents synchronized retry waves.',
            },
          ],
        },
        {
          id: 'scheduler-sota-timing-wheel-temporal',
          title: 'Scaling Beyond Polling: Timing Wheels & SOTA Durable Execution',
          subtitle:
            'Comparing 256-shard DB polling against O(1) Hierarchical Hashed Timing Wheels and 2024–2026 Durable Execution (Temporal / Restate)',
          tag: 'Case Study 3 · Internals & SOTA',
          fragments: 1,
          takeaway:
            'Use sharded SQL polling up to ~50k jobs/s, Hierarchical Timing Wheels for sub-second O(1) timers, and Durable Execution engines for multi-step stateful DAGs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TimingWheelVsPollingSvg />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Choosing the Right Tier in Production">
                  Don’t build a custom Timing Wheel when sharded PostgreSQL + <code>SKIP LOCKED</code> handles{' '}
                  <strong>50k triggers/s</strong> cleanly! Graduate to a <strong>Hashed Timing Wheel</strong> (backed
                  by Kafka/RocksDB) when you need <strong>&lt; 10 ms precision</strong> at 500k+ delayed timers/s (e.g.,
                  TCP/order timeouts), and adopt <strong>Temporal</strong> when jobs coordinate multi-step Directed
                  Acyclic Graphs (DAGs) with long-lived sleeps and compensating Saga rollbacks.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Hierarchical Timing Wheels avoid scanning distant future jobs: a 3-tier wheel (seconds, minutes,
                hours) cascades buckets only when a coarser hand ticks—keeping memory per timer to ~64 bytes and
                insertion strictly <code>O(1)</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Hashed and Hierarchical Timing Wheels: Efficient Data Structures for Implementing a Timer Facility',
              authors: 'George Varghese & Anthony Lauck',
              venue: 'IEEE/ACM Transactions on Networking',
              year: 1997,
              note: 'Foundational O(1) timer-wheel structure powering Linux kernel timers, Netty, and Kafka Purgatory.',
            },
          ],
        },
        {
          id: 'scheduler-check',
          title: 'Retrieval Check: Job Scheduler Fencing & Retry Storms',
          subtitle: 'Verify how zombie workers corrupt state even when heartbeats and TTL leases are enabled',
          tag: 'Check · Case Study 3',
          fragments: 0,
          takeaway:
            'Only a server-enforced monotonic fencing token blocks a worker that paused after checking its own local lease timer.',
          visual: (
            <CheckQuestion
              scenario="A distributed job scheduler issues 30-second leases with worker heartbeats every 10 seconds, and each worker verifies local_clock < lease_expires_at immediately before writing output to a PostgreSQL ledger."
              prompt="Why can two workers STILL commit conflicting writes for the same job execution, and how do you close the race?"
              correctId="a"
              options={[
                {
                  id: 'a',
                  label: 'A worker can GC-pause for 35 s right after its local check; enforce monotonic fence_token in PostgreSQL',
                  detail: 'The server rejects stale writes via WHERE last_fence_token < :incoming_token.',
                },
                {
                  id: 'b',
                  label: 'SKIP LOCKED unlocks rows when heartbeats arrive; replace heartbeats with fixed 500 ms retries',
                  detail: 'Removing heartbeats and retrying every 500 ms prevents split-brain writes.',
                },
                {
                  id: 'c',
                  label: 'Using 256 shards duplicates job_ids across pollers; reduce to 1 single global table without indexes',
                  detail: 'A single unindexed table guarantees exclusive lock ownership across all workers.',
                },
                {
                  id: 'd',
                  label: 'Deterministic cron jitter randomizes lease durations; remove jitter so all jobs fire at :00',
                  detail: 'Synchronizing jobs at :00 guarantees every worker shares identical lease expiration times.',
                },
              ]}
              explanation="Check-then-act on a local clock is never atomic across a process/network boundary: Worker A can pass local_clock < lease_expires_at, freeze in GC or a network buffer for 35 s while Worker B acquires a new lease, and then flush its stale write. Only validating a strictly monotonic fence_token inside the destination database closes this window."
            />
          ),
          notes: (
            <>
              <p>
                This is one of the highest-signal Staff-level distributed-systems invariants: never confuse{' '}
                <em>liveness optimization</em> (heartbeats) with <em>safety enforcement</em> (fencing tokens + idempotency
                keys).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'news-feed-architecture-and-math',
      number: '7.2.3',
      title: 'Social News Feed: Push vs. Pull vs. Celebrity Hybrid & Hydration',
      depth: 'mechanism',
      prerequisites: [
        'Chapter 2 (Fan-Out Tail Amplification & RAM Sizing)',
        'Section 3.1.2 (Keyset Cursor Pagination)',
        'Section 4.1.1 (Look-Aside Caching)',
        'Section 4.2.2 (Celebrity Hot-Key Mitigation)',
      ],
      summary:
        'Quantitative sizing for 300M DAU and 200k timeline RPS, Fan-out-on-Write vs. Fan-out-on-Read vs. Celebrity Hybrid math, Redis ZSET ID-only timelines, MGET post hydration, and cursor pagination.',
      terms: ['Fan-out-on-Write (Push)', 'Fan-out-on-Read (Pull)', 'Celebrity Hybrid', 'Redis ZSET', 'Hydration Cache', 'Cursor Pagination'],
      slides: [
        {
          id: 'news-feed-capacity-and-fanout-math',
          title: 'Case Study 4: Social News Feed (Twitter/Instagram) Fan-Out Math & RAM Sizing',
          subtitle:
            '300M Daily Active Users (DAU), 200,000 Requests Per Second (RPS) home timeline reads, 5,000 posts/s, and Redis Sorted Set (ZSET) memory math',
          tag: 'Case Study 4 · Quantitative Sizing',
          fragments: 1,
          takeaway:
            'Pure Push collapses on a 50M-follower Very Important Person (VIP) celebrity (50M ZADDs); Pure Pull collapses on 200k × 800 scatter reads; Hybrid (F > 100k threshold) bounds both.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Write Amplification, Read Scatter & Redis ZSET Memory Budget"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Pure Push (Fan-out-on-Write) vs. Mega-Celebrity Burst',
                    tex: String.raw`\text{Normal} = 5{,}000 \times 400 = 2\times 10^6\text{ ZADD/s}, \quad \text{1 VIP }(F=5\times 10^7) \implies \frac{5\times 10^7}{5\times 10^5\text{/s}} = 100\text{ s lag!}`,
                    note: 'Average author (400 followers) is cheap, but one 50M-follower celebrity floods the Kafka fan-out queue for >100 seconds.',
                  },
                  {
                    label: '2. Pure Pull (Fan-out-on-Read) Scatter-Gather Tail Cliff',
                    tex: String.raw`\text{Ops}_{\text{read}} = 200{,}000 \times 800 = 1.6\times 10^8\text{ /s}, \quad P(\ge 1\text{ slow shard}) = 1 - 0.99^{800} = 99.97\%`,
                    note: 'Querying 800 author outboxes on every timeline open amplifies reads 800x and guarantees tail-latency stragglers.',
                  },
                  {
                    label: '3. Redis Home Timeline ZSET Random Access Memory (RAM) Sizing',
                    tex: String.raw`800\text{ IDs} \times (8\text{ B id} + 8\text{ B score}) \approx 12.8\text{ KB/user} \;\times\; 3\times 10^8\text{ DAU} \approx 3.84\text{ TB RAM}`,
                    note: 'Keeping only 64-bit Post IDs in ZSETs (not 1 KB full JavaScript Object Notation (JSON) payloads!) cuts timeline RAM from ~240 TB down to ~3.84 TB (~64 shards of 64 GB)!',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Never Store Full Post JSON Inside Follower Home Timelines">
                  Storing only <code>(post_id, timestamp_score)</code> in <code>timeline:&#123;user_id&#125;</code> ZSETs
                  yields two huge wins: <strong>60× less Redis RAM</strong>, and post edits, like-count increments, or
                  content deletions update <strong>one canonical key</strong> (<code>post:&#123;id&#125;</code>) in the
                  Hydration Cache rather than rewriting millions of user timelines!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In practice, you can cut that <code>3.84 TB</code> Redis ZSET footprint further by keeping only{' '}
                <strong>active users (e.g., active within last 7–14 days)</strong> in Redis RAM and lazily regenerating
                timelines for returning dormant users via Pull on login!
              </p>
            </>
          ),
          references: [
            {
              label: 'Designing Data-Intensive Applications (Chapter 1: Describing Load — Twitter Home Timelines)',
              authors: 'Martin Kleppmann',
              venue: "O'Reilly Media",
              year: 2017,
              note: 'Canonical quantitative analysis of Twitter Push vs. Pull vs. Celebrity Hybrid fan-out architectures.',
            },
          ],
        },
        {
          id: 'news-feed-hydration-and-cursor-pagination',
          title: 'Hybrid Merge, Redis Multi-Get (MGET) Hydration & Cursor Pagination',
          subtitle:
            'Merging home ZSETs with VIP outboxes, hydrating post objects via batched Redis MGET, and avoiding OFFSET drift',
          tag: 'Case Study 4 · Read Path & Pagination',
          fragments: 1,
          takeaway:
            'Merge 1 pre-computed Home ZSET with ≤3 followed VIP outboxes, batch-hydrate 50 posts in 1 Redis MGET round-trip, and paginate strictly by Snowflake post_id cursor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Hybrid Home Timeline Read & Post Hydration Pipeline"
                actors={[
                  { id: 'cli', label: 'Client App', sublabel: 'cursor=984210' },
                  { id: 'feed', label: 'Timeline Svc', sublabel: 'K-way Merge' },
                  { id: 'zset', label: 'Redis Timelines', sublabel: 'Home ZSET + VIP' },
                  { id: 'hyd', label: 'Hydration Cache', sublabel: 'Post & User MGET' },
                ]}
                steps={[
                  {
                    from: 'cli',
                    to: 'feed',
                    label: 'GET /v1/feed?cursor=984210&limit=50',
                    detail: 'Client passes last seen Snowflake post_id as cursor (no fragile numeric OFFSET!).',
                    cost: '1 ms',
                  },
                  {
                    from: 'feed',
                    to: 'zset',
                    label: 'Pipeline: ZREVRANGEBYSCORE home:{uid} + vip:{1..3}',
                    detail: 'Single pipelined Round-Trip Time (RTT) fetches top-50 normal IDs + top-50 from up to 3 followed celebrities.',
                    cost: '2 ms',
                  },
                  {
                    from: 'feed',
                    to: 'feed',
                    label: 'In-Memory Merge & Mute/Block Filter',
                    detail: '4-way merge keeps top 50 Post IDs strictly < cursor, dropping muted/deleted IDs.',
                    cost: '< 0.5 ms',
                  },
                  {
                    from: 'feed',
                    to: 'hyd',
                    label: 'MGET post:{id1..50} + MGET user:{author1..k}',
                    detail: 'Hydrates text, media URLs, author handles, and live counters in 1 batched round-trip (Singleflight DB fallback on miss).',
                    cost: '3 ms',
                    kind: 'return',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Why Keyset / Cursor Pagination Beats SQL OFFSET/LIMIT on Live Feeds"
                  filename="feed_cursor.sql"
                  language="sql"
                  code={`-- BAD: OFFSET skips/duplicates items whenever new posts arrive!
SELECT post_id, author_id, body FROM posts
WHERE author_id = ANY($1)
ORDER BY post_id DESC LIMIT 50 OFFSET 50;

-- GOOD: Monotonic Snowflake post_id cursor (O(log N) index seek)
SELECT post_id, author_id, body FROM posts
WHERE author_id = ANY($1)
  AND post_id < $2          -- $2 = cursor from previous page
ORDER BY post_id DESC
LIMIT 50;`}
                  steps={[
                    {
                      title: 'Broken OFFSET Drift Under Concurrent Inserts',
                      lines: [1, 2, 3, 4],
                      tag: 'BUG',
                      explanation:
                        'If 3 new posts are inserted while the user scrolls Page 1, OFFSET 50 shifts the window and shows the bottom 3 posts of Page 1 a second time!',
                    },
                    {
                      title: 'Keyset Cursor (post_id < $2) Is Drift-Free & O(log N)',
                      lines: [6, 7, 8, 9, 10, 11],
                      tag: 'KEYSET',
                      explanation:
                        'Because Snowflake post_ids are time-ordered, post_id < cursor seeks directly into the B-Tree / ZREVRANGEBYSCORE index with zero duplicates and constant latency at page 1,000.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Facebook’s <strong>TAO</strong> (Bronson et al., USENIX ATC 2013) popularized separating graph edge lists
                (<code>assoc</code> lists = IDs + timestamps) from hydrated object caches (<code>obj</code>) so social
                feeds hydrate edges and objects across independent, read-optimized cache tiers.
              </p>
            </>
          ),
          references: [
            {
              label: 'TAO: Facebook’s Distributed Data Store for the Social Graph',
              authors: 'Nathan Bronson, Zach Amsden, George Cabrera, Prasad Chakka, et al.',
              venue: 'USENIX ATC',
              year: 2013,
              note: 'Demonstrates separating association lists (edge IDs) from object hydration caches at billions of RPS.',
            },
          ],
        },
      ],
    },
    {
      id: 'news-feed-sota-synthesis-and-lab',
      number: '7.2.4',
      title: '2024–2026 SOTA Ranked Feeds, Failure Modes & Interactive Lab',
      depth: 'sota',
      prerequisites: [
        'Section 7.2.3 (Hybrid Push/Pull Fan-Out & Hydration)',
        'Section 5.1.2 (Partitioned Event Logs)',
      ],
      summary:
        'Modern two-stage ML-ranked feeds (In-Network + Approximate Nearest Neighbor recall), production failure modes (dormant user backfill, unfollow cleanup, viral post stampede), interactive NewsFeedFanoutDesignLab, and chapter synthesis check.',
      terms: ['Approximate Nearest Neighbor (ANN)', 'Machine Learning (ML) Ranker', 'Dormant Backfill', 'Viral Stampede'],
      slides: [
        {
          id: 'news-feed-sota-ranked-and-failure-modes',
          title: '2024–2026 SOTA: Multi-Stage Machine Learning (ML) Feeds & Production Failure Modes',
          subtitle:
            'Combining Hybrid Push/Pull In-Network IDs with Out-of-Network Approximate Nearest Neighbor (ANN) vector recall and guarding against edge-case collapses',
          tag: 'Case Study 4 · SOTA & Failure Modes',
          fragments: 1,
          takeaway:
            '2024–2026 feeds merge Hybrid Push/Pull in-network candidates with ANN embeddings, score ~1,500 items via ML, and avoid unfollow fan-out by filtering at read hydration time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RankedFeedSotaSvg />

              <Fragment index={1} focusMode="highlight">
                <div className="cards-row">
                  <div className="card">
                    <div className="card-title" style={{ color: 'var(--warn)' }}>
                      1. Unfollow Cleanup Storm
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On unfollow, <strong>do not</strong> scan millions of ZSETs immediately; filter against the
                      user’s active follow/mute set at read-merge time and prune asynchronously.
                    </p>
                  </div>
                  <div className="card">
                    <div className="card-title" style={{ color: 'var(--teal)' }}>
                      2. Dormant User RAM Bloat
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Skip fan-out writes for users inactive &gt; 14 days (saving ~70% Redis RAM); backfill lazily via
                      Pull on their next app open.
                    </p>
                  </div>
                  <div className="card">
                    <div className="card-title" style={{ color: 'var(--danger)' }}>
                      3. Viral Post Hydration Stampede
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A viral post referenced in 50M timelines hits one <code>post:&#123;id&#125;</code> shard; guard
                      with local pod L1 cache (5 s TTL) + Singleflight!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how ranked feeds do <strong>not</strong> eliminate the Push/Pull Hybrid infrastructure—instead,
                In-Network Candidate Recall still uses Push ZSETs + Celebrity VIP Outboxes to gather ~750 fresh
                in-network candidates in ~3 ms before the heavy GPU ML ranker runs!
              </p>
            </>
          ),
          references: [
            {
              label: 'Twitter’s Recommendation Algorithm (Home Mixer Architecture)',
              authors: 'Twitter / X Engineering',
              venue: 'GitHub Open Source Architecture Notes',
              year: 2023,
              note: 'Documents the 3-stage pipeline: Earlybird/CrMixer candidate sourcing (~1,500), Light/Heavy ML ranker, and Home Mixer hydration.',
            },
          ],
        },
        {
          id: 'lab-news-feed-fanout',
          title: 'Interactive Lab: Push vs. Pull vs. Celebrity Hybrid & Hydration',
          subtitle:
            'Run Predict -> Observe -> Explain (POE) across normal authors, 50M-follower celebrity storms, 800-way pull cliffs, and Hybrid + MGET caching',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Pure Push chokes on O(F) celebrity writes and Pure Pull chokes on O(K) scatter reads; Hybrid fan-out + Redis MGET hydration caps both write amplification and read P99.',
          visual: <NewsFeedFanoutDesignLab />,
          notes: (
            <>
              <p>
                Step through all 4 presets starting at Step 0, and toggle <strong>Hydration Cache (MGET): OFF</strong> on
                the Hybrid preset to observe how bypassing post hydration adds ~60 ms of database lookup latency even when
                timeline ID merging is fast!
              </p>
            </>
          ),
        },
        {
          id: 'news-feed-synthesis-check',
          title: 'Retrieval Check: Hybrid News Feed, Hydration & Pagination',
          subtitle: 'Synthesize fan-out bounds, ZSET storage, hydration caching, and cursor safety',
          tag: 'Check · Chapter 7 Synthesis',
          fragments: 0,
          takeaway:
            'Hybrid fan-out (Push for normal users, Pull for celebrities), ID-only ZSETs + Redis MGET hydration, and keyset post_id cursors keep both write queues and read P99 within SLO.',
          visual: (
            <CheckQuestion
              scenario="A social platform serves 200,000 home timeline RPS and 5,000 writes/s. Several accounts have 40M+ followers, users scroll infinitely through live feeds while new posts arrive every second, and viral posts accumulate 50,000 likes/min."
              prompt="Which architecture prevents celebrity queue stalls, stale counter copies, and duplicate items during pagination?"
              correctId="c"
              options={[
                {
                  id: 'a',
                  label: 'Pure Fan-out-on-Write storing full post JSON in follower ZSETs with SQL OFFSET pagination',
                  detail: 'Pushing 40M copies of full JSON updates counters across every follower ZSET on each like.',
                },
                {
                  id: 'b',
                  label: 'Pure Fan-out-on-Read querying 800 followees directly from PostgreSQL on every scroll',
                  detail: 'Avoids fan-out writes while forcing 160M SQL joins/sec onto the read path.',
                },
                {
                  id: 'c',
                  label: 'Hybrid Fan-out (F > 100k Pull), ID-only Redis ZSETs + MGET Hydration Cache, and Snowflake post_id cursors',
                  detail: 'Caps write amplification, updates counters once in post:{id}, and seeks feeds drift-free.',
                },
                {
                  id: 'd',
                  label: 'Synchronous Kafka Push to all 40M followers inside POST /v1/posts before returning HTTP 201',
                  detail: 'Blocking the HTTP POST response until 40M ZADDs finish guarantees immediate feed consistency.',
                },
              ]}
              explanation="Routing mega-celebrities (F > 100k) to Pull outboxes prevents 40M-write queue storms; storing only 64-bit Post IDs in follower ZSETs and hydrating via Redis MGET post:{id} keeps like counts fresh in one place; and Snowflake post_id keyset cursors eliminate OFFSET duplicate/skip bugs under live inserts."
            />
          ),
          notes: (
            <>
              <p>
                In Chapter 8, we extend these worked Staff/Principal blueprints to real-time WebSocket chat &amp;
                presence, geospatial ride-hailing indexes (<code>H3</code>/<code>Quadtree</code>), chunked adaptive video
                pipelines, and double-entry payments ledgers.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
