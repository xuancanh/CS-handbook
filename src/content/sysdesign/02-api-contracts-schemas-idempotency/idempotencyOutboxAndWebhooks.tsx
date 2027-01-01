import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { SchemaEvolutionIdempotencyLab } from './labs/SchemaEvolutionIdempotencyLab';

function OutboxCdcPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Transactional Outbox and Debezium Change Data Capture pipeline from ACID database commit through Write-Ahead Log and Kafka to an idempotent consumer"
    >
      <defs>
        <marker id="outbox-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="outbox-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Node 1: App + ACID DB */}
      <rect x="16" y="68" width="176" height="104" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="104" y="92" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1. Single ACID Tx
      </text>
      <rect x="28" y="103" width="152" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="104" y="119" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        INSERT INTO orders
      </text>
      <rect x="28" y="133" width="152" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="104" y="149" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        INSERT outbox_events
      </text>

      {/* Node 2: WAL */}
      <rect x="238" y="68" width="152" height="104" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="314" y="94" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        2. Postgres WAL
      </text>
      <text x="314" y="114" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Logical Replication
      </text>
      <text x="314" y="132" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--teal)">
        pgoutput slot
      </text>
      <text x="314" y="154" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Zero DB polling load
      </text>

      {/* Node 3: Debezium + Kafka */}
      <rect x="436" y="68" width="170" height="104" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="521" y="94" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        3. Debezium → Kafka
      </text>
      <text x="521" y="114" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Outbox Event Router
      </text>
      <text x="521" y="132" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        Partition key: agg_id
      </text>
      <text x="521" y="154" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        At-least-once delivery
      </text>

      {/* Node 4: Idempotent Consumer */}
      <rect x="652" y="68" width="172" height="104" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="738" y="94" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        4. Consumer + Dedup
      </text>
      <rect x="664" y="105" width="148" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="738" y="121" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        processed_events (PK)
      </text>
      <text x="738" y="149" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        ON CONFLICT DO NOTHING
      </text>

      {/* Connectors at y=120 */}
      <line x1="192" y1="120" x2="232" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#outbox-arr-acc)" />
      <line x1="390" y1="120" x2="430" y2="120" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#outbox-arr-ok)" />
      <line x1="606" y1="120" x2="646" y2="120" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#outbox-arr-ok)" />

      {/* Edge-label pills routed ABOVE (y=36) and BELOW (y=184) connectors, completely clear of node boxes */}
      <rect x="148" y="34" width="134" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="215" y="48" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        fsync commit
      </text>

      <rect x="342" y="184" width="142" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="413" y="198" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        sub-10ms CDC tail
      </text>

      <rect x="556" y="34" width="144" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="628" y="48" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        event_id (UUID)
      </text>

      {/* Bottom Invariant Banner */}
      <rect x="16" y="220" width="808" height="34" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="241" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        No 2PC across DB &amp; Kafka needed: Atomic Outbox Commit + WAL CDC + Idempotent Consumer = Effectively-Once State
      </text>
    </svg>
  );
}

