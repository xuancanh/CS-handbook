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
      aria-label="Comparison of in-place overwrite torn-write risk versus Copy-on-Write shadow paging with atomic uberblock root swap"
    >
      {/* Left: In-place */}
      <rect x="12" y="10" width="386" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="205" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. In-Place Overwrite (Torn-Write Hazard)
      </text>
      <rect x="28" y="46" width="164" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="110" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Disk LBA 400 (Before)
      </text>
      <text x="110" y="80" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [Old A | Old B | Old C]
      </text>
      <text x="110" y="95" textAnchor="middle" fontSize="7.6" fill="var(--text-faint)">
        Single mutable location
      </text>

      <rect x="218" y="46" width="164" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="300" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        Power Loss Mid-Write
      </text>
      <text x="300" y="80" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        [New A | ??? | Old C]
      </text>
      <text x="300" y="95" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Torn node / broken parity
      </text>

      <rect x="28" y="118" width="354" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="205" y="137" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Why fsck &amp; WAL Journals Only Partially Save You
      </text>
      <text x="205" y="155" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Metadata WAL (data=ordered) protects pointers, NOT overwritten data
      </text>
      <text x="205" y="171" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Full data=journal writes every payload TWICE (2× write amp)
      </text>
      <text x="205" y="187" textAnchor="middle" fontSize="7.8" fill="var(--danger)">
        • No parent-to-child checksum → silent bit-rot stays invisible
      </text>

      {/* Right: CoW */}
      <rect x="422" y="10" width="386" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Copy-on-Write Shadow Paging (Atomic Swap)
      </text>

      <rect x="438" y="46" width="168" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="522" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        Committed Epoch N
      </text>
      <text x="522" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Uberblock → Root(N)
      </text>
      <text x="522" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L1(N) → D2(LBA 400)
      </text>
      <text x="522" y="110" textAnchor="middle" fontSize="7.5" fill="var(--ok)">
        Immutable while live
      </text>

      <rect x="622" y="46" width="170" height="72" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="707" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        Shadow Epoch N+1
      </text>
      <text x="707" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Root′(N+1) @ free slab
      </text>
      <text x="707" y="96" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L1′ → D2′(LBA 912)
      </text>
      <text x="707" y="110" textAnchor="middle" fontSize="7.5" fill="var(--warn)">
        Crash now? Zero effect!
      </text>

      <rect x="438" y="130" width="354" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="615" y="149" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Final Step: Cache Flush (FUA) + Atomic Root Flip
      </text>
      <text x="615" y="166" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        1. Write D2′, L1′, Root′ to free LBAs → flush drive write cache
      </text>
      <text x="615" y="182" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        2. Write 1 self-checksummed Uberblock pointing to Root′
      </text>
      <text x="615" y="196" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--ok)">
        Either Epoch N or N+1 is 100% consistent — zero fsck!
      </text>
    </svg>
  );
}

function CowWanderingTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Copy-on-Write wandering tree cascade showing how updating one leaf block D2 allocates D2 prime, L1 prime, L2 prime, and Root prime before flipping the root pointer"
    >
      <defs>
        <marker id="cowOldArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cowNewArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top: Uberblock switch */}
      <rect x="305" y="8" width="210" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="23" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Uberblock (Atomic Flip Last)
      </text>
      <text x="410" y="35" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Old: Root(N) → New: Root′(N+1)
      </text>

      <line x1="355" y1="40" x2="255" y2="58" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#cowOldArr)" />
      <line x1="465" y1="40" x2="575" y2="58" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#cowNewArr)" />

      {/* Level 0: Root */}
      <rect x="175" y="58" width="150" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="250" y="77" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        Root (LBA 10)
      </text>

      <rect x="505" y="58" width="150" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="580" y="77" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        4. Root′ (LBA 903)
      </text>

      {/* Level 1: L2 Indirect */}
      <line x1="250" y1="88" x2="210" y2="108" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#cowOldArr)" />
      <line x1="580" y1="88" x2="580" y2="108" stroke="var(--warn)" strokeWidth="1.5" markerEnd="url(#cowNewArr)" />

      <rect x="135" y="108" width="150" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="210" y="127" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        L2 Indirect (LBA 24)
      </text>

      <rect x="505" y="108" width="150" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="580" y="127" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        3. L2′ (LBA 902)
      </text>

      {/* Level 2: L1 Indirects */}
      <line x1="175" y1="138" x2="95" y2="158" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#cowOldArr)" />
      <line x1="245" y1="138" x2="315" y2="158" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#cowOldArr)" />
      <line x1="580" y1="138" x2="580" y2="158" stroke="var(--warn)" strokeWidth="1.5" markerEnd="url(#cowNewArr)" />
      {/* Reuse shared left subtree! */}
      <path d="M 505 123 C 420 123, 130 135, 95 156" fill="none" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="3 2" markerEnd="url(#cowOldArr)" />

      <rect x="20" y="158" width="150" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="95" y="177" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        L1-Left (Shared! Uncopied)
      </text>

      <rect x="240" y="158" width="150" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="315" y="177" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">
        L1-Right (Old LBA 52)
      </text>

      <rect x="505" y="158" width="150" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="580" y="177" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">
        2. L1-Right′ (LBA 901)
      </text>

      {/* Level 3: Data Leaves */}
      <line x1="65" y1="188" x2="65" y2="196" stroke="var(--ok)" strokeWidth="1.3" />
      <line x1="125" y1="188" x2="125" y2="196" stroke="var(--ok)" strokeWidth="1.3" />
      <line x1="315" y1="188" x2="315" y2="196" stroke="var(--accent)" strokeWidth="1.3" />
      <line x1="580" y1="188" x2="580" y2="196" stroke="var(--warn)" strokeWidth="1.5" />

      <rect x="20" y="196" width="66" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="53" y="212" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">D0 (LBA 1)</text>

      <rect x="96" y="196" width="66" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="129" y="212" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">D1 (LBA 2)</text>

      <rect x="255" y="196" width="120" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="315" y="212" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        D2 (Old LBA 3)
      </text>

      <rect x="505" y="196" width="150" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="580" y="212" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1. D2′ (New LBA 900)
      </text>

      {/* Fragmentation callout on right */}
      <rect x="674" y="58" width="134" height="162" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="741" y="78" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--danger)">
        Fragmentation Risk
      </text>
      <text x="741" y="98" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        D0, D1 live at LBA 1–2,
      </text>
      <text x="741" y="112" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        but D2′ moved to LBA 900!
      </text>
      <text x="741" y="134" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Unbatched random CoW
      </text>
      <text x="741" y="148" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        scatters a sequential file
      </text>
      <text x="741" y="162" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        across disk &amp; leaves holes.
      </text>
      <text x="741" y="186" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--ok)">
        Fix: Batch in TXGs +
      </text>
      <text x="741" y="200" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--ok)">
        contiguous extent slabs!
      </text>
    </svg>
  );
}

function ZfsMerkleTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="OpenZFS Merkle checksum tree where every parent blkptr_t stores the DVA physical location and 256-bit checksum of its child block"
    >
      {/* Uberblock */}
      <rect x="260" y="10" width="300" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="27" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Uberblock Ring (128 slots × 1 KiB)
      </text>
      <text x="410" y="42" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ub_txg=42 | ub_rootbp [DVA + csum]
      </text>

      <line x1="410" y1="52" x2="410" y2="72" stroke="var(--accent)" strokeWidth="1.6" />

      {/* MOS */}
      <rect x="240" y="72" width="340" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="90" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        MOS (Meta Object Set) Root (dnode_phys_t)
      </text>
      <text x="410" y="106" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        blkptr_t[0]: DVA(vdev0,off) | csum(L1-L) | birth=42
      </text>

      <line x1="340" y1="118" x2="210" y2="140" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="480" y1="118" x2="610" y2="140" stroke="var(--purple)" strokeWidth="1.5" />

      {/* L1 Indirects */}
      <rect x="65" y="140" width="290" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="210" y="157" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        Indirect L1-Left (Verified by MOS!)
      </text>
      <text x="210" y="171" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        bp[0]→D0 (csum=a1f9) | bp[1]→D1 (csum=8e02)
      </text>

      <rect x="465" y="140" width="290" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="610" y="157" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        Indirect L1-Right (CoW Bubble Target)
      </text>
      <text x="610" y="171" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        bp[0]→D2′ (csum=9c44, txg=42)
      </text>

      {/* Bottom invariant */}
      <rect x="30" y="192" width="760" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="209" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--text)">
        Merkle Invariant: Checksum of block X lives inside PARENT(X), never inside X — catching misdirected &amp; phantom writes!
      </text>
    </svg>
  );
}

