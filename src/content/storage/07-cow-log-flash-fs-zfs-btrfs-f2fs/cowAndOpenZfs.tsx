import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

function CowVsInPlaceSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of in-place overwrite risk versus Copy-on-Write shadow paging with atomic uberblock root swap"
    >
      {/* Left: In-place */}
      <rect x="12" y="10" width="385" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="204" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. In-Place Overwrite (Torn-Write Hazard)
      </text>
      <rect x="28" y="46" width="160" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="108" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Disk LBA 400 (Before)
      </text>
      <text x="108" y="80" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [Old A | Old B | Old C]
      </text>
      <text x="108" y="95" textAnchor="middle" fontSize="7.8" fill="var(--text-faint)">
        Single mutable location
      </text>

      <rect x="220" y="46" width="160" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="300" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        Power Loss Mid-Write
      </text>
      <text x="300" y="80" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        [New A | ??? | Old C]
      </text>
      <text x="300" y="95" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Torn stripe / corrupted node
      </text>

      <rect x="28" y="118" width="352" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="204" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Why WAL / Journals Only Partially Save You
      </text>
      <text x="204" y="156" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        • Metadata journals protect dir/inode pointers, rarely full data blocks
      </text>
      <text x="204" y="172" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        • data=journal writes every payload TWICE (2× write amplification)
      </text>
      <text x="204" y="188" textAnchor="middle" fontSize="8" fill="var(--danger)">
        • No parent-to-child cryptographic checksum → silent bit-rot undetected
      </text>

      {/* Right: CoW */}
      <rect x="422" y="10" width="386" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Copy-on-Write Shadow Tree (Atomic Root Swap)
      </text>

      <rect x="438" y="46" width="166" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="521" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        Committed TXG N
      </text>
      <text x="521" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Uberblock → Root(N)
      </text>
      <text x="521" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L1(N) → D2(LBA 400)
      </text>
      <text x="521" y="110" textAnchor="middle" fontSize="7.5" fill="var(--ok)">
        Read-only while live!
      </text>

      <rect x="624" y="46" width="168" height="72" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="708" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        Shadow TXG N+1
      </text>
      <text x="708" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Root′(N+1) @ free slab
      </text>
      <text x="708" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L1′ → D2′(LBA 912)
      </text>
      <text x="708" y="110" textAnchor="middle" fontSize="7.5" fill="var(--warn)">
        Crash now? Zero effect!
      </text>

      <rect x="438" y="130" width="354" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="615" y="149" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Final Step: Flush Barriers + Single-Sector Uberblock Swap
      </text>
      <text x="615" y="166" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        1. Write D2′, L1′, Root′ out-of-place → flush disk write cache
      </text>
      <text x="615" y="182" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        2. Write Uberblock[slot] with new Root′ pointer + SHA-256 self-checksum
      </text>
      <text x="615" y="196" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--ok)">
        Either TXG N or TXG N+1 is 100% consistent — zero fsck!
      </text>
    </svg>
  );
}

function ZfsMerkleTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 224"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="OpenZFS Merkle checksum tree where every parent blkptr_t stores the cryptographic checksum of its child block, detecting silent corruption and RAID write holes"
    >
      {/* Uberblock */}
      <rect x="300" y="10" width="220" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="27" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Uberblock Ring (128 slots × 1 KiB)
      </text>
      <text x="410" y="42" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ub_txg=42 | ub_rootbp [DVA + csum]
      </text>

      <line x1="410" y1="52" x2="410" y2="72" stroke="var(--accent)" strokeWidth="1.6" />

      {/* MOS */}
      <rect x="275" y="72" width="270" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="90" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        MOS / Objset Root (dnode_phys_t)
      </text>
      <text x="410" y="106" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        bp[0]: DVA(vdev0,off) | csum(L1-L) | birth=42
      </text>

      <line x1="340" y1="118" x2="210" y2="140" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="480" y1="118" x2="610" y2="140" stroke="var(--purple)" strokeWidth="1.5" />

      {/* L1 Indirects */}
      <rect x="85" y="140" width="250" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="210" y="157" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        Indirect L1-Left (Verified by MOS!)
      </text>
      <text x="210" y="171" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        bp[0]→D0 (csum=a1f9) | bp[1]→D1 (csum=8e02)
      </text>

      <rect x="485" y="140" width="250" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="610" y="157" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        Indirect L1-Right (CoW Bubble Target)
      </text>
      <text x="610" y="171" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        bp[0]→D2′ (csum=9c44, txg=42)
      </text>

      {/* Bottom invariant */}
      <rect x="40" y="190" width="740" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="207" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--text)">
        Crucial Separation: Checksum of block X lives in PARENT(X), never inside X — catching misdirected writes &amp; phantom writes!
      </text>
    </svg>
  );
}

