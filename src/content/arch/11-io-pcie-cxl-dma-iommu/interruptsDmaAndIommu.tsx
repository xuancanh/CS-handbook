import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function InterruptEvolutionSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of legacy shared IO-APIC physical interrupt pins against modern per-queue MSI-X posted memory writes routed to x86 Local APIC or ARM GICv3 Redistributor via ITS"
    >
      <defs>
        <marker id="irqArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left: Legacy IO-APIC Pin Routing */}
      <rect x="14" y="10" width="380" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="204" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--warn)">
        Legacy Shared IRQ Lines (8259 / IO-APIC)
      </text>

      <rect x="24" y="48" width="120" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="84" y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">NIC + NVMe + USB</text>
      <text x="84" y="77" textAnchor="middle" fontSize="7.8" fill="var(--danger)">Share INTA# wire!</text>

      <line x1="144" y1="66" x2="178" y2="66" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#irqArrow)" />

      <rect x="180" y="44" width="96" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="228" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">IO-APIC</text>
      <text x="228" y="77" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">24–120 pins</text>

      <line x1="276" y1="66" x2="306" y2="66" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#irqArrow)" />

      <rect x="308" y="46" width="76" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="346" y="64" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Core 0</text>
      <text x="346" y="77" textAnchor="middle" fontSize="7.6" fill="var(--danger)">ISR poll!</text>

      <rect x="24" y="104" width="360" height="98" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="36" y="124" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        3 Bottlenecks of Physical Pin Interrupts:
      </text>
      <text x="36" y="142" fontSize="7.9" fill="var(--text-secondary)">
        1. Line sharing: every driver probes MMIO status on wake.
      </text>
      <text x="36" y="159" fontSize="7.9" fill="var(--text-secondary)">
        2. Lock bouncing: single IRQ bounces sk_buff across cores.
      </text>
      <text x="36" y="176" fontSize="7.9" fill="var(--text-secondary)">
        3. Pin-vs-DMA race: wire IRQ can beat DMA MemWr to CPU!
      </text>
      <text x="36" y="193" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        (Forces slow MMIO status read inside every ISR!)
      </text>

      {/* Right: MSI-X Posted Write + LAPIC / GICv3 ITS */}
      <rect x="410" y="10" width="396" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="608" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        MSI-X (x86 LAPIC &amp; ARM GICv3 ITS): In-Band Posted MemWr
      </text>

      <rect x="424" y="48" width="122" height="104" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="485" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">PCIe Endpoint</text>
      <text x="485" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Up to 2,048 MSI-X</text>
      <rect x="434" y="90" width="102" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="485" y="104" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">Q0 → Core 0 vec</text>
      <rect x="434" y="118" width="102" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="485" y="132" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">Q1 → Core 1 vec</text>

      <line x1="546" y1="100" x2="588" y2="80" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#irqArrow)" />
      <line x1="546" y1="128" x2="588" y2="144" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#irqArrow)" />
      <text x="567" y="74" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--accent)">MemWr</text>
      <text x="567" y="154" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">MemWr</text>

      <rect x="590" y="48" width="202" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="691" y="65" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        x86: IOMMU IRT → LAPIC
      </text>
      <text x="691" y="80" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0xFEE0_0000 | APIC_ID
      </text>
      <text x="691" y="93" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Direct to Core 0..N vector table
      </text>

      <rect x="590" y="112" width="202" height="54" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="691" y="129" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">
        ARM64: GICv3 ITS → Redistrib
      </text>
      <text x="691" y="144" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        GITS_TRANSLATER (LPIs)
      </text>
      <text x="691" y="157" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        DeviceID + EventID → Core RD
      </text>

      <rect x="424" y="172" width="368" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="608" y="192" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        Ordering: MSI-X Posted MemWr CANNOT overtake prior DMA MemWr
      </text>
    </svg>
  );
}

function ScatterGatherRingSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Lockless DMA Submission and Completion rings using Scatter-Gather Lists and NVMe PRP to map non-contiguous 4 KiB physical pages"
    >
      <defs>
        <marker id="sgArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left: SQ Ring */}
      <rect x="14" y="12" width="290" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="159" y="32" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--accent)">
        Submission Ring (SQ in Host RAM)
      </text>
      {[
        { idx: '0', label: 'cmd_id=41 · len=12 KiB · SGL*', active: false },
        { idx: '1', label: 'cmd_id=42 · len=8 KiB · SGL*', active: true },
        { idx: '2', label: 'empty (Tail → next CPU write)', active: false },
        { idx: '3', label: 'empty', active: false },
      ].map((slot, i) => (
        <g key={slot.idx}>
          <rect
            x="28"
            y={46 + i * 33}
            width="262"
            height="26"
            rx="4"
            fill={slot.active ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
            stroke={slot.active ? 'var(--accent)' : 'var(--border)'}
          />
          <text x="40" y={63 + i * 33} fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
            [{slot.idx}] {slot.label}
          </text>
        </g>
      ))}
      <text x="159" y="186" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CPU updates SQ_Tail MMIO Doorbell; Device advances SQ_Head
      </text>

      {/* Middle: Scatter-Gather / PRP List */}
      <rect x="324" y="12" width="218" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="433" y="32" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--purple)">
        Scatter-Gather List (SGL / PRP)
      </text>
      <text x="433" y="48" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        1 contiguous VA → N physical frames
      </text>
      {[
        { seg: 'Seg 0', iova: 'IOVA 0x4012_0000', len: '4 KiB' },
        { seg: 'Seg 1', iova: 'IOVA 0x9F08_0000', len: '4 KiB' },
        { seg: 'Seg 2', iova: 'IOVA 0x1B30_0000', len: '4 KiB' },
      ].map((s, i) => (
        <g key={s.seg}>
          <rect x="338" y={62 + i * 38} width="190" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
          <text x="433" y={81 + i * 38} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
            {s.seg}: {s.iova} ({s.len})
          </text>
        </g>
      ))}
      <text x="433" y="186" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">
        Zero-copy DMA across fragmented RAM!
      </text>

      {/* Right: Non-Contiguous Physical Pages + CQ */}
      <rect x="560" y="12" width="246" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="683" y="32" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">
        Physical DRAM + Completion Ring
      </text>
      <rect x="572" y="46" width="222" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="683" y="64" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        Scattered 4 KiB Physical Frames
      </text>
      <text x="683" y="80" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        PA 0x8_1200.. | 0x2_0400.. | 0xB_8800..
      </text>
      <text x="683" y="95" textAnchor="middle" fontSize="7.6" fill="var(--ok)">
        Device stitches segments transparently
      </text>

      <rect x="572" y="114" width="222" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="683" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Completion Ring (CQ + Phase Bit)
      </text>
      <text x="683" y="148" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        CQE[0]: cmd_id=41, status=OK, P=1
      </text>
      <text x="683" y="164" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Phase-tag toggle avoids CQ head MMIO!
      </text>
      <text x="683" y="178" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        NVMe: 64K SQ/CQ pairs (vs AHCI 1×32)
      </text>

      <line x1="290" y1="92" x2="336" y2="92" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#sgArrow)" />
      <line x1="528" y1="77" x2="570" y2="77" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#sgArrow)" />
    </svg>
  );
}

function IommuAcsIsolationSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="IOMMU BDF context table and IOVA translation protecting Host DRAM alongside PCIe Access Control Services preventing peer-to-peer bypass across switch ports"
    >
      <defs>
        <marker id="iomArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left: PCIe Endpoints + Switch */}
      <rect x="14" y="12" width="246" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="137" y="32" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--text)">
        PCIe Switch &amp; Endpoints
      </text>

      <rect x="28" y="46" width="100" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="78" y="66" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">NIC (VM A)</text>
      <text x="78" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">BDF 03:00.0</text>

      <rect x="144" y="46" width="100" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="194" y="66" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Rogue GPU</text>
      <text x="194" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">BDF 04:00.0</text>

      <path d="M 144 70 L 128 70" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#iomArrow)" />
      <text x="136" y="108" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--danger)">
        P2P shortcut if ACS=0!
      </text>

      <rect x="28" y="120" width="216" height="78" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="136" y="140" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--warn)">
        PCIe Switch (ACS Enforced!)
      </text>
      <text x="136" y="156" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        ACS Source Validation + ReqRedirect
      </text>
      <text x="136" y="171" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Forces ALL P2P &amp; DMA TLPs UP to Root
      </text>
      <text x="136" y="186" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Creates clean iommu_groups/14 vs 15
      </text>

      {/* Center: IOMMU Hardware */}
      <rect x="284" y="12" width="286" height="202" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="427" y="32" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--purple)">
        IOMMU (Intel VT-d / AMD-Vi / ARM SMMU)
      </text>

      <rect x="298" y="44" width="258" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="427" y="61" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        1. Root / Context / PASID Table Walk
      </text>
      <text x="427" y="76" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        BDF 03:00.0 → Domain ID 14 Page Table Root
      </text>

      <rect x="298" y="96" width="258" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="427" y="113" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        2. IOTLB + 4-Level IOVA → HPA Walk
      </text>
      <text x="427" y="128" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Checks R/W PTEs · Rejects OOB → DMAR Fault!
      </text>
      <text x="427" y="140" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        2-stage mode for VMs: IOVA → gPA → HPA
      </text>

      <rect x="298" y="156" width="258" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="427" y="173" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        3. Interrupt Remapping Table (IRT)
      </text>
      <text x="427" y="188" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Blocks forged MSI-X MemWr TLPs per BDF
      </text>

      {/* Right: Host RAM & CPU */}
      <rect x="594" y="12" width="212" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="700" y="32" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">
        Authorized Host Memory
      </text>
      <rect x="608" y="48" width="184" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="700" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Host Kernel &amp; VM B RAM
      </text>
      <text x="700" y="83" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Unreachable by BDF 03:00.0
      </text>

      <rect x="608" y="108" width="184" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="700" y="128" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        VM A Guest RAM Only
      </text>
      <text x="700" y="143" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Mapped into Domain 14 IOVA
      </text>

      <rect x="608" y="166" width="184" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="700" y="188" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        DDIO LLC Ways / DRAM
      </text>

      <line x1="260" y1="154" x2="284" y2="154" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#iomArrow)" />
      <line x1="570" y1="132" x2="606" y2="132" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#iomArrow)" />
    </svg>
  );
}

