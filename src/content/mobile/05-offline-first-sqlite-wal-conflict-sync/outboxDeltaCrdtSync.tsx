import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { OfflineOutboxCrdtSyncLab } from './labs/OfflineOutboxCrdtSyncLab';

export const outboxDeltaCrdtSyncTopic: Topic = {
  id: 'outbox-delta-crdt-sync',
  number: '5.2',
  title: 'Outbox Queues, Delta Sync & Conflict Resolution',
  summary:
    'Durable idempotent outbox queues, monotonic delta cursors, why wall-clock LWW loses edits, causal ordering with vector clocks and HLCs, CRDT semilattice laws, and an interactive multi-device sync lab.',
  status: 'ready',
  sections: [
    {
      id: 'outbox-delta-sync',
      number: '5.2.1',
      title: 'Optimistic Writes, Idempotent Outbox & Delta Sync',
      depth: 'concept',
      summary:
        'Step-by-step sync protocol combining durable client queues, server deduplication keys, tombstones for deletes, and incremental cursor pulls.',
      terms: ['Outbox Queue', 'Idempotency Key', 'Delta Sync', 'Cursor', 'Tombstone', 'Exponential Backoff'],
      slides: [
        {
          id: 'outbox-primer',
          title: 'The At-Least-Once Sync Problem',
          subtitle: 'Flaky networks guarantee duplicate uploads — your protocol must tolerate them',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Requests Duplicate on Mobile</div>
                <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.55 }}>
                  Your phone uploads <em>&ldquo;Transfer $20&rdquo;</em> or <em>&ldquo;Add item to cart&rdquo;</em>. The server commits the change and replies <code>200 OK</code> — but the user walks into an elevator and the reply packet drops. The phone assumes failure and retries. Without deduplication, the action executes <strong>twice</strong>!
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Sync Protocol Vocabulary Primer</div>
                  <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.81rem' }}><strong>Outbox Queue:</strong> A local SQLite table of unsynced mutations persisted in order until acknowledged by the server.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Idempotency Key:</strong> A client-generated UUID (<code>op_id</code>) attached to each mutation so retries apply at most once.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Delta Sync (Cursor):</strong> Pulling only rows changed since <code>seq &gt; last_cursor</code> instead of re-downloading the entire DB.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Tombstone:</strong> A soft-delete marker (<code>deleted_at</code>) so offline devices learn a row was deleted instead of resurrecting it.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Two classic rookie mistakes kill mobile sync engines: (1) omitting idempotency keys (causing duplicate rows or double charges on retry), and (2) using hard SQL <code>DELETE</code> on the server (so offline devices pulling deltas never learn the record disappeared and leave ghost rows forever).
            </p>
          ),
        },
        {
          id: 'outbox-seq',
          title: 'Push-Then-Pull Sync Cycle',
          subtitle: 'Interactive step-through of one full offline-to-online reconciliation round',
          tag: 'Protocol',
          visual: (
            <SequenceDiagram
              title="Idempotent Push + Delta Pull Sequence"
              actors={[
                { id: 'ui', label: 'App UI', sublabel: 'Main thread' },
                { id: 'db', label: 'SQLite WAL', sublabel: 'notes + outbox' },
                { id: 'sync', label: 'Sync Worker', sublabel: 'Backoff loop' },
                { id: 'srv', label: 'Cloud API', sublabel: 'Seq log + dedup' },
              ]}
              steps={[
                { from: 'ui', to: 'db', label: 'BEGIN; UPDATE + INSERT outbox; COMMIT', detail: 'Atomic local write updates the note and appends op_id=uuid-42 to outbox.', cost: '1 ms' },
                { from: 'sync', to: 'srv', label: 'POST /sync/push (op_id=uuid-42)', detail: 'Network returns; worker sends queued batch with client UUIDs.', cost: '120 ms' },
                { from: 'srv', to: 'srv', label: 'Deduplicate & assign seq=105', detail: 'Checks processed_ops(op_id); commits change and increments global monotonic seq.', cost: '4 ms' },
                { from: 'srv', to: 'sync', label: '200 OK (acked: [uuid-42], seq=105)', detail: 'Server confirms durability. Even if this reply drops, retry hits processed_ops and stays safe.', kind: 'return' },
                { from: 'sync', to: 'db', label: 'DELETE outbox WHERE op_id=uuid-42', detail: 'Only deletes the acked op. Newly typed edits stay queued safely.', cost: '0.5 ms' },
                { from: 'sync', to: 'srv', label: 'GET /sync/pull?since=101', detail: 'Requests all server changes (including other devices) strictly after local cursor 101.', cost: '95 ms' },
                { from: 'srv', to: 'sync', label: 'Deltas [102..106] + cursor=106', detail: 'Returns compact change feed including tombstones for deleted rows.', kind: 'return' },
                { from: 'sync', to: 'db', label: 'Apply deltas + UPDATE sync_state=106', detail: 'Committed atomically so UI observes consistent snapshot.', cost: '2 ms' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Why push before pull?</strong> If you pull first, incoming server revisions can momentarily overwrite the user&apos;s unsent local edit on-screen (a jarring flicker called <em>read-your-writes regression</em>). Always push local mutations (or overlay pending outbox items when rendering pulled state) and advance the cursor atomically inside the same transaction that writes the pulled rows.
            </p>
          ),
        },
        {
          id: 'delta-worked-example',
          title: 'Worked Example: Delta Pull with Tombstones',
          subtitle: 'Hand-tracing how a device at cursor 101 catches up without downloading 10,000 rows',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Server Change Log (device cursor = 101)</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>seq</th>
                    <th>row_id</th>
                    <th>op</th>
                    <th>Payload / Tombstone</th>
                    <th>Sent to device?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="mono">100</td><td className="mono">n-7</td><td>upsert</td><td>&ldquo;Old draft&rdquo;</td><td style={{ color: 'var(--text-faint)' }}>No (≤ 101)</td></tr>
                  <tr><td className="mono">101</td><td className="mono">n-8</td><td>upsert</td><td>&ldquo;Flight info&rdquo;</td><td style={{ color: 'var(--text-faint)' }}>No (≤ 101)</td></tr>
                  <tr className="state-trace-row changed"><td className="mono">102</td><td className="mono">n-8</td><td>upsert</td><td>&ldquo;Flight info (Gate B4)&rdquo;</td><td style={{ color: 'var(--ok)' }}>Yes</td></tr>
                  <tr className="state-trace-row fault"><td className="mono">103</td><td className="mono">n-7</td><td>delete</td><td><code>deleted_at=17358...</code></td><td style={{ color: 'var(--ok)' }}>Yes (tombstone!)</td></tr>
                  <tr className="state-trace-row changed"><td className="mono">104</td><td className="mono">n-9</td><td>upsert</td><td>&ldquo;Hotel address&rdquo;</td><td style={{ color: 'var(--ok)' }}>Yes</td></tr>
                </tbody>
              </table>
              <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                Device receives <strong>3 rows</strong> instead of 10,000, removes <code>n-7</code> locally due to the tombstone, and sets <code>last_cursor = 104</code>. Notice why <strong>server-assigned monotonic <code>seq</code></strong> beats timestamp cursors: two writes in the same millisecond or clock skew on server replicas never skip rows!
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Important subtlety with <code>updated_at</code> cursors:</strong> On Postgres/MySQL, transaction B can receive an earlier timestamp than transaction A yet commit <em>after</em> A. If a mobile client pulls at the gap, it permanently skips transaction B! Use a committed monotonic sequence/change-log cursor (or Postgres logical replication slot / high-watermark transaction ID) instead.
            </p>
          ),
        },
        {
          id: 'outbox-sql-schema',
          title: 'Durable Outbox & Sync Cursor SQL Schema',
          subtitle: 'Minimal production schema preventing duplicate sends and partial cursor updates',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Transactional Outbox + Sync Metadata"
              filename="outbox_schema.sql"
              language="sql"
              code={`CREATE TABLE outbox (
  op_id       TEXT PRIMARY KEY,        -- client UUID (idempotency key)
  entity_type TEXT NOT NULL,           -- e.g. 'note', 'task'
  entity_id   TEXT NOT NULL,
  op_kind     TEXT NOT NULL,           -- 'upsert' | 'delete'
  payload     TEXT NOT NULL,           -- JSON delta patch
  base_rev    INTEGER NOT NULL,        -- revision device edited from
  attempts    INTEGER NOT NULL DEFAULT 0,
  next_try_ms INTEGER NOT NULL DEFAULT 0,
  created_at  INTEGER NOT NULL
);

CREATE INDEX idx_outbox_ready ON outbox(next_try_ms, created_at);

CREATE TABLE sync_state (
  stream_name TEXT PRIMARY KEY,
  last_cursor INTEGER NOT NULL DEFAULT 0
);`}
              steps={[
                { title: 'Client UUID Primary Key', lines: [2], explanation: 'Guarantees a single logical edit has one stable idempotency key across crashes, app restarts, and network retries.', tag: 'IDEMPOTENCY' },
                { title: 'Base Revision Tracking', lines: [7], explanation: 'Recording base_rev lets the server immediately detect whether another device modified the row in between (optimistic concurrency).', tag: 'CONFLICTS' },
                { title: 'Backoff Scheduling Index', lines: [8, 9, 13], explanation: 'Exponential backoff with jitter sets next_try_ms so a flaky server outage never triggers a tight retry storm.', tag: 'RESILIENCE' },
                { title: 'Per-Stream Cursor', lines: [15, 18], explanation: 'Keeping cursors in SQLite ensures they commit in the exact same transaction as the pulled delta rows.', tag: 'ATOMICITY' },
              ]}
            />
          ),
          notes: (
            <p>
              Also add a <strong>poison-pill guard</strong>: if a malformed mutation fails with HTTP <code>400</code> or <code>422</code>, do <em>not</em> retry forever and block the entire FIFO outbox! Quarantine the entry to a dead-letter state and surface a recoverable banner so valid edits behind it continue syncing.
            </p>
          ),
        },
        {
          id: 'outbox-check',
          title: 'Retrieval Check: Cursor Pitfalls',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why do production mobile sync backends prefer a monotonic change-log sequence number over WHERE updated_at > :client_ts for delta pulls?"
              options={[
                { id: 'a', label: 'SQLite cannot parse ISO-8601 date strings in WHERE clauses' },
                { id: 'b', label: 'Sequence numbers automatically encrypt data at rest like SQLCipher' },
                { id: 'c', label: 'Concurrent transactions or clock skew can commit an older updated_at after a client already pulled past it, permanently skipping that row' },
                { id: 'd', label: 'Timestamps disable cellular HTTP/2 header compression' },
              ]}
              correctId="c"
              explanation="Wall-clock updated_at timestamps can arrive out of commit order across concurrent DB transactions or skewed servers. If a client advances its cursor past a still-uncommitted timestamp, it silently misses that row forever."
            />
          ),
          notes: (
            <p>
              Also keep tombstones for longer than your maximum offline device TTL (e.g. 90 days). If a tablet returns offline after 120 days (older than the oldest retained cursor), the server responds <code>410 Gone (Resync Required)</code> and the client cleanly executes a full snapshot download.
            </p>
          ),
        },
      ],
    },
    {
      id: 'lww-vector-clocks',
      number: '5.2.2',
      title: 'LWW, Clock Skew & Vector Clocks',
      depth: 'mechanism',
      summary:
        'Why device wall-clock Last-Write-Wins silently drops user edits, and how Hybrid Logical Clocks and Vector Clocks distinguish true causality from concurrency.',
      terms: ['LWW', 'Clock Skew', 'Vector Clock', 'Happens-Before', 'Concurrent', 'HLC'],
      slides: [
        {
          id: 'vc-primer',
          title: 'The Wall-Clock Trap in Last-Write-Wins (LWW)',
          subtitle: 'Phones lie about what time it is — by minutes, hours, or manual time-zone changes',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why LWW Drops Real User Work</div>
                <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.55 }}>
                  Suppose <strong>Alice&apos;s phone</strong> (clock accurate: <code>10:05</code>) writes &ldquo;Final Draft&rdquo; <em>five minutes after</em> <strong>Bob&apos;s tablet</strong> (clock fast by +15m: reads <code>10:15</code>) wrote &ldquo;Old Draft&rdquo;. Under wall-clock LWW, <code>10:15 &gt; 10:05</code>, so Bob&apos;s stale edit <strong>silently erases</strong> Alice&apos;s newer work!
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Clock Vocabulary Primer</div>
                  <div className="lab-grid-3" style={{ gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.8rem' }}><strong>LWW:</strong> Pick whichever edit carries the larger timestamp and discard the other. Simple, lossy.</div>
                    <div style={{ fontSize: '0.8rem' }}><strong>Vector Clock:</strong> One integer counter per replica, e.g. <code>[A:2, B:1]</code>, capturing exact causal ancestry.</div>
                    <div style={{ fontSize: '0.8rem' }}><strong>HLC (Hybrid Logical Clock):</strong> Combines physical time + logical counter so timestamps stay monotonic even under skew.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Wall clocks on mobile devices drift continuously due to battery-saver NTP suspension, manual travel clock tweaks, or bad cell-tower NITZ time broadcasts. Never rely on raw client <code>Date.now()</code> to prove one edit happened after another.
            </p>
          ),
        },
        {
          id: 'vc-rules',
          title: 'Comparing Two Vector Clocks',
          subtitle: 'Formal happens-before rule with every symbol defined inline',
          tag: 'Formal Rule',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box-title">Partial Order on Vector Clocks</div>
              <MathFormula
                display
                tex="V_1 \prec V_2 \iff \bigl(\forall i,\; V_1[i] \le V_2[i]\bigr) \;\land\; \bigl(\exists j,\; V_1[j] < V_2[j]\bigr)"
              />
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div>• <strong><MathFormula tex="V_1, V_2" />:</strong> Vector clocks — arrays of counters indexed by device ID <MathFormula tex="i" /> (number of edits seen from device <MathFormula tex="i" />).</div>
                <div>• <strong><MathFormula tex="V_1 \prec V_2" /> (&ldquo;happened-before&rdquo;):</strong> Every entry of <MathFormula tex="V_1" /> is ≤ <MathFormula tex="V_2" /> and at least one is strictly smaller. Safe to auto-overwrite <MathFormula tex="V_1" /> with <MathFormula tex="V_2" />!</div>
                <div>• <strong>Concurrent (<MathFormula tex="V_1 \parallel V_2" />):</strong> Neither <MathFormula tex="V_1 \prec V_2" /> nor <MathFormula tex="V_2 \prec V_1" />. Both edits diverged offline — must merge or surface conflict!</div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of a vector clock as a &ldquo;receipt of everything this device had already seen when it made this edit.&rdquo; If Device B&apos;s vector is strictly ≥ Device A&apos;s in every slot, B literally saw A&apos;s edit before editing — no conflict! If A has a higher A-slot and B has a higher B-slot, they worked in parallel without seeing each other.
            </p>
          ),
        },
        {
          id: 'vc-worked-trace',
          title: 'Worked Trace: Detecting a True Offline Conflict',
          subtitle: 'Step through Device A and Device B counters as they edit offline and sync',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="Two-Device Vector Clock Trace"
              columns={['Replica / Field', 'Clock / Value', 'Change']}
              steps={[
                { label: 'Initial Sync', summary: 'Both devices start at identical revision [0,0].', state: { 'Device A': '[0,0] "Checklist"', 'Device B': '[0,0] "Checklist"', 'Relation': 'equal' }, status: 'normal' },
                { label: 'A edits offline', summary: 'A increments slot A → [1,0].', state: { 'Device A': '[1,0] "Q4 Plan"', 'Device B': '[0,0] "Checklist"', 'Relation': 'B ≺ A (A newer)' }, status: 'normal' },
                { label: 'B edits offline', summary: 'B has NOT seen A; increments slot B → [0,1].', state: { 'Device A': '[1,0] "Q4 Plan"', 'Device B': '[0,1] "Beta Plan"', 'Relation': '[1,0] ∥ [0,1] CONFLICT!' }, status: 'fault' },
                { label: 'Merge & Resolve', summary: 'Neither dominates! Merge keeps both texts and takes element-wise max [1,1].', state: { 'Device A': '[1,1] "Q4 / Beta"', 'Device B': '[1,1] "Q4 / Beta"', 'Relation': 'converged' }, status: 'ok' },
              ]}
            />
          ),
          notes: (
            <p>
              Because vector clocks track <em>causality</em> rather than wall time, Device B&apos;s +15 minute skewed clock has <strong>zero effect</strong> on detecting the conflict!
            </p>
          ),
        },
        {
          id: 'vc-metadata-cost',
          title: 'Derivation: Vector Clock Size vs. Mobile Fleet Scale',
          subtitle: 'Why you scope vector clocks per document or use server-side version vectors',
          tag: 'Bounds',
          visual: (
            <Derivation
              title="Metadata Growth for N Replicas"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Per-record vector clock size',
                  tex: 'S_{\\text{vc}} = N \\cdot b_{\\text{entry}}',
                  note: 'N = total distinct writer device IDs that touched the record; b_entry = bytes per (actorId, counter) pair (~16–24 B).',
                },
                {
                  label: 'Single-user personal notes (N = 4 devices)',
                  tex: 'S_{\\text{vc}} = 4 \\times 20\\text{ B} = 80\\text{ B/note}',
                  note: 'Tiny! Easily fits inside every SQLite row with negligible overhead.',
                },
                {
                  label: 'Public document with 100,000 ephemeral editors',
                  tex: 'S_{\\text{vc}} = 10^5 \\times 20\\text{ B} = 2\\text{ MB per row metadata!}',
                  note: 'Explodes! Production systems replace client-per-row vectors with server-serialized sequence numbers or Dotted Version Vectors (DVV) that prune retired actors.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This bound explains why large-scale mobile apps (WhatsApp, Linear, Notion) use <strong>field-level LWW backed by Hybrid Logical Clocks</strong> or a <strong>central server sequencer</strong> for standard structured records, reserving full replica-indexed version vectors strictly for bounded groups or peer-to-peer documents.
            </p>
          ),
        },
      ],
    },
    {
      id: 'crdts-on-mobile',
      number: '5.2.3',
      title: 'CRDTs on Mobile: G-Counter, OR-Set & RGA Text',
      depth: 'internals',
      summary:
        'Conflict-Free Replicated Data Types mathematically guarantee convergence without a central coordinator — plus the memory cost of tombstones.',
      terms: ['CRDT', 'Join-Semilattice', 'G-Counter', 'OR-Set', 'RGA', 'Delta-State CRDT'],
      slides: [
        {
          id: 'crdt-laws',
          title: 'The Three Laws That Guarantee Convergence',
          subtitle: 'Any merge operator satisfying these laws converges regardless of packet loss or reordering',
          tag: 'Primer',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box-title">Join-Semilattice Merge Laws (operator ⊔)</div>
              <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', marginBottom: '0.25rem' }}>1. Commutative</div>
                  <MathFormula display tex="a \sqcup b = b \sqcup a" />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Sync order doesn&apos;t matter: A then B equals B then A.</div>
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', marginBottom: '0.25rem' }}>2. Associative</div>
                  <MathFormula display tex="(a \sqcup b) \sqcup c = a \sqcup (b \sqcup c)" />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Batching/grouping doesn&apos;t matter across relays.</div>
                </div>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', marginBottom: '0.25rem' }}>3. Idempotent</div>
                  <MathFormula display tex="a \sqcup a = a" />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Duplicate packets on flaky 5G are harmless!</div>
                </div>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <strong>Variables:</strong> <MathFormula tex="a, b, c" /> are replica states (e.g. G-Counter vectors or OR-Set dot maps); <MathFormula tex="\sqcup" /> is the deterministic merge function (e.g. element-wise <code>max</code> or set union).
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of plain integer <code>max(x, y)</code>: it&apos;s commutative, associative, and idempotent! A <strong>G-Counter</strong> (grow-only counter) simply maintains one slot per device and merges by taking element-wise <code>max</code>. The total count is the sum of all slots — offline increments from 50 devices can merge in any order and always yield the exact sum.
            </p>
          ),
        },
        {
          id: 'crdt-orset-worked',
          title: 'Worked Example: Add-Wins OR-Set (Tags & Carts)',
          subtitle: 'Why removing #release while another device re-adds it keeps the new tag alive',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Observed-Remove Set Using Unique Dots (device-seq)</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Step</th>
                    <th>Device A Dots</th>
                    <th>Device B Dots</th>
                    <th>Visible Tags</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Start (synced)</td>
                    <td className="mono">{`{release: init-0}`}</td>
                    <td className="mono">{`{release: init-0}`}</td>
                    <td className="mono">[release]</td>
                  </tr>
                  <tr>
                    <td>A removes <code>release</code> (observes <code>init-0</code>)</td>
                    <td className="mono">{`{}`} (tombstone <code>init-0</code>)</td>
                    <td className="mono">{`{release: init-0}`}</td>
                    <td>A: <code>[]</code>, B: <code>[release]</code></td>
                  </tr>
                  <tr>
                    <td>B concurrently adds <code>release</code> (new dot!)</td>
                    <td className="mono">{`{}`} (tombstone <code>init-0</code>)</td>
                    <td className="mono">{`{release: init-0, B-1}`}</td>
                    <td>A: <code>[]</code>, B: <code>[release]</code></td>
                  </tr>
                  <tr className="state-trace-row changed">
                    <td><strong>Merge (Union minus observed tombstones)</strong></td>
                    <td className="mono" colSpan={2}>{`{release: B-1}`} (<code>init-0</code> removed, <code>B-1</code> survived!)</td>
                    <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>[release] (Add-Wins!)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Plain LWW-Element-Set struggles with add/remove races when clocks skew. An <strong>Observed-Remove Set (OR-Set)</strong> tags every add with a globally unique <em>dot</em> (<code>device-counter</code>). A remove only cancels dots that device had <em>already observed</em> — so B&apos;s unseen concurrent add dot <code>B-1</code> survives!
            </p>
          ),
        },
        {
          id: 'crdt-memory-chart',
          title: 'State Size & Delta-State CRDT Compression',
          subtitle: 'Why naïve text CRDTs bloat RAM without run-length encoding (Yjs / Automerge)',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Typical Storage Size for 10,000-Character Edited Doc (KB)"
              defaultScale="log"
              items={[
                { label: 'Plain UTF-8 text', sublabel: 'No history or conflict metadata', value: 10, displayValue: '10 KB', tone: 'ok' },
                { label: 'Yjs / Automerge (RLE compressed)', sublabel: 'Run-length encoded blocks + vector summary', value: 38, displayValue: '38 KB', tone: 'teal' },
                { label: 'Compressed JSON diff snapshots', sublabel: 'Periodic server compaction', value: 65, displayValue: '65 KB', tone: 'accent' },
                { label: 'Naïve RGA CRDT (uncompressed)', sublabel: '1 struct + tombstone per keystroke', value: 1450, displayValue: '1,450 KB', tone: 'danger' },
              ]}
              footnote="Naïve CRDTs retain deleted characters forever as tombstones (100+ B per keystroke). Modern engines merge adjacent keystrokes into contiguous spans."
            />
          ),
          notes: (
            <p>
              For mobile apps, shipping a 1.5 MB binary blob per note over cellular would wreck both RAM and data caps. Modern production libraries (<strong>Yjs</strong>, <strong>Automerge v2+</strong>, <strong>Loro</strong>) use columnar run-length encoding and <strong>delta-state CRDTs</strong> so devices exchange only newly produced causal blocks rather than full state snapshots.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sync-lab-triage',
      number: '5.2.4',
      title: 'Interactive Outbox & CRDT Sync Lab + Staff Triage',
      depth: 'sota',
      summary:
        'Hands-on two-device sync simulator comparing LWW clock skew, Vector Clock field merge, and OR-Set CRDTs, plus a Staff triage checklist.',
      terms: ['Clock Skew Test', 'Idempotency Dedup', 'Poison Pill', 'Backpressure'],
      slides: [
        {
          id: 'sync-interactive-lab',
          title: 'Lab: Two-Device Offline Sync & Conflict Resolution',
          subtitle: 'Edit A & B offline with +15 min skew, toggle strategies, and simulate mid-sync crashes',
          tag: 'Interactive Lab',
          visual: <OfflineOutboxCrdtSyncLab />,
          notes: (
            <p>
              <strong>Recommended experiments:</strong> (1) Stay on <em>LWW (Wall Clock)</em> with B skew +15m, edit title on B then A, go Online and sync B then A — watch A&apos;s newer edit get silently dropped! (2) Switch to <em>Vector Clock + Field Merge</em> and repeat to see causal detection preserve both titles. (3) Click <strong>Crash Retry</strong> after syncing to verify server idempotency deduplication. (4) Switch to <em>CRDT OR-Set</em>, remove <code>#release</code> on A while adding it on B (or toggle tags) to observe add-wins dot survival.
            </p>
          ),
        },
        {
          id: 'sync-staff-triage',
          title: 'Staff Production Triage Playbook',
          subtitle: 'What breaks first at 1M+ offline-capable mobile devices',
          tag: 'Production',
          visual: (
            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">1. Thundering Herd After Outage</div>
                <p style={{ fontSize: '0.81rem', margin: 0, lineHeight: 1.5 }}>
                  When your API recovers from a 10-minute outage, 500k phones retry their outbox simultaneously. <strong>Fix:</strong> Full jitter exponential backoff (<code>rand(0, min(cap, base * 2^attempt))</code>) + HTTP <code>Retry-After</code> headers.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">2. Head-of-Line Poison Pill</div>
                <p style={{ fontSize: '0.81rem', margin: 0, lineHeight: 1.5 }}>
                  One bad mutation failing validation (HTTP 422) freezes an entire FIFO outbox forever. <strong>Fix:</strong> Retry only <code>5xx</code>/network/<code>429</code>; move permanent <code>4xx</code> errors to a quarantine queue and notify the user.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">3. Schema Migration on Old Apps</div>
                <p style={{ fontSize: '0.81rem', margin: 0, lineHeight: 1.5 }}>
                  Users stay on v2.1 for months while v3.0 is live. <strong>Fix:</strong> Additive-only sync payloads, forward-compatible unknown-field tolerance, and explicit <code>schema_version</code> negotiation on pull.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">4. Stuck WAL / Storage Quota</div>
                <p style={{ fontSize: '0.81rem', margin: 0, lineHeight: 1.5 }}>
                  Track <code>db_size_mb</code>, <code>wal_size_mb</code>, and <code>oldest_outbox_age_s</code> in telemetry. Alert immediately if p99 <code>wal_size_mb &gt; 32 MB</code> or outbox age exceeds 24 hours on online devices.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Always instrument your sync engine like a distributed queue: measure push latency, pull delta size, conflict rate per 1,000 edits, duplicate/idempotency hit rate, and oldest unsynced outbox age. Those five numbers tell you almost everything about client data-loss risk.
            </p>
          ),
        },
        {
          id: 'sync-final-check',
          title: 'Retrieval Check: OR-Set & Backoff',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Device A removes tag #release (having observed dot init-0). Offline at the same time, Device B adds #release with new unique dot B-1. Under an OR-Set CRDT, what is the converged tag state after both devices sync?"
              options={[
                { id: 'a', label: 'The tag is removed because Device A has a later wall-clock timestamp' },
                { id: 'b', label: 'The tag stays empty until a human manually resolves the conflict' },
                { id: 'c', label: 'The server rejects both mutations with HTTP 409 Conflict' },
                { id: 'd', label: 'The tag #release stays present because dot B-1 was not observed or tombstoned by Device A' },
              ]}
              correctId="d"
              explanation="An OR-Set (Observed-Remove Set) gives add-wins semantics: Device A's remove cancels only the dots it knew about (init-0), leaving Device B's concurrent dot B-1 intact."
            />
          ),
          notes: (
            <p>
              Think through why add-wins feels intuitive for collaborative mobile apps: if Alice deletes an old checklist item offline while Bob concurrently updates or re-adds it, users almost always prefer seeing the newly added item rather than silently losing Bob&apos;s edit.
            </p>
          ),
        },
      ],
    },
  ],
};