export const cowAndOpenZfsTopic: Topic = {
  id: 'cow-and-openzfs-architecture',
  number: '7.1',
  title: 'Copy-on-Write Shadow Paging & OpenZFS Architecture',
  summary:
    'Why in-place overwrites and metadata-only journals fail under torn writes or bit-rot, how shadow-paged CoW achieves atomic commits, and how OpenZFS builds a self-healing storage stack from blkptr_t, uberblocks, TXGs, ARC, ZIL/SLOG, L2ARC, and special vdevs.',
  status: 'ready',
  sections: [
    {
      id: 'cow-shadow-paging-intuition',
      number: '7.1.1',
      title: 'In-Place Overwrite Risks vs. Copy-on-Write Shadow Paging',
      depth: 'concept',
      summary:
        'Understand torn writes, RAID write-holes, why metadata-only journaling leaves silent corruption undetected, and how shadow paging guarantees crash consistency via an atomic root swap.',
      terms: [
        'Copy-on-Write',
        'shadow paging',
        'torn write',
        'atomic root swap',
        'write amplification',
        'data=ordered',
        'fsck',
      ],
      slides: [
        {
          id: 'why-in-place-fails',
          title: 'The Fundamental Hazard of In-Place Overwrites',
          subtitle: 'Updating a block in place creates an indivisible window where old and new bytes coexist on disk.',
          tag: 'First Principles',
          fragments: 1,
          takeaway:
            'In-place overwrites violate crash atomicity whenever an update spans multiple sectors or parity stripes; Copy-on-Write eliminates the hazard by never overwriting live blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CowVsInPlaceSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Three Failure Traps of Mutable Storage
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Torn multi-sector writes:</strong> Disks only guarantee single 512B/4KiB sector atomicity; a 16 KiB B-tree node update can halt halfway during power loss.
                      </li>
                      <li>
                        <strong>Phantom / misdirected writes:</strong> A controller reports ACK while dropping the write or writing to a wrong LBA — an in-block checksum stored inside the block itself still matches stale data!
                      </li>
                      <li>
                        <strong>RAID-5/6 write-hole:</strong> Updating data without completing parity update leaves parity inconsistent forever on crash.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Shadow Paging (CoW) Invariant
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Never mutate live blocks:</strong> Write modified leaf blocks <code>D′</code> to unallocated free space.
                      </li>
                      <li>
                        <strong>Propagate pointers upward:</strong> Every ancestor from leaf up to the tree root receives a new block copy pointing to <code>D′</code>.
                      </li>
                      <li>
                        <strong>Single atomic switch:</strong> Flush disk write caches (<code>SYNCHRONIZE_CACHE</code> / FUA), then update one small self-checksummed root descriptor (<code>uberblock</code>).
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
                Traditional filesystems like <code>ext4</code> (default <code>data=ordered</code>) and <code>XFS</code>{' '}
                preserve filesystem <em>structural</em> consistency by logging metadata changes to a sequential Write-Ahead
                Log (WAL) before overwriting inodes or directory entries in place. However, this creates two severe gaps:
              </p>
              <ol>
                <li>
                  <strong>Unprotected data overwrites:</strong> Under <code>data=ordered</code>, overwriting an existing
                  file in place does not journal the file payload. A power loss mid-write leaves half-old, half-new data
                  (<em>torn page</em>) — which is why databases like PostgreSQL must pay for <code>full_page_writes</code>{' '}
                  in their own WAL.
                </li>
                <li>
                  <strong>Zero end-to-end data verification:</strong> Even if you turn on full data journaling (<code>data=journal</code>),
                  every byte is written twice, and neither <code>ext4</code> nor <code>XFS</code> checksums user data blocks
                  inside parent pointers to catch silent bit-rot or controller misdirected writes.
                </li>
              </ol>
              <Callout kind="invariant" title="CoW Atomicity vs. Wandering Cost">
                Copy-on-Write achieves <strong>all-or-nothing crash atomicity</strong> with a single pass of sequential
                data writes — no double-write journal for bulk data. The price is <em>path copying</em>: modifying a single
                4 KiB leaf at depth <em>h</em> forces allocating and writing <em>h</em> new ancestor blocks up to the root,
                plus eventual fragmentation unless mitigated by extent allocation and transaction batching.
              </Callout>
            </>
          ),
        },
        {
          id: 'cow-math-batching',
          title: 'Amortizing CoW Path-Copying via Transaction Groups (TXGs)',
          subtitle: 'Why CoW commits in batched epochs instead of swapping the root pointer on every single write(2) syscall.',
          tag: 'Cost Model',
          takeaway:
            'Batching N dirty leaves into a single Transaction Group amortizes O(h) root-path rewrites across thousands of updates and converts random I/O into sequential slab writes.',
          visual: (
            <Derivation
              title="Amortized Metadata Write Amplification in CoW Trees"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Unbatched CoW write amplification (worst case)',
                  tex: 'WA_{\\text{unbatched}} = 1 + h = 1 + \\lceil \\log_F(N_{\\text{blocks}}) \\rceil',
                  note: 'Modifying 1 leaf in a tree of height h = 4 rewrites 1 leaf + 3 indirect blocks + 1 root = 5 blocks (5× write amplification!).',
                },
                {
                  label: 'Batched TXG sharing upper interior nodes',
                  tex: 'B_{\\text{meta}}(k) \\le k \\cdot 1 + \\text{min}(k, F^{h-1}) + \\dots + 1',
                  note: 'When k dirty leaves in the same TXG share L1, L2, and Root ancestors, each shared parent block is copied ONCE per TXG epoch.',
                },
                {
                  label: 'Amortized overhead per leaf as batch k grows',
                  tex: '\\lim_{k \\to \\text{TXG\\_size}} \\frac{B_{\\text{meta}}(k)}{k} \\approx 1 + \\frac{1}{F} \\ll 1.05',
                  note: 'With fanout F = 128 pointers per 16 KiB indirect block, batching 5 seconds of writes drives CoW tree-bubbling overhead below 1–2%.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Suppose a filesystem holds 1 TiB of 128 KiB records (8 million data blocks) and each 16 KiB indirect block
              holds <code>16384 / 128 = 128</code> block pointers (<code>blkptr_t</code>). The tree height is only{' '}
              <code>log_128(8M) ≈ 4</code>. If you swapped the root on every 4 KiB write, metadata traffic would dominate
              disk bandwidth. By accumulating dirty buffers in RAM and flushing them together in a <strong>Transaction Group
              (TXG)</strong> every few seconds (e.g., <code>zfs_txg_timeout = 5s</code>), thousands of dirty leaves share
              the same rewritten indirect blocks and root swap.
            </p>
          ),
        },
      ],
    },
    {
      id: 'openzfs-internals-stack',
      number: '7.1.2',
      title: 'OpenZFS Internals: Merkle blkptr_t, Uberblock Ring, TXGs, ARC & ZIL/SLOG',
      depth: 'internals',
      summary:
        'Dissect the 128-byte blkptr_t Merkle pointer, 128-slot uberblock ring, 3-phase TXG pipeline, ARC MRU/MFU ghost lists, and how ZIL/SLOG, L2ARC, and special allocation classes accelerate sync writes and metadata.',
      prerequisites: ['Section 7.1.1 (CoW Shadow Paging)'],
      terms: [
        'blkptr_t',
        'DVA',
        'uberblock',
        'TXG',
        'Merkle tree',
        'Fletcher4',
        'ARC',
        'ZIL',
        'SLOG',
        'L2ARC',
        'special vdev',
      ],
      slides: [
        {
          id: 'zfs-merkle-blkptr',
          title: 'OpenZFS Merkle Tree & 128-Byte Block Pointer (blkptr_t)',
          subtitle: 'Every pointer in ZFS is simultaneously a physical address (DVA), birth timestamp, compression tag, and cryptographic hash.',
          tag: 'On-Disk Format',
          takeaway:
            'Because ZFS embeds the 256-bit checksum of every child inside its parent blkptr_t, the entire pool forms a self-verifying Merkle tree rooted at the uberblock.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ZfsMerkleTreeSvg />
              <BitField
                title="OpenZFS On-Disk blkptr_t (128 Bytes = 1024 Bits)"
                wordWidthLabel="128-byte struct blkptr_t"
                defaultSelectedId="csum"
                segments={[
                  {
                    id: 'dva0',
                    bits: '0..127',
                    name: 'DVA[0]',
                    value: 'vdev+off',
                    widthWeight: 2,
                    tone: 'accent',
                    description: 'Data Virtual Address #0: 32-bit vdev ID + 63-bit 512B-sector offset + allocation size (asize).',
                    hardwareEffect: 'Located directly on vdev without external block allocation table.',
                  },
                  {
                    id: 'dva12',
                    bits: '128..383',
                    name: 'DVA[1..2]',
                    value: 'ditto copies',
                    widthWeight: 2,
                    tone: 'teal',
                    description: 'Up to 3 independent physical copies across distinct vdevs/disks for critical metadata (ditto blocks).',
                    hardwareEffect: 'MOS metadata defaults to copies=3; normal metadata copies=2.',
                  },
                  {
                    id: 'prop',
                    bits: '384..511',
                    name: 'Flags/Sizes',
                    value: 'lsize/psize/comp',
                    widthWeight: 2,
                    tone: 'purple',
                    description: 'Logical size, physical compressed size, endianness, level, object type, compression (lz4/zstd), and checksum algorithm ID.',
                    hardwareEffect: 'Allows variable-size CoW blocks (512B..16MiB) without fixed cluster waste.',
                  },
                  {
                    id: 'birth',
                    bits: '512..767',
                    name: 'birth_txg & fill',
                    value: 'txg=42',
                    widthWeight: 2,
                    tone: 'warn',
                    description: 'Logical/physical birth TXG plus fill count (number of allocated non-zero blocks in subtree).',
                    hardwareEffect: 'Enables O(1) incremental zfs send diffing by skipping subtrees with birth_txg <= snap_txg!',
                  },
                  {
                    id: 'csum',
                    bits: '768..1023',
                    name: 'blk_cksum[4]',
                    value: '256-bit hash',
                    widthWeight: 3,
                    tone: 'ok',
                    description: '256-bit checksum (Fletcher4, SHA-256, SHA-512/256, or BLAKE3) of the CHILD block’s physical compressed bytes.',
                    hardwareEffect: 'On read, ZFS verifies child bytes against parent blk_cksum; mismatch triggers mirror/RAIDZ reconstruction + heal.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why OpenZFS eliminates the classic <strong>RAID-5/6 write-hole</strong> and <strong>silent bit-rot</strong>{' '}
                in a single stroke:
              </p>
              <ul>
                <li>
                  <strong>No in-place stripe overwrite:</strong> ZFS RAID-Z writes full variable-width stripes into
                  newly allocated free space; partial old stripes are never modified in place, so a crash mid-write
                  cannot corrupt existing parity.
                </li>
                <li>
                  <strong>Checksum in the parent, not the child:</strong> Every <code>blkptr_t</code> stores a 256-bit{' '}
                  <code>zio_cksum_t</code> computed over the child block’s exact on-disk sectors. Even if an HBA firmware
                  bug writes data to the wrong LBA (<em>misdirected write</em>) or drops a write (<em>phantom write</em>),
                  reading the stale sector fails verification against the parent’s expected checksum and triggers automatic
                  self-healing from a redundant vdev child or RAID-Z parity!
                </li>
                <li>
                  <strong><code>birth_txg</code> superpower:</strong> Because each <code>blkptr_t</code> records the
                  exact TXG in which its subtree was last modified, <code>zfs send -i @snap1 @snap2</code> does not scan
                  the entire filesystem — it prunes any subtree where <code>birth_txg &lt;= snap1.txg</code> in{' '}
                  <code>O(changed blocks)</code>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'zfs-txg-and-uberblock',
          title: 'Uberblock Ring & 3-Phase TXG Pipeline',
          subtitle: 'How OpenZFS accepts concurrent incoming writes while flushing the previous epoch cleanly to disk.',
          tag: 'State Machine',
          takeaway:
            'OpenZFS overlaps up to three Transaction Groups in flight (OPEN, QUIESCING, SYNCING) and commits by writing the highest-txg checksummed slot in a 128-slot uberblock ring.',
          visual: (
            <StateTrace
              title="OpenZFS Transaction Group (TXG) Lifecycle & Uberblock Selection"
              columns={['Pipeline Stage / Field', 'State / Value', 'Effect on Pool']}
              steps={[
                {
                  label: 'TXG 42 OPEN',
                  status: 'normal',
                  summary: 'Incoming VFS write(2) syscalls dirty pages in ARC tagged with txg=42.',
                  state: {
                    'tx_open_txg': '42 (accepting writes)',
                    'tx_quiescing_txg': 'none',
                    'tx_syncing_txg': '41 (flushing prior epoch)',
                    'Active Uberblock': 'slot 41 (txg=41, csum=OK)',
                  },
                },
                {
                  label: 'TXG 42 QUIESCING',
                  status: 'normal',
                  summary: 'Timer (5s) or dirty-byte threshold reached; TXG 43 becomes OPEN while TXG 42 drains in-flight syscalls.',
                  state: {
                    'tx_open_txg': '43 (new writes go here!)',
                    'tx_quiescing_txg': '42 (draining active dmu_tx)',
                    'tx_syncing_txg': '41 (finishing)',
                    'Active Uberblock': 'slot 41 (txg=41, csum=OK)',
                  },
                },
                {
                  label: 'TXG 42 SYNCING',
                  status: 'normal',
                  summary: 'SPA allocates free metaslab extents, compresses/checksums dirty blocks, writes leaf→indirect→MOS CoW tree, and issues disk cache flush.',
                  state: {
                    'tx_open_txg': '43 (still non-blocking!)',
                    'tx_quiescing_txg': 'none',
                    'tx_syncing_txg': '42 (CoW write + barrier)',
                    'Active Uberblock': 'slot 41 (until barrier completes)',
                  },
                },
                {
                  label: 'Uberblock Commit',
                  status: 'ok',
                  summary: 'All CoW blocks durable. ZFS writes Uberblock[42 % 128] with magic 0x00bab10c, txg=42, and self-checksum, then flushes again.',
                  state: {
                    'tx_open_txg': '43',
                    'tx_quiescing_txg': 'none',
                    'tx_syncing_txg': 'none (42 done)',
                    'Active Uberblock': 'slot 42 (txg=42, csum=OK)',
                  },
                },
                {
                  label: 'Crash Before UB[42]',
                  status: 'fault',
                  summary: 'If power drops during SYNCING, UB[42] is either unwritten or fails its embedded SHA-256 checksum; mount picks highest valid UB[41].',
                  state: {
                    'tx_open_txg': 're-initialized on mount',
                    'tx_quiescing_txg': 'none',
                    'tx_syncing_txg': 'abandoned shadow blocks',
                    'Active Uberblock': 'slot 41 (100% consistent)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Each ZFS vdev label reserves a 128 KiB ring array of 128 <code>uberblock_t</code> structs (1 KiB each,
                starting with magic <code>0x00bab10c</code> — "oo-ba-block"). Why a ring instead of a single fixed sector?
                Because overwriting a single uberblock in place could tear that sector on power failure! Rotating across
                <code>txg % 128</code> ensures the previous valid uberblock remains intact while the next one is written.
                During <code>zpool import</code>, OpenZFS scans all slots, verifies each uberblock’s trailing embedded
                checksum, and mounts the highest <code>ub_txg</code> whose checksum matches.
              </p>
              <Callout kind="production" title="Hidden Latency Cliff: zfs_dirty_data_max">
                Because writers only block if <em>both</em> the syncing and quiescing TXGs are backed up and{' '}
                <code>txg 43</code> hits <code>zfs_dirty_data_max</code> (default 10% of RAM, capped at 4 GiB), OpenZFS
                sustains smooth write throughput — until slow spinning disks fall behind, at which point writers hit{' '}
                <code>zfs_delay_min_dirty_percent</code> throttling and stall cleanly rather than OOMing the kernel.
              </Callout>
            </>
          ),
        },
        {
          id: 'zfs-arc-zil-slog-l2arc',
          title: 'ARC, ZIL/SLOG, L2ARC & Special Allocation Vdevs',
          subtitle: 'Why ZFS bypasses the Linux page cache and how specialized vdev classes fix sync-write latency and metadata IOPS.',
          tag: 'Cache & Tiering',
          fragments: 1,
          takeaway:
            'ARC tracks both recency (MRU) and frequency (MFU) using ghost eviction lists; ZIL+SLOG accelerates fsync() without turning TXGs into random I/O; special vdevs pin small metadata onto NVMe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      ARC: Adaptive Replacement Cache
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Four internal lists:</strong> <code>T1</code> (recent once-seen), <code>T2</code> (frequent multi-hit), plus metadata-only <em>ghost</em> lists <code>B1</code> and <code>B2</code>.
                      </li>
                      <li>
                        <strong>Scan-resistant self-tuning:</strong> A sequential backup hitting <code>B1</code> ghost entries grows target <code>p</code> (favoring <code>T1</code>); repeated DB index hits in <code>B2</code> shrink <code>p</code> (protecting <code>T2</code> hot working set!).
                      </li>
                      <li>
                        <strong>L2ARC (NVMe Read Cache):</strong> Fed asynchronously from ARC evictions; ring-buffer writes avoid random flash wear, but each L2ARC block still consumes ~70–100 bytes of DRAM header in ARC!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      ZIL + SLOG (Sync) &amp; Special Vdev (Metadata)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>The <code>fsync()</code> dilemma:</strong> Waiting up to 5s for a full TXG commit breaks POSIX <code>O_SYNC</code>/<code>fsync()</code>; forcing full TXG commits per <code>fsync()</code> destroys throughput!
                      </li>
                      <li>
                        <strong>ZIL (ZFS Intent Log):</strong> Every dataset has a ZIL. On <code>fsync()</code>, ZFS logs only the delta record to ZIL and returns immediately. In normal operation ZIL is <em>write-only</em> (only replayed on crash recovery).
                      </li>
                      <li>
                        <strong>SLOG (Separate Intent Log):</strong> Dedicates a mirrored PLP NVMe device solely for ZIL records — isolating low-latency <code>fsync()</code> from bulk pool TXG bandwidth!
                      </li>
                      <li>
                        <strong><code>special</code> vdev:</strong> Permanently houses all pool metadata, dnodes, and optional <code>special_small_blocks</code> on mirrored NVMe — unlike L2ARC, losing a <code>special</code> vdev loses the pool!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <CodeWalkthrough
                title="Inspecting ZFS CoW, ARC, ZIL/SLOG & Special Vdev Topology"
                filename="zfs-ops.sh"
                language="bash"
                code={`# 1. Create RAIDZ2 data pool + mirrored NVMe SLOG + mirrored NVMe special metadata vdev
zpool create -o ashift=12 tank \\
  raidz2 /dev/sd[a-f] \\
  log mirror /dev/nvme0n1 /dev/nvme1n1 \\
  special mirror /dev/nvme2n1 /dev/nvme3n1

# 2. Route small <=32 KiB blocks + metadata onto special NVMe, compress bulk data with zstd
zfs set compression=zstd special_small_blocks=32K recordsize=128K tank/db

# 3. Monitor ARC hit ratios, ghost adaptations, and TXG sync latency
arc_summary -s arc
zpool iostat -v -l 1`}
                steps={[
                  {
                    title: 'ashift=12 & Mirrored Critical Helpers',
                    lines: [2, 3, 4, 5],
                    tag: 'Pool Layout',
                    explanation:
                      'ashift=12 forces 4 KiB minimum sector alignment (matching modern 4Kn/AF drives and NAND pages). Both log (SLOG) and special vdevs are mirrored: while losing SLOG in OpenZFS loses only uncommitted sync writes on crash, losing a non-redundant special vdev destroys the entire pool metadata!',
                  },
                  {
                    title: 'special_small_blocks & recordsize',
                    lines: [8],
                    tag: 'Dataset Policy',
                    explanation:
                      'Setting special_small_blocks=32K keeps large sequential chunks on cheap HDD RAIDZ2 while pinning B-tree metadata and small files onto low-latency NVMe.',
                  },
                  {
                    title: 'ARC & Per-Vdev Latency Telemetry',
                    lines: [11, 12],
                    tag: 'Observability',
                    explanation:
                      'arc_summary reports T1/T2 demand vs. prefetch hit ratios; zpool iostat -l exposes disk_wait vs. syncq_wait queues per vdev.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="Never Buy Consumer QLC SSDs as an SLOG">
                A SLOG must support ultra-low-latency <code>SYNCHRONIZE_CACHE</code> / FUA flushes and high DWPD endurance.
                Consumer NVMe drives without <strong>Power-Loss Protection (PLP) capacitors</strong> either ignore cache
                flushes (silent data loss on power cut!) or stall 10–50ms per flush — making the pool <em>slower</em> than
                having no SLOG at all.
              </Callout>
              <CheckQuestion
                prompt="During a sudden power outage, your OpenZFS pool had an uncommitted TXG 105 in RAM, while an application had already received fsync() OK for two writes via the mirrored SLOG. What happens on reboot?"
                options={[
                  { id: 'a', label: 'The pool mounts TXG 104 and silently drops the two fsynced writes.' },
                  { id: 'b', label: 'fsck.zfs scans every block in the pool for 4 hours before mounting.' },
                  { id: 'c', label: 'ZFS mounts the last valid uberblock (TXG 104), then replays the ZIL records from the SLOG to commit the two fsynced writes.' },
                  { id: 'd', label: 'The SLOG becomes the permanent new location of those two data blocks forever.' },
                ]}
                correctId="c"
                explanation="OpenZFS mounts the highest checksum-valid uberblock (TXG 104), abandoning uncommitted TXG 105 shadow blocks, and immediately replays the ZIL records stored in the SLOG into a fresh TXG so every acknowledged fsync() survives without full-pool fsck."
              />
            </>
          ),
        },
      ],
    },
  ],
};
