import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function OutboxVsDebeziumSvg() {
  return (
    <svg
      viewBox="0 0 820 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Transactional Outbox pattern versus Debezium WAL logical decoding via pgoutput"
    >
      <defs>
        <marker id="cdcArrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cdcArrG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top: Transactional Outbox */}
      <rect x="14" y="12" width="792" height="108" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Transactional Outbox (Explicit Domain Events + Local ACID)
      </text>
      <rect x="28" y="44" width="128" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="92" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">Order Service</text>
      <text x="92" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">BEGIN; ... COMMIT;</text>
      <line x1="156" y1="73" x2="210" y2="73" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cdcArrB)" />

      <rect x="214" y="44" width="210" height="58" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="319" y="64" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Postgres (1 ACID Commit)
      </text>
      <text x="319" y="80" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        INSERT orders + INSERT outbox
      </text>
      <text x="319" y="94" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Clean public schema (no internal cols)
      </text>
      <line x1="424" y1="73" x2="478" y2="73" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cdcArrB)" />

      <rect x="482" y="44" width="142" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="553" y="66" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">Relay / Log Tailer</text>
      <text x="553" y="81" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Poll or WAL-tail outbox</text>
      <line x1="624" y1="73" x2="674" y2="73" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cdcArrB)" />

      <rect x="678" y="44" width="114" height="58" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="735" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Kafka Topic</text>
      <text x="735" y="83" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">At-least-once</text>

      {/* Bottom: Debezium WAL CDC */}
      <rect x="14" y="132" width="792" height="110" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="28" y="152" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Log-Based CDC — Debezium WAL Logical Decoding (Zero App Code Changes)
      </text>
      <rect x="28" y="164" width="128" height="60" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="92" y="186" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">Any OLTP App</text>
      <text x="92" y="201" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Writes normal tables</text>
      <line x1="156" y1="194" x2="210" y2="194" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cdcArrG)" />

      <rect x="214" y="164" width="210" height="60" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="319" y="183" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        OLTP WAL / Binlog
      </text>
      <text x="319" y="199" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        pgoutput slot / MySQL ROW binlog
      </text>
      <text x="319" y="213" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Emits ONLY committed LSN txns
      </text>
      <line x1="424" y1="194" x2="478" y2="194" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cdcArrG)" />

      <rect x="482" y="164" width="142" height="60" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="553" y="184" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Debezium Connect</text>
      <text x="553" y="199" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Snapshot + WAL handoff</text>
      <text x="553" y="213" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">tracks confirmed_flush_lsn</text>
      <line x1="624" y1="194" x2="674" y2="194" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cdcArrG)" />

      <rect x="678" y="164" width="114" height="60" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="735" y="186" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">Kafka CDC</text>
      <text x="735" y="201" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">before/after + op</text>
    </svg>
  );
}

