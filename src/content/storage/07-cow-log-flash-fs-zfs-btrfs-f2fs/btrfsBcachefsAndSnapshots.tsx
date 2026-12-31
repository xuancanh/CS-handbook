import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';

function BtrfsVsZfsArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Btrfs decoupled B-tree forest with fixed RAID56 stripe write-hole risk versus OpenZFS unified Merkle tree and variable-width RAID-Z"
    >
      {/* Left: Btrfs */}
      <rect x="12" y="10" width="386" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="205" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Btrfs: Decoupled B-Tree Forest + Chunk Allocator
      </text>
      <rect x="28" y="45" width="110" height="46" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="83" y="64" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        Subvol FS Trees
      </text>
      <text x="83" y="80" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Inodes &amp; extents
      </text>

      <rect x="150" y="45" width="110" height="46" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="205" y="64" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        Extent &amp; Csum Trees
      </text>
      <text x="205" y="80" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Refcounts + CRC32C
      </text>

      <rect x="272" y="45" width="110" height="46" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="327" y="64" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--teal)">
        Chunk Tree
      </text>
      <text x="327" y="80" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Logical → RAID stripes
      </text>

      <rect x="28" y="106" width="354" height="88" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="205" y="124" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">
        Two Classic Btrfs Traps
      </text>
      <text x="205" y="142" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        1. Fixed 64 KiB RAID5/6 stripes: partial RMW parity update hits write-hole!
      </text>
      <text x="205" y="158" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        2. Shared extent refcounts → heavy CoW fragmentation &amp; balance I/O stalls
      </text>
      <text x="205" y="174" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        3. Unallocated chunks vs metadata ENOSPC when data chunks fill the disk
      </text>

      {/* Right: bcachefs + ZFS snapshots */}
      <rect x="422" y="10" width="386" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        bcachefs: Native Tiered NVMe + HDD Engine
      </text>
      <rect x="438" y="45" width="170" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="523" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        foreground / promote NVMe
      </text>
      <text x="523" y="79" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Low-latency writes &amp; hot reads
      </text>
      <text x="523" y="93" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Journal + Replicate + Checksum
      </text>

      <rect x="622" y="45" width="170" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="707" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">
        background HDD / EC Tier
      </text>
      <text x="707" y="79" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Async writeback &amp; cold extents
      </text>
      <text x="707" y="93" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unified extent + bucket allocator
      </text>

      <rect x="438" y="114" width="354" height="80" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="615" y="133" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        How bcachefs Differs from ZFS L2ARC / Btrfs
      </text>
      <text x="615" y="150" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Single filesystem owns BOTH fast NVMe cache &amp; slow HDD capacity
      </text>
      <text x="615" y="166" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Dirty writes land on NVMe replicas first, migrate asynchronously to HDD
      </text>
      <text x="615" y="182" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Merged into Linux 6.7 mainline (2023) with multi-device EC &amp; snapshots
      </text>
    </svg>
  );
}

