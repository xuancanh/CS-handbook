import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function RandomVsSequentialSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of sequential 4 KiB block streaming vs random 4 KiB block jumps across logical block addresses"
    >
      <defs>
        <marker id="seqArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="rndArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top track: Sequential Access */}
      <text x="20" y="22" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        1. Sequential Access (Contiguous LBAs: 0, 1, 2, 3, 4, 5...) — Amortizes Positioning Overhead
      </text>
      <rect x="20" y="32" width="760" height="58" rx="8" fill="var(--ok-soft)" fillOpacity="0.4" stroke="var(--ok)" strokeWidth="1.4" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={i}>
          <rect
            x={36 + i * 91}
            y="43"
            width="82"
            height="36"
            rx="5"
            fill="var(--bg-elevated)"
            stroke="var(--ok)"
            strokeWidth="1.5"
          />
          <text x={77 + i * 91} y="59" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            LBA {i}
          </text>
          <text x={77 + i * 91} y="72" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
            4 KiB
          </text>
        </g>
      ))}
      <line x1="118" y1="61" x2="127" y2="61" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#seqArr)" />
      <line x1="209" y1="61" x2="218" y2="61" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#seqArr)" />
      <line x1="300" y1="61" x2="309" y2="61" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#seqArr)" />

      {/* Bottom track: Random Access */}
      <text x="20" y="116" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        2. Random 4 KiB Access (Scattered LBAs: 7 → 1 → 5 → 2) — Pays Full Latency Per Block
      </text>
      <rect x="20" y="126" width="760" height="66" rx="8" fill="var(--danger-soft)" fillOpacity="0.35" stroke="var(--danger)" strokeWidth="1.4" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const hit = i === 1 || i === 2 || i === 5 || i === 7;
        return (
          <g key={i}>
            <rect
              x={36 + i * 91}
              y="146"
              width="82"
              height="36"
              rx="5"
              fill={hit ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
              stroke={hit ? 'var(--danger)' : 'var(--border)'}
              strokeWidth={hit ? '1.8' : '1'}
            />
            <text
              x={77 + i * 91}
              y="162"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={hit ? 'var(--danger)' : 'var(--text-muted)'}
            >
              LBA {i}
            </text>
            <text x={77 + i * 91} y="175" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
              {hit ? '4 KiB I/O' : 'skipped'}
            </text>
          </g>
        );
      })}
      {/* Random jump arcs */}
      <path d="M 695 146 C 600 124, 240 124, 175 146" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#rndArr)" />
      <path d="M 185 146 C 280 130, 440 130, 520 146" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#rndArr)" />
    </svg>
  );
}

function StorageSpectrumSvg() {
  const tiers = [
    { name: 'DRAM (DDR5)', lat: '~0.08 μs', bw: '~60 GB/s', iops: '>10M IOPS', cost: '~$5/GB', x: 16, w: 118, tone: 'var(--purple)', bg: 'var(--purple-soft)' },
    { name: 'SCM (Optane)', lat: '~10 μs', bw: '~2.5 GB/s', iops: '~550K IOPS', cost: '~$1.5/GB', x: 146, w: 118, tone: 'var(--teal)', bg: 'var(--teal-soft)' },
    { name: 'NVMe Gen4/5', lat: '~60–90 μs', bw: '7–14 GB/s', iops: '1M–2M IOPS', cost: '~$0.08/GB', x: 276, w: 122, tone: 'var(--accent)', bg: 'var(--accent-soft)' },
    { name: 'SAS / SATA SSD', lat: '~150–400 μs', bw: '0.55–1.2 GB/s', iops: '70K–150K', cost: '~$0.06/GB', x: 410, w: 122, tone: 'var(--ok)', bg: 'var(--ok-soft)' },
    { name: '7200 RPM HDD', lat: '~8–12 ms', bw: '~250 MB/s', iops: '100–200', cost: '~$0.015/GB', x: 544, w: 122, tone: 'var(--warn)', bg: 'var(--warn-soft)' },
    { name: 'LTO-9 Tape', lat: '~60–90 s', bw: '~400 MB/s', iops: '0.01 (mount)', cost: '~$0.005/GB', x: 678, w: 126, tone: 'var(--danger)', bg: 'var(--danger-soft)' },
  ];

  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Storage hierarchy spectrum from DRAM and SCM through NVMe SSD, SAS/SATA SSD, 7200 RPM HDD, and LTO-9 Tape"
    >
      <defs>
        <marker id="stSpecArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <line x1="20" y1="22" x2="796" y2="22" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#stSpecArr)" />
      <text x="20" y="14" fontSize="8.5" fontWeight="700" fill="var(--purple)">
        Faster Latency / Higher $/GB
      </text>
      <text x="796" y="14" textAnchor="end" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        10⁹× Slower Random Access / 1000× Cheaper $/GB
      </text>

      {tiers.map((t) => (
        <g key={t.name}>
          <rect x={t.x} y="36" width={t.w} height="156" rx="8" fill={t.bg} stroke={t.tone} strokeWidth="1.5" />
          <text x={t.x + t.w / 2} y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={t.tone}>
            {t.name}
          </text>
          <line x1={t.x + 10} y1="65" x2={t.x + t.w - 10} y2="65" stroke={t.tone} strokeOpacity="0.35" />
          <text x={t.x + 12} y="86" fontSize="8" fill="var(--text-muted)">4KiB Lat:</text>
          <text x={t.x + 12} y="100" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{t.lat}</text>
          <text x={t.x + 12} y="120" fontSize="8" fill="var(--text-muted)">Seq BW:</text>
          <text x={t.x + 12} y="134" fontSize="8.5" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">{t.bw}</text>
          <text x={t.x + 12} y="154" fontSize="8" fill="var(--text-muted)">4KiB IOPS:</text>
          <text x={t.x + 12} y="168" fontSize="8.5" fontWeight="650" fontFamily="var(--font-mono)" fill={t.tone}>{t.iops}</text>
          <text x={t.x + t.w / 2} y="185" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">{t.cost}</text>
        </g>
      ))}
    </svg>
  );
}