export const cowAndOpenZfsTopic: Topic = {
  id: 'cow-and-openzfs-architecture',
  number: '7.1',
  title: 'Copy-on-Write Shadow Paging & OpenZFS Architecture',
  summary:
    'Why in-place overwrites and metadata-only journals fail under torn writes or bit-rot, how shadow-paged CoW cascades and TXG batching work, and how OpenZFS builds a self-healing storage stack from blkptr_t, uberblocks, TXGs, ARC, ZIL/SLOG, L2ARC, and special vdevs.',
  status: 'ready',
  sections: [
    {
      id: 'cow-shadow-paging-intuition',
      number: '7.1.1',
      title: 'In-Place Overwrite Risks vs. Copy-on-Write Shadow Paging',
      depth: 'concept',
      summary:
        'Understand torn writes, why fsck and metadata-only WAL journaling leave data exposed, how CoW wandering-tree path copying achieves atomic root swaps, and how TXG batching amortizes metadata write amplification.',
      terms: [
        'Copy-on-Write',
        'shadow paging',
        'wandering tree',
        'Transaction Group (TXG)',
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
          subtitle: 'Why mutating live disk blocks risks torn metadata and needs fsck or WAL, while Copy-on-Write flips roots atomically.',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'In-place overwrites violate crash atomicity whenever an update spans multiple sectors or parity stripes; Copy-on-Write eliminates the hazard by never overwriting live blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CowVsInPlaceSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Three Failure Traps of Mutable Storage
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Torn multi-sector writes:</strong> Disks only guarantee single 512 B or 4 KiB sector
                        atomicity; power loss mid-update leaves a 16 KiB B-tree node half-old, half-new—forcing slow{' '}
                        <code>fsck</code> (filesystem check) scans or a <strong>WAL</strong> (Write-Ahead Log).
                      </li>
                      <li>
                        <strong>Phantom / misdirected writes:</strong> A controller returns OK while dropping a write or
                        landing it at the wrong <strong>LBA</strong> (Logical Block Address); an in-block checksum stored
                        inside the block itself still matches stale data!
                      </li>
                      <li>
                        <strong>RAID-5/6 write-hole:</strong> Overwriting one data stripe without completing the parity
                        update leaves parity silently corrupted after a crash.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Shadow Paging (CoW) Invariant
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>1. Write out-of-place:</strong> Never overwrite live blocks. Write modified leaf{' '}
                        <code>D2′</code> into unallocated free space (e.g. LBA 912).
                      </li>
                      <li>
                        <strong>2. Bubble pointers upward:</strong> Write new ancestor copies (<code>L1′</code>,{' '}
                        <code>Root′</code>) pointing to <code>D2′</code> while the live tree stays 100% read-only.
                      </li>
                      <li>
                        <strong>3. Flush + atomic root flip:</strong> Issue a disk cache flush (<strong>FUA</strong> /{' '}
                        <code>SYNCHRONIZE_CACHE</code>), then atomically swap one small self-checksummed root descriptor
                        (<code>Uberblock</code>).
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
                Walk through the two halves of the diagram from left to right:
              </p>
              <ul>
                <li>
                  <strong>Left red panel (In-Place Overwrite):</strong> Traditional filesystems like <code>ext4</code>{' '}
                  (default <code>data=ordered</code>) and <code>XFS</code> avoid hours-long <code>fsck</code> scans by
                  recording <em>metadata</em> changes into a sequential Write-Ahead Log (WAL) before overwriting inodes or
                  directory blocks in place. However, <code>data=ordered</code> does <em>not</em> journal existing file
                  payloads—a power cut mid-overwrite tears the user’s 16 KiB database page in half (which is why
                  PostgreSQL must enable <code>full_page_writes</code>). Turning on <code>data=journal</code> protects
                  payloads at the cost of writing every byte <strong>twice</strong> (2× write amplification), and
                  neither mode detects silent bit-rot or controller misdirected writes.
                </li>
                <li>
                  <strong>Right green panel (CoW Shadow Paging):</strong> Copy-on-Write writes new blocks (<code>D2′</code>,{' '}
                  <code>L1′</code>, <code>Root′</code>) into unused free space. Until the final single-sector{' '}
                  <code>Uberblock</code> swap completes after a disk cache flush, the committed tree (<code>Epoch N</code>)
                  is untouched. On crash, either Epoch N or Epoch N+1 is 100% self-consistent—no <code>fsck</code>, no
                  2× data journal!
                </li>
              </ul>
              <Callout kind="invariant" title="CoW Atomicity in One Sentence">
                Write the new data and pointer path to free blocks first, flush the drive’s volatile write cache, and
                commit by flipping one atomic root pointer last.
              </Callout>
            </>
          ),
        },
        {
          id: 'cow-wandering-tree-cascade',
          title: 'The CoW Cascade (Wandering Tree) & Random Fragmentation',
          subtitle: 'Why updating a single leaf bubbles new allocations up to the root—and scatters sequential files unless batched.',
          tag: 'Mechanism Walkthrough',
          fragments: 2,
          takeaway:
            'Modifying one leaf in a CoW tree forces path-copying O(h) ancestors (a wandering tree) and relocates blocks away from neighbors—requiring TXG coalescing and extent allocators to curb fragmentation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CowWanderingTreeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Step-by-Step: The Wandering-Tree Bubble</div>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        App modifies leaf <code>D2</code>. CoW writes <code>D2′</code> to free <code>LBA 900</code>.
                      </li>
                      <li>
                        <code>L1-Right</code> cannot be mutated in place to point to <code>LBA 900</code>, so CoW allocates{' '}
                        <code>L1-Right′</code> at <code>LBA 901</code>.
                      </li>
                      <li>
                        That invalidates <code>L2</code> → allocate <code>L2′</code> (<code>LBA 902</code>) → allocate{' '}
                        <code>Root′</code> (<code>LBA 903</code>).
                      </li>
                      <li>
                        <strong>Crucial saving:</strong> Unchanged subtrees like <code>L1-Left</code> (<code>D0, D1</code>)
                        are <em>shared by pointer</em>—zero untouched leaves are copied!
                      </li>
                    </ol>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why Random CoW Fragments (And How Engines Fix It)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Sequential read decay:</strong> Originally <code>D0, D1, D2</code> sat contiguously at{' '}
                        <code>LBA 1, 2, 3</code>. Overwriting <code>D2</code> moved <code>D2′</code> to{' '}
                        <code>LBA 900</code>, turning a sequential file scan into random disk seeks!
                      </li>
                      <li>
                        <strong>Write-amplification spike:</strong> Flushing the root after every single 4 KiB{' '}
                        <code>write()</code> would write <code>4</code> metadata blocks per <code>1</code> data block
                        (5× total writes).
                      </li>
                      <li>
                        <strong>How CoW engines tame it:</strong> Buffer dirty writes in RAM and flush together in{' '}
                        <strong>Transaction Groups (TXGs)</strong> into contiguous free-space slabs (metaslabs).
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
                Follow the numbered steps (<code>1 → 2 → 3 → 4</code>) in the orange chain on the right side of the
                diagram:
              </p>
              <ol>
                <li>
                  <strong>Bottom-up path copying:</strong> Updating <code>D2</code> writes <code>D2′</code> to a fresh
                  location (<code>LBA 900</code>). Because every parent stores the physical address of its children,{' '}
                  <code>L1-Right</code> must be copied to <code>L1-Right′</code>, forcing <code>L2′</code> and{' '}
                  <code>Root′</code> to be allocated as well. Computer scientists call this a{' '}
                  <strong>wandering tree</strong> because the root and branch nodes literally wander to new disk addresses
                  on every commit.
                </li>
                <li>
                  <strong>Pointer sharing across unchanged branches:</strong> Look at the green dashed arrow from{' '}
                  <code>L2′</code> to <code>L1-Left</code>: the entire untouched left half of the filesystem (<code>D0</code>,{' '}
                  <code>D1</code>, and billions of other files) is referenced by its old pointer without copying a byte.
                </li>
                <li>
                  <strong>Why unbatched CoW hurts:</strong> Look at the red box on the right—if you commit on every single
                  random 4 KiB write, you scatter blocks across free space and pay <code>h</code> ancestor rewrites per
                  leaf! Next, we calculate how batching solves both problems at once.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'cow-math-batching',
          title: 'Worked Math: Amortizing CoW Path-Copying via Transaction Groups (TXGs)',
          subtitle: 'Hand-worked batching math showing how TXGs trade a few seconds of RAM buffering for atomic crash recovery and sequential slab writes.',
          tag: 'Cost Model & Math',
          fragments: 2,
          takeaway:
            'Batching thousands of dirty leaves into one Transaction Group amortizes O(h) root-path rewrites below 1–2% overhead and converts scattered random updates into sequential slab writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Amortized Metadata Write Amplification in CoW Trees"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Unbatched CoW write amplification (worst case, k = 1)',
                    tex: 'WA_{\\text{unbatched}} = 1 + h = 1 + \\lceil \\log_F(N_{\\text{blocks}}) \\rceil',
                    note: 'Variables: h = tree height, F = pointers per indirect block, N_blocks = data blocks in file/pool. Modifying 1 leaf in a height-4 tree writes 1 leaf + 3 indirects + 1 root = 5 blocks (5× total writes).',
                  },
                  {
                    label: '2. Batched TXG sharing upper interior nodes across k dirty leaves',
                    tex: 'B_{\\text{total}}(k) \\le k + \\min(k, F^{h-1}) + \\dots + \\min(k, F) + 1',
                    note: 'When k dirty leaves in the same TXG share L1, L2, and Root ancestors, each touched interior block is copied ONCE per epoch—not once per leaf!',
                  },
                  {
                    label: '3. Amortized blocks written per leaf as batch size k grows',
                    tex: '\\lim_{k \\to \\text{TXG\\_batch}} \\frac{B_{\\text{total}}(k)}{k} \\approx 1 + \\frac{1}{F} < 1.02',
                    note: 'With fanout F = 128 pointers per 16 KiB indirect block, batching 5 seconds of writes drives CoW tree-bubbling overhead below ~1–2% while streaming leaves sequentially.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">
                    Hand-Worked TXG Calculation: 1 TiB Pool (F = 128 pointers/indirect, Tree Height h = 4)
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Commit Batch (k leaves)</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Leaves Written</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Ancestors Copied (L1 + L2 + L3 + Root)</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Total Blocks / Leaf</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Disk I/O Pattern</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>Unbatched (k = 1)</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">1</td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">1 + 1 + 1 + 1 = 4</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--danger)' }} className="mono">5.00× (400% meta)</td>
                        <td style={{ padding: '0.4rem 0.5rem' }}>5 scattered writes per update</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>Small TXG (k = 128)</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">128</td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">~16 L1 + 2 L2 + 1 L3 + 1 Root = 20</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--warn)' }} className="mono">1.16× (16% meta)</td>
                        <td style={{ padding: '0.4rem 0.5rem' }}>Coalesced extent allocation</td>
                      </tr>
                      <tr style={{ background: 'var(--ok-soft)' }}>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--ok)' }}><strong>5s TXG (k = 4,096)</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">4,096</td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">~32 L1 + 4 L2 + 1 L3 + 1 Root = 38</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--ok)' }} className="mono">1.009× (&lt;1% meta!)</td>
                        <td style={{ padding: '0.4rem 0.5rem' }}>One sequential slab stream + 1 root flip</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    The Fundamental CoW Trade-Off &amp; Bridge to OpenZFS
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    TXG batching turns random application overwrites into <strong>one sequential disk sweep every ~5 seconds</strong>,
                    achieving atomic crash recovery with under 1% tree-bubbling overhead. The remaining questions are:
                    <em> (1) how do we verify every block against silent corruption, (2) how do we handle synchronous{' '}
                    <code>fsync()</code> calls that cannot wait 5 seconds, and (3) how do we avoid blocking writers while a
                    TXG is flushing?</em> OpenZFS answers all three in Section 7.1.2.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Let’s verify the hand-worked numbers in the table step by step:
              </p>
              <ol>
                <li>
                  Suppose a dataset holds 1 TiB of 128 KiB records (<code>8,388,608</code> blocks) and each 16 KiB
                  indirect block stores <code>16,384 / 128 = 128</code> block pointers (fanout <code>F = 128</code>).
                  Since <code>128³ = 2,097,152</code> and <code>128⁴ = 268,435,456</code>, the tree height is{' '}
                  <code>h = 4</code>.
                </li>
                <li>
                  <strong>If you commit on every single write (<code>k = 1</code>):</strong> You write 1 leaf plus 4
                  ancestor nodes (<code>5.00×</code> total write amplification).
                </li>
                <li>
                  <strong>If you accumulate writes in RAM for 5 seconds (<code>zfs_txg_timeout = 5s</code>)</strong>{' '}
                  until <code>k = 4,096</code> dirty leaves accumulate (say, across 32 active file regions), those 4,096
                  leaves share the same ~32 <code>L1</code> indirect blocks, ~4 <code>L2</code> blocks, 1 <code>L3</code>{' '}
                  block, and 1 <code>Root</code>—just <code>38</code> metadata writes total, or{' '}
                  <code>4,134 / 4,096 = 1.009×</code>! Even better, the allocator places all 4,096 new blocks together
                  in one contiguous free slab, turning random writes into sequential platter/SSD bandwidth.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-cow-shadow-paging',
          title: 'Retrieval Check: CoW Shadow Paging & TXG Batching',
          subtitle: 'Verify why CoW avoids 2x data-journal writes and how TXGs prevent wandering-tree overhead from dominating.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer proposes switching a write-heavy OLTP filesystem from ext4 (data=ordered) to a Copy-on-Write filesystem, but worries that CoW's wandering-tree path copying will multiply disk writes by 5x on every 4 KiB write() syscall."
              prompt="How does a TXG-based CoW filesystem prevent 5x path-copying write amplification while guaranteeing crash atomicity?"
              options={[
                {
                  id: 'a',
                  label: 'It overwrites indirect pointer blocks in place while only Copy-on-Writing leaf data blocks.',
                  detail: 'Mutates L1/L2 pointers directly on disk to skip root bubbling',
                },
                {
                  id: 'b',
                  label: 'It buffers dirty writes in RAM and commits them together in batched Transaction Groups (TXGs), sharing rewritten ancestor nodes across thousands of leaves before one atomic Uberblock flip.',
                  detail: 'Amortizes O(h) ancestor rewrites to <1–2% and writes dirty slabs sequentially',
                },
                {
                  id: 'c',
                  label: 'It writes every payload twice into a circular data=journal ring buffer before copying to the tree.',
                  detail: 'Uses double-write WAL for all bulk user payloads',
                },
                {
                  id: 'd',
                  label: 'It disables crash atomicity until the user manually runs fsck after reboot.',
                  detail: 'Relies on offline fsck traversal to rebuild indirect pointers',
                },
              ]}
              correctId="b"
              explanation="In-place indirect updates (A) would break CoW crash atomicity, and double-writing payloads (C) is what ext4 data=journal pays. CoW batches thousands of dirty leaves into a single Transaction Group (TXG) in RAM so shared L1/L2/Root ancestors are rewritten only once per epoch, then commits atomically with a single Uberblock flip (no fsck needed)."
            />
          ),
          notes: (
            <p>
              With the core CoW + TXG cost model locked in, move to <strong>Section 7.1.2</strong> to inspect the exact
              128-byte OpenZFS pointer struct (<code>blkptr_t</code>), the 128-slot <code>Uberblock</code> ring, the
              3-phase TXG pipeline, and how <code>ARC</code>, <code>ZIL/SLOG</code>, <code>L2ARC</code>, and{' '}
              <code>Special Vdevs</code> handle caching and synchronous <code>fsync()</code> latency.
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
        'Dissect the 128-byte blkptr_t Merkle pointer, DVA physical addressing, Fletcher4 vs BLAKE3 checksums, 128-slot uberblock ring, 3-phase TXG pipeline, ARC MRU/MFU ghost lists, and how ZIL/SLOG, L2ARC, and special vdevs accelerate sync writes and metadata.',
      prerequisites: ['Section 7.1.1 (CoW Shadow Paging)'],
      terms: [
        'blkptr_t',
        'DVA',
        'uberblock',
        'TXG',
        'Merkle tree',
        'fletcher4',
        'BLAKE3',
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
          subtitle: 'Every pointer in ZFS encodes a DVA physical address, birth TXG, compression metadata, and 256-bit child checksum.',
          tag: 'On-Disk Format',
          fragments: 2,
          takeaway:
            'Because OpenZFS stores the 256-bit checksum (fletcher4 or BLAKE3) of every child block inside its parent blkptr_t, the entire pool forms a self-healing Merkle tree rooted at the Uberblock.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ZfsMerkleTreeSvg />
              <Fragment index={1}>
                <BitField
                  title="OpenZFS On-Disk blkptr_t (128 Bytes = 1,024 Bits)"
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
                      description: 'DVA (Data Virtual Address) #0: 32-bit vdev (virtual device) ID + 63-bit 512B-sector offset + allocation size (asize).',
                      hardwareEffect: 'Points directly to physical blocks on a vdev without an external block-mapping table.',
                    },
                    {
                      id: 'dva12',
                      bits: '128..383',
                      name: 'DVA[1..2]',
                      value: 'ditto copies',
                      widthWeight: 2,
                      tone: 'teal',
                      description: 'Up to 3 independent physical DVAs across distinct disks/regions for critical metadata (ditto blocks).',
                      hardwareEffect: 'MOS metadata defaults to copies=3; dataset metadata defaults to copies=2.',
                    },
                    {
                      id: 'prop',
                      bits: '384..511',
                      name: 'Flags/Sizes',
                      value: 'lsize/psize/comp',
                      widthWeight: 2,
                      tone: 'purple',
                      description: 'Logical size (lsize), physical compressed size (psize), compression (lz4/zstd), and checksum algorithm ID.',
                      hardwareEffect: 'Enables variable-size CoW blocks (512B..16MiB) without fixed cluster waste.',
                    },
                    {
                      id: 'birth',
                      bits: '512..767',
                      name: 'birth_txg & fill',
                      value: 'txg=42',
                      widthWeight: 2,
                      tone: 'warn',
                      description: 'Birth TXG (Transaction Group when block was allocated) + fill count (non-zero blocks in subtree).',
                      hardwareEffect: 'Powers O(changed blocks) incremental zfs send by skipping subtrees with birth_txg <= snap_txg!',
                    },
                    {
                      id: 'csum',
                      bits: '768..1023',
                      name: 'blk_cksum[4]',
                      value: '256-bit hash',
                      widthWeight: 3,
                      tone: 'ok',
                      description: '256-bit checksum (fletcher4, SHA-256, SHA-512/256, or BLAKE3) of the CHILD block’s physical compressed bytes.',
                      hardwareEffect: 'On read, ZFS hashes child bytes and compares against parent blk_cksum; mismatch triggers mirror/RAID-Z heal.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">On-Canvas Glossary: Merkle Tree, DVA, fletcher4 &amp; BLAKE3</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <div style={{ minWidth: 0 }}>
                      <strong>Merkle tree &amp; blkptr_t:</strong> A hash tree rooted at the 1 KiB <strong>Uberblock</strong>{' '}
                      superblock. Every parent stores a 128-byte <code>blkptr_t</code> containing the child’s{' '}
                      <strong>DVA</strong> (Data Virtual Address: vdev + offset) and expected 256-bit checksum.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>fletcher4 vs. BLAKE3:</strong> <code>fletcher4</code> is ZFS’s ultra-fast default 256-bit
                      non-cryptographic checksum (10+ GB/s/core for bit-rot protection). <code>BLAKE3</code> is a
                      SIMD-accelerated 256-bit <em>cryptographic</em> hash required for deduplication or untrusted collision resistance.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the Merkle tree diagram from top to bottom, then inspect each <code>blkptr_t</code> segment:
              </p>
              <ol>
                <li>
                  <strong>Top (<code>Uberblock Ring</code>):</strong> Holds <code>ub_txg=42</code>, a self-checksum, and{' '}
                  <code>ub_rootbp</code>—the <code>blkptr_t</code> pointing to the pool’s root{' '}
                  <strong>MOS (Meta Object Set)</strong>.
                </li>
                <li>
                  <strong>Middle (<code>MOS</code> &amp; <code>Indirect L1-Left / L1-Right</code>):</strong> Every arrow
                  in the tree is a 128-byte <code>blkptr_t</code>. Click the segments in the bit-field diagram: bits{' '}
                  <code>0..383</code> hold up to three <strong>DVAs (Data Virtual Addresses)</strong>; bits{' '}
                  <code>512..767</code> record <code>birth_txg</code>; and bits <code>768..1023</code> hold the 256-bit
                  checksum of the <em>child</em> block.
                </li>
                <li>
                  <strong>Why the checksum lives in the parent, not the child:</strong> If a failing disk controller drops
                  a write (<em>phantom write</em>) or writes to the wrong sector (<em>misdirected write</em>), a checksum
                  stored <em>inside</em> the data block would still match the stale old payload! Storing the checksum in
                  the <em>parent</em> <code>blkptr_t</code> catches phantom writes, misdirected writes, and silent bit-rot,
                  automatically healing from a mirror or RAID-Z parity stripe.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'zfs-txg-and-uberblock',
          title: 'Uberblock Ring & 3-Phase TXG Pipeline',
          subtitle: 'How OpenZFS accepts concurrent writes while flushing the prior TXG epoch cleanly to disk.',
          tag: 'State Machine',
          takeaway:
            'OpenZFS overlaps up to three Transaction Groups in flight (OPEN, QUIESCING, SYNCING) and commits atomically by writing the highest-txg checksummed slot in a 128-slot Uberblock ring.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                <strong>Pipeline Key:</strong> <strong>TXG</strong> = Transaction Group (batched commit epoch) ·{' '}
                <strong>ARC</strong> = Adaptive Replacement Cache (RAM) · <strong>DMU</strong> = Data Management Unit (object/transaction layer) ·{' '}
                <strong>SPA</strong> = Storage Pool Allocator (metaslab &amp; vdev I/O layer) · <strong>MOS</strong> = Meta Object Set ·{' '}
                <strong>Uberblock</strong> = 1 KiB pool root descriptor in a 128-slot ring.
              </div>
              <StateTrace
                title="OpenZFS Transaction Group (TXG) Lifecycle & Uberblock Selection"
                columns={['Pipeline Stage / Field', 'State / Value', 'Effect on Pool']}
                steps={[
                  {
                    label: 'TXG 42 OPEN',
                    status: 'normal',
                    summary: 'Incoming VFS write(2) syscalls dirty buffers in ARC tagged with txg=42 while TXG 41 flushes in the background.',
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
                    summary: '5s timer (zfs_txg_timeout) or dirty threshold hits; TXG 43 immediately becomes OPEN while TXG 42 drains active DMU transactions (dmu_tx).',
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
                    summary: 'SPA allocates free metaslab extents, compresses/checksums dirty blocks, writes leaf → indirect → MOS CoW tree, and issues disk cache flush.',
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
                    summary: 'If power drops during SYNCING, UB[42] is unwritten or fails its embedded SHA-256 checksum; zpool import picks highest valid UB[41].',
                    state: {
                      'tx_open_txg': 're-initialized on mount',
                      'tx_quiescing_txg': 'none',
                      'tx_syncing_txg': 'abandoned shadow blocks',
                      'Active Uberblock': 'slot 41 (100% consistent)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all 5 states in the trace above to see how OpenZFS never stalls normal buffered writes while
                committing:
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (<code>OPEN → QUIESCING</code>):</strong> Writers enter <code>TXG 42</code> until the
                  5-second timer or dirty-byte limit trips. At that instant, <code>TXG 43</code> immediately opens so new{' '}
                  <code>write(2)</code> calls never block while <code>TXG 42</code> finishes draining in-flight DMU
                  transactions (<code>dmu_tx</code>).
                </li>
                <li>
                  <strong>Steps 3–4 (<code>SYNCING → Uberblock Commit</code>):</strong> The Storage Pool Allocator (SPA)
                  allocates contiguous free slabs, computes <code>fletcher4</code>/<code>BLAKE3</code> checksums, writes
                  the shadow tree, flushes disk caches, and finally writes slot <code>42 % 128</code> of the 128-slot{' '}
                  <strong>Uberblock ring</strong> (each 1 KiB slot starts with magic <code>0x00bab10c</code>—pronounced
                  &ldquo;oo-ba-block&rdquo;). Rotating across 128 slots prevents tearing the previous valid uberblock on
                  power failure.
                </li>
                <li>
                  <strong>Step 5 (<code>Crash Before UB[42]</code>):</strong> During <code>zpool import</code>, OpenZFS
                  scans all 128 slots, checks each embedded trailing SHA-256 checksum, and mounts the highest valid{' '}
                  <code>ub_txg</code>—automatically abandoning uncommitted shadow blocks with zero <code>fsck</code>.
                </li>
              </ol>
              <Callout kind="production" title="Hidden Latency Cliff: zfs_dirty_data_max">
                Writers only stall if slow disks fall behind and <code>TXG 43</code> hits <code>zfs_dirty_data_max</code>{' '}
                (default 10% of RAM, capped at 4 GiB), triggering <code>zfs_delay_min_dirty_percent</code> pacing so
                the host throttles gracefully instead of exhausting kernel memory.
              </Callout>
            </>
          ),
        },
        {
          id: 'zfs-arc-zil-slog-l2arc',
          title: 'ARC, ZIL/SLOG, L2ARC & Special Allocation Vdevs',
          subtitle: 'Why ZFS runs its own Adaptive Replacement Cache and how ZIL/SLOG, L2ARC, and special vdevs solve sync writes and metadata IOPS.',
          tag: 'Cache & Tiering',
          fragments: 2,
          takeaway:
            'ARC balances recency (T1) and frequency (T2) via ghost lists; ZIL+SLOG accelerates fsync() without fracturing TXGs; L2ARC extends read caching onto NVMe; special vdevs pin metadata onto mirrored NVMe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      ARC (RAM) &amp; L2ARC (NVMe Read Cache)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>ARC (Adaptive Replacement Cache):</strong> Replaces the Linux page cache using four lists:{' '}
                        <code>T1</code> (<strong>MRU</strong>, seen once recently), <code>T2</code> (<strong>MFU</strong>,
                        frequent multi-hit), plus metadata-only <em>ghost</em> eviction lists <code>B1</code> and{' '}
                        <code>B2</code>.
                      </li>
                      <li>
                        <strong>Scan-resistant self-tuning:</strong> A linear backup hitting <code>B1</code> grows target{' '}
                        <code>p</code> (favoring <code>T1</code>); repeated DB index hits in <code>B2</code> shrink{' '}
                        <code>p</code> (shielding <code>T2</code> hot working set!).
                      </li>
                      <li>
                        <strong>L2ARC (Level-2 ARC):</strong> Optional NVMe read cache fed asynchronously from ARC
                        evictions in a ring buffer (low flash wear). Losing L2ARC loses zero data, though each L2ARC
                        entry consumes ~70–100 bytes of DRAM header in ARC.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      ZIL + SLOG (Sync) &amp; Special Vdev (Metadata)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>ZIL (ZFS Intent Log):</strong> Every dataset has a ZIL. On synchronous{' '}
                        <code>fsync()</code> / <code>O_SYNC</code> writes, ZFS logs only the sync delta to ZIL and
                        returns immediately—never waiting for a full 5s TXG commit. ZIL is normally <em>write-only</em>{' '}
                        (replayed solely after a crash).
                      </li>
                      <li>
                        <strong>SLOG (Separate Intent Log):</strong> A dedicated mirrored <strong>PLP</strong>{' '}
                        (Power-Loss Protection) NVMe vdev holding ZIL records—isolating low-latency <code>fsync()</code>{' '}
                        from bulk HDD TXG streams!
                      </li>
                      <li>
                        <strong>Special Vdev (Special Allocation Class):</strong> Mirrored NVMe vdev permanently storing all
                        pool metadata, dnodes, and optional <code>special_small_blocks</code>. Unlike L2ARC or SLOG,
                        losing a <code>special</code> vdev destroys the entire pool!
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
                    title: 'ashift=12 & Mirrored Critical Vdevs',
                    lines: [2, 3, 4, 5],
                    tag: 'Pool Layout',
                    explanation:
                      'ashift=12 enforces 2¹² = 4 KiB minimum sector alignment. Both log (SLOG) and special vdevs (virtual devices) are mirrored: losing SLOG risks only uncommitted sync writes on crash, whereas losing a non-redundant special vdev loses the whole pool!',
                  },
                  {
                    title: 'special_small_blocks & recordsize',
                    lines: [8],
                    tag: 'Dataset Policy',
                    explanation:
                      'Setting special_small_blocks=32K keeps large 128K sequential chunks on cheap HDD RAID-Z2 while pinning B-tree metadata and small files onto low-latency NVMe.',
                  },
                  {
                    title: 'ARC & Per-Vdev Latency Telemetry',
                    lines: [11, 12],
                    tag: 'Observability',
                    explanation:
                      'arc_summary reports T1/T2 demand vs. prefetch hit ratios; zpool iostat -v -l exposes disk_wait vs. syncq_wait queues per vdev.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the three distinct I/O paths through OpenZFS so you never confuse <strong>ARC</strong>,{' '}
                <strong>L2ARC</strong>, <strong>ZIL/SLOG</strong>, and <strong>Special Vdev</strong>:
              </p>
              <ol>
                <li>
                  <strong>Read path:</strong> <code>ARC (RAM: T1/T2)</code> → if miss, <code>L2ARC (NVMe read cache)</code>{' '}
                  → if miss, <code>Special Vdev</code> (metadata) or main data vdevs.
                </li>
                <li>
                  <strong>Asynchronous write path:</strong> App writes go into <code>ARC</code> dirty buffers and return
                  immediately; every ~5s the TXG flushes them sequentially to main data vdevs (and metadata to{' '}
                  <code>Special Vdev</code> if configured).
                </li>
                <li>
                  <strong>Synchronous <code>fsync()</code> path:</strong> App writes go into <code>ARC</code> <em>and</em>{' '}
                  are written synchronously to the <code>ZIL</code> (on <code>SLOG</code> if attached) with a flush barrier
                  before <code>fsync()</code> returns. Seconds later, the normal TXG commits those same dirty blocks
                  into the main pool and frees the ZIL records!
                </li>
              </ol>
              <Callout kind="pitfall" title="Never Buy Consumer QLC SSDs as an SLOG">
                A SLOG must execute ultra-low-latency <code>SYNCHRONIZE_CACHE</code> / FUA flushes with high{' '}
                <strong>DWPD</strong> (Drive Writes Per Day) endurance. Consumer SSDs lacking <strong>PLP</strong>{' '}
                (Power-Loss Protection capacitors) either ignore flush barriers (silent data loss!) or stall 10–50 ms per
                flush—making the pool slower than having no SLOG at all.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-openzfs-arc-zil-merkle',
          title: 'Retrieval Check: ZIL/SLOG Crash Recovery & Special Vdev Durability',
          subtitle: 'Trace what survives a power outage when uncommitted TXG data sits in RAM alongside fsynced SLOG records.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="During a sudden power outage, an OpenZFS pool had an uncommitted TXG 105 sitting in ARC RAM, while PostgreSQL had already received fsync() OK for two WAL writes recorded on a mirrored PLP NVMe SLOG."
              prompt="What happens on the next boot when zpool import mounts the pool?"
              options={[
                {
                  id: 'a',
                  label: 'The pool mounts TXG 104 and silently drops the two fsynced writes.',
                  detail: 'Only committed Uberblock TXGs can survive reboot',
                },
                {
                  id: 'b',
                  label: 'fsck.zfs scans every block in the pool for hours before mounting.',
                  detail: 'Rebuilds metadata pointers across the pool',
                },
                {
                  id: 'c',
                  label: 'ZFS mounts the last valid Uberblock (TXG 104), abandons uncommitted TXG 105 shadow blocks, and replays ZIL records from the SLOG to commit the two fsynced writes.',
                  detail: 'Combines atomic Uberblock mount with instant ZIL delta replay',
                },
                {
                  id: 'd',
                  label: 'The SLOG becomes the permanent home of those two data blocks forever.',
                  detail: 'Pool pointers are rewritten directly to SLOG LBAs',
                },
              ]}
              correctId="c"
              explanation="OpenZFS mounts the highest checksum-valid Uberblock (TXG 104), ignoring incomplete TXG 105 shadow writes without any fsck. Immediately upon mount, it reads the ZIL chain from the SLOG, replays those two fsynced writes into a fresh TXG on the main pool vdevs, and frees the SLOG records."
            />
          ),
          notes: (
            <p>
              Notice the sharp operational contrast between OpenZFS helper devices: losing <strong>L2ARC</strong> loses
              zero committed data (warm cache only), losing <strong>SLOG</strong> risks only un-TXG’d sync writes if a
              crash happens simultaneously, whereas losing a non-redundant <strong>Special Vdev</strong> destroys pool
              metadata and takes down the entire pool.
            </p>
          ),
        },
      ],
    },
  ],
};
