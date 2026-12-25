import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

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
  number: '8.4',
  title: 'Hardware Virtualization, I/O Architecture & IOMMU Isolation',
  summary:
    'Formal Popek–Goldberg virtualization criteria, why x86-32 failed trap-and-emulate, VT-x/AMD-V and 24-access 2D SLAT page walks, MMIO vs. PIO, MSI-X, PCIe credits, coherent DDIO DMA, and IOMMU hardware isolation.',
  status: 'ready',
  sections: [
    {
      id: 'popek-goldberg-and-slat',
      number: '8.4.1',
      title: 'Popek–Goldberg Virtualization & 2D Nested Page Walks (SLAT)',
      depth: 'internals',
      summary:
        'Classical trap-and-emulate requirements (Sensitive subseteq Privileged), x86-32 violations, hardware VMX root/non-root modes, VPID/ASID, SR-IOV, and the 24-access 2D SLAT TLB miss derivation.',
      prerequisites: [
        'Arch Ch. 5 (Virtual Memory & 4-Level Page-Table Walks)',
        'Arch Ch. 8.1 (Cross-VM Isolation Boundaries)',
      ],
      terms: [
        'Popek–Goldberg theorem',
        'trap-and-emulate',
        'VMX root/non-root',
        'VMCS',
        'SLAT / EPT / NPT',
        'VPID / ASID',
        'SR-IOV',
      ],
      slides: [
        {
          id: 'popek-goldberg-virtualization-theorem',
          title: 'Popek–Goldberg Theorem (1974) & Hardware-Assisted Virtualization',
          subtitle: 'Formal conditions under which a hypervisor can run unmodified guest OS kernels at near-native speed.',
          tag: 'Virtualization Theory',
          takeaway: 'Classical trap-and-emulate works iff Sensitive ⊆ Privileged; x86-32 broke this with 17 sensitive unprivileged instructions, motivating VT-x/AMD-V root/non-root modes.',
          visual: <PopekGoldbergAndVtxSvg />,
          terms: ['Popek–Goldberg', 'Sensitive ⊆ Privileged', 'x86-32', 'VMCS', 'VPID', 'SR-IOV'],
          notes: (
            <>
              <p>
                In 1974, Gerald Popek and Robert Goldberg established three formal requirements for a Virtual Machine
                Monitor (VMM): <strong>Equivalence</strong> (program behavior matches bare metal),{' '}
                <strong>Resource Control</strong> (VMM retains full ownership of physical hardware), and{' '}
                <strong>Efficiency</strong> (a statistically dominant subset of instructions executes directly on the
                CPU without VMM intervention).
              </p>
              <p>
                <strong>Popek–Goldberg Theorem:</strong> Partition privileged-state instructions into{' '}
                <em>Privileged</em> (trap when executed outside supervisor mode), <em>Control-Sensitive</em> (attempt
                to change system configuration or mode), and <em>Behavior-Sensitive</em> (behavior or output depends on
                configuration/mode). A conventional ISA is classically virtualizable via trap-and-emulate{' '}
                <strong>if and only if</strong>:
              </p>
              <MathFormula display tex="\text{Sensitive} \;=\; (\text{Control-Sensitive} \cup \text{Behavior-Sensitive}) \;\subseteq\; \text{Privileged}" />
              <p>
                <strong>Why x86-32 Violated Popek–Goldberg:</strong> Classic 32-bit x86 had <strong>17 sensitive
                unprivileged instructions</strong> (including <code>SGDT</code>, <code>SIDT</code>, <code>SLDT</code>,{' '}
                <code>SMSW</code>, and <code>POPF</code>). Running a guest OS in Ring 1/3 caused <code>POPF</code> to
                silently ignore the interrupt-enable flag (<code>IF</code>) and <code>SGDT</code> to leak the host
                descriptor table instead of trapping — forcing early VMware to use dynamic binary translation or
                paravirtualization (Xen).
              </p>
              <Callout kind="invariant" title="Intel VT-x & AMD-V (2005–2006): Hardware VMX Orthogonality">
                Intel VT-x and AMD-V add an orthogonal execution mode: <strong>VMX Root</strong> (host hypervisor) vs.{' '}
                <strong>VMX Non-Root</strong> (guest VM running its own unmodified Ring 0 kernel + Ring 3 apps). A
                hardware <strong>VMCS / VMCB</strong> (Virtual Machine Control Structure) tracks guest state and
                exit/entry bitmaps, <strong>VPID / ASID</strong> tags TLB entries per VM so VM Exits avoid flushing
                TLBs, and <strong>SR-IOV</strong> exposes physical NIC/NVMe hardware Virtual Functions directly to
                guests.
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
          id: 'vtx-2d-slat-walk-derivation',
          title: 'Worked Derivation: 2D Nested Page Walks (EPT / NPT / SLAT)',
          subtitle: 'Why a single TLB miss inside a virtualized guest multiplies into 24 memory accesses on 4-level paging.',
          tag: 'Worked Derivation',
          takeaway: 'Every level of a 4-level guest page table sits at a Guest Physical Address that requires its own 4-level host EPT walk, yielding 4×(4+1) + 4 = 24 translation accesses.',
          visual: (
            <Derivation
              title="Worst-Case 2D Nested Page Walk (4-Level Guest Page Table × 4-Level Host SLAT)"
              steps={[
                {
                  label: 'Guest Virtual Address (gVA) → Guest Physical Address (gPA)',
                  tex: '4\\text{ guest page-table levels: } \\text{gPML4} \\to \\text{gPDPT} \\to \\text{gPD} \\to \\text{gPT} \\to \\text{gPA}_{\\text{data}}',
                  note: 'Without virtualization, a 4-level TLB miss performs 4 page-table reads (+ 1 data read).',
                },
                {
                  label: 'Each guest table base is a gPA needing a 4-level Host EPT/NPT walk',
                  tex: '\\text{Per guest level: } 4\\text{ host EPT accesses (to resolve table gPA)} + 1\\text{ guest PTE read} = 5\\text{ accesses}',
                  note: 'Hardware must walk the host EPT (hPML4 → hPDPT → hPD → hPT) just to locate each guest page-table frame in host DRAM!',
                },
                {
                  label: 'Final Host EPT walk for the target guest data frame',
                  tex: '\\text{Data frame gPA}_{\\text{data}} \\xrightarrow{4\\text{ EPT reads}} \\text{hPA}_{\\text{data}}',
                  note: 'Once the guest PTE yields gPA_data, one more 4-level host EPT walk resolves the final Host Physical Address.',
                },
                {
                  label: 'Total worst-case translation memory accesses on a full TLB + PWC miss',
                  tex: 'N_{\\text{walk}} = 4 \\times (4 + 1) + 4 = 4 \\times 4 + 4 + 4 = 24\\text{ memory accesses}',
                  note: '24 translation accesses before even reading the target byte (25 total!). Backing both guest and host EPT with 2 MiB huge pages + hardware Page-Walk Caches (PWC) cuts this by 5–10×.',
                },
              ]}
            />
          ),
          terms: ['SLAT', 'EPT', 'NPT', '2D page walk', 'Page-Walk Cache', '2 MiB huge pages'],
          notes: (
            <p>
              With 5-level paging (<code>LA57</code>), worst-case 2D walks grow to{' '}
              <MathFormula tex="5 \times (5 + 1) + 5 = 35" /> memory accesses! In production hypervisors (KVM/QEMU),
              backing guest memory with <strong>2 MiB / 1 GiB EPT huge pages</strong> collapses host EPT depth from 4
              to 3 or 2 levels and keeps hardware Page-Walk Caches (PWCs) hot — cutting virtualization TLB overhead
              from &gt;15% down to ~1–2% on memory-intensive workloads.
            </p>
          ),
        },
        {
          id: 'virtualization-slat-check',
          title: 'Retrieval Check: Popek–Goldberg & 2D SLAT Overhead',
          subtitle: 'Diagnose why virtualized pointer-chasing workloads stall on TLB misses and how hardware fixes it.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A latency-sensitive graph database moves from bare metal into a 4-level-paged VM using 4 KiB guest pages and 4 KiB host EPT pages. Even with VT-x enabled (zero VM exits in the hot loop), dTLB walk cycles jump 5×."
              prompt="Which hardware mechanism explains the 5× walk inflation, and what eliminates most of it?"
              options={[
                {
                  id: 'a',
                  label: 'Popek–Goldberg 17 sensitive instructions trap on every pointer dereference',
                  detail: 'Ordinary memory loads are neither sensitive nor privileged and execute natively in VMX Non-Root',
                },
                {
                  id: 'b',
                  label: '2D SLAT page walks require up to 24 memory accesses per full TLB miss; back both guest and host EPT with 2 MiB/1 GiB huge pages',
                  detail: 'Huge pages expand TLB reach 512× and shorten EPT walk depth, slashing nested walk traffic',
                },
                {
                  id: 'c',
                  label: 'Disable VPID/ASID so every VM exit flushes the entire TLB for coherence',
                  detail: 'Flushing the TLB on VM exits increases miss rate and worsens page-walk stalls',
                },
                {
                  id: 'd',
                  label: 'Switch from VT-x to software dynamic binary translation',
                  detail: 'Binary translation adds instruction rewrite overhead and cannot avoid nested address translation',
                },
              ]}
              correctId="b"
              explanation="Even with zero VM exits, a full TLB miss under 4-level guest + 4-level host SLAT (EPT/NPT) performs 4 × (4 + 1) + 4 = 24 DRAM/cache accesses to translate one virtual address. Enabling 2 MiB/1 GiB huge pages in both guest and host EPT expands TLB reach 512× and collapses EPT walk depth."
            />
          ),
          terms: ['SLAT', 'EPT', '24-access walk', 'huge pages', 'VPID'],
          notes: (
            <p>
              Always audit huge-page alignment on both sides of the hypervisor: 4 KiB guest fragmentation inside a 2 MiB
              host page still incurs 4-level guest walks, whereas paired 2 MiB guest + 2 MiB EPT pages shrink walks
              dramatically.
            </p>
          ),
        },
      ],
    },
    {
      id: 'io-dma-and-iommu',
      number: '8.4.2',
      title: 'The I/O Subsystem, PCIe/NVMe DMA & IOMMU Hardware Isolation',
      depth: 'internals',
      summary:
        'Memory-Mapped I/O vs. Port I/O, APIC/GIC/MSI-X interrupts and coalescing, PCIe TLP/DLLP credits, NVMe ring queues, coherent DDIO vs. non-coherent DMA ordering, and IOMMU (VT-d/SMMU) peripheral isolation.',
      prerequisites: [
        'Arch Ch. 6 (Cache Coherence & Memory Ordering Barriers)',
        'Section 8.4.1 (Hardware Virtualization & Address Translation)',
      ],
      terms: [
        'MMIO',
        'Port I/O',
        'APIC / GIC',
        'MSI-X',
        'PCIe TLP / DLLP',
        'NVMe SQ/CQ',
        'Intel DDIO',
        'IOMMU / VT-d / SMMU',
        'IOTLB',
      ],
      slides: [
        {
          id: 'io-mmio-interrupts-and-pcie',
          title: 'I/O Interfaces, MSI-X Interrupts, PCIe Credits & NVMe Rings',
          subtitle: 'How CPUs command external devices via MMIO doorbells and receive lockless completions over packetized PCIe fabrics.',
          tag: 'I/O Architecture',
          takeaway: 'Modern I/O replaces legacy Port I/O and shared IRQ pins with uncacheable MMIO doorbells, credit-flowed PCIe TLPs, per-core MSI-X writes, and lockless NVMe SQ/CQ rings.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title">1. CPU ↔ Device Registers &amp; Interrupts</div>
                  <ul className="compact-list">
                    <li>
                      <strong>MMIO vs. Port I/O:</strong> Legacy x86 <code>IN</code>/<code>OUT</code> uses a separate
                      64 KiB I/O port space that serializes pipelines. Modern devices use{' '}
                      <strong>Memory-Mapped I/O (MMIO)</strong> mapped as Uncacheable (<code>UC</code>) or
                      Write-Combining (<code>WC</code>) so normal <code>MOV</code>/<code>STR</code> instructions hit
                      device registers (protected by standard PTE permissions).
                    </li>
                    <li>
                      <strong>APIC / GIC → MSI-X + Coalescing:</strong> Shared physical IRQ lines routed through legacy
                      8259/IO-APIC suffered IRQ storms and lock contention. <strong>MSI-X</strong> turns an interrupt
                      into a <em>posted PCIe Memory Write</em> targeting the Local APIC / ARM GICv3 redistributor —
                      giving each core its own lockless queue vector (up to 2,048/device), paired with{' '}
                      <strong>interrupt coalescing</strong> / Linux NAPI polling under high load.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title">2. PCIe Fabric Credits &amp; NVMe Ring Queues</div>
                  <ul className="compact-list">
                    <li>
                      <strong>PCIe TLP / DLLP Flow Control:</strong> PCIe splits packets into{' '}
                      <strong>Transaction Layer Packets (TLPs)</strong> (MemRd, MemWr, Completion) and{' '}
                      <strong>Data Link Layer Packets (DLLPs)</strong> (Ack/Nak retries + credit updates). Receivers
                      advertise buffer credits per virtual channel so senders never overflow buffers.
                    </li>
                    <li>
                      <strong>NVMe Hardware Rings:</strong> Unlike SATA AHCI’s single locked command queue (depth 32),
                      NVMe scales to 64K Submission/Completion Queue (<code>SQ</code>/<code>CQ</code>) ring pairs in
                      host RAM (depth 64K each): CPU writes descriptors, rings a 4 B MMIO doorbell, and SSD DMAs data
                      + completion entries directly to the core’s queue.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['MMIO', 'Port I/O', 'MSI-X', 'APIC', 'GIC', 'PCIe TLP', 'DLLP credits', 'NVMe SQ/CQ'],
          notes: (
            <p>
              Notice the ordering trap with posted PCIe writes: an MMIO write from the CPU (or a DMA write from a
              device) can sit buffered in PCIe root-complex queues. Reading back a status MMIO register forces a{' '}
              <em>non-posted</em> PCIe Read Completion, flushing all prior posted writes in the same direction (a
              classic device-driver barrier idiom).
            </p>
          ),
        },
        {
          id: 'dma-ddio-and-iommu-isolation',
          title: 'Coherent DMA (DDIO) vs. Non-Coherent DMA & IOMMU Isolation',
          subtitle: 'Why raw peripheral DMA bypasses CPU MMUs — and how IOMMU/IOTLB hardware enforces memory safety for NICs, GPUs, and VMs.',
          tag: 'DMA & IOMMU',
          takeaway: 'Without an IOMMU, any PCIe device can read/overwrite arbitrary physical RAM; VT-d/SMMU translates device IOVAs per PCIe BDF, while DDIO injects coherent DMA straight into LLC.',
          visual: <IoDmaIommuSvg />,
          terms: ['DMA', 'Intel DDIO', 'IOMMU', 'VT-d', 'AMD-Vi', 'ARM SMMU', 'IOVA', 'IOTLB', 'VFIO'],
          notes: (
            <>
              <ul>
                <li>
                  <strong>Coherent DMA (Intel DDIO) vs. Non-Coherent DMA:</strong> On x86 servers,{' '}
                  <strong>Intel Data Direct I/O (DDIO)</strong> makes PCIe DMA cache-coherent and injects incoming
                  NIC packet writes directly into a small subset of LLC (L3) ways — bypassing DRAM so the core reads
                  packets straight from L3 (~15 ns vs. ~90 ns). (On non-coherent ARM/embedded SoCs, OS drivers must
                  explicitly flush/invalidate D-cache lines and issue <code>dma_wmb()</code>/<code>dma_rmb()</code>{' '}
                  around descriptor ownership bits.)
                </li>
                <li>
                  <strong>The Raw DMA Security Hole &amp; IOMMU Fix:</strong> Raw physical DMA bypasses the CPU’s MMU
                  completely — a compromised Thunderbolt/PCIe card could read kernel keys from any physical address.
                  An <strong>IOMMU</strong> (<code>Intel VT-d</code>, <code>AMD-Vi</code>, <code>ARM SMMU</code>)
                  interposes at the PCIe root complex, indexing Context/Device tables by the TLP’s{' '}
                  <strong>Bus:Device.Function (BDF)</strong> Requester ID and translating{' '}
                  <strong>I/O Virtual Addresses (IOVAs)</strong> via an <strong>IOTLB</strong> into authorized Host
                  Physical Addresses with R/W permissions and interrupt remapping.
                </li>
              </ul>
              <Callout kind="production" title="Linux I/O, IOMMU & HFT NIC Diagnostics">
                Verify hardware DMA isolation and MSI-X queue binding in production via{' '}
                <code>dmesg | grep -iE &quot;iommu|dmar&quot;</code>, <code>ls /sys/kernel/iommu_groups/</code> (for
                VFIO/SR-IOV passthrough), <code>lspci -vvv</code> (checking <code>MSI-X</code> vectors,{' '}
                <code>MaxPayload</code>, and ACS flags), and <code>ethtool -C eth0</code> (tuning interrupt coalescing).
                For ultra-low-latency HFT, watch <strong>DDIO &ldquo;Leaky DMA&rdquo;</strong>: high-rate 100GbE+ NIC
                Rx bursts can overflow DDIO’s limited LLC ways and thrash hot trading cache lines unless isolated via
                Intel CAT or tuned DDIO way masks!
              </Callout>
            </>
          ),
        },
        {
          id: 'io-iommu-check',
          title: 'Retrieval Check: IOMMU Isolation & Coherent DDIO Diagnostics',
          subtitle: 'Reason about peripheral DMA privilege boundaries and high-rate NIC LLC interference.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You pass an SR-IOV NIC Virtual Function directly into an untrusted tenant VM using VFIO, while another host runs an HFT engine experiencing periodic L3 cache thrashing during 100GbE market-data bursts."
              prompt="Which two hardware mechanisms govern VM DMA containment and high-rate NIC L3 interference respectively?"
              options={[
                {
                  id: 'a',
                  label: 'CPU CR3 page tables block rogue VM NIC DMA; PCIe Port I/O causes the L3 thrashing',
                  detail: 'DMA transactions arrive from the PCIe root complex and never pass through the CPU MMU (CR3)',
                },
                {
                  id: 'b',
                  label: 'IOMMU (VT-d/SMMU) translates device IOVAs per PCIe BDF to contain VM DMA; Intel DDIO injects incoming NIC DMA directly into shared LLC ways',
                  detail: 'IOMMU enforces hardware memory/IRQ isolation for VFIO; DDIO accelerates Rx into LLC but can evict hot lines under burst overflow',
                },
                {
                  id: 'c',
                  label: 'MSI-X interrupt remapping prevents DMA reads; NVMe SQ/CQ rings flush L3 ways',
                  detail: 'Interrupt remapping isolates IRQ vectors, not DMA memory read/write TLPs',
                },
                {
                  id: 'd',
                  label: 'Uncacheable (UC) MMIO mapping causes NIC DMA bursts to bypass DRAM',
                  detail: 'MMIO UC governs CPU-to-device register accesses, whereas DDIO governs device-to-host DMA writes',
                },
              ]}
              correctId="b"
              explanation="An SR-IOV Virtual Function has its own PCIe BDF Requester ID, so the IOMMU (VT-d / AMD-Vi / SMMU) translates its IOVAs through isolated VM page tables and rejects any DMA targeting host or neighbor-VM RAM. Meanwhile, Intel DDIO accelerates coherent NIC DMA by writing incoming packets into shared LLC (L3) ways—which boosts normal throughput but causes L3 cache thrashing ('Leaky DMA') if Rx bursts exceed DDIO's allocated ways."
            />
          ),
          terms: ['IOMMU', 'VT-d', 'SR-IOV', 'VFIO', 'Intel DDIO', 'Leaky DMA'],
          notes: (
            <p>
              Note that IOMMU IOTLB misses themselves add PCIe DMA latency (especially when scatter-gather lists span
              thousands of 4 KiB pages)—which is why DPDK and SPDK pin 2 MiB / 1 GiB hugepages for DMA ring buffers.
            </p>
          ),
        },
      ],
    },
  ],
};