function TailLatencyKneeSvg() {
  return (
    <svg
      viewBox="0 0 780 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Queue depth vs IOPS throughput plateau and Little's Law tail-latency exponential knee"
    >
      <defs>
        <marker id="kneeArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Axes */}
      <line x1="70" y1="205" x2="720" y2="205" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#kneeArr)" />
      <line x1="70" y1="205" x2="70" y2="22" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#kneeArr)" />
      <text x="395" y="230" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-secondary)">
        Queue Depth / Concurrency (L = λ · W) →
      </text>
      <text x="20" y="114" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)" transform="rotate(-90 20 114)">
        IOPS / Latency
      </text>

      {/* Saturation Zone highlight */}
      <rect x="405" y="26" width="295" height="179" fill="var(--danger-soft)" fillOpacity="0.45" />
      <line x1="405" y1="26" x2="405" y2="205" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="415" y="42" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        Queueing Knee (ρ → 1): IOPS flat, p99 explodes!
      </text>

      {/* Throughput curve (saturates at QD=32-64) */}
      <path
        d="M 70 198 C 145 140, 225 80, 320 68 L 700 65"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
      />
      <text x="195" y="88" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        Throughput (IOPS)
      </text>

      {/* Latency curve (stays flat then spikes exponentially) */}
      <path
        d="M 70 190 L 340 184 C 420 180, 485 150, 560 90 L 660 28"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.8"
      />
      <text x="580" y="128" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        p99 Tail Latency (W)
      </text>

      {/* Optimal operating point */}
      <circle cx="380" cy="67" r="5" fill="var(--ok)" />
      <circle cx="380" cy="183" r="5" fill="var(--ok)" />
      <text x="372" y="54" textAnchor="end" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Parallelism saturated (sweet spot ρ ≈ 0.70)
      </text>

      {/* QD markers */}
      <text x="85" y="218" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">QD=1</text>
      <text x="230" y="218" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">QD=16</text>
      <text x="395" y="218" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">QD=64 (Knee)</text>
      <text x="585" y="218" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">QD=256+</text>
    </svg>
  );
}