export const dataeng03Topic01IngestionCdc: Topic = {
  id: 'api-extraction-and-dual-write-cdc',
  number: '3.1',
  title: 'Pull/Push Ingestion, Keyset Pagination & CDC (Outbox vs. WAL)',
  summary:
    'Eliminate silent row drops in API/SQL offset pagination, solve the Dual-Write Problem via Transactional Outbox or Debezium WAL logical decoding, and prevent WAL disk-full outages.',
  status: 'ready',
  sections: [
    {
      id: 'api-extraction-pagination-watermarks',
      number: '3.1.1',
      title: 'Pull/Push Extraction: Unstable OFFSET Pagination vs. Keyset Cursors & Watermarks',
      depth: 'concept',
      summary:
        'See why OFFSET/LIMIT silently duplicates and skips rows on live tables, and implement deterministic keyset cursor pagination with lookback watermarking.',
      terms: ['pull ingestion', 'push ingestion', 'offset pagination', 'keyset cursor', 'watermark', 'transaction visibility gap'],
      slides: [
        {
          id: 'ingestion-pull-push-primer',
          title: 'Basics: Pull vs. Push Ingestion & Incremental Watermarks',
          subtitle: 'Before extracting rows from APIs or databases, understand the two delivery directions and how incremental checkpoints work.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Pull ingestion queries sources on a schedule using a saved cursor/watermark; push ingestion receives events via webhooks or log streams.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Pull vs. Push Delivery (Plain English)</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Pull Ingestion:</strong> Your pipeline calls a REST API or runs <code>SELECT ...</code> on an OLTP replica every N minutes (great for SaaS APIs like Stripe/Salesforce).</li>
                  <li><strong>Push Ingestion:</strong> The source sends HTTP webhooks or streams log events to your collector as they happen (lower latency, requires durable buffering).</li>
                  <li><strong>Offset Pagination:</strong> Asking for “rows 201–300” via <code>OFFSET 200 LIMIT 100</code>—fast to write, silently broken when rows shift!</li>
                  <li><strong>Keyset (Seek) Cursor:</strong> Asking for “100 rows after <code>(updated_at, id) &gt; (last_ts, last_id)</code>”—stable even under concurrent writes.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Watermarks &amp; Transaction Visibility</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Watermark:</strong> The highest timestamp or cursor ID your extractor safely saved after the last run (e.g., <code>2025-03-02 10:00:00</code>).</li>
                  <li><strong>Transaction Visibility Gap:</strong> A slow DB transaction starts at <code>10:00:00</code> (stamping <code>updated_at = 10:00:00</code>), but does not <code>COMMIT</code> until <code>10:00:06</code>—making it invisible to a poll at <code>10:00:02</code>!</li>
                </ul>
                <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-subtle)', padding: '0.45rem', borderRadius: 5, marginTop: '0.4rem', color: 'var(--text)' }}>
                  10:00:00 Txn A starts | 10:00:02 Poll sees Txn B (10:00:02) → watermark=10:00:02<br />
                  10:00:06 Txn A commits (10:00:00) → NEXT poll (&gt;10:00:02) SKIPS Txn A!
                </div>
              </div>
            </div>
          ),
          terms: ['pull ingestion', 'push ingestion', 'offset pagination', 'keyset cursor', 'watermark', 'transaction visibility gap'],
          notes: (
            <>
              <p>
                Start on the left panel to separate the two ways data enters your platform: <strong>Pull</strong> (your
                scheduler periodically asks a REST endpoint or database for new rows) and <strong>Push</strong> (the
                upstream system emits events directly to you). When pulling millions of rows in pages, developers often
                reach for <code>OFFSET / LIMIT</code>—and the next slide traces why that silently duplicates and drops
                records!
              </p>
              <p>
                Now look at the small timeline on the right panel: even if you fix pagination with a keyset cursor,
                timestamp polling still suffers from the <strong>transaction visibility gap</strong>. Because a database
                transaction stamps <code>updated_at</code> when it <em>starts</em> rather than when it{' '}
                <em>commits</em>, a slow transaction becomes visible only after your polling watermark has already moved
                past it.
              </p>
            </>
          ),
        },
        {
          id: 'offset-pagination-trap',
          title: 'Why OFFSET / LIMIT Silently Corrupts Incremental Extracts',
          subtitle: 'Paginating a mutating table by row offset shifts page boundaries under concurrent inserts and deletes.',
          tag: 'First Principles',
          visual: (
            <StateTrace
              title="Trace: Incremental Pull with ORDER BY updated_at DESC LIMIT 2 OFFSET k"
              columns={['Extractor Step', 'Table Snapshot / Returned Page', 'Transition']}
              steps={[
                {
                  label: 'Page 1 (OFFSET 0 LIMIT 2)',
                  status: 'normal',
                  summary: 'Extractor fetches the top 2 rows from a live table [Row D, Row C, Row B, Row A].',
                  state: {
                    'Live Table Order': '[D, C, B, A]',
                    'Extracted Rows': '[D, C]',
                    'Next Cursor Request': 'OFFSET 2 LIMIT 2',
                  },
                },
                {
                  label: 'Concurrent Insert (Row E arrives)',
                  status: 'fault',
                  summary: 'Before Page 2 runs, a new order E is inserted at the top, shifting every existing row down by 1 index!',
                  state: {
                    'Live Table Order': '[E, D, C, B, A]',
                    'Extracted Rows': '[D, C]',
                    'Index 2..3 Now Holds': '[C, B] — Row C is at index 2!',
                  },
                },
                {
                  label: 'Page 2 (OFFSET 2 LIMIT 2)',
                  status: 'fault',
                  summary: 'Extractor reads C a SECOND time (duplicate!) and if a row above was deleted, it permanently SKIPS a row!',
                  state: {
                    'Live Table Order': '[E, D, C, B, A]',
                    'Extracted Rows': '[D, C, C, B] (C duplicated!)',
                    'Fix (Keyset Cursor)': 'WHERE (updated_at, id) > (:last_ts, :last_id) ORDER BY updated_at, id LIMIT 2',
                  },
                },
              ]}
            />
          ),
          terms: ['offset pagination', 'keyset cursor', 'seek pagination'],
          notes: (
            <>
              <p>
                Beyond correctness, <code>OFFSET 10_000_000 LIMIT 1000</code> forces the source database to scan and
                discard 10 million rows on every single page (O(N²) total extraction cost!).
              </p>
              <p>
                <strong>Keyset (Seek) Cursor Pagination</strong> fixes both bugs at once: order deterministically by a
                unique tie-broken tuple <code>(updated_at ASC, id ASC)</code> and filter{' '}
                <code>WHERE (updated_at, id) &gt; (:last_ts, :last_id)</code>. That uses an index seek in O(log N + page_size)
                with zero duplicate or skipped rows across concurrent inserts!
              </p>
            </>
          ),
        },
        {
          id: 'watermarking-and-visibility-gap',
          title: 'The Uncommitted Transaction Visibility Gap in Timestamp Polling',
          subtitle: 'Why WHERE updated_at > :watermark still misses rows committed slowly — and how lookback windows + CDC solve it.',
          tag: 'Edge Case',
          visual: (
            <CodeWalkthrough
              title="Safe Incremental SQL Extraction with Lookback Watermarking"
              filename="extract_orders_cursor.sql"
              language="sql"
              code={`-- Pitfall: Txn A starts at 10:00:00 (updated_at = 10:00:00), commits at 10:00:06.
-- Extractor polls at 10:00:02 and sees Txn B (10:00:02), advancing watermark!
-- Txn A is invisible at 10:00:02 and SKIPPED FOREVER at 10:05:00!

-- Fix 1: Safety lookback overlap (e.g. 15 min) + downstream idempotent dedup
SELECT order_id, user_id, amount_cents, updated_at
FROM olap_replica.orders
WHERE updated_at >= TIMESTAMP ':last_watermark' - INTERVAL '15 minutes'
  AND updated_at <  NOW() - INTERVAL '5 seconds'
  AND (updated_at, order_id) > (:cursor_ts, :cursor_id)
ORDER BY updated_at ASC, order_id ASC
LIMIT 10000;`}
              steps={[
                {
                  title: 'The MVCC Visibility Gap',
                  lines: [1, 2, 3],
                  tag: 'Concurrency Bug',
                  explanation:
                    'Because OLTP timestamps (created_at/updated_at) are often stamped when a transaction BEGINS rather than COMMITS, a long-running transaction becomes visible AFTER a newer transaction already advanced your polling watermark.',
                },
                {
                  title: 'Lookback Overlap + Upper Safety Margin',
                  lines: [8, 9],
                  tag: 'Mitigation',
                  explanation:
                    'Rewinding the start bound by 15 minutes (paired with idempotent Bronze/Silver deduplication by order_id + updated_at) and stopping 5 seconds behind NOW() catches late-committing transactions. (Note: polling still misses hard DELETEs unless soft-deleted or using WAL CDC!)',
                },
              ]}
            />
          ),
          terms: ['watermark', 'MVCC visibility gap', 'hard deletes', 'lookback window'],
          notes: (
            <Callout kind="invariant" title="Three Fatal Flaws of Timestamp-Polling Ingestion">
              Even with keyset cursors and lookback windows, SQL timestamp polling: (1) misses <strong>hard{' '}
              <code>DELETE</code>s</strong> completely, (2) misses intermediate state transitions (e.g.,{' '}
              <code>CREATED → PAID → REFUNDED</code> within 1 polling interval collapses into only <code>REFUNDED</code>),
              and (3) puts read load on the OLTP database. Log-based CDC (Section 3.1.2) eliminates all three.
            </Callout>
          ),
        },
      ],
    },
    {
      id: 'dual-write-outbox-and-debezium',
      number: '3.1.2',
      title: 'The Dual-Write Problem: Transactional Outbox vs. Debezium WAL CDC',
      depth: 'internals',
      summary:
        'Prove why writing to a DB and Kafka separately fails under partial crashes, compare Outbox vs. Debezium pgoutput/binlog internals, and diagnose WAL slot bloat.',
      prerequisites: ['Section 3.1.1 (Polling Flaws)'],
      terms: ['Dual-Write Problem', 'Transactional Outbox', 'Debezium', 'pgoutput', 'replication slot', 'confirmed_flush_lsn', 'REPLICA IDENTITY', 'TOAST', 'DBLog'],
      slides: [
        {
          id: 'dual-write-sequence-failure',
          title: 'The Dual-Write Problem: Why Two Separate Commits Always Diverge',
          subtitle: 'Without distributed 2PC (which tanks OLTP availability), writing to Postgres AND Kafka creates silent data loss or phantom events.',
          tag: 'Formal Problem',
          visual: (
            <SequenceDiagram
              title="Two Failure Modes When App Writes DB + Kafka Directly"
              actors={[
                { id: 'app', label: 'Checkout App', sublabel: 'Stateless Pod' },
                { id: 'db', label: 'Postgres OLTP', sublabel: 'orders table' },
                { id: 'kafka', label: 'Kafka Broker', sublabel: 'orders.events' },
              ]}
              steps={[
                {
                  from: 'app',
                  to: 'db',
                  label: '1a. COMMIT INSERT order #501',
                  detail: 'App commits order #501 to Postgres first. Customer sees "Order Confirmed".',
                },
                {
                  from: 'app',
                  to: 'kafka',
                  label: '2a. producer.send(#501) → TIMEOUT / OOM!',
                  kind: 'fault',
                  detail: 'Pod is OOMKilled or Kafka rejects due to network partition. Order #501 exists in DB forever, ZERO event in Kafka → permanent silent data loss!',
                },
                {
                  from: 'app',
                  to: 'kafka',
                  label: '1b. Reverse order: Kafka ACKed first (#502)',
                  detail: 'To avoid losing events, app publishes #502 to Kafka before committing DB.',
                },
                {
                  from: 'app',
                  to: 'db',
                  label: '2b. DB Deadlock / Rollback (#502)!',
                  kind: 'fault',
                  detail: 'Postgres aborts the transaction (insufficient inventory), yet #502 is already in Kafka! Downstream billing/warehouse processes a phantom order!',
                },
              ]}
            />
          ),
          terms: ['Dual-Write Problem', 'phantom event', 'silent data loss'],
          notes: (
            <>
              <p>
                Follow the sequence diagram top to bottom as two separate failure stories. In the top half (steps 1a and
                2a), the Checkout App commits order <code>#501</code> to Postgres first, then crashes or times out
                before Kafka receives the event—leaving a confirmed order in the database that analytics and billing
                never hear about.
              </p>
              <p>
                In the bottom half (steps 1b and 2b), the developer reverses the order to publish to Kafka first—and now
                when Postgres rolls back order <code>#502</code> due to insufficient inventory, a phantom order already
                lives in Kafka! Neither ordering is atomic. <strong>Two-Phase Commit (2PC)</strong> across Postgres and
                Kafka adds heavy blocking coordinator locks and breaks whenever a broker restarts. The real fix is to
                commit to <strong>one</strong> durable ACID log (Postgres) and derive Kafka events asynchronously from
                that log.
              </p>
            </>
          ),
        },
        {
          id: 'outbox-vs-debezium-internals',
          title: 'Transactional Outbox vs. Debezium WAL Logical Decoding',
          subtitle: 'Compare explicit domain-event publishing (Outbox) with zero-code WAL capture (Debezium pgoutput / MySQL row binlog).',
          tag: 'CDC Internals',
          takeaway: 'Outbox decouples public event contracts from internal DB schemas; Debezium captures every row change with zero app-code edits and consistent watermarked snapshots.',
          visual: <OutboxVsDebeziumSvg />,
          terms: ['Transactional Outbox', 'Debezium', 'pgoutput', 'binlog', 'LSN', 'snapshot watermark'],
          notes: (
            <>
              <ul>
                <li>
                  <strong>Pattern A — Transactional Outbox:</strong> Inside one Postgres transaction, the service runs{' '}
                  <code>INSERT INTO orders ...; INSERT INTO outbox_events (event_id, topic, payload) ...; COMMIT;</code>.
                  Either both succeed or both roll back. A relay (or Debezium’s Outbox Event Router tailing{' '}
                  <code>outbox_events</code> via WAL!) publishes to Kafka with at-least-once guarantees.{' '}
                  <em>Superpower:</em> Internal DB refactoring never leaks private columns into Kafka because the outbox
                  payload uses your versioned Protobuf/Avro contract!
                </li>
                <li>
                  <strong>Pattern B — Debezium Log-Based CDC:</strong> Reads the database’s write-ahead log directly:
                  <ul>
                    <li>
                      <strong>PostgreSQL (<code>pgoutput</code>):</strong> Uses a logical replication slot. Postgres
                      decodes WAL records in memory, buffers uncommitted transactions, and emits only committed{' '}
                      <code>INSERT/UPDATE/DELETE</code> tuples in commit order once <code>COMMIT</code> LSN is reached.
                      Debezium periodically flushes <code>confirmed_flush_lsn</code> back to Postgres so Postgres can
                      recycle older WAL segments.
                    </li>
                    <li>
                      <strong>MySQL (<code>BINLOG_FORMAT=ROW</code> + GTID):</strong> Streams row-level before/after
                      images (never <code>STATEMENT</code> format, which breaks non-deterministic <code>NOW()</code>/<code>UUID()</code>!).
                    </li>
                    <li>
                      <strong>Consistent Snapshot + WAL Handoff (DBLog Watermarking):</strong> How do you backfill 1 TB
                      of existing rows without locking writes? Debezium reads chunks via <code>SELECT</code> interleaved
                      with synthetic low/high watermark writes into a signaling table on the WAL stream — reconciling
                      any overlapping concurrent updates deterministically without table locks.
                    </li>
                  </ul>
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'DBLog: A Watermark Based Change-Data-Capture Framework',
              authors: 'Andreas Andreakis & Ioannis Papapanagiotou (Netflix)',
              year: 2019,
              note: 'Introduced lock-free watermark-based interleaving of historical snapshots and live CDC log streams (adopted in Debezium incremental snapshots).',
            },
          ],
        },
        {
          id: 'cdc-production-failure-modes',
          title: 'Four Real-World CDC Production Traps (and Exact Fixes)',
          subtitle: 'Deploying CDC without these guards routinely causes primary database outages or missing column values.',
          tag: 'Failure Modes',
          fragments: 1,
          takeaway: 'Monitor replication slot WAL retention relentlessly, configure REPLICA IDENTITY / TOAST handling intentionally, and gate DDL migrations.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Abandoned Slot → Primary Disk Full Outage
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    If a Debezium connector crashes or a staging slot is left behind,{' '}
                    <code>confirmed_flush_lsn</code> freezes. Postgres refuses to delete WAL segments forever, filling
                    the primary’s NVMe volume to 100% and halting all OLTP writes!
                    <br />
                    <strong>Fix:</strong> Set <code>max_slot_wal_keep_size</code> (Postgres 13+) + page on{' '}
                    <code>pg_wal_lsn_diff(pg_current_wal_lsn(), confirmed_flush_lsn)</code>.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Missing Before-Images &amp; Unchanged TOAST Columns
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Under Postgres <code>REPLICA IDENTITY DEFAULT</code>, <code>UPDATE</code> WAL records omit{' '}
                    <code>before</code> row values AND omit large unchanged <code>TOAST</code>ed JSON/text columns
                    (emitting Debezium’s placeholder <code>__debezium_unavailable_value</code>!).
                    <br />
                    <strong>Fix:</strong> Use <code>REPLICA IDENTITY FULL</code> only when downstream truly needs full{' '}
                    <code>before</code> images (note 2× WAL volume), or store self-contained events in an Outbox table.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['max_slot_wal_keep_size', 'REPLICA IDENTITY FULL', 'TOAST', 'confirmed_flush_lsn'],
          notes: (
            <>
              <p>
                Read both panels carefully because they represent two subtle production traps in PostgreSQL log-based CDC
                (where <strong>LSN</strong> = Log Sequence Number, the byte offset in the WAL, and{' '}
                <strong>TOAST</strong> = Postgres’s out-of-line storage for large columns &gt;2 KB):
              </p>
              <p>
                On the left, when a Debezium replication slot stalls, <code>confirmed_flush_lsn</code> freezes—and
                Postgres refuses to delete any newer WAL segments, eventually filling the primary’s disk. On the right,
                updating only <code>status</code> under <code>REPLICA IDENTITY DEFAULT</code> causes Postgres to omit
                unchanged TOASTed JSON blobs from the WAL update record. Also beware <strong>heartbeats on low-traffic
                databases</strong>: if your Postgres cluster has 10 databases and Debezium monitors a quiet database
                while another busy database generates gigabytes of WAL, <code>confirmed_flush_lsn</code> on the quiet
                database won’t advance unless Debezium emits periodic <code>heartbeat.interval.ms</code> writes so
                Postgres can reclaim shared WAL!
              </p>
            </>
          ),
        },
        {
          id: 'check-cdc-and-outbox',
          title: 'Retrieval Check: Dual-Write, Postgres Replication Slots & TOAST',
          subtitle: 'Diagnose a production primary outage and a missing-field bug in Debezium CDC.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A team enables Debezium PostgreSQL CDC (pgoutput) on a 4 TB primary database. Two weeks later: (1) a staging Debezium connector is turned off for testing, and 36 hours later the production Postgres primary crashes with 'No space left on device' in pg_wal; (2) meanwhile, consumers reading UPDATE events from orders.payload_json see '__debezium_unavailable_value' whenever only orders.status was updated."
              prompt="What caused BOTH issues, and what are the exact fixes?"
              options={[
                {
                  id: 'a',
                  label: 'Postgres ran out of disk because Debezium copied the 4 TB table into pg_wal; fix by deleting pg_wal manually and switching to OFFSET polling',
                  detail: 'Logical decoding duplicates the entire heap into WAL',
                },
                {
                  id: 'b',
                  label: 'Issue 1: The inactive replication slot pinned confirmed_flush_lsn and prevented WAL recycling (fix: drop unused slots + set max_slot_wal_keep_size). Issue 2: Postgres REPLICA IDENTITY DEFAULT omits unchanged TOASTed columns from WAL UPDATE records (fix: REPLICA IDENTITY FULL or Outbox pattern)',
                  detail: 'Inactive slots retain all subsequent WAL; unchanged >2KB TOAST columns require REPLICA IDENTITY FULL to appear in WAL updates',
                },
                {
                  id: 'c',
                  label: 'Issue 1: Kafka sent backpressure packets that filled Postgres RAM. Issue 2: Avro dropped JSON strings over 1 KB',
                  detail: 'Avro truncates long JSON strings automatically',
                },
                {
                  id: 'd',
                  label: 'Issue 1: Vacuum froze the slot. Issue 2: Switch MySQL binlog to STATEMENT mode',
                  detail: 'STATEMENT mode captures full before/after TOAST values',
                },
              ]}
              correctId="b"
              explanation="In PostgreSQL, a replication slot guarantees WAL is retained until confirmed_flush_lsn advances; turning off a staging connector without dropping its slot forces the primary to retain all subsequent WAL until disk fills up (mitigate with max_slot_wal_keep_size + LSN lag alerts). Meanwhile, under REPLICA IDENTITY DEFAULT, Postgres omits unchanged out-of-line TOAST values (>~2 KB) from WAL UPDATE records, causing Debezium to emit __debezium_unavailable_value unless REPLICA IDENTITY FULL is set or an Outbox table is used."
            />
          ),
          terms: ['replication slot', 'max_slot_wal_keep_size', 'REPLICA IDENTITY FULL', 'TOAST'],
          notes: (
            <p>
              Now that CDC or Outbox reliably emits events without dual-write divergence, Topic 3.2 examines the event
              backbone itself: <strong>Kafka and Redpanda internals, KRaft, Tiered/Diskless storage, and Share Groups</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
