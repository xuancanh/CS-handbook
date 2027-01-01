import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function ChipletUciePackageSvg() {
  const pkgRows = [
    {
      tech: '2D Organic Substrate',
      example: 'Classic MCM / AMD EPYC GMI',
      pitch: '100–150 µm',
      energy: '~1.0–2.0 pJ/bit',
      shoreline: '0.03–0.2 Tbps/mm',
      cost: 'Low ($)',
      thermal: 'Easy (side-by-side)',
      tone: 'var(--text-secondary)',
    },
    {
      tech: '2.5D Silicon Interposer / Bridge',
      example: 'TSMC CoWoS · Intel EMIB',
      pitch: '25–55 µm (µBump)',
      energy: '0.25–0.5 pJ/bit',
      shoreline: '1.3+ Tbps/mm',
      cost: 'High ($$$)',
      thermal: 'Moderate (planar)',
      tone: 'var(--accent)',
    },
    {
      tech: '3D Stacked (TSV / Hybrid Bond)',
      example: 'AMD 3D V-Cache · Intel Foveros',
      pitch: '1–10 µm (Cu-to-Cu)',
      energy: '<0.05 pJ/bit',
      shoreline: '10+ Tbps/mm²',
      cost: 'Very High ($$$$)',
      thermal: 'Hard (stacked heat!)',
      tone: 'var(--purple)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <Fragment index={0}>
        <svg
          viewBox="0 0 820 228"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Heterogeneous chiplet package combining leading-edge compute chiplets, HBM memory stacks, and a mature-node I/O die interconnected via UCIe over a 2.5D silicon interposer"
      >
        {/* Organic Package Substrate */}
        <rect x="18" y="8" width="784" height="214" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="34" y="26" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
          Organic Package Substrate (2.5D Advanced Packaging: TSMC CoWoS / Intel EMIB)
        </text>

        {/* Silicon Interposer / High-Density Bridge */}
        <rect x="38" y="140" width="744" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
        <text x="410" y="160" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--accent)">
          Silicon Interposer / Bridge + UCIe Die-to-Die Interconnect (&lt;0.5 pJ/bit · &gt;1.3 Tbps/mm shoreline)
        </text>

        {/* UCIe 3-layer badges */}
        <rect x="64" y="170" width="210" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="169" y="184" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">Protocol Layer</text>
        <text x="169" y="196" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">PCIe · CXL (Sec 10.3.2) · Raw</text>

        <rect x="305" y="170" width="210" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="410" y="184" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">Die-to-Die Adapter</text>
        <text x="410" y="196" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">Link CRC · Flit Retry · Arb</text>

        <rect x="546" y="170" width="210" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="651" y="184" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">Physical Layer (PHY)</text>
        <text x="651" y="196" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">µBump (&lt;55 µm) / Hybrid Bond</text>

        {/* HBM Stack Left */}
        <rect x="44" y="38" width="110" height="84" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
        <text x="99" y="58" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--teal)">HBM3E Stack</text>
        <text x="99" y="74" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">3D Stacked DRAM</text>
        <text x="99" y="90" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">1024-bit bus</text>
        <text x="99" y="106" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">~1.2 TB/s/stack</text>

        {/* Compute Chiplet 0 */}
        <rect x="172" y="38" width="144" height="84" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
        <text x="244" y="58" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">Compute CCD 0</text>
        <text x="244" y="74" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Leading Node (3nm/4nm)</text>
        <text x="244" y="90" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">~80–200 mm²</text>
        <text x="244" y="106" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--ok)">High Yield (~82%+)</text>

        {/* Compute Chiplet 1 */}
        <rect x="332" y="38" width="144" height="84" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
        <text x="404" y="58" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">Compute CCD 1</text>
        <text x="404" y="74" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Leading Node (3nm/4nm)</text>
        <text x="404" y="90" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">~80–200 mm²</text>
        <text x="404" y="106" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--ok)">Known-Good-Die</text>

        {/* Mature I/O Die */}
        <rect x="494" y="38" width="164" height="84" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
        <text x="576" y="58" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--warn)">Central I/O Die (IOD)</text>
        <text x="576" y="74" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Mature Node (6nm/12nm)</text>
        <text x="576" y="90" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">DDR5 · PCIe · CXL</text>
        <text x="576" y="106" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Cheap analog SerDes</text>

        {/* AI Chiplet Right */}
        <rect x="674" y="38" width="104" height="84" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
        <text x="726" y="58" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--purple)">NPU / AI</text>
        <text x="726" y="74" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--purple)">Chiplet</text>
        <text x="726" y="91" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Multi-Vendor</text>
        <text x="726" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">via UCIe</text>

        {/* Vertical Micro-bump links */}
        {[99, 244, 404, 576, 726].map((cx) => (
          <g key={cx}>
            <line x1={cx - 10} y1="122" x2={cx - 10} y2="140" stroke="var(--text-muted)" strokeWidth="2.4" strokeDasharray="3 2" />
            <line x1={cx + 10} y1="122" x2={cx + 10} y2="140" stroke="var(--text-muted)" strokeWidth="2.4" strokeDasharray="3 2" />
          </g>
        ))}
        </svg>
      </Fragment>

      {/* 2D vs 2.5D vs 3D Packaging Trade-off Table */}
      <Fragment index={1}>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', overflowX: 'auto' }}>
        <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
          <thead>
            <tr>
              <th>Packaging Tier</th>
              <th>Examples</th>
              <th>Wire Pitch</th>
              <th>Energy/Bit</th>
              <th>Bandwidth Density</th>
              <th>Cost</th>
              <th>Thermal Density</th>
            </tr>
          </thead>
          <tbody>
            {pkgRows.map((row) => (
              <tr key={row.tech}>
                <td style={{ fontWeight: 700, color: row.tone }}>{row.tech}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{row.example}</td>
                <td className="mono">{row.pitch}</td>
                <td className="mono">{row.energy}</td>
                <td className="mono">{row.shoreline}</td>
                <td>{row.cost}</td>
                <td style={{ color: 'var(--text-muted)' }}>{row.thermal}</td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </Fragment>
    </div>
  );
}

function CxlMemoryPoolingSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <svg
        viewBox="0 0 820 226"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Comparison of traditional stranded DRAM server silos versus CXL 2.0 and 3.0 pooled memory fabric with hardware-coherent CXL.mem load/store access"
      >
        {/* Left: Stranded Silos */}
        <rect x="14" y="8" width="320" height="210" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
        <text x="174" y="28" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--danger)">
          Traditional Silos: Stranded DRAM Crisis
        </text>

        <rect x="30" y="40" width="288" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="44" y="58" fontSize="10.2" fontWeight="700" fill="var(--text)">Server A (CPU-Heavy Service)</text>
        <rect x="44" y="68" width="120" height="16" rx="3" fill="var(--danger)" />
        <text x="104" y="79" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">CPU: 98% FULL</text>
        <rect x="176" y="68" width="128" height="16" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <rect x="176" y="68" width="52" height="16" rx="3" fill="var(--ok)" />
        <text x="240" y="79" textAnchor="middle" fontSize="8.3" fontWeight="650" fill="var(--text)">RAM: 40% (60% Stranded!)</text>
        <text x="44" y="101" fontSize="8.5" fill="var(--text-muted)">Idle DRAM cannot be lent to Server B.</text>

        <rect x="30" y="124" width="288" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="44" y="142" fontSize="10.2" fontWeight="700" fill="var(--text)">Server B (In-Memory DB / Cache)</text>
        <rect x="44" y="152" width="120" height="16" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <rect x="44" y="152" width="44" height="16" rx="3" fill="var(--accent)" />
        <text x="104" y="163" textAnchor="middle" fontSize="8.3" fontWeight="650" fill="var(--text)">CPU: 35% Idle</text>
        <rect x="176" y="152" width="128" height="16" rx="3" fill="var(--danger)" />
        <text x="240" y="163" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">RAM: 99% OOM!</text>
        <text x="44" y="185" fontSize="8.5" fill="var(--text-muted)">25–40% of hyperscale DRAM sits stranded!</text>

        {/* Right: CXL Pooled Fabric */}
        <rect x="356" y="8" width="450" height="210" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
        <text x="581" y="28" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--ok)">
          CXL 2.0 / 3.0 Pooled Memory Fabric (PCIe 5.0/6.0 PHY)
        </text>

        {/* Hosts */}
        <rect x="374" y="40" width="128" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
        <text x="438" y="58" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Host CPU 1</text>
        <text x="438" y="72" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Local DDR5 ~90 ns</text>
        <text x="438" y="84" textAnchor="middle" fontSize="8" fill="var(--ok)">Hot working set</text>

        <rect x="517" y="40" width="128" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
        <text x="581" y="58" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Host CPU 2</text>
        <text x="581" y="72" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Local DDR5 ~90 ns</text>
        <text x="581" y="84" textAnchor="middle" fontSize="8" fill="var(--ok)">Borrows 512 GiB</text>

        <rect x="660" y="40" width="128" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
        <text x="724" y="58" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Type-2 GPU / NPU</text>
        <text x="724" y="72" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--purple)">CXL.cache + .mem</text>
        <text x="724" y="84" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Coherent Host RAM</text>

        {/* CXL Switch */}
        <rect x="374" y="108" width="414" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="581" y="124" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--accent)">
          CXL 2.0 / 3.0 Fabric Switch (CXL.io · CXL.cache · CXL.mem)
        </text>
        <text x="581" y="137" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          64 B cache-line load/store · Zero page-fault swap traps · CPU-less Linux NUMA node
        </text>

        {/* Pooled Memory Drawer */}
        <rect x="374" y="162" width="414" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
        <text x="581" y="180" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
          Disaggregated CXL Type-3 DRAM Pool (Multi-TiB Cold Tier)
        </text>
        <text x="581" y="196" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          1-hop ~170–250 ns (vs. NVMe SSD ~15,000–50,000 ns) · Blast-radius isolation required!
        </text>

        {[438, 581, 724].map((cx) => (
          <line key={cx} x1={cx} y1="90" x2={cx} y2="108" stroke="var(--accent)" strokeWidth="2" />
        ))}
        {[470, 581, 692].map((cx) => (
          <line key={cx} x1={cx} y1="144" x2={cx} y2="162" stroke="var(--ok)" strokeWidth="2" />
        ))}
      </svg>

      {/* Compact CXL Type 1/2/3 & Generation Matrix */}
      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem' }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 750, color: 'var(--accent)', marginBottom: '0.25rem' }}>
            CXL Device Types (Protocols Multiplexed Over PCIe PHY)
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
            <strong>Type 1 (<code>.io + .cache</code>):</strong> SmartNIC / atomic accelerator caching host RAM.<br />
            <strong>Type 2 (<code>.io + .cache + .mem</code>):</strong> GPU / FPGA with its own HBM/DDR.<br />
            <strong>Type 3 (<code>.io + .mem</code>):</strong> Memory expander &amp; pooled DRAM drawers.
          </div>
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem' }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 750, color: 'var(--ok)', marginBottom: '0.25rem' }}>
            CXL 1.1 → 2.0 → 3.0 Evolution
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
            <strong>CXL 1.1:</strong> Single-host direct-attached memory expansion.<br />
            <strong>CXL 2.0:</strong> 1-level switch pooling with <em>exclusive</em> host ownership per slice.<br />
            <strong>CXL 3.0:</strong> Multi-level fabric + hardware-coherent <em>shared</em> memory via Back-Invalidation.
          </div>
        </div>
      </div>
    </div>
  );
}

function DpuOffloadArchitectureSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <Fragment index={0}>
        <svg
          viewBox="0 0 820 228"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Comparison of traditional host-terminated datacenter networking burning 25 percent of host CPUs versus SmartNIC or DPU offload isolating the hypervisor control plane onto a dedicated PCIe card"
      >
        <defs>
          <marker id="dpuArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
          </marker>
        </defs>

        {/* Left: Traditional Host Tax */}
        <rect x="14" y="8" width="348" height="212" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
        <text x="188" y="28" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--danger)">
          Traditional Server: 20–30% “Datacenter Tax”
        </text>

        <rect x="30" y="40" width="316" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="188" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
          Host x86 / ARM Server CPUs (Shared Security Domain)
        </text>
        <rect x="42" y="67" width="194" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="139" y="84" textAnchor="middle" fontSize="8.7" fontWeight="650" fill="var(--accent)">Tenant VMs (~70–75% cores)</text>
        <rect x="242" y="67" width="92" height="26" rx="4" fill="var(--danger)" />
        <text x="288" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">25–30% TAX</text>

        <rect x="30" y="112" width="316" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
        <text x="188" y="130" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">
          Host Hypervisor Runs All Infra in Software:
        </text>
        <text x="188" y="146" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
          OVS/VPC Routing · TLS/IPsec Crypto · NVMe-oF Storage · Telemetry
        </text>

        <rect x="30" y="168" width="316" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="188" y="191" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Dumb 100/400 GbE NIC → Interrupts &amp; DMA flood host LLC!
        </text>

        {/* Right: DPU / SmartNIC Offload */}
        <rect x="380" y="8" width="426" height="212" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
        <text x="593" y="28" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--teal)">
          DPU / SmartNIC Offload (AWS Nitro · NVIDIA BlueField)
        </text>

        {/* Host CPU */}
        <rect x="396" y="40" width="394" height="50" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
        <text x="593" y="59" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
          100% of Host CPU Cores &amp; RAM Sold to Bare-Metal / VM Tenants!
        </text>
        <text x="593" y="77" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
          Zero virtualization jitter · Tenant sees standard PCIe NVMe + VirtIO-Net devices
        </text>

        {/* PCIe Isolation Boundary */}
        <line x1="396" y1="103" x2="790" y2="103" stroke="var(--warn)" strokeWidth="2" strokeDasharray="5 4" />
        <text x="593" y="114" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--warn)">
          PCIe Gen5 Hardware Security Boundary (Tenant Cannot Touch Cloud Control Plane)
        </text>

        {/* DPU Card */}
        <rect x="396" y="122" width="394" height="86" rx="7" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
        <text x="593" y="140" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--teal)">
          Dedicated PCIe DPU (Data Processing Unit) SoC
        </text>

        <rect x="408" y="149" width="118" height="48" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="467" y="167" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">ARM Control Cores</text>
        <text x="467" y="182" textAnchor="middle" fontSize="8" fill="var(--text-muted)">VPC Control Plane</text>
        <text x="467" y="192" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Root of Trust</text>

        <rect x="536" y="149" width="122" height="48" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
        <text x="597" y="167" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">Inline Packet ASIC</text>
        <text x="597" y="182" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">OVS / VXLAN / NAT</text>
        <text x="597" y="192" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">400–800 GbE Line Rate</text>

        <rect x="668" y="149" width="110" height="48" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="723" y="167" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">Crypto &amp; Storage</text>
        <text x="723" y="182" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">TLS / IPsec Inline</text>
        <text x="723" y="192" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">NVMe-oF Target</text>

        <path d="M 593 122 L 593 92" fill="none" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#dpuArr)" />
        </svg>
      </Fragment>

      {/* Explicit 400 GbE 1.68 ns Packet-Arrival Budget Strip (P2) */}
      <Fragment index={1}>
        <div className="panel-box" style={{ padding: '0.48rem 0.72rem', borderLeft: '3px solid var(--teal)' }}>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            <strong style={{ color: 'var(--teal)' }}>Why Software Cannot Keep Up at 400 GbE (1-Line Wire Budget):</strong>{' '}
            <span className="mono" style={{ color: 'var(--text)', fontWeight: 650 }}>
              64 B min Ethernet frame + 8 B preamble + 12 B inter-frame gap (IFG) = 84 B = 672 bits → 672 bits / 400 Gbps = 1.68 ns (≈ 5.9 cycles @ 3.5 GHz)!
            </span>{' '}
            A single L3 cache miss (~12 ns) already costs 7 full packets — only hardware packet/crypto pipelines on a DPU sustain line rate.
          </div>
        </div>
      </Fragment>
    </div>
  );
}

function RiscvIsaAndCouplingSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <Fragment index={0}>
        <svg
          viewBox="0 0 820 228"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="RISC-V modular ISA composition from RV64I to RV64GC plus Vector and custom-0 through custom-3 opcodes, alongside the three-tier accelerator coupling spectrum from custom ALU instructions to RoCC coprocessors to discrete PCIe or CXL accelerators"
      >
        {/* Top Band: Modular ISA */}
        <rect x="14" y="8" width="792" height="86" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
        <text x="30" y="27" fontSize="10.8" fontWeight="750" fill="var(--purple)">
          RISC-V Modular ISA: Frozen Minimal Base + Composable Standard &amp; Custom Extensions
        </text>

        {[
          { x: 28, w: 94, title: 'RV64I', sub: 'Base Integer', sub2: '~47 core insts', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
          { x: 132, w: 186, title: 'M · A · F · D (+Zicsr)', sub: 'Mul/Div · Atomics · FP', sub2: 'I+M+A+F+D = RV64G', fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)' },
          { x: 328, w: 102, title: '+ C', sub: '16-bit Comp.', sub2: '→ RV64GC', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
          { x: 440, w: 134, title: '+ V (Vector)', sub: 'Vector-Length Agnostic', sub2: 'Scalable SIMD', fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
          { x: 584, w: 208, title: '+ custom-0 .. custom-3', sub: 'Reserved Major Opcodes', sub2: 'Zero ISA breakage · RoCC / AI', fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
        ].map((b) => (
          <g key={b.title}>
            <rect x={b.x} y="36" width={b.w} height="48" rx="6" fill={b.fill} stroke={b.stroke} strokeWidth="1.4" />
            <text x={b.x + b.w / 2} y="53" textAnchor="middle" fontSize="9.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--text)">
              {b.title}
            </text>
            <text x={b.x + b.w / 2} y="66" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
              {b.sub}
            </text>
            <text x={b.x + b.w / 2} y="78" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
              {b.sub2}
            </text>
          </g>
        ))}

        {/* Bottom Band: 3-Tier Accelerator Coupling Spectrum */}
        <rect x="14" y="106" width="792" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="30" y="125" fontSize="10.8" fontWeight="750" fill="var(--text)">
          Accelerator Coupling Spectrum: Latency vs. Throughput Trade-Off
        </text>

        <rect x="28" y="136" width="240" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
        <text x="148" y="154" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--ok)">
          1. Custom Pipeline Instruction
        </text>
        <text x="148" y="170" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
          ~1–5 cyc · Shared Reg File
        </text>
        <text x="148" y="185" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
          Bit-manip, crypto rounds, CRC, dot-prod
        </text>
        <text x="148" y="199" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
          Zero launch overhead; limited silicon area
        </text>

        <rect x="288" y="136" width="244" height="74" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
        <text x="410" y="154" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--purple)">
          2. RoCC Coprocessor (On-Core)
        </text>
        <text x="410" y="170" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
          ~5–20 cyc · Shares L1d &amp; TLB
        </text>
        <text x="410" y="185" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
          Rocket Custom Coprocessor (Gemmini, SHA)
        </text>
        <text x="410" y="199" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
          Coherent virtual memory; custom-0..3 dispatch
        </text>

        <rect x="552" y="136" width="240" height="74" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="672" y="154" textAnchor="middle" fontSize="9.8" fontWeight="750" fill="var(--accent)">
          3. Discrete PCIe / CXL Accelerator
        </text>
        <text x="672" y="170" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
          ~200–2,000 ns · Own HBM / SRAM
        </text>
        <text x="672" y="185" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
          GPUs, Google TPU, Meta MTIA, Tenstorrent
        </text>
        <text x="672" y="199" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
          Massive systolic throughput (100+ TFLOPS)
        </text>
      </svg>
      </Fragment>

      <Fragment index={1}>
        <div className="panel-box" style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--purple)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
            <strong style={{ color: 'var(--purple)' }}>Real-World Production Silicon:</strong> Billions of embedded
            controllers already ship RISC-V (e.g., <strong>NVIDIA</strong> migrating its GPU management{' '}
            <strong>Falcon</strong> microcontrollers to RISC-V, Western Digital storage controllers), while hyperscalers
            pair RISC-V control cores with custom matrix engines in AI ASICs like{' '}
            <strong>Meta MTIA</strong> (Meta Training and Inference Accelerator) and <strong>Tenstorrent</strong>.
          </div>
        </div>
      </Fragment>
    </div>
  );
}

