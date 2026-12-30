import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { PciDmaIommuLab } from './labs/PciDmaIommuLab';

function PcieGen6Pam4FlitSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of PCIe 5.0 NRZ 1-bit-per-symbol signaling against PCIe 6.0 PAM4 4-level 2-bits-per-symbol signaling with fixed 256-byte Flit mode and lightweight FEC"
    >
      {/* Left: NRZ vs PAM4 */}
      <rect x="14" y="10" width="386" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="207" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--text)">
        Signal Physics: NRZ (Gen1–5) vs. PAM4 (Gen6 · 64 GT/s)
      </text>

      {/* NRZ Box */}
      <rect x="28" y="44" width="170" height="102" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="113" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        NRZ (2 Levels = 1 bit/UI)
      </text>
      <polyline
        points="42,118 68,118 76,78 106,78 114,118 144,118 152,78 182,78"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
      />
      <text x="113" y="137" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Gen5: 32 GHz Nyquist wall!
      </text>

      {/* PAM4 Box */}
      <rect x="212" y="44" width="174" height="102" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="299" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        PAM4 (4 Levels = 2 bits/UI)
      </text>
      <line x1="226" y1="74" x2="372" y2="74" stroke="var(--border)" strokeDasharray="2 2" />
      <line x1="226" y1="90" x2="372" y2="90" stroke="var(--border)" strokeDasharray="2 2" />
      <line x1="226" y1="106" x2="372" y2="106" stroke="var(--border)" strokeDasharray="2 2" />
      <line x1="226" y1="122" x2="372" y2="122" stroke="var(--border)" strokeDasharray="2 2" />
      <polyline
        points="232,122 256,122 262,90 290,90 296,74 326,74 332,106 364,106"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.2"
      />
      <text x="299" y="137" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        3× smaller eye (-9.5 dB SNR!)
      </text>

      <rect x="28" y="156" width="358" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="207" y="174" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Why PAM4 Forces FEC: Raw BER ~10⁻⁶ (vs 10⁻¹² NRZ)
      </text>
      <text x="207" y="190" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        1-symbol noise flips bits! Fixed Flit + 3-way interleaved FEC cuts residual BER &lt; 10⁻¹⁵.
      </text>

      {/* Right: 256-Byte Flit Mode */}
      <rect x="414" y="10" width="392" height="200" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="610" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        PCIe 6.0 Fixed 256-Byte Flit (Zero 128b/130b Overhead!)
      </text>

      <rect x="428" y="46" width="364" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="434" y="54" width="240" height="42" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="554" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        236 B TLP Payload (Packed TLPs!)
      </text>
      <text x="554" y="87" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        No framing tokens · multiple small TLPs
      </text>

      <rect x="678" y="54" width="48" height="42" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="702" y="72" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">6 B</text>
      <text x="702" y="86" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">DLP</text>

      <rect x="730" y="54" width="56" height="42" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="758" y="72" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">14 B</text>
      <text x="758" y="86" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">CRC+FEC</text>

      <rect x="428" y="116" width="364" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="440" y="135" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Flit Engineering Trade-Offs (PCI-SIG 6.0 / 7.0):
      </text>
      <text x="440" y="153" fontSize="8.1" fill="var(--text-secondary)">
        • Lightweight FEC adds &lt;10 ns deterministic latency (vs heavy Ethernet RS-FEC).
      </text>
      <text x="440" y="170" fontSize="8.1" fill="var(--text-secondary)">
        • 8 B CRC + Link-Level Flit Retry catches rare bursts beyond FEC correction.
      </text>
      <text x="440" y="187" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Gen6 x16 ≈ 242–256 GB/s bidir · Gen7 (128 GT/s PAM4) doubles to ~512 GB/s!
      </text>
    </svg>
  );
}

