import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';

function BioToNvmeDoorbellSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Block I/O hardware path from struct bio to coalesced struct request, Host DRAM NVMe Submission and Completion Queue rings, PCIe MMIO Tail Doorbell write, SSD DMA, and per-core MSI-X interrupt completion"
    >
      <defs>
        <marker id="bioArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bioArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="bioArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Stage 1: struct bio */}
      <rect x="14" y="16" width="168" height="170" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="98" y="36" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. struct bio
      </text>
      <text x="98" y="51" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        FS / Page Cache I/O unit
      </text>
      <rect x="26" y="62" width="144" height="84" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="35" y="79" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">op   : READ / WRITE</text>
      <text x="35" y="96" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">LBA  : sector #8000</text>
      <text x="35" y="113" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">bvec : [PFN0, PFN1]</text>
      <text x="35" y="130" fontSize="8.2" fill="var(--text-muted)">(scatter-gather RAM)</text>
      <text x="98" y="166" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Describes ONE I/O span
      </text>

      {/* Stage 2: struct request */}
      <rect x="206" y="16" width="166" height="170" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="289" y="36" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        2. struct request
      </text>
      <text x="289" y="51" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Block-layer driver cmd
      </text>
      <rect x="218" y="62" width="142" height="84" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="289" y="80" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        tag = #42
      </text>
      <text x="289" y="98" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Merged: bio₀ + bio₁
      </text>
      <text x="289" y="115" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Contiguous 128 KiB
      </text>
      <text x="289" y="132" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Ready for NVMe driver
      </text>
      <text x="289" y="166" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        1+ merged bios → 1 cmd
      </text>

      {/* Stage 3: Host DRAM NVMe SQ/CQ Rings */}
      <rect x="396" y="16" width="214" height="170" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="503" y="36" textAnchor="middle" fontSize="10.3" fontWeight="700" fill="var(--text)">
        3. Host DRAM Ring Buffers
      </text>
      <text x="503" y="51" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        NVMe Queue Pair (64 B SQE / 16 B CQE)
      </text>

      {/* SQ Ring */}
      <rect x="410" y="62" width="186" height="46" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="503" y="79" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Submission Queue (SQ)
      </text>
      <text x="503" y="96" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        [cmd#40][cmd#41][cmd#42 ← Tail]
      </text>

      {/* CQ Ring */}
      <rect x="410" y="122" width="186" height="46" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="503" y="139" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Completion Queue (CQ)
      </text>
      <text x="503" y="156" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        [tag#42 OK ✓] ← SSD writes CQE
      </text>

      {/* Stage 4: NVMe Controller over PCIe */}
      <rect x="646" y="16" width="180" height="170" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="736" y="36" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        4. PCIe NVMe SSD
      </text>
      <text x="736" y="51" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Direct PCIe Bus Master
      </text>
      <rect x="658" y="62" width="156" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="736" y="80" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        MMIO Tail Doorbell
      </text>
      <text x="736" y="96" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        CPU writes new SQ tail
      </text>
      <rect x="658" y="118" width="156" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="736" y="136" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        DMA Fetch + NAND I/O
      </text>
      <text x="736" y="152" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Posts CQE → fires per-core
      </text>
      <text x="736" y="164" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        MSI-X Interrupt Vector!
      </text>

      {/* Inter-stage arrows */}
      <line x1="182" y1="100" x2="203" y2="100" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bioArrowAccent)" />
      <line x1="372" y1="85" x2="407" y2="85" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bioArrowAccent)" />
      <line x1="596" y1="84" x2="655" y2="84" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#bioArrowWarn)" />
      <text x="626" y="75" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        MMIO
      </text>
      <line x1="658" y1="145" x2="599" y2="145" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#bioArrowOk)" />
      <text x="628" y="160" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        MSI-X
      </text>

      {/* Bottom Summary Strip */}
      <rect x="14" y="200" width="812" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="220" fontSize="9.2" fill="var(--text)">
        • <tspan fontWeight="700" fill="var(--warn)">PCIe MMIO (Memory-Mapped I/O):</tspan> Uncached write to a hardware register (~0.5–1 µs) ringing the SSD’s doorbell.
      </text>
      <text x="28" y="239" fontSize="9.2" fill="var(--text)">
        • <tspan fontWeight="700" fill="var(--ok)">MSI-X (Message Signaled Interrupt-Extended):</tspan> Routes each queue’s completion IRQ straight to the submitting CPU (or zero-IRQ polling in Ch. 7 <tspan fontFamily="var(--font-mono)">io_uring IOPOLL</tspan>).
      </text>
    </svg>
  );
}

function KyberKneeCurveSvg() {
  return (
    <svg
      viewBox="0 0 840 132"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Little's Law Latency versus Queue Depth curve showing throughput saturating at the knee while Read p99 latency spikes linearly beyond it, and how kyber shrinks async write tokens at the knee"
    >
      <rect x="14" y="6" width="812" height="120" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="28" y="24" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Why kyber Exists — Little’s Law (Latency = Queue Depth ÷ Throughput): Keeping NVMe at the Knee!
      </text>

      {/* Axes */}
      <line x1="62" y1="104" x2="500" y2="104" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="62" y1="104" x2="62" y2="34" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="280" y="119" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        NVMe In-Flight Queue Depth (QD: 1 → 32 → 256)
      </text>
      <text x="24" y="72" textAnchor="middle" fontSize="8" fill="var(--text-muted)" transform="rotate(-90 24 72)">
        IOPS / Lat
      </text>

      {/* Knee vertical dashed line */}
      <line x1="258" y1="36" x2="258" y2="104" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      <rect x="206" y="34" width="104" height="17" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="258" y="46" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        kyber Knee (QD≈32)
      </text>

      {/* Throughput curve (green — rises then plateaus) */}
      <path d="M 64 100 C 125 66, 185 56, 258 56 L 492 56" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="415" y="51" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Throughput plateaus
      </text>

      {/* Read p99 Latency curve (danger — flat then shoots up!) */}
      <path d="M 64 98 L 258 94 C 320 91, 395 66, 492 36" fill="none" stroke="var(--danger)" strokeWidth="2.4" />
      <text x="405" y="84" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Read p99 spikes!
      </text>

      {/* Right explanation box */}
      <rect x="524" y="34" width="288" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="536" y="52" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        How kyber Protects Read p99:
      </text>
      <text x="536" y="68" fontSize="8.2" fill="var(--text-secondary)">
        • Past QD≈32, extra queued writes add <tspan fontWeight="700">0% IOPS</tspan>
      </text>
      <text x="536" y="83" fontSize="8.2" fill="var(--text-secondary)">
        • Yet they inflate read tail latency linearly!
      </text>
      <text x="536" y="100" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        → kyber shrinks write tokens when lat &gt; 2 ms ✓
      </text>
    </svg>
  );
}

