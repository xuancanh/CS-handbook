import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { MathFormula } from '@/primitives';

function PopekGoldbergAndVtxSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Popek-Goldberg instruction set containment diagram comparing x86-32 unprivileged sensitive leaks against Intel VT-x and AMD-V VMX root and non-root hardware virtualization"
    >
      <defs>
        <marker id="virtArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left Panel: Popek-Goldberg Condition */}
      <rect x="12" y="10" width="388" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="30" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--text)">
        Popek &amp; Goldberg (1974): Sensitive ⊆ Privileged
      </text>

      {/* Privileged circle */}
      <ellipse cx="222" cy="116" rx="134" ry="70" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="256" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Privileged Instructions
      </text>
      <text x="256" y="84" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        (Trap #GP if run in Ring 3)
      </text>
      <text x="258" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        HLT, LGDT, LIDT, MOV CR3
      </text>

      {/* Sensitive circle overlapping outside on x86-32 */}
      <ellipse cx="152" cy="134" rx="116" ry="52" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="165" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Sensitive Instructions
      </text>
      <text x="165" y="144" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        (Read/change VM control/mode)
      </text>

      {/* x86-32 Violation callout */}
      <rect x="24" y="162" width="174" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="111" y="179" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--danger)">
        x86-32 Gap (17 Instructions)
      </text>
      <text x="111" y="194" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SGDT, SIDT, SLDT, SMSW, POPF
      </text>
      <text x="111" y="205" textAnchor="middle" fontSize="8" fill="var(--danger)">
        Fail/read silently in Ring 3 (no trap!)
      </text>

      {/* Right Panel: VT-x / AMD-V Hardware Orthogonality */}
      <rect x="418" y="10" width="390" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="30" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--text)">
        Intel VT-x / AMD-V: Orthogonal VMX Modes
      </text>

      {/* Non-Root Box */}
      <rect x="434" y="48" width="166" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="517" y="66" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--purple)">
        VMX Non-Root (Guest)
      </text>
      <rect x="448" y="76" width="138" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="517" y="94" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Ring 3: Guest Apps
      </text>
      <rect x="448" y="112" width="138" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="517" y="126" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Ring 0: Guest OS
      </text>
      <text x="517" y="138" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        unmodified kernel!
      </text>

      {/* Root Box */}
      <rect x="634" y="48" width="160" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="714" y="66" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        VMX Root (VMM)
      </text>
      <rect x="646" y="78" width="136" height="64" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="714" y="98" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        KVM / Hypervisor
      </text>
      <text x="714" y="113" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        VMCS / VMCB state
      </text>
      <text x="714" y="128" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        VPID / ASID TLB tags
      </text>

      {/* Arrows */}
      <path d="M 600 84 L 634 84" fill="none" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#virtArrow)" />
      <text x="617" y="78" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">VMExit</text>
      <path d="M 634 126 L 600 126" fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#virtArrow)" />
      <text x="617" y="140" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">VMEntry</text>

      <rect x="434" y="164" width="360" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="614" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        SLAT (EPT / NPT): 2D Guest VA → Guest PA → Host PA
      </text>
      <text x="614" y="198" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Worst-case 4-level TLB miss: 4×(4+1) + 4 = 24 walk accesses
      </text>
    </svg>
  );
}

function IoDmaIommuSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="PCIe device DMA and MMIO datapath passing through IOMMU translation and IOTLB before coherent DDIO injection into LLC or DRAM"
    >
      <defs>
        <marker id="ioArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* CPU + LLC + DRAM */}
      <rect x="14" y="12" width="236" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="132" y="32" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--text)">
        Host Socket &amp; Coherent Memory
      </text>

      <rect x="28" y="44" width="208" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="132" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        CPU Cores + Local/IO-APIC
      </text>
      <text x="132" y="79" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MMIO (UC/WC) · MSI-X IRQ vector
      </text>

      <rect x="28" y="102" width="208" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="132" y="121" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Shared LLC (Intel DDIO)
      </text>
      <text x="132" y="137" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Coherent DMA injects Rx lines into L3
      </text>

      <rect x="28" y="164" width="208" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="132" y="187" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Host DRAM (Physical Pages)
      </text>

      {/* IOMMU Block */}
      <rect x="292" y="28" width="218" height="170" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="401" y="50" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--purple)">
        IOMMU (VT-d / AMD-Vi / SMMU)
      </text>
      <text x="401" y="66" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Keyed by PCIe BDF (Bus:Dev.Fn)
      </text>

      <rect x="308" y="78" width="186" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="401" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        IOTLB + IOVA Page Tables
      </text>
      <text x="401" y="111" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        IOVA → HPA (+ R/W isolate)
      </text>

      <rect x="308" y="132" width="186" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="401" y="150" textAnchor="middle" fontSize="9" fontWeight="750" fill="var(--danger)">
        Interrupt Remapping + Isolation
      </text>
      <text x="401" y="164" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Blocks rogue DMA outside VM GPA
      </text>
      <text x="401" y="176" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Enables safe VFIO / SR-IOV passthrough
      </text>

      {/* PCIe Endpoint */}
      <rect x="554" y="28" width="252" height="170" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="680" y="50" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--text)">
        PCIe Endpoint (NVMe / 400GbE NIC)
      </text>
      <rect x="570" y="64" width="220" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="680" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Submission / Completion Rings
      </text>
      <text x="680" y="98" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Lockless SQ/CQ + MMIO Doorbells
      </text>

      <rect x="570" y="122" width="220" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="680" y="140" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--warn)">
        PCIe TLP / DLLP Credit Flow
      </text>
      <text x="680" y="155" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Posted MemWr (DMA) · Non-Posted Rd
      </text>
      <text x="680" y="170" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MSI-X = Posted MemWr to LAPIC addr
      </text>

      {/* Connecting Arrows */}
      <path d="M 554 96 L 510 96" fill="none" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#ioArrow)" />
      <text x="532" y="89" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)">DMA TLP</text>
      <path d="M 292 126 L 250 126" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ioArrow)" />
      <text x="271" y="119" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">HPA</text>
      <path d="M 250 66 L 554 66" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#ioArrow)" />
      <text x="401" y="20" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">
        CPU MMIO Doorbell Write (UC) → Endpoint
      </text>
    </svg>
  );
}

