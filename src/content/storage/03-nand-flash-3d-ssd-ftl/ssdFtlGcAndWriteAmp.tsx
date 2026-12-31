import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function SsdFtlArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Internal SSD Controller Architecture: Host PCIe NVMe queues, FTL multi-core ARM controller, DRAM L2P map or Host Memory Buffer (HMB), and 8 parallel NAND channels across dies and planes"
    >
      <defs>
        <marker id="ssdArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Host Side */}
      <rect x="14" y="24" width="150" height="172" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="89" y="45" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Host System
      </text>
      <rect x="26" y="58" width="126" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="89" y="77" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        NVMe SQ/CQ
      </text>
      <text x="89" y="92" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LBA 0..N (4 KiB)
      </text>

      <rect x="26" y="114" width="126" height="68" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="89" y="133" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)">
        HMB (DRAM-less)
      </text>
      <text x="89" y="148" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        32–64 MiB Host RAM
      </text>
      <text x="89" y="162" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--purple)">
        PCIe DMA L2P Cache
      </text>

      {/* PCIe Arrow */}
      <line x1="164" y1="110" x2="210" y2="110" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#ssdArr)" />
      <text x="187" y="98" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent)">
        PCIe Gen4/5
      </text>

      {/* SSD Controller */}
      <rect x="214" y="18" width="268" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="348" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        SSD Controller + FTL Firmware
      </text>

      <rect x="228" y="50" width="240" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="348" y="69" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        L2P Mapping Table (~1 GiB DRAM / 1 TiB)
      </text>
      <text x="348" y="85" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LBA 42 → (Ch 3, Die 1, Blk 19, Pg 4)
      </text>

      <rect x="228" y="106" width="114" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="285" y="124" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--warn)">
        GC &amp; Wear-Level
      </text>
      <text x="285" y="138" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Greedy / Windowed
      </text>

      <rect x="354" y="106" width="114" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="411" y="124" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        LDPC ECC Engine
      </text>
      <text x="411" y="138" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Hard + Soft Read
      </text>

      <rect x="228" y="156" width="240" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="348" y="177" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--text)">
        Write Buffer / PLP Supercaps / Dynamic pSLC Pool
      </text>

      {/* Channel Arrows */}
      <line x1="482" y1="60" x2="528" y2="60" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ssdArr)" />
      <line x1="482" y1="110" x2="528" y2="110" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ssdArr)" />
      <line x1="482" y1="160" x2="528" y2="160" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ssdArr)" />

      {/* Parallel NAND Channels */}
      {[
        { ch: 'Channel 0–3', y: 24, dies: 'Die 0..7 · Plane 0/1' },
        { ch: 'Channel 4–7', y: 84, dies: 'Die 0..7 · Plane 0/1' },
        { ch: 'Channel 8–15', y: 144, dies: 'Die 0..7 · Plane 0/1' },
      ].map((row) => (
        <g key={row.ch}>
          <rect x="534" y={row.y} width="252" height="50" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
          <text x="660" y={row.y + 21} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">
            {row.ch} (ONFI / Toggle DDR)
          </text>
          <text x="660" y={row.y + 38} textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.dies} · 4–16 KiB Pages
          </text>
        </g>
      ))}
    </svg>
  );
}

