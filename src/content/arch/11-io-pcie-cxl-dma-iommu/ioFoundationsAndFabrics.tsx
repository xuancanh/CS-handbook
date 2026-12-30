import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function BusTopologyEvolutionSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Evolution from legacy Front-Side Bus and Southbridge bottlenecks to modern CPU-integrated PCIe Root Complex and coherent DDR5/CXL fabric"
    >
      <defs>
        <marker id="busArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left: Legacy FSB + Northbridge/Southbridge */}
      <rect x="14" y="10" width="382" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="205" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--danger)">
        Legacy Shared-Bus Bottleneck (FSB + North/Southbridge)
      </text>

      <rect x="135" y="42" width="140" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="205" y="62" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        CPU Socket
      </text>

      <line x1="205" y1="74" x2="205" y2="96" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#busArrow)" />
      <text x="285" y="89" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Shared FSB (~10 GB/s)
      </text>

      <rect x="115" y="98" width="180" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="205" y="114" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Northbridge (MCH)
      </text>
      <text x="205" y="126" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        DRAM + AGP/PCIe contend on FSB
      </text>

      <line x1="205" y1="132" x2="205" y2="154" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#busArrow)" />
      <rect x="95" y="156" width="220" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="205" y="174" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Southbridge / PCH (Shared 33 MHz PCI / ISA)
      </text>
      <text x="205" y="190" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        133 MB/s shared bus · Port I/O 0x60..0x3F8
      </text>
      <text x="205" y="203" textAnchor="middle" fontSize="8" fill="var(--danger)">
        100GbE (12.5 GB/s) would saturate bus 94×!
      </text>

      {/* Right: Modern Integrated SoC Root Complex */}
      <rect x="414" y="10" width="392" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="610" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--ok)">
        Modern Integrated Root Complex (Point-to-Point Lanes)
      </text>

      <rect x="434" y="42" width="352" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="610" y="60" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--accent)">
        CPU Die / IOD: Cores + LLC + Integrated IMC + PCIe RC
      </text>
      <rect x="448" y="70" width="154" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="525" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        8–12 Ch DDR5 IMC
      </text>
      <text x="525" y="99" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~460 GB/s · ~90 ns
      </text>
      <rect x="618" y="70" width="154" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="695" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        PCIe 5.0/6.0 Root + IOMMU
      </text>
      <text x="695" y="99" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        80–128 lanes · DDIO to LLC
      </text>

      <line x1="505" y1="114" x2="505" y2="148" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#busArrow)" />
      <line x1="695" y1="114" x2="695" y2="148" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#busArrow)" />

      <rect x="434" y="150" width="152" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="510" y="169" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        NVMe Gen5 x4 / 400GbE
      </text>
      <text x="510" y="185" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        14 GB/s · 50 GB/s full-duplex
      </text>
      <text x="510" y="199" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Dedicated point-to-point SerDes
      </text>

      <rect x="604" y="150" width="182" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="695" y="169" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        PCIe Gen5 x16 GPU / CXL
      </text>
      <text x="695" y="185" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        128 GB/s bidir · ~500 ns MMIO
      </text>
      <text x="695" y="199" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        DMA bypasses CPU cores
      </text>
    </svg>
  );
}

function AmbaAxiChiSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="AMBA AXI4 five decoupled channels with VALID and READY handshakes alongside coherent AMBA CHI mesh packetized interconnect"
    >
      <defs>
        <marker id="axiArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left: AXI4 5 Channels */}
      <rect x="14" y="10" width="446" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="237" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--accent)">
        AMBA AXI4: 5 Decoupled Burst Channels (VALID / READY Handshake)
      </text>

      <rect x="28" y="46" width="112" height="154" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="84" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        AXI Manager
      </text>
      <text x="84" y="84" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        CPU / DMA / GPU
      </text>
      <text x="84" y="114" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Issues AxID tags
      </text>
      <text x="84" y="130" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Out-of-order OK
      </text>
      <text x="84" y="146" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        across diff IDs
      </text>

      <rect x="334" y="46" width="112" height="154" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="390" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        AXI Subordinate
      </text>
      <text x="390" y="84" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        DRAM / SRAM / Periph
      </text>
      <text x="390" y="114" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        In-order per ID
      </text>
      <text x="390" y="130" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        VALID &amp;&amp; READY
      </text>
      <text x="390" y="146" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        transfers beat
      </text>

      {[
        { y: 58, label: 'AW (Write Addr + AxCACHE)', dir: 'right', color: 'var(--accent)' },
        { y: 88, label: 'W (Write Data + WLAST)', dir: 'right', color: 'var(--accent)' },
        { y: 118, label: 'B (Write Resp: OKAY/SLVERR)', dir: 'left', color: 'var(--ok)' },
        { y: 148, label: 'AR (Read Addr + AxPROT)', dir: 'right', color: 'var(--purple)' },
        { y: 178, label: 'R (Read Data + RLAST)', dir: 'left', color: 'var(--purple)' },
      ].map((ch) => (
        <g key={ch.label}>
          <line
            x1={ch.dir === 'right' ? 144 : 330}
            y1={ch.y}
            x2={ch.dir === 'right' ? 330 : 144}
            y2={ch.y}
            stroke={ch.color}
            strokeWidth="1.7"
            markerEnd="url(#axiArrow)"
          />
          <rect x="158" y={ch.y - 12} width="158" height="17" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="237" y={ch.y} textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
            {ch.label}
          </text>
        </g>
      ))}

      {/* Right: AMBA CHI Coherent Mesh */}
      <rect x="476" y="10" width="330" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="641" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--purple)">
        AMBA CHI: Packetized Coherent SoC Mesh
      </text>
      <text x="641" y="45" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        ARM Neoverse / Server SoCs (Replaces AXI/ACE Buses)
      </text>

      {[
        { x: 494, y: 60, title: 'RN-F (CPU Cluster)', sub: 'Fully Coherent Req', tone: 'var(--accent)' },
        { x: 652, y: 60, title: 'RN-I (PCIe / DMA)', sub: 'I/O Coherent Req', tone: 'var(--warn)' },
        { x: 494, y: 136, title: 'HN-F (Home + SLC)', sub: 'Directory + Snoop Filter', tone: 'var(--purple)' },
        { x: 652, y: 136, title: 'SN-F (DDR5 / HBM)', sub: 'Memory Subordinate', tone: 'var(--ok)' },
      ].map((n) => (
        <g key={n.title}>
          <rect x={n.x} y={n.y} width="136" height="50" rx="6" fill="var(--bg-elevated)" stroke={n.tone} strokeWidth="1.5" />
          <text x={n.x + 68} y={n.y + 21} textAnchor="middle" fontSize="8.8" fontWeight="750" fill={n.tone}>
            {n.title}
          </text>
          <text x={n.x + 68} y={n.y + 37} textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.sub}
          </text>
        </g>
      ))}

      <line x1="630" y1="85" x2="652" y2="85" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="630" y1="161" x2="652" y2="161" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="562" y1="110" x2="562" y2="136" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="720" y1="110" x2="720" y2="136" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="641" y="204" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        REQ / RSP / SNP / DAT flit channels · Credit flow control
      </text>
    </svg>
  );
}

function PcieStackCreditsSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="PCIe 3-layer stack showing Transaction Layer Packets, Data Link Layer Ack/Nak replay and credit flow control, and Physical Layer SerDes lanes"
    >
      {/* Left: PCIe Protocol Stack */}
      <rect x="14" y="10" width="466" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="247" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--text)">
        PCIe Layered Packet Architecture (Full-Duplex Dual-Simplex)
      </text>

      <rect x="28" y="44" width="438" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="40" y="62" fontSize="9.8" fontWeight="750" fill="var(--accent)">
        1. Transaction Layer (TLPs)
      </text>
      <text x="40" y="79" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        3/4DW Header + Payload + ECRC · MemRd (Non-Posted) | MemWr (Posted) | CplD
      </text>

      <rect x="28" y="100" width="438" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="40" y="118" fontSize="9.8" fontWeight="750" fill="var(--purple)">
        2. Data Link Layer (DLLPs + Replay Buffer)
      </text>
      <text x="40" y="135" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SeqNum + LCRC · Ack/Nak retry · InitFC/UpdateFC (P / NP / Cpl Credits)
      </text>

      <rect x="28" y="158" width="438" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="40" y="175" fontSize="9.6" fontWeight="750" fill="var(--ok)">
        3. Physical Layer (SerDes Lanes ×1..×16)
      </text>
      <text x="40" y="191" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Differential Tx/Rx pairs · 128b/130b (Gen3–5) · 256B Flit + PAM4 (Gen6)
      </text>

      {/* Right: Credit Pools & Gen Bandwidth */}
      <rect x="496" y="10" width="310" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="651" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        3 Independent Flow-Control Credit Pools
      </text>

      {[
        { y: 44, name: 'Posted (P): MemWr, Msg', note: 'Never blocks on NP/Cpl!', color: 'var(--warn)' },
        { y: 80, name: 'Non-Posted (NP): MemRd, Cfg', note: 'Requires Cpl credits first', color: 'var(--accent)' },
        { y: 116, name: 'Completion (Cpl): Cpl / CplD', note: 'Highest priority (breaks deadlock)', color: 'var(--ok)' },
      ].map((p) => (
        <g key={p.name}>
          <rect x="510" y={p.y} width="282" height="30" rx="5" fill="var(--bg-elevated)" stroke={p.color} />
          <text x="520" y={p.y + 13} fontSize="8.5" fontWeight="700" fill={p.color}>
            {p.name}
          </text>
          <text x="520" y={p.y + 24} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {p.note}
          </text>
        </g>
      ))}

      <rect x="510" y="154" width="282" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="651" y="170" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        x16 Unidir Raw Payload Bandwidth
      </text>
      <text x="651" y="187" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Gen3: 15.8 · Gen4: 31.5 · Gen5: 63 · Gen6: 121 GB/s
      </text>
    </svg>
  );
}

