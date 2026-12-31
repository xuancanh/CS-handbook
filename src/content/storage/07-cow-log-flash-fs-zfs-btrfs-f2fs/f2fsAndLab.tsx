import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';
import { CowZfsF2fsLab } from './labs/CowZfsF2fsLab';

function F2fsNatAndSixLogsSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="F2FS architecture showing Node Address Table stopping the wandering tree problem and 6 active temperature-separated log segments mapped to SSD erase blocks"
    >
      {/* Left: Wandering Tree Fix */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        1. F2FS NAT Stops the LFS Wandering Tree
      </text>

      <rect x="28" y="45" width="142" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="99" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">
        Inode (nid=100)
      </text>
      <text x="99" y="78" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        child_nid = 205 (FIXED!)
      </text>

      <line x1="170" y1="67" x2="218" y2="67" stroke="var(--purple)" strokeWidth="1.6" />

      <rect x="220" y="45" width="164" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="302" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        NAT (Node Address Table)
      </text>
      <text x="302" y="78" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        NAT[205] → LBA 8840 (new!)
      </text>

      <line x1="302" y1="89" x2="302" y2="112" stroke="var(--ok)" strokeWidth="1.6" />

      <rect x="28" y="114" width="356" height="88" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="206" y="133" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Why Pure CoW Fails on Random Flash Metadata Updates
      </text>
      <text x="206" y="151" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Classic LFS: updating 4 KiB leaf rewrites dnode → indirect → inode → imap (4× writes)
      </text>
      <text x="206" y="167" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • F2FS: parent stores logical Node ID (NID), NOT physical LBA!
      </text>
      <text x="206" y="184" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--ok)">
        • Only direct node moves; NAT[205] updates at checkpoint → 1 node write!
      </text>

      {/* Right: 6-log separation */}
      <rect x="418" y="10" width="390" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.6" />
      <text x="613" y="31" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        2. 6-Log Hot/Warm/Cold Alignment to 2 MiB Segments
      </text>

      {[
        { y: 44, label: 'HOT_DATA', desc: 'Dir entries, small <4K, WAL', tone: 'warn' },
        { y: 71, label: 'WARM_DATA', desc: 'General user file writes', tone: 'accent' },
        { y: 98, label: 'COLD_DATA', desc: 'GC-migrated, multimedia, Zstd', tone: 'teal' },
        { y: 125, label: 'HOT_NODE', desc: 'Direct nodes of small/dir', tone: 'purple' },
        { y: 152, label: 'WARM_NODE', desc: 'Normal direct node blocks', tone: 'accent' },
        { y: 179, label: 'COLD_NODE', desc: 'Indirect & cold file nodes', tone: 'ok' },
      ].map((row) => (
        <g key={row.label}>
          <rect x="434" y={row.y} width="108" height="22" rx="4" fill={`var(--${row.tone}-soft)`} stroke={`var(--${row.tone})`} />
          <text x="488" y={row.y + 14} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${row.tone})`}>
            {row.label}
          </text>
          <rect x="550" y={row.y} width="242" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="560" y={row.y + 14} fontSize="7.6" fill="var(--text-secondary)">
            {row.desc} → 2 MiB Seg
          </text>
        </g>
      ))}
    </svg>
  );
}

export const f2fsAndLabTopic: Topic = {
  id: 'f2fs-flash-friendly-and-lab',
  number: '7.3',
  title: 'Log-Structured Flash Filesystems (F2FS) & Interactive CoW/Flash Lab',
  summary:
    'Solve the classic LFS wandering-tree problem with F2FS Node Address Tables (NAT), trace 6-log hot/warm/cold temperature separation aligned to SSD erase zones, understand roll-forward fsync() and SSR fallback, and run the interactive OpenZFS + F2FS lab.',
  status: 'ready',
  sections: [
    {
      id: 'f2fs-architecture-and-gc',
      number: '7.3.1',
      title: 'F2FS Internals: NAT, 6-Log Temperature Separation & Dual GC/SSR',
      depth: 'internals',
      summary:
        'Why F2FS outperforms ext4 and pure CoW on mobile UFS, consumer NVMe, and ZNS SSDs by aligning sequential 2 MiB segments with flash erase blocks and separating data lifetimes.',
      prerequisites: ['Topic 7.1 (CoW)', 'Chapter 3 (NAND Flash & FTL GC)'],
      terms: [
        'F2FS',
        'wandering tree',
        'NAT',
        'SIT',
        'SSA',
        '6-log separation',
        'SSR',
        'roll-forward recovery',
      ],
      slides: [
        {
          id: 'f2fs-nat-and-6-logs',
          title: 'F2FS Architecture: NAT Indirection & 6-Log Erase-Block Separation',
          subtitle: 'Combining log-structured sequential flash friendliness with bounded metadata write amplification.',
          tag: 'Flash Internals',
          fragments: 1,
          takeaway:
            'F2FS avoids the LFS wandering-tree cascade via the Node Address Table (NAT) and routes writes into 6 active 2 MiB logs separated by hot/warm/cold update frequency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <F2fsNatAndSixLogsSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      NAT, SIT &amp; SSA Metadata Structures
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>NAT (Node Address Table):</strong> Fixed-area table mapping 32-bit <code>nid</code> → physical block address. Updates are batched in NAT journal entries inside checkpoints, stopping CoW from bubbling past direct nodes!
                      </li>
                      <li>
                        <strong>SIT (Segment Information Table):</strong> Tracks a 64-byte valid-block bitmap and age (<code>mtime</code>) per 2 MiB segment for fast victim selection during GC.
                      </li>
                      <li>
                        <strong>SSA (Segment Summary Area):</strong> Stores reverse-mapping <code>(nid, offset_in_node)</code> per block so GC can relocate live blocks without scanning the whole tree!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      LFS vs. SSR Mode &amp; Roll-Forward fsync()
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Normal LFS (Append-Only):</strong> Opens 6 concurrent 2 MiB segments aligned to SSD FTL erase units — eliminating internal FTL fragmentation.
                      </li>
                      <li>
                        <strong>SSR (Slack Space Recycling):</strong> When free space drops below threshold (avoiding full-disk GC thrash), F2FS switches selectively to writing into <em>invalidated holes</em> inside dirty segments!
                      </li>
                      <li>
                        <strong>Fast <code>fsync()</code> Roll-Forward:</strong> Instead of flushing a heavy full checkpoint on every SQLite <code>fsync()</code>, F2FS writes data + direct node tagged with <code>fsync_mark</code> in a chain and replays the chain on mount!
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
                Why did Google switch Android Pixel devices from <code>ext4</code> to <strong>F2FS</strong> (Flash-Friendly
                File System), and why is F2FS a top performer on ZNS SSDs? Consider what happens when SQLite issues thousands
                of tiny 4 KiB <code>fsync()</code> random writes:
              </p>
              <ul>
                <li>
                  <strong>On <code>ext4</code>:</strong> Random 4 KiB overwrites go to random LBAs, forcing the SSD’s internal
                  FTL to mix short-lived WAL blocks with long-lived cold app binaries in the same NAND erase block (high FTL
                  GC write amplification!).
                </li>
                <li>
                  <strong>On <code>F2FS</code>:</strong> Every write is converted into sequential appends to one of 6 active
                  2 MiB segments. Short-lived <code>HOT_DATA</code> (directories, WAL files) die together in the same segment
                  so cleaning reclaims 95%+ empty segments with near-zero valid-block copying!
                </li>
              </ul>
              <Callout kind="pitfall" title="95% Full Disk Cliff: SSR Fragmentation">
                When an F2FS volume stays above ~85–90% utilization, Slack Space Recycling (SSR) keeps random holes filled
                without expensive foreground GC, preserving throughput — at the cost of turning future sequential reads into
                fragmented random reads until background <code>atgc</code> (Age-Threshold GC) consolidates cold segments.
              </Callout>
            </>
          ),
        },
        {
          id: 'cow-flash-production-matrix',
          title: 'Staff-Level Production Selection & Tuning Matrix',
          subtitle: 'Choosing between OpenZFS, Btrfs, bcachefs, and F2FS across NVMe flash, ZNS, HDD arrays, and database tiers.',
          tag: 'Production Guide',
          takeaway:
            'Match filesystem guarantees to failure domains: OpenZFS for checksummed multi-disk storage/RAIDZ, Btrfs RAID1/10 for container subvolumes, F2FS for raw flash/ZNS latency, and verify WAF/latency under load.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Typical SQLite Random 4 KiB fsync() Throughput & Flash WAF (Relative Index)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'F2FS (roll-forward fsync)',
                    sublabel: 'Sequential direct-node chain + NAT',
                    value: 92,
                    displayValue: '1.15× WAF · Fast',
                    tone: 'ok',
                  },
                  {
                    label: 'OpenZFS + PLP NVMe SLOG',
                    sublabel: 'Isolated ZIL sync log + TXG batch',
                    value: 84,
                    displayValue: '1.25× WAF · Safe',
                    tone: 'accent',
                  },
                  {
                    label: 'ext4 (data=ordered)',
                    sublabel: 'Random LBA overwrite + journal flush',
                    value: 48,
                    displayValue: '2.4× FTL WAF',
                    tone: 'warn',
                  },
                  {
                    label: 'Pure CoW (unbatched/Btrfs small sync)',
                    sublabel: 'Wandering-tree B-tree path copy',
                    value: 31,
                    displayValue: '3.8× WAF · Slow',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative relative benchmark behavior showing why NAT (F2FS) and ZIL/SLOG (ZFS) decouple small fsync() durability from full tree commits."
              />
              <CodeWalkthrough
                title="Production F2FS & ZFS Commissioning Checklist"
                filename="storage-fs-tune.sh"
                language="bash"
                code={`# F2FS on NVMe / ZNS: enable compression, age-threshold GC, and discard
mkfs.f2fs -f -O extra_attr,inode_checksum,sb_checksum,compression /dev/nvme0n1
mount -o compress_algorithm=zstd:3,atgc,gc_merge,lazytime /dev/nvme0n1 /data

# OpenZFS for PostgreSQL (match 8K PG page or 16K recordsize; disable atime)
zfs create -o recordsize=16K -o compression=lz4 -o atime=off \\
  -o logbias=latency -o primarycache=metadata tank/postgres`}
                steps={[
                  {
                    title: 'F2FS Metadata Checksums & ATGC',
                    lines: [2, 3],
                    tag: 'Flash Tuning',
                    explanation:
                      'inode_checksum and sb_checksum protect metadata against bit-rot; atgc (Age-Threshold GC) + gc_merge prevent cold static data from thrashing during background cleaning.',
                  },
                  {
                    title: 'OpenZFS PostgreSQL Dataset Alignment',
                    lines: [6, 7],
                    tag: 'Database Tuning',
                    explanation:
                      'Matching recordsize=16K (or 8K) avoids partial-record read-modify-write amplification; primarycache=metadata lets PostgreSQL shared_buffers own data caching instead of double-caching in ARC.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <CheckQuestion
              prompt="You are running PostgreSQL with 8 KiB pages on OpenZFS with default recordsize=128K. What happens on every random 8 KiB update inside a 100 GiB table?"
              options={[
                { id: 'a', label: 'ZFS updates only the 8 KiB inside the 128 KiB block in place.' },
                { id: 'b', label: 'ZFS must read the entire 128 KiB record, decompress it, patch 8 KiB, recompress, checksum, and CoW-write a new 128 KiB block (16× write amplification!).' },
                { id: 'c', label: 'ZFS automatically splits the file into 8 KiB blocks without user configuration.' },
                { id: 'd', label: 'PostgreSQL disables its WAL automatically because ZFS is CoW.' },
              ]}
              correctId="b"
              explanation="recordsize sets the maximum block size for a file. Once a file grows past 128 KiB, every block is 128 KiB; a random 8 KiB update triggers a full 128 KiB read-modify-CoW-write cycle (16× write amplification) unless recordsize is tuned to 8K or 16K!"
            />
          ),
        },
      ],
    },
    {
      id: 'cow-zfs-f2fs-interactive-lab',
      number: '7.3.2',
      title: 'Interactive Lab: OpenZFS Merkle CoW & F2FS Segment Cleaner',
      depth: 'sota',
      summary:
        'Hands-on simulation of OpenZFS shadow-paged TXG commits, zero-copy snapshot block pinning, silent bit-rot self-healing, power-loss crash invariance, and F2FS NAT + 6-log garbage collection.',
      prerequisites: ['Topic 7.1 (OpenZFS)', 'Section 7.3.1 (F2FS)'],
      terms: ['uberblock', 'TXG', 'blkptr_t', 'snapshot', 'NAT', 'WAF'],
      slides: [
        {
          id: 'cow-zfs-f2fs-lab-slide',
          title: 'Interactive Lab: Merkle CoW Commit vs. F2FS Hot/Cold Segment Cleaner',
          subtitle: 'Stage CoW writes, take snapshots, inject silent bit-rot, pull the power plug, and compare F2FS NAT + GC write amplification.',
          tag: 'Interactive Lab',
          takeaway:
            'CoW guarantees atomic recovery via the uberblock pointer without fsck while Merkle checksums heal bit-rot; F2FS isolates hot churn from cold data to keep garbage-collection WAF low.',
          visual: <CowZfsF2fsLab />,
          notes: (
            <>
              <p>Try these guided experiments inside the lab:</p>
              <ol>
                <li>
                  <strong>Crash Atomicity:</strong> Click <em>1. Write D2 (Stage CoW TXG)</em> and notice shadow blocks
                  appear on free slots <code>S6..S8</code> while <code>UB[1]</code> still points to TXG 41. Now click{' '}
                  <em>Simulate Power Loss</em> — zero live data was touched!
                </li>
                <li>
                  <strong>Zero-Copy Snapshot Retention:</strong> Commit TXG 42, click <em>Take @snap (O(1))</em>, then stage
                  and commit TXG 43. Watch the old TXG 42 blocks turn purple (<code>snapshot</code>) instead of freeing.
                </li>
                <li>
                  <strong>Merkle Self-Healing:</strong> Click <em>Inject Bit-Rot on D1</em>, then <em>Read &amp; Scrub D1</em>{' '}
                  to see parent <code>L1-Left</code> detect the checksum mismatch and heal <code>S4</code>.
                </li>
                <li>
                  <strong>F2FS Temperature Isolation:</strong> Switch to <em>F2FS NAT &amp; 6-Log GC</em>, append Cold Data
                  and Hot Data, overwrite Hot blocks repeatedly, then click <em>Run F2FS Segment Cleaner</em> — watch
                  <code>dnode10</code> update <code>NAT[10]</code> without touching the parent inode, and observe Cold
                  segments staying 100% uncopied!
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