export const ioAndVirtualizationTopic: Topic = {
  id: 'io-and-virtualization',
  number: '10.4',
  title: 'Hardware Virtualization & I/O Isolation (Cross-Chapter Bridge)',
  summary:
    'Architectural summary linking silicon virtualization (Popek–Goldberg, VT-x/AMD-V, 2D SLAT) to Operating Systems Ch. 9 and peripheral I/O / PCIe / DMA / IOMMU isolation to Computer Architecture Ch. 8.',
  status: 'ready',
  sections: [
    {
      id: 'popek-goldberg-and-slat',
      number: '10.4.1',
      title: 'Hardware Virtualization & 2D SLAT Summary (Bridge to OS Ch. 9)',
      depth: 'internals',
      summary:
        'Concise architectural synthesis of Popek–Goldberg (Sensitive ⊆ Privileged), VT-x/AMD-V root/non-root modes, and 24-access 2D SLAT walks — bridging to Operating Systems Ch. 9 for full hypervisor internals.',
      prerequisites: [
        'Arch Ch. 6 (Virtual Memory & 4-Level Page-Table Walks)',
        'Arch Ch. 10.1 (Cross-VM Side-Channel Isolation Boundaries)',
      ],
      terms: [
        'Popek–Goldberg theorem',
        'VMX root/non-root',
        'VMCS',
        'SLAT / EPT / NPT',
        'VPID / ASID',
        'SR-IOV',
      ],
      slides: [
        {
          id: 'popek-goldberg-virtualization-theorem',
          title: 'Silicon Virtualization Bridge: Popek–Goldberg, VT-x & 2D SLAT',
          subtitle: 'How CPU hardware extensions close x86-32 trap-and-emulate gaps and accelerate guest OS address translation.',
          tag: 'Virtualization Bridge',
          takeaway: 'Hardware VMX modes (VT-x/AMD-V) isolate guest Ring 0 natively, while SLAT (EPT/NPT) adds a 2D walk (up to 24 accesses on 4-level paging) that requires 2 MiB hugepages and VPID/ASID tags.',
          visual: <PopekGoldbergAndVtxSvg />,
          terms: ['Popek–Goldberg', 'Sensitive ⊆ Privileged', 'VMCS', 'SLAT / EPT', 'VPID / ASID'],
          notes: (
            <>
              <p>
                Under the <strong>Popek–Goldberg Theorem (1974)</strong>, classical trap-and-emulate virtualization works
                iff <MathFormula tex="\text{Sensitive} \subseteq \text{Privileged}" />. Classic x86-32 violated this
                with 17 unprivileged sensitive instructions (<code>SGDT</code>, <code>SIDT</code>, <code>POPF</code>),
                motivating <strong>Intel VT-x / AMD-V</strong> orthogonal <em>VMX Root</em> vs. <em>VMX Non-Root</em>{' '}
                modes, <strong>VMCS/VMCB</strong> state switching, and <strong>VPID/ASID</strong> TLB tags.
              </p>
              <p>
                For memory virtualization, <strong>SLAT (EPT/NPT)</strong> translates Guest Virtual → Guest Physical →
                Host Physical addresses in hardware — turning a worst-case 4-level TLB miss into{' '}
                <MathFormula tex="4 \times (4 + 1) + 4 = 24" /> memory accesses unless collapsed by{' '}
                <strong>2 MiB / 1 GiB huge pages</strong> and hardware Page-Walk Caches.
              </p>
              <Callout kind="invariant" title="Full Hypervisor Deep Dive → Operating Systems Ch. 9">
                See <strong>Operating Systems Ch. 9 (Hardware Virtualization &amp; Hypervisor Internals —{' '}
                <code>11-virtualization-hypervisors-internals</code>)</strong> for full coverage of KVM{' '}
                <code>VMCS</code>/<code>VMExit</code> handling, Shadow Page Tables vs. EPT, <code>virtio</code>{' '}
                paravirtualized rings, Firecracker microVM snapshots, and live VM migration!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Formal Requirements for Virtualizable Third Generation Architectures',
              authors: 'Gerald J. Popek and Robert P. Goldberg',
              venue: 'Communications of the ACM (CACM)',
              year: 1974,
            },
          ],
        },
      ],
    },
    {
      id: 'io-dma-and-iommu',
      number: '10.4.2',
      title: 'I/O Fabrics, Coherent DDIO & IOMMU Isolation (Bridge to Arch Ch. 8)',
      depth: 'internals',
      summary:
        'Architectural summary of how MMIO, MSI-X, Intel DDIO, and IOMMU (VT-d/AMD-Vi/SMMU) interact with CPU caches and VM isolation — bridging to Computer Architecture Ch. 8.',
      prerequisites: [
        'Arch Ch. 8 (I/O Architecture, PCIe/CXL/AXI, Interrupts & DMA/IOMMU)',
        'Section 10.4.1 (Hardware Virtualization & SLAT)',
      ],
      terms: [
        'MMIO',
        'MSI-X',
        'Intel DDIO',
        'IOMMU / VT-d / SMMU',
        'IOTLB',
        'VFIO',
      ],
      slides: [
        {
          id: 'io-mmio-interrupts-and-pcie',
          title: 'I/O Subsystem & IOMMU Bridge: Linking CPU Caches, DDIO & VM Isolation',
          subtitle: 'How peripheral DMA, DDIO LLC injection, and IOMMU BDF translation integrate with the host silicon covered in Ch. 10.',
          tag: 'I/O & IOMMU Bridge',
          takeaway: 'PCIe endpoints share host LLC via Intel DDIO (risking Leaky DMA contention unless partitioned with CAT) and must be fenced by IOMMU IOVA/IRT tables + PCIe ACS for safe VFIO passthrough.',
          visual: <IoDmaIommuSvg />,
          terms: ['MMIO', 'MSI-X', 'Intel DDIO', 'IOMMU', 'IOTLB', 'VFIO', 'PCIe ACS'],
          notes: (
            <>
              <p>
                From the CPU microarchitecture perspective of Chapter 10, peripheral I/O intersects directly with shared
                LLC side channels and Top-Down TMA stalls: <strong>Intel DDIO</strong> injects coherent NIC Rx DMA
                straight into ~2 LLC ways (cutting latency to ~15 ns, but risking <em>&ldquo;Leaky DMA&rdquo;</em> cache
                thrashing unless isolated via Intel CAT from Section 10.1.2), while <strong>IOMMU (VT-d / AMD-Vi /
                SMMU)</strong> + <strong>PCIe ACS</strong> enforce per-BDF memory and MSI-X interrupt isolation for
                untrusted VMs and <code>vfio-pci</code> passthrough.
              </p>
              <Callout kind="invariant" title="Complete 6-Stage I/O Deep Dive → Computer Architecture Ch. 8">
                The full treatment of I/O hardware lives in <strong>Computer Architecture Ch. 8 (I/O Architecture,
                High-Speed Fabrics, Interrupt Routing &amp; DMA/IOMMU — <code>11-io-pcie-cxl-dma-iommu</code>)</strong>,
                covering AMBA AXI/CHI, <code>dma_wmb()</code> posted-write invariants, PCIe TLP/DLLP credits,
                APIC/GICv3/MSI-X, DDIO Leaky DMA, ATS/PRI, PCIe 6.0 PAM4 Flits, CXL 3.x, UALink,{' '}
                <code>lspci -vvv</code>/<code>ethtool -C</code> forensics, and the interactive{' '}
                <code>PciDmaIommuLab</code>! (Hypervisor VFIO/SR-IOV VM passthrough mechanics live in{' '}
                <strong>Operating Systems Ch. 9</strong>.)
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
