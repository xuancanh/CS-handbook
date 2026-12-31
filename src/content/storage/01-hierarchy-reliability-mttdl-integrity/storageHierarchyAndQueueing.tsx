import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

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
    'Why random 4 KiB IOPS differs by 10,000× across NVMe, SAS/SATA, Optane, HDD, and LTO tape, and how Little’s Law governs the queue-depth tail-latency knee.',
  status: 'ready',
  sections: [
    {
      id: 'hierarchy-metrics',
      number: '1.1.1',
      title: 'The Storage Performance Hierarchy & Bandwidth vs. IOPS',
      depth: 'concept',
      summary:
        'Map the 9-order-of-magnitude latency gap from DRAM to magnetic tape and convert between IOPS and MB/s using block size.',
      terms: ['IOPS', 'Sequential Throughput', 'Random 4 KiB', 'NVMe', 'Optane SCM', 'LTO Tape'],
      slides: [
        {
          id: 'storage-spectrum',
          title: 'The Physical Storage Media Spectrum',
          subtitle: 'Every storage tier trades 10×–1000× in latency for density and $/GB.',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'No single medium dominates: DRAM wins latency (~80 ns), NVMe wins random IOPS (~1M), HDD wins nearline capacity (~$0.015/GB), and LTO tape wins cold archival TCO (~$0.005/GB).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StorageSpectrumSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <MetricChart
                    title="Random 4 KiB Read Throughput (IOPS, Log₁₀ vs Linear)"
                    defaultScale="log"
                    items={[
                      { label: 'Optane / 3D XPoint', sublabel: 'PCIe Gen4 SCM', value: 550000, displayValue: '550K IOPS', tone: 'teal' },
                      { label: 'Enterprise NVMe SSD', sublabel: 'PCIe Gen4/5 x4', value: 1200000, displayValue: '1.2M IOPS', tone: 'accent' },
                      { label: 'SATA III SSD', sublabel: 'AHCI 6 Gbps', value: 95000, displayValue: '95K IOPS', tone: 'ok' },
                      { label: '7200 RPM HDD', sublabel: 'CMR Nearline', value: 150, displayValue: '150 IOPS', tone: 'warn' },
                    ]}
                    footnote="Toggle Linear scale to see why a single NVMe SSD delivers as many random IOPS as ~8,000 spinning hard disks."
                  />
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title">Why Block Size Unifies IOPS &amp; MB/s</div>
                    <MathFormula tex="\text{Bandwidth (B/s)} = \text{IOPS} \times \text{Block Size (B)}" display />
                    <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>7200 RPM HDD random 4 KiB:</strong>{' '}
                        <span className="mono">150 IOPS × 4 KiB = 0.6 MB/s</span> — only <strong>0.23%</strong> of its 260 MB/s sequential rating!
                      </li>
                      <li>
                        <strong>SATA SSD random 4 KiB:</strong>{' '}
                        <span className="mono">95,000 × 4 KiB = 389 MB/s</span> (approaching the 550 MB/s SATA bus ceiling).
                      </li>
                      <li>
                        <strong>PCIe Gen4 NVMe random 4 KiB:</strong>{' '}
                        <span className="mono">1,200,000 × 4 KiB = 4.9 GB/s</span> (close to 7 GB/s sequential).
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
                Storage systems engineers never quote &ldquo;speed&rdquo; with a single number because{' '}
                <strong>sequential streaming bandwidth (MB/s or GB/s)</strong> and{' '}
                <strong>random small-block I/O operations per second (IOPS)</strong> are governed by completely
                different physical bottlenecks:
              </p>
              <ul>
                <li>
                  <strong>DRAM &amp; Storage-Class Memory (SCM / 3D XPoint):</strong> Byte-addressable over the memory
                  bus or low-latency PCIe. Optane achieved ~10 μs reads because phase-change memory cells overwrite
                  in-place without NAND block erase or page-program delays.
                </li>
                <li>
                  <strong>NVMe SSDs:</strong> Speak directly over PCIe lanes with 64K queues × 64K commands per queue.
                  Internal flash channels (8–16 parallel dies) deliver ~1–2M random 4 KiB IOPS, bottlenecked by
                  controller CPU and flash read sensing (~50–80 μs).
                </li>
                <li>
                  <strong>SAS/SATA SSDs:</strong> Constrained by legacy HBA serialization and narrower protocol queues
                  (SATA NCQ caps at 32 in-flight commands on a single queue, capping IOPS near ~95K).
                </li>
                <li>
                  <strong>HDD &amp; LTO Tape:</strong> Governed by mechanical motion (milliseconds to seek/rotate a
                  head on HDD; tens of seconds for a robot arm to mount and shuttle a tape cartridge).
                </li>
              </ul>
              <Callout kind="invariant" title="The Fundamental I/O Accounting Law">
                Always convert between IOPS and MB/s via <code>Throughput = IOPS × RequestSize</code>. When an HDD
                advertises &ldquo;260 MB/s,&rdquo; that assumes huge contiguous 1 MiB+ reads where seek time is
                amortized. Under random 4 KiB database writes, the exact same drive delivers less than 1 MB/s.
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
        'Derive how queue depth drives concurrency up to device parallelism saturation, and why crossing the utilization knee destroys p99 latency.',
      terms: ['Little’s Law', 'Queue Depth', 'M/G/1', 'Pollaczek–Khinchine', 'Tail Latency', 'Service Time'],
      slides: [
        {
          id: 'littles-law-derivation',
          title: 'Little’s Law & The Queue-Depth vs. Latency Knee',
          subtitle: 'Why pushing queue depth from 32 to 256 adds zero IOPS while multiplying p99 latency 10×.',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway:
            'Drive concurrency just deep enough to saturate parallel internal channels (NVMe QD=32–64); beyond ρ ≈ 0.70–0.85, Little’s Law turns extra queue depth purely into queueing wait time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TailLatencyKneeSvg />
              <Fragment index={1}>
                <Derivation
                  title="From Little's Law to the M/G/1 Tail-Latency Knee"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Little’s Law (Exact for any stable G/G/k queue)',
                      tex: 'L = \\lambda \\cdot W',
                      note: 'Average in-flight I/Os (queue depth L) equals achieved IOPS (λ) times mean end-to-end latency (W). Rearranging gives λ = L / W.',
                    },
                    {
                      label: 'Decomposing Latency into Service + Queue Wait',
                      tex: 'W = S + W_q = \\frac{1}{\\mu} + W_q',
                      note: 'Before internal channels saturate, extra queue depth L increases λ linearly while W ≈ S stays flat. Once utilization ρ = λ / (c·μ) approaches 1, requests wait in the device queue.',
                    },
                    {
                      label: 'Pollaczek–Khinchine M/G/1 Expected Wait',
                      tex: 'W_q = \\frac{\\rho}{1 - \\rho} \\cdot \\frac{1 + C_s^2}{2\\mu}',
                      note: 'As ρ → 1, the 1/(1 - ρ) pole explodes! Furthermore, high service-time variance C_s² (e.g., HDD seeks or SSD GC stalls) amplifies queue wait dramatically.',
                    },
                    {
                      label: 'NVMe vs. SATA/HDD Concurrency Budget',
                      tex: 'L_{\\text{knee}} \\approx c_{\\text{parallel}} \\cdot (1 + \\text{overhead}), \\quad \\text{NVMe: } 32\\text{–}64,\\; \\text{HDD: } 1\\text{–}4',
                      note: 'An NVMe SSD has 16+ flash dies + pipelined PCIe DMA, needing QD=32–64 to hit peak IOPS. An HDD has 1 actuator, so QD>8 rarely helps random reads and ruins latency.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic production outage pattern happens when application engineers crank up worker threads or{' '}
                <code>iodepth</code> expecting linear throughput scaling, only to watch <code>p99</code> latency leap
                from 150 μs to 15 ms:
              </p>
              <ul>
                <li>
                  <strong>Under-queued (QD = 1 on NVMe):</strong> If a single synchronous thread waits 70 μs per 4 KiB
                  read, Little’s Law caps throughput at{' '}
                  <code>λ = 1 / 0.000070 s ≈ 14,285 IOPS</code>—leaving 98% of a 1M-IOPS NVMe drive idle!
                </li>
                <li>
                  <strong>Parallelism-matched (QD = 32–64 across channels):</strong> Keeping all 16–32 NAND dies busy
                  lifts λ near peak (~1M IOPS) while queueing wait <em>W_q</em> remains small.
                </li>
                <li>
                  <strong>Over-queued past the knee (QD = 512):</strong> Hardware is already at ρ ≈ 1.0. By Little’s
                  Law, <code>W = L / λ_max</code>: doubling queue depth from 256 to 512 simply doubles average
                  latency (and worsens <code>p99.9</code> due to burst arrivals and background garbage collection).
                </li>
              </ul>
              <Callout kind="production" title="Token-Bucket & I/O Scheduler Pacing">
                High-scale storage engines (RocksDB rate limiters, Ceph mClock QoS, Linux <code>blk-iolatency</code>{' '}
                cgroups) cap in-flight queue depth near the device’s latency knee (typically keeping utilization ρ ≤ 0.70
                for latency-critical foreground reads) rather than flooding NVMe submission queues.
              </Callout>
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
          id: 'check-littles-law-knee',
          title: 'Retrieval Check: Little’s Law & NVMe Queue-Depth Knee',
          subtitle: 'Diagnose throughput plateau vs. p99 latency explosion using L = λW.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An enterprise PCIe Gen4 NVMe SSD has 16 internal NAND channels and an intrinsic 4 KiB random read service time of 80 μs. At QD=1, fio reports 12,500 IOPS (p99 = 95 μs). At QD=32, fio reports 380,000 IOPS (p99 = 140 μs). The SRE then raises QD to 512 and observes 385,000 IOPS with p99 = 2,400 μs."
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
              <strong>queueing wait</strong> (Little’s Law <code>W = L / λ</code>).
            </p>
          ),
        },
      ],
    },
  ],
};
