import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';

function BtrfsRefcountVsBcachefsPrimerSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Btrfs reference-counted Copy-on-Write subvolumes sharing extents versus bcachefs native NVMe foreground and HDD background tiering"
    >
      {/* Left: Btrfs Reference-Counted CoW */}
      <rect x="12" y="10" width="386" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="205" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Btrfs: Reference-Counted CoW Subvolumes
      </text>

      <rect x="30" y="45" width="160" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="110" y="61" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        Subvol @live (Mutable)
      </text>
      <text x="110" y="74" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        points → [E1′, E2]
      </text>

      <rect x="218" y="45" width="164" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="300" y="61" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        Subvol @snap (Read-Only)
      </text>
      <text x="300" y="74" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        points → [E1, E2]
      </text>

      <line x1="110" y1="81" x2="82" y2="108" stroke="var(--warn)" strokeWidth="1.4" />
      <line x1="110" y1="81" x2="295" y2="108" stroke="var(--ok)" strokeWidth="1.4" />
      <line x1="300" y1="81" x2="195" y2="108" stroke="var(--purple)" strokeWidth="1.4" />
      <line x1="300" y1="81" x2="315" y2="108" stroke="var(--ok)" strokeWidth="1.4" />

      <rect x="28" y="108" width="104" height="38" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="80" y="124" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">Extent E1′ (New)</text>
      <text x="80" y="138" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">refcnt = 1</text>

      <rect x="144" y="108" width="104" height="38" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="196" y="124" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)">Extent E1 (Pinned)</text>
      <text x="196" y="138" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">refcnt = 1 (@snap)</text>

      <rect x="260" y="108" width="122" height="38" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="321" y="124" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">Extent E2 (Shared)</text>
      <text x="321" y="138" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">refcnt = 2 (O(1)!)</text>

      <rect x="28" y="156" width="354" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="205" y="172" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Extent Tree tracks refcnt + back-references for every shared extent;
      </text>
      <text x="205" y="186" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        dropping @snap decrements refcnt → frees E1 only when refcnt hits 0.
      </text>

      {/* Right: bcachefs Multi-Device Tiering */}
      <rect x="422" y="10" width="386" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. bcachefs: Single-FS NVMe + HDD Tiering
      </text>

      <rect x="438" y="45" width="170" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="523" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        foreground / promote NVMe
      </text>
      <text x="523" y="78" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Absorbs writes + hot reads
      </text>
      <text x="523" y="93" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CRC32C/xxhash + replicas=2
      </text>

      <rect x="622" y="45" width="170" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="707" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">
        background HDD / EC Tier
      </text>
      <text x="707" y="78" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Async writeback of cold data
      </text>
      <text x="707" y="93" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unified extent + bucket tree
      </text>

      <rect x="438" y="114" width="354" height="80" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="615" y="133" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Why One Unified Filesystem Beats Layered dm-cache + ext4
      </text>
      <text x="615" y="150" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • Knows which extents belong to metadata, hot DB pages, or cold blobs
      </text>
      <text x="615" y="166" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • No block-layer blind spots: checksums, CoW snapshots, &amp; tiering share 1 B-tree
      </text>
      <text x="615" y="182" textAnchor="middle" fontSize="7.7" fill="var(--ok)">
        • Merged into Linux 6.7 mainline (2023) as an end-to-end CoW engine
      </text>
    </svg>
  );
}

function BtrfsVsZfsArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Btrfs decoupled B-tree forest with fixed RAID56 stripe write-hole risk versus OpenZFS variable-width RAID-Z"
    >
      {/* Left: Btrfs */}
      <rect x="12" y="10" width="386" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="205" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Btrfs: Fixed 64 KiB RAID5/6 Chunks (Write-Hole Risk)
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
        Fixed 64 KiB stripes
      </text>

      <rect x="28" y="106" width="354" height="88" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="205" y="124" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        Why Btrfs RAID5/6 Hits the Write Hole
      </text>
      <text x="205" y="142" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        1. Even with CoW data, updating 16 KiB inside a 64 KiB RAID5 stripe
      </text>
      <text x="205" y="158" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        forces Read-Modify-Write on the shared parity block in-place!
      </text>
      <text x="205" y="174" textAnchor="middle" fontSize="7.8" fill="var(--danger)">
        2. Crash between data &amp; parity write = silent parity corruption!
      </text>

      {/* Right: OpenZFS RAID-Z */}
      <rect x="422" y="10" width="386" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        OpenZFS: Variable-Width RAID-Z (Zero Write Hole)
      </text>

      <rect x="438" y="45" width="354" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="615" y="64" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        Full Variable-Width CoW Stripes (Never Overwritten In Place)
      </text>
      <text x="615" y="80" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        16 KiB write → [P:4K | D0:4K | D1:4K | D2:4K | D3:4K] @ free slab
      </text>
      <text x="615" y="95" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Stripe width adapts to every recordsize — no shared parity RMW!
      </text>

      <rect x="438" y="114" width="354" height="80" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="615" y="133" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Merkle blkptr_t + Variable RAID-Z Invariant
      </text>
      <text x="615" y="150" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Old stripes stay untouched until Uberblock commits the new TXG
      </text>
      <text x="615" y="166" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Crash mid-stripe? Abandoned; parent blkptr_t never points to it
      </text>
      <text x="615" y="182" textAnchor="middle" fontSize="7.8" fill="var(--ok)">
        • Parent checksum catches any bit-rot during scrub/resilver
      </text>
    </svg>
  );
}

