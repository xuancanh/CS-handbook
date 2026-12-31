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

      <rect x="74" y="118" width="260" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="204" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Global Spinlock + 1 Queue × 32 NCQ Slots
      </text>

      <rect x="40" y="162" width="328" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="204" y="180" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Uncacheable MMIO Register Stalls (~2,000 CPU cycles/read)
      </text>
      <text x="204" y="196" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4–6 MMIO reads/IO · 1 shared IRQ · no MSI-X steering
      </text>
      <text x="204" y="214" textAnchor="middle" fontSize="8.2" fill="var(--danger)">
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
      <text x="612" y="190" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Cacheable Host DRAM Rings + 1 Posted MMIO Doorbell Write
      </text>
      <text x="612" y="206" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero uncacheable MMIO reads! Phase bit (P) signals CQE arrival
      </text>
      <text x="612" y="222" textAnchor="middle" fontSize="8.2" fill="var(--ok)">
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
      <text x="208" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        PRP (Physical Region Pages — PCIe Default)
      </text>
      <rect x="30" y="44" width="160" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="110" y="62" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        PRP1 (64-bit addr)
      </text>
      <text x="110" y="77" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Byte offset + 1st 4K page
      </text>

      <rect x="218" y="44" width="168" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="302" y="62" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        PRP2 (64-bit addr)
      </text>
      <text x="302" y="77" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        2nd 4K page OR PRP List ptr
      </text>

      <rect x="30" y="102" width="356" height="78" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="208" y="122" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Fixed 4 KiB / MPS Page Granularity
      </text>
      <text x="208" y="140" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Zero length field per entry after PRP1 (every slot = 1 page)
      </text>
      <text x="208" y="157" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        If I/O &gt; 8 KiB: PRP2 points to a contiguous 4K PRP List array
      </text>
      <text x="208" y="172" textAnchor="middle" fontSize="7.9" fill="var(--warn)">
        Limitation: intermediate segments cannot have sub-page holes
      </text>

      <rect x="418" y="10" width="388" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="612" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        SGL (Scatter-Gather List — Fabrics &amp; Hugepages)
      </text>
      <rect x="434" y="44" width="356" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="612" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        16B Descriptor: [64-bit Addr | 32-bit Byte Len | Type/SubType]
      </text>
      <text x="612" y="77" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Data Block · Bit Bucket (skip padding) · Segment / Last Segment
      </text>

      <rect x="434" y="102" width="356" height="78" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="612" y="122" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Arbitrary Byte Alignment &amp; Variable Length
      </text>
      <text x="612" y="140" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Describes a 2 MiB / 1 GiB hugepage in ONE 16-byte descriptor
      </text>
      <text x="612" y="157" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Required by NVMe-oF (RDMA / TCP) + Keyed SGL remote memory keys
      </text>
      <text x="612" y="172" textAnchor="middle" fontSize="7.9" fill="var(--ok)">
        Bit-bucket descriptors let hardware skip metadata headers cleanly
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
          id: 'ahci-vs-nvme-intuition',
          title: 'Stage 1 — Why AHCI Collapsed Under Multi-Core Flash',
          subtitle: 'One shared lock and 32 commands could not feed 16+ internal NAND channels.',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'AHCI serialized every CPU core behind one spinlock, 32 NCQ slots, and 4–6 uncacheable MMIO register reads; NVMe gives each core private lockless RAM rings and a single posted doorbell write.',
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
                      AHCI&apos;s Three Fatal Bottlenecks
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Single Queue × 32 Commands:</strong> Cannot keep 64+ NAND dies busy (needs QD 128–512+).</li>
                      <li><strong>Cross-Core Spinlock:</strong> Every core fights over the same <code>PxCI</code> command-issue bitmask.</li>
                      <li><strong>Uncacheable MMIO Reads:</strong> Every I/O incurs ~2,000-cycle PCIe non-posted register reads.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      NVMe&apos;s Architectural Inversion
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li><strong>64K Queue Pairs × 64K Entries:</strong> Every CPU core owns a lockless private <code>SQ</code>/<code>CQ</code> pair.</li>
                      <li><strong>MSI-X Core Pinning:</strong> Completions interrupt only the submitting core, preserving L1/L2 cache locality.</li>
                      <li><strong>Posted Writes Only:</strong> Host updates cacheable RAM rings and fires a single posted MMIO doorbell write.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>AHCI (Advanced Host Controller Interface)</strong> was standardized in 2004 for spinning
                SATA hard disks whose physical ceiling was ~150 random IOPS and ~150 MB/s. In that world, spending
                several thousand CPU cycles acquiring a controller spinlock and polling uncacheable MMIO registers
                over the PCIe bus was invisible compared to an 8 ms mechanical seek.
              </p>
              <p>
                Solid-state drives inverted the latency ratio by 100×: a modern NVMe SSD completes a 4 KiB read in{' '}
                <strong>50–80 μs</strong> across 16–32 parallel NAND channels. Under AHCI, multi-socket servers
                spend more time spinning on the HBA lock and stalling on uncacheable MMIO reads than transferring data,
                capping throughput below ~100K IOPS even before hitting the 6 Gbps (~600 MB/s) SATA wire ceiling.
              </p>
              <Callout kind="invariant" title="Zero Uncacheable Reads on the NVMe Fast Path">
                In NVMe, both Submission Queues (SQ) and Completion Queues (CQ) reside in normal{' '}
                <strong>cacheable host DRAM</strong>. The host driver NEVER issues an uncacheable MMIO read to check
                status on the fast path—it reads a cacheable Phase Tag bit in host RAM and issues only posted MMIO
                writes to the doorbell register.
              </Callout>
            </>
          ),
        },
        {
          id: 'pcie-gen-and-littles-law',
          title: 'Stage 2 — Queueing Bounds & PCIe Gen4 / Gen5 / Gen6 Throughput',
          subtitle: 'Applying Little’s Law to NAND parallelism and wire-level PCIe encoding overhead.',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway:
            'Saturating a PCIe Gen5 x4 SSD (~14 GB/s effective) at 4 KiB I/O requires ~3.5M IOPS; by Little’s Law (QD = λ · W), an 80 μs read latency mandates Queue Depth ≥ 280 in flight.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Effective Unidirectional Throughput (x4 Lanes, After 128b/130b or PAM4 Flit Overhead)"
                defaultScale="linear"
                items={[
                  { label: 'SATA III (AHCI)', sublabel: '6 Gbps · 8b/10b', value: 0.6, displayValue: '0.6 GB/s', tone: 'danger' },
                  { label: 'PCIe Gen3 x4', sublabel: '8 GT/s · 128b/130b', value: 3.5, displayValue: '~3.5 GB/s', tone: 'warn' },
                  { label: 'PCIe Gen4 x4', sublabel: '16 GT/s · 128b/130b', value: 7.2, displayValue: '~7.2 GB/s', tone: 'accent' },
                  { label: 'PCIe Gen5 x4', sublabel: '32 GT/s · 128b/130b', value: 14.2, displayValue: '~14.2 GB/s', tone: 'teal' },
                  { label: 'PCIe Gen6 x4', sublabel: '64 GT/s · PAM4 256B Flit', value: 28.0, displayValue: '~28.0 GB/s', tone: 'ok' },
                ]}
                footnote="Effective payload accounts for physical-layer encoding (128b/130b for Gen3–5; 256B Flit + FEC/CRC for Gen6) and TLP packet headers."
              />
              <Fragment index={1}>
                <Derivation
                  title="Little’s Law Derivation: Minimum Queue Depth to Saturate PCIe Gen5 x4"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Effective Gen5 x4 4 KiB IOPS Ceiling',
                      tex: '\\lambda_{\\max} = \\frac{14.2\\text{ GB/s}}{4096\\text{ B}} \\approx 3.47 \\times 10^6\\text{ IOPS}',
                      note: '3.47 million independent 4 KiB transactions per second.',
                    },
                    {
                      label: 'Little’s Law Concurrency Requirement',
                      tex: 'QD_{\\min} = \\lambda_{\\max} \\cdot W_{\\text{NAND}} = (3.47 \\times 10^6\\text{ s}^{-1}) \\cdot (80 \\times 10^{-6}\\text{ s}) \\approx 278',
                      note: 'At QD = 1 (synchronous I/O), 1 / 80 μs = 12.5K IOPS (<0.4% of link capacity). AHCI caps at QD = 32 (~11% of Gen5!).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two physical laws govern every NVMe deployment: <strong>PCIe lane serialization</strong> and{' '}
                <strong>Little&apos;s Law</strong> (<MathFormula tex="L = \lambda \cdot W" />). PCIe Gen3 through Gen5
                use NRZ signaling with 128b/130b encoding (~1.5% framing tax) plus Transaction Layer Packet (TLP) header
                overhead (~10% for small 4 KiB payloads, less for 128 KiB).
              </p>
              <p>
                <strong>PCIe Gen6 (64 GT/s)</strong> transitions to <strong>PAM4</strong> (Pulse Amplitude Modulation
                with 4 voltage levels = 2 bits/symbol) and fixed <strong>256-byte Flit mode</strong> with lightweight
                Forward Error Correction (FEC) to survive higher bit-error rates at 64 GT/s—doubling Gen5 bandwidth to
                ~28 GB/s effective over 4 lanes without blowing up tail latency.
              </p>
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
          title: 'Stage 3 — 64-Byte SQE & 16-Byte CQE Hardware Contracts',
          subtitle: 'Every NVMe command fits in one 64-byte CPU cache line; every completion is 16 bytes.',
          tag: 'Wire Structs',
          fragments: 1,
          takeaway:
            'A 64-byte SQE aligns to one x86/ARM cache line; the CQE Phase Tag (P) flips on every ring wraparound so the host detects new completions without extra MMIO reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                      'Opcode (0x01 Write, 0x02 Read), Fused bits, PSDT (00=PRP, 01/10=SGL), and 16-bit Command ID (CID) echoed back in CQE.',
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
              <Fragment index={1}>
                <BitField
                  title="NVMe Completion Queue Entry (CQE — 16 Bytes / 4 DWords)"
                  wordWidthLabel="128-bit entry"
                  defaultSelectedId="status"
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
                Notice the hardware-software symmetry of the <strong>64-byte SQE</strong> and{' '}
                <strong>16-byte CQE</strong>. Because an SQE equals exactly one 64-byte x86/ARM cache line, writing a
                command into host DRAM never tears across two cache lines if populated before updating the doorbell.
              </p>
              <p>
                The <strong>Phase Tag (P) bit</strong> (bit 0 of DW3[31:16], i.e., bit 16 of DW3) is an elegant circular-ring
                optimization: on boot, the CQ ring is zero-initialized and <code>expected_phase = 1</code>. When the
                controller writes a completion at index <code>0..N-1</code>, it sets <code>P = 1</code>. Once it wraps
                back to index <code>0</code>, it flips to <code>P = 0</code>. The host never has to clear old CQEs or
                read an MMIO CQ-tail register.
              </p>
            </>
          ),
        },
        {
          id: 'prp-vs-sgl-and-doorbells',
          title: 'PRPs vs. SGLs, Doorbell Coalescing & Ring State Trace',
          subtitle: 'How host DMA pointers and batched doorbells avoid PCIe MMIO bottlenecks.',
          tag: 'DMA & Rings',
          fragments: 1,
          takeaway:
            'PRPs optimize 4 KiB page lists with zero per-page length fields; SGLs handle arbitrary hugepage/fabric scatter-gather; shadow doorbells batch MMIO writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PrpVsSglSvg />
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
                <strong>Doorbell Batching &amp; Shadow Doorbells:</strong> Writing to an MMIO doorbell register crosses
                PCIe root complexes and wakes the SSD&apos;s doorbell processor. When submitting a batch (e.g., via{' '}
                <code>io_uring_submit()</code> or <code>blk-mq</code>&apos;s <code>bd-&gt;last</code> flag), the driver
                writes 8–32 SQEs to DRAM and rings the SQ Tail Doorbell <em>once</em>. In virtualized VMs (NVMe passthrough /
                emulation), every MMIO doorbell write triggers an expensive VM-Exit; NVMe&apos;s{' '}
                <strong>Doorbell Buffer Config</strong> (Shadow Doorbells) lets the guest write the tail index into a
                shared RAM page so the hypervisor/hardware only needs an MMIO kick when the queue goes from idle to busy.
              </p>
              <p>
                <strong>Interrupt Coalescing:</strong> At 2M+ IOPS, 1 MSI-X interrupt per CQE would saturate a CPU core
                in interrupt handlers. NVMe controllers offer configurable{' '}
                <strong>Interrupt Coalescing</strong> (<code>THR</code> = completion count threshold, <code>TIME</code> =
                max aggregation window in 100 μs units), while Linux <code>blk-mq</code> switches dynamically to{' '}
                <strong>hybrid IRQ + NAPI-style polling</strong> (<code>io_poll</code>) at high queue depths.
              </p>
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
            <p>
              Always remember: <strong>posted MMIO writes</strong> (doorbells) flow asynchronously down PCIe without
              stalling the CPU pipeline, whereas <strong>non-posted MMIO reads</strong> stall the CPU core for ~1–2 μs
              waiting for a PCIe Completion TLP. Avoiding MMIO reads on the fast path is one of NVMe&apos;s biggest wins.
            </p>
          ),
        },
      ],
    },
  ],
};
