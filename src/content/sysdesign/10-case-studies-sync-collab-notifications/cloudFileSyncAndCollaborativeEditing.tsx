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

function DropboxSplitPlaneSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dropbox split metadata control plane versus immutable S3 SHA-256 content-addressed block store"
    >
      <defs>
        <marker id="dbx-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dbx-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="12" width="816" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="12" y="12" width="816" height="32" rx="10" fill="var(--accent-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Case Study 1 (Cloud File Sync): Split Metadata Plane vs. Content-Addressed Block Store
      </text>

      {/* Desktop / Mobile Client */}
      <rect x="26" y="64" width="166" height="146" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="109" y="86" textAnchor="middle" fontSize="9.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sync Client Daemon
      </text>
      <text x="109" y="106" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        1. FS Watcher + SQLite
      </text>
      <text x="109" y="124" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        2. FastCDC + SHA-256
      </text>
      <text x="109" y="142" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        3. zstd + AES-GCM
      </text>
      <text x="109" y="162" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Upload missing chunks only
      </text>
      <text x="109" y="182" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Long-poll / WS delta pull
      </text>

      <line x1="192" y1="100" x2="250" y2="100" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dbx-arr)" />
      <line x1="192" y1="168" x2="250" y2="168" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#dbx-ok)" />

      {/* Control / Metadata Plane */}
      <rect x="256" y="60" width="250" height="72" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="381" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Metadata Service + Sharded SQL
      </text>
      <text x="381" y="98" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        files, file_revs, ordered block_hashes[]
      </text>
      <text x="381" y="114" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        ACID parent_rev CAS check + conflict branch
      </text>

      {/* Data Plane Block Store */}
      <rect x="256" y="146" width="250" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="381" y="166" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Block Edge + S3 (SHA-256 Keyed)
      </text>
      <text x="381" y="184" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Immutable blocks/{'{sha256_prefix}'}/{'{hash}'}
      </text>
      <text x="381" y="200" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Pre-signed PUT · Cross-user / cross-rev dedup
      </text>

      <line x1="506" y1="96" x2="558" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dbx-arr)" />

      {/* Sync Notification Service */}
      <rect x="564" y="64" width="246" height="146" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="687" y="88" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Delta Notification Bus
      </text>
      <text x="687" y="110" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Kafka namespace_id cursor log
      </text>
      <text x="687" y="128" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Wakes Laptop #2 &amp; Phone
      </text>
      <text x="687" y="148" textAnchor="middle" fontSize="7.6" fill="var(--accent)">
        GET /deltas?cursor=rev_412
      </text>
      <text x="687" y="168" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Downloads only new SHA-256 blocks
      </text>
      <text x="687" y="186" textAnchor="middle" fontSize="7.5" fill="var(--ok)">
        Never locks files across offline devices
      </text>
    </svg>
  );
}

function OtVsCrdtSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Operational Transformation central sequencer versus decentralized Sequence CRDT merge"
    >
      <rect x="12" y="12" width="816" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="12" y="12" width="816" height="32" rx="10" fill="var(--teal-soft)" />
      <text x="420" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Live Collaborative State Convergence: Operational Transformation (OT) vs. Sequence CRDT
      </text>

      {/* OT */}
      <rect x="28" y="56" width="382" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="219" y="78" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Operational Transformation (Google Docs)
      </text>
      <text x="219" y="100" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Alice: ins(2, &apos;A&apos;) @ rev=5  |  Bob: del(1) @ rev=5
      </text>
      <text x="219" y="120" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sequencer transforms: T(ins(2,&apos;A&apos;), del(1)) -&gt; ins(1,&apos;A&apos;)
      </text>
      <text x="219" y="142" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Low metadata overhead (plain char indices + central op-log)
      </text>
      <text x="219" y="162" textAnchor="middle" fontSize="7.7" fill="var(--warn)">
        Requires central authority to assign total server rev order
      </text>
      <text x="219" y="182" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Offline edits queue locally and rebase upon reconnect
      </text>

      {/* CRDT */}
      <rect x="430" y="56" width="382" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="621" y="78" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Sequence CRDT (Yjs / Automerge / RGA)
      </text>
      <text x="621" y="100" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Each char has immutable ID: (client_id, lamport_clock) + origin pointers
      </text>
      <text x="621" y="120" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Merge is Associative, Commutative, Idempotent (ACI)
      </text>
      <text x="621" y="142" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Works peer-to-peer / multi-region / long offline merges
      </text>
      <text x="621" y="162" textAnchor="middle" fontSize="7.7" fill="var(--danger)">
        Risk: Deleted items stay as tombstones until GC compaction
      </text>
      <text x="621" y="182" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        State-vector diff sends only missing (client, clock) ranges
      </text>
    </svg>
  );
}