export const idempotencyOutboxAndWebhooksTopic: Topic = {
  id: 'idempotency-outbox-webhooks',
  number: '3.2',
  title: 'Idempotency State Machines, Transactional Outbox & Webhooks',
  summary:
    'Turn unreliable at-least-once network retries into safe side effects using Stripe-style Idempotency-Key leases, eliminate dual-write split-brain with Transactional Outbox + Debezium CDC, and harden outbound webhooks with HMAC signatures and Dead Letter Queues.',
  status: 'ready',
  sections: [
    {
      id: 'at-least-once-idempotency',
      number: '3.2.1',
      title: 'Network Ambiguity & Stripe-Style Idempotency-Key State Machines',
      depth: 'concept',
      summary:
        'See why ambiguous response timeouts make retries mandatory—and dangerous without an atomic Idempotency-Key lease, parameter-hash guard, and response cache.',
      prerequisites: ['Section 3.1.3 (Zero-Downtime Database Migrations: Expand–Contract DDL)'],
      terms: ['Idempotency', 'Idempotency-Key', 'Atomic Lease', 'Recovery Point'],
      slides: [
        {
          id: 'idempotency-primer-and-vocabulary',
          title: 'Why Double-Clicks and Dropped Packets Cause Double Charges',
          subtitle:
            'Motivating idempotency with a $50 checkout example and plain-English network retry vocabulary',
          tag: 'Concept · Motivation & Primer',
          fragments: 2,
          takeaway:
            'Retrying a failed network request is safe only when the server records a unique Idempotency-Key so repeat attempts return the first result instead of running the side effect again.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.75rem 0.95rem' }}>
                <div className="panel-box-title">Plain-English Network &amp; Retry Vocabulary</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>At-Least-Once Delivery:</strong> Retrying failed requests guarantees the server receives
                  your action <em>one or more times</em>—never zero, sometimes twice.{' '}
                  <strong>Idempotency:</strong> Running an operation twice leaves the exact same system state as running
                  it once. <strong>Idempotency-Key:</strong> A client-generated request header identifying one unique
                  user intent. <strong>HTTP POST vs. GET / PUT:</strong> <code>GET</code> (read) and <code>PUT</code>{' '}
                  (overwrite at ID) are naturally idempotent; <code>POST</code> (create a charge) is <em>not</em>.{' '}
                  <strong>TCP Timeout:</strong> Client timer expiring while waiting for a reply over Transmission Control
                  Protocol (TCP) without knowing if the server ran the action.{' '}
                  <strong>UUID (Universally Unique Identifier):</strong> A 128-bit random ID (e.g.,{' '}
                  <code>k-9f3a...</code>) generated once per button click.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Concrete $50 Double-Click / Wi-Fi Drop
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Alice taps <strong>Pay $50</strong> on her phone. Attempt 1 reaches the server and charges{' '}
                      <code>$50</code>, then her elevator Wi-Fi drops before the <code>200 OK</code> reaches her app.
                      Her app hits a TCP timeout and retries <code>POST /charges</code>—without an{' '}
                      <code>Idempotency-Key</code>, Alice is charged <strong>$100 ($50 + $50)</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. How One UUID Fixes Both Double-Clicks &amp; Retries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When Alice clicks <strong>Pay $50</strong>, the UI creates one UUID{' '}
                      <code>Idempotency-Key: k-9f3a</code> and disables/reuses it across every network retry. Attempt 1
                      commits charge <code>ch_1</code> ($50) and saves the response under <code>k-9f3a</code>; Attempt 2
                      sees <code>k-9f3a</code> already completed and returns <code>ch_1</code> ($50 total)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the $50 payment example before diving into the sequence diagram and database state machine:
              </p>
              <ul>
                <li>
                  <strong>Why HTTP POST is dangerous under retries (Card 1):</strong> Reading a profile (<code>GET</code>)
                  or setting a flag to <code>true</code> (<code>PUT</code>) can safely execute twice. Creating a
                  financial charge (<code>POST /v1/charges</code>) appends a brand-new side effect every time it runs.
                  Yet mobile SDKs and load balancers must retry on <code>TCP timeout</code> or <code>503</code> to give
                  users reliability—creating a tension between <em>at-least-once delivery</em> and{' '}
                  <em>at-most-once billing</em>.
                </li>
                <li>
                  <strong>Why the UUID belongs to the user action, not the retry loop (Card 2):</strong> Generating one
                  UUID (<code>k-9f3a</code>) when Alice presses &quot;Pay&quot; ensures that whether her app retries 3
                  times after Wi-Fi drops or a flaky load balancer replays the request, the server recognizes every retry
                  as the exact same logical $50 payment.
                </li>
              </ul>
            </>
          ),
          terms: ['Idempotency', 'Idempotency-Key'],
        },
        {
          id: 'at-least-once-idempotency-problem',
          title: 'The Ambiguous Timeout Problem: Why Retries Cause Double Charges',
          subtitle:
            'A client cannot distinguish "request lost before server" from "server committed, Hypertext Transfer Protocol (HTTP) response lost on wire"',
          tag: 'Concept · Network Ambiguity',
          takeaway:
            'In asynchronous networks, client timeouts force at-least-once retries; without server-side Idempotency-Keys, non-idempotent POST endpoints execute side effects twice.',
          visual: (
            <SequenceDiagram
              title="Success Lost on the Wire: Why POST /v1/charges Needs an Idempotency-Key"
              actors={[
                { id: 'client', label: 'Mobile / API Client', sublabel: '2000 ms timeout' },
                { id: 'api', label: 'Payments API', sublabel: 'Stateless pod' },
                { id: 'db', label: 'ACID Ledger DB', sublabel: 'PostgreSQL' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'api',
                  label: 'POST /v1/charges ($50)',
                  detail:
                    'Client generates a Universally Unique Identifier (UUID) once before the first attempt and sends header Idempotency-Key: k-9f3a.',
                },
                {
                  from: 'api',
                  to: 'db',
                  label: 'BEGIN; INSERT charge ($50); COMMIT',
                  detail:
                    'Atomicity, Consistency, Isolation, Durability (ACID) transaction commits the $50 charge cleanly inside the database.',
                  cost: '45 ms',
                },
                {
                  from: 'api',
                  to: 'client',
                  label: '200 OK {charge_id: ch_1}',
                  detail:
                    'Network packet drops or gateway resets TCP connection at 2001 ms—client sees SocketTimeoutException, NOT 200 OK!',
                  kind: 'fault',
                  cost: 'DROPPED',
                },
                {
                  from: 'client',
                  to: 'api',
                  label: 'RETRY POST /v1/charges (same key k-9f3a)',
                  detail:
                    'Without Idempotency-Key deduplication, the server creates a second $50 charge (ch_2). With an Idempotency-Key cache, it returns the exact cached 200 OK for ch_1!',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace all four arrows of the sequence diagram from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Client → Payments API):</strong> Before issuing any network call, the client generates
                  a single UUID (<code>k-9f3a</code>) and attaches it as <code>Idempotency-Key: k-9f3a</code> on{' '}
                  <code>POST /v1/charges ($50)</code>.
                </li>
                <li>
                  <strong>Step 2 (Payments API → ACID Ledger DB, 45 ms):</strong> The server opens an ACID transaction
                  in PostgreSQL and durably commits the <code>$50</code> charge (<code>ch_1</code>). From the server’s
                  perspective, the payment succeeded.
                </li>
                <li>
                  <strong>Step 3 (Payments API → Client, DROPPED at 2001 ms):</strong> The <code>200 OK</code> packet
                  is dropped or a gateway resets the TCP socket right past the client’s 2000 ms timeout. The client sees
                  only a <code>SocketTimeoutException</code>—it has no way to tell whether the server never received the
                  request or already committed it!
                </li>
                <li>
                  <strong>Step 4 (Retry with same key <code>k-9f3a</code>):</strong> The client’s retry policy re-sends{' '}
                  <code>POST /v1/charges</code> with the <em>same</em> <code>k-9f3a</code>. Without server-side
                  deduplication, a naive API creates <code>ch_2</code> and charges $100; with an{' '}
                  <code>Idempotency-Key</code> store, the API intercepts <code>k-9f3a</code> and replays the exact
                  cached <code>200 OK {`{charge_id: ch_1}`}</code>.
                </li>
              </ol>
              <Callout kind="pitfall" title="Never Generate the Idempotency-Key Inside the Retry Loop">
                A classic client bug is calling <code>uuid.v4()</code> <em>inside</em> the retry function rather than
                once when the user clicks "Pay"—giving each retry a fresh key and silently bypassing server
                deduplication!
              </Callout>
            </>
          ),
          terms: ['Idempotency', 'Idempotency-Key'],
        },
        {
          id: 'stripe-idempotency-state-machine',
          title: 'Inside Stripe-Style Idempotency: Atomic Leases, Hash Guards & Replay',
          subtitle:
            'Tracing the database row state machine across concurrent retries, payload tampering, crashes, and completion',
          tag: 'Concept · State Machine',
          takeaway:
            'Back Idempotency-Keys with an ACID database unique constraint—storing request_hash, status (IN_PROGRESS | COMPLETED), recovery_point, and cached response—not a volatile best-effort Redis cache.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                <div className="panel-box-title">State-Machine Mechanisms &amp; Status Codes</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>ACID (Atomicity, Consistency, Isolation, Durability):</strong> All-or-nothing database commit
                  guarantees. <strong>ON CONFLICT DO NOTHING:</strong> Atomic PostgreSQL insert clause—Request 1 wins the
                  row while concurrent racers get 0 inserted rows. <strong>SHA-256:</strong> 256-bit cryptographic
                  fingerprint of the request body. <strong>409 Conflict:</strong> Tells a concurrent retry to back off
                  while Request 1 is still running. <strong>422 Unprocessable Entity:</strong> Rejects reusing an old key
                  with a different payload. <strong>O(1):</strong> Constant-time primary-key lookup returning the cached
                  response without calling the card processor.
                </p>
              </div>
              <StateTrace
                title="PostgreSQL idempotency_keys Row Lifecycle (Key = k-9f3a, User = u_42)"
                columns={['Column / State', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: '1. Atomic Lease Acquire',
                    status: 'normal',
                    summary:
                      'Req 1 runs INSERT INTO idempotency_keys ... ON CONFLICT DO NOTHING and wins the unique (user_id, key) lease.',
                    state: {
                      status: 'IN_PROGRESS',
                      request_hash: 'sha256(amount=50,cur=USD)',
                      recovery_point: 'STARTED',
                      response_code: 'NULL',
                      locked_at: '2026-12-25T23:00:01Z',
                    },
                  },
                  {
                    label: '2. Concurrent Retry (409)',
                    status: 'fault',
                    summary:
                      'Retry 2 arrives at t+2s while Req 1 is still calling Stripe/Visa. ON CONFLICT hits status=IN_PROGRESS → return 409 Conflict + Retry-After: 2.',
                    state: {
                      status: 'IN_PROGRESS (CONCURRENT GUARD)',
                      request_hash: 'sha256(amount=50,cur=USD)',
                      recovery_point: 'CHARGE_SUBMITTED',
                      response_code: '409 Conflict (ephemeral)',
                      locked_at: '2026-12-25T23:00:01Z',
                    },
                  },
                  {
                    label: '3. Tampered Body (422)',
                    status: 'fault',
                    summary:
                      'If a buggy client reuses k-9f3a with amount=999, stored request_hash != incoming hash → immediately reject 422 Unprocessable Entity.',
                    state: {
                      status: 'HASH_MISMATCH_REJECT',
                      request_hash: 'expected sha256(50) != sha256(999)',
                      recovery_point: 'UNCHANGED',
                      response_code: '422 Unprocessable Entity',
                      locked_at: '2026-12-25T23:00:01Z',
                    },
                  },
                  {
                    label: '4. Atomic Commit & Cache',
                    status: 'ok',
                    summary:
                      'Req 1 finishes and updates the row in the same ACID transaction as the local ledger write, caching status 200 and JSON body.',
                    state: {
                      status: 'COMPLETED',
                      request_hash: 'sha256(amount=50,cur=USD)',
                      recovery_point: 'FINISHED',
                      response_code: '200 OK {id: "ch_1"}',
                      locked_at: 'NULL (released)',
                    },
                  },
                  {
                    label: '5. Late Retry Replay',
                    status: 'ok',
                    summary:
                      'Retry 3 arrives hours later (within 24h Time-To-Live): reads COMPLETED row and returns cached 200 OK in O(1) without touching the card processor.',
                    state: {
                      status: 'COMPLETED (REPLAYED)',
                      request_hash: 'sha256(amount=50,cur=USD)',
                      recovery_point: 'FINISHED',
                      response_code: '200 OK {id: "ch_1"}',
                      locked_at: 'NULL (TTL 24h)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all five states of the <code>idempotency_keys</code> row lifecycle:
              </p>
              <ol>
                <li>
                  <strong>State 1 (Atomic Lease Acquire):</strong> Request 1 inserts{' '}
                  <code>(u_42, k-9f3a, IN_PROGRESS, sha256(50))</code> with <code>ON CONFLICT DO NOTHING</code>. The
                  unique constraint guarantees only one worker ever wins the lease.
                </li>
                <li>
                  <strong>State 2 (Concurrent Retry → 409 Conflict):</strong> Retry 2 arrives at <code>t+2s</code> while
                  Request 1 is mid-flight. Seeing <code>status = IN_PROGRESS</code>, the API refuses to launch a second
                  charge and returns an ephemeral <code>409 Conflict</code> with <code>Retry-After: 2</code>.
                </li>
                <li>
                  <strong>State 3 (Tampered Body → 422 Unprocessable Entity):</strong> If a buggy client accidentally
                  reuses <code>k-9f3a</code> for <code>amount=999</code>, the stored SHA-256 hash mismatches and the
                  server rejects it with <code>422</code> instead of silently returning the old <code>$50</code> receipt.
                </li>
                <li>
                  <strong>State 4 (Atomic Commit &amp; Cache):</strong> Request 1 commits the local ledger write and
                  sets <code>status = COMPLETED</code> + cached <code>200 OK</code> in one ACID transaction.
                </li>
                <li>
                  <strong>State 5 (Late Retry Replay):</strong> Hours later (within the 24h TTL), Retry 3 looks up the
                  primary key in <code>O(1)</code> and replays the exact cached <code>200 OK</code>.
                </li>
              </ol>
              <p>
                Notice Brandur Leach’s two production subtleties: (a) <strong>never hold one long DB transaction across
                external HTTP calls</strong> (acquire the lease in 2 ms, call Visa/PayPal outside the transaction, then
                advance <code>recovery_point</code> in short discrete commits); (b) use a{' '}
                <strong>stale lock reaper (<code>locked_at</code>)</strong> so if a pod gets OOM-killed mid-flight, a
                retry after 60 s can reclaim the lease and resume from <code>recovery_point</code>.
              </p>
            </>
          ),
          terms: ['Atomic Lease', 'Recovery Point'],
          references: [
            {
              label: 'Designing Robust and Predictable APIs with Idempotency',
              authors: 'Leach, B.',
              venue: 'Stripe Engineering Blog',
              year: 2017,
            },
          ],
        },
      ],
    },
    {
      id: 'dual-write-outbox-cdc',
      number: '3.2.2',
      title: 'Dual-Write Failures, Transactional Outbox & Debezium CDC',
      depth: 'mechanism',
      summary:
        'Eliminate split-brain between relational databases and message brokers using single-transaction Outbox writes, Write-Ahead Log (WAL) Change Data Capture (CDC), and consumer-side deduplication.',
      prerequisites: ['Section 3.2.1 (Idempotency-Keys)'],
      terms: [
        'Dual-Write Problem',
        'Transactional Outbox',
        'Change Data Capture (CDC)',
        'Write-Ahead Log (WAL)',
      ],
      slides: [
        {
          id: 'dual-write-race-hazard',
          title: 'The Dual-Write Trap: Why DB + Kafka Cannot Be Atomic Without an Outbox',
          subtitle:
            'Commit-then-publish loses events on crash; publish-then-commit leaks phantom events on rollback; Two-Phase Commit (2PC) kills throughput',
          tag: 'Mechanism · Split-Brain Hazard',
          takeaway:
            'Updating two independent storage systems (PostgreSQL + Kafka) sequentially always has a crash/reorder window—and cross-system Two-Phase Commit (2PC) couples availability to both coordinators.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                <div className="panel-box-title">Dual-Write &amp; Crash Vocabulary</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Dual-Write:</strong> Having an app write directly to two separate storage systems (e.g.,
                  PostgreSQL and Kafka) in sequence without a shared commit. <strong>OLTP (Online Transaction Processing):</strong>{' '}
                  Live user-facing database workloads. <strong>OOM (Out of Memory):</strong> Operating system killing a
                  server process abruptly when it exceeds its RAM limit. <strong>2PC (Two-Phase Commit):</strong>{' '}
                  Distributed locking protocol (prepare → commit) that blocks both systems if the coordinator pauses.
                </p>
              </div>
              <SequenceDiagram
                title="Two Symmetric Failure Modes of Naive Dual-Write (Orders DB + Kafka)"
                actors={[
                  { id: 'app', label: 'Order Service', sublabel: 'Application pod' },
                  { id: 'pg', label: 'PostgreSQL', sublabel: 'OLTP primary' },
                  { id: 'kafka', label: 'Kafka Broker', sublabel: 'Event log' },
                ]}
                steps={[
                  {
                    from: 'app',
                    to: 'pg',
                    label: 'Case A: COMMIT order #881',
                    detail:
                      'Order #881 is durably committed to PostgreSQL Online Transaction Processing (OLTP) storage.',
                  },
                  {
                    from: 'app',
                    to: 'kafka',
                    label: 'Case A: Pod OOM / Network timeout BEFORE Kafka ack',
                    detail:
                      'SILENT LOST EVENT: The order exists in Postgres, yet billing/fulfillment never learns about #881!',
                    kind: 'fault',
                  },
                  {
                    from: 'app',
                    to: 'kafka',
                    label: 'Case B (Reversed): Publish OrderCreated #882 first',
                    detail:
                      'An engineer reverses the order: publish to Kafka inside the DB transaction before COMMIT.',
                  },
                  {
                    from: 'app',
                    to: 'pg',
                    label: 'Case B: DB COMMIT fails (serialization conflict / deadlock)',
                    detail:
                      'PHANTOM EVENT: Downstream warehouse ships item #882 even though the DB rolled back the order!',
                    kind: 'fault',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both symmetric failure modes in the sequence diagram to see why ordering two separate writes
                can never make them atomic:
              </p>
              <ol>
                <li>
                  <strong>Case A — Commit DB first, then publish to Kafka (Order #881):</strong> PostgreSQL commits
                  order <code>#881</code>, then the pod hits an Out of Memory (OOM) kill or network timeout before Kafka
                  acknowledges the message. Result: <strong>silent lost event</strong>—the customer sees order{' '}
                  <code>#881</code> confirmed, while fulfillment never ships it.
                </li>
                <li>
                  <strong>Case B — Publish to Kafka first, then commit DB (Order #882):</strong> Reversing the order
                  publishes <code>OrderCreated #882</code> while the DB transaction is still open, and then the DB{' '}
                  <code>COMMIT</code> aborts on a deadlock or serialization conflict. Result: <strong>phantom event</strong>
                  —the warehouse ships item <code>#882</code> even though no order exists in Postgres!
                </li>
              </ol>
              <p>
                Why not just run XA / <strong>Two-Phase Commit (2PC)</strong> across PostgreSQL and Kafka? First, Kafka
                does not participate in XA 2PC with external relational databases; second, even where XA exists, blocking
                2PC holds database locks across network round-trips to an external broker—halving tail availability and
                stalling whenever the coordinator pauses.
              </p>
            </>
          ),
          terms: ['Dual-Write Problem'],
          references: [
            {
              label: 'Microservices Patterns (Ch. 3: Transactional Outbox)',
              authors: 'Richardson, C.',
              venue: 'Manning Publications',
              year: 2018,
            },
          ],
        },
        {
          id: 'transactional-outbox-debezium-cdc',
          title: 'Transactional Outbox + Debezium Change Data Capture (CDC): Single-WAL Atomicity',
          subtitle:
            'Turning the database’s own Write-Ahead Log (WAL) into a durable, zero-polling event stream',
          tag: 'Mechanism · Outbox + CDC',
          fragments: 2,
          takeaway:
            'Write domain rows and outbox_events in one ACID transaction, stream commits via Debezium Change Data Capture (CDC) from the Write-Ahead Log (WAL), and deduplicate at consumers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                <div className="panel-box-title">WAL &amp; CDC Internals Vocabulary</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>WAL (Write-Ahead Log):</strong> Sequential append-only disk log where PostgreSQL records every
                  committed change before updating table pages. <strong>fsync:</strong> Operating system flush ensuring
                  WAL bytes survive power loss. <strong>CDC (Change Data Capture):</strong> Reading committed row changes
                  from the WAL stream instead of polling tables. <strong>pgoutput:</strong> PostgreSQL’s built-in
                  logical replication decoder plugin used by Debezium. <strong>LSN (Log Sequence Number):</strong>{' '}
                  Monotonic byte offset tracking Debezium’s exact position in the WAL.
                </p>
              </div>
              <OutboxCdcPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why WAL-Tailing CDC Beats Polling</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Polling <code>SELECT ... FOR UPDATE SKIP LOCKED</code> every 100 ms burns Primary CPU, creates
                      table bloat from frequent <code>DELETE</code>s, and adds latency. <strong>Debezium CDC</strong>{' '}
                      streams PostgreSQL’s <code>pgoutput</code> replication slot directly from sequential{' '}
                      <strong>Write-Ahead Log (WAL)</strong> bytes with sub-10 ms lag.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Consumers MUST Still Deduplicate
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If Debezium publishes event <code>e_77</code> to Kafka and crashes <em>before</em> flushing its
                      WAL Log Sequence Number (LSN) offset, it replays <code>e_77</code> upon restart. Outbox + CDC is{' '}
                      <strong>at-least-once</strong>—consumer <code>processed_events</code> closes the loop to{' '}
                      <strong>effectively-once</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across all four stages of the Transactional Outbox + CDC pipeline in the SVG:
              </p>
              <ol>
                <li>
                  <strong>Stage 1 — Single ACID Tx:</strong> The app writes both <code>INSERT INTO orders</code> and{' '}
                  <code>INSERT INTO outbox_events</code> inside one local PostgreSQL transaction, committed via a
                  single <code>fsync commit</code>. If the pod crashes right after commit, both rows already live
                  together in the WAL.
                </li>
                <li>
                  <strong>Stage 2 — Postgres WAL (<code>pgoutput</code> slot):</strong> PostgreSQL streams committed
                  outbox inserts directly from sequential WAL bytes with zero polling load on table indexes.
                </li>
                <li>
                  <strong>Stage 3 — Debezium → Kafka (sub-10 ms CDC tail):</strong> Debezium’s Outbox Event Router
                  publishes each event keyed by <code>agg_id</code> (preserving per-order ordering) with an{' '}
                  <code>event_id</code> (UUID) under at-least-once delivery.
                </li>
                <li>
                  <strong>Stage 4 — Consumer + Dedup:</strong> Downstream consumers insert <code>event_id</code> into{' '}
                  <code>processed_events (PK)</code> using <code>ON CONFLICT DO NOTHING</code> inside their own DB
                  transaction, turning at-least-once replays (such as Debezium restarting before flushing its LSN) into
                  effectively-once state.
                </li>
              </ol>
              <p>
                Storage tip: because Debezium captures the <code>INSERT</code> directly from the WAL, you can delete or
                partition-drop old <code>outbox_events</code> rows cleanly without blocking CDC or causing vacuum bloat.
              </p>
            </>
          ),
          terms: ['Transactional Outbox', 'Change Data Capture (CDC)', 'Write-Ahead Log (WAL)'],
          references: [
            {
              label: 'Designing Data-Driven Applications (Ch. 11: Stream Processing & CDC)',
              authors: 'Kleppmann, M.',
              venue: 'O’Reilly Media',
              year: 2017,
            },
            {
              label: 'Debezium Outbox Event Router Architecture',
              authors: 'Debezium / Red Hat',
              venue: 'debezium.io Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'outbox-atomic-sql-walkthrough',
          title: 'End-to-End SQL: Atomic Outbox Producer + Idempotent Consumer',
          subtitle:
            'Combining Idempotency-Keys, domain mutation, Outbox insertion, and consumer deduplication in ACID SQL',
          tag: 'Mechanism · SQL Pattern',
          takeaway:
            'Producer atomically writes domain + outbox_events + idempotency_keys; Consumer atomically inserts processed_events(event_id) ON CONFLICT DO NOTHING before applying state changes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                <div className="panel-box-title">SQL Pattern Primer &amp; Worked Replay Trace</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>RPC (Remote Procedure Call):</strong> Network call to an external service or broker—kept{' '}
                  <em>outside</em> the database transaction so locks never stall.{' '}
                  <strong>CTE (Common Table Expression):</strong> A temporary named subquery (<code>WITH dedup AS (...)</code>).{' '}
                  <strong>Trace for <code>event_id = e_77</code>, <code>qty = 2</code>:</strong> On delivery #1,{' '}
                  <code>INSERT INTO processed_events</code> inserts <code>e_77</code> and <code>RETURNING 1</code>{' '}
                  yields <strong>1 row</strong> → <code>UPDATE inventory</code> adds <code>+2</code> once. On duplicate
                  delivery #2, <code>ON CONFLICT DO NOTHING</code> inserts <strong>0 rows</strong> →{' '}
                  <code>dedup</code> is empty → <code>UPDATE inventory ... FROM dedup</code> touches <strong>0 rows</strong>!
                </p>
              </div>
              <CodeWalkthrough
                title="Producer Outbox Transaction + Consumer Idempotent Deduplication"
                filename="outbox_and_consumer.sql"
                language="sql"
                code={`-- PRODUCER: Single ACID transaction (no external broker RPC inside!)
BEGIN;
  INSERT INTO orders (order_id, user_id, total_cents)
  VALUES ($1, $2, $3);

  INSERT INTO outbox_events (event_id, aggregate_id, event_type, payload)
  VALUES ($4, $1, 'OrderCreated', $5);

  UPDATE idempotency_keys
  SET status = 'COMPLETED', response_code = 201, response_body = $6
  WHERE user_id = $2 AND idem_key = $7;
COMMIT;

-- CONSUMER: At-least-once safe handler (atomic PostgreSQL inbox CTE)
BEGIN;
  WITH dedup AS (
    INSERT INTO processed_events (event_id) VALUES ($event_id)
    ON CONFLICT (event_id) DO NOTHING
    RETURNING 1
  )
  UPDATE inventory AS inv
  SET reserved = inv.reserved + $qty
  FROM dedup
  WHERE inv.sku = $sku;
COMMIT;`}
                steps={[
                  {
                    title: '1. Atomic Domain + Outbox + Idempotency Commit',
                    lines: [1, 2, 3, 4, 6, 7, 9, 10, 11, 12],
                    tag: 'Producer ACID',
                    explanation:
                      'All three writes share one local PostgreSQL WAL commit: either the order, outbox event, and cached HTTP response all exist, or none do. No external Kafka I/O occurs inside this transaction.',
                  },
                  {
                    title: '2. Partitioning Key = aggregate_id',
                    lines: [6, 7],
                    tag: 'Ordering',
                    explanation:
                      'Debezium routes outbox_events to Kafka using aggregate_id ($1 = order_id) as the partition key, preserving per-order causal ordering (OrderCreated before OrderCancelled).',
                  },
                  {
                    title: '3. Atomic Consumer Deduplication CTE',
                    lines: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
                    tag: 'Consumer Inbox',
                    explanation:
                      'Wrapping INSERT ... ON CONFLICT DO NOTHING RETURNING 1 inside a WITH dedup Common Table Expression (CTE) ensures duplicate Kafka/CDC deliveries yield 0 rows in dedup—so UPDATE inventory ... FROM dedup is a guaranteed no-op even if executed verbatim!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Step through both halves of <code>outbox_and_consumer.sql</code> to see how local database ACID replaces
                distributed Two-Phase Commit (2PC):
              </p>
              <ol>
                <li>
                  <strong>Producer Step (Lines 1–12):</strong> One <code>BEGIN ... COMMIT</code> atomically records the
                  order, inserts the outbox event, and marks the <code>idempotency_keys</code> row{' '}
                  <code>COMPLETED</code> with the cached HTTP 201 response—with zero external broker RPC calls inside the
                  transaction.
                </li>
                <li>
                  <strong>Ordering Step (Lines 6–7):</strong> Using <code>aggregate_id</code> (the <code>order_id</code>)
                  as the Kafka partition key keeps all events for a given order strictly ordered.
                </li>
                <li>
                  <strong>Consumer CTE Step (Lines 14–25):</strong> The <code>WITH dedup AS (...)</code> Common Table
                  Expression attempts to insert <code>event_id</code> first. On the initial delivery, <code>dedup</code>{' '}
                  emits 1 row and joins with <code>inventory</code> to reserve stock; on any replay, <code>ON CONFLICT
                  DO NOTHING</code> emits 0 rows so the <code>UPDATE</code> becomes an automatic, race-free no-op!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-outbox-idempotency',
          title: 'Diagnostic Check: Idempotency Leases & Transactional Outbox CDC',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          takeaway:
            'In-flight duplicate retries must receive 409 Conflict rather than launching concurrent work, and Outbox + Debezium CDC still requires consumer-side deduplication for at-least-once restarts.',
          visual: (
            <CheckQuestion
              scenario="An order pipeline uses Postgres Idempotency-Keys + Transactional Outbox + Debezium CDC -> Kafka -> Billing Consumer. (1) A client retries POST /orders while Request 1 is still IN_PROGRESS. (2) Later, Debezium crashes after publishing OrderCreated to Kafka but before checkpointing its WAL offset."
              prompt="How must the API and Billing Consumer handle (1) the concurrent retry and (2) Debezium's restart replay?"
              options={[
                {
                  id: 'a',
                  label: 'API executes Request 2 in parallel; Billing relies on Kafka ordering to drop replays',
                  detail: 'Concurrent requests race harmlessly while partition keys delete duplicate events.',
                },
                {
                  id: 'b',
                  label: 'API caches 200 OK before COMMIT; Billing uses XA Two-Phase Commit with Kafka',
                  detail: 'Pre-caching avoids 409 errors and 2PC prevents Debezium from ever replaying WAL.',
                },
                {
                  id: 'c',
                  label: 'API returns 422 mismatch immediately; Billing polls outbox_events via SELECT',
                  detail: 'Concurrent keys trigger payload errors and consumers query producer DB directly.',
                },
                {
                  id: 'd',
                  label: 'API returns 409 Conflict while IN_PROGRESS; Billing dedupes event_id in DB',
                  detail: 'Active leases block concurrent runs and ON CONFLICT skips replayed CDC events.',
                },
              ]}
              correctId="d"
              explanation="When an Idempotency-Key row is still IN_PROGRESS, concurrent retries must be rejected with 409 Conflict (+ Retry-After) so two workers never execute the same side effect concurrently. Meanwhile, Debezium CDC provides at-least-once delivery (crashing before WAL offset checkpoint causes replay on restart), so Billing must atomically record event_id in a processed_events table (INSERT ... ON CONFLICT DO NOTHING) inside its own DB transaction."
            />
          ),
          notes: (
            <>
              <p>
                Break down all four choices against the two invariants of Section 3.2:
              </p>
              <ul>
                <li>
                  <strong>Option D (Correct):</strong> An active <code>IN_PROGRESS</code> lease blocks concurrent retries
                  with <code>409 Conflict</code>, and Billing’s <code>processed_events</code> table deduplicates
                  Debezium’s at-least-once WAL replay via <code>ON CONFLICT DO NOTHING</code>.
                </li>
                <li>
                  <strong>Why A, B, and C fail:</strong> Running Request 2 in parallel double-orders, and Kafka
                  partitioning orders messages rather than deduplicating them (A); caching <code>200 OK</code> before{' '}
                  <code>COMMIT</code> lies to clients on rollback, and Kafka doesn’t support XA 2PC with Postgres (B);
                  <code>422</code> is for payload-hash mismatches, not identical in-flight retries (C).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'webhooks-hmac-dlq-and-lab',
      number: '3.2.3',
      title: 'Resilient Webhooks, HMAC Security, DLQs & Interactive Lab',
      depth: 'sota',
      summary:
        'Secure outbound webhooks against spoofing and replay attacks using timestamped HMAC-SHA256 signatures, isolate poison pills with exponential backoff and Dead Letter Queues (DLQs), survey 2024–2026 SOTA tooling, and validate everything in the interactive POE lab.',
      prerequisites: ['Section 3.1.3 (Expand–Contract DDL)', 'Section 3.2.2 (Outbox + CDC)'],
      terms: [
        'Hash-based Message Authentication Code (HMAC)',
        'Dead Letter Queue (DLQ)',
        'Replay Attack Window',
        'Durable Execution',
      ],
      slides: [
        {
          id: 'webhooks-problem-and-vocabulary',
          title: 'Why Webhooks Get Spoofed, Replayed & Clogged by Poison Pills',
          subtitle:
            'Motivating receiver-side HMAC-SHA256 verification and sender-side Dead Letter Queues before diving into code',
          tag: 'SOTA · Motivation & Primer',
          fragments: 2,
          takeaway:
            'Webhooks invert the API call (server pushes to customer URLs), requiring cryptographic signatures + replay windows on receivers and per-tenant backoff + Dead Letter Queues on senders.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.75rem 0.95rem' }}>
                <div className="panel-box-title">Webhook, Security &amp; Reliability Vocabulary</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Webhook:</strong> An outbound HTTP <code>POST</code> notification sent from a provider’s
                  server to your server when an event occurs. <strong>HMAC-SHA256 (Hash-based Message Authentication
                  Code using SHA-256):</strong> A keyed cryptographic digest proving the sender owns the shared secret
                  and the body was not altered. <strong>Replay Attack Window:</strong> A short freshness cutoff (e.g.,{' '}
                  <code>300 s</code>) rejecting stolen valid webhooks re-sent later. <strong>Timing Side-Channel:</strong>{' '}
                  Measuring microsecond comparison delays in naive <code>==</code> checks to guess a signature byte by
                  byte. <strong>DLQ (Dead Letter Queue):</strong> Quarantine queue for repeatedly failing &ldquo;poison
                  pill&rdquo; deliveries. <strong>Protobuf / Avro:</strong> Schema-driven binary formats checked by
                  automated compatibility gates. <strong>Saga:</strong> A multi-step distributed workflow where each step
                  has idempotent retries or compensating rollbacks.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Receiver Threat: Forged &amp; Replayed POSTs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Any public <code>/webhooks/stripe</code> URL on the internet can be hit by anyone! Without{' '}
                      <code>HMAC-SHA256</code> verification, an attacker sends a fake <code>payment.succeeded</code>{' '}
                      payload to ship free orders; without a signed <code>Replay Attack Window</code>, they re-send one
                      captured legitimate webhook 10 times.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Sender Threat: Poison Pills Starving Tenants
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When Tenant A’s endpoint hangs for 30 seconds or returns <code>500</code> forever, retrying it
                      inline on a shared dispatch queue stalls Tenant B’s healthy webhooks. Per-tenant concurrency caps,
                      exponential backoff + jitter, and a <strong>Dead Letter Queue (DLQ)</strong> isolate failures
                      cleanly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Webhooks flip the normal client-server relationship: your platform acts as an HTTP client calling
                thousands of external customer URLs, while your customers expose public endpoints that must trust only
                genuine events from you.
              </p>
              <ul>
                <li>
                  <strong>Card 1 — Receiver Security Threats:</strong> Because webhook URLs are publicly reachable,
                  attackers attempt three attacks: (a) forging fake payloads, solved by <code>HMAC-SHA256</code> over
                  raw bytes; (b) replaying old captured requests, solved by signing the timestamp and rejecting anything
                  older than a 300-second <code>Replay Attack Window</code>; and (c) probing secret bytes via a{' '}
                  <code>Timing Side-Channel</code>, solved by constant-time comparison.
                </li>
                <li>
                  <strong>Card 2 — Sender Reliability Threats:</strong> A broken receiver acts as a &ldquo;poison
                  pill&rdquo; that blocks shared worker threads (head-of-line blocking). Moving failures to per-tenant
                  backoff + jitter queues and quarantining persistent failures in a <code>DLQ</code> keeps healthy
                  tenants flowing—while automated schema registries (<code>Protobuf / Avro</code>) and durable{' '}
                  <code>Saga</code> runners tie the whole chapter together.
                </li>
              </ul>
            </>
          ),
          terms: [
            'Hash-based Message Authentication Code (HMAC)',
            'Dead Letter Queue (DLQ)',
            'Replay Attack Window',
          ],
        },
        {
          id: 'webhooks-hmac-replay-dlq',
          title: 'Hardening Webhooks: Timestamped HMAC-SHA256, Jitter Backoff & Dead Letter Queues (DLQs)',
          subtitle:
            'Authenticating raw payload bytes with Hash-based Message Authentication Code (HMAC) + Secure Hash Algorithm 256-bit (SHA-256), stopping replays, and isolating poison pills',
          tag: 'SOTA · Webhook Delivery',
          takeaway:
            'Sign f"{timestamp}.{raw_body}" with HMAC-SHA256, verify with constant-time compare_digest inside a bounded timestamp window, retry with exponential backoff + jitter, and quarantine poison pills to a Dead Letter Queue (DLQ).',
          visual: (
            <CodeWalkthrough
              title="Production Webhook Verifier & Replay-Protected Signature Check"
              filename="verify_webhook.py"
              language="python"
              code={`import hmac, hashlib, time

def verify_webhook(secret: bytes, header_ts: int, sig_hex: str, raw_body: bytes) -> bool:
    # 1. Reject stale/future timestamps (5-minute replay window)
    if abs(time.time() - header_ts) > 300:
        return False

    # 2. Compute HMAC-SHA256 over "{timestamp}.{exact_raw_bytes}"
    signed_payload = f"{header_ts}.".encode("utf-8") + raw_body
    expected = hmac.new(secret, signed_payload, hashlib.sha256).hexdigest()

    # 3. Normalize hex case + constant-time comparison blocks timing-oracle guessing
    return hmac.compare_digest(expected, sig_hex.lower())`}
              steps={[
                {
                  title: '1. Enforce Bounded Replay Window',
                  lines: [4, 5, 6],
                  tag: 'Anti-Replay',
                  explanation:
                    'Without signing the timestamp inside the message, an attacker who captures one valid webhook over a compromised proxy could replay the exact HTTP POST forever. Rejecting timestamps > 300 s old bounds replay exposure.',
                },
                {
                  title: '2. Sign Exact Raw Bytes (Never Re-Serialized JSON)',
                  lines: [8, 9, 10],
                  tag: 'RFC 2104 HMAC',
                  explanation:
                    'Hash-based Message Authentication Code with Secure Hash Algorithm 256-bit (HMAC-SHA256) binds timestamp and raw_body together. Re-serializing parsed JSON alters whitespace/key order and breaks signature verification!',
                },
                {
                  title: '3. Constant-Time Equality Check',
                  lines: [12, 13],
                  tag: 'Timing Safety',
                  explanation:
                    'Standard == short-circuits on the first mismatched byte, leaking signature prefixes over microsecond timing side-channels. hmac.compare_digest scans all 64 hex bytes in constant time.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the three verification checks in <code>verify_webhook.py</code> and the two sender-side
                operational invariants:
              </p>
              <ol>
                <li>
                  <strong>Lines 4–6 (Bounded Replay Window):</strong> Rejecting any timestamp more than <code>300</code>{' '}
                  seconds away from wall clock ensures a stolen webhook cannot be replayed indefinitely.
                </li>
                <li>
                  <strong>Lines 8–10 (Exact Raw Bytes):</strong> Concatenating <code>header_ts</code> and{' '}
                  <code>raw_body</code> before hashing binds the timestamp to the exact wire payload—never parse and
                  re-dump JSON before checking the HMAC, because whitespace or key-order changes invalidate the digest.
                </li>
                <li>
                  <strong>Lines 12–13 (Constant-Time Compare):</strong> <code>hmac.compare_digest</code> prevents
                  timing-oracle byte guessing.
                </li>
              </ol>
              <ul>
                <li>
                  <strong>Poison pills blocking healthy tenants:</strong> Route failing deliveries to per-tenant
                  exponential backoff + full-jitter retry queues (e.g., 5s → 30s → 5m → 1h) with strict timeouts (5 s),
                  and quarantine persistent failures in a <strong>Dead Letter Queue (DLQ)</strong> with redrive tooling.
                </li>
                <li>
                  <strong>Dual-secret key rotation:</strong> Sign with both <code>v1_old</code> and <code>v1_new</code>{' '}
                  during a 24-hour overlap window so receivers can verify either signature before retiring the old key.
                </li>
              </ul>
            </>
          ),
          terms: [
            'Hash-based Message Authentication Code (HMAC)',
            'Dead Letter Queue (DLQ)',
            'Replay Attack Window',
          ],
          references: [
            {
              label: 'HMAC: Keyed-Hashing for Message Authentication',
              authors: 'Krawczyk, H., Bellare, M., & Canetti, R.',
              venue: 'IETF RFC 2104',
              year: 1997,
            },
          ],
        },
        {
          id: 'sota-contract-testing-durable-execution',
          title: 'State of the Art (2024–2026): Schema Registries, Online DDL & Durable Execution',
          subtitle:
            'How modern platforms automate contract checks, shadow-table migrations, and multi-step idempotent workflows',
          tag: 'SOTA · Modern Platform Stack',
          fragments: 3,
          takeaway:
            'Production teams replace manual review with automated Buf/Schema-Registry breaking-change gates, shadow-table online DDL (gh-ost/Vitess), and Durable Execution engines (Temporal/Restate).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Automated Compatibility Gates</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Tools like <strong>Buf</strong> (<code>buf breaking</code>) for Protobuf/gRPC and{' '}
                    <strong>Confluent Schema Registry</strong> for Avro/Protobuf reject Continuous Integration (CI)
                    pull requests that reuse tags, drop required fields, or violate Backward/Full compatibility rules
                    before merge.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Shadow-Table Online DDL
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    At multi-terabyte scale, <strong>Vitess VReplication</strong> and <strong>gh-ost</strong> create an
                    empty shadow table with the new schema, stream binlog changes while throttling by replica lag, and
                    perform a sub-second atomic table rename cutover.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Durable Execution Engines
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Instead of hand-coding <code>recovery_point</code> tables and cron reapers for multi-step sagas,{' '}
                    <strong>Temporal</strong> and <strong>Restate</strong> persist every activity outcome in an
                    append-only event log—giving workflows native idempotency and crash-safe deterministic replay.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across all three State-of-the-Art (SOTA) platform pillars and notice how each automates a core
                failure mode from earlier in this chapter:
              </p>
              <ol>
                <li>
                  <strong>Card 1 — Automated Compatibility Gates (Buf &amp; Confluent Schema Registry):</strong> Instead
                  of relying on code reviewers to spot a reused Protobuf tag or a breaking Avro type change (Section
                  3.1.2), CI runs <code>buf breaking</code> or schema-registry checks on every pull request and blocks
                  merges that violate Backward, Forward, or Full compatibility.
                </li>
                <li>
                  <strong>Card 2 — Shadow-Table Online DDL (Vitess VReplication &amp; gh-ost):</strong> Automates the
                  Expand–Contract + throttled backfill + cutover cycle (Section 3.1.3) for multi-terabyte MySQL/Vitess
                  tables by copying into an empty shadow table, tailing the binlog while watching replica lag, and
                  swapping names atomically in milliseconds.
                </li>
                <li>
                  <strong>Card 3 — Durable Execution Engines (Temporal &amp; Restate):</strong> Replaces brittle
                  hand-rolled <code>recovery_point</code> columns, cron lock reapers, and multi-step Saga state machines
                  (Sections 3.2.1–3.2.2) with an append-only execution log that replays completed steps deterministically
                  after pod crashes.
                </li>
              </ol>
            </>
          ),
          terms: ['Durable Execution'],
        },
        {
          id: 'lab-schema-evolution-idempotency',
          title: 'Interactive Lab: Expand–Contract DDL & Idempotent Outbox Simulator',
          subtitle:
            'Predict → Observe → Explain across rolling schema deployments, concurrent retry races, and Debezium CDC',
          tag: 'Interactive Lab · POE',
          takeaway:
            'Validate every schema change under overlapping v1/v2 traffic and verify that Idempotency-Key leases + Transactional Outbox CDC preserve exactly-once effective state.',
          visual: <SchemaEvolutionIdempotencyLab />,
          notes: (
            <>
              <p>
                Use the <strong>Predict → Observe → Explain (POE)</strong> workflow inside the simulator: on Step 1, lock
                in your prediction <em>before</em> advancing, then step through Steps 2–4 across all four presets and
                compare your prediction against the bottom invariant banner:
              </p>
              <ol>
                <li>
                  <strong>Preset 1 — Expand–Contract (Safe):</strong> Watch both <code>App v1</code> and{' '}
                  <code>App v2</code> stay green across all four phases with <code>Active Queries Blocked = 0</code>.
                </li>
                <li>
                  <strong>Preset 2 — Unsafe Single-Step DDL:</strong> Observe the <code>ACCESS EXCLUSIVE</code> lock
                  stall in Step 2 followed by surviving <code>App v1</code> pods throwing <code>HTTP 500</code> errors.
                </li>
                <li>
                  <strong>Preset 3 — Idempotency-Key Retry Race:</strong> Step through concurrent{' '}
                  <code>409 Conflict</code> lease protection at <code>t=2s</code> and cached <code>200 OK</code>{' '}
                  replay at <code>t=6s</code> while <code>Charges</code> stays pinned at <code>1 ($50)</code>.
                </li>
                <li>
                  <strong>Preset 4 — Dual-Write vs. Outbox CDC:</strong> Toggle the crash simulation button to contrast
                  silent split-brain loss against WAL-backed Debezium CDC + consumer deduplication.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-webhooks-dlq-evolution',
          title: 'Diagnostic Check: Webhook Security, Poison Pills & Safe Cutover',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.3',
          takeaway:
            'Verify webhook HMAC signatures over raw timestamped bytes with constant-time compare, isolate failing tenants via per-tenant backoff + DLQs, and never contract columns until v1 drains.',
          visual: (
            <CheckQuestion
              scenario="A payments webhook receiver parses JSON into a dictionary, re-dumps it with sorted keys, and checks HMAC-SHA256 using `==` without checking the timestamp header. Meanwhile, the sender retries failing endpoints synchronously on the main dispatch queue."
              prompt="Which failure mode combination exposes this webhook pipeline to both cryptographic breaks and fleet-wide outages?"
              options={[
                {
                  id: 'a',
                  label: 'Re-serialized JSON breaks HMAC + missing timestamp enables replays + no DLQ causes head-of-line blocking',
                  detail: 'Whitespace changes alter digests, stale requests replay, and slow endpoints starve other tenants.',
                },
                {
                  id: 'b',
                  label: 'Sorted-key JSON prevents replay attacks + == check uses constant time + synchronous retries bound tail lag',
                  detail: 'Canonical JSON keeps byte layout identical and inline loops isolate broken tenant URLs.',
                },
                {
                  id: 'c',
                  label: 'HMAC requires 2PC locks + JSON parsing leaks private keys + DLQs silently drop 200 OK responses',
                  detail: 'Verification must lock the database row and dead-letter queues discard successful deliveries.',
                },
                {
                  id: 'd',
                  label: 'Protobuf tags fail JSON checks + timestamp windows reject dual keys + jitter causes split-brain writes',
                  detail: 'Wire format mismatches break REST signatures and randomized backoff duplicates outbox rows.',
                },
              ]}
              correctId="a"
              explanation="Signing and verifying must run on the exact raw HTTP body bytes prefixed with the timestamp (e.g., `t.raw_body`) using `hmac.compare_digest` inside a bounded window (e.g., 5 min)—otherwise re-dumping JSON changes bytes, `==` leaks timing information, and attackers can replay old payloads forever. On the sender side, synchronously retrying broken endpoints on shared queues blocks healthy tenants until failures are isolated with exponential backoff + jitter, concurrency caps, and Dead Letter Queues (DLQs)."
            />
          ),
          notes: (
            <>
              <p>
                Review each option to lock in the security and isolation invariants of Section 3.2.3:
              </p>
              <ul>
                <li>
                  <strong>Option A (Correct):</strong> Re-dumping JSON alters whitespace/formatting and breaks HMAC checks,
                  omitting the timestamp check leaves the endpoint open to indefinite replays (plus <code>==</code> leaks
                  timing side-channels), and inline retries without per-tenant backoff + a DLQ cause head-of-line
                  blocking across all tenants.
                </li>
                <li>
                  <strong>Why B, C, and D fail:</strong> Sorted JSON cannot stop replays and <code>==</code> short-circuits
                  rather than running in constant time (B); HMAC verification is stateless without 2PC DB locks and DLQs
                  store failures, not <code>200 OK</code>s (C); Protobuf tags and jitter are unrelated to JSON webhook
                  signatures (D).
                </li>
              </ul>
              <p>
                With Chapter 3 complete, you are ready for{' '}
                <strong>Chapter 4 (Caching, Sharding &amp; Multi-Region Active-Active)</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