export const postMooreSiliconTopic: Topic = {
  id: 'post-moore-silicon',
  number: '10.3',
  title: 'Post-Moore Silicon — Chiplets, CXL & Domain-Specific Accelerators',
  summary:
    'The physics and yield economics driving chiplet disaggregation and UCIe, CXL.mem memory pooling to cure stranded datacenter DRAM, SmartNIC/DPU offloads, and RISC-V custom ISA extensions.',
  status: 'ready',
  sections: [
    {
      id: 'chiplets-cxl-dpu-riscv',
      number: '10.3.1',
      title: 'Die Yield Economics, Chiplets & UCIe Advanced Packaging',
      depth: 'sota',
      summary:
        'Why giant monolithic dies hit the EUV reticle and defect-yield wall, Known-Good-Die testing, and how 2.5D/3D packaging plus UCIe standardize high-density die-to-die interconnects.',
      prerequisites: [
        'Arch Ch. 6 (Memory Hierarchy, DRAM Banks & Cache Latency)',
        'Arch Ch. 7 (Cache Coherence, Interconnects & NUMA)',
        'Arch Ch. 9 (SIMD, GPUs & Bandwidth vs. Compute Roofline)',
      ],
      terms: [
        'die yield',
        'Poisson yield model',
        'Negative Binomial model',
        'reticle limit',
        'EUV lithography',
        'Known-Good-Die',
        'chiplet',
        'UCIe',
        'CoWoS',
        'EMIB',
        'hybrid bonding',
      ],
      slides: [
        {
          id: 'post-moore-reticle-and-chiplet-vocab',
          title: 'The Post-Moore Wall: Why Monolithic Chips Split Into Chiplets',
          subtitle: 'Before calculating wafer yield, define the physical lithography ceiling, defect clustering, and disaggregation vocabulary on one canvas.',
          tag: 'Motivation & Vocabulary',
          fragments: 2,
          takeaway: 'When single-die lithography hits the ~858 mm² EUV reticle wall and leading-node wafers pass $20,000, chiplets isolate fast logic from mature analog I/O.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)', padding: '0.55rem 0.75rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                  Why Monolithic Scaling Hit a Wall (~2018–2026)
                </div>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  CPU core counts keep rising (96–192 cores/socket), yet lithography scanners can only expose a{' '}
                  <strong>26 × 33 mm (858 mm²)</strong> rectangle in one shot, and a single microscopic dust defect kills
                  the entire die. Putting 192 cores + 12 DDR5 controllers + 128 PCIe lanes on one giant 3nm die would
                  collapse manufacturing yield and waste expensive 3nm area on analog I/O that refuses to shrink!
                </p>
              </div>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Reticle Limit &amp; EUV
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>EUV</strong> (Extreme Ultraviolet, 13.5 nm) photomasks cap single-exposure die area at{' '}
                      <code>858 mm²</code>. Anything larger requires splitting into multiple dies or bridges.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Chiplet &amp; Known-Good-Die
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      A <strong>chiplet</strong> is a smaller modular die (e.g., <code>CCD</code> compute die or{' '}
                      <code>IOD</code> I/O die) tested individually as a <strong>Known-Good-Die (KGD)</strong> before
                      packaging — avoiding throwing away 3 good chiplets because 1 had a defect.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Interposer &amp; UCIe
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Instead of long PCB traces (~5–10 pJ/bit), a <strong>2.5D silicon interposer</strong> (CoWoS) or
                      bridge (EMIB) wires chiplets together at <code>&lt;0.5 pJ/bit</code> over the open{' '}
                      <strong>UCIe</strong> standard.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['reticle limit', 'EUV lithography', 'chiplet', 'Known-Good-Die', 'CCD', 'IOD', 'UCIe'],
          notes: (
            <>
              <p>
                Walk through the three vocabulary pillars on-canvas before we run the exact defect-yield math on the next
                slide:
              </p>
              <ol>
                <li>
                  <strong>Why the Reticle Limit matters physically:</strong> Photolithography projects light through a
                  4× photomask (reticle) onto a 300 mm silicon wafer. Scanner optics cap the maximum single-shot field
                  at ~26 × 33 mm = <code>858 mm²</code>. Even if you had zero defects, you physically cannot print a
                  1,200 mm² monolithic die in one exposure!
                </li>
                <li>
                  <strong>Why Known-Good-Die (KGD) testing is mandatory:</strong> If you bond four untested chiplets
                  with 82% yield each into one package, the compound package yield is <MathFormula tex="0.82^4 = 45\%" />{' '}
                  — worse than a giant monolithic die! Testing each tiny chiplet on-wafer <em>before</em> packaging
                  guarantees only healthy silicon enters the expensive 2.5D interposer.
                </li>
                <li>
                  <strong>Why energy-per-bit dictates packaging:</strong> Off-package PCIe PCB links burn ~5–10 pJ/bit;
                  micro-bumped 2.5D bridges cut that 10–20× so split chiplets behave nearly like one monolithic chip.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'die-yield-derivation',
          title: 'Worked Derivation: Die Yield Defect Economics & The Reticle Wall',
          subtitle: 'Why giant monolithic chips become economically impossible at 3nm/2nm — and how chiplets nearly double good silicon per wafer.',
          tag: 'Yield Economics',
          takeaway: 'Because die yield decays super-linearly with area A, splitting an 800 mm² monolithic die into four 200 mm² Known-Good-Die chiplets raises yield from ~49% to ~82% and nearly doubles usable silicon per wafer.',
          visual: (
            <Derivation
              title="Poisson → Negative Binomial Die Yield: Monolithic 800 mm² vs. 4 × 200 mm² Chiplets"
              steps={[
                {
                  label: 'EUV Reticle Limit caps monolithic die area',
                  tex: 'A_{\\text{reticle}} \\approx 26\\text{ mm} \\times 33\\text{ mm} = 858\\text{ mm}^2 = 8.58\\text{ cm}^2',
                  note: 'Extreme Ultraviolet (EUV, 13.5 nm light) photomasks (reticles) expose at most ~858 mm² in one shot without error-prone multi-mask stitching.',
                },
                {
                  label: 'From Simple Poisson to Negative Binomial Yield (Defect Clustering)',
                  tex: 'Y_{\\text{Poisson}} = e^{-D_0 A} \\;\\longrightarrow\\; Y_{\\text{NB}}(A) = \\left(1 + \\frac{D_0 \\cdot A}{\\alpha}\\right)^{-\\alpha}, \\; D_0 = 0.10/\\text{cm}^2,\\; \\alpha = 3',
                  note: 'Poisson assumes uniform independent defects (too pessimistic for large dies). Real 300 mm wafers exhibit spatial defect clustering (captured by cluster factor α ≈ 2–4; Stapper 1973, Cunningham 1990).',
                },
                {
                  label: 'Evaluate a Monolithic 800 mm² (8.0 cm²) Server Die',
                  tex: 'Y(8.0) = \\left(1 + \\frac{0.10 \\times 8.0}{3}\\right)^{-3} = (1.267)^{-3} \\approx 49.2\\%',
                  note: 'Tiling rectangular 800 mm² dies onto a round 300 mm wafer wastes ~27% at the edge → ~64 gross dies × 49.2% ≈ 31 good dies per $20,000 wafer (~$645/die before test & packaging!).',
                },
                {
                  label: 'Disaggregate into 4 × 200 mm² Chiplets + Known-Good-Die (KGD) Test',
                  tex: 'Y(2.0) = (1.067)^{-3} \\approx 82.4\\% \\quad (\\text{without KGD: } 0.824^4 = 46.1\\%!)',
                  note: 'Smaller dies lose far less wafer edge (~295 gross × 82.4% ≈ 243 good chiplets → ~60 complete 4-chiplet systems/wafer — nearly 2×!). Pre-bonding Known-Good-Die (KGD) testing is mandatory to avoid 0.824⁴ = 46% compound-yield collapse!',
                },
              ]}
            />
          ),
          terms: ['Poisson yield', 'Negative Binomial yield', 'reticle limit', 'EUV lithography', 'Known-Good-Die', 'AMD EPYC', 'Blackwell'],
          notes: (
            <>
              <p>
                <strong>Wafer edge-loss geometry:</strong> Gross dies per circular wafer of diameter{' '}
                <MathFormula tex="D = 300\text{ mm}" /> follow{' '}
                <MathFormula tex="\text{DPW} \approx \frac{\pi (D/2)^2}{A} - \frac{\pi D}{\sqrt{2A}}" />. The
                perimeter waste term shrinks rapidly for smaller dies, yielding ~295 gross 200 mm² chiplets vs. only
                ~64 gross 800 mm² dies on the exact same 300 mm silicon wafer!
              </p>
              <p>
                Beyond pure yield math, chiplet disaggregation unlocks <strong>heterogeneous process nodes</strong>:
                at 3nm/2nm, digital logic shrinks cleanly, but analog high-speed I/O —{' '}
                <strong>SerDes</strong> (Serializer/Deserializer transceivers for PCIe/Ethernet) and DDR5 PHYs —
                barely shrinks while leading-edge wafer costs explode past $18,000–$20,000+.
              </p>
              <ul>
                <li>
                  <strong>AMD EPYC (Naffziger et al., ISCA 2021):</strong> Places CPU cores on tiny leading-edge{' '}
                  <strong>CCDs</strong> (Core Complex Dies on 4nm/3nm) while keeping PCIe, DDR5, and Infinity Fabric
                  routing on a single mature-node <strong>IOD</strong> (I/O Die on 6nm/12nm). One CCD mask scales
                  from 8-core desktop Ryzen to 192-core EPYC Turin servers!
                </li>
                <li>
                  <strong>NVIDIA Blackwell (2024):</strong> Exceeds the 858 mm² EUV reticle limit by joining{' '}
                  <em>two</em> full-reticle GPU dies via a <strong>10 TB/s NV-HBI</strong> bridge so software sees
                  one unified, cache-coherent GPU with 208 billion transistors.
                </li>
              </ul>
              <Callout kind="pitfall" title="The Chiplet Tax: Area, Latency & Advanced Packaging Cost">
                Chiplets are not free: die-to-die PHY circuits consume ~5–15% of die shoreline area, add ~5–20 ns of
                cross-die hop latency (creating intra-socket NUMA domains such as AMD NPS4!), and require expensive
                2.5D advanced packaging: <strong>TSMC CoWoS</strong> (Chip-on-Wafer-on-Substrate silicon interposer)
                or <strong>Intel EMIB</strong> (Embedded Multi-die Interconnect Bridge).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Pioneering Chiplet Technology and Design for the AMD EPYC and Ryzen Processor Families',
              authors: 'Samuel Naffziger, Noah Beck, Thomas Burd, Kevin Lepak, Gabriel H. Loh, Mahesh Subramony, Sean White',
              venue: 'ISCA',
              year: 2021,
            },
            {
              label: 'The Use and Evaluation of Yield Models in Integrated Circuit Manufacturing',
              authors: 'James A. Cunningham',
              venue: 'IEEE Transactions on Semiconductor Manufacturing',
              year: 1990,
            },
          ],
        },
        {
          id: 'chiplets-and-ucie',
          title: '2D / 2.5D / 3D Packaging & UCIe (Universal Chiplet Interconnect Express)',
          subtitle: 'Standardizing on-package die-to-die links so chiplets from different nodes — and different vendors — interoperate at <0.5 pJ/bit.',
          tag: 'Packaging & Standards',
          fragments: 1,
          takeaway: 'UCIe brings PCIe-like open standardization to on-package die-to-die links, delivering >10× better energy/bit and shoreline bandwidth than off-package PCB traces.',
          visual: <ChipletUciePackageSvg />,
          terms: ['UCIe', 'CoWoS', 'EMIB', 'Foveros', 'hybrid bonding', 'pJ/bit', 'shoreline bandwidth', 'HBM3E'],
          notes: (
            <>
              <p>
                Historically, every vendor built proprietary chiplet interconnects (AMD Infinity Fabric, Intel
                EMIB / Foveros, NVIDIA NV-HBI, Apple UltraFusion), preventing customers from mixing a custom AI
                chiplet with an off-the-shelf CPU or I/O die.
              </p>
              <p>
                <strong>UCIe (Universal Chiplet Interconnect Express)</strong> — backed by Intel, AMD, ARM, TSMC,
                NVIDIA, Google, Meta, and Microsoft — defines an open, layered on-package standard:
              </p>
              <ul>
                <li>
                  <strong>Energy efficiency (pJ/bit):</strong> Driving an off-package PCIe Gen5 PCB trace costs{' '}
                  <strong>~5–10 pJ/bit</strong> and needs power-hungry analog <strong>equalization</strong> circuits
                  to cancel signal distortion; driving a 2 mm silicon-interposer UCIe wire costs{' '}
                  <strong>&lt;0.25–0.5 pJ/bit</strong>!
                </li>
                <li>
                  <strong>Shoreline bandwidth density (Tbps/mm):</strong> Measures how many gigabits/sec cross each
                  linear millimeter of die edge. 2D organic packages use coarse 100–150 µm solder bumps (~0.03–0.2
                  Tbps/mm); 2.5D silicon interposers/bridges (CoWoS, EMIB) shrink to 25–55 µm{' '}
                  <strong>µBumps</strong> (&gt;1.3 Tbps/mm); 3D <strong>Hybrid Bonding</strong> fuses bare copper
                  pads vertically at &lt;10 µm pitch (&gt;10 Tbps/mm², e.g., AMD 3D V-Cache) at the cost of severe
                  vertical thermal density!
                </li>
                <li>
                  <strong>Protocol reuse &amp; reliability:</strong> UCIe maps <strong>PCIe</strong> and{' '}
                  <strong>CXL</strong> (Compute Express Link, covered in Ch. 8.3.1 &amp; pooled next in Section 10.3.2) onto its Die-to-Die
                  Adapter with hardware CRC and <strong>flit-level retry</strong> (automatically retransmitting tiny
                  fixed-size Flow Control Units on rare bit errors).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Universal Chiplet Interconnect Express (UCIe) Specification 1.1 / 2.0',
              authors: 'UCIe Consortium',
              year: 2024,
              note: 'Open die-to-die PHY, adapter, and CXL/PCIe protocol mapping specification.',
            },
          ],
        },
      ],
    },
    {
      id: 'cxl-dpus-and-riscv',
      number: '10.3.2',
      title: 'CXL Memory Fabrics, SmartNIC/DPUs & RISC-V Accelerators',
      depth: 'sota',
      summary:
        'Curing stranded datacenter DRAM with CXL.mem pooling (and handling failure blast radius & Linux NUMA tiering), reclaiming the 25% host CPU tax with DPUs, and specializing compute via RISC-V.',
      prerequisites: [
        'Arch Ch. 10.3.1 (Chiplets, UCIe & Heterogeneous Silicon Economics)',
        'Arch Ch. 7 & 8 (NUMA, Hardware Cache Coherence & CXL Protocol Fabrics)',
      ],
      terms: [
        'CXL.mem',
        'CXL.cache',
        'CXL Type 1/2/3',
        'stranded DRAM',
        'Pond',
        'TPP',
        'DPU',
        'SmartNIC',
        'AWS Nitro',
        'OVS/VPC',
        'NVMe-oF',
        'RISC-V',
        'RV64GC',
        'RoCC',
        'Meta MTIA',
      ],
      slides: [
        {
          id: 'cxl-memory-pooling',
          title: 'CXL 2.0 / 3.0 (CXL.mem & CXL.cache): Solving Stranded Datacenter DRAM',
          subtitle: 'Cache-line-granular, hardware-coherent memory pooling and tiering over PCIe 5.0/6.0 links.',
          tag: 'Memory Fabric',
          takeaway: 'CXL.mem decouples DRAM capacity from CPU sockets via direct hardware load/store access (~170–250 ns), reclaiming 10–25% of stranded datacenter memory without page-fault swap traps.',
          visual: <CxlMemoryPoolingSvg />,
          terms: ['CXL', 'CXL.mem', 'CXL.cache', 'CXL.io', 'CXL Type-3', 'stranded memory', 'Pond', 'TPP'],
          notes: (
            <>
              <p>
                In hyperscale clouds (Microsoft Azure, Meta, Google), DRAM now accounts for{' '}
                <strong>~40–50% of total server Bill of Materials (BOM) cost</strong> — yet up to{' '}
                <strong>25% of allocated DRAM sits stranded</strong> because once a host’s CPU cores are 100% packed
                with VMs, leftover local DRAM cannot be lent to neighboring memory-hungry servers.
              </p>
              <p>
                <strong>Compute Express Link (CXL)</strong> multiplexes three protocols over PCIe 5.0/6.0 SerDes:
                <code>CXL.io</code> (PCIe-like discovery/DMA), <code>CXL.cache</code> (coherent device caching of
                host RAM), and <code>CXL.mem</code> (host CPU executes ordinary <code>MOV</code> load/store
                instructions to remote DRAM at <strong>64 B cache-line granularity</strong>). Whereas{' '}
                <strong>CXL 2.0</strong> switches pool memory with <em>exclusive</em> host ownership per memory
                region, <strong>CXL 3.0</strong> adds hardware <strong>Back-Invalidation</strong> so multiple hosts
                can coherently <em>share</em> the same memory lines!
              </p>
              <Callout kind="research" title="Production Cloud Results: Microsoft Pond & Meta TPP (ASPLOS 2023)">
                <ul>
                  <li>
                    <strong>Microsoft Pond (Li et al., ASPLOS 2023):</strong> Pooling DRAM across 8–16 Azure servers
                    via CXL 2.0 switches cuts total fleet DRAM cost by <strong>~7% (hundreds of millions of dollars)</strong>{' '}
                    while keeping VM latency within 1–5%.
                  </li>
                  <li>
                    <strong>Meta TPP (Maruf et al., ASPLOS 2023):</strong> Linux OS-level{' '}
                    <strong>Transparent Page Placement</strong> exposes CXL.mem as a CPU-less NUMA node; hot pages
                    promote into local DDR5 (~90 ns) while cold pages demote to CXL.mem (~200 ns) — avoiding the
                    100× latency cliff of NVMe swapping (~25,000 ns + kernel page-fault overhead).
                  </li>
                </ul>
              </Callout>
              <Callout kind="pitfall" title="Production Operations: CXL Failure Domains, Tiering & EDAC Poison Checks">
                <ul>
                  <li>
                    <strong>Shared-Drawer Blast Radius &amp; Poison Containment:</strong> In a CXL 2.0 pool shared by
                    16 hosts, an uncorrectable DRAM ECC error (memory poison) or drawer power loss can simultaneously
                    fault all 16 servers! Production fleets require hardware poison containment (killing only the
                    affected VM, not the host) monitored via <code>rasdaemon</code> / <code>edac-util -v</code> (or
                    <code>/sys/devices/system/edac/mc/</code>) plus rack-aware replica placement.
                  </li>
                  <li>
                    <strong>Linux 6.x CXL Tiering &amp; Database Tail Latency:</strong> Inspect physical CXL decoders
                    and memory devices with <code>cxl list -M -D</code> (from <code>cxl-cli</code>). CXL Type-3 pools
                    appear in <code>numactl --hardware</code> as CPU-less NUMA nodes; verify Linux 6.x tiering distances
                    and active demotion via{' '}
                    <code>/sys/devices/virtual/memory_tiering/memory_tier*/&#123;adistance,nodelist&#125;</code> and{' '}
                    <code>cat /sys/kernel/mm/numa/demotion_enabled</code>. Pinning hot B-tree index roots to local DDR5
                    (~90 ns) while spilling cold keys to CXL (~200 ns) keeps p99 within ~1–5% — whereas letting random
                    pointer-chasing indexes spill onto CXL can double p99 latency!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Pond: CXL-Based Memory Pooling Systems for Cloud Platforms',
              authors: 'Huaicheng Li, Daniel S. Berger, Lisa Hsu, Daniel Ernst, Pantea Zardoshti, Stanko Novakovic, Monish Shah, Samir Rajadnya, Scott Lee, Ishwar Agarwal, Mark D. Hill, Marcus Fontoura, Ricardo Bianchini',
              venue: 'ASPLOS',
              year: 2023,
            },
            {
              label: 'TPP: Transparent Page Placement for CXL-Enabled Tiered-Memory',
              authors: 'Hasan Al Maruf, Hao Wang, Abhishek Dhanotia, Johannes Weiner, Niket Agarwal, Pallab Bhattacharya, Chris Petersen, Mosharaf Chowdhury, Shobhit Kanaujia, Prakash Chauhan',
              venue: 'ASPLOS',
              year: 2023,
            },
          ],
        },
        {
          id: 'post-moore-silicon-check',
          title: 'Retrieval Check: Chiplet Yield & CXL.mem Architecture Tradeoffs',
          subtitle: 'Evaluate a hyperscaler’s next-generation server architecture proposal using first-principles physics and economics.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A hardware startup proposes beating AMD/Intel by building a single 1,100 mm² monolithic 3nm server CPU die paired with 4 TiB of local DDR5 DRAM on every server to avoid CXL latency."
              prompt="Which two physical/economic realities make this monolithic + over-provisioned local DRAM proposal unviable at hyperscale?"
              options={[
                {
                  id: 'a',
                  label: '1,100 mm² exceeds the ~858 mm² EUV reticle limit (and even near reticle limit, defect yield collapses), while over-provisioning 4 TiB local DDR5 per host creates massive stranded DRAM cost',
                  detail: 'Chiplets + UCIe beat the reticle/yield wall, and CXL.mem pools cold DRAM across hosts (~170–250 ns)',
                },
                {
                  id: 'b',
                  label: '3nm transistors cannot support DDR5 memory controllers, and CXL.mem is faster than local DDR5',
                  detail: 'CXL.mem is ~2× slower than local DDR5 (~180–250 ns vs. ~90 ns), not faster',
                },
                {
                  id: 'c',
                  label: 'Monolithic dies always have higher latency than multi-chiplet designs, and CXL.mem uses NVMe block I/O',
                  detail: 'Monolithic dies actually have lower intra-die latency, and CXL.mem is cache-line load/store (not block I/O)',
                },
                {
                  id: 'd',
                  label: 'Wafer yield scales linearly with die area A, so 1,100 mm² only reduces yield by ~5%',
                  detail: 'Yield decays super-linearly via Y = (1 + D₀·A/α)^(-α) and exceeds the reticle limit',
                },
              ]}
              correctId="a"
              explanation="First, 1,100 mm² physically exceeds the ~858 mm² EUV lithography reticle limit — and under the Negative Binomial yield model Y = (1 + D₀·A/α)^(-α), huge dies suffer catastrophic defect yield loss and wafer-edge waste (which is why AMD EPYC uses small leading-edge CCDs + mature IOD, and NVIDIA Blackwell stitches two dies via NV-HBI). Second, packing 4 TiB of local DDR5 into every host strands 25–40% of expensive DRAM on CPU-bound servers; CXL.mem pooling (Pond / TPP) keeps hot pages in local DDR5 (~90 ns) while serving cold pages from a shared CXL pool (~180–250 ns)."
            />
          ),
          terms: ['reticle limit', 'Negative Binomial yield', 'chiplets', 'CXL.mem', 'stranded DRAM'],
          notes: (
            <p>
              Notice how Principal hardware/systems decisions always trade off <strong>silicon economics</strong>{' '}
              (wafer yield, packaging cost, DRAM BOM) against <strong>microarchitectural latency</strong> (die-to-die
              hops, local DDR5 vs. CXL.mem tiering)!
            </p>
          ),
        },
        {
          id: 'dpu-smartnic-offloads',
          title: 'SmartNIC / DPU Offloads: Eliminating the 25% Datacenter Tax',
          subtitle: 'Moving VPC virtual networking, TLS/IPsec encryption, and NVMe-oF storage off host x86 cores onto a hardware-isolated PCIe Data Processing Unit.',
          tag: 'Infrastructure Offload',
          fragments: 1,
          takeaway: 'Offloading OVS/VPC networking, inline crypto, and NVMe-oF onto a PCIe DPU reclaims 20–30% of billable host CPUs and enforces hardware control-plane isolation.',
          visual: <DpuOffloadArchitectureSvg />,
          terms: ['DPU', 'SmartNIC', 'AWS Nitro', 'NVIDIA BlueField', 'OVS/VPC', 'NVMe-oF', 'datacenter tax'],
          notes: (
            <>
              <p>
                In modern clouds, running infrastructure software directly on host CPUs imposes a massive{' '}
                <strong>“Datacenter Tax”</strong> (20–30% of all fleet cores):
              </p>
              <ul>
                <li>
                  <strong>OVS / VPC Virtual Networking:</strong> Open vSwitch (OVS) and Virtual Private Cloud (VPC)
                  overlay encapsulation (VXLAN/Geneve), firewall ACLs, and NAT burn millions of cycles per second and
                  thrash the host L3 cache with packet descriptors.
                </li>
                <li>
                  <strong>Inline Line-Rate Crypto:</strong> Encrypting every east-west packet with TLS/IPsec at
                  400–800 Gbps saturates general-purpose host cores even with AES-NI.
                </li>
                <li>
                  <strong>NVMe-oF (NVMe over Fabrics):</strong> Presenting remote network-attached block storage
                  (e.g., AWS EBS) to guest OSes as standard local PCIe NVMe SSDs.
                </li>
              </ul>
              <Callout kind="production" title="Why AWS Nitro & NVIDIA BlueField Redefined Cloud Security">
                A <strong>DPU (Data Processing Unit)</strong> — pioneered by <strong>AWS Nitro</strong> (2013–2017)
                and commercialized in <strong>NVIDIA BlueField</strong> / Intel IPU — places an independent SoC
                (embedded ARM control-plane cores + dedicated packet/crypto/NVMe ASICs) on a PCIe card. The cloud
                provider’s control plane never even runs on the host x86 CPU, enabling <strong>bare-metal cloud
                instances</strong> where tenants get 100% of host cores and RAM with zero hypervisor jitter and a
                physical PCIe security boundary!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A New Golden Age for Computer Architecture',
              authors: 'John L. Hennessy, David A. Patterson',
              venue: 'Communications of the ACM (Turing Lecture)',
              year: 2019,
            },
          ],
        },
        {
          id: 'riscv-modular-isa-accelerators',
          title: 'RISC-V Modular ISA & The Accelerator Coupling Spectrum',
          subtitle: 'Why an open, royalty-free modular ISA unlocks tight hardware/software co-design — from custom ALU instructions to RoCC coprocessors and AI ASICs.',
          tag: 'Open ISA & DSAs',
          fragments: 1,
          takeaway: 'RISC-V’s tiny frozen base (RV64I) and reserved custom-0..3 opcodes let silicon teams pick the exact accelerator coupling tier (pipeline ALU vs. RoCC vs. PCIe/CXL) without ISA royalties.',
          visual: <RiscvIsaAndCouplingSvg />,
          terms: ['RISC-V', 'RV64GC', 'RoCC', 'custom opcodes', 'NVIDIA Falcon', 'Meta MTIA', 'domain-specific accelerator'],
          notes: (
            <>
              <p>
                When Dennard scaling ended (~2006), power density capped clock speeds near 3–5 GHz. Today, architects
                extract the next 10–100× in operations/watt via <strong>Domain-Specific Accelerators (DSAs)</strong>
                — replacing giant OOO speculation logic (ROB, TAGE, register renamers) with specialized dataflow
                pipelines.
              </p>
              <p>
                <strong>Why RISC-V (Asanović &amp; Patterson, 2014) became the substrate of choice for custom silicon:</strong>
              </p>
              <ol>
                <li>
                  <strong>Clean, modular ISA (<code>RV64GC</code>):</strong> Instead of x86’s 40+ years of
                  variable-length legacy decode overhead, RISC-V starts from a frozen ~47-instruction base
                  (<code>RV64I</code>) and layers composable extensions: <code>M</code> (multiply/divide),{' '}
                  <code>A</code> (atomics), <code>F/D</code> (single/double FP), and <code>C</code> (16-bit
                  compressed instructions for dense code) — bundled as <code>RV64GC</code> — plus vector-length
                  agnostic <code>V</code> (SIMD).
                </li>
                <li>
                  <strong>First-class Custom Opcodes &amp; RoCC:</strong> RISC-V permanently reserves four major
                  opcode spaces (<code>custom-0..3</code>) so silicon teams can attach bespoke instructions directly
                  to the pipeline (~1–5 cyc) or dispatch vector/matrix tiles to an on-core{' '}
                  <strong>RoCC (Rocket Custom Coprocessor)</strong> sharing the CPU’s L1d cache and TLB (~5–20 cyc),
                  avoiding the ~200–2,000 ns PCIe driver/DMA tax of discrete accelerators!
                </li>
              </ol>
              <Callout kind="invariant" title="Capstone Synthesis Across Chapters 1–10 of Computer Architecture">
                Everything you mastered in Chapters 1–9 converges right here: pipelines &amp; OOO speculation create
                side channels (10.1) and slot stalls measured by TMA (10.2); PCIe/CXL/IOMMU I/O fabrics (Ch. 8) plus
                cache/DRAM/coherence limits motivate chiplets, HBM, and CXL.mem pooling (10.3.1–10.3.2); and SIMD/GPU
                data-parallel principles (Ch. 9) power post-Moore DPUs and custom RISC-V accelerators!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Instruction Sets Should Be Free: The Case For RISC-V',
              authors: 'Krste Asanović, David A. Patterson',
              venue: 'UC Berkeley Technical Report UCB/EECS-2014-146',
              year: 2014,
            },
            {
              label: 'A New Golden Age for Computer Architecture',
              authors: 'John L. Hennessy, David A. Patterson',
              venue: 'Communications of the ACM (Turing Lecture)',
              year: 2019,
            },
          ],
        },
        {
          id: 'dpu-riscv-cxl-check',
          title: 'Retrieval Check: Choosing Between DPU, RISC-V RoCC & CXL.mem',
          subtitle: 'Match three real hyperscale hardware bottlenecks to the right post-Moore architectural building block.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A cloud infrastructure team faces three bottlenecks across its fleet: (1) 28% of bare-metal host CPUs are consumed by VPC overlay routing, IPsec encryption, and remote NVMe-oF storage; (2) an embedded custom post-quantum crypto kernel needs 10-cycle access to host L1d/TLB virtual memory for small 64 B messages; (3) memory-bound analytics nodes OOM while neighboring CPU-bound nodes leave 40% of DRAM idle."
              prompt="Which architectural pairing solves (1), (2), and (3) cleanly?"
              options={[
                {
                  id: 'a',
                  label: '(1) CXL Type-3 pool · (2) Discrete PCIe GPU · (3) SmartNIC/DPU',
                  detail: 'Mismatches all three: PCIe launch latency (~1 µs) dominates 64 B messages, and CXL does not offload VPC/IPsec',
                },
                {
                  id: 'b',
                  label: '(1) SmartNIC / DPU offload · (2) RISC-V RoCC / custom pipeline instruction · (3) CXL 2.0/3.0 Type-3 memory pool',
                  detail: 'Matches wire-rate infra offload, ultra-low-latency tightly-coupled compute, and rack-scale DRAM disaggregation',
                },
                {
                  id: 'c',
                  label: '(1) 3D Hybrid Bonding · (2) CXL.mem Type-3 · (3) Disable hyperthreading',
                  detail: '3D bonding increases die bandwidth but does not isolate the cloud hypervisor control plane or pool cross-host DRAM',
                },
                {
                  id: 'd',
                  label: '(1) RISC-V custom-0 opcode on host CPU · (2) NVMe-oF · (3) Larger L1i cache',
                  detail: 'Host-CPU execution still cannot sustain 400 GbE 1.68 ns wire budgets or provide hardware tenant control-plane isolation',
                },
              ]}
              correctId="b"
              explanation="(1) Offloading OVS/VPC routing, inline IPsec, and NVMe-oF to a PCIe SmartNIC/DPU (like AWS Nitro or BlueField) reclaims the 28% datacenter tax and isolates the cloud control plane. (2) For tiny 64 B crypto messages needing ~10-cycle latency and shared L1d/TLB virtual memory, a tightly coupled RISC-V custom pipeline instruction or RoCC coprocessor avoids the 200–2,000 ns PCIe/DMA launch tax. (3) CXL Type-3 memory pooling reclaims stranded DRAM across CPU-bound and memory-bound hosts at ~180–250 ns cache-line granularity."
            />
          ),
          terms: ['DPU', 'RoCC', 'CXL Type-3', 'datacenter tax', 'coupling spectrum'],
          notes: (
            <p>
              Principal systems architects match each bottleneck to the right coupling distance and hardware domain:
              off-host wire-rate I/O → <strong>DPU</strong>; fine-grained low-latency ops → <strong>on-core custom
              ISA / RoCC</strong>; rack-scale cold capacity → <strong>CXL.mem pool</strong>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'silicon-reliability-and-simulation',
      number: '10.3.3',
      title: 'Microarchitectural Reliability (AVF, Chipkill, SDC) & Simulation Methodology',
      depth: 'sota',
      summary:
        'Quantifying soft-error vulnerability with Architectural Vulnerability Factor (AVF), comparing SECDED Hamming vs. Chipkill SDDC ECC, hyperscale Silent Data Corruption ("mercurial cores"), and fast representative simulation via SimPoint and gem5.',
      prerequisites: [
        'Arch Ch. 6 (DRAM Refresh, Rowhammer & ECC)',
        'Arch Ch. 5 & 10.2 (ROB/IQ Queues & Top-Down IPC Measurement)',
      ],
      terms: [
        'AVF',
        'ACE bits',
        'SECDED Hamming',
        'Chipkill (SDDC)',
        'Silent Data Corruption (SDC)',
        'Mercurial Cores',
        'SimPoint',
        'Basic Block Vector (BBV)',
        'gem5',
      ],
      slides: [
        {
          id: 'avf-secded-chipkill-sdc',
          title: 'Microarchitectural Reliability: AVF, SECDED vs. Chipkill & Silent Data Corruption',
          subtitle:
            'Most raw cosmic-ray bit flips are masked before harming program output — yet fleet-scale compute defects bypass ECC entirely as "mercurial cores".',
          tag: 'Reliability & ECC',
          fragments: 1,
          takeaway:
            'Effective Soft-Error Rate = Raw FIT × AVF; DRAM protects bytes via (72,64) SECDED or multi-chip Chipkill SDDC, while hyperscale fleets continuously scrub "mercurial cores" to catch ECC-silent compute corruption (SDC).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="AVF Soft-Error Filtering (Mukherjee et al., MICRO 2003) & (72,64) SECDED Code"
                  steps={[
                    {
                      label: '1. Architecturally Correct Execution (ACE) Bits & AVF',
                      tex: '\\text{AVF}_S = \\frac{\\sum \\text{ACE-bit cycles}}{\\text{Total bits}_S \\times \\text{Cycles}}, \\qquad \\text{SER}_{\\text{arch}} = \\text{FIT}_{\\text{raw}} \\times \\text{AVF}_S',
                      note: 'Bit flips in wrong-path speculative state, dynamically dead registers, or idle ROB entries (un-ACE bits) vanish without corrupting architectural output; typical ROB AVF is ~15–30%.',
                    },
                    {
                      label: '2. (72,64) SECDED Hamming Parity-Check Matrix (d_min = 4)',
                      tex: 'H \\cdot c^\\top = 0 \\pmod 2, \\quad 64\\text{ data} + 7\\text{ Hamming} + 1\\text{ overall parity} = 72\\text{ bits}',
                      note: 'Odd non-zero syndrome pinpoints any single-bit flip for correction (SEC); even non-zero overall parity flags uncorrectable 2-bit flips (DED) as a Machine Check Exception!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      SECDED vs. Chipkill (SDDC)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      SECDED fails if an entire <code>x4</code> DRAM die dies (4 concurrent bit errors in a burst).{' '}
                      <strong>Chipkill / SDDC</strong> (Single Device Data Correction) interleaves{' '}
                      <strong>Reed–Solomon symbols</strong> over <MathFormula tex="\text{GF}(2^4)/\text{GF}(2^8)" />{' '}
                      across DIMM chips so losing a whole DRAM package is transparently corrected!
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.55rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                      Hyperscale SDC: “Mercurial Cores” (HotOS 2021)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Hochschild et al. (Google, HotOS 2021) showed fleet CPUs develop rare silicon aging /{' '}
                      <em>Vmin</em> faults inside execution units (e.g., wrong AES/vector bit under a specific temperature/sequence)
                      that raise <strong>zero ECC/MCE errors</strong> — silently corrupting databases until caught by fleet canary fuzzing.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['AVF', 'ACE bits', 'SER', 'SECDED Hamming', 'Chipkill', 'SDDC', 'Silent Data Corruption (SDC)', 'mercurial cores'],
          notes: (
            <>
              <p>
                <strong>Mukherjee et al. (MICRO 2003)</strong> proved that hardware designers do not need expensive
                triple-modular redundancy across every flip-flop: only <strong>ACE (Architecturally Correct Execution)</strong>{' '}
                bits — state that actually propagates into committed memory or architectural registers — contribute to
                user-visible errors. High-AVF arrays (caches, PRF, ROB tags) use parity/ECC, whereas low-AVF branch
                predictors need zero ECC because mispredictions merely flush and recover cleanly.
              </p>
              <Callout kind="production" title="Fleet Telemetry: From EDAC SECDED Counters to Mercurial-Core Scrubbing">
                On Linux servers, monitor memory ECC health via <code>edac-util -v</code> and{' '}
                <code>/sys/devices/system/edac/mc/mc*/{'{'}ce_count,ue_count{'}'}</code> (a spiking corrected-error{' '}
                <code>ce_count</code> predicts imminent DIMM failure before <code>ue_count</code> crashes the host!).
                Remember Hochschild et al. (HotOS 2021): SRAM/DRAM ECC cannot detect logic-unit{' '}
                <strong>Silent Data Corruption (SDC)</strong> in a damaged ALU/vector lane, so Google/Meta schedule
                periodic user-space micro-architectural integrity tests (e.g., OpenCompute DC-SCM / SiliFuzz checks) to
                quarantine faulty cores.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Systematic Methodology to Compute the Architectural Vulnerability Factors for a High-Performance Microprocessor',
              authors: 'Shubhendu S. Mukherjee, Christopher Weaver, Joel Emer, Steven K. Reinhardt, Todd Austin',
              venue: 'MICRO',
              year: 2003,
            },
            {
              label: 'Cores That Don’t Count',
              authors: 'Peter H. Hochschild, Paul Turner, Jeffrey C. Mogul, Rama Govindaraju, Parthasarathy Ranganathan, David E. Culler, Amin Vahdat',
              venue: 'HotOS',
              year: 2021,
            },
          ],
        },
        {
          id: 'simpoint-and-gem5-methodology',
          title: 'Evaluation Methodology: SimPoint Phase Clustering & gem5 Trade-Offs',
          subtitle:
            'Cycle-accurate simulation runs 10,000×–100,000× slower than silicon — running 1 trillion SPEC instructions end-to-end would take months.',
          tag: 'Simulation Methods',
          fragments: 1,
          takeaway:
            'Sherwood et al. (ASPLOS 2002) SimPoint profiles architecture-independent Basic Block Vectors (BBVs) and picks 5–20 k-means cluster weights in gem5 to predict full-program IPC within ~3%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      1. BBV Profiling (Functional)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Fast binary instrumentation (Pin / QEMU) counts execution frequency of basic blocks across fixed{' '}
                      <strong>10M–100M-instruction intervals</strong> into an ISA-level{' '}
                      <strong>Basic Block Vector (BBV)</strong> — completely independent of cache/pipeline geometry.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      2. k-Means Phase Clustering
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Random projection shrinks high-dimensional BBVs into <MathFormula tex="\approx 15" /> dimensions;{' '}
                      <em>k</em>-means groups recurring execution phases and selects one representative{' '}
                      <strong>SimPoint</strong> + cluster weight <MathFormula tex="w_i" /> per phase.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.55rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      3. Warmup + gem5 O3CPU Run
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Fast-forward to checkpoint, run ~1M–5M instructions to warm up caches/TAGE before detailed cycle timing,
                      then aggregate <MathFormula tex="\text{CPI}_{\text{total}} = \sum w_i \cdot \text{CPI}_i" />.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderLeft: '3px solid var(--warn)' }}>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong style={{ color: 'var(--warn)' }}><code>gem5</code> Simulation Modes &amp; Methodological Traps:</strong>{' '}
                    <strong>SE (Syscall Emulation)</strong> intercepts Linux syscalls cleanly (fast, deterministic, zero OS page-fault
                    or scheduler noise), whereas <strong>FS (Full System)</strong> boots a real Linux kernel + page-table walker +
                    NVMe/NIC drivers — mandatory for studying TLB shootdowns, CXL tiering, or speculative OS side channels!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['SimPoint', 'Basic Block Vector (BBV)', 'k-means phase clustering', 'gem5', 'Syscall Emulation (SE)', 'Full System (FS)', 'cache warmup'],
          notes: (
            <>
              <p>
                A detailed cycle-accurate <code>gem5</code> <code>O3CPU</code> model executes roughly{' '}
                <strong>50–200 KIPS</strong> (kilo-instructions per second) — over 10,000× slower than a real 4 GHz
                core. Simulating just one 1-trillion-instruction SPEC benchmark would take ~100 days sequentially! Naively
                simulating only the <em>first</em> 100M instructions captures program startup/initialization rather than
                steady-state behavior.
              </p>
              <Callout kind="pitfall" title="Three Classic Architecture Simulation Pitfalls">
                <ul>
                  <li>
                    <strong>Cold-Cache Trap:</strong> Jumping straight into cycle-accurate timing at a SimPoint
                    checkpoint without running functional cache/predictor warmup causes 90%+ artificial cold misses!
                  </li>
                  <li>
                    <strong>Comparing Fixed Instruction Counts vs. Fixed Work:</strong> For multithreaded workloads,{' '}
                    measuring IPC over a fixed instruction count skews results when one design spins longer inside locks
                    (executing useless spin-wait instructions!). Always measure wall-clock runtime / work-units completed.
                  </li>
                  <li>
                    <strong>SE Mode Blind Spots:</strong> Running TLB, Meltdown, or CXL page-migration research in{' '}
                    <code>gem5</code> SE mode hides kernel trap latency, ASID switches, and <code>vm.zone_reclaim</code>;
                    always validate OS/memory studies in FS mode or RTL/FPGA emulation.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Automatically Characterizing Large Scale Program Behavior',
              authors: 'Timothy Sherwood, Erez Perelman, Greg Hamerly, Brad Calder',
              venue: 'ASPLOS',
              year: 2002,
            },
            {
              label: 'The gem5 Simulator: Version 20.0+',
              authors: 'Jason Lowe-Power et al.',
              venue: 'arXiv:2007.03152',
              year: 2020,
            },
          ],
        },
        {
          id: 'reliability-simpoint-check',
          title: 'Retrieval Check: Reliability (AVF/Chipkill/SDC) & SimPoint Evaluation',
          subtitle: 'Diagnose hardware ECC limits and avoid classic microarchitecture benchmarking traps.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A hardware verification team observes two events: (1) On a server DIMM using 8-bit (72,64) SECDED ECC across x4 DRAM chips, an entire DRAM chip fails on pins DQ0..DQ3 simultaneously; (2) A graduate researcher evaluates a new L3 prefetcher in gem5 by simulating only the first 50M instructions of a benchmark in SE mode without warmup."
              prompt="Which diagnosis accurately captures BOTH hardware failure and methodology flaw?"
              options={[
                {
                  id: 'a',
                  label: '(1) SECDED silently corrupts or halts (needs Chipkill SDDC); (2) Simulates init phase with cold L3 — must use SimPoint BBV + warmup',
                  detail: '4 correlated bit errors exceed d_min=4 SECDED correction/detection, while first 50M misses steady-state phases and pre-warms cold lines',
                },
                {
                  id: 'b',
                  label: '(1) SECDED repairs all 4 bits automatically; (2) First 50M instructions accurately reflect whole-benchmark steady-state',
                  detail: 'SECDED only corrects 1 bit and detects 2; 3–4 simultaneous bit errors can even alias to valid syndromes and escape detection!',
                },
                {
                  id: 'c',
                  label: '(1) AVF is 100% for every bit in memory; (2) gem5 SE mode includes Linux kernel context switches and TLB shootdowns',
                  detail: 'AVF measures fraction of ACE-bit cycles (often <30% in OOO queues), and SE mode emulates syscalls without booting an OS kernel',
                },
                {
                  id: 'd',
                  label: '(1) Chipkill prevents ALU mercurial-core SDC bugs; (2) Running longer in SE mode eliminates cold misses permanently',
                  detail: 'Chipkill protects DRAM dies, not non-ECC execution units (SDC); startup phase code still differs completely from steady-state program phases',
                },
              ]}
              correctId="a"
              explanation="(72,64) SECDED Hamming has distance d_min = 4: it corrects 1 bit and detects 2 bits, so a 4-bit failure across a dying x4 DRAM chip can miscorrect or silently corrupt memory unless multi-symbol Reed–Solomon Chipkill (SDDC) is used. In simulation, Sherwood et al. (ASPLOS 2002) SimPoint uses architecture-independent Basic Block Vectors (BBVs) to select weighted representative phases, preceded by functional cache/BTB warmup."
            />
          ),
          terms: ['SECDED', 'Chipkill SDDC', 'AVF', 'Silent Data Corruption', 'SimPoint', 'gem5 SE vs FS'],
          notes: (
            <p>
              Combining <strong>reliability engineering</strong> (AVF filtering, Chipkill SDDC, hyperscale SDC detection)
              with <strong>rigorous simulation methodology</strong> (SimPoint BBVs + warmup + FS validation) separates
              reproducible computer architecture science from misleading lab benchmarks!
            </p>
          ),
        },
      ],
    },
  ],
};