function BlkMqArchitectureSvg() {
  const cols = [
    { x: 26, cx: 116, cpu: 'CPU 0', idx: '0', numa: 'NUMA 0', tone: 'accent', note: 'Front/Back Merge' },
    { x: 222, cx: 312, cpu: 'CPU 1', idx: '1', numa: 'NUMA 0', tone: 'accent', note: 'Coalesced 128 KiB' },
    { x: 418, cx: 508, cpu: 'CPU 2', idx: '2', numa: 'NUMA 1', tone: 'purple', note: 'NUMA-Local DRAM' },
    { x: 634, cx: 724, cpu: 'CPU 63', idx: '63', numa: 'NUMA 1', tone: 'purple', note: 'NUMA-Local DRAM' },
  ] as const;

  return (
    <svg
      viewBox="0 0 840 350"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linux blk-mq two-level multi-queue architecture mapping per-CPU lockless software staging queues (blk_mq_ctx) with blk_plug merging to NVMe hardware dispatch queues (blk_mq_hw_ctx) and 1:1 MSI-X interrupt vectors"
    >
      <defs>
        <marker id="blkmqArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="blkmqArrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="blkmqArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Tier 1: Per-CPU Lockless Software Staging Queues */}
      <rect x="14" y="10" width="812" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="26" y="28" fontSize="10.2" fontWeight="700" fill="var(--text)">
        LEVEL 1 · blk-mq (Block Multi-Queue) Per-CPU Queues (blk_mq_ctx) + blk_plug Coalescing
      </text>
      <text x="814" y="28" textAnchor="end" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        submit ↓ · MSI-X completion ↑
      </text>

      {cols.map((c) => {
        const stroke = c.tone === 'accent' ? 'var(--accent)' : 'var(--purple)';
        const fill = c.tone === 'accent' ? 'var(--accent-soft)' : 'var(--purple-soft)';
        return (
          <g key={c.cpu}>
            <rect x={c.x} y="36" width="180" height="60" rx="6" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <text x={c.cx} y="53" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill={stroke}>
              {c.cpu} → blk_mq_ctx[{c.idx}]
            </text>
            <text x={c.cx} y="69" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
              blk_plug · {c.note}
            </text>
            <text x={c.cx} y="85" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
              {c.numa} · Zero cross-core lock
            </text>
          </g>
        );
      })}
      <text x="616" y="71" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-muted)">
        ···
      </text>

      {/* Middle Bridge: Mapping, sbitmap tags, optional scheduler & cgroup v2 */}
      <rect x="14" y="126" width="812" height="46" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="420" y="145" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        CPU-to-HW Queue Map · Scalable sbitmap Tag Allocator · Optional Scheduler (none / kyber / mq-deadline / bfq)
      </text>
      <text x="420" y="162" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        cgroup v2 QoS hook (io.latency / io.weight / io.max) · Doorbell batching amortizes PCIe MMIO writes
      </text>

      {/* Tier 2: Hardware Dispatch Queues */}
      <rect x="14" y="192" width="812" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="210" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        LEVEL 2 · Hardware Dispatch Queues (blk_mq_hw_ctx) — Mapped 1:1 to NVMe SQ/CQ Rings &amp; MSI-X IRQ Vectors
      </text>

      {cols.map((c) => (
        <g key={`hw-${c.idx}`}>
          <rect x={c.x} y="218" width="180" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
          <text x={c.cx} y="235" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            hw_ctx[{c.idx}] ↔ SQ{c.idx} / CQ{c.idx}
          </text>
          <text x={c.cx} y="251" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
            MSI-X IRQ #{c.idx} → {c.cpu} ✓
          </text>
        </g>
      ))}
      <text x="616" y="244" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ok)">
        ···
      </text>

      {/* Tier 3: NVMe Hardware Controller */}
      <rect x="14" y="290" width="812" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="420" y="310" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        NVMe PCIe Gen4/Gen5 SSD Controller (Up to 64K Queue Pairs · 1M–3M+ IOPS)
      </text>
      <text x="420" y="327" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Direct DMA to/from NUMA-local DRAM · Local MSI-X IRQ (or io_uring IOPOLL zero-IRQ polling)
      </text>

      {/* Connecting Arrows between tiers */}
      {cols.map((c) => {
        const downColor = c.tone === 'accent' ? 'var(--accent)' : 'var(--purple)';
        const downMarker = c.tone === 'accent' ? 'url(#blkmqArrowAccent)' : 'url(#blkmqArrowPurple)';
        return (
          <g key={`arrows-${c.idx}`}>
            {/* Submit downward */}
            <line x1={c.cx - 18} y1="106" x2={c.cx - 18} y2="124" stroke={downColor} strokeWidth="2" markerEnd={downMarker} />
            <line x1={c.cx - 18} y1="172" x2={c.cx - 18} y2="190" stroke={downColor} strokeWidth="2" markerEnd={downMarker} />
            <line x1={c.cx - 18} y1="270" x2={c.cx - 18} y2="288" stroke={downColor} strokeWidth="2" markerEnd={downMarker} />

            {/* MSI-X completion upward (same CPU!) */}
            <line x1={c.cx + 18} y1="290" x2={c.cx + 18} y2="272" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#blkmqArrowOk)" />
            <line x1={c.cx + 18} y1="192" x2={c.cx + 18} y2="174" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#blkmqArrowOk)" />
            <line x1={c.cx + 18} y1="126" x2={c.cx + 18} y2="108" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#blkmqArrowOk)" />
          </g>
        );
      })}
    </svg>
  );
}

