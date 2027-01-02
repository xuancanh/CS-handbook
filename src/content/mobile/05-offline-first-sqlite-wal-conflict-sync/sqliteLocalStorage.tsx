import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart } from '@/primitives';

function LocalFirstArchSvg() {
  return (
    <svg
      viewBox="0 0 780 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Local-first architecture showing UI reading and writing directly to local SQLite while a background sync engine talks to the cloud"
    >
      <defs>
        <marker id="lfArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lfArrowOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Device Boundary */}
      <rect x="18" y="18" width="490" height="214" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="6 4" />
      <text x="36" y="42" fontSize="12" fontWeight="700" fill="var(--text-secondary)">
        Mobile Device (Source of Truth for Reads &amp; Immediate Writes)
      </text>

      {/* UI Box */}
      <rect x="42" y="64" width="160" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="122" y="92" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">App UI Layer</text>
      <text x="122" y="112" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">SwiftUI / Compose / RN</text>

      {/* Local SQLite Box */}
      <rect x="278" y="64" width="206" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="381" y="92" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">SQLite (WAL + FTS5)</text>
      <text x="381" y="112" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">App tables + Outbox queue</text>

      {/* UI <-> SQLite */}
      <line x1="202" y1="88" x2="274" y2="88" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#lfArrowOk)" />
      <text x="238" y="80" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">&lt; 2 ms</text>
      <line x1="274" y1="108" x2="202" y2="108" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#lfArrow)" />
      <text x="238" y="123" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">observe</text>

      {/* Sync Engine Box */}
      <rect x="155" y="158" width="290" height="54" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="300" y="182" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">Background Sync Engine</text>
      <text x="300" y="200" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Retry backoff · Delta cursor · Merge logic</text>

      {/* SQLite <-> Sync */}
      <line x1="381" y1="132" x2="381" y2="155" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lfArrow)" />

      {/* Network Gap */}
      <line x1="445" y1="185" x2="564" y2="185" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#lfArrow)" />
      <text x="505" y="172" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">flaky 5G /</text>
      <text x="505" y="204" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">offline ok</text>

      {/* Cloud Box */}
      <rect x="570" y="64" width="190" height="148" rx="12" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="665" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--teal)">Cloud Sync API</text>
      <text x="665" y="128" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Idempotent op log</text>
      <text x="665" y="148" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Monotonic seq cursor</text>
      <text x="665" y="168" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Multi-device fanout</text>
    </svg>
  );
}

function WalMechanismSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="SQLite WAL mode showing main database file, append-only WAL file, and shared-memory index allowing concurrent readers and one writer"
    >
      <defs>
        <marker id="walArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Reader */}
      <rect x="20" y="24" width="160" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="100" y="50" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Reader Thread(s)</text>
      <text x="100" y="68" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Snapshot end-mark = F4</text>

      {/* Writer */}
      <rect x="20" y="140" width="160" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="100" y="166" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--warn)">Single Writer</text>
      <text x="100" y="184" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Appends frames F5, F6</text>

      {/* SHM Index */}
      <rect x="242" y="24" width="190" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="337" y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">app.db-shm (Index)</text>
      <text x="337" y="66" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Hash map: page# → latest</text>
      <text x="337" y="80" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">WAL frame ≤ read mark</text>

      {/* WAL File */}
      <rect x="242" y="132" width="290" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="387" y="156" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">app.db-wal (Append-Only Log)</text>
      <rect x="258" y="166" width="58" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="287" y="184" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">P3@F1</text>
      <rect x="322" y="166" width="58" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="351" y="184" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">P7@F2</text>
      <rect x="386" y="166" width="58" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="415" y="184" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">P3@F4*</text>
      <rect x="450" y="166" width="66" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="483" y="184" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">P3@F5</text>

      {/* Main DB */}
      <rect x="580" y="54" width="180" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="670" y="80" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">app.db (Main File)</text>
      <text x="670" y="102" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">4 KB B-tree pages</text>
      <text x="670" y="122" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Old P3 stays intact</text>
      <text x="670" y="138" textAnchor="middle" fontSize="10" fill="var(--text-muted)">until checkpoint copies</text>
      <text x="670" y="154" textAnchor="middle" fontSize="10" fill="var(--text-muted)">committed WAL frames</text>

      <line x1="180" y1="53" x2="238" y2="53" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#walArr)" />
      <line x1="180" y1="169" x2="238" y2="169" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#walArr)" />
      <line x1="532" y1="150" x2="576" y2="132" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#walArr)" />
      <text x="556" y="124" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">ckpt</text>
      <line x1="432" y1="58" x2="576" y2="88" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#walArr)" />
      <text x="504" y="64" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">fallback</text>
    </svg>
  );
}