export const btrfsBcachefsAndSnapshotsTopic: Topic = {
  id: 'btrfs-bcachefs-snapshots-replication',
  number: '7.2',
  title: 'Btrfs, bcachefs Tiering & Zero-Copy Snapshots / Replication',
  summary:
    'Contrast Btrfs B-tree subvolumes, CoW fragmentation/balance caveats, and the RAID56 write-hole against OpenZFS; examine bcachefs unified NVMe/HDD tiering; trace zfs send/recv incremental replication; and survey 2024–2026 ZFS/Linux SOTA.',
  status: 'ready',
  sections: [
    {
      id: 'btrfs-vs-bcachefs-tradeoffs',
      number: '7.2.1',
      title: 'Btrfs Internals, Fragmentation/RAID56 Caveats & bcachefs Tiering',
      depth: 'mechanism',
      summary:
        'Understand Btrfs extent-tree reference counting, why balance stalls and RAID5/6 write-holes happen, and how bcachefs replaces layered dm-cache/mdadm stacks.',
      prerequisites: ['Topic 7.1 (CoW & OpenZFS)'],
      terms: [
        'Btrfs',
        'subvolume',
        'btrfs balance',
        'RAID56 write-hole',
        'nodatacow',
        'reflink',
        'bcachefs',
        'promote_target',
      ],
      slides: [
        {
          id: 'btrfs-bcachefs-overview',
          title: 'Btrfs B-Tree Forest vs. bcachefs Tiered NVMe/HDD Architecture',
          subtitle: 'Why Btrfs excels at container/desktop subvolumes yet struggles with RAID56 and balance, and why bcachefs unified caching.',
          tag: 'Architecture',
          fragments: 1,
          takeaway:
            'Btrfs decouples logical FS subvolumes, extent refcounts, checksums, and fixed RAID chunks — giving flexible subvolume/reflink UX at the cost of extent-tree fragmentation and RAID56 write-hole exposure.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <BtrfsVsZfsArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Btrfs Edge Cases &amp; Failure Cliffs
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>RAID5/6 write-hole:</strong> Unlike ZFS RAID-Z (variable-width full stripes), Btrfs writes fixed 64 KiB stripe units into pre-allocated RAID5/6 chunks. A partial-stripe RMW crash corrupts parity; RAID1/10/1C3 remain the production choice on Btrfs.
                      </li>
                      <li>
                        <strong><code>btrfs balance</code> stalls:</strong> Rebalancing chunks must walk and update back-references in the global <em>extent tree</em> across every snapshot — causing multi-hour metadata lock contention when thousands of snapshots exist.
                      </li>
                      <li>
                        <strong><code>chattr +C</code> (<code>nodatacow</code>) trap:</strong> Disabling CoW for VM images/DBs silently disables both data checksums AND compression for that file!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      bcachefs: Native Tiered Storage
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Unified B-tree extent engine:</strong> Instead of gluing <code>bcache</code>/<code>dm-cache</code> underneath <code>ext4</code>, <code>bcachefs</code> tracks extents directly across heterogeneous devices.
                      </li>
                      <li>
                        <strong>Policy-driven tier targets:</strong> Set <code>foreground_target=nvme</code> for burst write absorption, <code>background_target=hdd</code> for async migration, and <code>promote_target=nvme</code> for hot-read promotion.
                      </li>
                      <li>
                        <strong>Subvolumes &amp; snapshots:</strong> Native CoW snapshots with replication (<code>replicas=2</code>) and inline LZ4/Zstd compression, merged into Linux 6.7.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Btrfs (<em>B-tree Filesystem</em>) models everything as copy-on-write B-trees of <code>(objectid, type, offset)</code>{' '}
                keys. That uniform abstraction makes <strong>subvolumes</strong> (mountable root B-trees inside one pool),
                <strong><code>cp --reflink=always</code></strong> (file-level O(1) extent cloning), and <strong>online RAID1
                reconfiguration</strong> effortless.
              </p>
              <Callout kind="pitfall" title="Why Btrfs Metadata ENOSPC Happens with 100 GiB Free">
                Btrfs allocates coarse 1 GiB <em>data</em> chunks and 256 MiB–1 GiB <em>metadata</em> chunks separately
                from unallocated device space. If sequential workloads claim every unallocated gigabyte as data chunks,
                subsequent CoW metadata updates cannot allocate a fresh metadata chunk — throwing <code>ENOSPC</code> even
                when <code>df -h</code> shows plenty of unused space inside data chunks! Fixing it requires running{' '}
                <code>btrfs balance start -dusage=50</code> to reclaim partially empty data chunks.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'snapshots-replication-and-sota',
      number: '7.2.2',
      title: 'Zero-Copy Snapshots, zfs send/recv Replication & 2024–2026 SOTA',
      depth: 'sota',
      summary:
        'Trace how O(1) snapshots and birth_txg pruning power incremental replication, then review modern OpenZFS 2.2/2.3 and Linux 6.x CoW breakthroughs.',
      prerequisites: ['Section 7.2.1 (Btrfs & bcachefs)'],
      terms: [
        'zfs send',
        'zfs recv',
        'zfs bookmark',
        'resumable send',
        'RAIDZ expansion',
        'Fast Dedup',
        'ZFS Direct I/O',
      ],
      slides: [
        {
          id: 'zfs-send-recv-flow',
          title: 'Zero-Copy Snapshots & Incremental zfs send/recv Replication',
          subtitle: 'Why CoW trees send only changed blocks without scanning directory hierarchies like rsync.',
          tag: 'Replication',
          takeaway:
            'By comparing birth_txg in blkptr_t nodes against the common base snapshot, zfs send streams block-level deltas in O(changed blocks) and preserves crash-consistent checkpoints via bookmarks.',
          visual: (
            <SequenceDiagram
              title="Incremental Replication with Bookmarks & Resumable Receive"
              actors={[
                { id: 'src', label: 'Primary ZFS Pool', sublabel: 'txg 500..540' },
                { id: 'pipe', label: 'SSH / zstream', sublabel: 'Compressed Raw' },
                { id: 'dst', label: 'DR Replica Pool', sublabel: 'Read-Only Target' },
              ]}
              steps={[
                {
                  from: 'src',
                  to: 'src',
                  label: 'zfs snapshot tank/db@s2',
                  detail: 'O(1) pin of MOS root at txg=540; zero data copied. Prior @s1 already exists at txg=500.',
                  cost: '~0.2 ms',
                },
                {
                  from: 'src',
                  to: 'src',
                  label: 'Prune Merkle tree (birth_txg <= 500)',
                  detail: 'Traverses @s2 root; skips every subtree whose blkptr_t.birth_txg <= 500 without touching untouched files!',
                  cost: 'O(delta)',
                },
                {
                  from: 'src',
                  to: 'pipe',
                  label: 'zfs send -w -c -i @s1 @s2',
                  detail: '-c keeps Zstd compressed blocks intact (no recompression CPU); -w sends raw encrypted extents zero-knowledge.',
                  cost: 'Wire-efficient',
                },
                {
                  from: 'pipe',
                  to: 'dst',
                  label: 'zfs recv -s backup/db',
                  detail: 'Writes incoming delta blocks into new CoW TXG on replica; -s saves a receive_resume_token if network drops.',
                  cost: 'Atomic TXG',
                },
                {
                  from: 'src',
                  to: 'src',
                  label: 'zfs bookmark @s2 #s2_mark',
                  detail: 'Stores only the tiny TXG/GUID metadata of @s2 so @s2 can be deleted locally while preserving future -i #s2_mark @s3 sends!',
                  cost: '~1 KiB',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Compare <code>rsync</code> against <code>zfs send -i</code> on a 100-million-file dataset where only 50 MiB
                changed today: <code>rsync</code> must <code>stat()</code> all 100 million paths across both hosts (hours of
                random metadata IOPS). OpenZFS simply walks the Merkle tree and halts recursion at any <code>blkptr_t</code>{' '}
                whose <code>birth_txg &lt;= @s1.txg</code>, streaming only the modified blocks in seconds.
              </p>
              <Callout kind="production" title="Raw Encrypted Replication (-w) & Bookmarks">
                With native ZFS encryption, <code>zfs send -w</code> streams raw ciphertext + MACs directly to an untrusted
                offsite backup server without the backup host ever holding the dataset wrapping key! And if disk space on
                primary is tight, converting <code>@s2</code> into a <strong>bookmark</strong> (<code>#s2_mark</code>) lets
                you destroy the local snapshot data while still remembering its exact TXG anchor for the next incremental send.
              </Callout>
            </>
          ),
        },
        {
          id: 'cow-sota-2024-2026',
          title: '2024–2026 State of the Art: OpenZFS 2.2/2.3 & Linux CoW Evolution',
          subtitle: 'Closing ZFS’s historic operational gaps: single-disk RAIDZ expansion, Direct I/O, and Fast Dedup.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'OpenZFS 2.3 delivers online single-disk RAIDZ expansion, O_DIRECT NVMe bypass of ARC, and Fast Dedup DDT pruning — while Btrfs gains zoned-device & extent-tree v2 work.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      OpenZFS 2.2 / 2.3 Milestones (2023–2025)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Online RAIDZ Expansion (2.3):</strong> Add a single drive to an existing RAIDZ1/2/3 vdev without rebuilding a whole pool; existing blocks are reflowed sequentially in place across the wider stripe width.
                      </li>
                      <li>
                        <strong><code>O_DIRECT</code> Bypass (2.3):</strong> NVMe databases (PostgreSQL, RocksDB) using <code>O_DIRECT</code> bypass ARC double-buffering &amp; CPU copy, writing directly from user pages via DMA (checksum computed synchronously).
                      </li>
                      <li>
                        <strong>Fast Dedup (2.3):</strong> Splits the Deduplication Table (DDT) into a compact quota-capped log + unique/duplicate split, cutting RAM footprint and freeing stale single-ref entries!
                      </li>
                      <li>
                        <strong>Block Cloning (<code>FICLONE</code> / <code>copy_file_range</code>, 2.2+):</strong> Instant O(1) file-level CoW clones within/across datasets using BRT (Block Reference Table).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Linux 6.x Btrfs &amp; bcachefs Advancements
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Btrfs Zoned Mode (ZNS / HM-SMR):</strong> Native append-only block group allocation aligned to NVMe ZNS &amp; SMR host-managed zones without an FTL.
                      </li>
                      <li>
                        <strong>Btrfs Block-Group Tree &amp; Simple Quotas (<code>squota</code>):</strong> Eliminates <code>btrfs mount</code> scan stalls on multi-terabyte pools and removes expensive snapshot-tree qgroup accounting stalls.
                      </li>
                      <li>
                        <strong>bcachefs (Linux 6.7+):</strong> Continues stabilizing online <code>fsck</code>, multi-device erasure coding, and snapshot/subvolume semantics in mainline Linux.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <CodeWalkthrough
                title="OpenZFS 2.3 SOTA Operations: RAIDZ Expansion, Fast Dedup & Direct I/O"
                filename="openzfs-2.3-sota.sh"
                language="bash"
                code={`# 1. Expand an existing 4-wide RAIDZ2 vdev by adding 1 new drive online
zpool attach tank raidz2-0 /dev/nvme4n1

# 2. Enable Fast Dedup + Direct I/O policy on an NVMe database dataset
zfs set dedup=blake3 fast_dedup=on direct=standard tank/pgdata

# 3. Monitor expansion reflow progress and block cloning (BRT) savings
zpool status tank
zpool get bcloneused,bclonesaved tank`}
                steps={[
                  {
                    title: 'Single-Drive RAIDZ Expansion',
                    lines: [2],
                    tag: 'OpenZFS 2.3',
                    explanation:
                      'Previously impossible without adding a full second vdev; zpool attach on a raidz2 vdev sequentially reflows existing stripes to include the new disk (note: old data keeps its original data-to-parity ratio while new writes use the wider ratio).',
                  },
                  {
                    title: 'Fast Dedup & O_DIRECT NVMe Path',
                    lines: [5],
                    tag: 'Performance + RAM',
                    explanation:
                      'direct=standard honors application O_DIRECT to avoid polluting ARC and eliminate memcpy on high-speed NVMe; BLAKE3 gives hardware-accelerated 256-bit cryptographic hashing.',
                  },
                  {
                    title: 'BRT Block Cloning Telemetry',
                    lines: [8, 9],
                    tag: 'Observability',
                    explanation:
                      'bcloneused and bclonesaved expose space saved by cp --reflink / copy_file_range() without full-pool dedup overhead.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <CheckQuestion
              prompt="Why does zfs send -i @snap1 @snap2 finish in seconds on a 100 TB pool when only 1 GB changed, whereas rsync takes hours?"
              options={[
                { id: 'a', label: 'Every blkptr_t in ZFS embeds a birth_txg; zfs send skips entire subtrees with birth_txg <= @snap1.txg without scanning unchanged directories or files.' },
                { id: 'b', label: 'ZFS keeps an in-memory SQLite database of every POSIX pathname modified since boot.' },
                { id: 'c', label: 'zfs send disables all checksum verification and streams raw unallocated disk sectors.' },
                { id: 'd', label: 'ZFS runs fsck before sending to build a temporary diff table.' },
              ]}
              correctId="a"
              explanation="Each 128-byte blkptr_t records birth_txg. During incremental send, OpenZFS walks down from the @snap2 root and prunes any subtree whose birth_txg is at or before @snap1's TXG, touching only O(changed blocks)."
            />
          ),
        },
      ],
    },
  ],
};
