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
      <text x="218" y="89" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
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
      <rect x="54" y="156" width="302" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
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
      <rect x="446" y="70" width="158" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="525" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        8–12 Ch DDR5 IMC
      </text>
      <text x="525" y="99" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~460 GB/s · ~90 ns
      </text>
      <rect x="616" y="70" width="158" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="695" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        PCIe 5.0/6.0 Root + IOMMU
      </text>
      <text x="695" y="99" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--purple)">
        80–128 lanes · DDIO to LLC
      </text>

      <line x1="514" y1="114" x2="514" y2="148" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#busArrow)" />
      <line x1="703" y1="114" x2="703" y2="148" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#busArrow)" />

      <rect x="426" y="150" width="176" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="514" y="169" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        NVMe Gen5 x4 / 400GbE
      </text>
      <text x="514" y="185" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        14 GB/s · 50 GB/s full-duplex
      </text>
      <text x="514" y="199" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Dedicated point-to-point SerDes
      </text>

      <rect x="612" y="150" width="182" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="703" y="169" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        PCIe Gen5 x16 GPU / CXL
      </text>
      <text x="703" y="185" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        128 GB/s bidir · ~500 ns MMIO
      </text>
      <text x="703" y="199" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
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

      <rect x="24" y="46" width="116" height="154" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="82" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        AXI Manager
      </text>
      <text x="82" y="84" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        CPU / DMA / GPU
      </text>
      <text x="82" y="114" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Issues AxID tags
      </text>
      <text x="82" y="130" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Out-of-order OK
      </text>
      <text x="82" y="146" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        across diff IDs
      </text>

      <rect x="332" y="46" width="118" height="154" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="391" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        AXI Subordinate
      </text>
      <text x="391" y="84" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        DRAM / SRAM / Periph
      </text>
      <text x="391" y="114" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        In-order per ID
      </text>
      <text x="391" y="130" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        VALID &amp;&amp; READY
      </text>
      <text x="391" y="146" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
            x1={ch.dir === 'right' ? 142 : 330}
            y1={ch.y}
            x2={ch.dir === 'right' ? 330 : 142}
            y2={ch.y}
            stroke={ch.color}
            strokeWidth="1.7"
            markerEnd="url(#axiArrow)"
          />
          <rect x="154" y={ch.y - 12} width="164" height="17" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="236" y={ch.y} textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
            {ch.label}
          </text>
        </g>
      ))}

      {/* Right: AMBA CHI Coherent Mesh */}
      <rect x="472" y="10" width="334" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="639" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--purple)">
        AMBA CHI: Packetized Coherent SoC Mesh
      </text>
      <text x="639" y="45" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        ARM Neoverse / Server SoCs (Replaces AXI/ACE Buses)
      </text>

      {[
        { x: 484, y: 60, title: 'RN-F (CPU Cluster)', sub: 'Fully Coherent Req', tone: 'var(--accent)' },
        { x: 646, y: 60, title: 'RN-I (PCIe / DMA)', sub: 'I/O Coherent Req', tone: 'var(--warn)' },
        { x: 484, y: 136, title: 'HN-F (Home + SLC)', sub: 'Directory + Snoop Filter', tone: 'var(--purple)' },
        { x: 646, y: 136, title: 'SN-F (DDR5 / HBM)', sub: 'Memory Subordinate', tone: 'var(--ok)' },
      ].map((n) => (
        <g key={n.title}>
          <rect x={n.x} y={n.y} width="148" height="50" rx="6" fill="var(--bg-elevated)" stroke={n.tone} strokeWidth="1.5" />
          <text x={n.x + 74} y={n.y + 21} textAnchor="middle" fontSize="8.8" fontWeight="750" fill={n.tone}>
            {n.title}
          </text>
          <text x={n.x + 74} y={n.y + 37} textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.sub}
          </text>
        </g>
      ))}

      <line x1="632" y1="85" x2="646" y2="85" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="632" y1="161" x2="646" y2="161" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="558" y1="110" x2="558" y2="136" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="720" y1="110" x2="720" y2="136" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="639" y="204" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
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
      <text x="42" y="62" fontSize="9.8" fontWeight="750" fill="var(--accent)">
        1. Transaction Layer (TLPs)
      </text>
      <text x="42" y="79" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        3/4DW Header + Payload + ECRC · MemRd (Non-Posted) | MemWr (Posted) | CplD
      </text>

      <rect x="28" y="100" width="438" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="42" y="118" fontSize="9.8" fontWeight="750" fill="var(--purple)">
        2. Data Link Layer (DLLPs + Replay Buffer)
      </text>
      <text x="42" y="135" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SeqNum + LCRC · Ack/Nak retry · InitFC/UpdateFC (P / NP / Cpl Credits)
      </text>

      <rect x="28" y="158" width="438" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="42" y="175" fontSize="9.6" fontWeight="750" fill="var(--ok)">
        3. Physical Layer (SerDes Lanes ×1..×16)
      </text>
      <text x="42" y="191" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Differential Tx/Rx pairs · 128b/130b (Gen3–5) · 256B Flit + PAM4 (Gen6)
      </text>

      {/* Right: Credit Pools & Gen Bandwidth */}
      <rect x="494" y="10" width="312" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="650" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        3 Independent Flow-Control Credit Pools
      </text>

      {[
        { y: 44, name: 'Posted (P): MemWr, Msg', note: 'Never blocks on NP/Cpl!', color: 'var(--warn)' },
        { y: 80, name: 'Non-Posted (NP): MemRd, Cfg', note: 'Requires Cpl credits first', color: 'var(--accent)' },
        { y: 116, name: 'Completion (Cpl): Cpl / CplD', note: 'Highest priority (breaks deadlock)', color: 'var(--ok)' },
      ].map((p) => (
        <g key={p.name}>
          <rect x="506" y={p.y} width="288" height="30" rx="5" fill="var(--bg-elevated)" stroke={p.color} />
          <text x="518" y={p.y + 13} fontSize="8.5" fontWeight="700" fill={p.color}>
            {p.name}
          </text>
          <text x="518" y={p.y + 24} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {p.note}
          </text>
        </g>
      ))}

      <rect x="506" y="154" width="288" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="650" y="170" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        x16 Unidir Raw Payload Bandwidth
      </text>
      <text x="650" y="187" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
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
              <div className="panel-box" style={{ padding: '0.45rem 0.65rem', background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
                  On-Canvas Vocabulary Primer (Hardware I/O Building Blocks)
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>FSB</strong> (Front-Side Bus: legacy shared CPU–chipset bus) ·{' '}
                  <strong>MCH</strong> (Memory Controller Hub / Northbridge) ·{' '}
                  <strong>PCH</strong> (Platform Controller Hub / Southbridge) ·{' '}
                  <strong>SerDes</strong> (Serializer/Deserializer: point-to-point differential serial lanes) ·{' '}
                  <strong>IOD / IMC / LLC / RC</strong> (I/O Die / Integrated Memory Controller / Last-Level Cache / PCIe Root Complex) ·{' '}
                  <strong>MMIO</strong> (Memory-Mapped I/O: device registers mapped to physical addresses) ·{' '}
                  <strong>DMA</strong> (Direct Memory Access: device bulk RAM transfers bypassing CPU cores) ·{' '}
                  <strong>IFG</strong> (Interframe Gap + preamble: 20 B Ethernet wire framing) ·{' '}
                  <strong>Mpps</strong> (Million packets/sec). <em>Later sections unpack</em>{' '}
                  <strong>IOMMU</strong> (DMA translator/firewall), <strong>DDIO</strong> (cache-injecting DMA), and{' '}
                  <strong>CXL</strong> (coherent memory fabric).
                </div>
              </div>
              <BusTopologyEvolutionSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--warn)', minWidth: 0 }}>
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
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--accent)', minWidth: 0 }}>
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
                Walk through the two halves of the diagram from top to bottom. On the <strong>left (Legacy Shared-Bus
                Bottleneck)</strong>, every CPU core inside the socket shared one parallel electrical highway called the{' '}
                <strong>Front-Side Bus (FSB)</strong> to reach the <strong>Northbridge / Memory Controller Hub
                (MCH)</strong>, which in turn multiplexed DRAM refills alongside graphics and a second{' '}
                <strong>Southbridge / Platform Controller Hub (PCH)</strong> running a 33 MHz shared parallel PCI/ISA
                bus (133 MB/s total). Two laws of physics broke this topology above ~100 MB/s:
              </p>
              <ul>
                <li>
                  <strong>Electrical Reflection &amp; Clock Skew:</strong> Multi-drop parallel traces act like tiny
                  antennas that reflect voltage edges, capping clock frequency, while millimeter-scale length differences
                  across 32 or 64 parallel wires cause bits to arrive at different times (skew) at GHz speeds.
                </li>
                <li>
                  <strong>Arbitration &amp; Contention:</strong> Only one master could drive the shared bus per cycle,
                  so a disk burst starved CPU cache misses, and a single modern 100GbE link (12.5 GB/s) would saturate
                  the 133 MB/s PCI bus 94× over.
                </li>
              </ul>
              <p>
                On the <strong>right (Modern Integrated Root Complex)</strong>, Intel Xeon, AMD EPYC, Apple Silicon, and
                AWS Graviton pull both the <strong>Integrated Memory Controller (IMC)</strong> (~460 GB/s across 8–12 DDR5
                channels) and the <strong>PCIe Root Complex (RC)</strong> directly onto the CPU package or central{' '}
                <strong>I/O Die (IOD)</strong>. Shared parallel wires are replaced by dedicated point-to-point{' '}
                <strong>SerDes (Serializer/Deserializer)</strong> differential pairs—each NVMe drive or GPU gets private
                lanes with no bus arbitration. Now check the two worked cards at the bottom: at 100GbE line rate,
                64-byte minimum frames plus the mandatory 20-byte Ethernet Interframe Gap (IFG) + preamble leave just{' '}
                <strong>6.72 ns</strong> per packet, whereas a single CPU-initiated uncached{' '}
                <strong>MMIO (Memory-Mapped I/O)</strong> read takes ~400–600 ns (~2,000 cycles). That 75× gap is why
                high-speed I/O must rely on <strong>DMA (Direct Memory Access)</strong> rather than per-packet CPU loads.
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
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', minWidth: 0 }}>
                    <div className="panel-box-title">Legacy Port I/O (PIO via x86 IN / OUT)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Separate 16-bit Space:</strong> 64 KiB isolated I/O space (<code>0x0000–0xFFFF</code>)
                        accessed only by special opcodes (<code>IN AL, DX</code> / <code>OUT DX, AL</code>), a form of
                        CPU-driven <strong>PIO (Programmed I/O)</strong>.
                      </li>
                      <li>
                        <strong>Pipeline Serialization:</strong> Stalls the core&apos;s <strong>OoO ROB</strong>{' '}
                        (Out-of-Order Reorder Buffer) and cannot be isolated per 4 KiB page using standard{' '}
                        <strong>PTE</strong> (Page Table Entry) permissions (relies on coarse <strong>TSS</strong> Task
                        State Segment bitmaps).
                      </li>
                      <li>
                        <strong>Status Today:</strong> Deprecated for PCIe; remains only for legacy timers,{' '}
                        <strong>UART</strong> (serial console) <code>0x3F8</code>, and <strong>ACPI</strong> (power
                        management) ports.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', minWidth: 0 }}>
                    <div className="panel-box-title">Memory-Mapped I/O (MMIO via PCIe BARs)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Unified Physical Space:</strong> Firmware/OS programs each device&apos;s{' '}
                        <strong>BAR (Base Address Register)</strong> with a physical aperture (e.g.,{' '}
                        <code>0xFB00_0000</code>); ordinary <code>MOV</code>/<code>STR</code> hit device registers.
                      </li>
                      <li>
                        <strong>OS Page-Table Isolation:</strong> Kernel can safely <code>mmap()</code> one 4 KiB
                        doorbell page into a user process (<strong>RDMA</strong> Remote DMA, <strong>DPDK</strong>{' '}
                        Data Plane Development Kit, GPU) using normal PTE R/W bits!
                      </li>
                      <li>
                        <strong>Memory Type Rules:</strong> Control registers MUST be mapped{' '}
                        <strong>UC (Uncacheable</strong> / ARM <code>Device-nGnRnE</code>) so reads aren&apos;t cached
                        or speculatively prefetched; transmit (<strong>TX</strong>) rings/framebuffers use{' '}
                        <strong>WC (Write-Combining)</strong> to burst 64 B PCIe packets (<strong>TLPs</strong>).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <BitField
                  title="x86-64 Page Attribute Table (PAT) Selection for DRAM (WB) vs. MMIO (WC / UC) Pages"
                  wordWidthLabel="Physical Address Space Regions"
                  defaultSelectedId="mmio-uc"
                  segments={[
                    {
                      id: 'dram-wb',
                      bits: 'WB (PAT 0)',
                      name: 'Write-Back (WB) RAM',
                      value: 'Cached + Speculative',
                      widthWeight: 1.3,
                      tone: 'ok',
                      description: 'Normal coherent DRAM: CPU caches, reorders, and speculatively prefetches 64 B lines.',
                      hardwareEffect: 'NEVER map device registers WB — stale reads and missing doorbells!',
                    },
                    {
                      id: 'mmio-wc',
                      bits: 'WC (PAT 1)',
                      name: 'Write-Combining (WC) BAR',
                      value: '64B Burst Writes',
                      widthWeight: 1.2,
                      tone: 'purple',
                      description: 'Buffers adjacent stores in CPU WC buffers and emits one 64 B PCIe MemWr TLP.',
                      hardwareEffect: 'Used for GPU VRAM apertures & NIC BlueFlame/doorbell descriptors; needs SFENCE.',
                    },
                    {
                      id: 'mmio-uc',
                      bits: 'UC (PAT 3)',
                      name: 'Uncacheable (UC) MMIO',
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
                Compare the two top cards side-by-side to see why modern systems abandoned <strong>Port I/O</strong> in
                favor of <strong>MMIO</strong>. On x86, <code>IN</code> and <code>OUT</code> address a separate 64 KiB
                I/O space that bypasses normal MMU page tables; to keep user code safe, the core must serialize its
                Out-of-Order Reorder Buffer (ROB) and consult a legacy TSS I/O permission bitmap. By contrast,{' '}
                <strong>MMIO</strong> places device registers inside the regular physical address space via{' '}
                <strong>BARs (Base Address Registers)</strong> configured at boot. Because BARs live in physical address
                space, the OS kernel uses ordinary Page Table Entries (PTEs) to grant a single user-space process
                safe direct access to a 4 KiB GPU or RDMA doorbell page.
              </p>
              <p>
                Now inspect the three <strong>PAT (Page Attribute Table)</strong> memory-type segments in the interactive{' '}
                <code>BitField</code> above—this is where most driver bugs happen:
              </p>
              <ul>
                <li>
                  <strong>WB (Write-Back):</strong> Default for normal RAM. The CPU caches lines in L1/L2 and
                  speculatively reads ahead—disastrous for MMIO because devices do not invalidate CPU caches on register
                  changes, and speculative reads trigger destructive <strong>read side effects</strong> (e.g., popping
                  an RX FIFO or auto-clearing an interrupt status register).
                </li>
                <li>
                  <strong>UC (Uncacheable / ARM Device-nGnRnE):</strong> Non-Gathering, non-Reordering, no Early Write
                  Ack. Every load/store crosses the Root Complex verbatim, making it mandatory for control and status
                  registers.
                </li>
                <li>
                  <strong>WC (Write-Combining):</strong> Disables caching and read speculation, but lets the CPU pack
                  adjacent stores into a 64-byte write-combining buffer before flushing one burst write.
                </li>
              </ul>
              <Callout kind="production" title="Write-Combining (WC) in High-Frequency NICs & GPUs">
                Issuing 16 separate 4-byte <code>UC</code> MMIO writes sends 16 tiny PCIe TLP headers (~16 B header per
                4 B data = 80% header waste!). Mapping a device&apos;s transmit doorbell buffer as{' '}
                <strong>Write-Combining (<code>WC</code>)</strong> lets the CPU pack a full 64-byte descriptor into its
                WC buffer and emit a single PCIe <code>MemWr</code> TLP — used by NVIDIA Mellanox ConnectX &ldquo;BlueFlame&rdquo;
                and Intel/AMD GPU command rings (with an explicit <code>SFENCE</code> to flush).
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
                    label: '1. PIO (Programmed I/O) Polling (512 × 8B MMIO reads)',
                    sublabel: 'Core stalls ~500 ns per uncached read',
                    value: 768000,
                    displayValue: '~768,000 cyc (256 µs core 100% blocked)',
                    tone: 'danger',
                  },
                  {
                    label: '2. Interrupt-per-64B (64 IRQs × ~3,000 cyc)',
                    sublabel: 'IRQ trap + save regs + ISR + MMIO read',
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
                footnote="Definitions: PIO = CPU copying every word via MMIO; SQE = Submission Queue Entry (64 B command descriptor); IRQ/ISR = Interrupt Request / Interrupt Service Routine; BTB = Branch Target Buffer; MSI-X = per-queue PCIe interrupt."
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
                    When Polling Beats Interrupts (The Crossover Rule)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    An OS <strong>IRQ (Interrupt Request)</strong> trap + register save/restore + cache-cold{' '}
                    <strong>ISR (Interrupt Service Routine)</strong> costs <strong>~1–2 µs (~3,000–6,000 cycles)</strong>{' '}
                    and evicts <strong>L1 / BTB (Branch Target Buffer)</strong> state. If packets or NVMe{' '}
                    <strong>IOPS (I/O Operations Per Second)</strong> arrive every <strong>&lt;2 µs</strong> (e.g.,
                    100GbE at 115 Mpps or Gen5 NVMe &gt;500k IOPS/core), adaptive polling — Linux{' '}
                    <strong>NAPI (New API</strong> interrupt-mitigated Rx loop), <code>io_uring</code>{' '}
                    <strong>IOPOLL (I/O Polling</strong> of hardware completion rings), or DPDK — is strictly cheaper
                    and prevents livelock; at low rate (&lt;50k/s), interrupts let cores sleep!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Programmed I/O (PIO)', 'DMA engine', 'interrupt livelock', 'NAPI', 'IOPOLL'],
          notes: (
            <>
              <p>
                Walk down the three log-scale bars in the <code>MetricChart</code> to build exact cycle-cost intuition for
                moving one 4 KiB (4,096-byte) block on a 3.0 GHz CPU (where 1 ns = 3 cycles):
              </p>
              <ul>
                <li>
                  <strong>Bar 1 — PIO Polling (~768,000 cycles / 256 µs):</strong> In <strong>Programmed I/O
                  (PIO)</strong>, the CPU core itself executes 512 separate 8-byte uncached MMIO reads (512 × 8 B = 4 KiB)
                  across the PCIe link. At ~500 ns (~1,500 cycles) per round-trip, the core sits 100% stalled for a
                  quarter-millisecond just copying one page!
                </li>
                <li>
                  <strong>Bar 2 — Unbatched Interrupts (~192,000 cycles):</strong> Letting the device raise an{' '}
                  <strong>IRQ (Interrupt Request)</strong> every 64 bytes avoids idle spin-waiting, but trapping into the
                  kernel, saving registers, running the <strong>ISR (Interrupt Service Routine)</strong>, and polluting
                  L1 instruction/data caches and the <strong>BTB (Branch Target Buffer)</strong> costs ~3,000 cycles per
                  interrupt × 64 = 192,000 cycles.
                </li>
                <li>
                  <strong>Bar 3 — DMA + 1 MSI-X (~3,400 cycles, or &lt;300 cycles polled):</strong> With{' '}
                  <strong>DMA</strong>, the CPU writes one 64-byte command descriptor called an{' '}
                  <strong>SQE (Submission Queue Entry)</strong> into normal Write-Back RAM, writes one 4-byte Uncacheable
                  MMIO doorbell, and moves on to other work (or sleeps). The device&apos;s DMA engine autonomously copies
                  all 4,096 bytes over PCIe and fires a single MSI-X interrupt (or writes a completion record polled by
                  Linux <strong>NAPI</strong> / <code>io_uring IOPOLL</code>).
                </li>
              </ul>
              <p>
                The green callout card below the chart gives the <strong>Interrupt-vs.-Polling Crossover Rule</strong>:
                when completions arrive more slowly than the ~1–2 µs trap cost, interrupts win on power and CPU efficiency;
                when completions arrive faster than every ~2 µs (&gt;500k events/s/core), interrupts spend 100% of CPU
                time trapping—the classic Mogul &amp; Ramakrishnan (1997) <em>Receive Livelock</em>—so high-speed
                drivers mask interrupts and poll until the ring drains.
              </p>
            </>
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
            <>
              <p>
                Walk through why option <strong>(c)</strong> is the only physically accurate explanation. First, a PCIe
                device&apos;s hardware registers do not participate in CPU L1/L2 cache-coherence snooping, and reading an
                Interrupt Status Register often has a destructive <strong>read side effect</strong> (the hardware clears
                pending status bits as soon as a read hits the register). Mapping that BAR as <strong>Write-Back
                (WB)</strong> lets the core return stale cached values and allows the CPU&apos;s speculative execution /
                hardware prefetcher to issue phantom reads that silently wipe out status bits before the driver inspects
                them. Mapping the BAR as <strong>Uncacheable (UC)</strong> via Linux <code>ioremap()</code> prevents
                both caching and speculation.
              </p>
              <p>
                Why the distractors fail: <strong>(a)</strong> confuses WB MMIO pages with legacy x86{' '}
                <code>IN/OUT</code> Port I/O; <strong>(b)</strong> wrongly claims WB disables MMU translation and that
                DMA writes to L1i; <strong>(d)</strong> confuses Write-Combining (which merges stores, not reads) and
                inverts DMA&apos;s massive cycle savings over PIO.
              </p>
            </>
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
                    note: 'Desc_WB = descriptor in coherent Write-Back RAM; Doorbell_UC = Uncacheable MMIO trigger. Weak CPUs (ARM64/RISC-V) can let the MMIO store overtake the RAM store in the store buffer unless ordered by dma_wmb() (ARM64 DMB OSHST = Data Memory Barrier, Outer Shareable Store / RISC-V fence ow,o)!',
                  },
                  {
                    label: 'Invariant 2 (PCIe Fabric): Posted Writes (P) vs. Non-Posted Reads (NP)',
                    tex: '\\text{Posted MemWr}_1 \\;\\prec_{\\text{PCIe}}\\; \\text{Posted MemWr}_2 \\quad\\text{and}\\quad \\text{Posted MemWr} \\;\\prec_{\\text{PCIe}}\\; \\text{Non-Posted CplD}',
                    note: 'MemWr = Memory Write TLP (Posted: fire-and-forget); CplD = Completion with Data (reply to a Non-Posted MemRd). PCIe guarantees a Non-Posted CplD CANNOT overtake any earlier Posted MemWr in the same direction — so an MMIO readl() forces all prior MMIO writel()s to reach the endpoint!',
                  },
                  {
                    label: 'Invariant 3 (Device → CPU Completion): DMA Payload Before CQE / MSI-X Read',
                    tex: '\\text{DMA MemWr(Payload)} \\;\\prec_{\\text{PCIe}}\\; \\text{Posted MemWr(CQE/MSI-X)} \\quad;\\quad \\text{Load(CQE)} \\;\\xrightarrow{\\text{dma\\_rmb()}}\\; \\text{Load(Payload)}',
                    note: 'CQE = Completion Queue Entry (device status record in RAM). PCIe keeps the device payload write ahead of its CQE/MSI-X write; on the CPU side, dma_rmb() prevents speculative CPU loads from reading stale payload bytes before observing the valid CQE!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                    Why PCIe Has Posted Writes (And Why They Trap Drivers)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    PCIe categorizes requests into <strong>Posted (P)</strong> (<code>MemWr</code>: fire-and-forget with
                    no reply packet), <strong>Non-Posted (NP)</strong> (<code>MemRd</code>: waits for a{' '}
                    <strong>Completion / Cpl</strong> or <code>CplD</code> reply), and <strong>Completion (Cpl)</strong>
                    . Posted writes let DMA and MMIO stream at full link rate—but after <code>writel(val, reg)</code>{' '}
                    returns in C, the write may still sit inside Root Complex or switch buffers! Starting a{' '}
                    <code>udelay(10)</code> reset timer immediately can expire before the device even sees the write
                    unless you issue a dummy <code>readl(reg)</code> flush.
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                    Linux Kernel Barrier Mapping (x86-64 TSO vs. ARM64 Weak Order)
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    dma_wmb(): x86-64 TSO (Total Store Order) = compiler barrier() · ARM64 = dmb oshst (Outer Shareable
                    Store) | writel() also includes wmb() before MMIO, whereas writel_relaxed() omits it for batched
                    multi-register setup!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['dma_wmb()', 'dma_rmb()', 'Posted MemWr', 'Non-Posted CplD', 'writel_relaxed'],
          notes: (
            <>
              <p>
                This derivation bridges memory consistency models (Chapter 7) directly into physical I/O hardware.
                Because a DMA submission touches <strong>two different memory spaces</strong>—coherent Write-Back RAM
                for descriptors and Uncacheable MMIO for the device doorbell—there are <strong>two separate ordering
                boundaries</strong> you must never conflate:
              </p>
              <ol>
                <li>
                  <strong>Inside the CPU &amp; Root Complex (Invariant 1):</strong> On x86-64 (<strong>TSO — Total
                  Store Order</strong>), hardware keeps stores ordered in a FIFO store buffer, so <code>dma_wmb()</code>{' '}
                  only needs a compiler barrier (<code>barrier()</code>) to stop GCC/Clang reordering. On weakly ordered
                  CPUs (ARM64, RISC-V, POWER), coherent RAM stores and Device MMIO stores take separate internal paths;
                  without <code>dma_wmb()</code> (ARM64 <code>dmb oshst</code>, draining stores to the Outer-Shareable
                  Point of Coherency), the MMIO doorbell can race ahead of the descriptor write and wake the device on
                  uninitialized memory!
                </li>
                <li>
                  <strong>Across the External PCIe Fabric (Invariant 2):</strong> Once the MMIO write leaves the CPU as a{' '}
                  <strong>Posted (P)</strong> <code>MemWr</code> TLP, the CPU gets zero acknowledgment back—so{' '}
                  <code>writel()</code> returns while the packet is still buffered in a switch. Issuing a{' '}
                  <strong>Non-Posted (NP)</strong> <code>readl()</code> triggers a <code>MemRd</code> whose{' '}
                  <strong>Completion with Data (CplD)</strong> cannot pass earlier Posted writes, flushing them to the
                  endpoint.
                </li>
                <li>
                  <strong>Device-to-CPU Completion (Invariant 3):</strong> In the reverse direction, PCIe ensures the
                  device&apos;s payload <code>MemWr</code> lands before its <strong>CQE (Completion Queue Entry)</strong>{' '}
                  or MSI-X write, while <code>dma_rmb()</code> stops the CPU from speculatively loading payload bytes
                  before verifying the CQE flag.
                </li>
              </ol>
            </>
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
                    detail: 'Drains descriptor stores to Outer-Shareable Point of Coherency (PoC) BEFORE MMIO doorbell can leave the core.',
                    cost: '~15–30 cyc',
                  },
                  {
                    from: 'cpu',
                    to: 'dev',
                    label: '3. writel_relaxed(tail+1, DB)',
                    detail: 'Uncacheable MMIO store to Doorbell (DB) register crosses Root Complex as a Posted MemWr TLP.',
                    cost: '~250 ns (posted)',
                  },
                  {
                    from: 'dev',
                    to: 'rc',
                    label: '4. DMA MemRd SQE[tail]',
                    detail: 'Device wakes on Doorbell, issues Non-Posted DMA Read; snoops/reads fresh len=1500, addr=dma_addr!',
                    cost: '~450 ns RTT (Round-Trip)',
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
            <>
              <p>
                Follow the <code>SequenceDiagram</code> and the Linux C snippet together from step 1 to step 5—every
                cycle counts here:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Lines 1–2):</strong> The driver writes the packet&apos;s DMA address and byte length
                  into <code>SQE[tail]</code> in coherent Write-Back DRAM. Because that write is cached, it sits inside
                  the CPU core&apos;s Store Buffer and L1d cache in ~1 cycle—invisible to the NIC until drained.
                </li>
                <li>
                  <strong>Step 2 (Line 3):</strong> Calling <code>dma_wmb()</code> forces the Store Buffer to drain
                  those descriptor writes out to the Outer-Shareable <strong>Point of Coherency (PoC)</strong> before
                  any later MMIO write can leave the core (~15–30 cycles). Notice why the driver then calls{' '}
                  <code>writel_relaxed()</code> (Line 4) instead of <code>writel()</code>: standard{' '}
                  <code>writel()</code> embeds a heavy full <code>wmb()</code> (ARM64 <code>DSB ST</code>) on every
                  single call, whereas <code>writel_relaxed()</code> omits it so you pay for one crisp{' '}
                  <code>dma_wmb()</code> after writing an entire batch of descriptors!
                </li>
                <li>
                  <strong>Steps 3–4 (Doorbell → DMA Fetch):</strong> Writing the <strong>Doorbell (DB)</strong>{' '}
                  register sends a Posted <code>MemWr</code> TLP across the Root Complex; the NIC wakes up, issues a
                  Non-Posted <code>MemRd</code> (~450 ns Round-Trip Time), and snoops the coherent descriptor cleanly.
                </li>
                <li>
                  <strong>Step 5 (Fault Path) &amp; Lines 6–7 (Read Flush):</strong> If <code>dma_wmb()</code> is
                  omitted on ARM64, Step 3 can reach the NIC before Step 1 drains—so the NIC reads stale{' '}
                  <code>len=0</code> or a dangling pointer! Conversely, Lines 6–7 show how to synchronously flush a
                  control write like <code>INT_MASK_REG</code>: issuing a dummy <code>readl()</code> forces a Non-Posted
                  Completion behind the Posted write so the mask is guaranteed active before the driver proceeds.
                </li>
              </ul>
            </>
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
                  <div className="panel-box" style={{ padding: '0.45rem 0.6rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      AMBA AXI4 (Peripherals / DMA)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <strong>AMBA</strong> (Advanced Microcontroller Bus Architecture) <strong>AXI4</strong>{' '}
                      (Advanced eXtensible Interface 4): 5 decoupled channels (<code>AW/W/B/AR/R</code>,{' '}
                      <code>OKAY/SLVERR</code> write status) up to 256-beat bursts; <code>AxID</code> tags overlap
                      outstanding misses without head-of-line blocking.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.6rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      ACE (Small SMP Clusters)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <strong>ACE (AXI Coherency Extensions)</strong> adds 3 snoop channels (<code>AC</code> Address,{' '}
                      <code>CR</code> Response, <code>CD</code> Data) onto AXI4; works for 2–4 CPU clusters, but
                      broadcast snooping hits a wire/power wall at ≥16 cores.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.6rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      CHI (Neoverse / Graviton Mesh)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <strong>CHI (Coherent Hub Interface)</strong> sends <code>REQ/RSP/SNP/DAT</code> flits across a
                      2D mesh: <strong>RN-F</strong> (Request Node – Fully Coherent CPU), <strong>RN-I</strong>{' '}
                      (I/O-Coherent PCIe/DMA), <strong>HN-F</strong> (Home Node with <strong>SLC</strong> System-Level
                      Cache + directory), <strong>SN-F</strong> (Subordinate DDR5/HBM).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['AMBA AXI4', 'VALID/READY', 'AMBA ACE', 'AMBA CHI', 'HN-F', 'RN-I'],
          notes: (
            <>
              <p>
                Before signals ever leave the chip onto PCIe, they cross an on-die <strong>AMBA (Advanced
                Microcontroller Bus Architecture)</strong> interconnect. Examine the <strong>left half</strong> of the
                diagram first: <strong>AXI4</strong> decouples writes and reads across five independent channels—Write
                Address (<code>AW</code>), Write Data (<code>W</code>), Write Response (<code>B</code>), Read Address (
                <code>AR</code>), and Read Data (<code>R</code>)—so a slow DRAM write never blocks an urgent MMIO read.
                Each channel uses a strict two-wire <code>VALID / READY</code> deadlock-avoidance rule: a sender may
                assert <code>VALID</code> without waiting for <code>READY</code> (and must hold payload steady until
                both are high on a rising clock edge), whereas a sender must <em>never</em> wait for <code>READY</code>{' '}
                before raising <code>VALID</code>—otherwise both sides wait forever! Meanwhile, transaction ID tags (
                <code>AxID</code>) enforce in-order delivery per ID while letting different IDs complete out of order.
              </p>
              <p>
                Now inspect the <strong>right half</strong>: adding broadcast snoop channels to AXI4 yields{' '}
                <strong>ACE (AXI Coherency Extensions)</strong>, which saturates beyond ~4 clusters. Large server SoCs
                (ARM Neoverse, AWS Graviton, Ampere) therefore replace bus wires with an <strong>AMBA 5 CHI (Coherent
                Hub Interface)</strong> 2D packetized mesh: <strong>RN-F</strong> CPU clusters hold coherent caches,{' '}
                <strong>RN-I</strong> bridges let non-caching PCIe/DMA engines issue snooped reads/writes,{' '}
                <strong>HN-F</strong> Home Nodes serialize requests using a directory/snoop filter and shared{' '}
                <strong>SLC (System-Level Cache)</strong>, and <strong>SN-F</strong> controllers drive DDR5/HBM.
              </p>
            </>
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
              <div className="panel-box" style={{ padding: '0.4rem 0.65rem', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>PCIe Packet &amp; Integrity Terms:</strong>{' '}
                  <strong>TLP</strong> (Transaction Layer Packet: end-to-end read/write/completion message) ·{' '}
                  <strong>DLLP</strong> (Data Link Layer Packet: link-local Ack/Nak &amp; credit control) ·{' '}
                  <strong>P / NP / Cpl</strong> (Posted / Non-Posted / Completion credit pools) ·{' '}
                  <strong>LCRC</strong> (Link Cyclic Redundancy Check: per-hop wire checksum) ·{' '}
                  <strong>ECRC</strong> (End-to-End CRC: optional payload checksum checked at destination) ·{' '}
                  <strong>BDF</strong> (Bus:Device.Function ID) ·{' '}
                  <strong>MPS</strong> (Max Payload Size, 128–512 B) ·{' '}
                  <strong>DW</strong> (Double Word = 4 B) ·{' '}
                  <strong>GT/s</strong> (Gigatransfers/s).
                </div>
              </div>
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
                      description: '3-bit Format (3 or 4 DW = Double Word header, has data) + 5-bit Type (MemRd, MemWr, Cfg Config, Msg Message, Cpl Completion).',
                      hardwareEffect: 'Routes TLP into Posted (MWr), Non-Posted (MRd), or Completion (CplD) credit queue.',
                    },
                    {
                      id: 'len',
                      bits: 'DW0 [9:0]',
                      name: 'Length (DW)',
                      value: 'MPS (128–512 B)',
                      widthWeight: 0.9,
                      tone: 'purple',
                      description: 'Payload size in 32-bit Double Words (1..1024 DW), capped by negotiated Max Payload Size (MPS: 128 B–512 B).',
                      hardwareEffect: 'Larger MPS (e.g. 256 B vs 128 B) cuts 16–20 B header overhead on NVMe/GPU DMA.',
                    },
                    {
                      id: 'req-id',
                      bits: 'DW1 [31:16]',
                      name: 'Requester ID (BDF)',
                      value: 'Bus:Dev.Fn',
                      widthWeight: 1.2,
                      tone: 'danger',
                      description: '16-bit PCIe Bus (8b) : Device (5b) : Function (3b) uniquely identifying the sending device.',
                      hardwareEffect: 'Used to route Completions back AND as the hardware lookup key in the IOMMU!',
                    },
                    {
                      id: 'addr',
                      bits: 'DW2..DW3',
                      name: '64-bit Addr + AT',
                      value: 'IOVA / HPA',
                      widthWeight: 1.5,
                      tone: 'ok',
                      description: 'Target memory/MMIO address plus 2-bit Address Type (AT: 00=Untranslated, 10=ATS Translated).',
                      hardwareEffect: 'IOMMU intercepts Untranslated TLPs; switches check ACS before P2P forwarding.',
                    },
                    {
                      id: 'payload',
                      bits: 'Data + ECRC',
                      name: 'Payload (≤4 KiB)',
                      value: 'DMA / MMIO Data',
                      widthWeight: 1.3,
                      tone: 'teal',
                      description: 'Up to MPS bytes of data + optional End-to-End CRC (never crossing a 4 KiB page boundary in one TLP!).',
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
                Walk down the <strong>3-layer PCIe stack</strong> on the left side of the diagram: (1) the{' '}
                <strong>Transaction Layer</strong> builds <strong>TLPs</strong> carrying a 3- or 4-Double-Word (12–16 B)
                header, optional data payload, and optional <strong>ECRC (End-to-End CRC)</strong> checked by the final
                receiver; (2) the <strong>Data Link Layer</strong> wraps each TLP with a sequence number and a per-hop{' '}
                <strong>LCRC (Link CRC)</strong>, holding a copy in a Replay Buffer until the next hop returns an{' '}
                <code>Ack</code> <strong>DLLP</strong> (or triggers a <code>Nak</code> retransmission on bit errors);
                and (3) the <strong>Physical Layer</strong> drives differential Tx/Rx SerDes pairs using 128b/130b
                encoding on Gen3–Gen5 or 256-byte Flits on Gen6.
              </p>
              <p>
                Now look at the <strong>right side</strong>—<strong>Why Completions Must Bypass Blocked Requests</strong>:
                suppose a GPU fills a PCIe switch&apos;s inbound Non-Posted (<code>MemRd</code>) buffer while waiting for
                its own earlier read completion (<code>CplD</code>) to return. If <code>MemRd</code> and{' '}
                <code>CplD</code> shared one FIFO buffer, <code>CplD</code> could never pass the stalled{' '}
                <code>MemRd</code>—causing instant fabric deadlock! PCIe solves this with separate Virtual Channel
                credit counters for <strong>Posted (P)</strong>, <strong>Non-Posted (NP)</strong>, and{' '}
                <strong>Completion (Cpl)</strong> headers and data, advertised via <code>InitFC</code> /{' '}
                <code>UpdateFC</code> DLLPs. Finally, click through the <code>BitField</code> segments below to see how
                the 16-bit <strong>BDF (Bus:Device.Function)</strong> Requester ID routes Completions back AND indexes
                the IOMMU, and why TLPs never cross a 4 KiB page boundary.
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
            <>
              <p>
                Always keep both ordering rules separate in your mental model—option <strong>(b)</strong> pairs both
                hazards accurately. First, <code>dma_wmb()</code> orders <em>CPU → WB RAM vs. CPU → UC MMIO</em> inside
                the CPU and coherent Root Complex: on ARM64, skipping it lets the <code>writel_relaxed()</code>{' '}
                doorbell overtake the descriptor stores in the store buffer. Second, <code>readl()</code> flushes{' '}
                <em>already-emitted Posted MMIO writes</em> across the external PCIe fabric: because{' '}
                <code>MemWr</code> is Posted, the IRQ-mask write can still be buffered in PCIe switch queues while the
                CPU spins for 5 µs unless a Non-Posted <code>MemRd</code>/<code>CplD</code> forces it ahead.
              </p>
              <p>
                Why the distractors fail: <strong>(a)</strong> misattributes the error to AMBA CHI and DLLP replay (which
                is lossless); <strong>(c)</strong> swaps Posted and Non-Posted; <strong>(d)</strong> wrongly claims
                ARM64 behaves like x86-TSO and that BARs are Write-Back.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