function SqlCipherPageSvg() {
  return (
    <svg
      viewBox="0 0 780 120"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="SQLCipher 4096-byte encrypted page layout containing ciphertext, 16-byte IV, and 64-byte HMAC-SHA512"
    >
      <rect x="20" y="28" width="490" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="265" y="54" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">AES-256-CBC Ciphertext</text>
      <text x="265" y="72" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">4,016 bytes (B-tree page data, encrypted)</text>

      <rect x="514" y="28" width="106" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="567" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">Random IV</text>
      <text x="567" y="72" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">16 bytes</text>

      <rect x="624" y="28" width="136" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="692" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">HMAC-SHA512</text>
      <text x="692" y="72" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">64 bytes</text>

      <text x="390" y="108" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Total page size = 4,016 + 16 + 64 = 4,096 bytes (80 B reserved/page ≈ 1.95% overhead; page 1 also stores 16 B salt)
      </text>
    </svg>
  );
}

export const sqliteLocalStorageTopic: Topic = {
  id: 'sqlite-local-storage',
  number: '5.1',
  title: 'Local-First Architecture & SQLite Internals',
  summary:
    'Why mobile apps invert the web request-response model, how SQLite WAL mode enables concurrent reads during writes with crash safety, FTS5 inverted indexes, SQLCipher page encryption, and modern local-first sync engines.',
  status: 'ready',
  sections: [
    {
      id: 'local-first-primer',
      number: '5.1.1',
      title: 'Local-First Architecture & the Reliability Problem',
      depth: 'concept',
      summary:
        'Vocabulary primer, architecture flow, and concrete airplane-mode worked example explaining why reads and writes should hit local storage first.',
      terms: ['Local-First', 'Read-Your-Writes', 'Optimistic UI', 'Source of Truth', 'Offline-Capable'],
      slides: [
        {
          id: 'lf-problem-primer',
          title: 'Why Network-First Breaks on Mobile',
          subtitle: 'Every tap crossing a cellular tower risks a spinner, lost draft, or timeout',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Network-First Failure</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.5 }}>
                    A commuter opens a notes app inside a subway tunnel, taps <strong>Save</strong>, and stares at a spinner for 12 seconds before seeing <em>Request Timed Out</em> — losing two paragraphs.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Local-First Promise</div>
                  <p style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.5 }}>
                    Reads and writes execute against an embedded database on flash storage in under <strong>2 ms</strong>. The network becomes an asynchronous background replication pipe, never a UI blocker.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Vocabulary Primer (Zero Prior Knowledge Needed)</div>
                  <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.81rem' }}><strong>Local-First:</strong> User data lives primarily on-device and syncs to the cloud when connectivity exists.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Embedded Database:</strong> A DB library (like SQLite) compiled directly into your app process — no separate server.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Optimistic UI:</strong> Updating the screen immediately upon local commit before the server confirms receipt.</div>
                    <div style={{ fontSize: '0.81rem' }}><strong>Read-Your-Writes:</strong> After you edit an item, reloading the screen immediately shows your edit — never stale server data.</div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant">
                  Mobile connectivity is bimodal and hostile: elevators, airplanes, tunnel handoffs, and saturated stadium towers are normal daily states, not rare edge cases.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Desktop web apps often treat the remote HTTP API as the only source of truth because broadband is mostly reliable. On a phone, waiting for a round trip on every tap makes the app feel sluggish even on good 5G (80–300 ms RTT) and completely broken offline. Local-first flips the contract: the local database is your fast, durable desk; the cloud server is the postal system that shares updates between your devices in the background.
            </p>
          ),
        },
        {
          id: 'lf-arch-diagram',
          title: 'The Local-First Read/Write Loop',
          subtitle: 'Decoupling UI responsiveness from network latency via reactive queries',
          tag: 'Architecture',
          visual: <LocalFirstArchSvg />,
          notes: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <p>Walk the diagram from left to right:</p>
              <p><strong>1. UI → SQLite (&lt; 2 ms):</strong> When the user edits a record, the app writes both the updated row and an outbound sync event in a single atomic transaction. The UI never waits on HTTP.</p>
              <p><strong>2. SQLite → UI (observe):</strong> Reactive queries (iOS GRDB <code>ValueObservation</code>, Android Room <code>Flow</code>, Drift streams) automatically re-emit whenever the table changes — whether from a user tap or a background sync pull.</p>
              <p><strong>3. Sync Engine ↔ Cloud:</strong> Whenever the OS grants network access, the sync engine drains queued mutations upward and pulls new changes downward using a monotonic cursor.</p>
            </div>
          ),
        },
        {
          id: 'lf-worked-example',
          title: 'Worked Example: Editing a Note in Airplane Mode',
          subtitle: 'Tracing every timestamp and row change for a 1-sentence offline edit',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box-title">Timeline Trace (Single Atomic Tap)</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Actor</th>
                    <th>Operation</th>
                    <th>Result Visible to User</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">0.0 ms</td>
                    <td>UI Thread</td>
                    <td>User types &ldquo;Buy oat milk&rdquo; and taps Save</td>
                    <td>Save button responds instantly</td>
                  </tr>
                  <tr>
                    <td className="mono">0.9 ms</td>
                    <td>SQLite WAL</td>
                    <td><code>BEGIN; UPDATE notes ...; INSERT INTO outbox ...; COMMIT;</code></td>
                    <td>Row durable even if OS kills app</td>
                  </tr>
                  <tr>
                    <td className="mono">1.6 ms</td>
                    <td>Reactive Stream</td>
                    <td>Observer notifies UI with new note + badge <em>Pending Sync</em></td>
                    <td>List shows &ldquo;Buy oat milk&rdquo;</td>
                  </tr>
                  <tr>
                    <td className="mono">+42 min</td>
                    <td>Sync Worker</td>
                    <td>Plane lands → 5G connects → <code>POST /sync/push</code> (idempKey=k1)</td>
                    <td>Server returns HTTP 200 (rev 18)</td>
                  </tr>
                  <tr>
                    <td className="mono">+42 min</td>
                    <td>SQLite WAL</td>
                    <td><code>DELETE FROM outbox WHERE op_id = &apos;k1&apos;;</code></td>
                    <td>Badge flips to <em>Synced</em></td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Notice the crucial invariant at <strong>0.9 ms</strong>: updating the <code>notes</code> table and inserting into the <code>outbox</code> table happen inside <em>one</em> SQLite transaction. If the battery dies at 1.0 ms, either both exist or neither exists — you never end up with a local edit that silently forgets to sync later.
            </p>
          ),
        },
        {
          id: 'lf-latency-chart',
          title: 'Local Flash vs. Network Request Latency',
          subtitle: 'Order-of-magnitude gap on a log scale explains why local-first feels native',
          tag: 'Cost Model',
          visual: (
            <MetricChart
              title="Typical Read Latency (ms, median to p95)"
              defaultScale="log"
              items={[
                { label: 'In-memory cache hit', sublabel: 'UI state / L1 map', value: 0.05, displayValue: '0.05 ms', tone: 'ok' },
                { label: 'SQLite WAL indexed read', sublabel: 'NVMe / UFS flash (warm page cache)', value: 0.8, displayValue: '0.8 ms', tone: 'ok' },
                { label: 'SQLite FTS5 prefix search', sublabel: '50k local notes', value: 4.5, displayValue: '4.5 ms', tone: 'teal' },
                { label: 'HTTPS API over Wi-Fi', sublabel: 'Warm TLS + backend DB', value: 85, displayValue: '85 ms', tone: 'accent' },
                { label: 'HTTPS API over 5G/LTE', sublabel: 'Subway / cold radio ramp', value: 480, displayValue: '480 ms', tone: 'warn' },
                { label: 'HTTPS API timeout (offline)', sublabel: 'Spinner before error toast', value: 12000, displayValue: '12,000 ms', tone: 'danger' },
              ]}
              footnote="Toggle Linear vs. Log10 scale above to appreciate why a single cold cellular call stalls 30+ 120 Hz animation frames."
            />
          ),
          notes: (
            <p>
              A human notices latency above roughly <strong>100 ms</strong> as sluggishness, and feels sub-<strong>16 ms</strong> interactions as direct physical manipulation. SQLite reads from local flash sit comfortably inside a single frame budget, whereas even a fast Wi-Fi API call blows past five frames and a cold cellular request stalls for half a second.
            </p>
          ),
        },
        {
          id: 'lf-check-1',
          title: 'Retrieval Check: Local-First Atomicity',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why must a local-first app write the user edit to the notes table AND enqueue the sync mutation in the outbox table inside the same SQLite transaction?"
              options={[
                { id: 'a', label: 'To reduce the encrypted SQLCipher page count by half' },
                { id: 'b', label: 'To bypass cellular RRC tail timers during upload' },
                { id: 'c', label: 'Because SQLite forbids reading from two separate tables without a join' },
                { id: 'd', label: 'So a sudden OS kill or crash cannot persist the edit locally while silently losing the queued sync operation' },
              ]}
              correctId="d"
              explanation="Putting both writes in a single BEGIN...COMMIT transaction gives all-or-nothing durability (atomicity): if the app crashes mid-write, neither exists; if it commits, both survive restart and the sync worker is guaranteed to retry the outbox entry."
            />
          ),
          notes: (
            <p>
              Remember this pattern as the <strong>Transactional Outbox</strong>. It bridges the gap between local durability and asynchronous network delivery without requiring distributed two-phase commit.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sqlite-wal-internals',
      number: '5.1.2',
      title: 'SQLite WAL Mode, Checkpointing & Crash Recovery',
      depth: 'mechanism',
      summary:
        'How Write-Ahead Logging replaces rollback journals so readers never block writers, how the -shm index resolves pages, and why uncheckpointed WAL files bloat on mobile.',
      terms: ['WAL', 'Rollback Journal', 'Checkpointing', 'fsync', '-shm', 'Checkpoint Starvation'],
      slides: [
        {
          id: 'wal-primer',
          title: 'Rollback Journal vs. Write-Ahead Log (WAL)',
          subtitle: 'Why mobile apps must explicitly enable PRAGMA journal_mode=WAL',
          tag: 'Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Default: Rollback Journal (DELETE)</div>
                  <p style={{ fontSize: '0.82rem', margin: '0 0 0.4rem' }}>
                    Before modifying <code>app.db</code>, SQLite copies original pages to a journal file, overwrites the main DB in place, then deletes the journal.
                  </p>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--danger)' }}>
                    Writer blocks ALL readers · 2× random I/O · more fsync stalls
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>WAL Mode (Append-Only)</div>
                  <p style={{ fontSize: '0.82rem', margin: '0 0 0.4rem' }}>
                    Original pages stay untouched in <code>app.db</code>. Every modified 4 KB page is appended sequentially to <code>app.db-wal</code>.
                  </p>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ok)' }}>
                    Readers + 1 writer run concurrently · sequential append · fast
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Key Terms</div>
                  <div style={{ fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <div><strong>WAL Frame:</strong> A single modified database page appended to <code>app.db-wal</code> with its page number and commit marker.</div>
                    <div><strong>Checkpoint:</strong> The background copy step that moves committed pages from <code>app.db-wal</code> back into the main <code>app.db</code> file and resets the WAL.</div>
                    <div><strong>Read Mark:</strong> The last valid commit frame visible when a reader transaction began — giving snapshot isolation for free.</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              In a mobile app, a background sync thread is often writing hundreds of delta rows right when the user scrolls a list on the main/UI thread. With the default rollback journal, the UI thread stalls with <code>SQLITE_BUSY</code> or blocks waiting for disk I/O. Enabling WAL eliminates reader-writer blocking completely.
            </p>
          ),
        },
        {
          id: 'wal-diagram',
          title: 'How Reads Resolve Pages in WAL Mode',
          subtitle: 'Checking the shared-memory hash index (-shm) before falling back to app.db',
          tag: 'Mechanism',
          visual: <WalMechanismSvg />,
          notes: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <p>Suppose a reader starts a query and snapshots read mark <strong>F4*</strong> (the asterisk marks a commit boundary).</p>
              <p>Meanwhile, the single writer appends a newer version of page 3 at frame <strong>P3@F5</strong>. Because F5 is past the reader&apos;s mark F4, the reader completely ignores it!</p>
              <p>When the reader asks for <strong>Page 3</strong>, SQLite hashes <code>3</code> inside <code>app.db-shm</code>, finds the highest entry ≤ F4 (which is <code>P3@F4*</code>), and reads it from <code>app.db-wal</code>. When it asks for <strong>Page 9</strong> (not in WAL), it falls back cleanly to <code>app.db</code>.</p>
            </div>
          ),
        },
        {
          id: 'wal-worked-trace',
          title: 'Worked Example: Page Lookup & Crash Recovery',
          subtitle: 'What happens if the battery dies halfway through writing frame F5?',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">WAL Contents After Sudden Power Loss</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Frame</th>
                    <th>Page #</th>
                    <th>Commit Size?</th>
                    <th>Checksum Valid?</th>
                    <th>Visible After Recovery?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="mono">F1</td><td className="mono">P3</td><td>No (0)</td><td style={{ color: 'var(--ok)' }}>Yes</td><td>Yes (part of Tx 1)</td></tr>
                  <tr><td className="mono">F2</td><td className="mono">P7</td><td>No (0)</td><td style={{ color: 'var(--ok)' }}>Yes</td><td>Yes (part of Tx 1)</td></tr>
                  <tr><td className="mono">F3</td><td className="mono">P9</td><td>No (0)</td><td style={{ color: 'var(--ok)' }}>Yes</td><td>Yes (part of Tx 1)</td></tr>
                  <tr className="state-trace-row changed"><td className="mono">F4*</td><td className="mono">P3</td><td><strong>Yes (db=10)</strong></td><td style={{ color: 'var(--ok)' }}>Yes</td><td><strong>Commit boundary!</strong></td></tr>
                  <tr className="state-trace-row fault"><td className="mono">F5</td><td className="mono">P3</td><td>No (0)</td><td style={{ color: 'var(--danger)' }}>Torn / Bad</td><td><strong>Discarded on reopen</strong></td></tr>
                </tbody>
              </table>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Because every WAL frame chains a cumulative checksum from the prior frame, reopening the database scans forward to the last frame with both a <strong>valid checksum</strong> and a <strong>non-zero commit size</strong> (<code>F4*</code>). Torn frame <code>F5</code> is silently ignored — zero corruption!
              </div>
            </div>
          ),
          notes: (
            <p>
              This cumulative checksum chain also tells you why <code>PRAGMA synchronous=NORMAL</code> is safe against <em>app crashes</em> in WAL mode: the OS kernel preserves write order inside the page cache, so even if the app is killed, F4 survives cleanly. The only risk of <code>NORMAL</code> vs. <code>FULL</code> is losing the last few committed transactions on a sudden hardware power cut (e.g. battery pulled before flash controller flushes).
            </p>
          ),
        },
        {
          id: 'wal-pragmas-sql',
          title: 'Production Mobile SQLite PRAGMA Configuration',
          subtitle: 'Step-by-step SQL setup balancing safety, concurrency, and flash lifespan',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Mobile SQLite Initialization PRAGMAs"
              filename="init_sqlite.sql"
              language="sql"
              code={`-- 1. Enable concurrent reads during writes
PRAGMA journal_mode = WAL;

-- 2. Balance durability vs. fsync latency
PRAGMA synchronous = NORMAL;

-- 3. Wait up to 5s before returning SQLITE_BUSY
PRAGMA busy_timeout = 5000;

-- 4. Cap auto-checkpoint at 1,000 pages (~4 MB)
PRAGMA wal_autocheckpoint = 1000;

-- 5. Enforce foreign keys (OFF by default in SQLite!)
PRAGMA foreign_keys = ON;

-- 6. Periodic graceful checkpoint when app enters background
PRAGMA wal_checkpoint(TRUNCATE);`}
              steps={[
                { title: 'Switch to WAL', lines: [1, 2], explanation: 'Persists in the DB header. Allows unlimited readers to run alongside 1 writer without blocking the UI thread.', tag: 'CONCURRENCY' },
                { title: 'Synchronous NORMAL', lines: [4, 5], explanation: 'Skips fsync on every single commit in WAL mode (only fsyncs at checkpoint). Keeps burst inserts 5–10x faster while remaining crash-safe against app kills.', tag: 'DURABILITY' },
                { title: 'Busy Timeout', lines: [7, 8], explanation: 'Two background writers (e.g. sync worker + push handler) occasionally collide. Waiting up to 5,000 ms avoids spurious SQLITE_BUSY crashes.', tag: 'LOCKING' },
                { title: 'Autocheckpoint Cap', lines: [10, 11], explanation: 'Triggers a passive checkpoint after ~1,000 WAL frames (4 MB at 4 KB pages) so the -wal file stays bounded.', tag: 'STORAGE' },
                { title: 'Foreign Keys', lines: [13, 14], explanation: 'SQLite disables foreign-key checks per connection by default for backwards compatibility. Always enable it on every opened connection.', tag: 'INTEGRITY' },
                { title: 'Background Truncate', lines: [16, 17], explanation: 'Once no readers are active (e.g. during app suspension), TRUNCATE shrinks app.db-wal back to 0 bytes so iOS/Android backups stay small.', tag: 'HYGIENE' },
              ]}
            />
          ),
          notes: (
            <p>
              Always remember: <code>busy_timeout</code>, <code>foreign_keys</code>, and <code>synchronous</code> are <strong>per-connection</strong> settings, not persisted in the database file. If you use a connection pool (1 writer + N readers), apply them in your connection factory callback on every single opened handle.
            </p>
          ),
        },
        {
          id: 'wal-starvation-check',
          title: 'Pitfall: Checkpoint Starvation & Retrieval Check',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="pitfall" title="Checkpoint Starvation in Production">
                If a long-lived read cursor (for example, an unclosed pagination query or background export) stays pinned at frame <code>F4</code> while a sync job writes 50,000 rows, SQLite <strong>cannot overwrite past F4</strong> in the WAL. Result: <code>app.db-wal</code> balloons to hundreds of MB, flash fills up, and iOS Jetsam or slow reads tank the app.
              </Callout>
              <CheckQuestion
                prompt="A mobile app logs show app.db-wal grew to 380 MB even though PRAGMA wal_autocheckpoint = 1000 is set. What is the MOST likely root cause?"
                options={[
                  { id: 'a', label: 'A long-running open read transaction is pinning an old read mark, preventing checkpoints from resetting the WAL' },
                  { id: 'b', label: 'SQLite automatically ignores wal_autocheckpoint when foreign_keys = ON' },
                  { id: 'c', label: 'WAL files always mirror 100% of total free disk space on NVMe flash' },
                  { id: 'd', label: 'PRAGMA synchronous = NORMAL disables all checkpoints permanently' },
                ]}
                correctId="a"
                explanation="Checkpoints can only wrap around and reuse WAL frames once all active readers have moved past them. Keeping any read transaction or cursor open for minutes pins its snapshot mark and starves checkpointing."
              />
            </div>
          ),
          notes: (
            <p>
              To diagnose checkpoint starvation, monitor <code>wal_checkpoint(PASSIVE)</code> return tuple <code>(busy, log, checkpointed)</code>. Whenever <code>checkpointed &lt; log</code> repeatedly, hunt down leaked cursors or long-running UI read transactions.
            </p>
          ),
        },
      ],
    },
    {
      id: 'fts5-sqlcipher',
      number: '5.1.3',
      title: 'FTS5 Full-Text Search & SQLCipher Encryption at Rest',
      depth: 'internals',
      summary:
        'Sub-10 ms offline search with FTS5 inverted indexes and BM25 ranking, plus per-page AES-256-CBC + HMAC-SHA512 encryption with hardware-wrapped keys.',
      terms: ['FTS5', 'Inverted Index', 'BM25', 'SQLCipher', 'AES-256-CBC', 'PBKDF2', 'Keychain/Keystore'],
      slides: [
        {
          id: 'fts5-walkthrough',
          title: 'Offline Search with FTS5 Inverted Indexes',
          subtitle: 'Why LIKE %term% scans every row while FTS5 jumps directly to matching doc IDs',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="FTS5 Virtual Table + External Content Trigger Sync"
              filename="search_fts5.sql"
              language="sql"
              code={`-- Source of truth table
CREATE TABLE notes (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT NOT NULL
);

-- Contentless/external-content FTS5 index (no duplicate text)
CREATE VIRTUAL TABLE notes_fts USING fts5(
  title, body,
  content='notes',
  content_rowid='id',
  tokenize='unicode61 remove_diacritics 2'
);

-- Keep index synchronized on INSERT
CREATE TRIGGER notes_ai AFTER INSERT ON notes BEGIN
  INSERT INTO notes_fts(rowid, title, body)
  VALUES (new.id, new.title, new.body);
END;

-- Ranked prefix search using built-in BM25
SELECT n.id, n.title, snippet(notes_fts, 1, '[', ']', '...', 8)
FROM notes_fts
JOIN notes n ON n.id = notes_fts.rowid
WHERE notes_fts MATCH 'sqlite* wal*'
ORDER BY bm25(notes_fts, 5.0, 1.0)
LIMIT 20;`}
              steps={[
                { title: 'External Content Option', lines: [9, 14], explanation: 'Setting content=\'notes\' stores only the inverted token-to-rowid postings list, avoiding duplicating full note bodies on flash.', tag: 'SPACE' },
                { title: 'Unicode Tokenizer', lines: [13], explanation: 'remove_diacritics 2 folds café → cafe and handles accented scripts cleanly for international mobile users.', tag: 'TOKENIZER' },
                { title: 'Sync Triggers', lines: [17, 20], explanation: 'Triggers guarantee FTS stays transactionally consistent with notes (in production, also add AFTER DELETE and AFTER UPDATE triggers).', tag: 'CONSISTENCY' },
                { title: 'BM25 Weighting', lines: [23, 28], explanation: 'bm25(notes_fts, 5.0, 1.0) weights title hits 5× higher than body hits and returns a negative score (lower = better match).', tag: 'RANKING' },
              ]}
            />
          ),
          notes: (
            <p>
              A naive <code>WHERE body LIKE &apos;%wal%&apos;</code> forces a full table scan — linear <MathFormula tex="O(N)" /> work over every character of every note. FTS5 builds an inverted index mapping each normalized token to sorted posting lists of matching row IDs, turning 50,000-note queries into a few millisecond lookups even offline.
            </p>
          ),
        },
        {
          id: 'sqlcipher-layout',
          title: 'SQLCipher Encrypted Page Architecture',
          subtitle: 'Every 4 KB page carries its own random IV and authentication tag',
          tag: 'Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SqlCipherPageSvg />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Why Per-Page IV + HMAC?</div>
                  <p style={{ fontSize: '0.81rem', margin: 0, lineHeight: 1.5 }}>
                    Random access! SQLite must decrypt page #412 directly without decrypting pages 1–411. Giving every page its own 16-byte random IV ensures rewriting the same row produces different ciphertext, while HMAC-SHA512 catches any disk tampering before B-tree parsing.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Key Wrapping on Device</div>
                  <p style={{ fontSize: '0.81rem', margin: 0, lineHeight: 1.5 }}>
                    Generate a 256-bit random Data Encryption Key (DEK) and store it wrapped inside <strong>iOS Keychain (Secure Enclave)</strong> or <strong>Android Keystore (StrongBox)</strong>. Never hardcode passphrases or store raw keys in <code>UserDefaults</code> / <code>SharedPreferences</code>.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note that if you supply a <em>raw 256-bit hex key</em> from Keychain/Keystore (<code>PRAGMA key = &quot;x&apos;...&apos;&quot;</code>), SQLCipher skips the slow 256,000-iteration PBKDF2 key-derivation step, cutting cold-start database open latency from ~120 ms down to ~2 ms! Reserve PBKDF2/Argon2id solely for human-memorized passphrases.
            </p>
          ),
        },
        {
          id: 'sqlcipher-cost',
          title: 'Worked Example: Storage & Cold-Open Overhead',
          subtitle: 'Quantifying SQLCipher overhead on a 50 MB local database',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">50 MB Unencrypted DB → SQLCipher 4</div>
              <div style={{ fontSize: '0.84rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div><strong>1. Page count:</strong> <MathFormula tex="\text{pages} = \frac{50 \times 1024 \text{ KB}}{4 \text{ KB}} = 12{,}800\text{ pages}" /></div>
                <div><strong>2. Reserved bytes per page:</strong> <MathFormula tex="16\text{ B (IV)} + 64\text{ B (HMAC-SHA512)} = 80\text{ B/page}" /></div>
                <div><strong>3. Usable payload fraction:</strong> <MathFormula tex="\frac{4096 - 80}{4096} = 98.05\% \quad (\approx 1.95\%\text{ space overhead})" /></div>
                <div><strong>4. Extra encrypted bytes:</strong> <MathFormula tex="12{,}800 \times 80\text{ B} \approx 1.02\text{ MB}" /></div>
                <div><strong>5. First-open KDF cost (passphrase vs. raw key):</strong> 256,000 PBKDF2-HMAC-SHA512 iterations ≈ <strong>120–250 ms</strong> on mid-range ARM vs. <strong>&lt; 2 ms</strong> with a hardware-stored 32-byte raw key.</div>
              </div>
            </div>
          ),
          notes: (
            <p>
              The 2% space overhead is almost free. The real trap teams hit is forgetting that SQLCipher encrypts <code>app.db-wal</code> too — and forgetting that running <code>DELETE</code> leaves deleted plaintext data inside freed B-tree pages unless you periodically run <code>VACUUM</code> (or configure <code>PRAGMA secure_delete = ON</code> to zero freed pages on delete).
            </p>
          ),
        },
        {
          id: 'sqlcipher-pitfall',
          title: 'Production Pitfall: Key Accessibility During Background Push',
          tag: 'Pitfall',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="pitfall" title="Locked-Device Keychain Crash">
                On iOS, storing the SQLCipher key with <code>kSecAttrAccessibleWhenUnlockedThisDeviceOnly</code> causes your app to <strong>fail to open the DB</strong> when woken in the background by a silent push or <code>BGAppRefreshTask</code> while the phone is locked! For apps that sync while locked, use <code>AfterFirstUnlockThisDeviceOnly</code> (never <code>Always</code>).
              </Callout>
              <Callout kind="production" title="OS-Level vs. SQLCipher">
                iOS Data Protection (<code>NSFileProtectionCompleteUntilFirstUserAuthentication</code>) already encrypts files when powered off, but SQLCipher adds defense-in-depth against jailbreak extraction, misconfigured backup exclusions, and unencrypted crash dumps on shared/enterprise devices.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Also exclude the database directory from unencrypted iCloud/Google Drive auto-backup if you store regulated data (healthcare/fintech), or ensure the key is bound to <code>ThisDeviceOnly</code> so restoring a backup onto another phone requires fresh re-authentication and re-sync.
            </p>
          ),
        },
      ],
    },
    {
      id: 'modern-local-first-engines',
      number: '5.1.4',
      title: 'Modern Embedded Engines & Sync Stacks (2024–2026)',
      depth: 'sota',
      summary:
        'Trade-offs across native SQLite wrappers (GRDB, Room, Drift) and turnkey local-first sync engines (PowerSync, ElectricSQL, LibSQL, Automerge).',
      terms: ['GRDB', 'Room KMP', 'PowerSync', 'ElectricSQL', 'LibSQL', 'WAL Replication'],
      slides: [
        {
          id: 'sota-engines-table',
          title: 'Choosing a Mobile Local-First Stack',
          subtitle: 'Match storage engine complexity to your conflict model and team platform',
          tag: 'SOTA 2026',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Stack</th>
                    <th>Storage Core</th>
                    <th>Sync Transport</th>
                    <th>Best Fit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>GRDB / Room / Drift</strong></td>
                    <td>SQLite + WAL</td>
                    <td>DIY outbox + REST/gRPC</td>
                    <td>Full control over schema, auth, and server business rules</td>
                  </tr>
                  <tr>
                    <td><strong>PowerSync</strong></td>
                    <td>SQLite (client) + Postgres</td>
                    <td>Logical WAL streaming + upload queue</td>
                    <td>Relational Postgres apps needing offline read/write + partial sync</td>
                  </tr>
                  <tr>
                    <td><strong>ElectricSQL</strong></td>
                    <td>Postgres Shapes → client store</td>
                    <td>HTTP Shape Log (read-heavy)</td>
                    <td>Partial replication subsets with instant local cache invalidation</td>
                  </tr>
                  <tr>
                    <td><strong>LibSQL / Turso</strong></td>
                    <td>SQLite fork (embedded replica)</td>
                    <td>Frame-level WAL replication</td>
                    <td>Edge-distributed apps with read-replica latency goals</td>
                  </tr>
                  <tr>
                    <td><strong>Yjs / Automerge</strong></td>
                    <td>CRDT document binary log</td>
                    <td>Delta state sync (WS/HTTP)</td>
                    <td>Collaborative rich text, whiteboards, P2P multiplayer editors</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Do not reach for a full CRDT engine if you are syncing a banking ledger or e-commerce cart: financial invariants require server-side validation and atomic rejection. Conversely, do not hand-roll character-by-character operational transform if you are building a collaborative document editor — battle-tested CRDT libraries (Yjs, Automerge, Loro) solve edge cases that take years to debug.
            </p>
          ),
        },
        {
          id: 'sota-check',
          title: 'Retrieval Check: Encryption & Search Trade-offs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An iOS messaging app stores its SQLCipher 256-bit key in Keychain with kSecAttrAccessibleWhenUnlockedThisDeviceOnly and also runs a silent push handler to store arriving messages. What happens when a silent push arrives while the phone is locked in the user's pocket?"
              options={[
                { id: 'a', label: 'SQLCipher silently decrypts using the cached PBKDF2 salt' },
                { id: 'b', label: 'FTS5 keeps indexing plaintext rows until unlock' },
                { id: 'c', label: 'Keychain denies access to the encryption key and the background DB open fails' },
                { id: 'd', label: 'iOS automatically downgrades the key attribute to Always accessible' },
              ]}
              correctId="c"
              explanation="WhenUnlocked blocks Keychain reads while the device is locked. Background sync and silent push handlers need AfterFirstUnlockThisDeviceOnly (so the key is available after the user has unlocked once since boot)."
            />
          ),
          notes: (
            <p>
              Always test background push and WorkManager/BGTaskScheduler paths on a <strong>locked physical device</strong> — simulators often hide Keychain accessibility errors!
            </p>
          ),
        },
      ],
    },
  ],
};