export const ioFoundationsAndFabricsTopic: Topic = {
  id: 'io-foundations-and-fabrics',
  number: '8.1',
  title: 'I/O Foundations, Ordering Invariants & On-Chip / PCIe Fabrics',
  summary:
    'From Port I/O vs. MMIO and polling vs. DMA to formal producer–consumer posted-write ordering invariants (dma_wmb()), SoC AMBA AXI/CHI interconnects, and PCIe TLP/DLLP credit flow control.',
  status: 'ready',
  sections: [
    {
      id: 'mmio-pio-bus-and-dma-intuition',
      number: '8.1.1',
      title: 'MMIO vs. Port I/O, Bus Bottlenecks & Polling vs. Interrupts vs. DMA',
      depth: 'concept',
      summary:
        'Why shared CPU/Southbridge buses collapsed under multi-gigabit I/O, how Memory-Mapped I/O replaces Port I/O, and the exact cycle-cost intuition separating polling, interrupts, and DMA.',
      prerequisites: [
        'Arch Ch. 1 (Stored-Program CPU, Registers & RAM Latency)',
        'Arch Ch. 6 (Virtual Memory Page Tables & Cache Lines)',
      ],
      terms: [
        'Port I/O',
        'MMIO',
        'BAR (Base Address Register)',
        'Uncacheable (UC)',
        'Write-Combining (WC)',
        'Polling',
        'Interrupts',
        'DMA (Direct Memory Access)',
      ],
      slides: [
        {
          id: 'io-bus-bottlenecks-and-hierarchy',
          title: 'Why I/O Architecture Exists: From Shared Buses to Integrated Root Complexes',
          subtitle: 'Tracing the physics and queuing bottlenecks between 5 GHz CPU cores and microsecond-scale peripherals.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'Modern CPUs integrate DDR5 controllers and point-to-point PCIe Root Complexes onto the processor die/IOD so high-rate NICs and NVMe SSDs never share a single slow Southbridge bus.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BusTopologyEvolutionSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      Worked Scale Check: 100GbE Line Rate
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      100 Gbps ÷ 8 = 12.5 GB/s. At 64 B packets (+20 B IFG/preamble = 84 B): 148.8 Mpps →{' '}
                      <strong>1 packet every 6.72 ns</strong>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      Why CPU Loads Can&apos;t Touch Devices Per-Packet
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      One uncached PCIe MMIO round-trip takes <strong>~400–600 ns</strong> (≈2,000 CPU cycles) — 75×
                      slower than the 6.72 ns packet budget!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Root Complex', 'Front-Side Bus', '100GbE packet budget', 'MMIO latency'],
          notes: (
            <>
              <p>
                Early PCs routed every peripheral through a shared multi-drop parallel bus (ISA at ~8 MB/s, 32-bit PCI at
                133 MB/s) hanging off a Southbridge chip behind a shared Front-Side Bus (FSB). Two structural flaws doomed
                shared buses above ~100 MB/s:
              </p>
              <ul>
                <li>
                  <strong>Electrical Reflection &amp; Skew:</strong> Multi-drop stubs create capacitive reflections,
                  capping parallel clock speeds, while clock skew across 32/64 traces breaks timing at GHz rates.
                </li>
                <li>
                  <strong>Arbitration &amp; Contention:</strong> Only one master could drive the bus at a time — so a
                  disk burst stalled CPU DRAM refills.
                </li>
              </ul>
              <p>
                Modern CPUs (Intel Xeon, AMD EPYC, Apple Silicon, AWS Graviton) integrate the{' '}
                <strong>PCIe Root Complex</strong> and memory controllers directly onto the CPU package (or central I/O
                Die), replacing shared buses with differential point-to-point serial lanes (<strong>SerDes</strong>).
              </p>
            </>
          ),
        },
        {
          id: 'mmio-vs-port-io',
          title: 'Port I/O vs. Memory-Mapped I/O (MMIO): How CPUs Address Devices',
          subtitle: 'Why modern architectures use normal load/store instructions mapped as Uncacheable (UC) or Write-Combining (WC) pages.',
          tag: 'CPU ↔ Device Interface',
          fragments: 2,
          takeaway: 'MMIO maps device registers into the physical address space via PCIe BARs, letting standard PTE permissions isolate devices while UC/WC attributes suppress speculative caching.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title">Legacy Port I/O (x86 IN / OUT)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Separate 16-bit Space:</strong> 64 KiB isolated address space (<code>0x0000–0xFFFF</code>)
                        accessed only by special opcodes (<code>IN AL, DX</code> / <code>OUT DX, AL</code>).
                      </li>
                      <li>
                        <strong>Pipeline Serialization:</strong> Forces strict core serialization (stalls OoO ROB) and
                        cannot be granted selectively per page using standard page tables (relies on coarse TSS I/O
                        permission bitmaps).
                      </li>
                      <li>
                        <strong>Status Today:</strong> Deprecated for high-speed PCIe; remains only for legacy PC timers,
                        serial UART <code>0x3F8</code>, and ACPI power ports.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Memory-Mapped I/O (MMIO via PCIe BARs)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Unified Physical Space:</strong> Firmware/OS programs each device&apos;s{' '}
                        <strong>BAR (Base Address Register)</strong> with a physical aperture (e.g.,{' '}
                        <code>0xFB00_0000</code>); ordinary <code>MOV</code>/<code>STR</code> hit device registers.
                      </li>
                      <li>
                        <strong>OS Page-Table Isolation:</strong> Kernel can safely <code>mmap()</code> one 4 KiB
                        doorbell page into a specific user process (RDMA, DPDK, GPU) using normal PTE R/W bits!
                      </li>
                      <li>
                        <strong>Memory Type Rules:</strong> Control registers MUST be mapped{' '}
                        <strong>Uncacheable (<code>UC</code> / ARM <code>Device-nGnRnE</code>)</strong> so reads aren&apos;t
                        cached or speculatively prefetched; framebuffers/TX rings use{' '}
                        <strong>Write-Combining (<code>WC</code>)</strong> to burst 64 B PCIe writes.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <BitField
                  title="x86-64 Memory Attribute / PAT Selection for MMIO vs. DRAM Pages"
                  wordWidthLabel="Physical Address Space Regions"
                  defaultSelectedId="mmio-uc"
                  segments={[
                    {
                      id: 'dram-wb',
                      bits: 'WB (PAT 0)',
                      name: 'Write-Back RAM',
                      value: 'Cached + Speculative',
                      widthWeight: 1.3,
                      tone: 'ok',
                      description: 'Normal coherent DRAM: CPU caches, reorders, and speculatively prefetches 64 B lines.',
                      hardwareEffect: 'NEVER map device registers WB — stale reads and missing doorbells!',
                    },
                    {
                      id: 'mmio-wc',
                      bits: 'WC (PAT 1)',
                      name: 'Write-Combining BAR',
                      value: '64B Burst Writes',
                      widthWeight: 1.2,
                      tone: 'purple',
                      description: 'Buffers adjacent stores in CPU WC buffers and emits one 64 B PCIe MemWr TLP.',
                      hardwareEffect: 'Used for GPU VRAM apertures & NIC BlueFlame/doorbell descriptors; needs SFENCE.',
                    },
                    {
                      id: 'mmio-uc',
                      bits: 'UC (PAT 3)',
                      name: 'Uncacheable MMIO',
                      value: 'Exact Accesses',
                      widthWeight: 1.3,
                      tone: 'warn',
                      description: 'Every load/store goes straight to PCIe Root Complex with zero caching or merging.',
                      hardwareEffect: 'Mandatory for status registers where reading clears an IRQ flag (read side-effects).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          terms: ['Port I/O', 'MMIO', 'BAR', 'UC', 'WC', 'read side effects'],
          notes: (
            <>
              <p>
                Why can&apos;t the CPU cache an MMIO control register? Two reasons: (1) a device updates its status
                register asynchronously without participating in CPU L1/L2 snoop invalidation, and (2) many hardware
                registers have <strong>read side effects</strong> (e.g., reading an RX FIFO pops the next byte, or reading
                an Interrupt Status Register clears pending bits). Speculative execution or hardware prefetching into an
                MMIO page would corrupt device state — which is why <code>UC</code> (x86) and{' '}
                <code>Device-nGnRnE</code> (ARM64: non-Gathering, non-Reordering, no Early Write Ack) suppress speculation.
              </p>
              <Callout kind="production" title="Write-Combining (WC) in High-Frequency NICs & GPUs">
                Issuing 16 separate 4-byte <code>UC</code> MMIO writes sends 16 tiny PCIe TLP headers (~16 B header per
                4 B data = 80% header waste!). Mapping a device&apos;s transmit doorbell buffer as{' '}
                <strong>Write-Combining (<code>WC</code>)</strong> lets the CPU pack a full 64-byte descriptor into its
                WC buffer and emit a single PCIe <code>MemWr</code> TLP — used by NVIDIA Mellanox ConnectX &ldquo;BlueFlame&rdquo;
                and Intel/AMD GPU command rings.
              </Callout>
            </>
          ),
        },
        {
          id: 'polling-interrupts-dma-intuition',
          title: 'Polling vs. Interrupts vs. DMA: Worked 4 KiB Transfer Cost',
          subtitle: 'Quantifying why CPU-driven Programmed I/O collapses at high bandwidth and how DMA hands bulk transfer to hardware.',
          tag: 'Worked Quantitative Example',
          fragments: 1,
          takeaway: 'DMA reduces CPU per-4 KiB involvement from ~512–1,024 blocking MMIO loops down to writing one 16–64 B descriptor + ringing one 4 B doorbell, freeing >98% of core cycles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="CPU Cycles Consumed to Transfer One 4 KiB NVMe Block (3.0 GHz Core)"
                defaultScale="log"
                items={[
                  {
                    label: '1. PIO Polling (512 × 8B MMIO reads)',
                    sublabel: 'Core stalls ~500 ns per uncached read',
                    value: 768000,
                    displayValue: '~768,000 cyc (256 µs core 100% blocked)',
                    tone: 'danger',
                  },
                  {
                    label: '2. Interrupt-per-64B (64 IRQs × ~3,000 cyc)',
                    sublabel: 'Trap + save regs + ISR + MMIO read',
                    value: 192000,
                    displayValue: '~192,000 cyc (IRQ storm destroys L1/BTB)',
                    tone: 'warn',
                  },
                  {
                    label: '3. DMA + 1 MSI-X IRQ (or Coalesced Batch)',
                    sublabel: 'Write 64B SQE + 1 UC Doorbell + 1 IRQ',
                    value: 3400,
                    displayValue: '~3,400 cyc (~1.1 µs total; <300 cyc if polled)',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: DMA engines transfer the 4 KiB payload autonomously across PCIe while the CPU core executes unrelated threads or sleeps in C-states."
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
                    When Polling Beats Interrupts (The Crossover Rule)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    An OS interrupt trap + context save/restore + cache-cold ISR costs <strong>~1–2 µs (~3,000–6,000 cycles)</strong>.
                    If packets or NVMe completions arrive every <strong>&lt;2 µs</strong> (e.g., 100GbE at 115 Mpps or
                    Optane/Gen5 NVMe IOPS &gt;500k/core), polling (Linux NAPI, <code>io_uring IOPOLL</code>, DPDK) is
                    strictly cheaper and avoids livelock — whereas at low rate (&lt;50k/s), interrupts let cores sleep!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Programmed I/O (PIO)', 'DMA engine', 'interrupt livelock', 'NAPI', 'IOPOLL'],
          notes: (
            <p>
              This worked crossover explains almost all modern OS and networking I/O design: at low IOPS,{' '}
              <strong>interrupts</strong> save power and CPU; under high sustained load, interrupt handling wastes more
              cycles than the work itself (classic Mogul &amp; Ramakrishnan 1997 <em>Receive Livelock</em>), so drivers
              disable interrupts and switch to <strong>adaptive polling</strong> (Linux NAPI, NVMe polling queues) until
              the ring drains.
            </p>
          ),
        },
        {
          id: 'io-foundations-check',
          title: 'Retrieval Check: MMIO Attributes, Polling Crossover & DMA',
          subtitle: 'Predict what fails when device registers are mapped incorrectly or driven by per-block PIO.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer maps a PCIe NIC's hardware Interrupt Status Register (which clears pending status bits on hardware read) as Write-Back (WB) instead of Uncacheable (UC), and observes missed completions under load."
              prompt="Why does Write-Back (WB) mapping break this MMIO register, and how does DMA avoid per-word MMIO stalls on packet payloads?"
              options={[
                {
                  id: 'a',
                  label: 'WB forces x86 IN/OUT serialization; DMA uses Port I/O bursts instead of physical RAM',
                  detail: 'WB applies to normal memory-mapped pages, not x86 IN/OUT opcodes, and DMA targets RAM via PCIe',
                },
                {
                  id: 'b',
                  label: 'WB prevents the CPU from using virtual addresses; DMA bypasses MMIO by writing directly to CPU L1i',
                  detail: 'Both WB and UC pages use virtual-to-physical translation in the MMU, and DMA targets DRAM/LLC, not L1i',
                },
                {
                  id: 'c',
                  label: 'WB caches stale register values in L1/L2 and permits speculative reads that trigger destructive read side effects; DMA lets the NIC stream full payloads directly into RAM from a single descriptor + doorbell',
                  detail: 'UC suppresses caching and speculation on device registers, while DMA amortizes the ~500 ns MMIO cost over whole 4 KiB+ buffers',
                },
                {
                  id: 'd',
                  label: 'WB merges reads into 64-byte Write-Combining bursts; DMA increases CPU cycle cost per byte compared to PIO',
                  detail: 'Write-Combining merges stores (not reads), and DMA cuts CPU cost by orders of magnitude vs. PIO',
                },
              ]}
              correctId="c"
              explanation="Device registers do not participate in CPU L1/L2 cache coherence and often mutate state on reads (read side effects), so mapping them Write-Back (WB) serves stale cached values and allows speculative CPU reads to silently clear status bits. Uncacheable (UC) forces exact, non-speculative register reads/writes, while DMA lets the device push/pull entire buffers directly to/from host RAM using one small ring descriptor and doorbell."
            />
          ),
          terms: ['Write-Back vs. UC', 'speculative MMIO read', 'DMA'],
          notes: (
            <p>
              In Linux kernel drivers, <code>ioremap()</code> maps PCIe BARs as <code>UC</code> (or{' '}
              <code>ioremap_wc()</code> explicitly for safe Write-Combining command/framebuffer apertures).
            </p>
          ),
        },
      ],
    },
    {
      id: 'ordering-invariants-and-axi-pcie-fabrics',
      number: '8.1.2',
      title: 'Posted-Write Ordering Invariants & AMBA AXI / PCIe Fabric Internals',
      depth: 'mechanism',
      summary:
        'Formal producer–consumer ordering invariants for DMA descriptors + MMIO doorbells (dma_wmb() and PCIe posted-write flushing), on-chip AMBA AXI4/CHI fabrics, and PCIe TLP/DLLP credit flow control.',
      prerequisites: [
        'Section 8.1.1 (MMIO UC/WC & DMA Descriptors)',
        'Arch Ch. 7.3 (Store Buffers & Weak Memory Consistency Models)',
      ],
      terms: [
        'dma_wmb() / dma_rmb()',
        'Posted vs. Non-Posted TLP',
        'PCIe Producer-Consumer Ordering',
        'AMBA AXI4 / CHI',
        'TLP / DLLP',
        'Flow Control Credits',
        'Ack/Nak Replay',
      ],
      slides: [
        {
          id: 'posted-write-ordering-invariants',
          title: 'Formal Ordering Invariants: dma_wmb() & PCIe Posted-Write Flushing',
          subtitle: 'Why two distinct ordering boundaries exist between CPU cores, coherent RAM, and the PCIe fabric.',
          tag: 'Formal Theory & Invariants',
          fragments: 2,
          takeaway: 'Correct DMA submission requires two invariants: (1) dma_wmb() orders coherent descriptor stores before the uncacheable MMIO doorbell, and (2) an MMIO readl() flushes prior PCIe posted writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Producer–Consumer DMA Ordering Invariants (Host Driver ↔ PCIe Endpoint)"
                steps={[
                  {
                    label: 'Invariant 1 (CPU → RAM vs. MMIO Doorbell): Descriptor Visibility Before Doorbell',
                    tex: '\\text{Store}(\\text{Desc}_{\\text{WB}}) \\;\\xrightarrow{\\text{dma\\_wmb()}}\\; \\text{Store}(\\text{Doorbell}_{\\text{UC}})',
                    note: 'Because Descriptor sits in coherent Write-Back RAM while Doorbell targets Uncacheable MMIO, weak architectures (ARM64/RISC-V) can let the MMIO store overtake the RAM store in the store buffer unless fenced by DMB OSHST / fence ow,o!',
                  },
                  {
                    label: 'Invariant 2 (PCIe Fabric): Posted Writes vs. Non-Posted Reads',
                    tex: '\\text{Posted MemWr}_1 \\;\\prec_{\\text{PCIe}}\\; \\text{Posted MemWr}_2 \\quad\\text{and}\\quad \\text{Posted MemWr} \\;\\prec_{\\text{PCIe}}\\; \\text{Non-Posted CplD}',
                    note: 'PCIe guarantees a Non-Posted Read Completion (CplD) CANNOT overtake any earlier Posted MemWr traveling in the same direction — so an MMIO readl() forces all prior MMIO writel()s to reach the endpoint!',
                  },
                  {
                    label: 'Invariant 3 (Device → CPU Completion): DMA Payload Before IRQ / CQE Read',
                    tex: '\\text{DMA MemWr(Payload)} \\;\\prec_{\\text{PCIe}}\\; \\text{Posted MemWr(CQE/MSI-X)} \\quad;\\quad \\text{Load(CQE)} \\;\\xrightarrow{\\text{dma\\_rmb()}}\\; \\text{Load(Payload)}',
                    note: 'PCIe ensures the device payload write arrives before its completion/MSI-X write in the same direction; on the CPU side, dma_rmb() ensures the core does not speculatively load payload bytes before observing valid CQE ownership.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                    Why PCIe Has Posted Writes (And Why They Trap Drivers)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    PCIe <code>MemWr</code> TLPs are <strong>Posted</strong> (fire-and-forget: sender gets no TLP
                    completion back) so DMA and MMIO bursts stream at full link rate. Consequence: after{' '}
                    <code>writel(val, reg)</code> returns in C, the write may still sit inside Root Complex or switch
                    buffers! If you start a <code>udelay(10)</code> reset timer immediately, the device may not even see
                    the write until after the timer expires unless you issue a dummy <code>readl(reg)</code> flush.
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                    Linux Kernel Barrier Mapping (x86-64 vs. ARM64)
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    dma_wmb(): x86 = barrier() (TSO orders WB→UC) · ARM64 = dmb oshst | writel() also includes wmb()
                    before MMIO, whereas writel_relaxed() omits it for batched multi-register setup!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['dma_wmb()', 'dma_rmb()', 'Posted MemWr', 'Non-Posted CplD', 'writel_relaxed'],
          notes: (
            <p>
              This bridges Chapter 7&apos;s memory consistency models directly into hardware I/O: on weakly ordered CPUs
              (ARM64, Power, RISC-V), stores to coherent RAM and stores to MMIO Device apertures travel on separate
              internal paths. <code>dma_wmb()</code> compiles to <code>dmb oshst</code> (Outer Shareable Store Barrier),
              spanning the CPU cores and the coherent I/O root complex without stalling unrelated loads or across the
              entire cluster unnecessarily.
            </p>
          ),
        },
        {
          id: 'dma-doorbell-sequence-trace',
          title: 'Step-by-Step Trace: DMA Descriptor Submission & Doorbell Race',
          subtitle: 'Tracing exact Linux kernel driver instructions across CPU Store Buffer, Root Complex, and NIC/NVMe.',
          tag: 'Code & Sequence Trace',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="TX Ring Descriptor + Doorbell Submission (And What Breaks Without dma_wmb)"
                actors={[
                  { id: 'cpu', label: 'CPU Core', sublabel: 'Store Buffer / L1d' },
                  { id: 'rc', label: 'Root Complex', sublabel: 'Coherent Host Bridge' },
                  { id: 'dev', label: 'NIC / NVMe', sublabel: 'DMA Engine' },
                ]}
                steps={[
                  {
                    from: 'cpu',
                    to: 'cpu',
                    label: '1. Write SQE[tail] in WB RAM',
                    detail: 'desc->addr = dma_addr; desc->len = 1500; desc->flags = OWN_DEV (buffered in Core Store Buffer / L1d).',
                    cost: '~1 cyc',
                  },
                  {
                    from: 'cpu',
                    to: 'rc',
                    label: '2. dma_wmb() (dmb oshst)',
                    detail: 'Drains descriptor stores to Outer-Shareable Point of Coherency BEFORE MMIO doorbell can leave the core.',
                    cost: '~15–30 cyc',
                  },
                  {
                    from: 'cpu',
                    to: 'dev',
                    label: '3. writel_relaxed(tail+1, DB)',
                    detail: 'Uncacheable MMIO store crosses Root Complex as a Posted MemWr TLP to BAR0 doorbell register.',
                    cost: '~250 ns (posted)',
                  },
                  {
                    from: 'dev',
                    to: 'rc',
                    label: '4. DMA MemRd SQE[tail]',
                    detail: 'Device wakes on Doorbell, issues Non-Posted DMA Read; snoops/reads guaranteed-fresh len=1500, addr=dma_addr!',
                    cost: '~450 ns RTT',
                    kind: 'return',
                  },
                  {
                    from: 'cpu',
                    to: 'dev',
                    label: '5. (If omitted dma_wmb!) Stale Read',
                    detail: 'Without dma_wmb(), step 3 can reach device BEFORE step 1 drains on ARM64 — device DMAs len=0 or garbage pointer!',
                    kind: 'fault',
                  },
                ]}
              />
              <CodeWalkthrough
                title="Canonical Linux Driver TX Submit & Posted-Write Flush Idiom"
                filename="drivers/net/tx_ring.c"
                language="c"
                code={`desc->addr  = cpu_to_le64(pkt_dma_addr);
desc->len   = cpu_to_le16(pkt_len);
dma_wmb();                  /* Order RAM descriptor before MMIO doorbell */
writel_relaxed(new_tail, hw->bar0 + TX_DOORBELL);
/* For synchronous register commits (e.g. IRQ mask / reset): */
writel(IRQ_MASK_ALL, hw->bar0 + INT_MASK_REG);
(void)readl(hw->bar0 + INT_MASK_REG); /* Non-Posted read flushes Posted write! */`}
                steps={[
                  {
                    title: '1. Populate coherent descriptor in RAM',
                    lines: [1, 2],
                    explanation:
                      'Little-endian descriptor fields are written to normal Write-Back DRAM (still sitting in core L1d/store buffer).',
                    tag: 'RAM Write',
                  },
                  {
                    title: '2. Enforce Store-Store order across RAM → MMIO',
                    lines: [3, 4],
                    explanation:
                      'dma_wmb() ensures descriptor writes reach coherency before writel_relaxed() launches the Posted PCIe MemWr doorbell.',
                    tag: 'dma_wmb()',
                  },
                  {
                    title: '3. Flush Posted MMIO writes with a Non-Posted readl()',
                    lines: [6, 7],
                    explanation:
                      'PCIe forbids Non-Posted Completions from overtaking Posted MemWr TLPs — so readl() guarantees INT_MASK_REG took effect at the endpoint.',
                    tag: 'PCIe Flush',
                  },
                ]}
              />
            </div>
          ),
          terms: ['writel_relaxed', 'dma_wmb', 'readl flush', 'SQE'],
          notes: (
            <p>
              Notice the subtle distinction in Linux: <code>writel()</code> implicitly executes a full <code>wmb()</code>{' '}
              (expensive <code>DSB ST</code> on ARM64) before every single MMIO write, whereas{' '}
              <code>writel_relaxed()</code> omits the barrier so drivers can issue a single explicit{' '}
              <code>dma_wmb()</code> once after filling a batch of descriptors.
            </p>
          ),
        },
        {
          id: 'amba-axi-ace-chi-soc-fabrics',
          title: 'On-Chip SoC Fabrics: AMBA AXI4, ACE & Coherent CHI Mesh',
          subtitle: 'How CPUs, GPUs, NPUs, and DMA engines communicate inside modern ARM, Apple, and server SoCs.',
          tag: 'SoC Interconnects',
          fragments: 1,
          takeaway: 'AMBA AXI4 decouples reads/writes across 5 independent VALID/READY channels with out-of-order ID tags, while server SoCs upgrade to packetized AMBA CHI meshes for scalable coherence.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <AmbaAxiChiSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      AXI4 (Peripherals / DMA)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Point-to-point bursts (up to 256 beats), no built-in snoop coherence; uses <code>AxID</code> to
                      overlap multiple outstanding misses without head-of-line blocking.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      ACE (Small SMP Clusters)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Adds 3 snoop channels (<code>AC</code>, <code>CR</code>, <code>CD</code>) to AXI4; works for
                      2–4 clusters but broadcast snooping hits a wire wall at ≥16 cores.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.6rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      CHI (Neoverse / Graviton)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      AMBA 5 Coherent Hub Interface: packetized flits over a 2D mesh with Home Nodes (<code>HN-F</code>)
                      holding System-Level Cache + snoop filters, plus <code>RN-I</code> for coherent PCIe DMA!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['AMBA AXI4', 'VALID/READY', 'AMBA ACE', 'AMBA CHI', 'HN-F', 'RN-I'],
          notes: (
            <p>
              Every AXI channel follows a strict deadlock-avoidance handshake rule: the sender may assert{' '}
              <code>VALID</code> without waiting for <code>READY</code>, and once asserted, <code>VALID</code> and
              payload must stay stable until a clock edge where both <code>VALID &amp;&amp; READY</code> are high. A
              subordinate may wait for <code>VALID</code> before asserting <code>READY</code>, but a manager must{' '}
              <em>never</em> wait for <code>READY</code> before asserting <code>VALID</code> — otherwise two sides
              waiting on each other deadlock permanently!
            </p>
          ),
        },
        {
          id: 'pcie-tlp-dllp-credits-and-lanes',
          title: 'PCIe Internals: TLP/DLLP Layers, Credit Flow Control & Gen3–Gen6 Scaling',
          subtitle: 'Why PCIe uses 3 independent credit pools so Posted writes and Completions never deadlock a fabric.',
          tag: 'PCIe Wire Protocol',
          fragments: 1,
          takeaway: 'PCIe guarantees lossless delivery via DLLP Ack/Nak replay buffers and prevents fabric deadlock by maintaining separate Posted, Non-Posted, and Completion credit pools.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <PcieStackCreditsSvg />
              <Fragment index={1}>
                <BitField
                  title="PCIe Memory Request TLP Layout (Transaction Layer Packet)"
                  wordWidthLabel="TLP Wire Frame"
                  defaultSelectedId="req-id"
                  segments={[
                    {
                      id: 'fmt-type',
                      bits: 'DW0 [31:24]',
                      name: 'Fmt | Type',
                      value: 'MRd / MWr / CplD',
                      widthWeight: 1.0,
                      tone: 'accent',
                      description: '3-bit Format (3DW/4DW header, has data) + 5-bit Type (MemRd, MemWr, Cfg, Msg, Cpl).',
                      hardwareEffect: 'Routes TLP into Posted (MWr), Non-Posted (MRd), or Completion (CplD) credit queue.',
                    },
                    {
                      id: 'len',
                      bits: 'DW0 [9:0]',
                      name: 'Length (DW)',
                      value: 'MaxPayloadSize',
                      widthWeight: 0.9,
                      tone: 'purple',
                      description: 'Payload size in 32-bit Double Words (1..1024 DW, capped by negotiated MPS: 128B–512B).',
                      hardwareEffect: 'Larger MPS (e.g. 256B vs 128B) cuts 16–20 B header overhead on NVMe/GPU DMA.',
                    },
                    {
                      id: 'req-id',
                      bits: 'DW1 [31:16]',
                      name: 'Requester ID (BDF)',
                      value: 'Bus:Dev.Fn',
                      widthWeight: 1.2,
                      tone: 'danger',
                      description: '16-bit PCIe Bus (8b) : Device (5b) : Function (3b) uniquely identifying the sender.',
                      hardwareEffect: 'Used to route Completions back AND as the hardware lookup key in the IOMMU!',
                    },
                    {
                      id: 'addr',
                      bits: 'DW2..DW3',
                      name: '64-bit Addr + AT',
                      value: 'IOVA / HPA',
                      widthWeight: 1.5,
                      tone: 'ok',
                      description: 'Target memory/MMIO address plus 2-bit Address Type (00=Untranslated, 10=ATS Translated).',
                      hardwareEffect: 'IOMMU intercepts Untranslated TLPs; switches check ACS before P2P forwarding.',
                    },
                    {
                      id: 'payload',
                      bits: 'Data + ECRC',
                      name: 'Payload (≤4 KiB)',
                      value: 'DMA / MMIO Data',
                      widthWeight: 1.3,
                      tone: 'teal',
                      description: 'Up to MPS bytes of data (never crossing a 4 KiB page boundary in one TLP!).',
                      hardwareEffect: '4 KiB boundary rule simplifies switch/IOMMU decoding so one TLP hits one page.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          terms: ['TLP', 'DLLP', 'Requester ID (BDF)', 'MaxPayloadSize', '4 KiB boundary rule', '128b/130b'],
          notes: (
            <>
              <p>
                <strong>Why Completions Must Bypass Blocked Requests:</strong> Suppose a GPU fills a PCIe switch&apos;s
                inbound Non-Posted (<code>MemRd</code>) buffer while waiting for its own earlier read completion (
                <code>CplD</code>) to return. If <code>MemRd</code> and <code>CplD</code> shared one FIFO buffer,
                <code>CplD</code> could never pass the stalled <code>MemRd</code> — causing instant fabric deadlock!
                PCIe solves this with separate Virtual Channel credit counters for <strong>Posted (P)</strong>,{' '}
                <strong>Non-Posted (NP)</strong>, and <strong>Completion (Cpl)</strong> headers and data, enforced via
                <code>InitFC</code> / <code>UpdateFC</code> DLLPs.
              </p>
              <Callout kind="invariant" title="Bandwidth Math: GT/s vs. GB/s Across PCIe Generations">
                <ul>
                  <li>
                    <strong>PCIe 3.0 (8 GT/s, 128b/130b):</strong>{' '}
                    <MathFormula tex="8 \times \frac{128}{130} \div 8 = 0.985\text{ GB/s/lane}" /> →{' '}
                    <strong>15.75 GB/s</strong> unidir (<code>x16</code>).
                  </li>
                  <li>
                    <strong>PCIe 4.0 (16 GT/s, 128b/130b):</strong> <strong>31.51 GB/s</strong> unidir (<code>x16</code>
                    ).
                  </li>
                  <li>
                    <strong>PCIe 5.0 (32 GT/s, 128b/130b):</strong> <strong>63.02 GB/s</strong> unidir (<code>x16</code>,
                    126 GB/s bidirectional).
                  </li>
                  <li>
                    <strong>PCIe 6.0 (64 GT/s, PAM4 + 256B Flit + FEC):</strong> ~<strong>121 GB/s</strong> unidir
                    (<code>x16</code>, ~242–256 GB/s raw link bidirectional).
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'ordering-and-fabrics-check',
          title: 'Retrieval Check: PCIe Ordering & Credit Deadlock Avoidance',
          subtitle: 'Diagnose a subtle PCIe ordering bug and a fabric buffer deadlock scenario.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="On an ARM64 server, a network driver writes a TX packet descriptor into coherent DRAM, skips dma_wmb(), rings the NIC MMIO doorbell with writel_relaxed(), and then issues an MMIO writel_relaxed() to mask an IRQ before spinning 5 µs."
              prompt="Which two independent hardware hazards occur in this sequence?"
              options={[
                {
                  id: 'a',
                  label: 'AMBA CHI blocks coherent RAM writes behind MMIO; PCIe Ack/Nak replay drops the doorbell TLP permanently',
                  detail: 'DLLP Ack/Nak guarantees lossless TLP delivery, and CHI does not block RAM behind MMIO',
                },
                {
                  id: 'b',
                  label: '(1) The MMIO doorbell can overtake the RAM descriptor store so the NIC DMAs stale data; (2) the posted IRQ-mask MMIO write may sit buffered in PCIe queues during the 5 µs spin unless flushed by a Non-Posted readl()',
                  detail: 'dma_wmb() enforces RAM-before-MMIO ordering, and a Non-Posted MMIO readl() forces all prior Posted MemWr TLPs to drain',
                },
                {
                  id: 'c',
                  label: 'MMIO reads are Posted on PCIe so readl() cannot flush writes; Non-Posted MemWr TLPs cause credit deadlock',
                  detail: 'MemWr is Posted and MemRd/CplD is Non-Posted (the exact opposite!)',
                },
                {
                  id: 'd',
                  label: 'x86-TSO and ARM64 behave identically here because PCIe BARs are always Write-Back cached',
                  detail: 'ARM64 does not order WB RAM stores before UC/Device MMIO stores, and BAR control registers are UC, not WB',
                },
              ]}
              correctId="b"
              explanation="Two rules govern host-to-PCIe ordering: (1) on weakly ordered CPUs (ARM64/RISC-V), coherent RAM stores and Device MMIO stores require dma_wmb() (DMB OSHST) so the NIC never fetches a stale descriptor upon receiving the doorbell; (2) PCIe MemWr TLPs are Posted, so an MMIO write can sit buffered in switches until a Non-Posted MMIO readl() forces a CplD behind all prior Posted writes."
            />
          ),
          terms: ['dma_wmb', 'Posted MemWr', 'Non-Posted readl flush'],
          notes: (
            <p>
              Always keep both rules separate in your mental model: <code>dma_wmb()</code> orders{' '}
              <em>CPU → RAM vs. CPU → MMIO</em> inside the CPU/root complex, whereas <code>readl()</code> flushes{' '}
              <em>already-emitted Posted MMIO writes</em> across the external PCIe fabric.
            </p>
          ),
        },
      ],
    },
  ],
};
