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
      <text x="219" y="120" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Central Sequencer transforms Bob&apos;s op: T(ins(2,&apos;A&apos;), del(1)) -&gt; ins(1,&apos;A&apos;)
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
                <DropboxSplitPlaneSvg />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>content-addressed blocks</strong> keyed by <code>SHA-256(plaintext_chunk)</code>{' '}
                (with per-chunk envelope encryption or convergent/tenant-scoped keys) give instant{' '}
                <strong>zero-byte uploads</strong> when someone duplicates a 2 GB folder or shares an installer across
                10,000 employees: <code>POST /blocks/check</code> reports all 500 hashes already present in S3!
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
                  Auto-merging arbitrary binary files (PSD, ZIP, SQLite) is impossible, and Last-Write-Wins (LWW)
                  silently destroys whichever laptop synced second. Branching on <code>base_rev != head_rev</code> into a
                  timestamped conflicted copy guarantees 100% durability.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also how <strong>local SQLite journaling</strong> inside the desktop sync daemon handles crashes
                mid-upload: each device tracks its local <code>sync_cursor</code> and pending dirty blocks so resuming
                after a laptop sleep picks up cleanly from the last verified chunk.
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
                Compare the CPU speed: classic <strong>Rabin fingerprinting</strong> performs polynomial arithmetic over{' '}
                <code>GF(2)</code> (~300–500 MB/s per core), whereas <strong>FastCDC</strong> uses a 256-element{' '}
                <code>uint64</code> Gear table + shift-add (~2–4 GB/s per core), keeping client CPU idle even on NVMe
                laptops.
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
                      'Single shift + lookup + add replaces Rabin polynomial division; 64-bit mask implicitly slides a ~64-byte window.',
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

              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Failure Mode: Chunk-Metadata Bloat (4 KB vs. 4 MB)">
                  At <strong>100 PB</strong> of stored data, picking <code>4 KB</code> chunks creates{' '}
                  <code>2.5 × 10^13</code> (25 trillion) chunk rows—requiring <strong>~2.5 PB of metadata RAM/SSD</strong>{' '}
                  just for SHA-256 index pointers! Using <code>1–4 MB</code> CDC chunks for cold blobs (and 64 KB CDC
                  only inside active delta packs) cuts metadata volume by <strong>250–1,000×</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In addition, always pack small files or sub-chunks into multi-megabyte S3 objects (or packfiles) when
                storing millions of 10 KB source files, because S3 bills per <code>PUT</code>/<code>GET</code> request
                and per-object metadata overhead (~128 B/object in index layers).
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
                Next in Section 10.1.3, we move from asynchronous file-level sync to sub-100 ms multi-user{' '}
                <strong>Collaborative Workspaces (Google Docs / Figma)</strong>!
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
                Notice what <strong>Figma</strong> uses for its multiplayer canvas: instead of full text-sequence CRDTs
                for every shape, Figma models a 2D scene graph of objects with property-level{' '}
                <strong>Last-Write-Wins (LWW) Maps</strong> + fractional indexing for layer Z-order, routed through an
                authoritative single-room WebSocket server that broadcasts deltas at 60 Hz and checkpoints snapshots!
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
                Why can <code>Yjs</code> still garbage-collect deleted items even in decentralized CRDTs? Once a deletion
                is known to be causally observed (or during server-side checkpointing when no offline branch precedes
                version vector <code>V</code>), <code>Yjs</code> merges contiguous deleted ranges into lightweight{' '}
                <code>GC</code> structs—dropping memory overhead by orders of magnitude while keeping ID spaces intact
                for state-vector synchronization.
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
                  <div className="panel-box-title">ElectricSQL (Postgres WAL -&gt; Shapes)</div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Reads the <strong>PostgreSQL logical replication WAL</strong> once and fans out filtered{' '}
                    <em>Shapes</em> (partial table subsets like <code>WHERE org_id = $1</code>) over cacheable HTTP/SSE
                    long-polls—leveraging CDN/Nginx caching for massive read fan-out to local client SQLite/IndexedDB.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Zero (Rocicorp IVM) &amp; Yjs Compaction</div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Zero</strong> syncs an authorized partial replica into the browser and runs{' '}
                    <strong>Incremental View Maintenance (IVM)</strong> so complex joins execute locally in &lt; 1 ms
                    with instant optimistic writes + server rebasing. Pair with <strong>Yjs</strong> state-vector
                    compaction for collaborative rich-text fields inside the same workspace.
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
                Notice the crucial boundary: you still must enforce <strong>server-side authorization</strong> on both
                read <em>Shapes</em> (so clients never subscribe to another tenant’s rows) and write{' '}
                <em>mutators</em> (because optimistic client mutations are untrusted proposals validated by server
                business logic before committing to PostgreSQL).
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
                Next in Topic 10.2, we build Case Study 3: the <strong>100M-DAU Multi-Channel Notification Engine</strong>,
                APNs/FCM backpressure containment, and our Capstone interactive lab!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
