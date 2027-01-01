import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';
import { CowZfsF2fsLab } from './labs/CowZfsF2fsLab';

function F2fsWanderingTreeVsNatSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of classic LFS or CoW wandering-tree metadata cascade versus F2FS Node Address Table NAT stopping propagation at direct nodes"
    >
      <defs>
        <marker id="f2fsRedArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="f2fsPurpArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Classic Wandering Tree */}
      <rect x="12" y="10" width="386" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="205" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        1. Pure CoW / Classic LFS: Wandering-Tree Cascade
      </text>

      <rect x="30" y="45" width="166" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="113" y="64" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        1. Leaf Data′ (4 KiB)
      </text>

      <line x1="196" y1="60" x2="216" y2="60" stroke="var(--danger)" strokeWidth="1.5" markerEnd="url(#f2fsRedArr)" />

      <rect x="218" y="45" width="164" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="300" y="64" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        2. Direct Node′ (4 KiB)
      </text>

      <line x1="300" y1="75" x2="300" y2="92" stroke="var(--danger)" strokeWidth="1.5" markerEnd="url(#f2fsRedArr)" />

      <rect x="218" y="94" width="164" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="300" y="113" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        3. Indirect Node′ (4 KiB)
      </text>

      <line x1="218" y1="109" x2="198" y2="109" stroke="var(--danger)" strokeWidth="1.5" markerEnd="url(#f2fsRedArr)" />

      <rect x="30" y="94" width="166" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="113" y="113" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        4. Inode′ + imap′ (4 KiB)
      </text>

      <rect x="28" y="136" width="354" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="205" y="155" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        Why SSDs Hate Unbounded Wandering Trees
      </text>
      <text x="205" y="172" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • 1 small SQLite fsync() triggers 4–5 metadata block rewrites up the tree
      </text>
      <text x="205" y="188" textAnchor="middle" fontSize="7.7" fill="var(--danger)">
        • Invalidates parent blocks across erase zones → triggers FTL GC storms!
      </text>

      {/* Right: F2FS NAT Indirection */}
      <rect x="422" y="10" width="386" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="615" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        2. F2FS Fix: NAT (Node Address Table) Indirection
      </text>

      <rect x="438" y="45" width="158" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="517" y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        Inode (nid=11) — UNCHANGED
      </text>
      <text x="517" y="78" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        child_nid = 10 (LOGICAL!)
      </text>

      <line x1="596" y1="67" x2="626" y2="67" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#f2fsPurpArr)" />

      <rect x="628" y="45" width="164" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="710" y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        NAT (Fixed Area)
      </text>
      <text x="710" y="78" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        NAT[10] → LBA 8840 (new!)
      </text>

      <rect x="438" y="106" width="354" height="98" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="615" y="125" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        How NAT + SIT + SSA Bound Flash Write Amplification
      </text>
      <text x="615" y="143" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • Parents store stable 32-bit Node IDs (NID), NOT physical disk LBAs
      </text>
      <text x="615" y="159" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • Updating a leaf writes ONLY Data′ + Direct Node′; NAT[10] updates in journal!
      </text>
      <text x="615" y="175" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        • SIT (Segment Info Table) tracks valid-block bitmaps per 2 MiB segment
      </text>
      <text x="615" y="191" textAnchor="middle" fontSize="7.7" fill="var(--ok)">
        • SSA (Segment Summary Area) maps block → owner NID for fast GC!
      </text>
    </svg>
  );
}

function F2fsSixLogsAndSsrSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="F2FS 6-log hot warm cold separation mapped to 2 MiB segments alongside Normal LFS append-only mode versus Slack Space Recycling SSR mode"
    >
      {/* Left: 6-log separation */}
      <rect x="12" y="10" width="390" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.6" />
      <text x="207" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--teal)">
        1. 6-Log Hot / Warm / Cold Erase-Unit Alignment
      </text>

      {[
        { y: 44, label: 'HOT_DATA', desc: 'Dir entries, <4K, SQLite WAL', tone: 'warn' },
        { y: 71, label: 'WARM_DATA', desc: 'General user file writes', tone: 'accent' },
        { y: 98, label: 'COLD_DATA', desc: 'GC-moved, media, Zstd', tone: 'teal' },
        { y: 125, label: 'HOT_NODE', desc: 'Direct nodes of hot/dir', tone: 'purple' },
        { y: 152, label: 'WARM_NODE', desc: 'Normal direct node blocks', tone: 'accent' },
        { y: 179, label: 'COLD_NODE', desc: 'Indirect & cold file nodes', tone: 'ok' },
      ].map((row) => (
        <g key={row.label}>
          <rect x="28" y={row.y} width="104" height="22" rx="4" fill={`var(--${row.tone}-soft)`} stroke={`var(--${row.tone})`} />
          <text x="80" y={row.y + 14} textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${row.tone})`}>
            {row.label}
          </text>
          <rect x="140" y={row.y} width="246" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="150" y={row.y + 14} fontSize="7.5" fill="var(--text-secondary)">
            {row.desc} → 2 MiB Seg
          </text>
        </g>
      ))}

      {/* Right: LFS vs SSR + fsync */}
      <rect x="418" y="10" width="390" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="613" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        2. Normal LFS Append vs. Threaded Logging (SSR)
      </text>

      <rect x="434" y="45" width="358" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="613" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Normal LFS Mode (Clean Free Segments Available)
      </text>
      <text x="613" y="79" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Seg 4: [D1][D2][D3][D4][D5][D6]  ← sequential 2 MiB stream!
      </text>
      <text x="613" y="96" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Matches SSD FTL erase blocks; hot segments die together at 95%+ stale.
      </text>
      <text x="613" y="109" textAnchor="middle" fontSize="7.4" fill="var(--ok)">
        fsync(): appends data + direct node (fsync_mark) — skips full checkpoint!
      </text>

      <rect x="434" y="128" width="358" height="74" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="613" y="146" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--warn)">
        SSR Mode: Slack Space Recycling (Low Free Space &gt;85–90%)
      </text>
      <text x="613" y="162" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Seg 0: [×new][WAL][×new][Cold][×new] ← reuses stale holes!
      </text>
      <text x="613" y="179" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Avoids foreground GC stalls when disk fills—but fragments sequential reads
      </text>
      <text x="613" y="193" textAnchor="middle" fontSize="7.5" fill="var(--warn)">
        until background ATGC (Age-Threshold GC) consolidates cold blocks.
      </text>
    </svg>
  );
}

export const f2fsAndLabTopic: Topic = {
  id: 'f2fs-flash-friendly-and-lab',
  number: '7.3',
  title: 'Log-Structured Flash Filesystems (F2FS) & Interactive CoW/Flash Lab',
  summary:
    'Solve the classic LFS wandering-tree problem with F2FS Node Address Tables (NAT) and Segment Information Tables (SIT), trace 6-log hot/warm/cold separation aligned to SSD erase zones, compare threaded logging (SSR) and roll-forward fsync(), and run the interactive OpenZFS + F2FS lab.',
  status: 'ready',
  sections: [
    {
      id: 'f2fs-architecture-and-gc',
      number: '7.3.1',
      title: 'F2FS Internals: NAT, 6-Log Temperature Separation & Dual GC/SSR',
      depth: 'internals',
      summary:
        'Why F2FS outperforms ext4 and pure CoW on mobile UFS, consumer NVMe, and ZNS SSDs by halting wandering trees with NAT and aligning 6 temperature-separated 2 MiB logs to flash erase units.',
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
          id: 'f2fs-wandering-tree-and-nat',
          title: 'Why Wandering Trees Hurt SSDs—and How F2FS NAT + SIT Solve It',
          subtitle: 'Replacing physical parent-to-child disk pointers with logical Node IDs (NIDs) in a fixed-area Node Address Table.',
          tag: 'Flash Problem & Fix',
          fragments: 2,
          takeaway:
            'Pure CoW wandering trees multiply metadata writes and trigger FTL garbage-collection storms; F2FS halts the cascade at direct nodes via the NAT while SIT and SSA power low-cost segment cleaning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <F2fsWanderingTreeVsNatSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Pure CoW Multiplies SSD Flash Wear
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>4–5× metadata bubble:</strong> Updating 1 leaf forces rewriting direct node, indirect
                        node, inode, and inode map up the tree.
                      </li>
                      <li>
                        <strong>Two stacked garbage collectors:</strong> First the filesystem’s CoW allocator scatters
                        updates; underneath, the SSD’s internal <strong>FTL</strong> (Flash Translation Layer) mixes
                        short-lived metadata with cold files in the same multi-MiB NAND erase block—multiplying GC copies!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      F2FS Core Tables: NAT, SIT &amp; SSA
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>NAT (Node Address Table):</strong> Fixed-location table mapping 32-bit logical{' '}
                        <code>nid</code> → physical block address. Updates batch inside checkpoint NAT journals, stopping
                        CoW from bubbling past direct nodes!
                      </li>
                      <li>
                        <strong>SIT (Segment Information Table):</strong> Stores a 64-byte valid-block bitmap and age (
                        <code>mtime</code>) per 2 MiB segment for instant greedy or cost-benefit GC victim selection.
                      </li>
                      <li>
                        <strong>SSA (Segment Summary Area):</strong> Reverse-maps every block to <code>(nid, offset)</code>{' '}
                        so GC can relocate live blocks without scanning the directory tree.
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
                  <strong>Left (Classic Wandering Tree):</strong> In a pure CoW or classic Log-Structured Filesystem (LFS),
                  every parent block stores the <em>physical LBA</em> of its child. So updating one 4 KiB leaf block forces
                  rewriting 4 levels of ancestors (<code>Leaf′ → Direct′ → Indirect′ → Inode′/imap′</code>). On NAND
                  flash, those rapid metadata updates invalidate blocks scattered inside SSD erase units, forcing the
                  SSD’s internal FTL garbage collector to copy cold data over and over.
                </li>
                <li>
                  <strong>Right (F2FS NAT Indirection):</strong> F2FS inserts a single indirection layer—the{' '}
                  <strong>NAT (Node Address Table)</strong>—located in a small fixed checkpointed area. Because{' '}
                  <code>Inode (nid=11)</code> stores the logical ID <code>child_nid = 10</code> instead of a physical LBA,
                  moving <code>dnode10</code> only updates <code>NAT[10]</code> in memory/checkpoint journal. The parent
                  inode and indirect blocks stay 100% untouched! Meanwhile, <strong>SIT</strong> tells the cleaner which
                  2 MiB segment is cheapest to erase, and <strong>SSA</strong> identifies the exact owner node of any
                  remaining live blocks in that segment.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'f2fs-nat-and-6-logs',
          title: 'F2FS 6-Log Temperature Separation, Threaded Logging (SSR) & Roll-Forward fsync()',
          subtitle: 'Separating hot WAL churn from cold static media across 2 MiB segments—and degrading gracefully when disk free space drops.',
          tag: 'Flash Internals',
          fragments: 2,
          takeaway:
            'F2FS routes writes into 6 concurrent 2 MiB logs by hot/warm/cold lifetime, uses roll-forward fsync() to avoid checkpoint stalls, and switches to Slack Space Recycling (SSR) under high disk fill.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <F2fsSixLogsAndSsrSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Why 6 Concurrent Logs Beat 1 Combined Log
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Aligned to 2 MiB SSD erase zones:</strong> F2FS opens 3 data logs + 3 node logs aligned
                        to typical flash FTL segment/zone sizes (eliminating cross-lifetime mixing inside erase blocks).
                      </li>
                      <li>
                        <strong>Hot blocks die together:</strong> Short-lived <code>HOT_DATA</code> (directories, SQLite
                        WAL, temp files) overwrite quickly in the same segment—leaving 95%+ stale blocks so GC reclaims
                        whole 2 MiB segments with near-zero live-block copying!
                      </li>
                      <li>
                        <strong>Cold data stays untouched:</strong> Large multimedia, models, and Zstd files sit calmly
                        in <code>COLD_DATA</code> segments.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Normal LFS vs. Threaded Logging (SSR) &amp; fsync()
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Normal LFS (Append-Only):</strong> Allocates clean free 2 MiB segments and appends
                        sequentially—ideal for flash endurance and ZNS zones.
                      </li>
                      <li>
                        <strong>SSR (Slack Space Recycling / Threaded Logging):</strong> When free segments drop below
                        threshold (85–90%+ full), F2FS writes selectively into <em>invalidated holes</em> inside dirty
                        segments rather than blocking foreground writes for GC!
                      </li>
                      <li>
                        <strong>Roll-Forward <code>fsync()</code>:</strong> Instead of flushing a heavy full checkpoint on
                        every SQLite <code>fsync()</code>, F2FS appends data + direct node with an <code>fsync_mark</code>{' '}
                        and replays the marked chain on crash recovery.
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
                Walk through the two panels of the diagram:
              </p>
              <ol>
                <li>
                  <strong>Left (6-Log Erase-Unit Alignment):</strong> Why did Google switch Android Pixel devices from{' '}
                  <code>ext4</code> to F2FS, and why is F2FS a top choice on ZNS SSDs? Under <code>ext4</code>, random
                  4 KiB SQLite WAL writes land next to cold OS binaries inside the same NAND erase block. With F2FS’s
                  6-log separation, <code>HOT_DATA</code> and <code>HOT_NODE</code> rotate rapidly in their own 2 MiB
                  segments while <code>COLD_DATA</code> never gets dragged into garbage collection.
                </li>
                <li>
                  <strong>Right (Normal LFS vs. Threaded Logging / SSR):</strong> Look at the bottom orange box: in
                  pure LFS, running out of completely clean segments forces expensive synchronous foreground GC before any
                  new write can proceed. F2FS avoids that cliff via <strong>SSR (Slack Space Recycling)</strong>, threading
                  new blocks into stale holes inside existing dirty segments.
                </li>
              </ol>
              <Callout kind="pitfall" title="95% Full Disk Cliff: SSR Fragmentation">
                While SSR keeps writes fast above ~85–90% capacity, writing into scattered stale holes turns future
                sequential reads into fragmented random I/O until background <code>atgc</code> (Age-Threshold GC) runs
                during idle windows to consolidate cold segments. Keep flash filesystems under 80–85% full when possible.
              </Callout>
            </>
          ),
        },
        {
          id: 'cow-flash-production-matrix',
          title: 'Production CoW & Flash Selection Matrix (ZFS vs. ext4/XFS vs. Btrfs vs. F2FS)',
          subtitle: 'Matching filesystem invariants to failure domains, sync fsync() latency, and flash write amplification.',
          tag: 'Production Guide',
          fragments: 1,
          takeaway:
            'Use OpenZFS for checksummed multi-disk storage/RAID-Z, ext4/XFS for predictable raw NVMe speed with app-level integrity, Btrfs RAID1/10 for container subvolumes, and F2FS for flash/ZNS fsync() workloads.',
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
                footnote="Relative benchmark pattern showing why NAT + roll-forward fsync() (F2FS) and ZIL/SLOG (OpenZFS) decouple small durability commits from full tree rewrites."
              />

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Production Selection &amp; Triage Matrix</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                        <th style={{ padding: '0.32rem 0.4rem' }}>Filesystem</th>
                        <th style={{ padding: '0.32rem 0.4rem' }}>Sweet Spot</th>
                        <th style={{ padding: '0.32rem 0.4rem' }}>Core Advantage</th>
                        <th style={{ padding: '0.32rem 0.4rem' }}>Critical Triage Rule</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.32rem 0.4rem' }}><strong>OpenZFS</strong></td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>NAS, SAN, DB pools, backups</td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>Merkle heal, RAID-Z, <code>zfs send</code></td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>Match <code>recordsize</code> to DB pages; use PLP SLOG</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.32rem 0.4rem' }}><strong>ext4 / XFS</strong></td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>App-replicated NVMe (Kafka/Ceph/PG)</td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>Lowest CPU overhead &amp; zero CoW frag</td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>No user-data checksums; relies on DB/app WAL</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.32rem 0.4rem' }}><strong>Btrfs</strong></td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>Workstations, container layers, RAID1/10</td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>Flexible subvolumes &amp; <code>reflink</code></td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>Avoid RAID56; watch <code>nodatacow</code> &amp; balance</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.32rem 0.4rem' }}><strong>F2FS</strong></td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>Mobile flash, consumer NVMe, ZNS SSDs</td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>NAT + 6-log erase alignment, low WAF</td>
                        <td style={{ padding: '0.32rem 0.4rem' }}>Keep &lt;85% full to avoid SSR read frag; enable <code>atgc</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <CodeWalkthrough
                title="Production F2FS & OpenZFS Commissioning Checklist"
                filename="storage-fs-tune.sh"
                language="bash"
                code={`# F2FS on NVMe / ZNS: enable checksums, compression, age-threshold GC & lazytime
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
                      'inode_checksum and sb_checksum protect metadata against bit-rot; atgc (Age-Threshold GC) + gc_merge consolidate aged blocks cleanly without thrashing hot segments.',
                  },
                  {
                    title: 'OpenZFS PostgreSQL Dataset Alignment',
                    lines: [6, 7],
                    tag: 'Database Tuning',
                    explanation:
                      'Matching recordsize=16K (or 8K) avoids partial-record read-modify-CoW-write amplification; primarycache=metadata lets PostgreSQL shared_buffers own data pages instead of double-caching in ARC.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the production rule of thumb across all four filesystems: never pay for <em>two</em> layers of CoW
                or journaling blindly, and always align block/record sizes to your workload’s update granularity. Test
                your grasp with the PostgreSQL tuning scenario below:
              </p>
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
            </>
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
            'CoW guarantees atomic recovery via the Uberblock pointer without fsck while Merkle checksums heal bit-rot; F2FS isolates hot churn from cold data to keep garbage-collection WAF low.',
          visual: <CowZfsF2fsLab />,
          notes: (
            <>
              <p>
                Run these <strong>3 guided solo experiments</strong> inside the lab above (use <strong>Reset</strong>{' '}
                between modes or if you want a fresh pool):
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — OpenZFS CoW Staging, Power-Loss Invariance &amp; Atomic Uberblock Commit:</strong>
                  <ul>
                    <li>
                      <em>Click:</em> <strong>1. Write D2 (Stage CoW TXG)</strong>.
                    </li>
                    <li>
                      <em>Observe:</em> Three yellow <code>shadow</code> blocks (<code>Data D2′</code>,{' '}
                      <code>L1-Right′</code>, <code>Root′ (MOS)</code>) appear in free slots <code>S6..S8</code> for{' '}
                      <code>TXG 42</code>, while <strong>UB[1]</strong> still points safely to <code>root→S0</code> (TXG 41).
                    </li>
                    <li>
                      <em>Click:</em> <strong>Simulate Power Loss</strong>. All shadow blocks vanish and the pool boots
                      cleanly into TXG 41 with zero <code>fsck</code>!
                    </li>
                    <li>
                      <em>Now repeat:</em> Click <strong>1. Write D2 (Stage CoW TXG)</strong>, then click{' '}
                      <strong>2. Commit Uberblock (Atomic Swap)</strong>. Watch <strong>UB[2]</strong> light up green
                      with <code>TXG 42</code> and old slots <code>S0, S2, S5</code> immediately reclaim to <code>free</code>.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Experiment 2 — Zero-Copy Snapshot Pinning &amp; Merkle Bit-Rot Self-Healing:</strong>
                  <ul>
                    <li>
                      <em>Click:</em> <strong>Take @snap (O(1))</strong> (notice 0 bytes copied; 6 blocks pinned).
                    </li>
                    <li>
                      <em>Click:</em> <strong>1. Write D2 (Stage CoW TXG)</strong> →{' '}
                      <strong>2. Commit Uberblock (Atomic Swap)</strong>. Watch the replaced TXG blocks turn purple (
                      <code>snapshot</code>) instead of freeing—visualizing why snapshots hold disk space until released!
                    </li>
                    <li>
                      <em>Click:</em> <strong>Inject Bit-Rot on D1</strong> (turns <code>S4</code> red as{' '}
                      <code>D1 [ROT]</code>), then click <strong>Read &amp; Scrub D1 (Heal!)</strong>. Parent{' '}
                      <code>L1-Left</code> catches the checksum mismatch against the stored <code>blkptr_t</code> hash,
                      heals <code>S4</code>, and increments <code>Healed=1</code>. Click <strong>Release @snap</strong>{' '}
                      to reclaim the pinned purple blocks.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Experiment 3 — F2FS NAT Indirection &amp; Hot/Cold 6-Log Garbage Collection WAF:</strong>
                  <ul>
                    <li>
                      <em>Click:</em> Switch to <strong>F2FS NAT &amp; 6-Log GC</strong> at the top.
                    </li>
                    <li>
                      <em>Click:</em> <strong>+ Update dnode10 (NAT)</strong> twice. Watch <code>dnode10</code> move to a
                      new block inside <code>Seg 2 (hot-node)</code> and watch <code>NAT[10]</code> update in place
                      while <code>Inode (file.db)</code> (<code>nid=11</code>) never moves—no wandering tree!
                    </li>
                    <li>
                      <em>Click:</em> <strong>+ Append Cold Data (Media)</strong> twice (fills <code>Seg 1</code>), then
                      click <strong>+ Append Hot Data (WAL)</strong> and <strong>Overwrite Hot Block</strong> 4–5 times
                      to accumulate strikethrough <code>stale</code> blocks in <code>Seg 0 (hot-data)</code>.
                    </li>
                    <li>
                      <em>Click:</em> <strong>Run F2FS Segment Cleaner (GC)</strong>. Watch the cleaner pick the{' '}
                      <code>hot-data</code> segment with the most stale blocks, migrate only surviving valid blocks,
                      issue TRIM/erase (<code>Erased=1</code>), keep <code>Seg 1 (cold-data)</code> 100% untouched, and
                      keep cumulative <strong>WAF</strong> low!
                    </li>
                  </ul>
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