export const btrfsBcachefsAndSnapshotsTopic: Topic = {
  id: 'btrfs-bcachefs-snapshots-replication',
  number: '7.2',
  title: 'Btrfs, bcachefs Tiering & Zero-Copy Snapshots / Replication',
  summary:
    'Contrast Btrfs reference-counted CoW subvolumes, balance stalls, and the RAID56 write-hole against OpenZFS RAID-Z; examine bcachefs unified NVMe/HDD tiering; trace zfs send/recv incremental replication; and survey 2024–2026 ZFS/Linux SOTA.',
  status: 'ready',
  sections: [
    {
      id: 'btrfs-vs-bcachefs-tradeoffs',
      number: '7.2.1',
      title: 'Btrfs Internals, Fragmentation/RAID56 Caveats & bcachefs Tiering',
      depth: 'mechanism',
      summary:
        'Understand Btrfs reference-counted extent trees and subvolumes, why Btrfs RAID56 hits the write-hole whereas ZFS RAID-Z does not, how bcachefs replaces layered dm-cache stacks, and how to compute snapshot space accounting.',
      prerequisites: ['Topic 7.1 (CoW & OpenZFS)'],
      terms: [
        'Btrfs',
        'subvolume',
        'reference-counted CoW',
        'btrfs balance',
        'RAID56 write-hole',
        'RAID-Z',
        'nodatacow',
        'reflink',
        'bcachefs',
        'promote_target',
      ],
      slides: [
        {
          id: 'btrfs-bcachefs-primer',
          title: 'Primer: Btrfs Reference-Counted CoW Subvolumes vs. bcachefs Tiering',
          subtitle: 'How Btrfs shares extents across subvolumes and reflinked files, and how bcachefs unifies fast NVMe and bulk HDD.',
          tag: 'Architecture Primer',
          fragments: 2,
          takeaway:
            'Btrfs models everything as reference-counted CoW B-trees for flexible subvolumes and reflinks, while bcachefs embeds NVMe/HDD tiering directly inside one CoW filesystem.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BtrfsRefcountVsBcachefsPrimerSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Btrfs: B-Tree Extent Trees &amp; Reference-Counted CoW
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Subvolumes as independent trees:</strong> Every Btrfs subvolume (<code>@</code>,{' '}
                        <code>@home</code>, Docker/container layers) is a first-class CoW B-tree inside the shared pool.
                      </li>
                      <li>
                        <strong>O(1) snapshots &amp; <code>cp --reflink=always</code>:</strong> Cloning a 50 GiB VM
                        image copies zero bytes—Btrfs just bumps the extent’s <code>refcnt</code> in the global{' '}
                        <strong>Extent Tree</strong>.
                      </li>
                      <li>
                        <strong>The hidden cost of back-references:</strong> Because multiple subvolumes can point to one
                        extent, relocating a chunk during <code>btrfs balance</code> must hunt down every back-reference!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      bcachefs: Native Multi-Device NVMe/HDD Tiering
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Born from Linux <code>bcache</code>:</strong> Traditional Linux tiering glues{' '}
                        <code>dm-cache</code> or <code>bcache</code> beneath <code>ext4</code>, leaving the filesystem
                        blind to device tiers and data temperature.
                      </li>
                      <li>
                        <strong>Unified extent + bucket allocator:</strong> <code>bcachefs</code> tracks extents directly
                        across heterogeneous SSDs and spinning HDDs—providing CoW snapshots, CRC32C/xxhash checksums,
                        and device replication (<code>replicas=2</code>) in one layer.
                      </li>
                      <li>
                        <strong>Three-target placement:</strong> Incoming writes land on fast NVMe (<code>foreground_target</code>),
                        drain asynchronously to cheap HDDs (<code>background_target</code>), and hot reads promote back
                        to NVMe (<code>promote_target</code>).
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
                Walk through both halves of the primer diagram:
              </p>
              <ul>
                <li>
                  <strong>Left (Btrfs Reference-Counted CoW):</strong> Notice why Btrfs feels so effortless for desktops,
                  Fedora/openSUSE root rollbacks, and container overlays: a snapshot or <code>cp --reflink</code> creates
                  a new root pointer referencing the exact same extents (<code>E2</code> has <code>refcnt = 2</code>).
                  When <code>@live</code> modifies block 1, Btrfs allocates <code>E1′</code> while <code>@snap</code>{' '}
                  keeps <code>E1</code> pinned. Only when <code>refcnt</code> drops to 0 is an extent freed.
                </li>
                <li>
                  <strong>Right (bcachefs Tiering):</strong> Compare bcachefs against ZFS L2ARC: OpenZFS <code>L2ARC</code>{' '}
                  is strictly a volatile <em>read</em> cache (writes still must hit the main pool vdevs first), whereas
                  bcachefs lets you absorb bursty <em>writes</em> onto replicated NVMe (<code>foreground_target</code>)
                  and migrate cold extents to HDDs later in the background!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'btrfs-bcachefs-overview',
          title: 'Structural Comparison (OpenZFS vs. Btrfs vs. bcachefs) & The RAID56 Write Hole',
          subtitle: 'Why Btrfs fixed-width RAID56 chunks suffer the parity write-hole while OpenZFS variable-width RAID-Z stripes eliminate it.',
          tag: 'Architecture & Parity',
          fragments: 1,
          takeaway:
            'Btrfs RAID5/6 shares fixed 64 KiB parity stripes across independent CoW allocations, reintroducing the parity write-hole; OpenZFS RAID-Z writes variable-width full stripes out-of-place so old parity is never overwritten.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BtrfsVsZfsArchitectureSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Side-by-Side Architecture Comparison: OpenZFS vs. Btrfs vs. bcachefs</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                        <th style={{ padding: '0.35rem 0.45rem' }}>Dimension</th>
                        <th style={{ padding: '0.35rem 0.45rem' }}>OpenZFS</th>
                        <th style={{ padding: '0.35rem 0.45rem' }}>Btrfs (Linux Mainline)</th>
                        <th style={{ padding: '0.35rem 0.45rem' }}>bcachefs (Linux 6.7+)</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.35rem 0.45rem' }}><strong>Checksum Placement</strong></td>
                        <td style={{ padding: '0.35rem 0.45rem' }}>Parent <code>blkptr_t</code> (Merkle tree)</td>
                        <td style={{ padding: '0.35rem 0.45rem' }}>Separate Csum Tree (CRC32C / xxhash / BLAKE2b)</td>
                        <td style={{ padding: '0.35rem 0.45rem' }}>Embedded in extent keys (CRC32C / xxhash)</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.35rem 0.45rem' }}><strong>RAID-5/6 Parity Safety</strong></td>
                        <td style={{ padding: '0.35rem 0.45rem', color: 'var(--ok)' }}><strong>Safe:</strong> Variable-width RAID-Z full stripes</td>
                        <td style={{ padding: '0.35rem 0.45rem', color: 'var(--danger)' }}><strong>Write-Hole:</strong> Fixed 64 KiB RMW parity stripes</td>
                        <td style={{ padding: '0.35rem 0.45rem', color: 'var(--warn)' }}>Erasure coding experimental; replicas=2 stable</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.35rem 0.45rem' }}><strong>Snapshots &amp; Clones</strong></td>
                        <td style={{ padding: '0.35rem 0.45rem' }}>Dataset snapshots + BRT block cloning</td>
                        <td style={{ padding: '0.35rem 0.45rem' }}>Subvolume snapshots + file <code>reflink</code></td>
                        <td style={{ padding: '0.35rem 0.45rem' }}>Subvolume snapshots + <code>reflink</code></td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.35rem 0.45rem' }}><strong>NVMe + HDD Tiering</strong></td>
                        <td style={{ padding: '0.35rem 0.45rem' }}>L2ARC (read), SLOG (sync), Special (meta)</td>
                        <td style={{ padding: '0.35rem 0.45rem' }}>None built-in (needs dm-cache/LVM)</td>
                        <td style={{ padding: '0.35rem 0.45rem', color: 'var(--ok)' }}><strong>Native:</strong> foreground / promote / background</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two parity diagrams side-by-side—this is one of the most frequently misunderstood subtle
                bugs in Linux storage engineering:
              </p>
              <ol>
                <li>
                  <strong>Why CoW alone did NOT save Btrfs RAID5/6 (Left diagram):</strong> Even though Btrfs writes
                  filesystem data blocks out-of-place via CoW, its <strong>Chunk Tree</strong> maps logical space onto
                  fixed <strong>64 KiB RAID5/6 stripe units</strong>. Suppose you write a new 16 KiB block into a
                  partially empty 64 KiB stripe that already holds someone else’s 48 KiB block. Btrfs must read the old
                  stripe, compute new parity, and overwrite the <em>shared parity sector in place</em> (Read-Modify-Write)!
                  If power cuts between writing the new 16 KiB data and updating the parity sector, parity no longer
                  matches data—the classic <strong>RAID write-hole</strong>. (In production Btrfs, stick to{' '}
                  <code>RAID1</code>, <code>RAID10</code>, or <code>RAID1C3</code>.)
                </li>
                <li>
                  <strong>Why OpenZFS RAID-Z is immune (Right diagram):</strong> ZFS has no fixed 64 KiB stripe grid!
                  Every CoW block writes a <em>brand-new variable-width stripe</em> containing just its own data sectors
                  plus its own dedicated parity sectors into free metaslab space. Old parity is never touched, and if a
                  crash happens mid-stripe, the new Uberblock never commits.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'btrfs-bcachefs-space-accounting-ops',
          title: 'Worked Snapshot Space Accounting & Btrfs / bcachefs Production Rules',
          subtitle: 'Calculate why deleting files inside snapshots frees 0 GiB, plus nocow caveats, metadata ENOSPC, and bcachefs tier targets.',
          tag: 'Worked Example & Ops',
          fragments: 2,
          takeaway:
            'Snapshots pin old blocks until EVERY referencing tree deletes them; in production, never enable Btrfs nodatacow if you need checksums, keep Btrfs metadata on RAID1/1C3, and balance before unallocated space hits zero.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">
                  Worked Snapshot Space Accounting: 100 GiB Database + 30 GiB Churn + Delete
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.79rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                      <th style={{ padding: '0.38rem 0.45rem' }}>Step</th>
                      <th style={{ padding: '0.38rem 0.45rem' }}>Action</th>
                      <th style={{ padding: '0.38rem 0.45rem' }}>Live Exclusive</th>
                      <th style={{ padding: '0.38rem 0.45rem' }}>@snap1 Exclusive</th>
                      <th style={{ padding: '0.38rem 0.45rem' }}>Shared Extents</th>
                      <th style={{ padding: '0.38rem 0.45rem' }}>Total Disk Used</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.38rem 0.45rem' }}><strong>1</strong></td>
                      <td style={{ padding: '0.38rem 0.45rem' }}>Write <code>100 GiB</code> table</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">100 GiB</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">—</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">0 GiB</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">100 GiB</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.38rem 0.45rem' }}><strong>2</strong></td>
                      <td style={{ padding: '0.38rem 0.45rem' }}>Take <code>@snap1</code> (O(1))</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">0 GiB</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">0 GiB</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">100 GiB</td>
                      <td style={{ padding: '0.38rem 0.45rem', color: 'var(--ok)' }} className="mono">100 GiB (0 extra!)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.38rem 0.45rem' }}><strong>3</strong></td>
                      <td style={{ padding: '0.38rem 0.45rem' }}>Overwrite <code>30 GiB</code> in live</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">30 GiB (new)</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">30 GiB (old)</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">70 GiB</td>
                      <td style={{ padding: '0.38rem 0.45rem', color: 'var(--warn)' }} className="mono">130 GiB (+30 GiB)</td>
                    </tr>
                    <tr style={{ background: 'var(--danger-soft)' }}>
                      <td style={{ padding: '0.38rem 0.45rem' }}><strong>4</strong></td>
                      <td style={{ padding: '0.38rem 0.45rem' }}><code>rm live_table</code> (<code>@snap1</code> kept)</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">0 GiB</td>
                      <td style={{ padding: '0.38rem 0.45rem', color: 'var(--danger)' }} className="mono">100 GiB</td>
                      <td style={{ padding: '0.38rem 0.45rem' }} className="mono">0 GiB</td>
                      <td style={{ padding: '0.38rem 0.45rem', color: 'var(--danger)' }} className="mono">100 GiB (Only 30 freed!)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Btrfs Production Rules &amp; Caveats
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong><code>chattr +C</code> (<code>nodatacow</code>) trap:</strong> Disabling CoW for VM
                        images/DBs silently disables <strong>both data checksums AND compression</strong> on that file!
                        Also, once a snapshot exists, even <code>nodatacow</code> files must CoW the next write once.
                      </li>
                      <li>
                        <strong>Metadata profile rule:</strong> Always keep metadata as <code>RAID1</code> or{' '}
                        <code>RAID1C3</code> (never single or RAID5/6) so metadata survives multi-disk faults.
                      </li>
                      <li>
                        <strong>Prevent metadata <code>ENOSPC</code> &amp; balance stalls:</strong> Cap snapshot counts,
                        avoid legacy <code>qgroup</code> quotas on busy subvolumes, and run{' '}
                        <code>btrfs balance start -dusage=50</code> when unallocated space shrinks.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      bcachefs Production Tiering Configuration
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong><code>foreground_target=nvme</code>:</strong> Pins incoming sync/random writes onto
                        replicated NVMe buckets for sub-millisecond absorption.
                      </li>
                      <li>
                        <strong><code>background_target=hdd</code>:</strong> Rebalances cold extents asynchronously from
                        NVMe to high-capacity HDDs once NVMe fill crosses watermarks.
                      </li>
                      <li>
                        <strong><code>promote_target=nvme</code>:</strong> Promotes repeated read misses from HDD onto
                        NVMe cache buckets automatically, with inline checksum verification on every read.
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
                Walk carefully through Step 3 → Step 4 of the space-accounting table—every storage engineer hits this in
                production when an application &ldquo;deletes 100 GiB of old logs&rdquo; and disk usage barely drops:
              </p>
              <ol>
                <li>
                  In Step 2, <code>@snap1</code> costs <strong>0 GiB</strong> because all 100 GiB are shared.
                </li>
                <li>
                  In Step 3, overwriting 30 GiB writes 30 GiB of <em>new</em> extents in <code>@live</code> while{' '}
                  <code>@snap1</code> keeps the 30 GiB of <em>old</em> extents pinned: total disk consumption rises to{' '}
                  <code>30 + 30 + 70 = 130 GiB</code>.
                </li>
                <li>
                  In Step 4, deleting the live file only frees the <code>30 GiB</code> exclusive to <code>@live</code>!
                  The original <code>100 GiB</code> remains pinned by <code>@snap1</code> (refcount/birth-TXG) until{' '}
                  <code>@snap1</code> itself is destroyed.
                </li>
              </ol>
              <Callout kind="pitfall" title="Why Btrfs Metadata ENOSPC Happens with 100 GiB Free">
                Btrfs allocates coarse 1 GiB <em>data</em> chunks and 256 MiB–1 GiB <em>metadata</em> chunks separately
                from unallocated raw device space. If sequential workloads consume every unallocated gigabyte as data
                chunks, subsequent CoW metadata updates cannot allocate a fresh metadata chunk—throwing{' '}
                <code>ENOSPC</code> even while <code>df -h</code> reports 100 GiB unused inside data chunks! Running{' '}
                <code>btrfs balance start -dusage=50</code> compacts half-empty data chunks back into unallocated raw space.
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
        'Trace how O(1) snapshots and birth_txg pruning power incremental zfs send/recv and btrfs send replication, review 2024–2026 OpenZFS 2.2/2.3 and Linux 6.x breakthroughs, and test your understanding.',
      prerequisites: ['Section 7.2.1 (Btrfs & bcachefs)'],
      terms: [
        'zfs send',
        'zfs recv',
        'zfs bookmark',
        'btrfs send',
        'resumable send',
        'RAID-Z expansion',
        'Fast Dedup',
        'ZFS Direct I/O',
        'Block Cloning',
      ],
      slides: [
        {
          id: 'zfs-send-recv-flow',
          title: 'Zero-Copy Snapshots & Incremental zfs send/recv / btrfs send',
          subtitle: 'Why CoW trees stream changed blocks in O(delta) time without walking millions of unchanged files like rsync.',
          tag: 'Replication Mechanics',
          fragments: 1,
          takeaway:
            'By comparing blkptr_t.birth_txg against the common base snapshot (or subvolume root generations in Btrfs), send streams only changed extents in O(changed blocks) and preserves state via bookmarks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Incremental Replication with Bookmarks (-#), Compressed (-c), Raw Encrypted (-w) & Resumable (-s)"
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
                    detail: 'Traverses @s2 root; skips every subtree whose blkptr_t.birth_txg <= 500 without touching unchanged files!',
                    cost: 'O(delta)',
                  },
                  {
                    from: 'src',
                    to: 'pipe',
                    label: 'zfs send -w -c -i @s1 @s2',
                    detail: '-c sends on-disk Zstd blocks without recompressing; -w sends raw encrypted ciphertext + MACs zero-knowledge.',
                    cost: 'Wire-efficient',
                  },
                  {
                    from: 'pipe',
                    to: 'dst',
                    label: 'zfs recv -s backup/db',
                    detail: 'Writes delta blocks into a fresh CoW TXG; -s saves a receive_resume_token so dropped transfers resume mid-stream.',
                    cost: 'Atomic TXG',
                  },
                  {
                    from: 'src',
                    to: 'src',
                    label: 'zfs bookmark @s2 #s2_mark',
                    detail: 'Keeps only ~1 KiB TXG/GUID anchor so @s2 data can be destroyed locally while still enabling -i #s2_mark @s3!',
                    cost: '~1 KiB',
                    kind: 'return',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why CoW Send Destroys rsync on Large Trees</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      On a 100M-file dataset where only 50 MiB changed today, <code>rsync</code> must <code>stat()</code>{' '}
                      all 100M paths on both hosts (hours of random metadata seeks). Both <code>zfs send -i</code> (using{' '}
                      <code>birth_txg</code>) and <code>btrfs send -p @s1 @s2</code> (comparing B-tree node generation
                      numbers) skip unchanged subtrees in milliseconds and stream pure sequential extent deltas.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Btrfs Send Caveat vs. ZFS Bookmarks</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <code>btrfs send</code> requires both parent (<code>@s1</code>) and child (<code>@s2</code>)
                      snapshots to remain mounted <strong>read-only</strong> locally while streaming file-extent diffs.{' '}
                      OpenZFS goes further: <code>zfs bookmark</code> lets you free all local blocks of <code>@s2</code>{' '}
                      while keeping a 1 KiB anchor for the next incremental send, and <code>zfs recv -s</code> resumes
                      interrupted WAN transfers via <code>receive_resume_token</code>.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the 5-step sequence diagram from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Step 1–2 (O(1) snapshot + Merkle pruning):</strong> Taking <code>@s2</code> pins the root at{' '}
                  <code>txg=540</code> in ~0.2 ms. When <code>zfs send -i @s1 @s2</code> walks from the <code>@s2</code>{' '}
                  root, any <code>blkptr_t</code> with <code>birth_txg &lt;= 500</code> proves its entire subtree was
                  unchanged since <code>@s1</code>—pruning millions of untouched files immediately.
                </li>
                <li>
                  <strong>Step 3–4 (<code>-c -w</code> stream &amp; <code>-s</code> atomic receive):</strong> Flag{' '}
                  <code>-c</code> preserves Zstd/LZ4 compressed blocks over the wire without CPU decompression/recompression,
                  and <code>-w</code> streams raw encrypted blocks so the DR replica never needs the plaintext key.
                </li>
                <li>
                  <strong>Step 5 (<code>zfs bookmark</code>):</strong> Converting <code>@s2</code> into bookmark{' '}
                  <code>#s2_mark</code> drops all local snapshot data blocks while retaining the TXG/GUID anchor for
                  tomorrow’s <code>zfs send -i #s2_mark @s3</code>.
                </li>
              </ol>
              <Callout kind="production" title="Zero-Knowledge Offsite Backups">
                Combining native ZFS encryption with <code>zfs send -w</code> ensures an untrusted offsite replica still
                verifies block checksums and stores complete snapshots, yet can never decrypt file contents without the
                primary’s wrapping key.
              </Callout>
            </>
          ),
        },
        {
          id: 'cow-sota-2024-2026',
          title: '2024–2026 State of the Art: OpenZFS 2.2/2.3 & Linux 6.x CoW Evolution',
          subtitle: 'Closing historic CoW operational gaps: single-disk RAID-Z expansion, Direct I/O, Block Cloning, Fast Dedup, and upstream bcachefs.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'OpenZFS 2.2/2.3 closes ZFS’s oldest limitations with Block Cloning, online RAID-Z expansion, O_DIRECT ARC bypass, and Fast Dedup—while Linux 6.x adds upstream bcachefs and Btrfs Zoned/squota support.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      OpenZFS 2.2 / 2.3 Milestones (2023–2025)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>Online RAID-Z Expansion (2.3):</strong> Add a single drive to an existing RAID-Z1/2/3
                        vdev without rebuilding the pool; existing blocks reflow sequentially across the wider stripe
                        width (old data keeps its original parity ratio; new writes use the wider ratio).
                      </li>
                      <li>
                        <strong><code>O_DIRECT</code> Bypass (2.3):</strong> Databases (PostgreSQL, RocksDB) using{' '}
                        <code>O_DIRECT</code> bypass ARC double-buffering and CPU copies—writing directly from user
                        pages via DMA while still computing checksums synchronously.
                      </li>
                      <li>
                        <strong>Fast Dedup (2.3):</strong> Replaces the giant RAM-hungry Deduplication Table (DDT) with a
                        quota-capped log + unique/duplicate split that prunes stale single-reference entries.
                      </li>
                      <li>
                        <strong>Block Cloning (<code>FICLONE</code> / <code>copy_file_range</code>, 2.2+):</strong> Instant
                        O(1) file-level CoW clones within/across datasets via the Block Reference Table (<strong>BRT</strong>).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Linux 6.x Btrfs &amp; bcachefs Advancements
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>bcachefs Upstreamed (Linux 6.7+):</strong> Landed in mainline Linux with native
                        NVMe/HDD tiering, snapshots, inline encryption/checksums, and ongoing online <code>fsck</code>{' '}
                        and multi-device erasure-coding hardening.
                      </li>
                      <li>
                        <strong>Btrfs Zoned Mode (ZNS / HM-SMR):</strong> Native append-only block group allocation
                        aligned directly to NVMe ZNS and Host-Managed SMR zones without an FTL.
                      </li>
                      <li>
                        <strong>Btrfs Block-Group Tree &amp; Simple Quotas (<code>squota</code>):</strong> Slashes{' '}
                        <code>mount</code> times on multi-terabyte pools and removes expensive snapshot qgroup lock
                        stalls for container hosts.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <CodeWalkthrough
                title="OpenZFS 2.3 SOTA Operations: RAID-Z Expansion, Fast Dedup & Direct I/O"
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
                    title: 'Single-Drive RAID-Z Expansion',
                    lines: [2],
                    tag: 'OpenZFS 2.3',
                    explanation:
                      'Previously impossible without adding a full new vdev; zpool attach on a raidz2 vdev sequentially reflows existing data across the wider disk group while keeping the pool online.',
                  },
                  {
                    title: 'Fast Dedup & O_DIRECT NVMe Path',
                    lines: [5],
                    tag: 'Performance + RAM',
                    explanation:
                      'direct=standard honors application O_DIRECT to avoid polluting ARC and eliminate extra memcpy on fast NVMe; BLAKE3 gives high-speed 256-bit cryptographic deduplication.',
                  },
                  {
                    title: 'BRT Block Cloning Telemetry',
                    lines: [8, 9],
                    tag: 'Observability',
                    explanation:
                      'bcloneused and bclonesaved report space saved by cp --reflink / copy_file_range() without full-pool dedup overhead.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how OpenZFS 2.2/2.3 specifically addressed the three historical reasons teams hesitated to adopt
                ZFS on modern NVMe servers:
              </p>
              <ol>
                <li>
                  <strong>&ldquo;I cannot add 1 drive at a time to RAID-Z&rdquo;:</strong> Solved by OpenZFS 2.3{' '}
                  <code>zpool attach</code> RAID-Z expansion.
                </li>
                <li>
                  <strong>&ldquo;ARC double-buffers my NVMe database and wastes PCIe bandwidth&rdquo;:</strong> Solved by{' '}
                  <code>direct=standard</code> (<code>O_DIRECT</code> bypass) in OpenZFS 2.3.
                </li>
                <li>
                  <strong>&ldquo;Dedup eats 5 GB RAM per TB and OOMs my host&rdquo;:</strong> Solved by Fast Dedup’s
                  quota-capped DDT log and BRT file-level block cloning (<code>cp --reflink</code>).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-cow-snapshots-raidz-sota',
          title: 'Retrieval Check: Incremental Replication & RAID-Z vs. Btrfs RAID56',
          subtitle: 'Verify birth_txg tree pruning and why Btrfs RAID5/6 hits the write hole while ZFS RAID-Z avoids it.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A backup team runs incremental replication across a 100 TB OpenZFS RAID-Z2 pool (where only 1 GB changed today) and asks whether switching to Btrfs RAID5 would offer identical crash-safe parity and incremental send speed."
              prompt="Which statement accurately compares OpenZFS RAID-Z2 + zfs send against Btrfs RAID5?"
              options={[
                {
                  id: 'a',
                  label: 'OpenZFS zfs send -i prunes unchanged subtrees in O(changed blocks) via blkptr_t.birth_txg, and RAID-Z2 writes variable-width CoW stripes without a write hole—whereas Btrfs RAID5 uses fixed 64 KiB RMW parity stripes that remain vulnerable to the write hole on crash.',
                  detail: 'Combines birth_txg pruning with variable-width full-stripe CoW safety',
                },
                {
                  id: 'b',
                  label: 'Both OpenZFS RAID-Z2 and Btrfs RAID5 suffer identical parity write-holes unless a hardware RAID card with BBU is attached.',
                  detail: 'CoW filesystems cannot update parity safely in software',
                },
                {
                  id: 'c',
                  label: 'zfs send -i runs an offline fsck across all 100 TB to build a file diff list before streaming.',
                  detail: 'Replication speed scales with total pool capacity, not delta size',
                },
                {
                  id: 'd',
                  label: 'Btrfs RAID5 eliminates the write hole because CoW never shares a 64 KiB stripe across files.',
                  detail: 'Every Btrfs write allocates a brand-new variable-width stripe',
                },
              ]}
              correctId="a"
              explanation="OpenZFS embeds birth_txg in every 128-byte blkptr_t so zfs send -i skips any subtree untouched since the base snapshot—touching only O(delta). Meanwhile, ZFS RAID-Z writes full variable-width CoW stripes into free space (no parity RMW overwrite), avoiding the write hole that still affects Btrfs fixed-width 64 KiB RAID5/6 stripes."
            />
          ),
          notes: (
            <p>
              Keep both lessons distinct: Btrfs is fantastic for single-disk or <code>RAID1</code>/<code>RAID10</code>{' '}
              subvolume workflows (desktops, laptops, container images), whereas multi-disk parity arrays (<code>RAID-Z1/2/3</code>)
              and WAN incremental replication with bookmarks remain OpenZFS’s home turf.
            </p>
          ),
        },
      ],
    },
  ],
};