function Cxl3CoherencyFabricSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="CXL 3.x fabric over PCIe 6.0 Flits showing Type 1, Type 2, and Type 3 devices, multi-host memory pooling, and hardware Back-Invalidation for coherent shared memory"
    >
      <defs>
        <marker id="cxlArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Top: Hosts */}
      <rect x="44" y="12" width="210" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="149" y="33" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--accent)">Host CPU A (Home Agent)</text>
      <text x="149" y="51" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        CXL.io + .cache + .mem
      </text>

      <rect x="305" y="12" width="210" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="410" y="33" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--accent)">Host CPU B (Home Agent)</text>
      <text x="410" y="51" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        CXL.io + .cache + .mem
      </text>

      <rect x="566" y="12" width="210" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="671" y="33" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--purple)">Type 1 / Type 2 Accelerator</text>
      <text x="671" y="51" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Coherent device cache (.cache)
      </text>

      {/* Middle: CXL 3.x Fabric Switch */}
      <rect x="44" y="92" width="732" height="46" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="410" y="112" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--warn)">
        CXL 3.0 / 3.1 / 3.2 Multi-Tier Switch Fabric (64 GT/s PCIe 6.0 Flit + CXL IDE Link Encryption)
      </text>
      <text x="410" y="128" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Port-Based Routing (PBR) · Peer-to-Peer Coherent Direct Access · Back-Invalidation (BI) Snoop Channel
      </text>

      {/* Bottom: Memory Pool */}
      <rect x="44" y="158" width="732" height="50" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="178" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--ok)">
        CXL Type-3 Memory Expander / Shared Pool (GFD: Global Fabric-Attached Memory)
      </text>
      <text x="410" y="195" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        CXL 2.0 = Exclusive host slice ownership | CXL 3.x = Hardware-Coherent SHARED 64B lines via BI-Snoops!
      </text>

      <line x1="149" y1="70" x2="149" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cxlArrow)" />
      <line x1="410" y1="70" x2="410" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cxlArrow)" />
      <line x1="671" y1="70" x2="671" y2="92" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#cxlArrow)" />
      <line x1="410" y1="138" x2="410" y2="158" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cxlArrow)" />
    </svg>
  );
}

function UalinkNvlinkSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Scale-up coherent accelerator fabrics NVLink-C2C, NVLink 5, and UALink 1.0 contrasted against PCIe Root Complex and scale-out Ethernet"
    >
      {/* Left: PCIe Host-Centric Wall */}
      <rect x="14" y="10" width="244" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="136" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--warn)">
        PCIe Bottleneck for AI Clusters
      </text>
      <text x="136" y="52" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        1. Host-centric tree (Root Complex hops)
      </text>
      <text x="136" y="72" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        2. 128 GB/s Gen5 vs 8,000 GB/s HBM3e
      </text>
      <text x="136" y="92" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        3. DMA copy semantics (~µs driver/kernel)
      </text>
      <rect x="28" y="110" width="216" height="68" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="136" y="132" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Tensor Parallelism Chokes!
      </text>
      <text x="136" y="150" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Every transformer layer needs sub-µs
      </text>
      <text x="136" y="164" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        AllReduce across 8–256 GPUs.
      </text>

      {/* Center: NVLink-C2C & NVLink 5 */}
      <rect x="274" y="10" width="266" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="407" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        NVIDIA NVLink-C2C &amp; NVLink 5
      </text>
      <rect x="288" y="44" width="238" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="407" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        NVLink-C2C (Grace–Hopper / Blackwell)
      </text>
      <text x="407" y="78" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        900 GB/s Coherent CPU ↔ GPU Chip-to-Chip
      </text>
      <text x="407" y="92" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Unified page table + direct HBM/LPDDR5X cache coherence
      </text>

      <rect x="288" y="112" width="238" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="407" y="130" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        NVLink 5 + NVSwitch (Blackwell)
      </text>
      <text x="407" y="146" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        1.8 TB/s bidir per GPU · 576-GPU NVL72 domains
      </text>
      <text x="407" y="162" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        In-network SHARP AllReduce inside NVSwitch ASICs
      </text>

      {/* Right: UALink 1.0 Open Standard */}
      <rect x="556" y="10" width="250" height="182" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="681" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--purple)">
        UALink 1.0 (Open AI Scale-Up Fabric)
      </text>
      <rect x="570" y="44" width="222" height="72" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="681" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Ultra Accelerator Link (2024–2025)
      </text>
      <text x="681" y="79" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        200 Gbps/lane (up to ×4 = 100 GB/s/port)
      </text>
      <text x="681" y="95" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Direct Load / Store / Atomic (≤1,024 XPUs)
      </text>
      <text x="681" y="108" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        AMD, Intel, Broadcom, Google, Meta, Microsoft
      </text>

      <rect x="570" y="126" width="222" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="681" y="144" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Scale-Up vs. Scale-Out Split
      </text>
      <text x="681" y="160" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Scale-Up: UALink/NVLink (&lt;1 µs mem semantics)
      </text>
      <text x="681" y="172" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Scale-Out: Ethernet / RoCEv2 / UEC (NIC RDMA)
      </text>
    </svg>
  );
}