export const interruptsDmaAndIommuTopic: Topic = {
  id: 'interrupts-dma-and-iommu',
  number: '8.2',
  title: 'Interrupt Routing, DMA Ring Engines & IOMMU Hardware Isolation',
  summary:
    'IO-APIC/LAPIC/GICv3 and MSI-X per-queue interrupt delivery, lockless scatter-gather DMA rings, formal IOMMU & ACS isolation invariants, Intel DDIO "Leaky DMA" cache thrashing, and IOTLB / ATS-PRI page faults.',
  status: 'ready',
  sections: [
    {
      id: 'interrupt-routing-msix-and-dma-rings',
      number: '8.2.1',
      title: 'Interrupt Controllers (APIC / GICv3 / MSI-X) & DMA Scatter-Gather Rings',
      depth: 'internals',
      summary:
        'How MSI-X replaces shared IRQ lines with in-band posted PCIe writes to x86 LAPIC and ARM GICv3 ITS, alongside lockless scatter-gather SQ/CQ descriptor rings.',
      prerequisites: [
        'Section 8.1.2 (PCIe Posted MemWr & Ordering)',
        'Arch Ch. 3.3 (Asynchronous Interrupts & Traps)',
      ],
      terms: [
        'IO-APIC / Local APIC',
        'ARM GICv3 / ITS',
        'MSI-X',
        'smp_affinity',
        'Interrupt Coalescing',
        'Scatter-Gather List (SGL)',
        'NVMe PRP / SQ / CQ',
      ],
      slides: [
        {
          id: 'interrupt-controllers-apic-gicv3',
          title: 'Interrupt Controllers: From Shared IO-APIC Pins to LAPIC & ARM GICv3 ITS',
          subtitle: 'Why modern many-core servers eliminated out-of-band IRQ wires in favor of message-signaled PCIe writes.',
          tag: 'Interrupt Architecture',
          fragments: 1,
          takeaway: 'Shared IRQ wires caused ISR probing, cross-core lock bouncing, and DMA-vs-IRQ races; MSI-X routes per-queue posted PCIe writes directly to x86 LAPIC or ARM GICv3 Redistributors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.4rem 0.65rem', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Interrupt Controller Terms:</strong>{' '}
                  <strong>IO-APIC</strong> (I/O Advanced Programmable Interrupt Controller: legacy chipset routing
                  physical IRQ pins) ·{' '}
                  <strong>LAPIC</strong> (Local APIC: per-core x86 interrupt controller) ·{' '}
                  <strong>GICv3</strong> (ARM Generic Interrupt Controller v3) ·{' '}
                  <strong>ITS</strong> (Interrupt Translation Service) ·{' '}
                  <strong>LPI</strong> (Locality-specific Peripheral Interrupt: GICv3 memory-backed message IRQ) ·{' '}
                  <strong>MSI-X</strong> (Message Signaled Interrupts – Extended: up to 2,048 per-queue PCIe MemWr
                  vectors) ·{' '}
                  <strong>IRT</strong> (Interrupt Remapping Table: IOMMU security table validating IRQ sources).
                </div>
              </div>
              <InterruptEvolutionSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      x86-64: IO-APIC → Local APIC (x2APIC)
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Every x86 core contains a <strong>LAPIC (Local APIC)</strong> (256 vectors, 32-bit{' '}
                      <code>x2APIC</code> MSR IDs). PCIe MSI-X writes hit <code>0xFEE0_0000</code>, which the Root
                      Complex + IOMMU <strong>IRT (Interrupt Remapping Table)</strong> routes directly to the target
                      core&apos;s LAPIC without touching any IO-APIC pin.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      ARM64: GICv3 Distributor, Redistributor &amp; ITS
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      ARM&apos;s <strong>GICv3</strong> separates global <strong>Distributor (GICD)</strong> from
                      per-core <strong>Redistributors (GICR)</strong>. PCIe devices write{' '}
                      <code>GITS_TRANSLATER</code>; the <strong>ITS (Interrupt Translation Service)</strong> maps{' '}
                      <code>(DeviceID, EventID)</code> to a memory-backed <strong>LPI (Locality-specific Peripheral
                      Interrupt)</strong> pinned directly to one core!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['IO-APIC', 'Local APIC', 'x2APIC', 'ARM GICv3', 'ITS', 'LPI'],
          notes: (
            <>
              <p>
                Compare the <strong>left</strong> and <strong>right</strong> panels of the diagram to see why physical
                interrupt wires collapsed on multi-core servers. On the <strong>left (Legacy Shared IRQ Lines)</strong>,
                multiple devices share a single physical <code>INTA#</code> wire into the chipset{' '}
                <strong>IO-APIC</strong> (only 24–120 pins). That triggers three scaling failures: (1) whenever the line
                fires, every sharing driver must wake up and perform a ~500 ns MMIO read to check whether its device
                actually raised the IRQ; (2) all packets arrive on one pinned core (Core 0), forcing cross-core spinlocks
                and cache-line bouncing to hand <code>sk_buff</code> work to Core 7; and (3) an out-of-band electrical
                wire can reach the CPU <em>before</em> the device&apos;s final DMA payload write finishes draining
                through PCIe switches!
              </p>
              <p>
                Now trace the <strong>right panel (MSI-X In-Band Posted MemWr)</strong>: an{' '}
                <strong>MSI-X (Message Signaled Interrupts – Extended)</strong> interrupt is NOT a sideband wire—it is an
                ordinary <strong>Posted PCIe <code>MemWr</code> TLP</strong> sent down the exact same fabric FIFO as DMA
                writes. By PCIe Producer–Consumer Ordering, that interrupt write <em>cannot overtake</em> any prior DMA
                payload write! On x86, the write targets the <code>0xFEE0_0000</code> window, passes the IOMMU&apos;s{' '}
                <strong>IRT (Interrupt Remapping Table)</strong>, and lands directly in one core&apos;s{' '}
                <strong>LAPIC</strong>; on ARM64, it hits <code>GITS_TRANSLATER</code>, where the{' '}
                <strong>GICv3 ITS</strong> translates <code>(DeviceID, EventID)</code> into a per-core{' '}
                <strong>LPI</strong> inside that core&apos;s Redistributor (<code>GICR</code>).
              </p>
            </>
          ),
        },
        {
          id: 'msix-vectors-and-affinity',
          title: 'MSI-X Vector Anatomy, Per-Core Affinity & Coalescing',
          subtitle: 'Inspecting the 16-byte hardware MSI-X table entry and why 2,048 vectors unlock lockless multi-core scaling.',
          tag: 'MSI-X Internals',
          fragments: 1,
          takeaway: 'Each MSI-X entry pairs a target LAPIC/GIC address with a 32-bit vector payload, enabling 1-to-1 pinning between NIC/NVMe hardware queues and CPU cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BitField
                title="PCIe MSI-X Table Entry (16 Bytes per Vector in Device BAR, up to 2,048 Entries)"
                wordWidthLabel="128-bit MSI-X Entry"
                defaultSelectedId="msg-addr"
                segments={[
                  {
                    id: 'msg-addr',
                    bits: 'DW0..1 [63:0]',
                    name: 'Message Address (Lo | Hi)',
                    value: '0xFEE0_0000 | DestID',
                    widthWeight: 1.7,
                    tone: 'accent',
                    description: 'Target physical address for the Posted MemWr TLP (x86 LAPIC window 0xFEEx_xxxx or ARM GITS_TRANSLATER).',
                    hardwareEffect: 'Encodes destination CPU core / cluster or IOMMU IRT remappable handle.',
                  },
                  {
                    id: 'msg-data',
                    bits: 'DW2 [31:0]',
                    name: 'Message Data',
                    value: 'Vector + DeliveryMode',
                    widthWeight: 1.2,
                    tone: 'ok',
                    description: '32-bit payload written by the device (carries 8-bit x86 IDT Interrupt Descriptor Table vector 0x20..0xFF, or EventID for ARM GICv3 ITS).',
                    hardwareEffect: 'Identifies exact queue (e.g. NVMe CQ #12 or NIC RxQ #12) with zero shared status polling!',
                  },
                  {
                    id: 'vec-ctrl',
                    bits: 'DW3 [31:0]',
                    name: 'Vector Control',
                    value: 'Mask Bit [0]',
                    widthWeight: 0.9,
                    tone: 'warn',
                    description: 'Bit 0 masks/unmasks this single vector independently in hardware.',
                    hardwareEffect: 'Allows Linux NAPI or per-queue ISR to mask one busy queue without affecting other cores.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--accent)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      MSI-X + RSS / XPS Core Affinity
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      NIC <strong>RSS (Receive Side Scaling)</strong> hashes 5-tuple flows across 64 Rx queues (while{' '}
                      <strong>XPS — Transmit Packet Steering</strong> pins TX queues per CPU), and each queue&apos;s
                      MSI-X vector is pinned via <code>/proc/irq/&lt;n&gt;/smp_affinity</code> to the exact core
                      running that socket worker — eliminating cross-core cache-line bouncing!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--purple)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      Coalescing &amp; NAPI Budget Trade-Off
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Hardware coalescing (<code>rx-usecs</code> / <code>rx-frames</code>) batches N completions into 1
                      MSI-X write, trading ~10–50 µs latency for 10–30× lower CPU IRQ load; once triggered, Linux{' '}
                      <strong>NAPI</strong> disables the vector and polls up to 64 packets per softirq budget.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['MSI-X table', 'Message Address', 'Message Data', 'RSS', 'NAPI'],
          notes: (
            <>
              <p>
                Click through the three segments of the 16-byte <strong>MSI-X Table Entry</strong> above to see why it
                replaced older <strong>MSI</strong>. Legacy MSI allowed at most 32 vectors, forced vector counts to be a
                power of 2, and gave the entire device only <em>one</em> shared 64-bit Message Address—so you could not
                independently steer Queue 0 to Core 0 and Queue 1 to Core 1 with separate per-vector masks.
              </p>
              <p>
                <strong>MSI-X</strong> moves the vector table into a device BAR with up to <strong>2,048 independent
                16-byte entries</strong>: (1) <strong>Message Address</strong> (<code>DW0..1</code>) specifies the exact
                destination core&apos;s LAPIC or GICv3 ITS window; (2) <strong>Message Data</strong> (<code>DW2</code>)
                delivers the unique <strong>IDT (Interrupt Descriptor Table)</strong> vector or EventID identifying the
                exact queue without any status-register read; and (3) <strong>Vector Control</strong> (<code>DW3</code>)
                provides a per-queue hardware mask bit. When paired with <strong>RSS (Receive Side Scaling)</strong> and{' '}
                <code>smp_affinity</code>, each flow lands on a private queue, fires a dedicated core&apos;s MSI-X
                vector, and lets Linux <strong>NAPI</strong> mask just that single vector while draining a 64-packet
                batch.
              </p>
            </>
          ),
        },
        {
          id: 'dma-scatter-gather-rings',
          title: 'Scatter-Gather DMA Descriptor Rings & NVMe SQ/CQ Mechanics',
          subtitle: 'Tracing lockless head/tail ring pointers, phase tags, and non-contiguous physical page stitching.',
          tag: 'DMA Ring Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.4rem 0.65rem', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>DMA Ring Terms:</strong>{' '}
                  <strong>SGL</strong> (Scatter-Gather List: array of address+length segments stitching scattered 4 KiB
                  physical pages into one transfer) ·{' '}
                  <strong>PRP</strong> (Physical Region Page: NVMe&apos;s compact 4 KiB page-pointer list format) ·{' '}
                  <strong>SQ / CQ</strong> (Submission Queue / Completion Queue) ·{' '}
                  <strong>AHCI</strong> (Advanced Host Controller Interface: legacy SATA controller limited to 1 queue
                  of 32 slots).
                </div>
              </div>
              <ScatterGatherRingSvg />
              <StateTrace
                title="Lockless DMA Completion Cycle (SQ Doorbell → SGL DMA → CQ Phase-Tag Flip)"
                columns={['Hardware / Ring Field', 'State', 'Meaning']}
                steps={[
                  {
                    label: '1. Initial Idle',
                    summary: 'Ring empty (SQ_Head = 0, SQ_Tail = 0); CQ expects Phase bit P=1 for new completions.',
                    state: {
                      'SQ_Tail (CPU)': '0',
                      'SQ_Head (Dev)': '0',
                      'CQ[0].Phase': '0 (stale)',
                      'Doorbell MMIO': '0',
                    },
                  },
                  {
                    label: '2. CPU Enqueues SGL',
                    summary: 'Driver populates SQ[0] pointing to 3 non-contiguous 4 KiB SGL segments, issues dma_wmb(), rings Doorbell=1.',
                    status: 'ok',
                    state: {
                      'SQ_Tail (CPU)': '1 (wrap mod N)',
                      'SQ_Head (Dev)': '0',
                      'CQ[0].Phase': '0 (stale)',
                      'Doorbell MMIO': '1 (Posted MemWr)',
                    },
                  },
                  {
                    label: '3. Device DMA + CQE',
                    summary: 'NVMe/NIC fetches SQ[0] + SGL, DMAs 12 KiB into 3 physical frames, writes CQE[0] with P=1, then fires MSI-X.',
                    status: 'ok',
                    state: {
                      'SQ_Tail (CPU)': '1',
                      'SQ_Head (Dev)': '1 (embedded in CQE)',
                      'CQ[0].Phase': '1 (NEW!)',
                      'Doorbell MMIO': '1',
                    },
                  },
                  {
                    label: '4. CPU Reaps CQ',
                    summary: 'CPU polls CQ[0].Phase == expected(1), processes buffer, advances CQ_Head DB=1 (flips expected P on wrap).',
                    state: {
                      'SQ_Tail (CPU)': '1',
                      'SQ_Head (Dev)': '1',
                      'CQ[0].Phase': '1 (reaped)',
                      'Doorbell MMIO': 'CQ_Head DB = 1',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['Scatter-Gather List', 'NVMe PRP', 'Phase bit', 'SQ/CQ', 'AHCI vs. NVMe'],
          notes: (
            <>
              <p>
                Follow the diagram from left to right alongside the 4-step <code>StateTrace</code> below it. User-space
                and kernel buffers larger than 4 KiB are almost never contiguous in physical DRAM. Rather than burning
                CPU cycles copying into a giant contiguous bounce buffer, the driver writes a command into the{' '}
                <strong>Submission Ring (SQ)</strong> on the left pointing to a{' '}
                <strong>Scatter-Gather List (SGL)</strong> (or NVMe&apos;s compact{' '}
                <strong>PRP — Physical Region Page</strong> 4 KiB pointer list) in the center. That list maps one
                logically contiguous 12 KiB I/O buffer to three scattered 4 KiB physical frames on the right, letting
                the DMA engine stitch them together transparently in hardware.
              </p>
              <p>
                Now step through the <code>StateTrace</code> (Steps 1→4) to see how the ring operates completely locklessly
                between producer and consumer: the CPU owns <code>SQ_Tail</code> and <code>CQ_Head</code>, while the
                device owns <code>SQ_Head</code> and <code>CQ_Tail</code>—so no cross-agent atomic CAS or spinlock is
                ever needed.
              </p>
              <Callout kind="invariant" title="Why the CQ Phase Tag Eliminates Extra MMIO Reads">
                Notice in Steps 3–4 how the CPU detects new completions without polling an expensive 500 ns MMIO
                register: when the CQ ring initializes to 0, the device writes completions with <code>Phase = 1</code>{' '}
                on lap 1, then flips to <code>Phase = 0</code> on lap 2, and so on. The CPU simply caches its expected
                phase bit in L1d and reads <code>CQ[idx].Phase</code> at ~1 ns cache speed!
              </Callout>
            </>
          ),
        },
        {
          id: 'interrupts-dma-rings-check',
          title: 'Retrieval Check: MSI-X Ordering, GICv3 ITS & DMA Rings',
          subtitle: 'Verify why MSI-X eliminates legacy pin-vs-DMA races and how NVMe rings scale across cores.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A high-IOPS NVMe SSD supports 64 hardware Submission/Completion queue pairs across a 64-core server, using MSI-X and Phase-tagged CQ entries."
              prompt="Which architectural property guarantees that when Core 12 handles its MSI-X interrupt, the DMA data buffer is already visible — and avoids cross-core locking?"
              options={[
                {
                  id: 'a',
                  label: 'Out-of-band IO-APIC pins wait 10 µs before asserting; a single global spinlock guards all 64 queues',
                  detail: 'IO-APIC pins have no fixed DMA-sync timer, and a global lock destroys multi-core scaling',
                },
                {
                  id: 'b',
                  label: 'CPU L1d snoops NVMe NAND directly; MSI-X reads the completion ring back over Port I/O',
                  detail: 'CPUs do not snoop NVMe flash directly, and MSI-X is a PCIe MemWr, not Port I/O',
                },
                {
                  id: 'c',
                  label: 'CQ entries use Write-Combining MMIO reads to invalidate CPU caches',
                  detail: 'CQE rings live in coherent host DRAM (WB) written by DMA, not MMIO reads',
                },
                {
                  id: 'd',
                  label: 'MSI-X is an in-band Posted PCIe MemWr that cannot overtake prior DMA payload writes in the same direction, and each core owns a dedicated SQ/CQ + MSI-X vector pinned via smp_affinity',
                  detail: 'In-band Posted MemWr ordering + per-core queue isolation + Phase-tag polling deliver lockless scalability',
                },
              ]}
              correctId="d"
              explanation="Because MSI-X is delivered as an in-band Posted PCIe MemWr TLP on the same fabric path as DMA writes, PCIe ordering guarantees the device's DMA payload writes become coherent before the interrupt reaches the core's LAPIC/GICv3 Redistributor. Dedicating one SQ/CQ pair and MSI-X vector per core eliminates cross-core spinlocks and cache-line bouncing."
            />
          ),
          terms: ['MSI-X ordering', 'per-core SQ/CQ', 'Phase-tag'],
          notes: (
            <>
              <p>
                Option <strong>(d)</strong> combines both core invariants from Section 8.2.1. First, an{' '}
                <strong>MSI-X</strong> interrupt is delivered as an in-band Posted PCIe <code>MemWr</code> TLP traveling
                along the exact same Root Complex queues as DMA payload writes—so PCIe Producer–Consumer Ordering
                guarantees the payload is coherent before the interrupt reaches the core&apos;s LAPIC or GICv3
                Redistributor. Second, assigning one private SQ/CQ pair and one pinned MSI-X vector per CPU core removes
                all shared locks and cross-core cache-line bouncing, explaining why NVMe scales past 10M IOPS whereas
                SATA <strong>AHCI</strong> stalled near ~100k–200k IOPS behind a single 32-slot queue and shared IRQ.
              </p>
              <p>
                Why the distractors fail: <strong>(a)</strong> invents a non-existent 10 µs IO-APIC timer and global
                lock; <strong>(b)</strong> wrongly claims CPUs snoop NAND flash and use Port I/O for MSI-X;{' '}
                <strong>(c)</strong> confuses Write-Combining MMIO with coherent DRAM completion rings.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'coherent-ddio-and-iommu-isolation',
      number: '8.2.2',
      title: 'Coherent DMA (DDIO), Leaky DMA Thrashing & IOMMU / IOTLB / ATS-PRI',
      depth: 'internals',
      summary:
        'IOMMU hardware isolation proofs & PCIe ACS peer-to-peer containment, non-coherent DMA vs. Intel DDIO "Leaky DMA" cache thrashing, 2-level IOTLB walks, and PCIe ATS/PRI page faults.',
      prerequisites: [
        'Section 8.2.1 (MSI-X & DMA Scatter-Gather Rings)',
        'Arch Ch. 6 (Set-Associative LLC & Page-Table Walks)',
      ],
      terms: [
        'IOMMU (VT-d / AMD-Vi / SMMU)',
        'IOVA',
        'IOTLB',
        'PCIe ACS (Access Control Services)',
        'Intel DDIO',
        'Leaky DMA',
        'ATS / PRI / PASID',
        'SVA (Shared Virtual Addressing)',
      ],
      slides: [
        {
          id: 'iommu-isolation-proofs-and-acs',
          title: 'IOMMU Isolation Proofs, Interrupt Remapping & PCIe ACS Containment',
          subtitle: 'Why raw DMA breaks OS/VM memory protection — and the 3 hardware conditions required for airtight device isolation.',
          tag: 'Isolation Theory & Security',
          fragments: 1,
          takeaway: 'Hardware DMA containment requires all three: (1) IOVA page-table translation keyed by BDF, (2) Interrupt Remapping (IRT) to block forged MSIs, and (3) PCIe ACS so switches cannot bypass the Root Complex.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.4rem 0.65rem', background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>IOMMU &amp; Isolation Terms:</strong>{' '}
                  <strong>IOMMU</strong> (Input–Output Memory Management Unit: hardware DMA MMU — Intel{' '}
                  <code>VT-d</code>, <code>AMD-Vi</code>, ARM <code>SMMU</code>) ·{' '}
                  <strong>IOVA</strong> (I/O Virtual Address: device-facing virtual address) ·{' '}
                  <strong>IOTLB</strong> (I/O Translation Lookaside Buffer: cache of IOVA mappings) ·{' '}
                  <strong>HPA / gPA</strong> (Host Physical Address / Guest Physical Address) ·{' '}
                  <strong>ACS</strong> (Access Control Services: PCIe switch capability forcing P2P TLPs upstream to
                  IOMMU) ·{' '}
                  <strong>IRT</strong> (Interrupt Remapping Table) ·{' '}
                  <strong>DMAR</strong> (DMA Remapping fault engine) ·{' '}
                  <strong>CR3</strong> (x86 CPU page-table root register).
                </div>
              </div>
              <IommuAcsIsolationSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                    Formal Threat &amp; Containment Invariant (Markuze et al., ASPLOS 2016)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Without an IOMMU, <strong>any</strong> bus-mastering PCIe or Thunderbolt device can read/write any
                    physical DRAM address (<MathFormula tex="\text{DMA} \not\subseteq \text{MMU}(CR3)" /> — the classic{' '}
                    <em>DMA attack</em>). With an IOMMU, isolation holds iff: (a) every TLP carries an unspoofable BDF
                    (enforced by <strong>ACS Source Validation</strong>), (b) switches forward all peer-to-peer (P2P)
                    TLPs upstream to the Root Complex (<strong>ACS Translation/P2P Redirect</strong>), and (c) OS drivers
                    never leave stale 4 KiB IOVA mappings dangling after <code>free()</code> (strict vs. deferred IOTLB
                    flush!).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['VT-d', 'AMD-Vi', 'ARM SMMU', 'PCIe ACS', 'Interrupt Remapping', 'iommu_groups'],
          notes: (
            <>
              <p>
                Trace a DMA request left-to-right across the three columns of the diagram to see every hardware gate that
                must hold for safe multi-tenant device isolation:
              </p>
              <ol>
                <li>
                  <strong>Left Column (PCIe Switch &amp; ACS):</strong> Suppose VM A owns NIC <code>03:00.0</code> and a
                  rogue VM owns GPU <code>04:00.0</code> behind the same PCIe switch. If <strong>PCIe ACS (Access
                  Control Services)</strong> is disabled, the switch forwards peer-to-peer (P2P) TLPs horizontally
                  between downstream ports, completely bypassing the Root Complex IOMMU! Enabling{' '}
                  <code>ACS ReqRedirect</code> + <code>Source Validation</code> forces all TLPs upward to the Root
                  Complex with an unspoofable Requester BDF, splitting them into separate{' '}
                  <code>/sys/kernel/iommu_groups/</code>.
                </li>
                <li>
                  <strong>Center Column (IOMMU 3-Stage Gate):</strong> First, the IOMMU uses the packet&apos;s BDF (and
                  optional PASID) to look up that device&apos;s Domain Page Table Root. Second, it checks the{' '}
                  <strong>IOTLB</strong> (or walks a 4-level page table—or 2-stage <code>IOVA → gPA → HPA</code> for
                  VMs) to verify permissions and block out-of-bounds writes with a <strong>DMAR (DMA Remapping)</strong>{' '}
                  fault. Third, the <strong>IRT (Interrupt Remapping Table)</strong> intercepts MSI-X writes to{' '}
                  <code>0xFEEx_xxxx</code>! Even if DMA to RAM is blocked, without IRT a rogue NIC could forge a{' '}
                  <code>MemWr</code> to <code>0xFEE0_0000</code> and trigger arbitrary host kernel interrupt vectors.
                </li>
                <li>
                  <strong>Right Column (Authorized Host Memory):</strong> Only <code>VM A</code>&apos;s mapped guest RAM
                  is reachable by BDF <code>03:00.0</code>; host kernel and VM B pages remain physically inaccessible.
                </li>
              </ol>
              <Callout kind="research" title="Sub-Page & Deferred-Flush DMA Vulnerabilities">
                If an OS maps a 4 KiB IOVA page for a 1,500-byte packet buffer and allows the device access to the whole
                page, adjacent objects in that 4 KiB slab leak to the device! Likewise, deferring IOTLB invalidations for
                throughput (<code>iommu.strict=0</code>) creates a temporal use-after-free window where a compromised NIC
                can DMA into pages already reallocated to another VM (<em>Thunderclap</em>, NDSS 2019).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'True IOMMU Protection from DMA Attacks: When Copy is Faster than Zero Copy',
              authors: 'Alex Markuze, Adam Morrison, Dan Tsafrir',
              venue: 'ASPLOS',
              year: 2016,
            },
            {
              label: 'Thunderclap: Exploring Vulnerabilities in Operating System IOMMU Protection via DMA from Untrustworthy Peripherals',
              authors: 'A. Theo Markettos, Colin Rothwell, Brett F. Gutstein, Allison Pearce, Peter G. Neumann, Simon W. Moore, Robert N. M. Watson',
              venue: 'NDSS',
              year: 2019,
            },
          ],
        },
        {
          id: 'coherent-ddio-and-leaky-dma',
          title: 'Non-Coherent vs. Coherent DMA: Intel DDIO & "Leaky DMA" LLC Thrashing',
          subtitle: 'How injecting 100GbE/400GbE DMA straight into L3 accelerates normal I/O — and breaks tail latency under bursts.',
          tag: 'Cache-I/O Interaction',
          fragments: 2,
          takeaway: 'Intel DDIO injects coherent PCIe DMA directly into ~2 LLC ways (~15 ns vs ~90 ns DRAM), but high-rate bursts (>LLC DDIO capacity) cause "Leaky DMA" cache thrashing and ReDoS/DoS on co-located cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', minWidth: 0 }}>
                    <div className="panel-box-title">Non-Coherent DMA (Embedded / Many ARM SoCs)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>No Hardware Snoop:</strong> Device writes bypass CPU L1/L2/L3 straight to DRAM.
                      </li>
                      <li>
                        <strong>Explicit Cache Maintenance:</strong> Before TX, driver calls{' '}
                        <code>dma_sync_single_for_device()</code> (clean dirty L1/L2 lines to DRAM). Before reading RX,
                        driver calls <code>dma_sync_single_for_cpu()</code> (invalidate stale CPU lines!).
                      </li>
                      <li>
                        <strong>Unaligned Trap:</strong> If a DMA buffer shares a 64 B cache line with CPU metadata,
                        invalidating the line destroys CPU writes — forcing slow bounce buffers!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0 }}>
                    <div className="panel-box-title">Coherent DMA + Intel DDIO (Server x86 &amp; ARM CHI)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Hardware Snooping:</strong> PCIe Root Complex participates in mesh/ring coherence (e.g.
                        Intel Mesh / ARM CHI <code>RN-I</code>), so drivers never manually flush caches.
                      </li>
                      <li>
                        <strong>Intel DDIO (Data Direct I/O):</strong> Instead of writing RX packets to DRAM and then
                        forcing the core to miss L3, DDIO allocates incoming PCIe writes straight into a small slice of{' '}
                        <strong>LLC (Last-Level Cache / L3) ways</strong> (typically 2 of 11–16 ways).
                      </li>
                      <li>
                        <strong>Fast Path:</strong> Core reads freshly arrived packet descriptors &amp; headers straight
                        from L3 (~15–20 ns) with zero DRAM write + read round-trip!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                    Advanced Trap: DDIO &ldquo;Leaky DMA&rdquo; &amp; Intel CAT Mitigation (Farshin et al., ATC 2020)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    DDIO&apos;s default 2 LLC ways hold only ~2–6 MiB on a Xeon slice. At 100–400 GbE (12.5–50 GB/s), if
                    a burst exceeds the CPU&apos;s drain rate or rings exceed DDIO capacity, DMA lines spill and trigger
                    evictions across LLC — turning into <strong>&ldquo;Leaky DMA&rdquo;</strong> that thrashes HFT order
                    books, causes LLC contention spikes during adversarial packet floods (amplifying CPU{' '}
                    <strong>ReDoS</strong> Regular-Expression DoS parsing stalls), and enables cross-tenant{' '}
                    <em>Prime+Probe</em> cache-timing side channels over PCIe! Fix: partition LLC ways via{' '}
                    <strong>Intel CAT (Cache Allocation Technology)</strong> so I/O rings never evict hot compute lines.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['non-coherent DMA', 'dma_sync_single', 'Intel DDIO', 'Leaky DMA', 'Intel CAT'],
          notes: (
            <>
              <p>
                Contrast the two top cards to see why server CPUs spend silicon on hardware I/O coherence. On{' '}
                <strong>Non-Coherent DMA</strong> SoCs (left card), hardware does not snoop CPU caches, so software must
                explicitly clean dirty lines before TX and invalidate stale lines after RX—and if a 32-byte DMA buffer
                shares a 64-byte cache line with adjacent CPU variables, invalidating that line clobbers CPU state! On{' '}
                <strong>Coherent DMA</strong> servers (right card), the PCIe Root Complex sits on the cache-coherent
                ring/mesh, and <strong>Intel DDIO (Data Direct I/O)</strong> goes one step further: instead of writing
                RX packets to slow ~90 ns DRAM, it injects them straight into ~2 ways of the L3{' '}
                <strong>Last-Level Cache (LLC)</strong> so the core reads them at ~15–20 ns.
              </p>
              <p>
                Now read the bottom danger card: <strong>&ldquo;Leaky DMA&rdquo;</strong> happens when 100–400 GbE Rx
                bursts overflow those 2 DDIO ways (~2–6 MiB). Packets get evicted back to DRAM before the CPU even reads
                them, doubling memory traffic while thrashing hot compute working sets in the rest of the LLC. Tuning
                the <code>IIO_LLC_WAYS</code> MSR or isolating compute threads onto dedicated ways with{' '}
                <strong>Intel CAT (Cache Allocation Technology)</strong> restores deterministic tail latency.
              </p>
              <Callout kind="research" title="Farshin et al. (USENIX ATC 2020): Reexamining Direct Cache Access">
                Farshin et al. demonstrated that when aggregate NIC Rx ring footprints exceed DDIO&apos;s 2-way LLC
                budget (common at 100GbE+ with 4K–8K descriptors), packets get evicted to DRAM <em>before</em> the CPU
                reads them — forcing double DRAM traffic unless DDIO ways are tuned per workload or rings are kept small
                and cache-local!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Reexamining Direct Cache Access to Optimize I/O Intensive Applications for Multi-hundred-gigabit Networks',
              authors: 'Alireza Farshin, Amir Roozbeh, Gerald Q. Maguire Jr., Dejan Kostić',
              venue: 'USENIX ATC',
              year: 2020,
            },
          ],
        },
        {
          id: 'iotlb-thrashing-and-ats-pri',
          title: '2-Level IOMMU Walks, IOTLB Thrashing & PCIe ATS / PRI Page Faults',
          subtitle: 'Why 4 KiB scatter-gather DMA chokes the IOMMU — and how hugepages or ATS + PRI unlock GPU/NIC scaling.',
          tag: 'IOTLB & SVA Scaling',
          fragments: 1,
          takeaway: '4 KiB scatter-gather rings thrash the small IOTLB and incur costly strict-unmap shootdowns; DPDK/VFIO fix this via pinned 2 MiB hugepages, while GPUs use PCIe ATS + PRI for Shared Virtual Addressing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="Effective DMA Translation & Unmap Overhead Across IOMMU Modes (100GbE Line Rate)"
                defaultScale="linear"
                items={[
                  {
                    label: 'iommu=pt (Passthrough — No VM Isolation)',
                    sublabel: '0 IOTLB walks, 0 invalidation shootdowns',
                    value: 92,
                    displayValue: '~92 ns DMA · 100% line rate (insecure for untrusted VMs)',
                    tone: 'warn',
                  },
                  {
                    label: 'Strict VT-d/SMMU (4 KiB Dynamic dma_map/unmap)',
                    sublabel: 'Small IOTLB thrashes + sync shootdown per packet',
                    value: 260,
                    displayValue: '~260 ns avg · throughput drops 30–60% at 100GbE!',
                    tone: 'danger',
                  },
                  {
                    label: 'VFIO + Pinned 2 MiB / 1 GiB Hugepages',
                    sublabel: 'Mapped once at startup; 512× IOTLB reach',
                    value: 98,
                    displayValue: '~98 ns DMA · 99.8% IOTLB hit + full VM isolation',
                    tone: 'ok',
                  },
                  {
                    label: 'PCIe ATS + PRI + PASID (GPU / Accelerator SVA)',
                    sublabel: 'Device ATC caches translations; PRI faults in demand pages',
                    value: 104,
                    displayValue: '~104 ns ATC hit · millisecond only on cold PRI page fault',
                    tone: 'accent',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      Nested 2-Level IOMMU Walks (Host + Guest)
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      When a guest VM uses a <strong>vIOMMU (virtual IOMMU)</strong> for nested isolation, the hardware
                      IOMMU performs a 2D walk (<strong>gIOVA</strong> guest IOVA → <strong>gPA</strong> →{' '}
                      <strong>HPA</strong>), multiplying an IOTLB miss up to 24 accesses just like CPU{' '}
                      <strong>SLAT (Second-Level Address Translation)</strong> — making 2 MiB hugepages and{' '}
                      <strong>PASID (Process Address Space ID</strong>: 20-bit TLP prefix tagging each process&apos;s
                      page table) essential!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.15rem' }}>
                      PCIe ATS &amp; PRI: Shared Virtual Addressing (SVA)
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <strong>ATS (Address Translation Services)</strong> lets a GPU/NIC cache translations in its own
                      on-card <strong>ATC (Address Translation Cache)</strong> and issue pre-translated TLPs (
                      <code>AT=10</code>). <strong>PRI (Page Request Interface)</strong> lets devices send recoverable
                      PCIe page-fault requests to the OS so <strong>SVA (Shared Virtual Addressing)</strong> lets GPUs
                      share the CPU&apos;s exact virtual pointers without pinning!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['IOTLB', 'iommu=pt', 'strict unmap', 'ATS', 'ATC', 'PRI', 'PASID', 'SVA'],
          notes: (
            <>
              <p>
                Examine the four bars of the <code>MetricChart</code> from top to bottom to see the fundamental
                security-vs.-performance dilemma in virtualized I/O:
              </p>
              <ul>
                <li>
                  <strong>Bar 1 — Passthrough (iommu=pt, ~92 ns):</strong> The IOMMU is bypassed; devices use raw Host
                  Physical Addresses directly. Zero translation overhead, but completely unsafe for untrusted VMs.
                </li>
                <li>
                  <strong>Bar 2 — Strict 4 KiB VT-d/SMMU (~260 ns avg, 30–60% throughput loss):</strong> Dynamic
                  packet-by-packet <code>dma_map()</code>/<code>dma_unmap()</code> on 4 KiB pages thrashes the small
                  hardware <strong>IOTLB</strong> (~512 entries = only 2 MiB reach at 4 KiB!), and strict synchronous
                  IOTLB invalidation shootdowns stall every packet unmap! Inside a VM with a <strong>vIOMMU</strong>, a
                  nested 2D <code>gIOVA → gPA → HPA</code> walk can cost up to 24 memory accesses on a miss.
                </li>
                <li>
                  <strong>Bar 3 — VFIO + Pinned 2 MiB / 1 GiB Hugepages (~98 ns, 99.8% IOTLB hit):</strong> By pinning
                  hugepages once at startup, each IOTLB entry covers 512× (or 262,144×) more RAM and dynamic unmap
                  shootdowns vanish—delivering near-passthrough speed <em>with</em> airtight VM isolation.
                </li>
                <li>
                  <strong>Bar 4 — PCIe ATS + PRI + PASID (~104 ns ATC hit):</strong> GPUs and SmartNICs scale beyond
                  tiny Root Complex IOTLBs by caching translations locally in an on-card <strong>ATC (Address
                  Translation Cache)</strong> via <strong>ATS</strong>, tagging requests per process with a 20-bit{' '}
                  <strong>PASID</strong>, and faulting in unpinned memory on demand via <strong>PRI</strong> for true{' '}
                  <strong>SVA (Shared Virtual Addressing)</strong>.
                </li>
              </ul>
              <p>
                <strong>ATS Security Caveat:</strong> Because an ATS device stamps its own TLPs as{' '}
                <code>AT=10 (Translated)</code>, the IOMMU trusts the device&apos;s ATC! Never enable ATS for untrusted
                external peripherals—only verified internal/datacenter GPUs and SmartNICs.
              </p>
            </>
          ),
        },
        {
          id: 'ddio-iommu-ats-check',
          title: 'Retrieval Check: DDIO Thrashing, ACS & IOTLB Performance',
          subtitle: 'Diagnose why 100GbE VFIO drops packets with strict 4 KiB IOMMU or fails isolation without ACS.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 100GbE packet processor inside a secure multi-tenant VM switches from iommu=pt to strict VT-d using dynamic 4 KiB dma_map/unmap calls, causing throughput to plummet 45%, while another host cannot isolate an SR-IOV NIC into its own VFIO group."
              prompt="What causes the 45% throughput drop under strict 4 KiB VT-d, and why do two PCIe devices get stuck in the same /sys/kernel/iommu_groups/N?"
              options={[
                {
                  id: 'a',
                  label: '4 KiB scatter-gather rings thrash the small IOTLB and trigger synchronous IOTLB invalidation shootdowns on every unmap (fixed by pinning 2 MiB hugepages); devices share an IOMMU group when PCIe ACS is missing/disabled on the switch, allowing unmonitored P2P TLPs',
                  detail: 'Pinned 2 MiB hugepages eliminate per-packet dma_unmap() shootdowns and boost IOTLB reach 512×, while ACS forces P2P TLPs through the Root Complex IOMMU',
                },
                {
                  id: 'b',
                  label: 'Strict VT-d disables Intel DDIO LLC injection; ACS merges two PCIe devices to increase MSI-X vector count',
                  detail: 'VT-d still works with DDIO, and ACS splits (not merges) IOMMU groups',
                },
                {
                  id: 'c',
                  label: 'PCIe PRI blocks all 4 KiB transfers; iommu=pt encrypts every TLP header',
                  detail: 'PRI handles recoverable page faults for SVA, and iommu=pt bypasses translation rather than encrypting',
                },
                {
                  id: 'd',
                  label: 'AMBA CHI forces non-coherent dma_sync_single_for_cpu() on x86; ACS disables MSI-X interrupts',
                  detail: 'x86 uses coherent PCIe/DDIO, not non-coherent sync calls, and ACS governs P2P routing rather than disabling MSI-X',
                },
              ]}
              correctId="a"
              explanation="Dynamic 4 KiB dma_map/unmap under strict IOMMU mode overwhelms both the hardware IOTLB and the IOMMU command queue with synchronous IOTLB invalidations; pinning static 2 MiB/1 GiB hugepages via VFIO keeps translations static and increases IOTLB reach 512×. Meanwhile, if a PCIe switch lacks Access Control Services (ACS), downstream ports can route P2P TLPs directly without hitting the IOMMU, forcing the kernel to lump both devices into a single /sys/kernel/iommu_groups/N."
            />
          ),
          terms: ['IOTLB shootdown', 'VFIO hugepages', 'PCIe ACS', 'iommu_groups'],
          notes: (
            <>
              <p>
                Option <strong>(a)</strong> diagnoses both symptoms directly from hardware mechanics. First, dynamic 4 KiB
                <code>dma_map/unmap</code> under strict VT-d crushes the small ~512-entry IOTLB (only 2 MiB coverage at
                4 KiB!) and triggers synchronous IOTLB invalidation shootdowns on every unmap; switching VFIO/DPDK rings
                to statically pinned 2 MiB or 1 GiB hugepages boosts IOTLB reach 512×+ and eliminates dynamic unmaps.
                Second, when a PCIe switch lacks <strong>ACS (Access Control Services)</strong>, peer-to-peer TLPs can
                shortcut between switch ports without traversing the Root Complex IOMMU—so Linux forces both devices
                into one shared <code>/sys/kernel/iommu_groups/N</code> (inspectable via{' '}
                <code>find /sys/kernel/iommu_groups/ -type l | sort</code>).
              </p>
              <p>
                Why the distractors fail: <strong>(b)</strong> wrongly claims VT-d disables DDIO and inverts ACS group
                splitting; <strong>(c)</strong> misstates PRI and <code>iommu=pt</code>; <strong>(d)</strong> confuses
                ARM non-coherent sync calls with x86 and misstates ACS.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
