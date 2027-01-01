import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function AhciVsNvmeSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="AHCI single locked 32-command queue over uncacheable SATA MMIO registers versus NVMe per-core 64K submission and completion queue pairs in cacheable host RAM with MSI-X"
    >
      <defs>
        <marker id="nvmeArrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="nvmeArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: AHCI */}
      <rect x="14" y="12" width="380" height="236" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="204" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        AHCI / SATA (2004 Disk Era)
      </text>
      <text x="204" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Built for 150 IOPS spinning platters (~600 MB/s max)
      </text>

      {['Core 0', 'Core 1', 'Core 2', 'Core 3'].map((c, i) => (
        <g key={c}>
          <rect x={28 + i * 88} y="62" width="76" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x={66 + i * 88} y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
            {c}
          </text>
          <line x1={66 + i * 88} y1="90" x2="204" y2="116" stroke="var(--danger)" strokeWidth="1.4" markerEnd="url(#nvmeArrRed)" />
        </g>
      ))}

      <rect x="54" y="118" width="300" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="204" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Global Spinlock + 1 Queue × 32 NCQ Slots
      </text>

      <rect x="30" y="162" width="348" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="204" y="180" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Uncacheable MMIO Register Stalls (~2,000 cycles/read)
      </text>
      <text x="204" y="196" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4–6 MMIO reads/IO · 1 shared IRQ · no MSI-X steering
      </text>
      <text x="204" y="214" textAnchor="middle" fontSize="8" fill="var(--danger)">
        Collapses under multi-core NAND parallelism (&lt;100K IOPS)
      </text>

      {/* Right: NVMe */}
      <rect x="418" y="12" width="388" height="236" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="612" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        NVMe over PCIe (Lockless Multi-Queue)
      </text>
      <text x="612" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Up to 65,535 SQ/CQ pairs × 65,535 commands each
      </text>

      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={432 + i * 92} y="62" width="80" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x={472 + i * 92} y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
            Core {i}
          </text>
          <line x1={472 + i * 92} y1="90" x2={472 + i * 92} y2="115" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#nvmeArrOk)" />
          <rect x={432 + i * 92} y="118" width="80" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={472 + i * 92} y="136" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            SQ{i} / CQ{i}
          </text>
          <text x={472 + i * 92} y="151" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
            MSI-X Vec {i}
          </text>
        </g>
      ))}

      <rect x="432" y="172" width="360" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="612" y="190" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Cacheable Host DRAM Rings + 1 Posted MMIO Doorbell Write
      </text>
      <text x="612" y="206" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero uncacheable MMIO reads! Phase bit (P) signals CQE arrival
      </text>
      <text x="612" y="222" textAnchor="middle" fontSize="8" fill="var(--ok)">
        Scales linearly across cores to 1M–10M+ IOPS per controller
      </text>
    </svg>
  );
}

function PrpVsSglSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of NVMe Physical Region Pages (PRP1, PRP2, PRP List) fixed 4K page pointers versus Scatter-Gather Lists (SGL) arbitrary byte-length descriptors"
    >
      <rect x="14" y="10" width="388" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="208" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        PRP (Physical Region Pages — PCIe Default)
      </text>
      <rect x="30" y="44" width="166" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="113" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        PRP1 (64-bit addr)
      </text>
      <text x="113" y="77" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Byte offset + 1st 4K page
      </text>

      <rect x="212" y="44" width="174" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="299" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        PRP2 (64-bit addr)
      </text>
      <text x="299" y="77" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        2nd 4K page OR PRP List ptr
      </text>

      <rect x="30" y="102" width="356" height="78" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="208" y="122" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Fixed 4 KiB / MPS Page Granularity
      </text>
      <text x="208" y="140" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Zero length field per entry after PRP1 (every slot = 1 page)
      </text>
      <text x="208" y="157" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        If I/O &gt; 8 KiB: PRP2 points to a 4K PRP List array in DRAM
      </text>
      <text x="208" y="172" textAnchor="middle" fontSize="7.8" fill="var(--warn)">
        Limitation: intermediate segments cannot have sub-page holes
      </text>

      <rect x="418" y="10" width="388" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="612" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        SGL (Scatter-Gather List — Fabrics &amp; Hugepages)
      </text>
      <rect x="434" y="44" width="356" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="612" y="62" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        16B Entry: [64b Addr | 32b Byte Len | Type]
      </text>
      <text x="612" y="77" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Data Block · Bit Bucket (skip pad) · Segment / Last Segment
      </text>

      <rect x="434" y="102" width="356" height="78" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="612" y="122" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Arbitrary Byte Alignment &amp; Variable Length
      </text>
      <text x="612" y="140" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Describes a 2 MiB / 1 GiB hugepage in ONE 16-byte entry
      </text>
      <text x="612" y="157" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Required by NVMe-oF (RDMA / TCP) + Keyed SGL remote keys
      </text>
      <text x="612" y="172" textAnchor="middle" fontSize="7.8" fill="var(--ok)">
        Bit-bucket entries let hardware skip metadata headers cleanly
      </text>
    </svg>
  );
}