export const sotaFabricsAndProductionIoTopic: Topic = {
  id: 'sota-fabrics-and-production-io',
  number: '8.3',
  title: '2024–2026 Fabrics (PCIe 6.0 / CXL 3.x / UALink) & Production I/O Forensics',
  summary:
    'PCIe Gen6 PAM4 Flit mode + FEC, CXL 3.x Back-Invalidation memory coherency, UALink and NVLink-C2C scale-up fabrics, plus Staff production diagnostics (lspci -vvv, iommu_groups, ethtool -C, VFIO/DPDK) and the interactive PCIe/DMA/IOMMU Lab.',
  status: 'ready',
  sections: [
    {
      id: 'pcie6-cxl3-ualink-sota',
      number: '8.3.1',
      title: '2024–2026 SOTA Fabrics: PCIe Gen6 PAM4 Flits, CXL 3.x & UALink / NVLink-C2C',
      depth: 'sota',
      summary:
        'Why 64 GT/s forced PAM4 + fixed 256-byte Flits + FEC in PCIe 6.0, how CXL 3.x adds coherent shared memory via Back-Invalidation, and why AI clusters adopt UALink and NVLink-C2C.',
      prerequisites: [
        'Section 8.1.2 (PCIe TLP/DLLP Credits & Lanes)',
        'Section 8.2.2 (Coherent DMA & IOMMU)',
      ],
      terms: [
        'PCIe 6.0 (Gen6)',
        'PAM4',
        '256-byte Flit Mode',
        'Lightweight FEC',
        'CXL 3.x (.io / .cache / .mem)',
        'Back-Invalidation (BI)',
        'NVLink-C2C',
        'UALink 1.0',
      ],
      slides: [
        {
          id: 'pcie-gen6-pam4-flit-fec',
          title: 'PCIe 6.0 (64 GT/s): PAM4 Signaling, 256-Byte Flit Mode & FEC',
          subtitle: 'How PCI-SIG doubled link rate without doubling symbol frequency — by moving to 4 voltage levels and fixed flits.',
          tag: '2024–2026 SOTA · PCIe 6.0',
          fragments: 1,
          takeaway: 'Because NRZ hit an electrical insertion-loss wall above 32 GT/s, PCIe 6.0 uses PAM4 (2 bits/symbol) + fixed 256 B Flits with lightweight <10 ns FEC and CRC link retry to reach ~256 GB/s bidirectional on x16.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <PcieGen6Pam4FlitSvg />
              <Fragment index={1}>
                <BitField
                  title="PCIe 6.0 Fixed 256-Byte Flit Breakdown (1 Flit = 32 UIs on x8 or 16 UIs on x16)"
                  wordWidthLabel="256-Byte Fixed Flit"
                  defaultSelectedId="fec"
                  segments={[
                    {
                      id: 'tlp-slots',
                      bits: 'Bytes 0..235',
                      name: 'TLP Payload Area (236 B)',
                      value: 'Packed TLPs',
                      widthWeight: 2.3,
                      tone: 'accent',
                      description: 'Carries one or more tightly packed TLPs with zero 128b/130b sync headers or Start/End framing tokens.',
                      hardwareEffect: 'Higher protocol efficiency (~92% payload vs ~98% Gen5 raw, offset by 2× PAM4 bit rate).',
                    },
                    {
                      id: 'dlp',
                      bits: 'Bytes 236..241',
                      name: 'DLP (6 B)',
                      value: 'Seq + Ack/FC',
                      widthWeight: 0.7,
                      tone: 'purple',
                      description: 'Data Link Payload carries Ack/Nak sequence numbers and flow-control credits inline inside every Flit.',
                      hardwareEffect: 'Eliminates separate DLLP packets on the wire!',
                    },
                    {
                      id: 'crc',
                      bits: 'Bytes 242..249',
                      name: '8 B CRC',
                      value: '64-bit Check',
                      widthWeight: 0.7,
                      tone: 'warn',
                      description: 'Verifies integrity after FEC decoding to catch uncorrectable multi-symbol burst errors.',
                      hardwareEffect: 'Triggers hardware Flit-level replay (<1% overhead) if FEC misses a burst error.',
                    },
                    {
                      id: 'fec',
                      bits: 'Bytes 250..255',
                      name: '6 B FEC (3-way)',
                      value: '<10 ns Latency',
                      widthWeight: 0.8,
                      tone: 'ok',
                      description: 'Three interleaved single-symbol error-correcting ECC groups protecting the 256 B Flit against PAM4 noise.',
                      hardwareEffect: 'Fixes ~10⁻⁶ PAM4 raw bit errors inline in <10 ns without Ethernet-style 100 ns RS-FEC!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          terms: ['PAM4', 'NRZ', '256-Byte Flit', 'FEC', 'PCIe 6.0', 'PCIe 7.0'],
          notes: (
            <p>
              <strong>Why Fixed Flits Matter Architecturally:</strong> Variable-length TLP framing made hardware error
              correction impossible without variable buffering delays. By locking PCIe 6.0 (and upcoming{' '}
              <strong>PCIe 7.0 at 128 GT/s</strong>) into a fixed <strong>256-byte Flit</strong>, the SerDes receiver
              always aligns 3 interleaved FEC blocks at deterministic byte offsets — enabling sub-10 ns error correction
              even on high-loss server PCB traces and riser cards.
            </p>
          ),
          references: [
            {
              label: 'PCI Express Base Specification Revision 6.0 / 6.2 (Flit Mode & PAM4)',
              authors: 'PCI-SIG',
              venue: 'PCI-SIG Standards Specification',
              year: 2024,
            },
          ],
        },
        {
          id: 'cxl-3x-coherency-and-back-invalidation',
          title: 'CXL 3.0 / 3.1 / 3.2: Hardware-Coherent Memory Fabrics & Pooling',
          subtitle: 'How CXL multiplexes .io, .cache, and .mem over PCIe Flits — and adds Back-Invalidation for true multi-host shared memory.',
          tag: '2024–2026 SOTA · CXL 3.x',
          fragments: 1,
          takeaway: 'CXL 3.x runs over PCIe 6.0 256 B Flits and introduces Back-Invalidation (BI) snoops so multiple hosts and accelerators can coherently share Type-3 memory pools instead of strict exclusive slicing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Cxl3CoherencyFabricSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.45rem 0.6rem', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      CXL.io + CXL.cache + CXL.mem
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <code>.io</code> handles PCIe enumeration/BARs/DMA; <code>.cache</code> lets SmartNICs/accelerators
                      cache host RAM coherently; <code>.mem</code> lets CPUs execute normal <code>MOV</code> loads/stores
                      to device/pooled DRAM!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.6rem', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      Type 1 / Type 2 / Type 3 Devices
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <strong>Type 1:</strong> SmartNIC/Atomics (<code>.io+.cache</code>).{' '}
                      <strong>Type 2:</strong> GPU/Accelerator with local HBM (<code>.io+.cache+.mem</code>).{' '}
                      <strong>Type 3:</strong> Memory Expander / Pool (<code>.io+.mem</code>).
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.6rem', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      CXL 3.x Back-Invalidation &amp; IDE
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <strong>Back-Invalidation (BI):</strong> Type-3 device directory sends snoop invalidations back to
                      sharing CPUs! <strong>CXL IDE</strong> encrypts/authenticates link flits against physical bus
                      probing. (Datacenter DRAM pooling economics &amp; Linux tiering: Ch. 10.3.2!)
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['CXL 3.x', 'CXL.io', 'CXL.cache', 'CXL.mem', 'Type 1/2/3', 'Back-Invalidation', 'CXL IDE'],
          notes: (
            <p>
              Compare <strong>CXL 2.0</strong> vs. <strong>CXL 3.0/3.1/3.2</strong>: CXL 2.0 supported single-level
              switches for <em>Memory Pooling</em> (Host A owns GB 0..63, Host B owns GB 64..127 exclusively, so if Host
              A crashed, Host B never touched its dirty lines). <strong>CXL 3.x</strong> doubles speed via PCIe 6.0
              Flits and adds <strong>Back-Invalidation (<code>BI</code>)</strong> + Port-Based Routing, allowing Host A,
              Host B, and Type-2 accelerators to read/write the <em>same</em> 64-byte cache lines coherently across
              multi-tier fabric switches! (In Chapter 10.3.2, we examine how hyperscalers like Microsoft Pond and Meta
              TPP deploy CXL.mem to eliminate stranded datacenter DRAM.)
            </p>
          ),
          references: [
            {
              label: 'Compute Express Link (CXL) Specification 3.0 / 3.1',
              authors: 'CXL Consortium',
              venue: 'CXL Consortium Specification',
              year: 2024,
            },
          ],
        },
        {
          id: 'ualink-and-nvlink-c2c',
          title: 'AI Scale-Up Interconnects: NVLink-C2C, NVLink 5 & UALink 1.0',
          subtitle: 'Why multi-GPU and CPU–GPU AI workloads outgrew host-centric PCIe trees.',
          tag: '2024–2026 SOTA · AI Fabrics',
          fragments: 1,
          takeaway: 'Scale-up AI fabrics (NVLink-C2C, NVLink 5, UALink 1.0) replace OS/DMA-heavy PCIe Root Complex hops with sub-microsecond load/store/atomic fabric switches delivering 900 GB/s–1.8 TB/s per chip.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <UalinkNvlinkSvg />
              <Fragment index={1}>
                <MetricChart
                  title="Bidirectional Interconnect Bandwidth per Processor / Accelerator (2024–2026)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'PCIe Gen5 x16 (Standard Host Bus)',
                      sublabel: 'DMA + Root Complex hops',
                      value: 126,
                      displayValue: '126 GB/s bidir',
                      tone: 'warn',
                    },
                    {
                      label: 'PCIe Gen6 x16 / CXL 3.1 (PAM4 Flit)',
                      sublabel: 'Standard server I/O & coherent memory pool',
                      value: 256,
                      displayValue: '~256 GB/s bidir',
                      tone: 'accent',
                    },
                    {
                      label: 'NVLink-C2C (Grace–Hopper / Grace–Blackwell)',
                      sublabel: 'Coherent ARM Neoverse CPU ↔ GPU link',
                      value: 900,
                      displayValue: '900 GB/s coherent C2C',
                      tone: 'teal',
                    },
                    {
                      label: 'NVLink 5 (Blackwell · 18 lanes @ 100 GB/s)',
                      sublabel: 'Scale-up NVSwitch fabric (576 GPUs in NVL72)',
                      value: 1800,
                      displayValue: '1,800 GB/s bidir/GPU',
                      tone: 'ok',
                    },
                  ]}
                  footnote="UALink 1.0 (200G/lane PAM4, up to 1,024 accelerators) provides an open, multi-vendor alternative to NVLink for load/store/atomic scale-up pods."
                />
              </Fragment>
            </div>
          ),
          terms: ['NVLink-C2C', 'NVLink 5', 'NVSwitch', 'UALink 1.0', 'scale-up vs scale-out'],
          notes: (
            <p>
              Keep the two fabric tiers crisp: <strong>Scale-Up</strong> interconnects (NVLink 5, NVLink-C2C,{' '}
              <strong>UALink 1.0</strong>) link 8–1,024 tightly coupled accelerators inside a rack/pod using{' '}
              <em>load/store/atomic memory semantics</em> (&lt;1 µs) for Tensor Parallelism and MoE All-to-All.{' '}
              <strong>Scale-Out</strong> fabrics (InfiniBand, RoCEv2, Ultra Ethernet Consortium <code>UEC</code>) connect
              thousands of pods across the datacenter via NIC RDMA packet semantics!
            </p>
          ),
        },
        {
          id: 'sota-fabrics-check',
          title: 'Retrieval Check: PCIe 6.0 Flits, CXL 3.x & UALink',
          subtitle: 'Match each 2024–2026 interconnect innovation to the exact physical or architectural wall it solves.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A datacenter architect is designing two systems: (1) a multi-host shared in-memory KV tier over PCIe 6.0 switches where Host A and Host B cache the same 64 B records simultaneously, and (2) an 8-to-128 accelerator Tensor-Parallel AI pod needing sub-microsecond load/store/atomic AllReduce."
              prompt="Which fabric features enable (1) multi-host coherent sharing and (2) PCIe 6.0's 64 GT/s PAM4 reliability + the AI scale-up pod?"
              options={[
                {
                  id: 'a',
                  label: '(1) CXL 2.0 exclusive slicing; (2) PCIe 6.0 128b/130b NRZ + legacy IO-APIC pins',
                  detail: 'CXL 2.0 only gives exclusive ownership per host, and PCIe 6.0 uses PAM4 + 256 B Flits (not 128b/130b NRZ)',
                },
                {
                  id: 'b',
                  label: '(1) Non-coherent dma_sync_single; (2) Port I/O over Southbridge',
                  detail: 'Software DMA cache flushes cannot provide cross-host hardware cache coherence',
                },
                {
                  id: 'c',
                  label: '(1) CXL 3.x Back-Invalidation (BI) over PCIe 6.0 256 B Flits + lightweight <10 ns FEC; (2) NVLink 5 / UALink 1.0 coherent scale-up fabric',
                  detail: 'CXL 3.x BI enables multi-host coherent sharing; 256 B Flits + FEC tame PAM4 BER; NVLink/UALink eliminate PCIe Root Complex bottlenecks',
                },
                {
                  id: 'd',
                  label: '(1) Intel DDIO 2-way LLC allocation; (2) SATA AHCI 32-slot queues',
                  detail: 'DDIO is intra-host LLC injection only, and AHCI is a slow storage host-controller interface',
                },
              ]}
              correctId="c"
              explanation="CXL 3.x introduces Back-Invalidation (BI) snoops on Type-3 memory fabrics so multiple hosts/devices can coherently share 64-byte lines rather than sticking to CXL 2.0's exclusive partitions. Underneath, PCIe 6.0 pairs 4-level PAM4 (2 bits/UI) with fixed 256-byte Flits and lightweight <10 ns FEC + CRC retry to maintain reliability at 64 GT/s. For sub-microsecond Tensor-Parallel AI pods, scale-up fabrics (NVLink 5 / UALink 1.0) provide direct load/store/atomic meshes bypassing host Root Complex bottlenecks."
            />
          ),
          terms: ['CXL 3.x Back-Invalidation', 'PCIe 6.0 Flit+FEC', 'UALink', 'NVLink'],
          notes: (
            <p>
              Note that CXL 3.x and UALink/NVLink solve complementary problems: CXL excels at CPU-to-memory expansion and
              disaggregated server memory pools (~170–250 ns), while NVLink/UALink deliver multi-TB/s peer-to-peer HBM
              bandwidth between AI accelerators.
            </p>
          ),
        },
      ],
    },
    {
      id: 'production-io-forensics-and-lab',
      number: '8.3.2',
      title: 'Staff/Principal I/O Forensics, VFIO/DPDK & Interactive DMA/IOMMU Lab',
      depth: 'sota',
      summary:
        'Diagnosing PCIe link width/speed downgrades, AER replay storms, and missing ACS via lspci -vvv and /sys/kernel/iommu_groups; tuning ethtool -C coalescing vs. HFT latency; VFIO/DPDK hugepage pinning; and hands-on simulation.',
      prerequisites: [
        'Topics 7.1–7.2 (PCIe Credits, MSI-X, DDIO & IOMMU/ACS)',
        'Section 8.3.1 (PCIe 6.0 & CXL 3.x)',
      ],
      terms: [
        'lspci -vvv',
        'PCIe AER (Advanced Error Reporting)',
        '/sys/kernel/iommu_groups',
        'ethtool -C',
        'VFIO (vfio-pci)',
        'DPDK / SPDK hugepages',
        'isolcpus / irqbalance',
      ],
      slides: [
        {
          id: 'lspci-aer-and-iommu-groups-forensics',
          title: 'Production PCIe & IOMMU Forensics: lspci -vvv, AER & iommu_groups',
          subtitle: 'Reading raw PCIe Capability registers in Linux to catch silent half-bandwidth links, CRC storms, and broken VFIO isolation.',
          tag: 'Staff Prod · Diagnostics',
          visual: (
            <CodeWalkthrough
              title="Diagnosing Silent PCIe Degradation & IOMMU Isolation in Production"
              filename="prod-io-triage.sh"
              language="bash"
              code={`# 1. Check negotiated Speed/Width, MaxPayload (MPS), and AER errors:
lspci -vvv -s 03:00.0 | grep -E "LnkCap:|LnkSta:|MaxPayload|DevSta:|ACSCap:|ACSCtl:"
#   LnkCap: Port #0, Speed 32GT/s, Width x16
#   LnkSta: Speed 16GT/s (downgraded), Width x8 (downgraded)  <-- 75% BW LOST!
#   DevCtl: MaxPayload 256 bytes, MaxReadReq 512 bytes
#   ACSCtl: SrcValid+ TransBlk- ReqRedir+ CmpltRedir+ UpstreamFwd+
# 2. Check for PAM4 / SerDes signal integrity replay storms (AER):
dmesg -T | grep -iE "AER|PCIE Bus Error|DMAR|IOMMU"
# 3. Inspect hardware VFIO isolation boundaries:
find /sys/kernel/iommu_groups/ -type l | sort -V`}
              steps={[
                {
                  title: '1. Catch Silent Link Speed/Width Downgrades',
                  lines: [2, 3, 4],
                  explanation:
                    'Always compare LnkCap (hardware maximum) vs. LnkSta (trained link)! A dirty riser, bent pin, or wrong BIOS slot silently trains Gen5 x16 down to Gen4 x8 — cutting 63 GB/s to 15.7 GB/s with zero kernel panic!',
                  tag: 'LnkSta Check',
                },
                {
                  title: '2. Audit MaxPayloadSize (MPS) & PCIe ACS Flags',
                  lines: [5, 6],
                  explanation:
                    'If a switch or Root Port caps MPS at 128 B instead of 256/512 B, NVMe/GPU DMA header overhead doubles. Meanwhile, ACSCtl SrcValid+ ReqRedir+ UpstreamFwd+ confirms switches cannot bypass the IOMMU via P2P.',
                  tag: 'MPS & ACS',
                },
                {
                  title: '3. Hunt AER Correctable Replay Storms & Group Merging',
                  lines: [8, 10],
                  explanation:
                    'AER Correctable Receiver/BadTLP errors mean DLLP Ack/Nak replays are firing silently — spiking p99 tail latency! And checking /sys/kernel/iommu_groups verifies each VFIO device sits in its own singleton group.',
                  tag: 'AER & VFIO',
                },
              ]}
            />
          ),
          terms: ['lspci -vvv', 'LnkSta downgraded', 'MaxPayload', 'AER', 'iommu_groups'],
          notes: (
            <>
              <Callout kind="production" title="Common Production Trap: AER Correctable Storm">
                A PCIe link with a marginal optical transceiver or riser card often does <em>not</em> crash — instead,
                the Data Link Layer triggers thousands of <code>Ack/Nak</code> replays per second, logged as{' '}
                <code>AER: Corrected error received (BadDLLP / Replay Timer Timeout)</code>. Throughput may look okay in
                averages while p99.9 RPC latency explodes by 100×!
              </Callout>
            </>
          ),
        },
        {
          id: 'ethtool-coalescing-and-vfio-dpdk',
          title: 'Interrupt Coalescing vs. HFT Tail Latency & VFIO/DPDK Hugepage Pinning',
          subtitle: 'Exact tuning commands and sizing math separating 100GbE throughput workloads from sub-5 µs HFT engines.',
          tag: 'Staff Prod · Tuning',
          fragments: 1,
          takeaway: 'HFT disables coalescing (rx-usecs 0) or moves entirely to user-space VFIO + pinned 2 MiB hugepages (DPDK/SPDK) to eliminate kernel IRQ, syscall, and IOTLB-miss jitter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Production NIC IRQ Tuning & VFIO Hugepage Binding (Linux 6.x)"
                filename="hft-vs-throughput-tune.sh"
                language="bash"
                code={`# A. Inspect & tune NIC interrupt coalescing (throughput vs. HFT):
ethtool -c eth0                     # Read current rx-usecs / rx-frames
ethtool -C eth0 adaptive-rx off rx-usecs 0 rx-frames 1   # HFT: immediate MSI-X
ethtool -C eth0 adaptive-rx on  rx-usecs 32 rx-frames 64 # Batch throughput
# B. Pin MSI-X IRQs to dedicated cores (stop irqbalance migrating queues):
systemctl stop irqbalance && grep eth0 /proc/interrupts
echo 00000004 > /proc/irq/142/smp_affinity  # Pin RxQ0 MSI-X -> Core 2
# C. DPDK / SPDK kernel bypass via VFIO + static 2 MiB / 1 GiB hugepages:
echo 2048 > /sys/kernel/mm/hugepages/hugepages-2048kB/nr_hugepages
dpdk-devbind.py --bind=vfio-pci 0000:03:00.0`}
                steps={[
                  {
                    title: '1. Interrupt Coalescing (ethtool -C)',
                    lines: [2, 3, 4],
                    explanation:
                      'adaptive-rx off rx-usecs 0 fires an MSI-X on the very first packet (saving ~10–50 µs tail latency), whereas rx-usecs 32 cuts CPU SoftIRQ overhead 20× on bulk HTTP/storage servers.',
                    tag: 'ethtool -C',
                  },
                  {
                    title: '2. Pin MSI-X Vectors & Disable irqbalance',
                    lines: [6, 7],
                    explanation:
                      'irqbalance periodically shuffles MSI-X vectors across NUMA nodes, causing remote DDIO/L3 misses! Pin each queue to the exact isolcpus core running its worker.',
                    tag: 'IRQ Affinity',
                  },
                  {
                    title: '3. Kernel Bypass with vfio-pci + Hugepages',
                    lines: [9, 10],
                    explanation:
                      'vfio-pci exposes device BARs + IOMMU-protected 2 MiB/1 GiB DMA buffers directly to user-space DPDK/SPDK poll-mode drivers: zero syscalls, zero interrupts, and ~99.8% IOTLB hit rate!',
                    tag: 'VFIO / DPDK',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                    Worked Sizing Math: Why DPDK Pins 1 GiB Hugepages for 100GbE
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    64 Rx queues × 4,096 descriptors × 2 KiB mbuf = 512 MiB active DMA ring! With 4 KiB pages that
                    spans <strong>131,072 PTEs</strong> (crushing a 512-entry IOTLB); with 1 GiB hugepages it occupies{' '}
                    <strong>1 single IOTLB entry</strong>!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['ethtool -C', 'rx-usecs', 'irqbalance', 'vfio-pci', 'DPDK', '1 GiB hugepages'],
          notes: (
            <p>
              Note why <code>vfio-pci</code> replaced legacy <code>igb_uio</code>/<code>uio_pci_generic</code> in
              modern DPDK/SPDK deployments: legacy UIO required disabling the IOMMU or running without hardware DMA
              isolation, whereas <code>vfio-pci</code> maps user-space hugepages cleanly into the hardware IOMMU
              (VT-d/SMMU) — giving full kernel-bypass speed <em>with</em> airtight IOMMU protection!
            </p>
          ),
        },
        {
          id: 'pci-dma-iommu-interactive-lab',
          title: 'Interactive Lab: PCIe Ordering, IOMMU/ACS & DDIO Coalescing',
          subtitle: 'Experiment with ARM64 dma_wmb() races, rogue P2P/OOB DMA attacks, ACS groups, and DDIO Leaky DMA.',
          tag: 'Interactive Lab',
          takeaway: 'Toggle dma_wmb(), IOMMU/hugepage modes, PCIe ACS, and NIC Rx burst rates live to observe exact ordering bugs, DMAR faults, and LLC/IRQ cliffs.',
          visual: <PciDmaIommuLab />,
          terms: ['dma_wmb()', 'DMAR fault', 'PCIe ACS', 'DDIO Leaky DMA', 'ethtool -C'],
          notes: (
            <>
              <p>Try these three experiments in the simulator:</p>
              <ol>
                <li>
                  <strong>Tab 1 (Ordering):</strong> Select <code>ARM64 (Weak)</code>, toggle{' '}
                  <code>dma_wmb(): OFF</code>, and step through 1→4 to watch the MMIO doorbell overtake the RAM
                  descriptor store so the NIC DMAs <code>len=0</code>!
                </li>
                <li>
                  <strong>Tab 2 (IOMMU &amp; ACS):</strong> Click <code>GPU → NIC Peer-to-Peer TLP</code> with{' '}
                  <code>PCIe ACS: DISABLED</code> vs. <code>ENABLED</code> to see why missing ACS lets switches bypass
                  the Root Complex IOMMU and collapses devices into one <code>/sys/kernel/iommu_groups/N</code>.
                </li>
                <li>
                  <strong>Tab 3 (DDIO &amp; Coalescing):</strong> Switch NIC Rx Burst from <code>10 GbE</code> to{' '}
                  <code>400 GbE</code> with <code>Intel CAT: OFF</code> vs. <code>ON</code>, and compare{' '}
                  <code>rx-usecs 0 µs</code> vs. <code>50 µs</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'prod-io-forensics-check',
          title: 'Retrieval Check: Staff Production I/O & VFIO Triage',
          subtitle: 'Synthesize lspci, iommu_groups, ethtool, and DPDK hugepage diagnostics to solve a live fleet incident.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 100GbE DPDK server delivers only 28 Gbps instead of 98 Gbps, logs zero kernel panics, shows high p99 latency jitter, and fails when attempting to bind a second VFIO NIC port separately."
              prompt="Which diagnostic check most directly identifies (A) the 28 Gbps ceiling + p99 jitter, and (B) why the second NIC cannot bind to a separate VM?"
              options={[
                {
                  id: 'a',
                  label: '(A) Check Port I/O 0x3F8 UART baud rate; (B) enable Intel DDIO in BIOS',
                  detail: 'UART Port I/O has nothing to do with 100GbE PCIe bandwidth, and DDIO does not split IOMMU groups',
                },
                {
                  id: 'b',
                  label: '(A) Run lspci -vvv for LnkSta Speed/Width downgrade + dmesg AER replay storms + ensure 2 MiB/1 GiB hugepages for IOTLB; (B) inspect /sys/kernel/iommu_groups/ and enable PCIe ACS on the switch',
                  detail: 'Half-width/gen link training caps peak PCIe BW, AER replays spike p99, 4 KiB rings thrash IOTLB, and missing ACS merges devices into one IOMMU group',
                },
                {
                  id: 'c',
                  label: '(A) Increase ethtool -C rx-usecs to 500 µs for DPDK poll mode; (B) turn off VT-d so VFIO uses raw physical RAM',
                  detail: 'DPDK poll mode disables interrupts (so rx-usecs does not help), and VFIO requires IOMMU VT-d/SMMU for safe isolation',
                },
                {
                  id: 'd',
                  label: '(A) Replace dma_wmb() with writel_relaxed(); (B) map NIC BAR0 as Write-Back (WB)',
                  detail: 'Removing barriers causes descriptor races, and mapping BAR0 WB breaks MMIO register semantics',
                },
              ]}
              correctId="b"
              explanation="When a 100GbE card silently stalls at ~28 Gbps with tail-latency spikes, lspci -vvv immediately reveals negotiated LnkSta downgrades (e.g., Gen3 x8 or Gen4 x4) and dmesg/AER reveals DLLP Ack/Nak replay storms (alongside checking that DPDK uses pinned 2 MiB/1 GiB hugepages rather than 4 KiB pages). Meanwhile, two PCIe devices stuck in one /sys/kernel/iommu_groups/N cannot be passed to separate VMs until PCIe ACS isolates peer-to-peer switch routing."
            />
          ),
          terms: ['lspci -vvv', 'LnkSta', 'AER', 'iommu_groups', 'PCIe ACS'],
          notes: (
            <p>
              With this chapter complete, you now hold the complete hardware–software bridge from CPU cores and coherent
              caches (Ch. 1–7) out across SoC/PCIe/CXL/UALink fabrics, interrupts, and IOMMU boundaries (Ch. 8) — setting
              up SIMD/GPUs (Ch. 9), side channels/TMA/chiplets (Ch. 10), power/thermal SoCs (Ch. 11), AI/quantum silicon (Ch. 12), and memory-safety
              hardware (Ch. 13).
            </p>
          ),
        },
      ],
    },
  ],
};