export const blockLayerAndIoSchedulersTopic: Topic = {
  id: 'block-layer-and-io-schedulers',
  number: '6.5',
  title: 'Linux Block Layer (blk-mq) & I/O Scheduling',
  summary:
    'Why Linux’s legacy single request_queue spinlock collapsed on 1M+ IOPS NVMe SSDs, the two-level blk-mq multi-queue architecture with request plugging and MSI-X affinity (Bjørling et al., SYSTOR 2013), modern I/O schedulers (none, mq-deadline, bfq, kyber), and cgroup v2 multi-tenant storage isolation (io.max, io.weight, io.latency).',
  status: 'ready',
  sections: [
    {
      id: 'blk-mq-multi-queue-architecture',
      number: '6.5.1',
      title: 'Why Single-Queue Collapsed & the Two-Level blk-mq Architecture',
      depth: 'internals',
      summary:
        'How NVMe SSDs broke Linux’s legacy global request_queue spinlock across 64 cores, and how blk-mq’s per-CPU software queues, plugging/merging, and 1:1 MSI-X hardware queues restored linear multi-core IOPS scaling.',
      prerequisites: ['Chapter 5 (Spinlocks, Cache-Line Bouncing & NUMA)', 'Section 6.2.2 (Page Cache Writeback)'],
      terms: [
        'blk-mq',
        'request_queue',
        'queue_lock',
        'blk_mq_ctx',
        'blk_mq_hw_ctx',
        'blk_plug',
        'front/back merging',
        'MSI-X',
        'sbitmap',
        'doorbell batching',
      ],
      slides: [
        {
          id: 'bio-request-nvme-doorbells',
          title: 'From struct bio to NVMe Doorbells: How Block I/O Reaches PCIe Flash',
          subtitle: 'Before seeing why multi-core NVMe broke legacy Linux locking, trace the exact kernel structs and PCIe hardware rings moving bytes to flash.',
          tag: 'Block Layer Primer',
          takeaway: 'Filesystems emit struct bios; blk-mq merges them into tagged struct requests placed in Host DRAM NVMe SQ rings, woken by a PCIe MMIO Tail Doorbell and finished via per-core MSI-X IRQs.',
          visual: <BioToNvmeDoorbellSvg />,
          terms: ['struct bio', 'struct request', 'NVMe SQ/CQ', 'PCIe MMIO', 'Tail Doorbell', 'MSI-X', 'elevator sorting', 'io_uring IOPOLL'],
          notes: (
            <>
              <p>
                Every disk I/O in Linux — whether from page-cache writeback, a buffered read miss, or{' '}
                <code>O_DIRECT</code> — travels through five concrete mechanisms between the filesystem and NVMe silicon:
              </p>
              <ol>
                <li>
                  <strong><code>struct bio</code> (Block I/O vector):</strong> Created by the filesystem or page cache.
                  Describes <em>one</em> logical I/O operation: target block device, starting LBA sector, direction
                  (READ/WRITE/FLUSH), and a scatter-gather array (<code>bio_vec</code>) of physical DRAM pages.
                </li>
                <li>
                  <strong><code>struct request</code> (Driver command):</strong> The block layer wraps one or more
                  adjacent <code>bio</code>s (merged into one contiguous transfer!) into a tagged{' '}
                  <code>struct request</code> queued for the device driver.
                </li>
                <li>
                  <strong>Host DRAM NVMe SQ &amp; CQ Rings:</strong> Unlike legacy spinning disks (where the OS ran an{' '}
                  <strong>elevator scheduler</strong> sorting LBAs to sweep the mechanical arm back and forth), PCIe NVMe
                  eliminated seek sorting and communicates through circular ring buffers in host DRAM: a{' '}
                  <strong>Submission Queue (SQ)</strong> of 64-byte commands and a <strong>Completion Queue (CQ)</strong>{' '}
                  of 16-byte completion entries.
                </li>
                <li>
                  <strong>PCIe MMIO Tail Doorbell:</strong> After writing commands into the SQ ring in DRAM, the CPU
                  executes an uncached <strong>Memory-Mapped I/O (MMIO)</strong> write to the NVMe controller’s{' '}
                  <em>Tail Doorbell</em> register over PCIe — alerting the SSD to DMA-fetch the new commands.
                </li>
                <li>
                  <strong>DMA &amp; Per-Core <code>MSI-X</code> Interrupt:</strong> The SSD DMAs data directly between
                  host DRAM and NAND, writes a completion record to the CQ ring, and fires a{' '}
                  <strong>Message Signaled Interrupt-Extended (MSI-X)</strong> vector routed straight back to the
                  originating CPU core! (Chapter 7 preview: <code>io_uring IOPOLL</code> skips MSI-X interrupts entirely
                  by busy-polling the CQ ring in DRAM for sub-10 µs latency.)
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'legacy-request-queue-collapse',
          title: 'Why Linux’s Legacy Single request_queue Spinlock Collapsed on NVMe',
          subtitle: 'A kernel design built for 200 IOPS spinning disks hit a brick wall at ~800K IOPS when 64-core servers met PCIe NVMe flash.',
          tag: 'Scalability Cliff',
          takeaway: 'On 1M+ IOPS NVMe drives, a single request_queue spinlock wastes >60% of CPU on cache-line bouncing, remote IRQs, and cross-NUMA memory traffic.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="4 KiB Random Read Scaling on Multi-Core NVMe (Legacy Single Queue vs. blk-mq Block Multi-Queue)"
                defaultScale="linear"
                items={[
                  {
                    label: '7,200 RPM SATA HDD',
                    sublabel: 'Mechanical seek dominates (~5–10 ms) — single lock is invisible',
                    value: 200,
                    displayValue: '~200 IOPS',
                    tone: 'warn',
                  },
                  {
                    label: 'Legacy Single request_queue (64 cores)',
                    sublabel: 'Global queue_lock spinlock + single IRQ thrash L1/L2 caches',
                    value: 800000,
                    displayValue: '~0.8M IOPS (ceiling!)',
                    tone: 'danger',
                  },
                  {
                    label: 'blk-mq (Block Multi-Queue, 64 cores, 1 NVMe SSD)',
                    sublabel: 'Per-CPU blk_mq_ctx + 1:1 NVMe SQ/CQ + MSI-X local IRQ',
                    value: 2400000,
                    displayValue: '~2.4M+ IOPS (linear)',
                    tone: 'ok',
                  },
                  {
                    label: 'blk-mq + io_uring IOPOLL (Ch. 7 preview)',
                    sublabel: 'Polling CQ rings in DRAM eliminates IRQ & syscall overhead completely',
                    value: 6000000,
                    displayValue: '6M–10M+ IOPS',
                    tone: 'accent',
                  },
                ]}
                footnote="Illustrative order-of-magnitude comparison based on Bjørling et al. (SYSTOR 2013) and modern PCIe Gen4/Gen5 NVMe servers."
              />

              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Global Spinlock Thrashing
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Every <code>bio</code> insertion, merge, and dispatch acquired one shared{' '}
                    <code>q-&gt;queue_lock</code>. Across 64 cores, MESI cache-line invalidations stalled cores in{' '}
                    <code>_raw_spin_lock</code> before the SSD even got busy!
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Remote Interrupt Completions
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Legacy SATA/<strong>AHCI</strong> (Advanced Host Controller Interface) exposed 1 queue (depth 32) and
                    1 IRQ. An I/O submitted on Core 47 often completed on Core 0, triggering cross-socket cache misses
                    and <strong>IPI</strong> (Inter-Processor Interrupt) wakeups.
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Cross-NUMA Metadata Traffic
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Shared elevator red-black trees and request pools lived on a single{' '}
                    <strong>NUMA</strong> (Non-Uniform Memory Access) node, forcing remote cores to traverse cross-socket
                    CPU interconnects (<strong>QPI / UPI</strong> — Ultra Path Interconnect) on every 4 KiB read.
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['request_queue', 'queue_lock', 'cache-line bouncing', 'AHCI', 'NVMe', 'IOPS ceiling', 'NUMA'],
          notes: (
            <>
              <p>
                For decades, the Linux block layer assumed storage was <strong>10,000× slower than the CPU</strong>. On
                a spinning hard disk capable of ~150–200 IOPS (5–10 ms seek latency), spending 500 nanoseconds acquiring
                a single global <code>request_queue-&gt;queue_lock</code> to sort requests in an elevator tree was an
                obvious win: reordering LBAs saved milliseconds of mechanical head movement.
              </p>
              <p>
                PCIe flash and the <strong>NVM Express (NVMe)</strong> protocol inverted that assumption completely.
                Whereas legacy AHCI/SATA allowed only <strong>1 hardware queue of depth 32</strong>, NVMe supports up to{' '}
                <strong>64,000 hardware submission/completion queue pairs</strong> (each up to 64K entries deep) and
                delivers <strong>1M–3M+ IOPS per drive</strong> at 10–50 µs latency. At 1M IOPS, the entire system has a
                total budget of just <strong>1 microsecond per I/O</strong> — and on a 64-core dual-socket machine,
                bouncing a single spinlock across sockets costs hundreds of nanoseconds per contention event, causing
                throughput to plateau (or even <em>drop</em>!) as you add more CPU cores.
              </p>
              <Callout kind="production" title="Legacy Block Layer Removed Completely in Linux 5.0">
                Matias Bjørling, Jens Axboe, David Nellans, and Philippe Bonnet introduced <code>blk-mq</code> in
                Linux 3.13 (2013–2014). By Linux 5.0 (2019), the legacy single-queue block path and old schedulers
                (<code>cfq</code>, <code>noop</code>, <code>deadline</code>) were deleted entirely — every block device
                in modern Linux runs through <code>blk-mq</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Block IO: Introducing Multi-queue SSD Access on Multi-core Systems',
              authors: 'Matias Bjørling, Jens Axboe, David Nellans & Philippe Bonnet',
              venue: 'ACM SYSTOR',
              year: 2013,
              note: 'Diagnosed the 3 single-queue bottlenecks (lock contention, remote IRQs, remote memory) and introduced the two-level blk-mq design.',
            },
          ],
        },
        {
          id: 'blk-mq-two-level-architecture',
          title: 'The blk-mq Two-Level Multi-Queue Architecture, Plugging & MSI-X',
          subtitle: 'Decoupling per-CPU lockless software staging from hardware dispatch queues — and keeping submission and completion pinned to the same core.',
          tag: 'Kernel Internals',
          takeaway: 'blk-mq pairs per-CPU blk_mq_ctx staging + blk_plug merging with 1:1 NVMe blk_mq_hw_ctx queues and local MSI-X IRQs — zero cross-core lock contention.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BlkMqArchitectureSvg />
              <div className="panel-box" style={{ padding: '0.5rem 0.85rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                <strong style={{ color: 'var(--text)' }}>Architecture Glossary:</strong>{' '}
                <strong>blk-mq</strong> = Block Multi-Queue (Linux’s two-level per-CPU + per-HW-queue block layer) ·{' '}
                <strong>NUMA</strong> = Non-Uniform Memory Access (keeping queues in socket-local DRAM avoids cross-socket UPI hops) ·{' '}
                <strong>MSI-X</strong> = Message Signaled Interrupts-Extended (routes each NVMe CQ IRQ straight to the submitting CPU core) ·{' '}
                <strong>sbitmap</strong> = cache-line-padded scalable tag bitmap.
              </div>
            </div>
          ),
          terms: [
            'blk_mq_ctx',
            'blk_mq_hw_ctx',
            'blk_plug',
            'front merge',
            'back merge',
            'sbitmap',
            'NVMe SQ/CQ',
            'MSI-X',
            'doorbell batching',
          ],
          notes: (
            <>
              <p>
                <code>blk-mq</code> splits request handling into <strong>two strictly decoupled queue levels</strong>{' '}
                (Bjørling et al., SYSTOR 2013), eliminating shared global state along the hot path:
              </p>
              <ul>
                <li>
                  <strong>Level 1 — Per-CPU Software Staging Queues (<code>struct blk_mq_ctx</code>):</strong> Every
                  online CPU gets its own NUMA-local software queue. When a thread submits a <code>struct bio</code>{' '}
                  (from the page cache, <code>O_DIRECT</code>, or <code>io_uring</code>), the kernel inserts it locally
                  without touching any other CPU’s cache lines.
                </li>
                <li>
                  <strong>Request Plugging &amp; Front/Back Merging (<code>blk_start_plug</code>):</strong> Before even
                  touching <code>blk_mq_ctx</code>, Linux attaches a temporary per-task plug list onto{' '}
                  <code>current-&gt;plug</code> (batching e.g. 16–32 consecutive <code>bio</code>s during sequential
                  writeback or read-ahead). If a new <code>bio</code>’s LBA starts immediately after an existing request
                  (<strong>Back Merge</strong>) or ends immediately before it (<strong>Front Merge</strong>), the kernel
                  coalesces them into one larger contiguous DMA request (e.g., merging 32 × 4 KiB pages into a single
                  128 KiB NVMe command!) — <em>completely locklessly</em> on the task’s own stack!
                </li>
                <li>
                  <strong>Scalable Tag Allocation (<code>sbitmap</code>):</strong> Every in-flight NVMe command needs a
                  unique integer tag (<code>0..queue_depth-1</code>). Rather than a global lock, <code>blk-mq</code>{' '}
                  uses a cache-line-padded <strong>scalable bitmap (<code>sbitmap</code>)</strong> so concurrent cores
                  allocate/free request tags with minimal atomic contention.
                </li>
                <li>
                  <strong>Level 2 — Hardware Dispatch Queues (<code>struct blk_mq_hw_ctx</code>) &amp; 1:1 MSI-X:</strong>{' '}
                  Mapped directly to the NVMe controller’s hardware <strong>Submission Queue (SQ)</strong> and{' '}
                  <strong>Completion Queue (CQ)</strong> ring pairs. When the NVMe drive provides as many queue pairs as
                  CPUs (typical on datacenter drives), each CPU maps <strong>1:1</strong> to its own SQ/CQ and its own{' '}
                  <strong>MSI-X interrupt vector</strong> pinned back to that exact core. When hardware exposes fewer
                  queues than CPUs (e.g., 16 queues on a 64-core server), <code>blk-mq</code> groups 4 NUMA-sibling CPUs
                  per hardware queue.
                </li>
                <li>
                  <strong>Doorbell Batching:</strong> Ringing an NVMe Submission Queue Tail Doorbell requires an
                  uncached PCIe MMIO write (~0.5–1 µs stall). When unplugging a batch of requests, <code>blk-mq</code>{' '}
                  sets a boolean <em>last-in-batch</em> flag (<code>bd-&gt;last</code>) on the final dispatch descriptor
                  so the NVMe driver writes all commands to DRAM first and rings the PCIe MMIO doorbell <em>once</em> for
                  the entire batch!
                </li>
              </ul>
              <Callout kind="production" title="Sub-10 µs Ultra-Low-Latency Path: Dedicated blk-mq Poll Queues (Ch. 7 Preview)">
                For ultra-fast NVMe workloads via <code>io_uring</code> (<code>IORING_SETUP_IOPOLL</code>, covered in
                depth in Chapter 7), Linux carves out a subset of NVMe hardware queues as <strong>poll queues</strong>{' '}
                with MSI-X interrupts disabled entirely. The submitting thread polls the NVMe Completion Queue directly
                in DRAM — shaving microseconds of IRQ entry/exit latency at high IOPS.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Block IO: Introducing Multi-queue SSD Access on Multi-core Systems',
              authors: 'Matias Bjørling, Jens Axboe, David Nellans & Philippe Bonnet',
              venue: 'ACM SYSTOR',
              year: 2013,
            },
            {
              label: 'Multi-Queue Block IO Queueing Mechanism (Documentation/block/blk-mq.rst)',
              authors: 'Linux Kernel Block Maintainers (Jens Axboe et al.)',
              note: 'Documents blk_mq_ctx, blk_mq_hw_ctx, sbitmap tag sets, queue mapping, and poll queues.',
            },
          ],
        },
      ],
    },
    {
      id: 'io-schedulers-and-cgroupv2-isolation',
      number: '6.5.2',
      title: 'Linux I/O Schedulers (none, mq-deadline, bfq, kyber) & cgroup v2 Isolation',
      depth: 'sota',
      summary:
        'Choosing the right blk-mq I/O scheduler for NVMe vs. SATA/HDD vs. desktop vs. datacenter latency targets — and enforcing multi-tenant NVMe QoS with cgroup v2 io.max, io.weight, and io.latency.',
      prerequisites: ['Section 6.5.1 (blk-mq Architecture)', 'Section 6.2.2 (Dirty Page-Cache Writeback)'],
      terms: [
        'none scheduler',
        'mq-deadline',
        'BFQ',
        'kyber',
        'token bucket',
        'cgroup v2',
        'io.max',
        'io.weight',
        'blk-iocost',
        'io.latency',
        'blk-iolatency',
      ],
      slides: [
        {
          id: 'linux-io-schedulers-compared',
          title: 'Linux blk-mq I/O Schedulers: none, mq-deadline, bfq & kyber',
          subtitle: 'Why fast NVMe drives run none or kyber, why SATA/HDDs need mq-deadline, and why kyber prevents deep write queues from wrecking read p99.',
          tag: 'SOTA Scheduling',
          fragments: 3,
          takeaway: 'Use none for raw max-IOPS NVMe, kyber to protect datacenter SSD read p99 via latency-driven token buckets, mq-deadline for SATA/HDDs, and bfq for desktops.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.28rem' }}>
                      1. none (FIFO Bypass — Default for NVMe)
                    </div>
                    <p style={{ margin: '0 0 0.25rem', fontSize: '0.75rem', color: 'var(--text)' }}>
                      <strong>Target:</strong> PCIe NVMe, remote <strong>NVMe-oF</strong> (over Fabrics), VM <strong>virtio-blk</strong> · <span style={{ color: 'var(--ok)', fontWeight: 700 }}>~0 lock overhead</span>
                    </p>
                    <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Dispatches straight from <code>blk_mq_ctx</code> → <code>blk_mq_hw_ctx</code> (keeps per-task{' '}
                      <code>blk_plug</code> coalescing!). Ideal when SSD/hypervisor controllers already parallelize I/O.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.28rem' }}>
                      2. mq-deadline (Read-vs-Write Starvation Guard)
                    </div>
                    <p style={{ margin: '0 0 0.25rem', fontSize: '0.75rem', color: 'var(--text)' }}>
                      <strong>Target:</strong> SATA SSDs, HDDs, SCSI · <strong>Deadlines:</strong> Read 500 ms · Write 5,000 ms
                    </p>
                    <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Sorts requests by LBA sector with per-request expiration timers so heavy async writeback cannot
                      starve synchronous reads (<code>writes_starved=2</code>).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.28rem' }}>
                      3. bfq (Budget Fair Queueing — Desktop Fairness)
                    </div>
                    <p style={{ margin: '0 0 0.25rem', fontSize: '0.75rem', color: 'var(--text)' }}>
                      <strong>Target:</strong> Laptops, desktops, slow SD/HDDs · <span style={{ color: 'var(--danger)', fontWeight: 700 }}>High CPU (avoid on 1M+ IOPS!)</span>
                    </p>
                    <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Assigns proportional sector budgets (per-process <code>ionice</code> priority weights) + GUI
                      latency boosts, but per-I/O bookkeeping bottlenecks fast NVMe.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.28rem' }}>
                      4. kyber (Latency-Target Token Bucket — Datacenter SSDs)
                    </div>
                    <p style={{ margin: '0 0 0.25rem', fontSize: '0.75rem', color: 'var(--text)' }}>
                      <strong>Target:</strong> Fast multi-queue NVMe · <strong>Defaults:</strong> <code>read_lat=2 ms</code> · <code>write_lat=10 ms</code>
                    </p>
                    <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Built at Meta (Josef Bacik): uses separate <code>sbitmap</code> dispatch <strong>token buckets</strong>{' '}
                      for Reads vs. Writes, shrinking write tokens whenever SSD p90/p99 latency crosses target!
                    </p>
                  </div>
                </Fragment>
              </div>
              <KyberKneeCurveSvg />
            </div>
          ),
          terms: ['none', 'mq-deadline', 'bfq', 'kyber', 'read_lat_nsec', 'write_lat_nsec', 'token bucket', 'Little’s Law'],
          notes: (
            <>
              <p>
                You can inspect and change any block device’s active scheduler live via sysfs:{' '}
                <code>cat /sys/block/nvme0n1/queue/scheduler</code> (typically{' '}
                <code>[none] mq-deadline kyber bfq</code>).
              </p>
              <p>
                <strong>The Little’s Law insight behind <code>kyber</code>:</strong> Even an ultra-fast NVMe SSD has a
                finite internal channel/FTL throughput ceiling. By Little’s Law (
                <code>Latency = QueueDepth / Throughput</code>), once background compaction or dirty writeback floods
                the NVMe hardware queue past saturation, extra queued writes deliver <em>zero</em> additional throughput
                while linearly inflating tail latency for synchronous database reads! Because <code>kyber</code> uses
                lightweight per-domain token buckets instead of a global sorted elevator tree, it scales cleanly across
                64 cores while capping in-flight device queue depth right before the SSD enters deep queuing.
              </p>
              <Callout kind="production" title="Avoid Double-Scheduling on Virtualized & NVMe-oF Volumes">
                In cloud VMs (AWS EBS / Nitro NVMe, GCP Hyperdisk) or Ceph/NVMe-oF storage networks, the host/storage
                fabric already performs I/O scheduling and coalescing. Running <code>bfq</code> inside the guest adds
                heavy CPU latency with little benefit — stick to <code>none</code> (default) or <code>kyber</code> when
                protecting local read p99 against bursty guest writeback.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'kyber-iosched: Multiqueue I/O Scheduler Based on Latency Targets (Linux 4.12)',
              authors: 'Josef Bacik (Meta)',
              year: 2017,
              note: 'Uses adaptive sbitmap token buckets for READ, SYNC_WRITE, and OTHER scheduling domains.',
            },
            {
              label: 'BFQ: Budget Fair Queueing I/O Scheduler (Documentation/block/bfq-iosched.rst)',
              authors: 'Paolo Valente & Mauro Andreolini',
              note: 'Proportional-share disk scheduler optimized for low-latency interactive workloads.',
            },
          ],
        },
        {
          id: 'cgroupv2-storage-isolation',
          title: 'cgroup v2 Multi-Tenant Storage Isolation: io.max, io.weight & io.latency',
          subtitle: 'Stopping a noisy-neighbor backup or ETL container from starving a production PostgreSQL or RocksDB pod on shared NVMe.',
          tag: 'Multi-Tenant QoS',
          fragments: 2,
          takeaway: 'cgroup v2 unifies memory + IO writeback accounting so io.max (hard cap), io.weight (blk-iocost), and io.latency (SLA protection) throttle BOTH O_DIRECT and buffered writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. io.max (blk-throtl)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.78rem', color: 'var(--text)' }}>
                      <strong>Policy:</strong> Hard static upper caps (<code>rbps</code>, <code>wbps</code>,{' '}
                      <code>riops</code>, <code>wiops</code>).
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li>Simple &amp; strictly predictable tenant billing ceiling.</li>
                      <li><strong>Not work-conserving:</strong> wastes idle NVMe bandwidth even when PostgreSQL is quiet at 3 AM!</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. io.weight (blk-iocost)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.78rem', color: 'var(--text)' }}>
                      <strong>Policy:</strong> Work-conserving proportional share (<code>1..10000</code>, default{' '}
                      <code>100</code>).
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li>Uses a calibrated SSD <strong>cost model</strong> (random writes consume far more device cost-rate <code>vrate</code> than seq reads).</li>
                      <li><strong>Work-conserving:</strong> idle cgroups donate 100% of spare NVMe bandwidth to active neighbors!</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. io.latency (blk-iolatency)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.78rem', color: 'var(--text)' }}>
                      <strong>Policy:</strong> Work-conserving latency-SLA protection (<code>target=&lt;µs&gt;</code>).
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li>Protects critical DB cgroup: when its I/O latency exceeds <code>target</code>, kernel throttles <em>all other</em> cgroups on that NVMe!</li>
                      <li>Zero throttling when DB is idle or meeting SLA.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <div className="panel-box" style={{ padding: '0.75rem 0.95rem', borderLeft: '3px solid var(--ok)' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.35rem' }}>
                  Production Recipe: Protecting PostgreSQL / RocksDB from a Co-Located Backup on NVMe (<code>259:0</code> = Linux major:minor ID from <code>lsblk</code>)
                </div>
                <div className="kv-list" style={{ fontSize: '0.77rem' }}>
                  <div className="kv-row">
                    <span>Protect DB p99 latency (&lt; 2 ms)</span>
                    <strong className="mono">echo &quot;259:0 target=2000&quot; &gt; /sys/fs/cgroup/prod-db/io.latency</strong>
                  </div>
                  <div className="kv-row">
                    <span>Or proportional share (20:1 weight)</span>
                    <strong className="mono">prod-db/io.weight=1000 · backup/io.weight=50</strong>
                  </div>
                  <div className="kv-row">
                    <span>Optional hard ceiling on backups</span>
                    <strong className="mono">echo &quot;259:0 wbps=157286400&quot; &gt; /sys/fs/cgroup/backup/io.max</strong>
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['cgroup v2', 'io.max', 'io.weight', 'io.latency', 'blk-throtl', 'blk-iocost', 'blk-iolatency', 'buffered writeback accounting'],
          notes: (
            <>
              <p>
                A notorious historical failure mode in Linux containers was <strong>cgroup v1’s broken buffered-write
                isolation</strong>:
              </p>
              <ul>
                <li>
                  <strong>Why cgroup v1 <code>blkio</code> failed in production:</strong> In cgroup v1, the{' '}
                  <code>memory</code> and <code>blkio</code> controllers lived in separate hierarchies. When a backup
                  container ran buffered <code>write()</code> calls, bytes landed in the kernel page cache and were
                  flushed seconds later by asynchronous kernel <code>kworker/flush</code> threads belonging to the{' '}
                  <em>root</em> cgroup — completely bypassing <code>blkio.throttle.write_bps_device</code> and starving
                  co-located databases!
                </li>
                <li>
                  <strong>How cgroup v2 solved it:</strong> cgroup v2 enforces a <strong>single unified hierarchy</strong>{' '}
                  where every dirty folio in the page cache is tagged with its owning cgroup’s backing-device writeback
                  domain (<strong><code>bdi_writeback</code></strong>). When the flusher writes dirty pages to NVMe,{' '}
                  <code>blk-mq</code> charges the exact originating container — making <code>io.max</code>,{' '}
                  <code>io.weight</code>, and <code>io.latency</code> accurate for <em>both</em> <code>O_DIRECT</code>{' '}
                  and buffered I/O!
                </li>
                <li>
                  <strong>Work-conserving QoS (<code>io.latency</code> vs. <code>io.weight</code> / <code>blk-iocost</code>):</strong>{' '}
                  A <em>work-conserving</em> scheduler never leaves spare bandwidth idle — when the high-priority DB is
                  quiet, background backups run at 100% speed (unlike static <code>io.max</code> caps).{' '}
                  <code>io.latency</code> protects one tier-0 workload (PostgreSQL, RocksDB, etcd) against a strict p99
                  latency SLA, whereas <code>io.weight</code> (<code>blk-iocost</code>, deployed fleet-wide at Meta)
                  generalizes to <em>multi-tier</em> fairness across many peer containers by dynamically scaling the
                  drive’s real-time virtual cost-rate (<strong><code>vrate</code></strong>) as SSD latency rises.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Control Group v2 — IO Controller (Documentation/admin-guide/cgroup-v2.rst)',
              authors: 'Tejun Heo & Josef Bacik (Linux Kernel)',
              note: 'Specifies io.max, io.weight (blk-iocost), io.latency (blk-iolatency), and unified memory+IO writeback accounting.',
            },
            {
              label: 'iocost: Block IO Cost-Model Based Proportional Control (Linux 5.4 / resctl-demo)',
              authors: 'Tejun Heo (Meta)',
              year: 2019,
              note: 'Demonstrates work-conserving multi-tenant NVMe isolation preventing swap/writeback thrashing.',
            },
          ],
        },
        {
          id: 'staff-storage-observability-and-bypass',
          title: 'Staff SRE Storage Playbook: Live Observability, Cloud Pitfalls & Kernel Bypass (SPDK)',
          subtitle: 'Map every layer of Chapter 6 to live production diagnostics — and recognize when cloud block volumes, NFS, or HFT kernel bypass change the rules.',
          tag: 'Staff+ Playbook',
          takeaway: 'Never trust iostat %util on parallel NVMe (watch r_await, aqu-sz & eBPF biolatency), check df -i for inode exhaustion, and use SPDK userspace polling for ultra-low-latency NVMe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Per-Core NVMe 4 KiB Random Read Throughput Across Kernel & Bypass Paths"
                defaultScale="log"
                allowScaleToggle={true}
                items={[
                  {
                    label: 'Buffered POSIX read() (Cold Cache)',
                    sublabel: 'VFS + page-cache alloc + irq + syscall per I/O',
                    value: 140,
                    displayValue: '~140K IOPS/core',
                    tone: 'warn',
                  },
                  {
                    label: 'O_DIRECT + io_uring Batched SQ/CQ',
                    sublabel: 'Zero page-cache copy, 1 syscall per 32 I/Os',
                    value: 520,
                    displayValue: '~520K IOPS/core',
                    tone: 'accent',
                  },
                  {
                    label: 'io_uring IORING_SETUP_IOPOLL',
                    sublabel: 'Kernel NVMe completion polling (zero MSI-X IRQs)',
                    value: 950,
                    displayValue: '~950K IOPS/core',
                    tone: 'purple',
                  },
                  {
                    label: 'Intel SPDK Userspace NVMe Polling',
                    sublabel: 'MMIO doorbell + DMA in Ring 3 (0 syscalls, 0 locks)',
                    value: 3000,
                    displayValue: '3M+ IOPS/core',
                    tone: 'ok',
                  },
                ]}
                footnote="Live triage: df -i (inode exhaustion) · lsof +L1 (unlinked open files) · iostat -xz 1 (watch r_await/w_await/aqu-sz, NOT %util!) · eBPF biolatency · nvme smart-log"
              />

              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.25rem' }}>
                    Cloud EBS / Hyperdisk Cliffs
                  </div>
                  <p style={{ margin: 0, fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                    Token-bucket burst credits drop throughput abruptly to baseline at zero — spiking{' '}
                    <code>w_await</code> and triggering <code>balance_dirty_pages()</code> stalls.
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.25rem' }}>
                    NFS Close-to-Open &amp; ESTALE
                  </div>
                  <p style={{ margin: 0, fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                    NFS synchronizes only on <code>close()</code> → <code>open()</code>. Unlinked server files return{' '}
                    <strong><code>ESTALE</code></strong> to clients holding old handles.
                  </p>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.25rem' }}>
                    SPDK Userspace NVMe
                  </div>
                  <p style={{ margin: 0, fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                    Maps PCIe NVMe BARs directly into Ring 3 and busy-polls SQ/CQ rings — 0 syscalls, 0 IRQs, 0 kernel
                    locks (at the cost of 100% dedicated CPU cores).
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['df -i', 'iostat -xz', '%util fallacy', 'biolatency', 'nvme smart-log', 'EBS burst credits', 'NFS ESTALE', 'SPDK'],
          notes: (
            <>
              <p>
                Comparing the four throughput tiers in the chart reveals where per-I/O CPU overhead actually goes:
                ordinary buffered <code>read()</code> (~140K IOPS/core) pays VFS lookup, page-cache allocation, syscall
                entry, and interrupt overhead per I/O; <code>O_DIRECT</code> with batched <code>io_uring</code>{' '}
                (~520K IOPS/core) eliminates page-cache copies and amortizes syscalls across 32-I/O batches;{' '}
                <code>IORING_SETUP_IOPOLL</code> (~950K IOPS/core) drops MSI-X interrupt overhead completely; and Intel{' '}
                <strong>SPDK</strong> (Storage Performance Development Kit, 3M+ IOPS/core) moves the NVMe driver into
                user space (Ring 3), trading dedicated polling CPU cores for zero syscalls and zero kernel locks.
              </p>
              <p>
                In live production triage, diagnose storage incidents top-down across three observability tiers:
              </p>
              <ol>
                <li>
                  <strong>Filesystem &amp; VFS capacity:</strong> Check <code>df -h</code> (bytes),{' '}
                  <code>df -i</code> (free inodes), and <code>lsof +L1</code> (unlinked-but-open files pinning blocks).
                </li>
                <li>
                  <strong>Block-layer queuing &amp; latency:</strong> Watch <code>iostat -xz 1</code> for{' '}
                  <code>r_await</code>, <code>w_await</code>, and <code>aqu-sz</code> (ignoring <code>%util</code> on
                  NVMe), and capture eBPF <code>biolatency</code> histograms to separate kernel queuing from device time.
                </li>
                <li>
                  <strong>Hardware health &amp; cloud limits:</strong> Inspect <code>nvme smart-log</code> for media/wear
                  errors or thermal throttling, and check cloud EBS/Hyperdisk burst-credit exhaustion or NFS{' '}
                  <code>ESTALE</code> handles.
                </li>
              </ol>
              <Callout kind="pitfall" title="Why iostat %util Lies on Modern Multi-Queue NVMe SSDs">
                <code>iostat -xz</code> calculates <code>%util</code> as the fraction of wall-clock time during which{' '}
                <em>at least one</em> I/O request was in flight. That metric made sense on a single-head spinning HDD,
                where 1 in-flight I/O meant 100% busy. On a 64-queue NVMe SSD capable of 32+ parallel requests, a single
                slow sequential stream keeping 1 request in flight continuously reports <strong><code>%util = 100%</code></strong>{' '}
                even though the drive is 95% idle! Always judge NVMe saturation by latency (<code>r_await</code>,{' '}
                <code>w_await</code>), average queue depth (<code>aqu-sz</code>), and eBPF <strong><code>biolatency</code></strong>{' '}
                histograms (from BCC/bpftrace).
              </Callout>
              <Callout kind="production" title="Hidden Outage Classic: ENOSPC with 40% Free Disk (df -i)">
                On ext4, the total inode table size is fixed at <code>mkfs.ext4</code> time. Workloads creating millions
                of tiny 100-byte cache or session files can hit <strong>100% inode exhaustion</strong> (<code>ENOSPC</code>)
                while <code>df -h</code> still reports 40% free gigabytes! Always check <strong><code>df -i</code></strong>{' '}
                alongside <code>df -h</code> (or use XFS, which allocates inodes dynamically).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd Edition) — Ch. 9 (Disks) & Ch. 8 (File Systems)',
              authors: 'Brendan Gregg',
              venue: 'Addison-Wesley',
              year: 2020,
              note: 'Canonical reference on iostat %util fallacy on NVMe, eBPF biolatency, and Linux storage observability.',
            },
            {
              label: 'SPDK: A Development Kit to Build High Performance Storage Applications',
              authors: 'Ziye Yang, James R. Harris, Benjamin Walker, Daniel Verkamp, Changpeng Liu, Cunyin Chang, Gang Cao, Jonathan Stern, Vishal Verma & Luse E. Paul',
              venue: 'IEEE CloudCom',
              year: 2017,
            },
          ],
        },
        {
          id: 'blk-mq-isolation-check',
          title: 'Retrieval Check: Isolating a Production Database on Shared NVMe',
          subtitle: 'Combine blk-mq scheduling and cgroup v2 storage QoS without wasting off-peak NVMe bandwidth.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 64-core Kubernetes node with a single PCIe NVMe SSD (259:0) runs a latency-critical RocksDB/PostgreSQL pod (read p99 SLA < 3 ms) alongside a nightly buffered-I/O backup container (restic/tar). Adding a static io.max wbps=50MB/s cap on the backup protects database p99 during daytime peaks, but makes 3 AM backups 10× slower even when the database is completely idle."
              prompt="Which Linux block-layer + cgroup v2 setup protects the database’s sub-3 ms read p99 under load while still allowing the backup to use 100% of NVMe bandwidth whenever the database is idle?"
              options={[
                {
                  id: 'a',
                  label: 'Use cgroup v2 unified hierarchy (memory + io) with io.latency (e.g., target=2000 µs) on the database cgroup — or work-conserving io.weight (blk-iocost) — paired with kyber (or none + blk-iocost) on blk-mq',
                  detail: 'Work-conserving QoS throttles the backup dynamically ONLY when the DB experiences latency pressure, and cgroup v2 accurately accounts for buffered writeback',
                },
                {
                  id: 'b',
                  label: 'Switch the NVMe scheduler to bfq and force single-queue mode so all 64 cores coordinate through one request_queue spinlock',
                  detail: 'A single lock ensures strict global ordering of backup and database I/O',
                },
                {
                  id: 'c',
                  label: 'Migrate back to cgroup v1 blkio.throttle.write_bps_device because cgroup v1 automatically throttles asynchronous page-cache writeback per container',
                  detail: 'cgroup v1 separates memory and blkio hierarchies for cleaner throttling',
                },
                {
                  id: 'd',
                  label: 'Set io.max wiops=100 on the database cgroup so the kernel reserves the remaining NVMe queues for database reads',
                  detail: 'Capping database writes prevents background backup containers from filling the SSD',
                },
              ]}
              correctId="a"
              explanation="cgroup v2’s io.latency (blk-iolatency) and io.weight (blk-iocost) are work-conserving: when the database is idle at 3 AM, the backup container gets full NVMe throughput; the instant the database’s I/O latency crosses its 2 ms target, the kernel throttles the backup container (including its buffered page-cache writeback, which cgroup v1 famously missed!). Pairing this with kyber (or none + blk-iocost) avoids deep NVMe write queues without incurring bfq’s heavy per-I/O CPU overhead."
            />
          ),
          terms: ['cgroup v2', 'io.latency', 'blk-iocost', 'kyber', 'work-conserving QoS', 'buffered writeback'],
          notes: (
            <p>
              Notice how all three layers fit together in production: <code>blk-mq</code> eliminates kernel lock
              bottlenecks across 64 cores, <code>kyber</code> prevents hardware queue bloat from destroying read p99,
              and <strong>cgroup v2</strong> bridges the page cache to the block layer so noisy-neighbor containers
              cannot hide behind asynchronous kernel writeback threads.
            </p>
          ),
        },
      ],
    },
  ],
};