export const cloudFileSyncAndCollaborativeEditingTopic: Topic = {
  id: 'cloud-file-sync-and-collaborative-editing',
  number: '10.1',
  title: 'Case Studies 1 & 2: Cloud File Sync (Dropbox) & Collaborative Workspaces',
  summary:
    'Worked Staff/Principal blueprints for Cloud File Sync (metadata DB vs. S3 content-addressed block store, FastCDC / Rabin fingerprinting boundary-shift immunity, delta sync, conflict copies) and Collaborative Editing (OT TP1 vs. Sequence CRDT convergence, tombstone GC compaction, presence ephemerals, and 2024–2026 local-first sync engines Zero, ElectricSQL, and Yjs).',
  status: 'ready',
  sections: [
    {
      id: 'cloud-file-sync-architecture',
      number: '10.1.1',
      title: 'Case Study 1: Cloud File Sync (Dropbox) — Scale, Split Plane & Conflict Copies',
      depth: 'concept',
      prerequisites: [
        'Chapter 1 (Storage Selection & Object Blob Storage)',
        'Chapter 2 (Back-of-the-Envelope Sizing)',
        'Section 3.2.1 (Optimistic Concurrency & Idempotency)',
      ],
      summary:
        'Sizing a 50M-DAU cloud sync engine, splitting mutable SQL metadata from immutable SHA-256 S3 blocks, delta upload/download sync loops, and safe conflict branching.',
      terms: [
        'Content-Addressed Storage',
        'Delta Sync',
        'Conflicted Copy',
        'Long-Poll / WebSocket Cursor',
      ],
      slides: [
        {
          id: 'dropbox-motivating-primer',
          title: 'Why Whole-File Uploads & Locks Fail: Cloud Sync Vocabulary',
          subtitle:
            'Why editing 1 slide in a 40 MB deck must not re-upload 40 MB, a worked 2-device conflict trace, and plain-English cloud sync terms',
          tag: 'Case Study 1 · Motivating Primer',
          fragments: 1,
          takeaway:
            'Split mutable folder metadata from content-addressed SHA-256 chunks so 1-slide edits upload only changed bytes, and fork offline concurrent writes into conflicted copies instead of blocking laptops with locks.',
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
                    Motivating Problem: Whole-File Sync &amp; Offline Locks
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Editing <strong>1 slide</strong> inside a <strong>40 MB</strong> presentation on a naive sync client
                    re-uploads all 40 MB and pushes 40 MB to two other devices (<strong>120 MB</strong> of wasted
                    internet traffic for a 200 KB change). Meanwhile, central file locks fail whenever a laptop goes
                    offline on an airplane—locking out coworkers for hours.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Small-Number 2-Device Conflict Trace (base_rev=5)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Both Alice and Bob start at <code>base_rev=5</code>. Alice syncs first and writes{' '}
                    <code>rev=6</code>. Bob edits offline and later commits with <code>base_rev=5</code>. The server
                    runs Compare-And-Swap (<code>5 != 6</code>), keeps Alice&apos;s <code>rev=6</code> intact, and forks
                    Bob&apos;s upload as <code>deck (Alice&apos;s laptop (conflicted copy)).pptx</code>—zero bytes lost.
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Zero-Lookup Cloud Sync &amp; Storage Vocabulary</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.78rem',
                      lineHeight: 1.5,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>Split Metadata/Block Plane:</strong> Keeping small mutable folder trees and file versions
                      in SQL while storing multi-megabyte file chunks separately in object storage (S3).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Content-Addressed Storage (SHA-256):</strong> Naming each immutable chunk by its 256-bit
                      cryptographic hash so identical bytes uploaded anywhere are stored once.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Content-Defined Chunking (CDC, detailed in 10.1.2):</strong> Splitting files at sliding-window
                      byte fingerprints rather than fixed byte offsets so edits stay localized.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Delta Sync:</strong> Checking which chunk hashes the server already holds and uploading or
                      downloading only the changed chunks.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>zstd:</strong> Zstandard—fast lossless compression algorithm shrinking chunks before
                      network upload.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>AES-GCM:</strong> Authenticated symmetric encryption protecting each compressed chunk both
                      in transit and at rest on S3.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>CAS (Compare-And-Swap):</strong> Atomic conditional database update checking{' '}
                      <code>WHERE current_rev = expected_base_rev</code> to detect concurrent edits.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>DAU (Daily Active Users):</strong> Distinct users opening or syncing files within a 24-hour
                      window (e.g., 50M DAU out of 500M total accounts).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>WAN (Wide Area Network):</strong> Public internet links between user laptops/phones and
                      cloud data centers where upload bandwidth is slow and metered.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>ACID:</strong> Atomicity, Consistency, Isolation, Durability—relational database guarantees
                      preventing half-committed folder renames or missing chunks.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Begin with the two physical constraints that shape every cloud file sync engine like Dropbox. First,{' '}
                <strong>WAN bandwidth is precious</strong>: if a user tweaks one slide inside a 40 MB presentation,
                re-uploading the entire 40 MB file and fanning it out to three synced devices burns 120 MB of network
                traffic for a few kilobytes of real diff. Splitting files into chunks via{' '}
                <strong>Content-Defined Chunking (CDC, detailed in 10.1.2)</strong> and storing each immutable block in{' '}
                <strong>Content-Addressed Storage (SHA-256)</strong> enables <strong>Delta Sync</strong>—only dirty
                chunks compressed with <strong>zstd</strong> and encrypted with <strong>AES-GCM</strong> cross the wire.
              </p>
              <p>
                Second, <strong>offline laptops cannot hold central locks</strong>. In our small-number trace, Alice and
                Bob both begin from <code>base_rev=5</code>. Alice reconnects first and commits <code>rev=6</code> under{' '}
                <strong>ACID</strong> database guarantees. When Bob later submits <code>base_rev=5</code>, the{' '}
                <strong>CAS (Compare-And-Swap)</strong> guard sees <code>5 != 6</code> and safely branches Bob&apos;s
                version as a conflicted copy rather than overwriting Alice&apos;s work. Notice why the{' '}
                <strong>Split Metadata/Block Plane</strong> makes this fast across 50M <strong>DAU</strong>: SQL tracks
                tiny revision lists while S3 stores heavy immutable blobs.
              </p>
            </>
          ),
        },
        {
          id: 'dropbox-sizing-and-split-plane',
          title: 'Cloud File Sync Sizing & Metadata vs. Block-Store Separation',
          subtitle:
            '500M users (50M DAU), 100 PB/year raw uploads shrunk via block deduplication, and separating ACID file trees from immutable S3 SHA-256 chunks',
          tag: 'Case Study 1 · Basics & Sizing',
          fragments: 1,
          takeaway:
            'Keep mutable folder hierarchies and revision pointers in sharded SQL metadata, while storing immutable compressed/encrypted file chunks in S3 keyed by SHA-256 content hash.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Cloud Sync Capacity & Deduplication Savings Math"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Daily Write Volume Before vs. After Block Deduplication',
                    tex: String.raw`\text{Raw} = 50\text{M DAU} \times 5\text{ edits} \times 4\text{ MB} = 1\text{ PB/day} \;\xrightarrow{90\%\text{ delta dedup}}\; 100\text{ TB/day net}`,
                    note: 'Without delta chunking, editing 1 slide in a 40 MB PowerPoint re-uploads 40 MB across 3 devices (120 MB WAN traffic); chunking uploads only the 1–2 dirty chunks.',
                  },
                  {
                    label: '2. Metadata SQL QPS & Chunk Row Budget (4 MB Avg Chunk)',
                    tex: String.raw`\text{Net Chunks/day} = \frac{100\text{ TB}}{4\text{ MB}} = 25\text{M chunks/day} \approx 300\text{ inserts/s avg (3k/s peak)}`,
                    note: 'Metadata shards keyed by namespace_id comfortably absorb 3k/s ACID revision commits, while S3 absorbs all bulk megabytes via pre-signed URLs.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <DropboxSplitPlaneSvg />
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                        gap: '0.35rem 0.9rem',
                        fontSize: '0.76rem',
                        lineHeight: 1.45,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <strong>FS Watcher:</strong> OS file-system listener (FSEvents/inotify) noticing local saves
                        immediately without scanning the disk.
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <strong>SQLite:</strong> Embedded client-side SQL database tracking local file hashes and
                        pending upload state across laptop reboots.
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <strong>WS (WebSocket) / Long-Poll:</strong> Persistent notification channel waking peer devices
                        when a shared folder cursor advances.
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <strong>Pre-signed PUT:</strong> Time-limited S3 upload URL letting the client write chunks
                        directly to object storage, bypassing API servers.
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <strong>namespace_id:</strong> Partition key identifying a user&apos;s root drive or shared team
                        folder so all metadata queries stay on one SQL shard.
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <strong>FastCDC:</strong> Rolling-hash chunking engine (detailed in Section 10.1.2) that cuts
                        blocks cleanly around local edits.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two <strong>Derivation</strong> steps first to anchor the scale. In Step 1, 50M DAU
                averaging 5 edits of 4 MB files generate <code>1 PB/day</code> of raw logical volume, which 90% block
                deduplication compresses down to <code>100 TB/day</code> of net new data. In Step 2, dividing{' '}
                <code>100 TB/day</code> by a 4 MB average chunk yields <code>25M chunks/day</code>—just ~300 SQL
                inserts/s average and ~3,000/s at peak, easily served by sharded SQL partitioned by{' '}
                <code>namespace_id</code>.
              </p>
              <p>
                Now trace all three columns of <strong>DropboxSplitPlaneSvg</strong> from left to right. In the left
                column, the <strong>Sync Client Daemon</strong> watches saves via an OS <strong>FS Watcher</strong> and
                local <strong>SQLite</strong> state, chunks files via <strong>FastCDC + SHA-256</strong>, compresses with{' '}
                <code>zstd</code> + <code>AES-GCM</code>, and pulls remote updates over <strong>WS</strong> or
                long-poll. In the middle column, traffic splits cleanly: the <strong>Metadata Service + Sharded SQL</strong>{' '}
                control plane handles small ACID <code>file_revs</code> and CAS conflict checks, while the{' '}
                <strong>Block Edge + S3</strong> data plane accepts direct pre-signed <code>PUT</code> uploads keyed by{' '}
                <code>SHA-256</code> for cross-user zero-byte deduplication. In the right column, the{' '}
                <strong>Delta Notification Bus</strong> publishes a Kafka <code>namespace_id</code> cursor event to wake
                Laptop #2 and Phone so they run <code>GET /deltas?cursor=rev_412</code> and fetch only missing blocks.
              </p>
            </>
          ),
        },
        {
          id: 'dropbox-delta-sync-and-conflicts',
          title: 'Delta Sync Protocol & Offline Conflict Resolution',
          subtitle:
            'Walkthrough of check-before-upload, CAS parent_rev branching into conflicted copies, and multi-device cursor invalidation',
          tag: 'Case Study 1 · Sync Protocol',
          fragments: 1,
          takeaway:
            'Never silently overwrite concurrent offline edits; guard every file revision commit with an Optimistic Concurrency Check (parent_rev == server_head) and fork mismatches into an explicit conflicted copy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Delta Sync Commit & Multi-Device Conflict Safety"
                actors={[
                  { id: 'lap', label: 'Laptop A', sublabel: 'Offline Edit' },
                  { id: 'meta', label: 'Metadata API', sublabel: 'Sharded SQL' },
                  { id: 's3', label: 'Block Store', sublabel: 'S3 SHA-256' },
                  { id: 'phn', label: 'Laptop B', sublabel: 'Online Peer' },
                ]}
                steps={[
                  {
                    from: 'lap',
                    to: 'meta',
                    label: '1. POST /blocks/check {hashes: [h1, h2_new, h3]}',
                    detail: 'Metadata/Block index checks which SHA-256 hashes already exist; returns missing=[h2_new] + pre-signed S3 PUT URL.',
                    cost: '4 ms',
                  },
                  {
                    from: 'lap',
                    to: 's3',
                    label: '2. PUT missing chunk h2_new (zstd compressed)',
                    detail: 'Client uploads only the changed chunk directly to S3, bypassing metadata servers.',
                    cost: '1 chunk RTT',
                  },
                  {
                    from: 'lap',
                    to: 'meta',
                    label: '3. COMMIT file_id=99, base_rev=7 -> blocks=[h1,h2_new,h3]',
                    detail: 'Laptop B already committed rev=8 while Laptop A was offline! SQL CAS check (base_rev 7 != head 8) detects divergence.',
                    cost: 'CAS mismatch',
                    kind: 'fault',
                  },
                  {
                    from: 'meta',
                    to: 'lap',
                    label: '4. Fork rev=9 as "spec (Laptop A conflicted copy).md"',
                    detail: 'Preserves BOTH Laptop B’s rev=8 and Laptop A’s edits without losing a single byte, then emits delta cursor event.',
                    cost: 'Zero data loss',
                    kind: 'return',
                  },
                  {
                    from: 'meta',
                    to: 'phn',
                    label: '5. Push Cursor Wakeup -> GET /deltas?cursor=rev_8',
                    detail: 'Laptop B fetches only chunk h2_new and writes the conflicted copy side-by-side.',
                    cost: 'Real-time sync',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Cross-Device Sync Cardinal Rule: Never Silently Drop User Work">
                  Auto-merging arbitrary binary files—such as <strong>PSD</strong> (Adobe Photoshop layered files),{' '}
                  <strong>ZIP</strong> (compressed binary archives), or <strong>SQLite</strong> databases—is
                  impossible, and Last-Write-Wins (LWW) silently destroys whichever laptop synced second. Comparing the
                  client&apos;s starting revision (<code>base_rev</code>) against the server&apos;s latest revision (
                  <code>head_rev</code>) and branching on <code>base_rev != head_rev</code> into a timestamped conflicted
                  copy guarantees 100% durability.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk step by step through all five beats of the <strong>Delta Sync Commit</strong> sequence diagram. In
                Step 1, Laptop A calls <code>POST /blocks/check</code> with hashes <code>[h1, h2_new, h3]</code>; the
                metadata index sees <code>h1</code> and <code>h3</code> already in S3 and returns only{' '}
                <code>missing=[h2_new]</code> plus a pre-signed upload URL. In Step 2, Laptop A executes a direct{' '}
                <code>PUT</code> of the <code>zstd</code>-compressed chunk <code>h2_new</code> to S3, keeping bulk
                bytes off metadata API servers.
              </p>
              <p>
                In Step 3, Laptop A tries to <code>COMMIT</code> <code>file_id=99</code> claiming{' '}
                <code>base_rev=7</code>, but Laptop B committed <code>rev=8</code> while A was offline—so the SQL CAS
                check detects <code>base_rev (7) != head_rev (8)</code>. In Step 4, rather than overwriting Laptop
                B&apos;s work, the server forks <code>rev=9</code> as{' '}
                <code>&quot;spec (Laptop A conflicted copy).md&quot;</code>, achieving zero data loss. In Step 5, a push
                cursor wakeup prompts Laptop B to call <code>GET /deltas?cursor=rev_8</code> and pull only{' '}
                <code>h2_new</code>. As the LWW invariant callout emphasizes, binary formats like <code>PSD</code>,{' '}
                <code>ZIP</code>, and <code>SQLite</code> cannot be auto-merged, and local SQLite journaling lets the
                sync daemon resume cleanly if a laptop sleeps mid-upload.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fastcdc-rolling-hash-and-metadata-bloat',
      number: '10.1.2',
      title: 'Content-Defined Chunking (FastCDC / Rabin) & Metadata Bloat Bounds',
      depth: 'mechanism',
      prerequisites: [
        'Section 10.1.1 (Cloud File Sync Split Plane)',
      ],
      summary:
        'Mathematical boundary-shift immunity of Rabin fingerprinting and FastCDC Gear hashing, step-by-step Gear-hash chunker code, and avoiding the chunk-metadata row explosion trap.',
      terms: [
        'Content-Defined Chunking (CDC)',
        'FastCDC',
        'Rabin Fingerprinting',
        'Chunk-Metadata Bloat',
      ],
      slides: [
        {
          id: 'cdc-boundary-shift-immunity-theory',
          title: 'Formal Theory: Why Fixed Chunks Fail & How FastCDC Guarantees Sync',
          subtitle:
            'Proving why a 1-byte prepend breaks 100% of fixed-offset chunks—and how rolling-hash zero-masking localizes shifts to 1 chunk',
          tag: 'Foundations & Formal Theory',
          fragments: 1,
          takeaway:
            'Content-Defined Chunking cuts whenever a rolling hash over a sliding byte window matches (H & mask) == 0, bounding boundary shifts strictly to the edited chunk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Small-Number Byte-Window Intuition (Inserting 1 Byte at Offset 0)
                </div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.79rem', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                  Suppose a 12 MB file has three 4 MB chunks: <code>C0 [0..4MB)</code>, <code>C1 [4..8MB)</code>,{' '}
                  <code>C2 [8..12MB)</code>. Inserting <strong>1 byte at byte 0</strong> under fixed 4 MB offsets pushes
                  byte 4,194,303 into Chunk 1 and byte 8,388,607 into Chunk 2—changing <strong>3/3 SHA-256 hashes</strong>.
                  With a <strong>rolling Gear hash</strong>, boundaries depend only on local bytes, so the chunker finds
                  the same zero-mask cut pattern at the end of <code>C0</code>; <code>C1</code> and <code>C2</code>{' '}
                  stay <strong>100% byte-identical</strong>!
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.35rem 0.85rem',
                    fontSize: '0.75rem',
                    lineHeight: 1.44,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>Cut_k &amp; S:</strong> Fixed cut byte offset <code>k · S</code> where <code>S</code> is
                    the fixed chunk size (e.g., 4 MB).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>H_t &amp; G[b_t]:</strong> 64-bit rolling fingerprint at byte <code>t</code> updated from the
                    256-entry random <strong>Gear lookup table</strong> <code>G[b_t]</code>.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>M_k &amp; E[L]=2^k:</strong> Bitmask with <code>k</code> low 1-bits; matching{' '}
                    <code>(H_t &amp; M_k) = 0</code> occurs once per <code>2^k</code> bytes on average.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>S_min, S_avg, M_hard, M_easy:</strong> Skip hashing below <code>S_min</code>, use stricter{' '}
                    <code>M_hard</code> below <code>S_avg</code>, and looser <code>M_easy</code> above <code>S_avg</code>.
                  </div>
                  <div style={{ minWidth: 0, gridColumn: '1 / -1' }}>
                    <strong>Rabin polynomial modulo:</strong> Classic CDC rolling hash computing remainder arithmetic
                    over finite field <code>GF(2)</code> (~300–500 MB/s), which FastCDC replaces with simple shift-add
                    Gear table lookups (~2–4 GB/s).
                  </div>
                </div>
              </div>

              <Derivation
                title="FastCDC / Rabin Content-Defined Chunking Math"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Fixed-Size Chunk Failure Under Byte Insertion',
                    tex: String.raw`\text{Cut}_k = k \cdot S \implies \Delta\text{offset} = +1\text{ B at }0 \implies \forall k \ge 0,\; \text{SHA256}(C'_k) \ne \text{SHA256}(C_k)`,
                    note: 'Fixed 4 MB offsets shift every byte across every boundary downstream—yielding 0% deduplication on prepends or header edits.',
                  },
                  {
                    label: '2. Rolling-Hash Cut Condition & Expected Chunk Length',
                    tex: String.raw`H_t = \big((H_{t-1} \ll 1) + G[b_t]\big) \bmod 2^{64}, \quad \text{Cut at } t \iff (H_t \mathbin{\&} M_k) = 0 \implies E[L] = 2^k`,
                    note: 'FastCDC replaces expensive Rabin polynomial modulo with a 256-entry random Gear lookup table (10× faster CPU throughput), cutting at k=16 -> 64 KB or k=22 -> 4 MB avg.',
                  },
                  {
                    label: '3. FastCDC Normalized Chunking (Tighter Size Variance)',
                    tex: String.raw`L < S_{\min}\text{ skip};\quad S_{\min} \le L < S_{\text{avg}} \text{ use strict } M_{\text{hard}};\quad L \ge S_{\text{avg}} \text{ use relaxed } M_{\text{easy}}`,
                    note: 'Using a tighter mask before S_avg and looser mask after S_avg eliminates tiny 1 KB chunks and giant 32 MB chunks while preserving shift immunity.',
                  },
                ]}
              />

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Boundary-Shift Immunity Guarantee">
                  Because the cut point <code>t</code> depends <strong>only on the local sliding window</strong> of bytes
                  preceding <code>t</code>, inserting 1 byte at offset 0 only changes chunks up to the next matching{' '}
                  <code>(H_t &amp; mask) == 0</code> cut point—every remaining chunk boundary in a 10 GB VM image stays
                  byte-for-byte identical!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all three steps of the <strong>FastCDC / Rabin Derivation</strong> alongside the 12 MB
                byte-window intuition strip above it. In Step 1, fixed cut offsets <code>Cut_k = k · S</code> fail
                catastrophically whenever even <code>1 byte</code> is prepended at offset 0: shifting every downstream
                byte by +1 invalidates <code>SHA256(C&apos;_k)</code> for all <code>k &gt;= 0</code> (0% deduplication).
              </p>
              <p>
                In Step 2, FastCDC replaces costly <strong>Rabin polynomial modulo</strong> over <code>GF(2)</code>{' '}
                (~300–500 MB/s per core) with a 256-entry <code>uint64</code> <strong>Gear lookup table</strong>{' '}
                <code>G[b_t]</code> (~2–4 GB/s per core), computing <code>H_t = ((H_{'{t-1}'} &lt;&lt; 1) + G[b_t]) mod 2^64</code>{' '}
                and cutting whenever <code>(H_t &amp; M_k) = 0</code>, giving expected chunk length <code>E[L] = 2^k</code>.
                In Step 3, normalized chunking skips hashing below <code>S_min</code>, applies stricter{' '}
                <code>M_hard</code> before <code>S_avg</code>, and switches to looser <code>M_easy</code> after{' '}
                <code>S_avg</code> to tighten variance while preserving the Boundary-Shift Immunity Guarantee.
              </p>
            </>
          ),
          references: [
            {
              label: 'FastCDC: A Fast and Efficient Content-Defined Chunking Approach for Data Deduplication',
              authors: 'Wen Xia et al.',
              venue: 'USENIX ATC',
              year: 2016,
              note: 'Introduces Gear-based rolling hashing, cut-point skipping, and normalized chunking for 3–10× faster CDC than Rabin.',
            },
          ],
        },
        {
          id: 'fastcdc-code-and-metadata-bloat',
          title: 'FastCDC Implementation & Avoiding Chunk-Metadata Bloat',
          subtitle:
            'Stepping through normalized FastCDC in Rust/Python and sizing the chunk-index explosion trap',
          tag: 'Internals & Failure Modes',
          fragments: 1,
          takeaway:
            'Tune average chunk size to balance delta granularity against SQL/index metadata overhead—tiny 4 KB chunks across 100 PB explode metadata to tens of trillions of rows.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Normalized FastCDC Rolling Gear Hash Chunker"
                filename="fastcdc.py"
                language="python"
                code={`def fastcdc_chunks(data: bytes, gear: list[int],
                   min_sz=262_144, avg_sz=1_048_576, max_sz=4_194_304):
    MASK_HARD = (1 << 21) - 1  # stricter mask before avg_sz
    MASK_EASY = (1 << 19) - 1  # looser mask after avg_sz
    pos, n = 0, len(data)
    while pos < n:
        end_limit = min(n, pos + max_sz)
        cur = min(end_limit, pos + min_sz)  # skip < min_sz
        fp = 0
        while cur < end_limit:
            fp = ((fp << 1) + gear[data[cur]]) & 0xFFFF_FFFF_FFFF_FFFF
            mask = MASK_HARD if (cur - pos) < avg_sz else MASK_EASY
            if (fp & mask) == 0:
                break
            cur += 1
        yield data[pos:cur]
        pos = cur`}
                steps={[
                  {
                    title: '1. Min-Size Skip Optimization',
                    lines: [7, 8],
                    tag: 'SPEED',
                    explanation:
                      'Skips hashing the first min_sz bytes of every chunk entirely, cutting Gear CPU loops by 25–50% and preventing tiny degenerate chunks.',
                  },
                  {
                    title: '2. Shift-Add Gear Table Update',
                    lines: [10, 11],
                    tag: 'GEAR',
                    explanation:
                      'Single shift + lookup + add replaces Rabin polynomial division; masking with 0xFFFF_FFFF_FFFF_FFFF keeps fp within 64 bits and implicitly slides a ~64-byte window.',
                  },
                  {
                    title: '3. Two-Mask Normalized Cut & Max Cap',
                    lines: [12, 13, 14, 15],
                    tag: 'NORM',
                    explanation:
                      'Uses MASK_HARD below avg_sz and MASK_EASY above avg_sz (capped at max_sz) to tighten chunk size distribution around 1 MB.',
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.35rem 0.85rem',
                    fontSize: '0.75rem',
                    lineHeight: 1.45,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>CDC (Content-Defined Chunking):</strong> Splitting byte streams by rolling-hash content
                    triggers rather than fixed byte offsets.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Gear:</strong> 256-entry table of pseudo-random 64-bit integers enabling single-cycle byte
                    hash updates.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>0xFFFF_FFFF_FFFF_FFFF:</strong> Hexadecimal 64-bit unsigned all-ones mask keeping Python
                    arbitrary-precision ints bounded to <code>uint64</code>.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Delta Packs:</strong> Multi-megabyte S3 containers bundling fine-grained 64 KB CDC sub-chunks
                    from active files so object counts stay small.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Failure Mode: Chunk-Metadata Bloat (4 KB vs. 4 MB)">
                  At <strong>100 PB</strong> of stored data, picking <code>4 KB</code> chunks creates{' '}
                  <code>2.5 × 10^13</code> (25 trillion) chunk rows—requiring <strong>~2.5 PB of metadata RAM/SSD</strong>{' '}
                  just for SHA-256 index pointers! Using <code>1–4 MB</code> CDC chunks for cold blobs (and 64 KB CDC
                  only inside active <strong>Delta Packs</strong>) cuts metadata volume by <strong>250–1,000×</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three <strong>CodeWalkthrough</strong> steps in <code>fastcdc_chunks</code>. First, lines
                7–8 jump <code>cur</code> immediately past <code>min_sz</code> (256 KB), skipping Gear hash computation
                across the minimum chunk floor to boost throughput by 25–50% and eliminate tiny degenerate blocks. Second,
                lines 10–11 compute <code>fp = ((fp &lt;&lt; 1) + gear[data[cur]]) &amp; 0xFFFF_FFFF_FFFF_FFFF</code>,
                using the 64-bit hex mask to emulate unsigned <code>uint64</code> wrap-around so old bytes naturally
                shift out after ~64 bytes. Third, lines 12–15 apply <code>MASK_HARD</code> (21 zero-bits, ~2 MB mean)
                below <code>avg_sz</code> and <code>MASK_EASY</code> (19 zero-bits, ~512 KB mean) above{' '}
                <code>avg_sz</code>, bounding chunks cleanly up to <code>max_sz</code> (4 MB).
              </p>
              <p>
                Then examine the <strong>4 KB vs. 4 MB metadata bloat math</strong>: at <code>100 PB</code> stored, 4 KB
                chunks create <code>100 PB / 4 KB = 2.5 × 10^13</code> (25 trillion) index rows—demanding ~2.5 PB of
                RAM/SSD just to index SHA-256 pointers! Choosing 1–4 MB CDC chunks for cold blobs cuts metadata by
                250–1,000×, while bundling 64 KB active-edit chunks inside multi-megabyte <strong>Delta Packs</strong>{' '}
                (and packfiles for tiny source files) avoids S3 per-PUT billing and ~128 B/object index overhead.
              </p>
            </>
          ),
        },
        {
          id: 'check-cdc-and-file-sync',
          title: 'Retrieval Check: FastCDC & Cloud File Sync Architecture',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Check · Section 10.1.2',
          fragments: 0,
          takeaway:
            'FastCDC isolates byte insertions to a single local chunk, while keeping average chunk sizes around 1–4 MB avoids metadata index blowup.',
          visual: (
            <CheckQuestion
              scenario="An engineering team uploads 80 GB virtual machine disk images daily that differ mostly by a 512-byte header update at offset 0. Currently, they split files into fixed 4 MB chunks and also complain that metadata queries are slow after testing a 4 KB chunk size."
              prompt="Which chunking strategy solves both the 100% re-upload on header shifts AND the chunk-metadata table bloat?"
              correctId="a"
              options={[
                {
                  id: 'a',
                  label: 'Normalized FastCDC with ~1–4 MB target chunk size and SHA-256 content-addressed S3 blocks',
                  detail: 'Isolates the offset-0 header change to Chunk 0 (~99% dedup) while keeping metadata rows 250–1,000× smaller than 4 KB chunks.',
                },
                {
                  id: 'b',
                  label: 'Keep fixed 4 MB chunks and force users to append edits only at EOF',
                  detail: 'Fails for VM headers, tar archives, and normal document edits.',
                },
                {
                  id: 'c',
                  label: 'Switch to fixed 4 KB chunks stored one-per-row in PostgreSQL BYTEA columns',
                  detail: 'Suffers both boundary-shift misses and massive DB storage/index bloat.',
                },
                {
                  id: 'd',
                  label: 'Proxy every 80 GB upload synchronously through API servers before hashing',
                  detail: 'Exhausts API server NICs and still misses deduplication if chunking is fixed-offset.',
                },
              ]}
              explanation="Normalized FastCDC (~1–4 MB) cuts boundaries from local byte windows via Gear hashing so an offset-0 header edit only invalidates Chunk 0, while avoiding the trillion-row metadata explosion caused by 4 KB chunking."
            />
          ),
          notes: (
            <>
              <p>
                Verify your reasoning across all four choices before moving on. Option <strong>(a)</strong> solves both
                failure modes simultaneously: normalized FastCDC uses local Gear-hash cut triggers so the 512-byte header
                edit at offset 0 only invalidates Chunk 0 (preserving ~99% SHA-256 deduplication across the remaining
                80 GB VM image), while keeping target chunk sizes at 1–4 MB avoids the 250–1,000× row explosion of 4 KB
                chunks.
              </p>
              <p>
                Option <strong>(b)</strong> fails because real VM disk headers and archive containers cannot be rewritten as
                append-only logs; option <strong>(c)</strong> combines the worst of both worlds (fixed-offset shift misses
                plus massive PostgreSQL <code>BYTEA</code> table bloat); and option <strong>(d)</strong> saturates API
                server NICs instead of using direct pre-signed S3 <code>PUT</code>s. Next in Section 10.1.3, we shift from
                asynchronous file sync to sub-100 ms multi-user <strong>Collaborative Workspaces (Google Docs / Figma)</strong>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'collaborative-editing-ot-vs-crdt',
      number: '10.1.3',
      title: 'Case Study 2: Collaborative Workspaces (Google Docs / Figma) — OT vs. CRDT',
      depth: 'mechanism',
      prerequisites: [
        'Section 9.1.1 (WebSocket Gateways & Sticky Routing)',
        'Section 4.2.3 (Causal Ordering & CRDTs)',
      ],
      summary:
        'Multi-cursor live state convergence via Operational Transformation (TP1 invariant) vs. Sequence CRDTs (RGA/Yjs), separating durable document op-logs from lossy presence ephemerals, and solving CRDT tombstone memory blowup.',
      terms: [
        'Operational Transformation (OT)',
        'Sequence CRDT (RGA / Yjs)',
        'TP1 Convergence Invariant',
        'Tombstone Compaction',
      ],
      slides: [
        {
          id: 'collab-ot-crdt-motivating-primer',
          title: 'Why Concurrent Typing Diverges: OT vs. CRDT Primer',
          subtitle:
            'How simultaneous edits to "CATS" corrupt naive index replay, a worked OT vs. CRDT trace, and plain-English collaboration terms',
          tag: 'Case Study 2 · Motivating Primer',
          fragments: 1,
          takeaway:
            'Naive replay of concurrent character indices diverges permanently; OT transforms incoming indices on a central sequencer, whereas Sequence CRDTs attach immutable causal IDs to every character so edits commute anywhere.',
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
                    Motivating Problem: Naive Replay on &quot;CATS&quot;
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Both Alice and Bob view <code>&quot;CATS&quot;</code> (<code>0:C, 1:A, 2:T, 3:S</code>). Alice
                    inserts <code>&apos;A&apos;</code> at index 2 (<code>ins(2,&apos;A&apos;)</code> →{' '}
                    <code>&quot;CAATS&quot;</code>) while Bob simultaneously deletes index 1 (<code>del(1)</code> →{' '}
                    <code>&quot;CTS&quot;</code>). Without coordination, Alice applies <code>del(1)</code> to{' '}
                    <code>&quot;CAATS&quot;</code> → <code>&quot;CATS&quot;</code>, while Bob applies{' '}
                    <code>ins(2,&apos;A&apos;)</code> to <code>&quot;CTS&quot;</code> → <code>&quot;CTAS&quot;</code>!
                    The document diverges forever.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Small-Number Worked Trace: OT vs. CRDT Convergence
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    <strong>Under OT:</strong> The central sequencer applies Bob&apos;s <code>del(1)</code> first (
                    <code>&quot;CTS&quot;</code>) and transforms Alice&apos;s <code>ins(2,&apos;A&apos;)</code> →{' '}
                    <code>ins(1,&apos;A&apos;)</code>, yielding <code>&quot;CATS&quot;</code> on both screens.{' '}
                    <strong>Under CRDT:</strong> Characters carry immutable IDs (<code>C₁, A₂, T₃, S₄</code>); Alice
                    inserts <code>A₅</code> after <code>A₂</code>/before <code>T₃</code> and Bob marks <code>A₂</code>{' '}
                    as a hidden tombstone—so both clients converge to <code>&quot;CATS&quot;</code> regardless of
                    arrival order.
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Zero-Lookup Collaborative Editing Vocabulary</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.78rem',
                      lineHeight: 1.5,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>OT (Operational Transformation):</strong> Protocol where a central room server rewrites
                      positional indices of concurrent edits against earlier committed edits.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>TP1 (Transformation Property 1):</strong> Mathematical rule requiring two transformed
                      concurrent operations to produce the exact same document state regardless of application order.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>CRDT (Conflict-Free Replicated Data Type):</strong> Data structure whose concurrent edits
                      merge deterministically without a central coordinator.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>RGA (Replicated Growable Array):</strong> Foundational Sequence CRDT linking each inserted
                      character to its left causal neighbor ID.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Lamport Clock:</strong> Logical counter incremented on every edit so{' '}
                      <code>(client_id, lamport_clock)</code> creates a global tie-breaking total order.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Tombstone:</strong> Deleted CRDT character kept hidden in memory so late offline edits
                      that anchored next to it can still find their position.
                    </div>
                    <div style={{ minWidth: 0, gridColumn: '1 / -1' }}>
                      <strong>GC (Garbage Collection):</strong> Background compaction that folds or drops old
                      tombstones once all collaborators have observed the deletion (or inside a server snapshot).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Start from the concrete character-index bug on <code>&quot;CATS&quot;</code>. Because plain array
                indices shift whenever someone inserts or deletes an earlier character, applying raw positional edits in
                opposite network arrival orders leaves Alice with <code>&quot;CATS&quot;</code> and Bob with{' '}
                <code>&quot;CTAS&quot;</code>—an unrecoverable split-brain document.
              </p>
              <p>
                Compare the two classic remedies in the worked trace. <strong>OT (Operational Transformation)</strong>{' '}
                keeps lightweight integer offsets and relies on a central room sequencer to satisfy{' '}
                <strong>TP1 (Transformation Property 1)</strong>: after Bob&apos;s <code>del(1)</code> shrinks the
                string by 1 before index 2, the server shifts Alice&apos;s <code>ins(2,&apos;A&apos;)</code> down to{' '}
                <code>ins(1,&apos;A&apos;)</code> so both converge on <code>&quot;CATS&quot;</code>.{' '}
                <strong>Sequence CRDTs</strong> such as <strong>RGA (Replicated Growable Array)</strong> eliminate the
                central index rewriter by giving every character a permanent <code>(client_id, lamport_clock)</code> ID
                using a <strong>Lamport Clock</strong>. Deleted characters remain temporarily as hidden{' '}
                <strong>Tombstones</strong> until periodic <strong>GC (Garbage Collection)</strong> compacts them once
                causally safe.
              </p>
            </>
          ),
        },
        {
          id: 'ot-tp1-vs-sequence-crdt',
          title: 'Multi-Cursor Convergence: OT (TP1) vs. Sequence CRDTs',
          subtitle:
            'Why concurrent positional edits diverge without transformation or causal item IDs—and exact convergence invariants for both models',
          tag: 'Case Study 2 · Formal Convergence',
          fragments: 1,
          takeaway:
            'OT guarantees convergence via a central sequencer transforming concurrent positional offsets (TP1); Sequence CRDTs assign globally unique causal IDs to every element so concurrent edits commute without a central server.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <OtVsCrdtSvg />

              <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.35rem 0.85rem',
                    fontSize: '0.75rem',
                    lineHeight: 1.45,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>Yjs:</strong> Production open-source CRDT engine packing contiguous keystrokes into compact
                    run-length structs for sub-millisecond merges.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Automerge:</strong> Cross-platform JSON/text CRDT library (Rust + WASM) focused on local-first
                    offline document histories.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>State-vector diff:</strong> Compact <code>&#123;client_id: max_clock&#125;</code> summary
                    exchanged on reconnect so peers send only missing edit ranges.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>ACI (Associative, Commutative, Idempotent):</strong> Algebraic laws ensuring merges yield
                    the same document regardless of grouping, order, or duplicate delivery.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="OT TP1 Property vs. CRDT Strong Eventual Consistency">
                  In <strong>OT</strong>, two concurrent operations <code>o_a</code> and <code>o_b</code> converge iff{' '}
                  <code>T(o_a, o_b) ∘ o_b ≡ T(o_b, o_a) ∘ o_a</code> (TP1), enforced cleanly by a{' '}
                  <strong>single-writer room sequencer</strong> (Google Docs). In <strong>Sequence CRDTs</strong> (
                  <code>Yjs</code> / <code>RGA</code>), each insert carries <code>(client_id, lamport_clock)</code> and
                  left/right origin pointers, making <code>merge</code> commutative, associative, and idempotent across
                  any offline topology!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of <strong>OtVsCrdtSvg</strong> side by side. On the left,{' '}
                <strong>Operational Transformation (Google Docs)</strong> receives Alice&apos;s{' '}
                <code>ins(2,&apos;A&apos;)</code> and Bob&apos;s <code>del(1)</code> both based at <code>rev=5</code>.
                The central sequencer transforms Alice&apos;s offset against Bob&apos;s deletion:{' '}
                <code>T(ins(2,&apos;A&apos;), del(1)) -&gt; ins(1,&apos;A&apos;)</code>. OT enjoys tiny metadata
                overhead (just plain integer character offsets plus a central op-log), at the cost of requiring a central
                authority to assign a total server revision order; offline edits queue locally and rebase upon reconnect.
              </p>
              <p>
                On the right, <strong>Sequence CRDTs (Yjs / Automerge / RGA)</strong> tag every character with an
                immutable <code>(client_id, lamport_clock)</code> ID and left/right origin pointers so{' '}
                <code>merge</code> is <strong>Associative, Commutative, and Idempotent (ACI)</strong>. That enables
                peer-to-peer, multi-region, and long-offline merges using compact <strong>state-vector diffs</strong>,
                though deleted items remain as tombstones until GC compaction. Remember also how <strong>Figma</strong>{' '}
                adapts this for 2D design canvases: a 2D scene graph of objects with property-level{' '}
                <strong>Last-Write-Wins (LWW) Maps</strong> and fractional indexing for layer Z-order routed through an
                authoritative 60 Hz WebSocket room server.
              </p>
            </>
          ),
        },
        {
          id: 'presence-ephemerals-and-tombstone-gc',
          title: 'Presence Ephemerals, Op-Log Snapshots & CRDT Tombstone Blowup',
          subtitle:
            'Isolating 30 Hz cursor telemetry from durable WAL op-logs and compacting CRDT deletion tombstones before cold-open latency collapses',
          tag: 'Case Study 2 · Failure Modes & GC',
          fragments: 1,
          takeaway:
            'Never write cursor/selection ephemerals to the document database, and run causally-stable snapshot compaction to garbage-collect CRDT deletion tombstones.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Collaborative Doc Lifecycle: Tombstone Blowup vs. Snapshot Compaction"
                columns={['Document Metric', 'Observed State', 'Mitigation']}
                steps={[
                  {
                    label: '1. Fresh Doc',
                    status: 'normal',
                    summary: '10 active editors open a 5 KB design doc; WebSocket room separates durable ops from cursor presence.',
                    state: {
                      'Visible Text': '5 KB (5,000 chars)',
                      'Tombstones': '0',
                      'Cursor Traffic': '30 Hz WebSocket ephemeral (0 DB writes)',
                      'Cold-Open Time': '12 ms',
                    },
                  },
                  {
                    label: '2. 6 Months Edits',
                    status: 'fault',
                    summary: 'After 200k inserts/deletes with uncompacted CRDT tombstones, every deleted char remains in the state graph.',
                    state: {
                      'Visible Text': '6 KB (6,000 chars)',
                      'Tombstones': '194,000 hidden nodes (18.4 MB)',
                      'Cursor Traffic': 'Healthy (unpersisted)',
                      'Cold-Open Time': '1,450 ms (CPU + wire stall!)',
                    },
                  },
                  {
                    label: '3. Snapshot Compaction',
                    status: 'ok',
                    summary: 'Room server checkpoints base state every 500 ops, folds causally-stable tombstones (Yjs GC), and trims old op-log.',
                    state: {
                      'Visible Text': '6 KB',
                      'Tombstones': 'GC’d inside S3/Postgres snapshot (14 KB)',
                      'Op-Log Tail': 'Last 200 ops in Redis WAL',
                      'Cold-Open Time': '18 ms (1 snapshot + tail ops)',
                    },
                  },
                ]}
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.8rem' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.35rem 0.85rem',
                    fontSize: '0.75rem',
                    lineHeight: 1.45,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>WAL (Write-Ahead Log):</strong> Append-only durable log recording the recent tail of
                    accepted document operations before periodic checkpointing.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>op-log:</strong> Ordered stream of character/object edit operations applied to reconstruct a
                    collaborative document.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Tombstones &amp; Yjs GC:</strong> Hidden deleted CRDT nodes compacted by <code>Yjs GC</code>{' '}
                    into tiny empty ID-range spans once deletions are causally observed.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>S3/Postgres snapshot:</strong> Compacted binary document checkpoint written every ~500 ops so
                    newly joining tabs never replay 6 months of history.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Dual-Channel Collaborative Room Architecture">
                  Split WebSocket frames into two channels: (1) <strong>Durable Document Ops</strong> (ordered, persisted
                  to room WAL + S3 snapshot every ~500 ops), and (2) <strong>Ephemeral Presence</strong> (mouse cursors,
                  typing indicators, viewport bounds—throttled to 50–100 ms, dropped on backpressure,{' '}
                  <em>never persisted</em>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace all three stages of the <strong>Collaborative Doc Lifecycle</strong> in <strong>StateTrace</strong>.
                In Stage 1 (<em>Fresh Doc</em>), 10 active editors collaborate on 5 KB of visible text with zero
                tombstones, 30 Hz ephemeral cursor frames producing zero DB writes, and a crisp <code>12 ms</code>{' '}
                cold-open time. In Stage 2 (<em>6 Months Edits</em>), 200,000 inserts and deletes leave{' '}
                <code>194,000</code> hidden tombstone nodes totaling <code>18.4 MB</code> in the CRDT graph—spiking
                cold-open hydration to <code>1,450 ms</code> of network and CPU parse stalls even though visible text is
                only 6 KB.
              </p>
              <p>
                In Stage 3 (<em>Snapshot Compaction</em>), the room server checkpoints base state every ~500 ops into an{' '}
                <strong>S3/Postgres snapshot</strong>, runs <strong>Yjs GC</strong> to fold causally-stable deleted
                ranges into lightweight <code>GC</code> ID spans (shrinking the snapshot to <code>14 KB</code>), and trims
                old history down to the last 200 ops in a Redis <strong>WAL</strong> <strong>op-log</strong>—restoring{' '}
                <code>18 ms</code> cold opens. Finally, enforce the <strong>Dual-Channel Collaborative Room</strong> rule:
                never persist 30 Hz mouse cursors or typing indicators to durable storage; throttle them to 50–100 ms
                and drop frames freely under backpressure.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'local-first-sync-sota-2026',
      number: '10.1.4',
      title: '2024–2026 SOTA: Local-First Reactive Sync Engines (Zero, ElectricSQL, Yjs)',
      depth: 'sota',
      prerequisites: [
        'Section 10.1.3 (OT vs. CRDT Convergence)',
        'Section 5.1.2 (Change Data Capture / Logical Replication)',
      ],
      summary:
        'How 2024–2026 local-first sync engines—ElectricSQL, Zero (Rocicorp), and Yjs compaction—replace hand-rolled REST polling + Redux caches with reactive WAL-to-SQLite synchronization.',
      terms: [
        'Local-First Software',
        'ElectricSQL',
        'Zero (Rocicorp)',
        'Incremental View Maintenance (IVM)',
      ],
      slides: [
        {
          id: 'local-first-motivating-primer',
          title: 'Why REST Spinners Break Offline UX: Local-First Sync Primer',
          subtitle:
            'Eliminating 200 ms loading spinners with an embedded SQLite/IndexedDB mirror, a worked Shapes/IVM delta trace, and local-first terms',
          tag: '2024–2026 SOTA · Motivating Primer',
          fragments: 1,
          takeaway:
            'Local-first sync streams authorized PostgreSQL WAL deltas into a client-side SQLite/IndexedDB store so UI queries render in 0 ms and mutations apply optimistically even offline.',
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
                    Motivating Problem: Why Standard REST Endpoints Fail Offline UX
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Traditional web apps fire <code>GET /api/tasks</code> on every tab switch, blocking the UI behind
                    50–250 ms loading spinners and stale hand-coded client caches. On a flaky train connection or offline
                    laptop, reads show blank screens and button clicks fail outright instead of queuing cleanly.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Small-Number Shapes / IVM Delta Sync Trace
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    A teammate checks off task #42 → <strong>Postgres WAL row #42</strong> emits{' '}
                    <code>UPDATE tasks SET done=true WHERE org_id=&apos;acme&apos;</code> → the sync server matches the{' '}
                    <code>acme</code> Shape → streams a tiny delta over <strong>SSE</strong> → the browser&apos;s{' '}
                    <strong>IndexedDB / IVM</strong> view updates immediately with <strong>0 ms UI lag</strong>!
                  </p>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Zero-Lookup Local-First Sync Vocabulary</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.78rem',
                      lineHeight: 1.5,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>Local-First:</strong> Architecture storing a working replica of active user data inside the
                      client so reads and edits run locally at memory speed while syncing in the background.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>SQLite / IndexedDB:</strong> Embedded browser/desktop persistence engines (WASM SQLite or
                      browser IndexedDB) holding the client&apos;s reactive partial replica across tab reloads.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Shapes:</strong> Filtered, tenant-scoped table subsets (e.g.,{' '}
                      <code>tasks WHERE org_id = $1</code>) synced continuously to authorized clients.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>IVM (Incremental View Maintenance):</strong> Query engine technique that updates cached
                      join/filter results incrementally per row delta in &lt; 1 ms instead of re-running full SQL scans.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>SSE (Server-Sent Events):</strong> Lightweight unidirectional HTTP stream pushing live
                      database row deltas from server/CDN to connected browser tabs.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>PostgreSQL Logical Replication WAL:</strong> Postgres Write-Ahead Log stream emitting
                      committed row-level inserts, updates, and deletes in exact commit order.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>P99:</strong> 99th-percentile latency boundary—with local-first reads, P99 UI query
                      latency drops from ~200 ms over the network to ~0.2 ms in-browser.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>RTT (Round-Trip Time):</strong> Network travel time from browser to API server and back,
                      eliminated entirely from the interactive read critical path.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast classic request-response web apps with modern <strong>Local-First</strong> synchronization. In
                a standard REST architecture, every route transition pays a full network <strong>RTT</strong> (50–250 ms
                at <strong>P99</strong>) plus server query execution, leaving users staring at loading spinners and
                breaking completely offline.
              </p>
              <p>
                Walk through the small-number <strong>Shapes / IVM</strong> delta trace to see how reactive sync removes
                network latency from the read path: when a coworker updates row #42 in PostgreSQL, the{' '}
                <strong>PostgreSQL Logical Replication WAL</strong> captures the commit once and passes it to the sync
                engine. Any subscriber holding an authorized <strong>Shape</strong> (<code>WHERE org_id=&apos;acme&apos;</code>)
                receives the tiny delta over <strong>SSE (Server-Sent Events)</strong>, updates its local{' '}
                <strong>SQLite / IndexedDB</strong> replica, and refreshes complex joined UI views via{' '}
                <strong>IVM (Incremental View Maintenance)</strong> in sub-millisecond memory time with zero UI lag.
              </p>
            </>
          ),
        },
        {
          id: 'local-first-zero-electricsql-yjs',
          title: '2024–2026 SOTA: Local-First Sync (Zero, ElectricSQL, Yjs)',
          subtitle:
            'Streaming Postgres logical replication shapes to client-side SQLite/IndexedDB for sub-1 ms UI reads and optimistic offline mutations',
          tag: '2024–2026 SOTA · Local-First',
          fragments: 1,
          takeaway:
            'Modern local-first engines turn PostgreSQL into a reactive sync hub: ElectricSQL streams immutable Shapes from the Postgres WAL, Zero adds client-side IVM queries + optimistic mutations, and Yjs handles rich-text CRDTs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. ElectricSQL (Postgres WAL -&gt; Shapes)</div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                    Reads the <strong>PostgreSQL logical replication WAL</strong> once and fans out filtered{' '}
                    <em>Shapes</em> (partial table subsets like <code>WHERE org_id = $1</code>) over cacheable HTTP/SSE
                    long-polls—leveraging CDN/Nginx caching for massive read fan-out to local client SQLite/IndexedDB.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Zero (Rocicorp Client IVM)</div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                    Syncs an authorized partial replica into the browser and runs{' '}
                    <strong>Incremental View Maintenance (IVM)</strong> so complex relational joins execute locally in
                    &lt; 1 ms, paired with instant optimistic local mutations and automatic server-authoritative rebasing.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">3. Yjs (Rich-Text CRDT + Compaction)</div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                    Pairs cleanly alongside relational sync engines to handle character-level collaborative rich text
                    inside the same workspace, using state-vector diffs and periodic structural GC compaction to keep
                    long-lived doc footprints tiny.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    4. Auth Boundary (Read Shapes &amp; Mutators)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                    Clients are untrusted: enforce tenant authorization on every read <strong>Shape</strong> predicate
                    (preventing cross-org leaks) and execute optimistic write <strong>mutators</strong> on the server
                    with full permission &amp; invariant checks before committing to Postgres.
                  </div>
                </div>
              </div>

              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="Why Local-First Sync Changes SaaS Latency Physics">
                  Instead of loading spinners on every route change (50–250 ms server RTT), local-first apps read
                  directly from an in-browser reactive SQLite/IVM store (<strong>0.2 ms P99</strong>) while the sync
                  engine handles background delta catch-up, conflict rebasing, and offline queues transparently.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all four cards in the 2×2 architectural matrix. First, <strong>ElectricSQL</strong> tails
                the PostgreSQL logical replication WAL once and fans out cacheable HTTP/SSE <em>Shapes</em> (e.g.,{' '}
                <code>WHERE org_id = $1</code>), letting CDNs absorb massive read fan-out into client SQLite/IndexedDB.
                Second, <strong>Zero (Rocicorp)</strong> pairs partial replication with client-side{' '}
                <strong>Incremental View Maintenance (IVM)</strong> so complex multi-table joins update in under 1 ms
                and local optimistic mutations rebase cleanly against authoritative server commits.
              </p>
              <p>
                Third, <strong>Yjs</strong> complements relational sync by managing collaborative rich-text fields
                within the same document using state-vector diffs and tombstone GC compaction. Fourth, never skip the{' '}
                <strong>Server Auth Boundary</strong>: every Shape subscription must verify tenant read permissions so
                CDNs or clients never leak rows across organizations, and every optimistic client mutation is merely an
                untrusted proposal that server-side mutators must validate before committing to PostgreSQL—unlocking{' '}
                <code>0.2 ms P99</code> local reads safely.
              </p>
            </>
          ),
          references: [
            {
              label: 'Local-First Software: You Own Your Data, in spite of the Cloud',
              authors: 'Martin Kleppmann, Adam Wiggins, Peter van Hardenberg, & Mark McGranaghan',
              venue: 'Onward! / Ink & Switch',
              year: 2019,
              note: 'Foundational blueprint motivating modern CRDT and partial-replica reactive sync engines.',
            },
          ],
        },
        {
          id: 'check-collab-and-local-first',
          title: 'Retrieval Check: OT, CRDT Compaction & Local-First Sync',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Check · Section 10.1.4',
          fragments: 0,
          takeaway:
            'Separate ephemeral cursor broadcasts from durable op-logs, compact causally-stable CRDT tombstones via periodic snapshots, and use shape-filtered WAL sync for local-first reads.',
          visual: (
            <CheckQuestion
              scenario="A collaborative product workspace combines rich-text CRDT editing (Yjs) with real-time cursor presence and project task tables. After 4 months, opening an active doc takes 2.1 seconds due to 250,000 historical deletes, and cursor updates are saturating Postgres write IOPS."
              prompt="Which pair of fixes directly eliminates both the Postgres write saturation and the 2.1-second doc open stall?"
              correctId="b"
              options={[
                {
                  id: 'a',
                  label: 'Move cursor updates into a Kafka topic and keep every CRDT deletion tombstone forever in client memory',
                  detail: 'Still saturates storage/replay with ephemeral cursor noise and leaves the 2.1 s cold-open stall intact.',
                },
                {
                  id: 'b',
                  label: 'Route cursor presence over lossy unpersisted WebSocket ephemerals (throttled 80 ms) and run periodic CRDT snapshot compaction + structural GC',
                  detail: 'Removes 100% of cursor DB writes and shrinks bloated tombstones down to a compact checkpoint + short op-log tail.',
                },
                {
                  id: 'c',
                  label: 'Replace CRDTs with Last-Write-Wins whole-document overwrites every 5 seconds',
                  detail: 'Causes silent data loss whenever two users type in different paragraphs simultaneously.',
                },
                {
                  id: 'd',
                  label: 'Broadcast the entire 100 MB Postgres database to every browser via ElectricSQL with no org_id Shape filter',
                  detail: 'Violates multi-tenant authorization and destroys client RAM/bandwidth.',
                },
              ]}
              explanation="Presence cursors are ephemeral (if dropped, the next frame 80 ms later replaces them) and must never hit durable DB storage. Meanwhile, periodic CRDT snapshot compaction folds causally-stable tombstones so cold-opening clients download one compact snapshot plus recent tail ops."
            />
          ),
          notes: (
            <>
              <p>
                Review why option <strong>(b)</strong> resolves both failures cleanly. Throttling mouse cursors and
                selections to ~80 ms over unpersisted WebSocket ephemerals removes 100% of presence write IOPS from
                PostgreSQL (a dropped frame is naturally superseded 80 ms later), while periodic CRDT snapshot compaction
                with structural GC collapses 250,000 historical tombstones into one small checkpoint plus a short tail
                op-log—fixing the 2.1-second cold-open stall.
              </p>
              <p>
                Option <strong>(a)</strong> merely shifts cursor noise into Kafka without compacting tombstones; option{' '}
                <strong>(c)</strong> introduces silent LWW data loss across concurrent paragraphs; and option{' '}
                <strong>(d)</strong> violates multi-tenant Shape authorization and overwhelms browser RAM. Next in Topic
                10.2, we design Case Study 3: the <strong>100M-DAU Multi-Channel Notification Engine</strong>, APNs/FCM
                backpressure containment, and the interactive Capstone Lab.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