export const ssdFtlGcTopic: Topic = {
  id: 'ssd-ftl-gc-waf',
  number: '3.2',
  title: 'SSD Flash Translation Layer (FTL), Garbage Collection & WAF',
  summary:
    'Size the L2P DRAM mapping table (~1 GiB/TiB) vs. DRAM-less Host Memory Buffer (HMB), trace out-of-place GC, derive Write Amplification vs. Over-Provisioning, and dissect TRIM and SLC cache cliffs.',
  status: 'ready',
  sections: [
    {
      id: 'ftl-l2p-and-hmb',
      number: '3.2.1',
      title: 'FTL Architecture, L2P DRAM Sizing & Host Memory Buffer (HMB)',
      depth: 'mechanism',
      summary:
        'Compute why full 4 KiB page-level FTL mapping consumes ~1 GiB DRAM per 1 TiB SSD, and how DRAM-less NVMe drives borrow host RAM via HMB.',
      terms: ['FTL', 'L2P Table', 'DRAM Cache', 'HMB', 'Host Memory Buffer', 'PPA'],
      slides: [
        {
          id: 'ftl-and-l2p-sizing',
          title: 'Inside the SSD FTL: L2P Mapping Table Sizing & HMB',
          subtitle: 'Every 4 KiB overwrite redirects a logical block to a brand-new physical flash page—requiring a massive L2P index.',
          tag: 'Controller Internals',
          fragments: 2,
          takeaway:
            'A 4 KiB-granularity Logical-to-Physical (L2P) table requires 4 bytes per 4 KiB page = 1 GiB of DRAM per 1 TiB of capacity; DRAM-less SSDs substitute a tiny 32–64 MiB Host Memory Buffer (HMB) over PCIe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SsdFtlArchitectureSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">L2P Table RAM Rule of Thumb (~1 GiB / TiB)</div>
                    <MathFormula tex="\frac{4\text{ B (32-bit PPA)}}{4096\text{ B (4 KiB Page)}} = \frac{1}{1024} \approx 1\text{ GiB DRAM per }1\text{ TiB}" display />
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        An <strong>8 TiB enterprise NVMe SSD</strong> needs ~<strong>8 GiB</strong> of on-board LPDDR4/5
                        just to hold the flat 4 KiB L2P table (plus ECC &amp; dirty-journal checkpoints)!
                      </li>
                      <li>
                        Some ultra-high-capacity QLC SSDs (30–60+ TB) switch FTL indirection units from{' '}
                        <strong>4 KiB to 16 KiB</strong> to cut DRAM 4×—causing hidden 16 KiB RMW if you send unaligned
                        4 KiB writes!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">DRAM-Less NVMe: Host Memory Buffer (HMB)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Why omit DRAM?</strong> DRAM adds cost, board area, and standby power in consumer M.2
                        SSDs. Storing the whole L2P on NAND means every 4 KiB host read would first require a{' '}
                        <em>NAND read of the L2P page</em> (2× read latency!).
                      </li>
                      <li>
                        <strong>NVMe HMB (NVMe 1.2+):</strong> The SSD asks the OS driver for a locked slice of{' '}
                        <strong>host system RAM (typically 32–64 MiB)</strong> accessed via PCIe DMA to cache hot L2P
                        entries.
                      </li>
                      <li>
                        <strong>HMB Cliff:</strong> 64 MiB of L2P covers only ~<strong>64 GiB</strong> of hot working
                        set! Beyond that, random reads thrash L2P lookups on NAND, spiking tail latency!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note also why <strong>Power-Loss Protection (PLP)</strong> matters for DRAM-backed enterprise SSDs: the
              volatile DRAM L2P table updates on every write, while the persistent L2P checkpoint on NAND updates
              periodically. If power cuts abruptly without PLP supercapacitors flushing dirty L2P deltas + write-buffer
              pages, the drive must scan block sequence headers across terabytes of NAND at boot—or lose acknowledged
              writes!
            </p>
          ),
        },
      ],
    },
    {
      id: 'gc-waf-op-trim',
      number: '3.2.2',
      title: 'Garbage Collection, Write Amplification (WA), OP, TRIM & SLC Cliffs',
      depth: 'internals',
      summary:
        'Trace out-of-place GC victim selection (greedy vs. windowed), derive WAF vs. Over-Provisioning, and understand why TRIM and SLC cache saturation govern real-world SSD speeds.',
      terms: ['Garbage Collection', 'Write Amplification', 'Over-Provisioning', 'Greedy GC', 'TRIM', 'DEALLOCATE', 'SLC Cache'],
      slides: [
        {
          id: 'gc-out-of-place-trace',
          title: 'Trace: Out-of-Place Copy-on-Write & Background Garbage Collection',
          subtitle: 'Because NAND pages cannot overwrite in place, every LBA update creates stale garbage that GC must eventually sweep.',
          tag: 'FTL State Machine',
          visual: (
            <StateTrace
              title="LBA 42 Overwrite → Invalid Page → Greedy GC Victim Reclamation"
              columns={['FTL Subsystem', 'Physical Block #3', 'L2P & Free Pool']}
              steps={[
                {
                  label: '1. Initial Valid Write (LBA 42)',
                  status: 'normal',
                  summary: 'Host writes 4 KiB to LBA 42; FTL allocates next free page (Block 3, Page 2).',
                  state: {
                    'Blk 3 Pages': '[LBA40:V, LBA41:V, LBA42:V, LBA43:V]',
                    'L2P[42]': 'Blk 3, Pg 2',
                    'Free Pool': '120 free pages remaining',
                  },
                },
                {
                  label: '2. Host Overwrites LBA 42',
                  status: 'normal',
                  summary: 'FTL writes new payload to active Block 7 Page 0, atomically flips L2P[42], and marks Blk 3 Pg 2 INVALID.',
                  state: {
                    'Blk 3 Pages': '[LBA40:V, LBA41:V, INVALID, LBA43:V]',
                    'L2P[42]': 'Blk 7, Pg 0 (new!)',
                    'Free Pool': '119 free pages remaining',
                  },
                },
                {
                  label: '3. Free Pool Low → GC Picks Victim Blk 3',
                  status: 'fault',
                  summary: 'GC selects Block 3 (say 1 valid page left, 3 invalid), copies the 1 valid page to Block 7, and updates L2P.',
                  state: {
                    'Blk 3 Pages': '[COPIED->Blk7, INVALID, INVALID, INVALID]',
                    'L2P[40]': 'Moved to Blk 7, Pg 1 (+1 GC Write!)',
                    'Write Amp': 'Extra internal NAND page write incurred!',
                  },
                },
                {
                  label: '4. Block Erase Complete',
                  status: 'ok',
                  summary: 'Controller applies ~20 V substrate pulse to erase entire Block 3 (~3 ms), returning 4 free pages.',
                  state: {
                    'Blk 3 Pages': '[FREE, FREE, FREE, FREE] (P/E += 1)',
                    'L2P[40..43]': 'All live entries safely relocated',
                    'Free Pool': '123 free pages (+3 net reclaimed)',
                  },
                },
              ]}
            />
          ),
          terms: ['Out-of-Place Update', 'Victim Block', 'GC Copy', 'Block Erase'],
          notes: (
            <p>
              Notice two competing goals in <strong>victim block selection</strong>:
              <strong> Greedy GC</strong> always picks the block with the <em>fewest valid pages</em> (minimizing
              immediate copy cost), whereas <strong>Windowed / d-choice GC</strong> (sampling <em>d</em> random
              blocks and picking the lowest valid count) or <strong>Cost-Benefit / Age-aware GC</strong> avoids copying
              hot-updating blocks too early and keeps wear-leveling balanced across cold blocks!
            </p>
          ),
        },
        {
          id: 'waf-op-derivation',
          title: 'Write Amplification Factor (WAF) & Over-Provisioning (OP) Math',
          subtitle: 'Why reserving 28% hidden spare flash slashes random-write WAF from ~6× down to ~2×.',
          tag: 'Formal Derivation',
          fragments: 1,
          takeaway:
            'WAF = (Host Writes + GC Copies) / Host Writes = 1 / (1 − v_victim); raising spare Over-Provisioning OP = (T − U)/U lowers valid fraction v_victim in victim blocks, dramatically extending SSD endurance and steady-state speed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="Deriving Steady-State Write Amplification vs. Over-Provisioning"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Definition of Write Amplification Factor (WAF)',
                      tex: '\\text{WAF} = \\frac{\\text{Bytes Written to NAND}}{\\text{Bytes Written by Host}} = \\frac{W_{\\text{host}} + W_{\\text{GC}}}{W_{\\text{host}}}',
                      note: 'Sequential streaming writes invalidate whole blocks together (v_victim → 0, WAF ≈ 1.0). Uniform random 4 KiB writes scatter invalidations evenly across all blocks.',
                    },
                    {
                      label: 'Relating WAF to Victim Block Valid Fraction v',
                      tex: '\\text{Reclaiming } 1 \\text{ block frees } (1 - v) \\text{ host slots} \\implies \\text{WAF} = \\frac{1}{1 - v}',
                      note: 'Suppose a victim block has v = 75% valid pages. GC must copy 0.75 blocks of live data just to free 0.25 blocks for new host writes: WAF = 1 / 0.25 = 4.0×!',
                    },
                    {
                      label: 'Over-Provisioning Ratio (OP) & Utilization u',
                      tex: '\\text{OP} = \\frac{T - U}{U}, \\quad u = \\frac{U}{T} = \\frac{1}{1 + \\text{OP}}',
                      note: 'A "1 TB" (1000 GB) drive actually contains 1 TiB = 1024 GiB (1099.5 GB) of raw NAND—already giving ~7.4% baseline OP (7% consumer vs. 28% enterprise e.g. 800 GB on 1024 GiB raw)!',
                    },
                    {
                      label: 'Steady-State Greedy GC Scaling (Uniform Random Writes)',
                      tex: '\\text{WAF}_{\\text{greedy}} \\approx \\frac{1}{2 \\cdot \\text{OP}} \\;(\\text{small OP}) \\;\\text{to}\\; \\approx 1 + \\frac{1}{2\\,\\text{OP}} \\implies 7\\%\\text{ OP} \\approx 4\\text{–}7\\times,\\; 28\\%\\text{ OP} \\approx 2.1\\times',
                      note: 'Desnoyers / Hu et al. exact greedy-GC analysis shows why enterprise SSDs reserve 28% OP: it cuts WAF ~3×, simultaneously tripling steady-state random write IOPS and tripling effective P/E lifespan!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the huge real-world leverage of <strong>Over-Provisioning</strong>: an enterprise SSD sold as
                &ldquo;3.2 TB&rdquo; often holds the exact same <code>4 TiB</code> of raw NAND silicon as a &ldquo;3.84
                TB&rdquo; model! By hiding extra spare blocks (<code>28% OP</code> vs. <code>7% OP</code>), the
                controller always finds victim blocks with far fewer live valid pages, cutting GC overhead ~3×.
              </p>
              <Callout kind="production" title="User-Enforced OP via Partition Sizing or Namespace Size">
                If you deploy consumer/read-intensive 7% OP NVMe SSDs under write-heavy databases or Ceph WALs, you can
                create the same effect yourself: leave 20–25% of the drive <strong>unpartitioned (never written since
                blkdiscard)</strong>, and the FTL automatically enjoys that empty flash as free OP!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Analytic Modeling of SSD Write Performance',
              authors: 'Peter Desnoyers',
              venue: 'ACM SYSTOR / TOS',
              year: 2012,
            },
            {
              label: 'Write Amplification Analysis in Flash-Based Solid State Drives',
              authors: 'Xiao-Yu Hu, Evangelos Eleftheriou, Robert Haas, Ilias Iliadis, Roman Pletka',
              venue: 'IBM / SYSTOR',
              year: 2009,
            },
          ],
        },
        {
          id: 'trim-and-slc-cliff',
          title: 'TRIM / DEALLOCATE & The pSLC Write-Cache Exhaustion Cliff',
          subtitle: 'Why deleted OS files still trigger SSD garbage collection unless TRIM tells the FTL—and why TLC/QLC drives drop 10× mid-copy.',
          tag: 'Performance Cliffs',
          fragments: 2,
          takeaway:
            'Without TRIM (NVMe DEALLOCATE), deleted files stay marked LIVE in the FTL forever and bloat WAF; meanwhile, dynamic pSLC caching masks slow TLC/QLC programming until sustained writes exhaust the SLC pool and trigger a 5×–20× write cliff.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    TRIM (SATA) / DEALLOCATE (NVMe) / UNMAP (SCSI)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Semantic Gap:</strong> When you <code>rm -rf</code> a 500 GB file in Linux, the filesystem
                      clears its inode bitmap in metadata—it does <em>not</em> overwrite the 500 GB of data LBAs!
                    </li>
                    <li>
                      <strong>Without TRIM:</strong> The FTL still sees those 131 million 4 KiB pages as{' '}
                      <strong>VALID</strong> and faithfully copies dead deleted bytes during every GC cycle!
                    </li>
                    <li>
                      <strong>With TRIM / <code>fstrim</code>:</strong> Host sends LBA range hints → FTL clears L2P
                      entries and marks physical pages <strong>INVALID</strong> immediately, collapsing GC work and
                      boosting effective OP!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Dynamic pSLC Write-Cache Exhaustion Cliff
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>The Trick:</strong> Native QLC writes are slow (~100–250 MB/s). So SSDs temporarily program
                      empty free blocks in fast <strong>1-bit pSLC mode</strong> (4× less capacity per block, ~3,000–6,000
                      MB/s burst!).
                    </li>
                    <li>
                      <strong>The Cliff:</strong> During a multi-hundred-GB transfer (or when the drive is &gt;75% full,
                      shrinking dynamic pSLC!), the SLC buffer fills up. Incoming writes must fold SLC→QLC <em>while</em>{' '}
                      programming directly to QLC—dropping throughput from <strong>5,000 MB/s to 80–160 MB/s</strong>!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note why <code>mount -o discard</code> (synchronous inline TRIM on every unlink) fell out of favor in
              production Linux servers compared to weekly/daily asynchronous <code>fstrim.timer</code>: on older/consumer
              NVMe drives, synchronous <code>DEALLOCATE</code> commands serialize internal FTL L2P updates and spike
              foreground read <code>p99</code> latency! Periodic batched <code>fstrim</code> (or Linux{' '}
              <code>discard=async</code> in modern Btrfs/XFS/ext4) amortizes L2P invalidation cleanly.
            </p>
          ),
        },
        {
          id: 'check-waf-op-slc',
          title: 'Retrieval Check: Over-Provisioning WAF & pSLC Cache Cliffs',
          subtitle: 'Predict how OP, TRIM, and pSLC exhaustion reshape steady-state NVMe write throughput.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 2 TB consumer QLC NVMe SSD (7% factory OP) receives a 400 GB continuous database restore when the drive is already 70% full. For the first 40 GB, writes fly at 3,200 MB/s; then throughput plunges abruptly to 110 MB/s for the remaining 360 GB."
              prompt="What caused the 3,200 MB/s → 110 MB/s collapse, and what architectural change improves steady-state random write endurance?"
              options={[
                {
                  id: 'a',
                  label: 'PCIe lanes downshifted from x4 to x1 due to TRIM overhead; switching to DRAM-less HMB doubles steady speed',
                  detail: 'HMB accelerates sustained QLC writes',
                },
                {
                  id: 'b',
                  label: 'The drive exhausted its dynamic pSLC burst cache (shrunk by 70% fill) and fell back to direct QLC programming + concurrent SLC-to-QLC folding/GC; increasing Over-Provisioning (e.g., 28% OP on TLC) slashes steady-state WAF and avoids QLC fold cliffs',
                  detail: 'Dynamic pSLC shrinks as drive fills; folding + direct QLC + high-WAF GC drops speeds 20×+',
                },
                {
                  id: 'c',
                  label: 'The SSD’s L2P DRAM table overflowed after 40 GB and switched to LTO linear serpentine writes',
                  detail: 'L2P tables spill after 40 GB',
                },
                {
                  id: 'd',
                  label: 'Read Disturb locked all NAND channels once 70% of blocks reached 100 P/E cycles',
                  detail: 'Read disturb caps writes at 110 MB/s',
                },
              ]}
              correctId="b"
              explanation="Consumer TLC/QLC drives use dynamic pSLC caching—borrowing free blocks to absorb bursts at 1-bit SLC speed. At 70% drive fill, far fewer free blocks remain for pSLC, so after ~40 GB the buffer fills and the controller must simultaneously fold pSLC data to 4-bit QLC, run GC with high WAF (only 7% OP), and program QLC pages directly—collapsing speed to ~110 MB/s. Enterprise TLC drives with 28% OP sustain high steady-state performance without QLC cliffs."
            />
          ),
          terms: ['pSLC Cache', 'QLC Folding', 'Over-Provisioning', 'WAF'],
          notes: (
            <p>
              Always read SSD datasheets for <strong>steady-state sustained random 4 KiB write IOPS</strong> (SNIA PTS
              preconditioned!), never just fresh-out-of-box (FOB) pSLC burst numbers!
            </p>
          ),
        },
      ],
    },
  ],
};