export const nvmeQueuesAndProtocolTopic: Topic = {
  id: 'nvme-queues-and-protocol',
  number: '4.1',
  title: 'From AHCI Collapse to NVMe Multi-Queue Internals',
  summary:
    'Why legacy AHCI collapsed under NAND parallelism, PCIe Gen4/Gen5/Gen6 lane math, 64K submission/completion queue pairs, MSI-X pinning, doorbell coalescing, and PRP vs. SGL DMA descriptors.',
  status: 'ready',
  sections: [
    {
      id: 'ahci-collapse-and-pcie-math',
      number: '4.1.1',
      title: 'Why AHCI Collapsed & PCIe Bandwidth Bounds',
      depth: 'concept',
      summary:
        'Single-queue spinlock contention and uncacheable MMIO register stalls vs. NVMe per-core queue pairs across PCIe Gen4, Gen5, and Gen6.',
      terms: ['AHCI', 'NCQ', 'MMIO', 'NVMe', 'PCIe Gen5', 'PCIe Gen6 PAM4', 'MSI-X'],
      slides: [
        {
          id: 'ahci-vs-nvme-primer',
          title: 'First Principles: AHCI (Single Locked Queue) vs. NVMe (Per-Core Queues)',
          subtitle: 'Why a 2004 spinning-disk controller choked on modern NAND flash—and every acronym defined in plain English.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'AHCI was designed for 150-IOPS spinning disks using one locked 32-slot queue and slow uncacheable register reads; NVMe speaks directly over PCIe with up to 64K lockless per-core queue pairs in host DRAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Legacy AHCI / SATA (2004 Spinning Disk Era)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>AHCI (Advanced Host Controller Interface):</strong> The host-to-disk register specification
                      designed for <strong>SATA (Serial ATA)</strong> cables (~600 MB/s max).
                    </li>
                    <li>
                      <strong>NCQ (Native Command Queueing):</strong> Allows only <strong>1 shared queue of 32 slots</strong>,
                      tracked by a single 32-bit <code>PxCI</code> (Port Command Issue) register bitmask.
                    </li>
                    <li>
                      <strong>Spinlock &amp; MMIO Stalls:</strong> All CPU cores fight for one lock, then issue{' '}
                      <strong>MMIO (Memory-Mapped I/O)</strong> register reads across PCIe—which cannot be cached and
                      stall the CPU ~2,000 cycles per read!
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    NVMe over PCIe (2011+ Parallel Flash Era)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>NVMe (Non-Volatile Memory Express):</strong> A clean-slate block protocol built directly on{' '}
                      <strong>PCIe (Peripheral Component Interconnect Express)</strong> lanes attached to the CPU.
                    </li>
                    <li>
                      <strong>64K Queue Pairs × 64K Commands:</strong> Supports up to 65,535 private{' '}
                      <strong>Submission Queues (SQ)</strong> and <strong>Completion Queues (CQ)</strong>—so every CPU
                      core gets its own lockless ring in normal cacheable RAM.
                    </li>
                    <li>
                      <strong>Doorbells &amp; MSI-X:</strong> Host rings a one-way <strong>Doorbell</strong> write; drive
                      steers completions back via <strong>MSI-X (Message Signaled Interrupts - Extended)</strong> to
                      that exact submitting core.
                    </li>
                  </ul>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Why HDDs Hid AHCI&apos;s Cost (8,000 μs vs. 5 μs)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A 7,200 RPM hard disk takes <strong>~8,000 μs (8 ms)</strong> for a mechanical seek. Spending{' '}
                      <strong>~5 μs</strong> spinning on a kernel lock and reading uncacheable AHCI registers was less
                      than 0.1% of I/O time—completely invisible!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Why NAND Flash Exposed It (50 μs vs. 5–20 μs)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Inside an SSD, 16–32 parallel flash chips serve a 4 KiB read in <strong>50–80 μs</strong>. On a
                      multi-core server, AHCI lock contention and MMIO stalls balloon past the flash read time itself,
                      capping throughput under ~100K IOPS even before SATA&apos;s 600 MB/s cable limit.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of the contrast between <strong>AHCI</strong> and <strong>NVMe</strong> like a supermarket checkout:
              </p>
              <ul>
                <li>
                  <strong>AHCI is a single checkout lane with a 32-item limit:</strong> Even if you hire 64 cashiers
                  (CPU cores) and stock 16 parallel backrooms (NAND flash channels), every cashier must wait for a
                  single shared key (<strong>spinlock</strong>), ring up at most 32 items at once (<strong>NCQ</strong>
                  ), and walk over to ask the store manager if an item cleared (<strong>uncacheable MMIO read</strong>).
                </li>
                <li>
                  <strong>NVMe gives every cashier their own 65,535-item express lane:</strong> Each CPU core submits
                  work into its own private Submission Queue (<code>SQ</code>) in fast local RAM, taps a buzzer once (a{' '}
                  <strong>posted MMIO doorbell write</strong>), and checks a local RAM slip (<code>CQ</code>) for
                  completion—zero locks, zero cross-core cache thrashing.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ahci-vs-nvme-intuition',
          title: 'Guided Walkthrough: Why AHCI Lock Contention Collapses Multi-Core Scaling',
          subtitle: 'Tracing every CPU stall from multi-core submission to completion across AHCI vs. NVMe hardware paths.',
          tag: 'Contention Mechanics',
          fragments: 2,
          takeaway:
            'AHCI serializes every CPU core behind one spinlock, 32 NCQ slots, and 4–6 uncacheable MMIO register reads; NVMe gives each core private lockless RAM rings and a single posted doorbell write.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AhciVsNvmeSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      AHCI&apos;s Three Fatal Bottlenecks (Left Diagram)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>1. Global Spinlock &amp; Cache Ping-Pong:</strong> Cores 0–3 serialize on one HBA lock to
                        claim a free bit in the 32-bit <code>PxCI</code> command-issue register.
                      </li>
                      <li>
                        <strong>2. 32-Slot Ceiling:</strong> 32 total commands cannot feed 64+ internal NAND dies (which
                        need Queue Depth 128–512+ to stay saturated).
                      </li>
                      <li>
                        <strong>3. Non-Posted MMIO Reads:</strong> Every I/O issues 4–6 uncacheable register reads (~2,000
                        CPU cycles each), plus 1 shared interrupt (<code>IRQ</code>) bouncing across cores.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      NVMe&apos;s Lockless Fast Path (Right Diagram)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>1. Private Per-Core Rings:</strong> Core <code>i</code> writes solely to{' '}
                        <code>SQ[i]</code> and reads solely from <code>CQ[i]</code> in cacheable host DRAM—zero locks!
                      </li>
                      <li>
                        <strong>2. Posted Doorbell Write Only:</strong> Core fires one fire-and-forget MMIO doorbell write
                        without stalling the CPU pipeline for a PCIe reply.
                      </li>
                      <li>
                        <strong>3. MSI-X &amp; Phase Bit:</strong> Completions fire <code>MSI-X Vector i</code> back to
                        Core <code>i</code> (warm L1/L2 cache); the host detects new completions via a RAM Phase bit.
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
                Walk through the diagram above from top to bottom on each side:
              </p>
              <ul>
                <li>
                  <strong>Left (AHCI Red Funnel):</strong> Notice the four red arrows from <code>Core 0..3</code> all
                  converging on a single <em>Global Spinlock + 1 Queue × 32 NCQ Slots</em> box. Even on a 64-core server,
                  only one core can mutate the queue at any instant, and the controller&apos;s registers sit in{' '}
                  <strong>uncacheable MMIO space</strong>—meaning every status check stalls the CPU pipeline until a
                  PCIe round-trip returns (~1–2 μs = ~2,000+ cycles at 2–3 GHz).
                </li>
                <li>
                  <strong>Right (NVMe Green Lanes):</strong> Follow the parallel vertical arrows from{' '}
                  <code>Core 0..3</code> straight into private <code>SQ0/CQ0 .. SQ3/CQ3</code> boxes, each wired to its
                  own <code>MSI-X Vector</code>. Because PCIe DMA writes from the SSD into host DRAM are cache-coherent
                  on x86 and ARM servers, polling or reading the completion ring hits the CPU&apos;s L1/LLC cache with
                  zero MMIO reads.
                </li>
              </ul>
              <Callout kind="invariant" title="Posted MMIO Writes vs. Non-Posted MMIO Reads">
                In PCIe, an MMIO <strong>write</strong> (ringing an NVMe doorbell) is <em>posted</em>: the CPU hands the
                write to the PCIe root complex and moves on immediately. An MMIO <strong>read</strong> (checking an AHCI
                status register) is <em>non-posted</em>: the CPU pipeline freezes waiting for a Completion TLP back over
                the bus. Eliminating MMIO reads on the fast path is half of NVMe&apos;s CPU win.
              </Callout>
            </>
          ),
        },
        {
          id: 'pcie-gen-bandwidth-math',
          title: 'PCIe Gen4, Gen5 & Gen6 Lane Bandwidth & Encoding Overhead',
          subtitle: 'Converting raw GigaTransfers/sec (GT/s) into real GiB/s across 128b/130b NRZ and PAM4 256B FLITs.',
          tag: 'Link Physics',
          fragments: 1,
          takeaway:
            'Each PCIe generation doubles per-lane rate (Gen4 16 GT/s → Gen5 32 GT/s → Gen6 64 GT/s via PAM4); after 128b/130b or 256B FLIT/FEC and TLP packet headers, x4 links deliver ~7.2, ~14.2, and ~28.0 GB/s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Effective Unidirectional Throughput (x4 Lanes, After Physical Encoding & TLP Overhead)"
                defaultScale="linear"
                items={[
                  { label: 'SATA III (AHCI)', sublabel: '6 Gbps · 8b/10b (20% tax)', value: 0.6, displayValue: '0.6 GB/s', tone: 'danger' },
                  { label: 'PCIe Gen3 x4', sublabel: '8 GT/s · 128b/130b', value: 3.5, displayValue: '~3.5 GB/s', tone: 'warn' },
                  { label: 'PCIe Gen4 x4', sublabel: '16 GT/s · 128b/130b', value: 7.2, displayValue: '~7.2 GB/s', tone: 'accent' },
                  { label: 'PCIe Gen5 x4', sublabel: '32 GT/s · 128b/130b', value: 14.2, displayValue: '~14.2 GB/s', tone: 'teal' },
                  { label: 'PCIe Gen6 x4', sublabel: '64 GT/s · PAM4 256B FLIT', value: 28.0, displayValue: '~28.0 GB/s', tone: 'ok' },
                ]}
                footnote="Effective payload accounts for physical-layer framing (128b/130b for Gen3–5; 256B FLIT + CRC/FEC for Gen6) plus ~8–10% Transaction Layer Packet (TLP) header overhead."
              />
              <Fragment index={1}>
                <Derivation
                  title="PCIe x4 Link Math: From Raw GT/s to Effective Payload"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. PCIe Gen4 x4 (16 GT/s NRZ, 128b/130b encoding)',
                      tex: '\\text{Raw} = 4 \\times 16\\text{ Gbps} \\times \\frac{128}{130} \\times \\frac{1\\text{ B}}{8\\text{ b}} = 7.88\\text{ GB/s} \\xrightarrow{-\\text{TLP}} \\approx 7.2\\text{ GB/s}',
                      note: '128b/130b adds only 2 sync bits per 128 data bits (1.54% framing tax vs. SATA 8b/10b’s 20% tax). TLP packet headers take another ~8–10%.',
                    },
                    {
                      label: '2. PCIe Gen5 x4 (32 GT/s NRZ, 128b/130b encoding)',
                      tex: '\\text{Raw} = 4 \\times 32\\text{ Gbps} \\times \\frac{128}{130} \\times \\frac{1\\text{ B}}{8\\text{ b}} = 15.75\\text{ GB/s} \\xrightarrow{-\\text{TLP}} \\approx 14.2\\text{ GB/s}',
                      note: 'Doubles wire frequency from 16 GT/s to 32 GT/s per lane—common in modern enterprise E1.S / E3.S NVMe SSDs.',
                    },
                    {
                      label: '3. PCIe Gen6 x4 (64 GT/s PAM4, 256B FLIT + FEC)',
                      tex: '\\text{Raw} = 4 \\times 64\\text{ Gbps} \\times \\frac{236\\text{ B payload}}{256\\text{ B FLIT}} \\times \\frac{1}{8} \\approx 29.5\\text{ GB/s} \\xrightarrow{-\\text{TLP}} \\approx 28.0\\text{ GB/s}',
                      note: 'PAM4 packs 2 bits/symbol (4 voltage levels) to reach 64 GT/s without doubling clock speed; fixed 256-byte FLITs bundle CRC + Forward Error Correction (FEC) to fix bit errors at sub-nanosecond latency.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every M.2 or U.2/E3.S NVMe SSD typically connects over <strong>4 PCIe lanes (x4)</strong> directly to
                the CPU root complex (unlike SATA, which passes through a chipset Southbridge bottleneck). Let&apos;s decode
                the physics terms in the chart and derivation:
              </p>
              <ul>
                <li>
                  <strong>GT/s (GigaTransfers per second):</strong> Raw symbol transitions per lane per second. Under{' '}
                  <strong>NRZ (Non-Return-to-Zero)</strong> used by PCIe Gen3–Gen5, 1 symbol = 1 bit (0 or 1), so 16 GT/s
                  = 16 Gbps raw per lane.
                </li>
                <li>
                  <strong>128b/130b vs. 8b/10b:</strong> Legacy SATA III (6 Gbps) spent 2 out of every 10 bits on clock
                  recovery (20% loss → 4.8 Gbps = 600 MB/s max). PCIe Gen3+ uses <code>128b/130b</code> scrambling,
                  spending only 2 bits per 128 bits (1.54% loss).
                </li>
                <li>
                  <strong>PAM4 &amp; 256B FLIT (PCIe Gen6):</strong> Doubling analog NRZ signal frequency again to 64 GHz
                  suffers severe copper signal loss, so Gen6 switches to <strong>PAM4</strong> (4 voltage levels = 2 bits
                  per clock symbol at 32 Gbaud). Because 4 tighter voltage levels are noisier, Gen6 wraps packets in
                  fixed <strong>256-byte FLITs (Flow Control Units)</strong> containing 236–242 bytes of payload plus{' '}
                  <strong>CRC + lightweight FEC (Forward Error Correction)</strong> so bit flips are corrected in
                  hardware without costly retransmits.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'pcie-gen-and-littles-law',
          title: 'Worked Calculation: Little’s Law Queue Depth for PCIe Gen5 x4',
          subtitle: 'Calculate on paper why QD=1 uses 0.36% of a Gen5 SSD and why AHCI’s 32-slot limit starves modern NAND.',
          tag: 'Worked Queueing Math',
          fragments: 2,
          takeaway:
            'Saturating a PCIe Gen5 x4 SSD (~14.2 GB/s effective) at 4 KiB I/O requires ~3.47M IOPS; by Little’s Law (QD = λ · W), an 80 μs NAND latency mandates Queue Depth ≥ 278 in flight.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Little’s Law Applied to Bus Saturation</div>
                <MathFormula
                  tex="L = \lambda \cdot W \implies \text{QD}_{\min} = \lambda_{\max} \cdot W_{\text{NAND}}"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  <strong>Variables:</strong> <span className="mono">QD_min (L)</span> = minimum concurrent in-flight
                  commands; <span className="mono">λ_max</span> = target IOPS ceiling to fill the PCIe link;{' '}
                  <span className="mono">W_NAND</span> = single 4 KiB NAND read latency (assume{' '}
                  <span className="mono">80 μs = 80 × 10⁻⁶ s</span>).
                </div>
              </div>

              <Fragment index={1}>
                <Derivation
                  title="Hand Calculation: Minimum Queue Depth for 14.2 GB/s PCIe Gen5 x4 at 4 KiB"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Step 1: Convert Gen5 x4 Bandwidth Ceiling to 4 KiB IOPS',
                      tex: '\\lambda_{\\max} = \\frac{14.2 \\times 10^9\\text{ B/s}}{4,096\\text{ B/IO}} \\approx 3.47 \\times 10^6\\text{ IOPS (3.47M IOPS)}',
                      note: 'To fill the 14.2 GB/s pipe with small 4 KiB database blocks, the drive must retire 3.47 million commands every second.',
                    },
                    {
                      label: 'Step 2: Multiply by 80 μs Service Latency (Little’s Law)',
                      tex: '\\text{QD}_{\\min} = (3.47 \\times 10^6\\text{ ops/s}) \\times (80 \\times 10^{-6}\\text{ s}) \\approx 278\\text{ concurrent I/Os}',
                      note: 'Notice how seconds cancel! Even with zero queueing delay, 278 commands must be in flight simultaneously across the SSD’s internal NAND channels.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Concurrency Comparison Against the Gen5 x4 Ceiling</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Regime</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Queue Depth (L)</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Theoretical IOPS (L / 80 μs)</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>% of Gen5 x4 Link</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>Single Sync Thread</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">QD = 1</td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">12,500 IOPS</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--danger)' }} className="mono">0.36% (starved)</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>AHCI Hardware Cap</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">QD = 32</td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">400K max (&lt;100K real w/ locks)</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--warn)' }} className="mono">≤11.5% (capped)</td>
                      </tr>
                      <tr style={{ background: 'var(--ok-soft)' }}>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--ok)' }}><strong>NVMe Multi-Queue</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">QD ≥ 278 (e.g. 16 cores × 24)</td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">3,470,000 IOPS</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--ok)' }} className="mono">100% saturated</td>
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
                Walk through the calculation step-by-step to see why NVMe&apos;s deep queues are a mathematical necessity,
                not marketing fluff:
              </p>
              <ol>
                <li>
                  At <code>4,096 B</code> per random read, reaching <code>14.2 GB/s</code> requires{' '}
                  <code>3.47M IOPS</code>.
                </li>
                <li>
                  Each individual NAND flash die read still takes roughly <code>80 μs</code> (<code>0.00008 s</code>).
                  If you only submit 1 I/O at a time (<code>QD = 1</code>), you finish <code>1 / 0.00008 = 12,500 IOPS</code>—wasting{' '}
                  <strong>99.6%</strong> of the Gen5 SSD!
                </li>
                <li>
                  Even if AHCI had zero lock contention and zero SATA cable limit, its 32-command queue cap mathematically
                  tops out at <code>32 / 0.00008 = 400,000 IOPS</code>—only ~11.5% of a Gen5 drive. With NVMe giving 16+
                  CPU cores private queues of QD=24–32 each (total <code>QD = 384–512</code>), the drive hits full link
                  rate without queueing delay exploding.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'sqe-cqe-doorbells-prp-sgl',
      number: '4.1.2',
      title: 'SQE/CQE Layouts, Doorbell Coalescing & PRPs/SGLs',
      depth: 'internals',
      summary:
        'Inside the 64-byte Submission Queue Entry, 16-byte Completion Queue Entry, Phase Tag inversion, doorbell shadow buffers, and PRP vs. SGL DMA scatter-gather.',
      terms: ['SQE', 'CQE', 'Phase Tag', 'Doorbell', 'Shadow Doorbell', 'PRP', 'SGL'],
      slides: [
        {
          id: 'nvme-sqe-cqe-bitfields',
          title: '64-Byte SQE & 16-Byte CQE Hardware Contracts',
          subtitle: 'Every NVMe command fits in one 64-byte CPU cache line; every completion is 16 bytes with a self-inverting Phase Tag.',
          tag: 'Wire Structs',
          fragments: 2,
          takeaway:
            'A 64-byte SQE aligns to one x86/ARM cache line; the CQE Phase Tag (P) flips on every ring wraparound so the host detects new completions without extra MMIO reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">On-Canvas Field &amp; Acronym Guide (Read Before Inspecting Bits)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>SQ / SQE:</strong> Submission Queue / 64B Entry (16 DWords = 16 × 32-bit words).{' '}
                    <strong>CQ / CQE:</strong> Completion Queue / 16B Entry (4 DWords).{' '}
                    <strong>DMA (Direct Memory Access):</strong> SSD reads/writes host RAM directly without CPU copy.{' '}
                    <strong>OPC / CID:</strong> Opcode (Read/Write) &amp; 16-bit Command ID for out-of-order tracking.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>NSID / SLBA / NLB:</strong> Namespace ID, 64-bit Starting LBA, Number of Logical Blocks.{' '}
                    <strong>DPTR / MPTR:</strong> Data Pointer (<strong>PRP</strong> or <strong>SGL</strong>) &amp; Metadata Pointer.{' '}
                    <strong>SQHD / P / SCT:</strong> Controller SQ Head pointer, 1-bit <strong>Phase Tag (P)</strong>, Status Code Type.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <BitField
                  title="NVMe Submission Queue Entry (SQE — 64 Bytes / 16 DWords)"
                  wordWidthLabel="512-bit cache-line aligned"
                  defaultSelectedId="cdw0"
                  segments={[
                    {
                      id: 'cdw0',
                      bits: 'DW0 [31:0]',
                      name: 'OPC / PSDT / CID',
                      value: 'Read/Write + CID',
                      widthWeight: 2,
                      tone: 'accent',
                      description:
                        'Opcode (0x01 Write, 0x02 Read), Fused bits, PSDT (PRP or SGL Data Transfer: 00=PRP, 01/10=SGL), and 16-bit Command ID (CID) echoed back in CQE.',
                      hardwareEffect: 'CID lets completions return completely out-of-order across NAND channels.',
                    },
                    {
                      id: 'nsid',
                      bits: 'DW1',
                      name: 'NSID',
                      value: '1..N',
                      widthWeight: 1,
                      tone: 'teal',
                      description: '32-bit Namespace Identifier targeting an isolated LBA or ZNS namespace on the controller.',
                    },
                    {
                      id: 'mptr',
                      bits: 'DW4–5',
                      name: 'MPTR',
                      value: 'Metadata Ptr',
                      widthWeight: 1,
                      tone: 'default',
                      description: 'Optional host buffer for T10-PI end-to-end data protection tags (8B/64B metadata).',
                    },
                    {
                      id: 'dptr',
                      bits: 'DW6–9',
                      name: 'DPTR (PRP1/2 or SGL1)',
                      value: '128-bit DMA',
                      widthWeight: 3,
                      tone: 'purple',
                      description: '16-byte Data Pointer holding either PRP1+PRP2 (two 64-bit physical addresses) or an inline SGL descriptor.',
                      hardwareEffect: 'Controller DMA engine pulls/pushes host RAM directly without CPU copy.',
                    },
                    {
                      id: 'slba',
                      bits: 'DW10–12',
                      name: 'SLBA + NLB',
                      value: 'LBA64 + Len',
                      widthWeight: 2,
                      tone: 'ok',
                      description: '64-bit Starting Logical Block Address (DW10–11) and 0-based Number of Logical Blocks (DW12[15:0]).',
                    },
                    {
                      id: 'dspec',
                      bits: 'DW12–13',
                      name: 'DTYPE / DSPEC (FDP PID)',
                      value: 'Placement ID',
                      widthWeight: 2,
                      tone: 'warn',
                      description: 'Directive Type (DTYPE=2 for FDP) and Directive Specific (16-bit Placement Identifier in DW13[31:16]).',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <BitField
                  title="NVMe Completion Queue Entry (CQE — 16 Bytes / 4 DWords)"
                  wordWidthLabel="128-bit entry"
                  defaultSelectedId="phase"
                  segments={[
                    {
                      id: 'dw0',
                      bits: 'DW0 [31:0]',
                      name: 'Cmd Specific',
                      value: 'ZNS Append LBA',
                      widthWeight: 2,
                      tone: 'teal',
                      description: 'Returns command-specific output, notably the controller-assigned LBA for Zone Append!',
                    },
                    {
                      id: 'sqhd',
                      bits: 'DW2 [15:0]',
                      name: 'SQHD',
                      value: 'SQ Head',
                      widthWeight: 1,
                      tone: 'default',
                      description: 'Current Submission Queue Head pointer consumed by the controller (frees host ring slots).',
                    },
                    {
                      id: 'cid',
                      bits: 'DW3 [15:0]',
                      name: 'CID',
                      value: 'Cmd ID',
                      widthWeight: 1,
                      tone: 'accent',
                      description: 'Matches the SQE Command ID so the driver wakes the exact caller.',
                    },
                    {
                      id: 'phase',
                      bits: 'DW3 [16]',
                      name: 'P (Phase Tag)',
                      value: '0 ↔ 1 wrap',
                      widthWeight: 1,
                      tone: 'ok',
                      description: 'Inverted each time the controller wraps around the CQ ring. Eliminates zeroing CQ memory!',
                      hardwareEffect: 'Driver polls `(cqe.status & 1) == expected_phase` in L1/LLC cache.',
                    },
                    {
                      id: 'status',
                      bits: 'DW3 [31:17]',
                      name: 'Status Field (SCT/SC)',
                      value: '0 = OK',
                      widthWeight: 2,
                      tone: 'warn',
                      description: 'Status Code Type + Status Code (Generic, Media Error, ZNS Zone Full, DNR Do-Not-Retry).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through each segment of the <strong>64-byte SQE</strong> and <strong>16-byte CQE</strong> above
                to trace the hardware contract:
              </p>
              <ul>
                <li>
                  <strong>Why 64 bytes for SQE?</strong> Exactly one CPU cache line on x86/ARM. The host driver populates
                  DW0–DW15 in cacheable RAM before ringing the doorbell, preventing torn multi-line reads by the SSD&apos;s
                  PCIe DMA engine.
                </li>
                <li>
                  <strong>Why <code>CID</code> (Command ID)?</strong> Flash channels finish at wildly different speeds (an
                  SLC cache hit finishes in 20 μs while a QLC read behind a busy erase takes 150 μs). Echoing{' '}
                  <code>CID</code> in CQE DW3[15:0] lets the SSD complete commands in any order.
                </li>
                <li>
                  <strong>How the Phase Tag (P) eliminates MMIO reads and ring zeroing:</strong> On init, host memory for
                  the CQ is zeroed and the driver sets <code>expected_phase = 1</code>. For entries <code>0..N-1</code>,
                  the controller writes CQEs with <code>P = 1</code>. When the controller wraps back to slot 0, it flips
                  to writing <code>P = 0</code> (and the host flips <code>expected_phase</code> to 0). Checking{' '}
                  <code>cqe.phase == expected_phase</code> runs purely in L1/LLC CPU cache!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'prp-vs-sgl-worked-sizing',
          title: 'PRP vs. SGL Scatter-Gather DMA & Worked 4 KiB vs. 1 MiB Sizing',
          subtitle: 'How the SSD locates host RAM pages—and why a 1 MiB I/O needs 1 PRP List page vs. 1 inline SGL entry.',
          tag: 'DMA & Worked Sizing',
          fragments: 2,
          takeaway:
            'PRPs describe 4 KiB pages with zero per-entry length (requiring a 2,040 B PRP List page for a 1 MiB I/O); SGLs describe an entire contiguous 2 MiB hugepage in one 16-byte inline SQE descriptor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PrpVsSglSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Worked PRP Sizing (4 KiB Page, 8-Byte Ptrs)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Case A — 4 KiB Aligned I/O (1 page):</strong> Fits in <span className="mono">PRP1</span>{' '}
                        alone (<span className="mono">PRP2</span> unused). <strong>0 PRP List pages, 0 extra DMA reads!</strong>
                      </li>
                      <li>
                        <strong>Case B — 8 KiB Aligned I/O (2 pages):</strong> <span className="mono">PRP1</span> = page 0,{' '}
                        <span className="mono">PRP2</span> = page 1. Still <strong>0 extra DMA reads</strong>.
                      </li>
                      <li>
                        <strong>Case C — 1 MiB Aligned I/O (256 × 4 KiB pages):</strong> Page 0 goes in{' '}
                        <span className="mono">PRP1</span>. Remaining <span className="mono">255</span> pages need a{' '}
                        <strong>PRP List</strong> in host DRAM: <span className="mono">255 × 8 B = 2,040 B</span> (fits
                        inside 1 × 4,096 B page, max 512 entries = ~2 MiB). <span className="mono">PRP2</span> points to
                        that page, forcing <strong>1 extra PCIe DMA read</strong>!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      SGL Advantage: Hugepages &amp; Fabrics
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>1 MiB in ONE 16B Inline Descriptor:</strong> If the 1 MiB buffer sits inside a contiguous{' '}
                        <strong>2 MiB Hugepage</strong> (pre-pinned OS page), a single <span className="mono">SGL1</span>{' '}
                        (<span className="mono">Addr + Len = 1,048,576</span>) fits right inside SQE DW6–9:{' '}
                        <strong>0 PRP List pages, 0 extra DMA reads</strong>!
                      </li>
                      <li>
                        <strong>Sub-Page Holes (Bit Bucket):</strong> SGL Bit-Bucket entries tell the SSD to skip network
                        or checksum header bytes cleanly—impossible inside mid-transfer PRPs.
                      </li>
                      <li>
                        <strong>NVMe-oF Requirement:</strong> Fabrics (RDMA / TCP) mandate SGLs (including{' '}
                        <em>Keyed SGLs</em> carrying remote RDMA memory keys).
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
                Walk through the diagram from left to right and verify the <strong>4 KiB vs. 1 MiB PRP list sizing</strong>{' '}
                numbers by hand:
              </p>
              <ol>
                <li>
                  An NVMe <strong>PRP (Physical Region Page)</strong> pointer is an 8-byte (64-bit) physical address.
                  Inside the 64B SQE, <code>DPTR</code> (DW6–9) holds only 16 bytes—room for <code>PRP1</code> and{' '}
                  <code>PRP2</code>.
                </li>
                <li>
                  For a <strong>4 KiB</strong> aligned I/O (1 page), <code>PRP1</code> covers the entire transfer. For{' '}
                  <strong>8 KiB</strong> (2 pages), <code>PRP1</code> + <code>PRP2</code> cover both pages inline.
                </li>
                <li>
                  For a <strong>1 MiB</strong> aligned I/O (<code>1,048,576 / 4,096 = 256</code> pages), page 1 sits in{' '}
                  <code>PRP1</code>, leaving <code>255</code> pages. Because <code>PRP2</code> can hold only one 64-bit
                  address, it points to a 4 KiB <strong>PRP List</strong> array in host DRAM containing{' '}
                  <code>255 × 8 B = 2,040 bytes</code>. Notice one 4 KiB PRP List page holds{' '}
                  <code>4,096 / 8 = 512</code> pointers (covering ~2 MiB); if an I/O exceeds 2 MiB, slot 512 chains to a
                  second PRP List page!
                </li>
                <li>
                  <strong>SGL (Scatter-Gather List)</strong> replaces fixed 4 KiB page pointers with explicit{' '}
                  <code>[64-bit Addr | 32-bit Byte Length | Type]</code> descriptors, eliminating PRP List indirection on
                  hugepages and enabling NVMe over Fabrics.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'prp-vs-sgl-and-doorbells',
          title: 'Doorbell Batching, Shadow Doorbells, MSI-X & Ring State Trace',
          subtitle: 'How batched doorbells, VM shadow buffers, and interrupt coalescing eliminate PCIe MMIO bottlenecks.',
          tag: 'DMA & Rings',
          fragments: 1,
          takeaway:
            'Shadow doorbells avoid costly VM-Exits in virtual machines, doorbell batching writes SQ-Tail once per I/O burst, and interrupt coalescing + hybrid polling prevent CPU IRQ saturation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Doorbell Batching &amp; Shadow Doorbells</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    A <strong>Doorbell</strong> is a controller MMIO register holding the SQ Tail or CQ Head index.
                    Drivers populate 8–32 SQEs in cacheable DRAM and ring the SQ Tail doorbell <em>once</em> per batch.
                    In VMs, each MMIO write triggers an expensive VM-Exit; <strong>Shadow Doorbells</strong> let the
                    guest write into a shared RAM page and skip MMIO whenever the controller is already awake.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">MSI-X Pinning &amp; Interrupt Coalescing</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>MSI-X</strong> maps each CQ directly to its owning CPU core. At 2M+ IOPS, 1 interrupt per CQE
                    would drown the CPU; <strong>Interrupt Coalescing</strong> waits for <code>THR</code> completions or{' '}
                    <code>TIME</code> × 100 μs before firing, while Linux <code>blk-mq</code> switches to{' '}
                    <strong>hybrid polling (<code>io_poll</code>)</strong> under load.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <StateTrace
                  title="Trace: 4 KiB Read Submission, Doorbell Coalescing & Phase-Bit Completion (Ring Size = 4)"
                  columns={['Register / Ring Slot', 'Value', 'Transition']}
                  steps={[
                    {
                      label: 'Idle Ring',
                      summary: 'Host SQ tail=0, CQ head=0, expected_phase=1. Controller SQ head=0.',
                      status: 'normal',
                      state: {
                        'SQ[0] (Host RAM)': 'empty',
                        'SQ Tail Doorbell (MMIO)': '0',
                        'CQ[0].Phase (Host RAM)': '0 (stale)',
                        'CQ Head Doorbell (MMIO)': '0',
                      },
                    },
                    {
                      label: 'Write 2 SQEs (Batch)',
                      summary: 'Host writes CID=10 & CID=11 into SQ[0..1] in cacheable DRAM, then writes SQ Tail Doorbell ONCE with value 2 (doorbell batching).',
                      status: 'normal',
                      state: {
                        'SQ[0] (Host RAM)': 'READ LBA=500, CID=10, PRP1=0x8A000',
                        'SQ Tail Doorbell (MMIO)': '2 (coalesced write!)',
                        'CQ[0].Phase (Host RAM)': '0 (stale)',
                        'CQ Head Doorbell (MMIO)': '0',
                      },
                    },
                    {
                      label: 'Controller DMA + CQE',
                      summary: 'SSD fetches SQ[0..1] via PCIe DMA, reads NAND, DMAs 4 KiB to 0x8A000, posts CQE with P=1 to CQ[0..1], fires MSI-X (or awaits poll).',
                      status: 'ok',
                      state: {
                        'SQ[0] (Host RAM)': 'consumed (SQHD=2)',
                        'SQ Tail Doorbell (MMIO)': '2',
                        'CQ[0].Phase (Host RAM)': '1 (CID=11, Status=0) [NEW!]',
                        'CQ Head Doorbell (MMIO)': '0',
                      },
                    },
                    {
                      label: 'Host Reap + CQ DB',
                      summary: 'Host detects CQ[0].P == expected_phase (1), processes both completions, advances CQ Head Doorbell -> 2.',
                      status: 'ok',
                      state: {
                        'SQ[0] (Host RAM)': 'free (SQHD=2)',
                        'SQ Tail Doorbell (MMIO)': '2',
                        'CQ[0].Phase (Host RAM)': '1 (reaped)',
                        'CQ Head Doorbell (MMIO)': '2',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four states in the <code>StateTrace</code> above to watch how host DRAM and PCIe MMIO
                doorbells stay synchronized:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Idle Ring):</strong> Notice <code>CQ[0].Phase</code> starts at <code>0</code> while the
                  host looks for <code>expected_phase = 1</code>. Both doorbells sit at <code>0</code>.
                </li>
                <li>
                  <strong>Step 2 (Batch Submit):</strong> Instead of ringing the MMIO doorbell twice, the host writes both
                  64B SQEs (<code>CID=10, 11</code>) into cacheable DRAM, executes a write memory barrier, and rings{' '}
                  <code>SQ Tail Doorbell = 2</code> once (halving PCIe MMIO doorbell traffic).
                </li>
                <li>
                  <strong>Step 3 (Controller DMA + CQE):</strong> The SSD pulls SQ[0..1], DMAs the 4 KiB payload directly
                  into host physical address <code>0x8A000</code>, writes CQEs with <code>P = 1</code>, and updates{' '}
                  <code>SQHD = 2</code> so the host knows slots 0 and 1 can now be reused.
                </li>
                <li>
                  <strong>Step 4 (Host Reap):</strong> The host sees <code>CQ[0].P == 1</code>, processes both completions,
                  and writes <code>CQ Head Doorbell = 2</code> to free those CQ slots for the controller.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-nvme-queues',
          title: 'Retrieval Check: NVMe Multi-Queue & Phase Tag Mechanics',
          subtitle: 'Diagnose how NVMe eliminates AHCI stalls and detects completions.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A storage engineer profiles a 64-core server running 4 KiB random reads against a PCIe Gen5 x4 NVMe SSD. Under QD=1 per core, throughput stays low, while moving to blk-mq with per-core SQ/CQ pairs and batched submission pushes IOPS past 1.5M. A junior engineer claims the NVMe driver must issue an MMIO read to the controller's CQ-Tail register before popping each completion."
              prompt="Which statement accurately explains BOTH why NVMe scales past AHCI and how the host detects new completions?"
              options={[
                {
                  id: 'a',
                  label: 'NVMe uses 8b/10b SATA framing over PCIe lanes and polls the MMIO CQ-Tail register on every completion.',
                  detail: 'MMIO reads are required to avoid stale DRAM caches on x86.',
                },
                {
                  id: 'b',
                  label: 'Each core uses a lockless cacheable DRAM SQ/CQ pair with MSI-X steering; the host detects new CQEs via the cache-coherent Phase Tag (P) bit and only performs posted MMIO doorbell writes.',
                  detail: 'PCIe DMA writes into host RAM are cache-coherent on x86/ARM, so polling CQE.P hits L1/LLC with zero MMIO reads.',
                },
                {
                  id: 'c',
                  label: 'NVMe increases the single AHCI queue from 32 entries to 65,535 entries behind one global kernel spinlock.',
                  detail: 'A single larger queue is sufficient for 64 cores.',
                },
                {
                  id: 'd',
                  label: 'PRP1 and PRP2 require an MMIO write per 4 KiB page before the SSD controller can start DMA.',
                  detail: 'DMA descriptors cannot live in host DRAM.',
                },
              ]}
              correctId="b"
              explanation="NVMe eliminates AHCI's global lock and 32-command cap via up to 64K SQ/CQ pairs (1 per core) pinned to separate MSI-X vectors. Because PCIe DMA writes to host DRAM are cache-coherent, the SSD flips the CQE Phase Tag (P) bit on each ring wraparound; the host checks P in cacheable DRAM with zero MMIO reads and only issues posted MMIO writes to update SQ-Tail / CQ-Head doorbells."
            />
          ),
          terms: ['SQ', 'CQ', 'Phase Tag', 'MSI-X', 'blk-mq', 'MMIO doorbell'],
          notes: (
            <>
              <p>
                Walk through why each distractor fails:
              </p>
              <ul>
                <li>
                  <strong>Option A is wrong:</strong> PCIe Gen3–5 use <code>128b/130b</code> (not SATA&apos;s 8b/10b), and
                  there is no MMIO CQ-Tail register read on the NVMe fast path—PCIe DMA is cache-coherent into host DRAM.
                </li>
                <li>
                  <strong>Option C is wrong:</strong> Keeping one global spinlock would still serialize all 64 cores on
                  lock cache-line bouncing even with 65,535 slots.
                </li>
                <li>
                  <strong>Option D is wrong:</strong> <code>PRP1/PRP2</code> and PRP Lists reside inside cacheable host
                  DRAM; the SSD pulls them via DMA after a single posted SQ-Tail doorbell write.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
