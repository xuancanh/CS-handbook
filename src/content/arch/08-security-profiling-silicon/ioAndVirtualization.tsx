import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';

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
                Walk through both panels of the diagram above to connect CPU privilege rings (Ch. 1–4) and page-table
                walks (Ch. 6) to cloud hypervisors:
              </p>
              <ul>
                <li>
                  <strong>Left Panel — Popek &amp; Goldberg (1974):</strong> Classical trap-and-emulate virtualization
                  requires every <em>Sensitive</em> instruction (any opcode that reads or changes machine mode, like
                  interrupt enable or descriptor tables) to be a subset of <em>Privileged</em> instructions (opcodes that
                  trap <code>#GP</code> when executed outside Ring 0). Classic x86-32 broke this with 17 unprivileged
                  sensitive instructions (<code>SGDT</code>, <code>SIDT</code>, <code>SLDT</code>, <code>SMSW</code>,{' '}
                  <code>POPF</code>) that failed or leaked host state silently in Ring 3 instead of trapping!
                </li>
                <li>
                  <strong>Right Panel — Intel VT-x / AMD-V &amp; 2D SLAT:</strong> Instead of forcing binary translation,
                  modern silicon adds an orthogonal CPU axis: <strong>VMX Root</strong> (host KVM/hypervisor using a{' '}
                  <code>VMCS</code>/<code>VMCB</code> control block) vs. <strong>VMX Non-Root</strong> (unmodified guest
                  OS running at its own Ring 0/3). Transitions (<code>VMExit</code> / <code>VMEntry</code>) save/restore
                  guest state, while <strong>VPID/ASID</strong> tags keep TLB entries separated across VMs without
                  flushing on every VM switch.
                </li>
                <li>
                  <strong>Why 2D SLAT Explodes TLB Misses:</strong> With <strong>SLAT</strong> (Extended Page Tables{' '}
                  <code>EPT</code> on Intel, Nested Page Tables <code>NPT</code> on AMD), each of the 4 guest page-table
                  levels plus the final guest data address is a Guest Physical Address (<code>gPA</code>) that must walk a
                  4-level host table — costing <MathFormula tex="4 \times (4 + 1) + 4 = 24" /> DRAM accesses on a cold TLB
                  miss unless collapsed with <strong>2 MiB / 1 GiB huge pages</strong>!
                </li>
              </ul>
              <Callout kind="invariant" title="Inline Synthesis + Operating Systems Ch. 9 Cross-Reference">
                In a real Linux KVM hypervisor, <code>VMCS</code> holds guest/host register state plus exit reasons,{' '}
                <code>EPT</code> replaces software Shadow Page Tables, and <code>virtio</code> rings share guest memory
                with QEMU/vhost without costly MMIO traps. For full kernel hypervisor internals (Firecracker snapshots,
                live pre-copy migration, and Shadow Paging vs. EPT), also explore{' '}
                <strong>Operating Systems Ch. 9 (<code>11-virtualization-hypervisors-internals</code>)</strong>.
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
        {
          id: 'virtualization-slat-check',
          title: 'Retrieval Check: Popek–Goldberg & 2D SLAT Walk Amplification',
          subtitle: 'Verify why x86-32 failed classic virtualization and how 2D EPT/NPT walks amplify TLB misses.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A cloud database runs inside a KVM VM using standard 4 KiB pages on both the guest OS (4-level paging) and host EPT (4-level SLAT). On a cold TLB miss, the hardware page-table walker resolves a Guest Virtual Address (gVA) to a Host Physical Address (hPA)."
              prompt="How many memory accesses does the worst-case cold 2D TLB miss perform (assuming no Page-Walk Cache hits), and how do 2 MiB huge pages + VPID mitigate virtualization overhead?"
              options={[
                {
                  id: 'a',
                  label: '8 accesses (4 guest + 4 host); VPID disables EPT completely',
                  detail: 'Each of the 4 guest levels is itself a gPA that requires a 4-level host EPT walk, plus 4 host steps for the final gPA',
                },
                {
                  id: 'b',
                  label: '24 memory accesses (4 × (4 + 1) + 4); 2 MiB huge pages eliminate level-1 leaves and multiply TLB reach 512×, while VPID tags TLB entries across VMExit/VMEntry',
                  detail: 'Collapsing 4-level walks + tagging TLB entries with VPID/ASID avoids flushing the TLB on every hypervisor trap',
                },
                {
                  id: 'c',
                  label: '4 accesses total because Intel VT-x lets VMX Non-Root bypass page tables',
                  detail: 'Non-Root mode still uses both guest paging and host EPT/NPT',
                },
                {
                  id: 'd',
                  label: '16 accesses; Popek–Goldberg guarantees zero VMExits on x86-32',
                  detail: 'x86-32 violated Popek–Goldberg with 17 unprivileged sensitive instructions like SGDT and POPF',
                },
              ]}
              correctId="b"
              explanation="Every step of the 4-level guest page walk reads a Guest Physical Address (gPA) that requires a 4-level host EPT walk (4+1 = 5 accesses per level × 4 levels = 20), plus 4 EPT accesses to translate the final leaf gPA → hPA = 24 accesses! Using 2 MiB huge pages (in host EPT and/or guest) cuts walk depth and expands TLB reach by 512×, while VPID/ASID tags preserve TLB entries across VMExit/VMEntry."
            />
          ),
          terms: ['SLAT', 'EPT', '2D page walk', '2 MiB huge pages', 'VPID'],
          notes: (
            <p>
              Always keep the <MathFormula tex="(g + 1)(h + 1) - 1" /> formula in mind (for 4-level guest + 4-level
              host: <MathFormula tex="5 \times 5 - 1 = 24" /> accesses; with 5-level paging on both,{' '}
              <MathFormula tex="6 \times 6 - 1 = 35" />!). That 6× walk amplification is why backing VM guest memory
              with 2 MiB or 1 GiB huge pages is one of the highest-impact hypervisor optimizations in production.
            </p>
          ),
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
                Trace the diagram from right to left to see how peripheral I/O ties directly into the CPU caches, side
                channels, and Top-Down TMA metrics of Chapter 10:
              </p>
              <ol>
                <li>
                  <strong>Endpoint → IOMMU (Center):</strong> Every DMA memory read/write Transaction Layer Packet (TLP)
                  carries the device&apos;s hardware <strong>BDF</strong> (Bus:Device.Function). The{' '}
                  <strong>IOMMU</strong> (Intel VT-d / AMD-Vi / ARM SMMU) caches translations in its{' '}
                  <strong>IOTLB</strong>, translating the device&apos;s I/O Virtual Address (<code>IOVA</code>) into an
                  authorized Host Physical Address (<code>HPA</code>) and validating <code>MSI-X</code> interrupt writes
                  through its Interrupt Remapping Table (<code>IRT</code>) — blocking rogue DMA or forged interrupts!
                </li>
                <li>
                  <strong>IOMMU → Shared LLC via Intel DDIO (Left):</strong> Instead of dumping incoming 100GbE/400GbE
                  packets straight to slow DRAM (~90 ns), <strong>Intel DDIO</strong> allocates coherent DMA writes into
                  ~2 ways of the shared Last-Level Cache (L3, ~15 ns) so the CPU reads packets directly from cache.
                </li>
                <li>
                  <strong>Microarchitectural Coupling to Ch. 10:</strong> High-rate bursts can spill past DDIO&apos;s 2
                  ways (<em>&ldquo;Leaky DMA&rdquo;</em>), evicting victim tenant cache lines and polluting LLC unless
                  partitioned with <strong>Intel CAT</strong> (Section 10.1.2) — showing up directly as elevated{' '}
                  <code>Backend Bound → Memory Bound</code> slots in TMA (Section 10.2)!
                </li>
              </ol>
              <Callout kind="invariant" title="Inline Synthesis + Computer Architecture Ch. 8 Reference">
                In production Linux systems, <code>vfio-pci</code> binds dedicated NICs/GPUs safely into VMs by pairing
                IOMMU page tables with <strong>PCIe ACS</strong> (Access Control Services) on switches so peer-to-peer
                TLPs cannot bypass the Root Complex. Every low-level wire detail (AMBA AXI/CHI, <code>dma_wmb()</code>{' '}
                ordering, PCIe 6.0 PAM4 Flits, CXL 3.x, and <code>lspci</code>/<code>ethtool</code> forensics) is
                covered in full in <strong>Chapter 8 (<code>11-io-pcie-cxl-dma-iommu</code>)</strong>.
              </Callout>
            </>
          ),
        },
        {
          id: 'io-ddio-iommu-bridge-check',
          title: 'Retrieval Check: DDIO Cache Contention & VM Passthrough Isolation',
          subtitle: 'Apply Chapter 8 I/O isolation and Chapter 10 LLC/TMA concepts together on a multi-tenant cloud host.',
          tag: 'Retrieval Check',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CheckQuestion
                scenario="A cloud host runs a latency-sensitive Redis VM alongside a 400GbE SR-IOV VFIO passthrough workload on another VM. Redis p99 latency spikes alongside LLC misses (TMA Backend Bound), while security audits also flag that two SR-IOV devices sit behind a PCIe switch with ACS disabled."
                prompt="Which two hardware/configuration actions fix (1) the LLC thrashing and (2) the VFIO isolation boundary?"
                options={[
                  {
                    id: 'a',
                    label: '(1) Disable Intel CAT; (2) turn off the IOMMU IOTLB so VFIO uses raw physical RAM',
                    detail: 'Disabling CAT worsens LLC sharing and disabling IOMMU exposes all host DRAM to rogue DMA',
                  },
                  {
                    id: 'b',
                    label: '(1) Partition LLC ways using Intel CAT (isolating DDIO ways from Redis) and tune DDIO/ring sizes; (2) enable PCIe ACS on the switch so devices enter separate IOMMU groups with strict IOTLB + IRT enforcement',
                    detail: 'CAT stops Leaky DMA from evicting Redis cache lines, while PCIe ACS forces all P2P traffic through the IOMMU',
                  },
                  {
                    id: 'c',
                    label: '(1) Map Redis memory as Uncacheable (UC) MMIO; (2) switch MSI-X back to shared IO-APIC pins',
                    detail: 'UC destroys Redis DRAM latency and IO-APIC pins reintroduce cross-core contention',
                  },
                  {
                    id: 'd',
                    label: '(1) Enable SMT Hyper-Threading; (2) use 4 KiB pages for all DPDK DMA rings',
                    detail: 'SMT adds execution-port contention and 4 KiB DMA rings thrash the IOTLB',
                  },
                ]}
                correctId="b"
                explanation="High-rate 400GbE DMA bursts overflow Intel DDIO's default LLC ways ('Leaky DMA'), evicting Redis lines and elevating Backend Memory Bound slots; partitioning LLC ways with Intel CAT contains DDIO eviction blast radius. Simultaneously, PCIe Access Control Services (ACS) must be enabled on intermediate switches so peer-to-peer TLPs are forced upstream through the IOMMU and each device gets an isolated iommu_group."
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.15rem' }}>
                    Chapter 10 Capstone Takeaway
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Side channels, TMA pipeline profiling, chiplet/CXL scaling, and VT-x/IOMMU isolation form one
                    coupled hardware–software system — leading directly into <strong>Chapter 11 (Power, Thermal &amp;
                    Heterogeneous SoCs)</strong>, <strong>Chapter 12 (AI &amp; Quantum)</strong>, and{' '}
                    <strong>Chapter 13 (Silicon Memory Safety &amp; Confidential Compute)</strong>.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Intel DDIO', 'Leaky DMA', 'Intel CAT', 'PCIe ACS', 'IOMMU', 'VFIO'],
          notes: (
            <p>
              This synthesis ties Chapters 6, 8, and 10 together cleanly: cache associativity (Ch. 6) + I/O DMA
              injection (Ch. 8) + CAT/TMA diagnostics (Ch. 10) explain real multi-tenant tail-latency outages in
              production clouds.
            </p>
          ),
        },
      ],
    },
  ],
};