export const hierarchyQueueingTopic: Topic = {
  id: 'storage-hierarchy-queueing',
  number: '1.1',
  title: 'Storage Hierarchy, Metrics & Little’s Law Queueing',
  summary:
    'Start from persistent 4 KiB blocks, random vs. sequential access, and IOPS/latency/bandwidth physics across DRAM, Optane, NVMe/SATA SSD, HDD, and LTO tape, then derive Little’s Law for the queue-depth tail-latency knee.',
  status: 'ready',
  sections: [
    {
      id: 'hierarchy-metrics',
      number: '1.1.1',
      title: 'The Storage Performance Hierarchy & Bandwidth vs. IOPS',
      depth: 'concept',
      summary:
        'Define 4 KiB persistent blocks, random vs. sequential I/O, latency vs. IOPS vs. bandwidth, and the physical media spectrum from DRAM to LTO tape.',
      terms: ['LBA', '4 KiB Block', 'IOPS', 'Latency', 'Sequential Bandwidth', 'Queue Depth', 'NCQ', 'NVMe', 'Optane SCM', 'LTO Tape'],
      slides: [
        {
          id: 'blocks-sectors-random-seq',
          title: 'First Principles: 4 KiB Blocks, Random vs. Sequential I/O & Core Metrics',
          subtitle: 'Why storage speed is never one number—and what latency, IOPS, bandwidth, and queue depth actually measure.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'Persistent disks read and write fixed 4 KiB blocks addressed by LBA; latency measures single-request wait time, IOPS counts blocks per second, and bandwidth equals IOPS × block size.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RandomVsSequentialSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Blocks, Sectors &amp; Access Patterns</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Persistent 4 KiB Block / Sector:</strong> Unlike RAM (which reads 1 byte or 64-byte cache
                        lines), persistent drives transfer discrete blocks—historically <strong>512 B</strong> sectors,
                        modern <strong>4 KiB (4,096 B)</strong> blocks—numbered sequentially by{' '}
                        <strong>LBA (Logical Block Address)</strong> <code>0, 1, 2…</code>.
                      </li>
                      <li>
                        <strong>Sequential Access:</strong> Reading or writing adjacent LBAs (<code>0, 1, 2, 3…</code>)
                        in big chunks (e.g., 128 KiB–1 MiB), streaming continuously after one setup delay.
                      </li>
                      <li>
                        <strong>Random Access:</strong> Jumping between unrelated LBAs (<code>7 → 1 → 5</code>), such as
                        database B-tree lookups—paying the device’s full positioning/sensing latency on every 4 KiB block.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">The Four Core Storage Metrics</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Latency (<span className="mono">μs</span> / <span className="mono">ms</span>):</strong>{' '}
                        Time from submitting one I/O until completion (<span className="mono">1 ms = 1,000 μs</span>;{' '}
                        <span className="mono">1 s = 1,000,000 μs</span>).
                      </li>
                      <li>
                        <strong>IOPS (I/O Operations Per Second):</strong> Number of individual read or write requests
                        completed per second (usually benchmarked at 4 KiB).
                      </li>
                      <li>
                        <strong>Bandwidth (<span className="mono">MB/s</span> or <span className="mono">GiB/s</span>):</strong>{' '}
                        Total byte volume moved per second (<span className="mono">IOPS × Block Size</span>).
                      </li>
                      <li>
                        <strong>Queue Depth (QD):</strong> Number of simultaneous in-flight I/O requests submitted to the
                        drive at once so internal hardware units stay busy in parallel.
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
                Before comparing storage hardware, walk through the diagram above from top to bottom. On a persistent
                disk, the OS cannot fetch a single 8-byte integer directly; it addresses fixed{' '}
                <strong>4 KiB blocks</strong> (matching the OS virtual memory page size) by integer{' '}
                <strong>LBA (Logical Block Address)</strong>.
              </p>
              <ul>
                <li>
                  <strong>Top green track (Sequential Access):</strong> The OS requests <code>LBA 0, 1, 2, 3…</code>{' '}
                  in one contiguous sweep. Any mechanical head movement or flash command setup happens once, and bytes
                  pour across the bus at full <strong>bandwidth (MB/s or GiB/s)</strong>.
                </li>
                <li>
                  <strong>Bottom red track (Random Access):</strong> Database queries and filesystem metadata jumps hit
                  scattered LBAs (<code>LBA 7 → LBA 1 → LBA 5</code>). Every jump pays the physical device’s{' '}
                  <strong>latency</strong> penalty again, making <strong>IOPS</strong>—not MB/s—the bottleneck.
                </li>
              </ul>
              <p>
                Notice also the units: <code>1 KiB = 1,024 bytes</code>, <code>1 MiB = 1,048,576 bytes</code> (binary
                memory/OS units), whereas storage datasheets often quote decimal <code>MB/s = 10⁶ B/s</code> and{' '}
                <code>GB = 10⁹ B</code>. Keeping latency units crisp (<code>1 s = 1,000 ms = 1,000,000 μs = 10⁹ ns</code>)
                lets you convert instantly between latency and IOPS.
              </p>
            </>
          ),
        },
        {
          id: 'media-physics-primer',
          title: 'Physical Anatomy of the 5 Storage Media Families',
          subtitle: 'What actually moves or switches inside DRAM, Optane SCM, NVMe/SATA SSDs, HDDs, and LTO tape.',
          tag: 'Physical Intuition',
          fragments: 2,
          takeaway:
            'Solid-state media switch electrons in nanoseconds to microseconds with zero moving parts; spinning HDDs and LTO tape rely on physical motors and robot arms, making random access 10,000×–10⁹× slower.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>1. DRAM (DDR5 Main Memory)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Physics:</strong> Tiny capacitors on the CPU memory bus. Overwrites any byte in place in{' '}
                    <strong>~80 ns (0.08 μs)</strong>. <em>Volatile:</em> loses all data the instant power cuts, and
                    costs ~$5/GB.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>2. SCM / Optane (3D XPoint)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Physics:</strong> Storage-Class Memory (SCM) changes material phase/resistance per cell.
                    Non-volatile, overwrites in place in <strong>~10 μs</strong> without erasing large blocks—faster
                    than NAND flash, ~$1.5/GB (Intel discontinued Optane in 2022, though CXL SCM research continues).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>3. NVMe vs. SATA/SAS SSD</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Physics:</strong> Trapped electrons inside <strong>3D NAND flash</strong> chips (non-volatile).
                    No moving parts, but flash cells must be erased in multi-MiB blocks before rewriting!{' '}
                    <strong>NVMe</strong> attaches directly to high-speed PCIe lanes with 64K parallel queues;{' '}
                    <strong>SATA/SAS</strong> funnel through slower serial cables (SATA <strong>NCQ</strong> caps at 32
                    queued commands).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>4. Spinning Hard Disk Drive (7200 RPM HDD)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Physics:</strong> Coated magnetic platters spin at 7,200 revolutions/min while a single
                      mechanical actuator arm swings across tracks. Random 4 KiB access must physically wait{' '}
                      <strong>~8–12 ms</strong> (seek + platter half-rotation), capping random throughput at just{' '}
                      <strong>100–200 IOPS</strong>—yet sequential streaming hits ~250 MB/s at only ~$0.015/GB.
                    </p>
                  </div>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--danger)' }}>5. LTO Magnetic Tape Cartridge</div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                        <strong>Physics:</strong> Hundreds of meters of magnetic tape wound on a plastic cartridge inside
                        a robotic library. A random read requires a robot arm to grab the tape, load it into a drive,
                        and fast-forward to the file offset (<strong>60–90 seconds</strong>!). Once streaming linearly,
                        LTO-9 sustains ~400 MB/s at unbeatable <strong>~$0.005/GB</strong> archival cost.
                      </p>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Understanding <em>why</em> the storage hierarchy spans nine orders of magnitude in latency (from{' '}
                <code>0.08 μs</code> to <code>90 s</code>) starts with physical motion vs. solid-state electrons:
              </p>
              <ul>
                <li>
                  <strong>Why NVMe crushes SATA SSD even using the same NAND chips:</strong> Both store bits in NAND
                  flash, but legacy SATA attaches over a single half-duplex 6 Gbps cable with{' '}
                  <strong>NCQ (Native Command Queueing)</strong> limited to 1 queue of 32 commands (~550 MB/s and ~95K
                  IOPS max). <strong>NVMe (Non-Volatile Memory Express)</strong> speaks directly over 4 PCIe lanes
                  with up to 64K queues × 64K commands per queue, letting all 8–16 flash chips inside the SSD operate
                  simultaneously!
                </li>
                <li>
                  <strong>Why HDDs still dominate cloud cold/warm capacity:</strong> An 18–24 TB spinning disk costs
                  roughly 4×–5× less per gigabyte than enterprise SSDs. As long as workloads stream large sequential
                  blocks (video, backups, object shards) instead of tiny random 4 KiB reads, HDDs remain economically
                  irreplaceable.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'storage-spectrum',
          title: 'The 6-Tier Physical Storage Media Spectrum',
          subtitle: 'Every tier trades 10×–1,000× in random access latency for capacity density and $/GB.',
          tag: 'Hierarchy Overview',
          fragments: 1,
          takeaway:
            'No single medium wins everywhere: DRAM wins latency (~80 ns), NVMe wins random IOPS (~1–2M), HDD wins nearline capacity (~$0.015/GB), and LTO tape wins archival TCO (~$0.005/GB).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StorageSpectrumSvg />
              <Fragment index={1}>
                <MetricChart
                  title="Random 4 KiB Read Throughput (IOPS — Toggle Log₁₀ vs Linear)"
                  defaultScale="log"
                  items={[
                    { label: 'Enterprise NVMe SSD', sublabel: 'PCIe Gen4/5 x4 (16 NAND channels)', value: 1200000, displayValue: '1.2M IOPS', tone: 'accent' },
                    { label: 'Optane / 3D XPoint', sublabel: 'PCIe Gen4 SCM (phase-change)', value: 550000, displayValue: '550K IOPS', tone: 'teal' },
                    { label: 'SATA III SSD', sublabel: 'AHCI 6 Gbps (NCQ depth 32)', value: 95000, displayValue: '95K IOPS', tone: 'ok' },
                    { label: '7200 RPM HDD', sublabel: 'Single mechanical actuator', value: 150, displayValue: '150 IOPS', tone: 'warn' },
                  ]}
                  footnote="Toggle Linear scale above: a single NVMe SSD delivers as many random 4 KiB IOPS as ~8,000 spinning hard disks!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Let’s read the 6-tier spectrum diagram from left to right. Follow the top arrow: as you move right,
                random-access latency slows by roughly <strong>1,000,000,000× (10⁹×)</strong> while cost per gigabyte
                drops by roughly <strong>1,000×</strong>:
              </p>
              <ul>
                <li>
                  <strong>Cards 1–2 (DRAM &amp; Optane SCM):</strong> Byte-addressable or sub-10 μs media. Optane was
                  prized as a write-ahead log (WAL) or cache tier because its low-queue-depth read latency (~10 μs) beat
                  NAND (~60–90 μs).
                </li>
                <li>
                  <strong>Cards 3–4 (NVMe vs. SAS/SATA SSD):</strong> Notice that random 4 KiB IOPS jumps 10×+ from
                  SATA (~95K) to NVMe (~1.2M) purely by removing the serial SATA/AHCI bottleneck and exploiting PCIe
                  parallelism across internal flash dies.
                </li>
                <li>
                  <strong>Cards 5–6 (7200 RPM HDD &amp; LTO-9 Tape):</strong> Look closely at the bottom two numbers of
                  the HDD and LTO cards! Their <em>sequential bandwidth</em> is surprisingly high (250–400 MB/s), yet
                  their <em>4 KiB IOPS</em> collapses to 150 (HDD) or 0.01 (Tape) because mechanical repositioning
                  dominates small random transfers.
                </li>
              </ul>
              <p>
                In the bar chart below, click the <strong>Linear</strong> scale button: on a logarithmic scale the HDD
                bar looks modest, but on a linear scale the 150-IOPS HDD disappears completely next to 1,200,000-IOPS
                NVMe!
              </p>
            </>
          ),
        },
        {
          id: 'iops-bandwidth-worked-math',
          title: 'Worked Math: Unifying IOPS, Block Size & Bandwidth',
          subtitle: 'Calculate on paper why a "260 MB/s" hard drive drops to 0.6 MB/s under random 4 KiB database writes.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Bandwidth (B/s) = IOPS × Block Size (B): a 7200 RPM HDD delivers 260 MB/s only with large sequential I/Os, collapsing to 0.6 MB/s (0.23% of rated bandwidth) at 150 random 4 KiB IOPS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">The Fundamental I/O Accounting Equation</div>
                <MathFormula
                  tex="\text{Bandwidth (B/s)} = \text{IOPS (ops/s)} \times \text{Block Size (B/op)}, \qquad \text{QD=1 IOPS} = \frac{1}{\text{Latency (s)}}"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  <strong>Variables:</strong> <span className="mono">Bandwidth</span> = sustained bytes transferred per
                  second; <span className="mono">IOPS</span> = completed operations per second;{' '}
                  <span className="mono">Block Size</span> = bytes per request (e.g. 4 KiB = 4,096 B, 1 MiB = 1,048,576 B);{' '}
                  <span className="mono">Latency</span> = seconds per individual I/O.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Hand Calculation 1: HDD Random vs. Sequential</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li>
                        <strong>Step 1 (Single random read time):</strong> A 7200 RPM HDD averages ~6.7 ms latency
                        (seek + half-rotation) → <span className="mono">1 / 0.0067 s ≈ 150 IOPS</span>.
                      </li>
                      <li>
                        <strong>Step 2 (Convert 4 KiB IOPS → MB/s):</strong>{' '}
                        <span className="mono">150 IOPS × 4 KiB = 600 KiB/s ≈ 0.61 MB/s</span>!
                      </li>
                      <li>
                        <strong>Step 3 (Compare to 260 MB/s datasheet):</strong>{' '}
                        <span className="mono">0.61 / 260 = 0.23%</span> of advertised bandwidth.
                      </li>
                      <li>
                        <strong>Step 4 (Why 1 MiB sequential wins):</strong> At 1 MiB blocks,{' '}
                        <span className="mono">260 IOPS × 1 MiB ≈ 272 MB/s</span>—amortizing one 6.7 ms seek across
                        256 contiguous 4 KiB blocks!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Hand Calculation 2: SATA vs. NVMe SSD (4 KiB)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li>
                        <strong>SATA III SSD (NCQ QD=32):</strong>{' '}
                        <span className="mono">95,000 IOPS × 4,096 B ≈ 389 MB/s</span> (approaching SATA’s 550 MB/s
                        cable ceiling).
                      </li>
                      <li>
                        <strong>PCIe Gen4 NVMe SSD (QD=64):</strong>{' '}
                        <span className="mono">1,200,000 IOPS × 4,096 B ≈ 4.92 GB/s</span> (vs. ~7 GB/s sequential
                        rating).
                      </li>
                      <li>
                        <strong>Sizing Takeaway:</strong> Never size a database server by sequential GB/s! A random 4 KiB
                        OLTP workload needing 100K IOPS takes <strong>1 NVMe</strong>, <strong>2 SATA SSDs</strong>, or{' '}
                        <strong>~667 spinning HDDs</strong>.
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
                Work through the two boxes side-by-side with a calculator to lock in how <strong>Block Size</strong>{' '}
                bridges IOPS and MB/s:
              </p>
              <ol>
                <li>
                  For an HDD doing random 4 KiB reads, each operation takes roughly <code>6.7 ms</code> (<code>0.0067 s</code>)
                  because the mechanical head must move to a new track and wait for the platter sector to spin under it.
                  That yields <code>1 / 0.0067 = 150 ops/sec</code>. Multiplying{' '}
                  <code>150 × 4,096 bytes = 614,400 B/s ≈ 0.61 MB/s</code>.
                </li>
                <li>
                  On the exact same HDD, reading 1 MiB (<code>256 × 4 KiB</code>) sequentially takes only ~4 ms of platter
                  streaming after one initial seek, hitting the full <code>260 MB/s</code> rating. This massive
                  300×–400× gap between random and sequential HDD throughput is why log-structured engines, write-ahead
                  logs (WAL), and RAID stripes batch small writes into large sequential I/Os.
                </li>
              </ol>
              <Callout kind="invariant" title="The Fundamental I/O Accounting Law">
                Always ask two questions when someone quotes storage speed: <em>&ldquo;At what block size?&rdquo;</em>{' '}
                and <em>&ldquo;Random or sequential, at what Queue Depth?&rdquo;</em> Without those three numbers, a
                MB/s or IOPS claim is meaningless.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'littles-law-queueing',
      number: '1.1.2',
      title: 'Little’s Law, Queue Depth & The Tail-Latency Knee',
      depth: 'mechanism',
      summary:
        'Understand why Queue Depth=1 starves NVMe parallelism, derive Little’s Law and the M/G/1 Pollaczek–Khinchine tail-latency knee, and trace concrete QD=1 vs. QD=32 vs. QD=512 numbers.',
      terms: ['Little’s Law', 'Queue Depth', 'M/G/1', 'Pollaczek–Khinchine', 'Tail Latency', 'Service Time', 'p99'],
      slides: [
        {
          id: 'queue-depth-intuition',
          title: 'The Concurrency Paradox: Why QD=1 Starves NVMe & QD=512 Explodes p99',
          subtitle: 'One synchronous thread leaves 98% of an NVMe drive idle—yet too many concurrent threads ruin latency.',
          tag: 'Problem & Primer',
          fragments: 2,
          takeaway:
            'Queue Depth (L) controls concurrency: too small (QD=1) under-utilizes parallel flash chips; too large (QD=512) piles requests into a backlog that inflates tail latency without adding IOPS.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">The Paradox in Plain English</div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Suppose your NVMe SSD is rated for <strong>1,000,000 IOPS</strong> and takes{' '}
                    <strong>80 μs</strong> to read one 4 KiB block from a NAND flash die.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>At QD=1 (1 thread waiting synchronously):</strong> Send 1 read → wait 80 μs → repeat.
                      You only finish <span className="mono">1 / 0.00008 s = 12,500 IOPS</span>! All 15 other internal
                      flash channels sit 100% idle.
                    </li>
                    <li>
                      <strong>At QD=32–64:</strong> You keep 32–64 requests in flight at once, feeding all internal
                      flash dies concurrently → IOPS shoots up near 400K–1M!
                    </li>
                    <li>
                      <strong>At QD=512:</strong> Every flash die is already 100% busy, so extra requests just sit
                      waiting in line—IOPS stays flat while latency climbs 10×–20×!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Queueing Vocabulary (Defined Before Formulas)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Queue Depth (<span className="mono">L</span>):</strong> Average number of I/O requests
                      currently inside the drive (either waiting in queue or actively executing on media).
                    </li>
                    <li>
                      <strong>Throughput (<span className="mono">λ</span>):</strong> Rate of requests entering and
                      completing per second (IOPS).
                    </li>
                    <li>
                      <strong>Service Time (<span className="mono">S = 1/μ</span>):</strong> Pure hardware execution
                      time once a flash die or disk head begins serving your request (excluding wait time).
                    </li>
                    <li>
                      <strong>Queue Wait (<span className="mono">W_q</span>) &amp; Total Latency (<span className="mono">W = S + W_q</span>):</strong>{' '}
                      Time spent stuck behind other requests plus service time.
                    </li>
                    <li>
                      <strong>Utilization (<span className="mono">ρ</span>) &amp; <span className="mono">p99</span>:</strong>{' '}
                      Fraction of time hardware is busy (<span className="mono">0 ≤ ρ &lt; 1</span>);{' '}
                      <strong>p99</strong> is the 99th-percentile latency (1 in 100 requests is slower than this).
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every storage performance puzzle boils down to separating <strong>media parallelism</strong> from{' '}
                <strong>queueing backlog</strong>. Inside an enterprise NVMe SSD sit 8 to 32 independent flash chips
                (dies/channels) connected to a multi-core controller. If your program submits only one read at a time (
                <code>QD = 1</code>), only one die works while the other 15 sit idle—so Little’s Law mathematically
                caps a single synchronous thread at <code>1 / 80 μs = 12,500 IOPS</code>, no matter how expensive the SSD
                is!
              </p>
              <p>
                Conversely, submitting 512 requests at once does <em>not</em> make flash dies read faster. Once all
                internal channels are saturated, the excess 450 requests simply form a traffic jam inside the SSD’s
                submission queue, inflating <code>W_q</code> (queue wait time) and destroying <code>p99</code> tail
                latency.
              </p>
            </>
          ),
        },
        {
          id: 'littles-law-derivation',
          title: 'Little’s Law & The Queue-Depth vs. Latency Knee',
          subtitle: 'Why pushing queue depth past parallelism saturation turns extra concurrency purely into p99 wait time.',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway:
            'Drive concurrency just deep enough to saturate parallel internal channels (NVMe QD=32–64); beyond ρ ≈ 0.70–0.85, Little’s Law and M/G/1 queueing turn extra queue depth purely into latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TailLatencyKneeSvg />
              <Fragment index={1}>
                <Derivation
                  title="From Little's Law to the M/G/1 Tail-Latency Knee"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Little’s Law (Exact for any stable G/G/k queue)',
                      tex: 'L = \\lambda \\cdot W \\implies \\lambda = \\frac{L}{W} \\text{ and } W = \\frac{L}{\\lambda}',
                      note: 'Variables: L = average in-flight queue depth, λ = achieved IOPS, W = mean end-to-end latency. Valid for ANY arrival or service distribution in steady state!',
                    },
                    {
                      label: '2. Splitting Latency into Media Service + Queue Wait',
                      tex: 'W = S + W_q = \\frac{1}{\\mu} + W_q',
                      note: 'Variables: S = 1/μ is intrinsic media service time (μ = single-channel service rate), W_q = time spent waiting behind earlier requests. Before saturation, W_q ≈ 0 so raising L increases λ linearly.',
                    },
                    {
                      label: '3. Pollaczek–Khinchine M/G/1 Expected Queue Wait',
                      tex: 'W_q = \\frac{\\rho}{1 - \\rho} \\cdot \\frac{1 + C_s^2}{2\\mu}, \\qquad \\rho = \\frac{\\lambda}{c \\cdot \\mu}',
                      note: 'Variables: ρ = device utilization (0 ≤ ρ < 1), c = parallel channels, C_s² = variance/mean² of service time. As ρ → 1, the 1/(1−ρ) pole explodes! High variance C_s² (HDD seeks or SSD garbage-collection stalls) multiplies wait time.',
                    },
                    {
                      label: '4. Parallelism Saturation Sweet Spot',
                      tex: 'L_{\\text{knee}} \\approx c_{\\text{parallel}} \\cdot (1 + \\text{pipeline}), \\quad \\text{NVMe: } 32\\text{–}64,\\; \\text{HDD: } 1\\text{–}4',
                      note: 'An NVMe SSD has 16+ flash dies + PCIe pipelining, needing QD=32–64 to hit peak IOPS. An HDD has 1 mechanical actuator, so QD>4–8 mostly adds latency.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk carefully through the chart above from left to right:
              </p>
              <ol>
                <li>
                  <strong>Left slope (<code>QD=1</code> to <code>QD=32</code>):</strong> Look at the blue{' '}
                  <strong>Throughput (IOPS)</strong> curve rising steeply while the red <strong>Latency (W)</strong>{' '}
                  curve stays nearly flat near the bottom. Here <code>W_q ≈ 0</code> because there are enough idle flash
                  dies for every arriving request.
                </li>
                <li>
                  <strong>Green dots at <code>QD=32–64</code> (Sweet Spot, <code>ρ ≈ 0.70</code>):</strong> Internal
                  flash channels are now saturated. You get ~95% of peak IOPS while latency has barely moved.
                </li>
                <li>
                  <strong>Red shaded zone past <code>QD=64</code> (The Queueing Knee):</strong> Look at what happens
                  beyond the vertical dashed line: the blue throughput curve is completely flat (<code>λ = λ_max</code>),
                  while the red <code>p99</code> curve shoots almost vertically upward!
                </li>
              </ol>
              <p>
                The <strong>M/G/1 Pollaczek–Khinchine formula</strong> explains <em>why</em> the red curve bends into a
                sharp knee: the <code>ρ / (1 − ρ)</code> term doubles queue wait going from <code>ρ = 0.50</code> (ratio
                1) to <code>ρ = 0.67</code> (ratio 2), and leaps to <strong>19×</strong> at <code>ρ = 0.95</code>! And if
                service time has high variance <code>C_s²</code> (like background SSD garbage collection or random HDD
                seeks), a single slow request holds up the entire queue behind it.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Proof for the Queuing Formula: L = λW',
              authors: 'John D. C. Little',
              venue: 'Operations Research',
              year: 1961,
            },
            {
              label: 'The Tail at Scale',
              authors: 'Jeffrey Dean & Luiz André Barroso',
              venue: 'Communications of the ACM',
              year: 2013,
            },
          ],
        },
        {
          id: 'littles-law-worked-example',
          title: 'Worked Numbers: QD=1 vs. QD=32 vs. QD=512 & Production Pacing',
          subtitle: 'Trace exact IOPS and latency numbers by hand, and see how production engines enforce a concurrency ceiling.',
          tag: 'Worked Trace & SOTA',
          fragments: 2,
          takeaway:
            'Moving from QD=32 to QD=512 on a saturated 385K-IOPS SSD barely changes throughput (+1.3%) while multiplying latency ~16×; production schedulers cap utilization near ρ ≤ 0.70.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Hand-Traceable Example: 16-Channel NVMe SSD (Intrinsic Service Time S = 80 μs)
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.81rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Operating Point</th>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Queue Depth (L)</th>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Achieved IOPS (λ)</th>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Mean Latency (W = L / λ)</th>
                      <th style={{ padding: '0.45rem 0.5rem' }}>What Hardware Is Doing</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.45rem 0.5rem' }}><strong>Under-queued</strong></td>
                      <td style={{ padding: '0.45rem 0.5rem' }} className="mono">1</td>
                      <td style={{ padding: '0.45rem 0.5rem' }} className="mono">12,500 IOPS</td>
                      <td style={{ padding: '0.45rem 0.5rem' }} className="mono">80 μs (W_q = 0)</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>1 NAND channel active, 15 idle (94% wasted)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--ok-soft)' }}>
                      <td style={{ padding: '0.45rem 0.5rem', color: 'var(--ok)' }}><strong>Sweet Spot</strong></td>
                      <td style={{ padding: '0.45rem 0.5rem' }} className="mono">32</td>
                      <td style={{ padding: '0.45rem 0.5rem' }} className="mono">380,000 IOPS</td>
                      <td style={{ padding: '0.45rem 0.5rem' }} className="mono">84 μs (p99 = 140 μs)</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>All 16 channels pipelined; minimal queue wait</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.45rem 0.5rem', color: 'var(--danger)' }}><strong>Over-queued</strong></td>
                      <td style={{ padding: '0.45rem 0.5rem' }} className="mono">512</td>
                      <td style={{ padding: '0.45rem 0.5rem' }} className="mono">385,000 IOPS</td>
                      <td style={{ padding: '0.45rem 0.5rem' }} className="mono">1,330 μs (p99 = 2,400 μs)</td>
                      <td style={{ padding: '0.45rem 0.5rem' }}>Media saturated! ~480 I/Os stuck waiting in queue</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Verify the Over-Queued Math By Hand</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      At <span className="mono">L = 512</span> and saturated <span className="mono">λ_max = 385,000 IOPS</span>:{' '}
                      <span className="mono">W = 512 / 385,000 = 0.00133 s = 1,330 μs</span>. Subtracting the 80 μs media
                      service time leaves <strong>1,250 μs pure queue wait</strong>—16× slower than QD=32 for only 1.3%
                      extra IOPS!
                    </p>
                  </div>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ minWidth: 0 }}>
                      <div className="panel-box-title">Production Pacing &amp; QoS Diagnostics</div>
                      <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                        Verify live queueing with <span className="mono">iostat -xz 1</span>: watch{' '}
                        <span className="mono">aqu-sz</span> (average queue depth <em>L</em>) vs.{' '}
                        <span className="mono">await</span> (total latency <em>W</em>). Production engines (Linux{' '}
                        <span className="mono">blk-iolatency</span>, RocksDB rate limiters, Ceph mClock) cap background
                        compaction/scrubbing below the knee (<span className="mono">ρ ≤ 0.70</span>) to shield
                        foreground <code>p99</code>.
                      </p>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly Little’s Law lets you diagnose an overloaded disk on a live server using{' '}
                <code>iostat -xz 1</code>:
              </p>
              <ul>
                <li>
                  <strong>If <code>aqu-sz</code> (L) jumps from 32 to 512</strong> while <code>r/s + w/s</code> (λ)
                  barely budges, your application or background compaction has pushed past the queueing knee. You cannot
                  fix this by adding more worker threads—more threads just raise <code>L</code> and worsen{' '}
                  <code>await</code>!
                </li>
              </ul>
              <Callout kind="production" title="Token-Bucket & I/O Scheduler Pacing">
                High-scale storage engines (RocksDB <code>RateLimiter</code>, Ceph mClock QoS, Linux{' '}
                <code>blk-iolatency</code> cgroups) deliberately throttle background writes/scrubs so total device
                utilization stays near <code>ρ ≤ 0.70</code>, keeping foreground read <code>p99</code> flat.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-littles-law-knee',
          title: 'Retrieval Check: Little’s Law & NVMe Queue-Depth Knee',
          subtitle: 'Diagnose throughput plateau vs. p99 latency explosion using L = λW.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An enterprise PCIe Gen4 NVMe SSD has 16 internal NAND channels and an intrinsic 4 KiB random read service time of 80 μs. At QD=1, fio (flexible I/O tester) reports 12,500 IOPS (p99 = 95 μs). At QD=32, fio reports 380,000 IOPS (p99 = 140 μs). The SRE then raises QD to 512 and observes 385,000 IOPS with p99 = 2,400 μs."
              prompt="What best explains the jump from QD=32 to QD=512?"
              options={[
                {
                  id: 'a',
                  label: 'PCIe Gen4 x4 ran out of electrical bandwidth at 385K × 4 KiB = 1.54 GB/s',
                  detail: 'PCIe Gen4 x4 maxes out at 1.5 GB/s',
                },
                {
                  id: 'b',
                  label: 'Internal flash channel parallelism saturated near QD=32–64; by Little’s Law (W = L / λ), pushing L to 512 with fixed λ_max converts excess concurrency directly into queueing wait time',
                  detail: '16× increase in L at flat λ forces ~16× increase in mean latency W',
                },
                {
                  id: 'c',
                  label: 'The SSD switched from NVMe to legacy SATA AHCI emulation above QD=32',
                  detail: 'NVMe queues lock down to 32 entries after saturation',
                },
                {
                  id: 'd',
                  label: 'The kernel page cache began throttling read() syscalls via dirty writeback',
                  detail: 'O_DIRECT reads trigger pdflush background writeback',
                },
              ]}
              correctId="b"
              explanation="At QD=1, Little's Law bounds λ ≤ 1 / 80 μs = 12,500 IOPS because only one NAND die is active at a time. At QD=32, the SSD's internal channels/dies saturate near 380K IOPS (note 385K × 4 KiB ≈ 1.58 GB/s, well below PCIe Gen4 x4's ~7 GB/s bus ceiling). Raising QD 16× from 32 to 512 barely changes λ (380K → 385K), so by Little's Law W = L / λ_max, average latency must rise ~16× (plus tail variance from M/G/1 queueing), exploding p99 to 2.4 ms."
            />
          ),
          terms: ['Little’s Law', 'Queue Depth', 'NVMe Parallelism', 'Queueing Knee'],
          notes: (
            <p>
              Always separate <strong>bus ceiling</strong> (~7 GB/s on PCIe Gen4 x4),{' '}
              <strong>media parallelism saturation</strong> (die-level IOPS cap), and{' '}
              <strong>queueing wait</strong> (Little’s Law <code>W = L / λ</code>). Even when bandwidth looks nowhere
              near saturated (1.58 GB/s vs. 7 GB/s), small-block IOPS can still hit the device’s internal die/controller
              knee.
            </p>
          ),
        },
      ],
    },
  ],
};
