import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { VirtualizationHypervisorLab } from './labs/VirtualizationHypervisorLab';

function TwoDimTranslationSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three virtualization memory spaces translating Guest Virtual Address GVA through Guest Page Tables to Guest Physical Address GPA and then through Extended Page Tables EPT to Host Physical Address HPA"
    >
      <defs>
        <marker id="mem-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mem-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Box 1: GVA */}
      <rect x="16" y="24" width="212" height="150" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="122" y="47" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. GVA (Guest Virtual)
      </text>
      <text x="122" y="64" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Per-process virtual space inside VM
      </text>
      <rect x="30" y="78" width="184" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="122" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0x7fff_0000_1234
      </text>
      <text x="122" y="138" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Managed by Guest OS Kernel
      </text>
      <text x="122" y="153" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        via Guest CR3 (gCR3)
      </text>

      {/* Arrow 1 */}
      <line x1="228" y1="96" x2="294" y2="96" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#mem-arr)" />
      <text x="261" y="83" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Guest PT
      </text>
      <text x="261" y="112" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        (4 levels)
      </text>

      {/* Box 2: GPA */}
      <rect x="298" y="24" width="234" height="150" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="415" y="47" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. GPA (Guest Physical)
      </text>
      <text x="415" y="64" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Zero-based physical RAM illusion
      </text>
      <rect x="314" y="78" width="202" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="415" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0x0000_0040_2234
      </text>
      <text x="415" y="138" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Guest thinks this is real DRAM!
      </text>
      <text x="415" y="153" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        Contiguous 0..VM_RAM_SIZE
      </text>

      {/* Arrow 2 */}
      <line x1="532" y1="96" x2="598" y2="96" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#mem-arr-ok)" />
      <text x="565" y="83" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Host EPT
      </text>
      <text x="565" y="112" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        (4 levels)
      </text>

      {/* Box 3: HPA */}
      <rect x="602" y="24" width="222" height="150" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="713" y="47" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. HPA (Host Physical)
      </text>
      <text x="713" y="64" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Actual silicon DRAM controller frame
      </text>
      <rect x="616" y="78" width="194" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="713" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0x0008_a310_9234
      </text>
      <text x="713" y="138" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Controlled solely by Host VMM
      </text>
      <text x="713" y="153" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        via EPTP (EPT Pointer)
      </text>
    </svg>
  );
}

function VirtioSplitPackedSvg() {
  return (
    <svg
      viewBox="0 0 840 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="virtio Split Virtqueue with Descriptor Table, Available Ring, and Used Ring connected via ioeventfd and irqfd to host vhost thread, contrasted with Packed Virtqueue"
    >
      <defs>
        <marker id="vio-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="vio-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Guest Driver */}
      <rect x="14" y="14" width="186" height="180" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="107" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Guest Kernel Driver
      </text>
      <text x="107" y="53" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        virtio-net / virtio-blk
      </text>
      <rect x="28" y="66" width="158" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="107" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">1. Write buf GPA/len</text>
      <text x="107" y="99" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Bump Avail Ring idx</text>
      <rect x="28" y="122" width="158" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="107" y="140" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">2. Kick MMIO Doorbell</text>
      <text x="107" y="155" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">KVM ioeventfd (no QEMU)</text>
      <text x="107" y="168" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">Batched across N pkts</text>

      {/* Center: Shared Guest RAM Rings */}
      <rect x="234" y="14" width="360" height="180" rx="10" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="414" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Shared Guest RAM: Split Virtqueue (3 Arrays)
      </text>

      <rect x="250" y="48" width="328" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="262" y="63" fontSize="9.2" fontWeight="700" fill="var(--text)">Descriptor Table</text>
      <text x="262" y="77" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [0..N-1]: &#123; uint64 gpa; uint32 len; flags (NEXT/WRITE); next &#125;
      </text>

      <rect x="250" y="92" width="158" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="329" y="110" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">Available Ring</text>
      <text x="329" y="125" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Guest → Host (desc heads)
      </text>

      <rect x="420" y="92" width="158" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="499" y="110" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">Used Ring</text>
      <text x="499" y="125" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Host → Guest (done + len)
      </text>

      <rect x="250" y="142" width="328" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="414" y="156" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        virtio 1.1+ Packed Virtqueue Optimization
      </text>
      <text x="414" y="169" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fuses all 3 arrays into 1 cache-aligned ring
      </text>
      <text x="414" y="181" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (AVAIL/USED wrap bits → fewer L1 misses)
      </text>

      {/* Host vhost Backend */}
      <rect x="628" y="14" width="198" height="180" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="727" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Host vhost Backend
      </text>
      <text x="727" y="53" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        vhost-net / vhost-user (DPDK)
      </text>
      <rect x="642" y="66" width="170" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="727" y="85" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">3. Woken by ioeventfd</text>
      <text x="727" y="100" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Reads GPA→HPA directly</text>
      <rect x="642" y="124" width="170" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="727" y="143" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">4. Writes Used Ring</text>
      <text x="727" y="158" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">Signals KVM irqfd → vCPU</text>

      {/* Arrows */}
      <line x1="200" y1="88" x2="232" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#vio-arr)" />
      <line x1="594" y1="110" x2="626" y2="110" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#vio-arr)" />
      <line x1="626" y1="154" x2="594" y2="154" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#vio-arr-ok)" />
    </svg>
  );
}

function IommuVfioSriovSvg() {
  return (
    <svg
      viewBox="0 0 840 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="SR-IOV physical NIC sliced into Physical Function PF and Virtual Functions VF0 and VF1 with IOMMU VT-d/AMD-Vi DMA remapping isolating guest memory"
    >
      <defs>
        <marker id="io-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="io-arr-dan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Physical NIC with SR-IOV */}
      <rect x="14" y="14" width="230" height="162" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="129" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Physical NIC (SR-IOV PCIe)
      </text>
      <rect x="28" y="48" width="202" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="129" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PF (Physical Function) → Host
      </text>
      <rect x="28" y="88" width="202" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="129" y="109" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        VF 0 (Virtual Function) → VM 1
      </text>
      <rect x="28" y="130" width="202" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="129" y="151" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        VF 1 (Virtual Function) → VM 2
      </text>

      {/* IOMMU */}
      <rect x="292" y="14" width="236" height="162" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="410" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        IOMMU (Intel VT-d / AMD-Vi)
      </text>
      <text x="410" y="52" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Hardware DMA &amp; Interrupt Remapping
      </text>
      <rect x="308" y="64" width="204" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="410" y="82" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        VF 0 BDF → Domain 1 (EPT-like PT)
      </text>
      <text x="410" y="98" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        DMA GPA 0x1200_0000 → VM1 HPA ✓
      </text>
      <rect x="308" y="118" width="204" height="44" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="410" y="136" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Rogue DMA to Host HPA → BLOCKED!
      </text>
      <text x="410" y="152" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Raises IOMMU DMAR fault (no breach)
      </text>

      {/* Host DRAM */}
      <rect x="576" y="14" width="250" height="162" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="701" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Physical Host DRAM
      </text>
      <rect x="592" y="48" width="218" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="701" y="69" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Host Kernel &amp; Other VMs (Protected)
      </text>
      <rect x="592" y="90" width="218" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="701" y="111" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        VM 1 RAM Pages (VFIO Pinned!)
      </text>
      <rect x="592" y="132" width="218" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="701" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        VM 2 RAM Pages (VFIO Pinned!)
      </text>

      <line x1="244" y1="105" x2="290" y2="86" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#io-arr)" />
      <line x1="528" y1="86" x2="574" y2="105" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#io-arr)" />
      <line x1="528" y1="138" x2="574" y2="65" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#io-arr-dan)" />
    </svg>
  );
}

function ConfidentialVmTcbSvg() {
  return (
    <svg
      viewBox="0 0 840 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Trusted Computing Base comparison between standard KVM where the host hypervisor can read guest RAM versus Confidential VMs AMD SEV-SNP and Intel TDX where CPU silicon encrypts and integrity-protects guest RAM"
    >
      {/* Standard VM */}
      <rect x="14" y="12" width="394" height="166" rx="10" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="211" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        Standard VM: Host Hypervisor IS in TCB
      </text>
      <rect x="30" y="46" width="362" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="211" y="68" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Guest VM (Plaintext Registers &amp; RAM)
      </text>
      <rect x="30" y="90" width="362" height="44" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="211" y="109" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        Host Linux + KVM + QEMU (Can inspect Guest RAM &amp; VMCS!)
      </text>
      <text x="211" y="124" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Compromised cloud operator / cold-boot DRAM probe reads secrets
      </text>
      <rect x="30" y="142" width="362" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="211" y="158" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CPU Silicon + Physical DRAM
      </text>

      {/* Confidential VM */}
      <rect x="432" y="12" width="394" height="166" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="629" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Confidential VM (SEV-SNP / Intel TDX): Host Excluded from TCB
      </text>
      <rect x="448" y="46" width="362" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="629" y="68" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Confidential VM (Attested · Per-VM AES-XTS Memory Key)
      </text>
      <rect x="448" y="90" width="362" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="629" y="109" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-secondary)">
        Untrusted Host KVM / QEMU (Only schedules vCPUs &amp; EPT)
      </text>
      <text x="629" y="124" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Reads ciphertext; RMP / SEPT blocks page-remap &amp; replay attacks!
      </text>
      <rect x="448" y="142" width="362" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="629" y="158" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Hardware RoT: AMD PSP + RMP / Intel SEAM + TDX Module
      </text>
    </svg>
  );
}

export const memoryIoMigrationSotaTopic: Topic = {
  id: 'memory-io-migration-sota',
  number: '10.2',
  title: 'Memory Virtualization (EPT/NPT), virtio/VFIO I/O, Live Migration & Confidential VMs',
  summary:
    'Master 2D address translation (GVA → GPA → HPA), derive the 24-access EPT TLB miss walk and VPID/huge-page optimizations, compare virtio split/packed rings against IOMMU/VFIO pass-through, analyze Live Migration convergence and Firecracker snapshot pitfalls, and inspect Nested Virtualization and AMD SEV-SNP / Intel TDX.',
  status: 'ready',
  sections: [
    {
      id: 'two-dim-memory-ept-overcommit',
      number: '10.2.1',
      title: '2D Memory Virtualization (EPT/NPT), 24-Access Walk & Overcommit',
      depth: 'internals',
      summary:
        'Contrast Shadow Page Tables with hardware two-dimensional paging (Intel Extended Page Tables / AMD Nested Page Tables), derive the 24-memory-access TLB miss bound, apply VPID and 2 MiB huge pages, and evaluate ballooning, Kernel Samepage Merging (KSM), and host swap storms.',
      prerequisites: ['Chapter 4 (4-Level x86-64 Page Tables & TLB)', 'Section 10.1.3 (VMX & VMCS)'],
      terms: [
        'Guest Virtual Address (GVA)',
        'Guest Physical Address (GPA)',
        'Host Physical Address (HPA)',
        'Shadow Page Tables (SPT)',
        'Extended Page Tables (EPT) / Nested Page Tables (NPT)',
        'Virtual Processor Identifier (VPID)',
        'Kernel Samepage Merging (KSM)',
      ],
      slides: [
        {
          id: 'three-address-spaces-gva-gpa-hpa',
          title: 'Three Address Spaces: GVA → GPA → HPA',
          subtitle: 'Why virtualizing physical RAM requires two independent address translation layers',
          tag: 'Internals · 2D Paging Model',
          fragments: 2,
          takeaway:
            'A guest OS translates Guest Virtual Addresses (GVA) to Guest Physical Addresses (GPA), while the hypervisor translates GPA to real Host Physical Addresses (HPA).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TwoDimTranslationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Decoupled Ownership</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Every Guest OS believes its physical memory starts at byte <code>0x0</code> (
                      <strong>Guest Physical Address, GPA</strong>). The host kernel maps each guest&apos;s{' '}
                      <code>GPA</code> ranges onto non-contiguous <strong>Host Physical Address (HPA)</strong> frames in{' '}
                      <strong>Dynamic Random-Access Memory (DRAM)</strong> via the{' '}
                      <strong>Extended Page Table Pointer (EPTP)</strong> stored in the{' '}
                      <strong>Virtual Machine Control Structure (VMCS)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Worked Trace: EPT Violation vs. Guest #PF
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If a guest app touches an unmapped <strong>Guest Virtual Address (GVA)</strong>, the guest&apos;s
                      own guest page-table root register (<code>gCR3</code>) page walk fails and injects a guest{' '}
                      <strong>Page Fault (<code>#PF</code>)</strong> inside the VM—zero VM-Exit! Only if the{' '}
                      <code>GPA</code> itself is unmapped or read-only in host <code>EPT</code> does silicon fire an{' '}
                      <strong><code>EPT_VIOLATION</code> VM-Exit</strong> to KVM.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the three boxes in <code>TwoDimTranslationSvg</code> from left to right to keep guest and host
                memory ownership cleanly separated:
              </p>
              <ol>
                <li>
                  <strong>1. GVA → GPA (Left arrow, owned by Guest OS):</strong> A user process inside the VM touches a{' '}
                  <strong>Guest Virtual Address (GVA)</strong> such as <code>0x7fff_0000_1234</code>. The Guest OS
                  kernel programs its per-process page tables via <code>gCR3</code> (guest Control Register 3) to map
                  each GVA to a <strong>Guest Physical Address (GPA)</strong>.
                </li>
                <li>
                  <strong>2. GPA → HPA (Right arrow, owned solely by Host KVM):</strong> Each VM thinks it owns a
                  contiguous physical RAM stick starting at <code>GPA 0x0</code>. Behind the scenes, the host kernel
                  configures <strong>EPT</strong> via the <code>EPTP</code> field in the <strong>VMCS</strong> to map
                  each <code>GPA</code> to scattered physical <strong>Host Physical Address (HPA)</strong> DRAM frames.
                </li>
                <li>
                  <strong>Why two fault types never collide:</strong> If a guest process hits an unmapped GVA (e.g.,
                  lazy <code>malloc</code> inside the VM), the CPU delivers a normal <code>#PF</code> straight to the
                  Guest OS kernel with <em>zero VM-Exits</em>. Only when a valid guest mapping resolves to an unmapped or
                  write-protected host EPT entry does hardware trigger an <code>EPT_VIOLATION</code> VM-Exit into KVM
                  (used for lazy host allocation, Copy-on-Write, MMIO trapping, and live-migration dirty tracking).
                </li>
              </ol>
            </>
          ),
          terms: ['Guest Virtual Address (GVA)', 'Guest Physical Address (GPA)', 'Host Physical Address (HPA)'],
        },
        {
          id: 'shadow-pt-vs-hardware-ept',
          title: 'Shadow Page Tables (1D Software) vs. Hardware Nested Paging (EPT / NPT)',
          subtitle: 'Trading cheap TLB misses + VM-Exit #PF storms for zero-exit context switches',
          tag: 'Internals · Mechanism Trade-off',
          fragments: 2,
          takeaway:
            'Shadow Page Tables (SPT) gave fast 4-access TLB misses but caused massive VM-Exit storms on fork() and CR3 switches; Intel EPT / AMD NPT eliminated those exits in silicon.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Comparing Shadow Page Tables (SPT) vs. Hardware EPT/NPT on Guest Operations"
                columns={['Guest Workload Event', 'Shadow Page Tables (Pre-2008)', 'Hardware EPT / NPT (Modern)']}
                steps={[
                  {
                    label: 'Guest context switch (MOV CR3)',
                    summary: 'Guest OS switches processes by loading a new gCR3.',
                    status: 'fault',
                    state: {
                      'VM-Exits Triggered': '1+ VM-Exit to swap shadow root & flush TLB',
                      'EPT/NPT Behavior': '0 VM-Exits! Hardware keeps gCR3 & EPTP separate',
                      'VMM CPU Overhead': 'High on syscall/thread-heavy servers',
                    },
                  },
                  {
                    label: 'Guest fork() / mmap() / PTE update',
                    summary: 'Guest kernel modifies a Page Table Entry (PTE) in guest RAM.',
                    status: 'fault',
                    state: {
                      'VM-Exits Triggered': 'Trap! VMM write-protects guest PT pages → #PF exit storm',
                      'EPT/NPT Behavior': '0 VM-Exits! Guest writes its own PTEs at full DRAM speed',
                      'VMM CPU Overhead': 'SPT loses 30–70% throughput on fork-heavy builds',
                    },
                  },
                  {
                    label: 'Cold TLB Miss Walk Cost',
                    summary: 'Hardware MMU walks page tables when GVA misses the TLB.',
                    status: 'normal',
                    state: {
                      'VM-Exits Triggered': '0 VM-Exits (if mapping exists)',
                      'SPT DRAM Accesses': '4 DRAM reads (flattened GVA → HPA shadow table)',
                      'EPT/NPT DRAM Accesses': 'Up to 24 DRAM reads (2D walk: 4 guest × 4 EPT)!',
                    },
                  },
                  {
                    label: 'TLB Hit Steady State',
                    summary: 'GVA mapping cached in Translation Lookaside Buffer (TLB).',
                    status: 'ok',
                    state: {
                      'SPT Latency': '0 extra DRAM walks (1 cycle TLB hit)',
                      'EPT + VPID Latency': '0 extra DRAM walks (tagged by VPID, Process-Context Identifier [PCID], GVA)',
                      'Production Winner': 'Hardware EPT/NPT + VPID + Huge Pages',
                    },
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. How Shadow Page Tables Worked
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Before silicon supported 2D paging, the CPU hardware MMU only understood one <code>CR3</code>{' '}
                      table (<code>VA → HPA</code>). The VMM built a hidden <strong>Shadow Page Table (SPT)</strong>{' '}
                      composing <code>GVA → HPA</code> directly, loaded it into real <code>CR3</code>, and marked all
                      guest page-table pages read-only so any guest PTE write triggered a trap to keep the shadow synced.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why EPT/NPT Won Despite 24-Access Misses
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Extended Page Tables (Intel EPT)</strong> and <strong>Nested Page Tables (AMD NPT)</strong>{' '}
                      place a second hardware radix walker inside the CPU MMU. Process creation, context switches, and
                      page-table edits suffer <strong>zero VM-Exits</strong>, while TLBs and huge pages mask the deeper
                      cold miss walk.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step down the four rows of the <code>StateTrace</code> table to understand the classic engineering
                trade-off between 1D software <strong>Shadow Page Tables (SPT)</strong> and 2D hardware{' '}
                <strong>EPT/NPT</strong>:
              </p>
              <ol>
                <li>
                  <strong>Row 1 &amp; 2 (Context switch &amp; <code>fork()</code>/PTE edits):</strong> Before EPT/NPT,
                  the CPU MMU only walked one <code>CR3</code> table, so the VMM maintained flattened{' '}
                  <code>GVA → HPA</code> Shadow Page Tables and write-protected every guest page-table page. Every
                  guest <code>MOV CR3</code> or <code>PTE</code> edit forced a costly VM-Exit so the VMM could patch the
                  shadow table—crushing fork-heavy workloads by 30–70%. With EPT/NPT, hardware keeps <code>gCR3</code>{' '}
                  and <code>EPTP</code> separate, so guest context switches and PTE writes take <strong>0 VM-Exits</strong>.
                </li>
                <li>
                  <strong>Row 3 (Cold TLB miss walk):</strong> EPT/NPT shifts cost onto cold TLB misses: instead of 4
                  DRAM reads in a flat shadow table, a 2D hardware walk can perform up to 24 DRAM reads.
                </li>
                <li>
                  <strong>Row 4 (TLB hit steady state):</strong> In practice, tagging TLB entries with{' '}
                  <strong>VPID</strong> + <strong>PCID</strong> (Process-Context Identifier) + huge pages keeps hit
                  rates high, letting EPT/NPT dominate overall workload performance (Bhargava et al., ASPLOS 2008).
                </li>
              </ol>
            </>
          ),
          terms: ['Shadow Page Tables (SPT)', 'Extended Page Tables (EPT) / Nested Page Tables (NPT)'],
          references: [
            {
              label: 'Accelerating Two-Dimensional Page Walks for Virtualized Systems',
              authors: 'R. Bhargava, B. Serebrin, F. Spadini, S. Manne',
              venue: 'ASPLOS',
              year: 2008,
            },
          ],
        },
        {
          id: 'deriving-24-access-ept-walk',
          title: 'Deriving the 24-Access Worst-Case EPT TLB Miss & VPID / Huge-Page Fixes',
          subtitle: 'Formal step-by-step bound on 2D radix walks—and how hardware caches and 2 MiB pages collapse it',
          tag: 'Internals · Derivation & Sizing',
          fragments: 2,
          takeaway:
            'A cold 4-level × 4-level EPT miss requires 4×4 + 4 + 4 = 24 page-table DRAM accesses before fetching data; 2 MiB huge pages cut this to 15 (and boost TLB reach 512×), while VPID preserves TLB hits across VM-Exits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Worst-Case 2D Hardware Page Walk Access Count (4-Level Guest × 4-Level Host EPT)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Count Guest Page-Table Levels & Data Reference',
                    tex: 'L_g = 4 \\text{ levels } (\\text{gPML4}, \\text{gPDPT}, \\text{gPD}, \\text{gPT}) + 1 \\text{ final Data GPA}',
                    note: 'Each guest table base or leaf pointer is a Guest Physical Address (GPA), not a Host Physical Address (HPA)!',
                  },
                  {
                    label: 'Cost to Translate Each Guest Page-Table Level via Host EPT',
                    tex: '\\text{Cost}(\\text{level } i) = L_h \\text{ (EPT reads)} + 1 \\text{ (read guest PTE)} = 4 + 1 = 5 \\text{ accesses}',
                    note: 'To read gPML4[idx] (Page Map Level 4), hardware first walks all 4 EPT levels (EPT L4 → L3 → L2 → L1) to get gPML4 HPA, then reads the guest PTE (5 accesses). Same for Page Directory Pointer Table (gPDPT), Page Directory (gPD), and Page Table (gPT).',
                  },
                  {
                    label: 'Sum Across All 4 Guest Levels + Final Data GPA Translation',
                    tex: 'N_{\\text{4KiB}} = 4 \\times (4 + 1) + 4 = 4 \\times 4 + 4 + 4 = 24 \\text{ page-table DRAM accesses}',
                    note: '4 levels × 5 = 20 accesses yield the Data GPA; 4 final EPT hops translate Data GPA → Data HPA = 24 accesses before the actual data load (25th access if counting the data word itself).',
                  },
                  {
                    label: 'Apply 2 MiB Huge Pages in Guest + Host EPT (3 Levels Each)',
                    tex: 'N_{\\text{2MiB}} = 3 \\times (3 + 1) + 3 = 15 \\text{ accesses } (-37.5\\%) \\quad|\\quad \\text{TLB Reach}: 512\\times',
                    note: 'Stopping at PD (2 MiB leaf) eliminates 1 guest level and 1 EPT level (3×4+3 = 15), and increases each TLB entry coverage from 4 KiB to 2 MiB!',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. VPID / ASID: Stop Flushing TLB on VM-Exit
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Without <strong>Virtual Processor Identifier (VPID)</strong> (Intel) or{' '}
                      <strong>Address Space Identifier (ASID)</strong> (AMD), every <code>VM-Exit</code> and{' '}
                      <code>VM-Entry</code> flushes the entire hardware <strong>Translation Lookaside Buffer (TLB)</strong>,
                      forcing a storm of 24-access walks right after returning to the guest! Tagging TLB entries with{' '}
                      <code>(VPID, PCID, GVA)</code>—where <strong>PCID</strong> is the Process-Context Identifier—keeps
                      guest translations cached across exits (0 DRAM walks on hit).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Silicon Paging-Structure Caches + Huge Pages
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Modern CPUs add dedicated <strong>Page Walk Caches</strong> (caching upper{' '}
                      <code>PML4</code> [Page Map Level 4] / <code>PDPT</code> [Page Directory Pointer Table] /{' '}
                      <code>EPT</code> entries in silicon) so real misses touch 1–3 DRAM lines instead of 24. Backing VM
                      memory with host <code>2 MiB</code>/<code>1 GiB</code> <strong>HugeTLB</strong> (Linux kernel
                      pool of pre-allocated huge pages) and guest Transparent Huge Pages cuts both walk depth and miss
                      frequency dramatically.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <strong>4-step Derivation</strong> carefully—this is one of the highest-yield systems
                calculations in virtualization:
              </p>
              <ol>
                <li>
                  <strong>Why each guest level costs 5 DRAM reads (Steps 1–2):</strong> Under 4-level x86-64 paging,
                  translating a GVA visits 4 guest tables (<code>gPML4 → gPDPT → gPD → gPT</code>). Every pointer
                  stored inside a guest page table is a <em>GPA</em>, not an HPA! Therefore, before the MMU can read one
                  guest PTE, it must first walk all 4 host EPT levels (4 reads) to convert that table&apos;s GPA to an
                  HPA, and then perform 1 DRAM read to fetch the guest PTE itself: <MathFormula tex="4 + 1 = 5" />{' '}
                  accesses per guest level.
                </li>
                <li>
                  <strong>Summing to 24 (Step 3):</strong> Across 4 guest levels, that is{' '}
                  <MathFormula tex="4 \times 5 = 20" /> accesses to finally read the guest leaf PTE holding the{' '}
                  <em>Data GPA</em>. Because Data GPA is still a GPA, the MMU walks the 4 EPT levels one last time to
                  resolve <code>Data GPA → Data HPA</code>: <MathFormula tex="20 + 4 = 24" /> page-table DRAM accesses
                  (written equivalently as <MathFormula tex="4 \times 4 + 4 + 4 = 24" />) before the actual data load.
                </li>
                <li>
                  <strong>Collapsing the walk (Step 4 &amp; Panels 1–2):</strong> Stopping at <code>PD</code> with{' '}
                  <code>2 MiB</code> huge pages in both guest and EPT reduces each dimension from 4 levels to 3:{' '}
                  <MathFormula tex="3 \times (3 + 1) + 3 = 15" /> accesses and expands TLB reach by{' '}
                  <MathFormula tex="512\times" />. Pairing that with <strong>VPID</strong> prevents VM-Exits from
                  wiping the TLB, and silicon Page Walk Caches short-circuit upper levels in practice.
                </li>
              </ol>
              <Callout kind="pitfall" title="5-Level Paging (LA57) Scales Quadratically">
                On servers with 5-level paging (<code>LA57</code>, 57-bit virtual addresses), worst-case un-cached 2D
                walks jump to <MathFormula tex="5 \times (5 + 1) + 5 = 35" /> page-table accesses—making{' '}
                <code>2 MiB</code> / <code>1 GiB</code> <strong>HugeTLB</strong> pages and <strong>VPID</strong>{' '}
                non-negotiable for memory-intensive databases and AI inference VMs.
              </Callout>
            </>
          ),
          terms: ['Virtual Processor Identifier (VPID)'],
          references: [
            {
              label: 'Accelerating Two-Dimensional Page Walks for Virtualized Systems',
              authors: 'R. Bhargava, B. Serebrin, F. Spadini, S. Manne',
              venue: 'ASPLOS',
              year: 2008,
            },
          ],
        },
        {
          id: 'memory-overcommit-balloon-ksm-swap',
          title: 'Memory Overcommit Mechanics: virtio-balloon, KSM & Host Swap Storms',
          subtitle: 'Reclaiming idle guest DRAM safely—and why KSM creates cross-tenant side channels',
          tag: 'Internals · Memory Overcommit',
          fragments: 2,
          takeaway:
            'virtio-balloon cooperatively reclaims guest pages via MADV_DONTNEED, Kernel Samepage Merging (KSM) deduplicates identical frames at the risk of Flush+Reload side channels, and host swapping triggers double-paging storms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>1. Cooperative Ballooning</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    The host cannot inspect guest page-cache semantics directly. Instead, it inflates a{' '}
                    <strong><code>virtio-balloon</code></strong> driver inside the guest, forcing the guest OS to
                    allocate &amp; pin its own free/reclaimable pages and hand their <code>GPA</code>s back so QEMU calls{' '}
                    <code>madvise(MADV_DONTNEED)</code> (telling the host kernel to unmap and reclaim those backing
                    physical frames).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>2. Kernel Samepage Merging (KSM)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Linux kernel daemon <code>ksmd</code> scans guest anonymous pages, hashes contents, and merges
                    identical 4 KiB frames across VMs into a single read-only <strong>Copy-on-Write (CoW)</strong>{' '}
                    host page—saving up to 30–50% RAM on homogeneous VM fleets.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>3. Host Swap Double-Paging</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    If the host kernel forcibly swaps out guest <code>HPA</code> frames under pressure, the guest has no
                    idea! The guest may run its own swap daemon on a page the host already paged to NVMe—triggering
                    catastrophic <strong>double paging</strong> and multi-second <code>EPT_VIOLATION</code> stalls.
                  </p>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Security Hazard: KSM Side-Channel Attacks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because <strong>KSM</strong> merges identical pages across untrusted VMs using CoW, an attacker VM
                      can craft candidate pages (e.g., cryptographic keys or{' '}
                      <strong>Address Space Layout Randomization [ASLR]</strong> pointers), wait for <code>ksmd</code>{' '}
                      to merge them, and time a write: a slow CoW fault (~3 µs) vs. fast write (~10 ns) leaks whether
                      a victim VM holds that exact 4 KiB page! Public clouds disable cross-tenant KSM for this reason.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Production Sizing &amp; NUMA Rule</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Multi-tenant cloud hosts generally <strong>never</strong> overcommit DRAM on production compute
                      SKUs, and pin guest memory to a single <strong>NUMA</strong> socket via{' '}
                      <code>numactl --membind</code> / libvirt <code>&lt;numatune&gt;</code> so 24-access EPT walks do
                      not cross inter-socket <strong>Ultra Path Interconnect (UPI)</strong> / Infinity Fabric links.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three overcommit strategies from top-left to bottom-right to see why host memory reclamation
                breaks down without guest cooperation or strict tenant boundaries:
              </p>
              <ol>
                <li>
                  <strong>1. Cooperative Ballooning (<code>virtio-balloon</code>):</strong> Because KVM cannot tell
                  whether a guest 4 KiB frame holds hot database cache or free memory, it asks the guest&apos;s balloon
                  driver to allocate unused guest pages and report their GPAs. QEMU then issues{' '}
                  <code>madvise(MADV_DONTNEED)</code> on those host virtual addresses so Linux frees the underlying HPA
                  frames immediately.
                </li>
                <li>
                  <strong>2. Kernel Samepage Merging (KSM) &amp; Side Channels:</strong> <code>ksmd</code> deduplicates
                  identical guest pages across VMs via Copy-on-Write (CoW). While that saves 30–50% RAM on trusted
                  homogeneous fleets, an adversarial co-tenant can probe for secret pages or ASLR offsets simply by
                  timing whether a write hits a ~3 µs CoW page fault or a ~10 ns normal store.
                </li>
                <li>
                  <strong>3. Host Swap &amp; NUMA Placement:</strong> Host-level swapping causes blind{' '}
                  <strong>double paging</strong> when both guest and host evict pages out of sync. In production,
                  hypervisors avoid DRAM overcommit on compute nodes and pin vCPUs + memory to one NUMA node so 2D EPT
                  walks never traverse cross-socket UPI links.
                </li>
              </ol>
              <Callout kind="pitfall" title="Balloon Deflation &amp; OOM Interaction">
                If a host rapidly inflates <code>virtio-balloon</code> across many VMs at once, the guest kernel starts
                thrashing its own page cache or triggering the guest OOM killer before the host sees relief. Modern
                clouds prefer predictable static VM sizing or fast dynamic <code>virtio-mem</code> hotplug/unplug over
                aggressive swap/KSM overcommit.
              </Callout>
            </>
          ),
          terms: ['Kernel Samepage Merging (KSM)'],
        },
        {
          id: 'check-ept-walk-vpid-ksm',
          title: 'Retrieval Check: 2D EPT Page Walks, VPID & KSM',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.1',
          fragments: 0,
          takeaway:
            'A 4×4 EPT miss performs 24 page-table reads; 2 MiB huge pages cut it to 15; VPID avoids post-exit TLB flushes; and cross-tenant KSM leaks page contents via CoW write timing.',
          visual: (
            <CheckQuestion
              scenario="A latency-sensitive VM runs on 4-level guest + 4-level host EPT with 4 KiB pages and VPID disabled. Profiling shows frequent VM-Exits followed by massive CPU cycles spent in hardware page-table walks."
              prompt="Which combination directly eliminates the post-VM-Exit TLB flush AND reduces the worst-case page-table walk from 24 accesses to 15?"
              options={[
                {
                  id: 'a',
                  label: 'Enable Kernel Samepage Merging (KSM) and host swap space',
                  detail: 'KSM merges duplicate pages across VMs to reduce DRAM footprint.',
                },
                {
                  id: 'b',
                  label: 'Switch back to 1D Shadow Page Tables (SPT) while disabling EPT',
                  detail: 'SPT reduces walk depth to 4 accesses at the cost of guest PTE write-protection traps.',
                },
                {
                  id: 'c',
                  label: 'Enable VPID (Virtual Processor ID) in VMCS and back both Guest and Host EPT with 2 MiB huge pages',
                  detail: 'VPID preserves TLB entries across VM-Exits (0 DRAM walks on hit), and 2 MiB pages cut 2D walks from 24 to 15 accesses.',
                },
                {
                  id: 'd',
                  label: 'Inflate virtio-balloon so KVM reclaims unused guest frames via MADV_DONTNEED',
                  detail: 'Ballooning shrinks guest working set size so fewer pages exist.',
                },
              ]}
              correctId="c"
              explanation="Disabling VPID forces the CPU to flush the entire TLB on every VM-Exit/VM-Entry, triggering cold 24-access 2D EPT walks immediately afterward. Enabling VPID preserves tagged TLB entries across exits, and 2 MiB huge pages in both guest and EPT collapse the worst-case walk from 4×(4+1)+4 = 24 accesses down to 3×(3+1)+3 = 15 accesses while expanding TLB reach 512×."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Debrief:</strong> Option C solves both bottlenecks at once: enabling <strong>VPID</strong>{' '}
                tags TLB entries by vCPU so VM-Exits no longer wipe cached translations, and backing both guest page
                tables and host EPT with <strong>2 MiB huge pages</strong> shrinks each walk from 4 levels to 3 (
                <MathFormula tex="3 \times (3 + 1) + 3 = 15" /> accesses instead of 24) while boosting TLB reach{' '}
                <MathFormula tex="512\times" />.
              </p>
              <p>
                Why the other options fail: Option A adds KSM deduplication/swap (worse tail latency, no TLB/walk fix);
                Option B switches to Shadow Page Tables, reducing cold walks to 4 accesses at the cost of massive{' '}
                <code>#PF</code> VM-Exit storms on <code>fork()</code> and context switches; Option D only shrinks free
                RAM via ballooning.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'io-virtualization-virtio-vfio-sriov',
      number: '10.2.2',
      title: 'I/O Virtualization Spectrum: MMIO, virtio Rings, vhost & VFIO/SR-IOV',
      depth: 'internals',
      summary:
        'Navigate the four-tier I/O virtualization spectrum from slow trap-and-emulate MMIO to virtio Split and Packed Virtqueues (ioeventfd/irqfd, vhost-net, vhost-user DPDK) and hardware pass-through via IOMMU (VT-d/AMD-Vi), VFIO, and SR-IOV PF/VF slicing.',
      prerequisites: ['Chapter 7 (DMA & IOMMUs)', 'Section 10.1.3 (VM-Exits)'],
      terms: [
        'virtio Split & Packed Virtqueues',
        'ioeventfd / irqfd',
        'vhost-net / vhost-user',
        'IOMMU (VT-d / AMD-Vi)',
        'VFIO (Virtual Function I/O)',
        'SR-IOV (PF / VF)',
      ],
      slides: [
        {
          id: 'io-virtualization-spectrum',
          title: 'The I/O Virtualization Spectrum: Latency vs. Migration Flexibility',
          subtitle: 'From per-register MMIO trap-and-emulate to zero-exit DMA pass-through',
          tag: 'Internals · I/O Trade-Offs',
          fragments: 2,
          takeaway:
            'Virtualizing I/O trades off hardware coupling against overhead: emulated MMIO exits on every register touch, virtio batches rings in shared RAM for fast live-migratable I/O, and VFIO/SR-IOV grants direct hardware DMA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Approximate Per-Packet Virtualized NIC Latency (Host ↔ Guest Round-Trip)"
                defaultScale="log"
                items={[
                  { label: '1. Emulated MMIO (e1000 / RTL8139)', sublabel: 'Trap-and-emulate every PCI register read/write via QEMU', value: 25, displayValue: '~15–30 µs', tone: 'danger' },
                  { label: '2. virtio-net (Userspace QEMU)', sublabel: 'Shared ring buffers, still crosses into QEMU Ring 3', value: 11, displayValue: '~8–14 µs', tone: 'warn' },
                  { label: '3. vhost-net / vhost-user (DPDK)', sublabel: 'ioeventfd + irqfd bypass QEMU; poll-mode DPDK or kernel thread', value: 4, displayValue: '~2–6 µs', tone: 'accent' },
                  { label: '4. VFIO + IOMMU + SR-IOV VF', sublabel: 'Direct hardware Virtual Function BAR + DMA remapping', value: 1.5, displayValue: '~1–2 µs (Bare-metal)', tone: 'ok' },
                ]}
                footnote="DPDK = Data Plane Development Kit; VFIO = Virtual Function I/O; SR-IOV = Single Root I/O Virtualization; IOMMU = I/O Memory Management Unit."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Legacy Emulation Collapses at Scale</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Emulating a physical <code>e1000</code> Network Interface Card (<strong>NIC</strong>) or IDE
                      controller requires trapping every <strong>Memory-Mapped I/O (MMIO)</strong> and{' '}
                      <strong>Port I/O (PIO)</strong> register access via a <code>VM-Exit</code> into QEMU. Sending a
                      single packet can trigger 3–6 exits—capping throughput below ~200 Kpps while burning host CPU.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Paravirtual Rings vs. Hardware Slicing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Rather than pretending to be 1990s silicon, <strong><code>virtio</code></strong> (the standard
                      paravirtualized I/O device specification) gives the guest an explicit shared-memory queue built for
                      virtualization—preserving seamless Live Migration. Where sub-2 µs latency or 100 Gbps line rate is
                      mandatory (e.g., <strong>NVMe</strong> or telco/AI NICs), <strong>VFIO + SR-IOV</strong> hands
                      hardware queues directly to the VM.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk down the four tiers of the log-scale <code>MetricChart</code> to trace the fundamental I/O
                virtualization trade-off between <strong>per-packet latency</strong> and{' '}
                <strong>hypervisor abstraction (Live Migration)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Tier 1 — Emulated MMIO (<code>e1000</code>, ~15–30 µs):</strong> The VMM pretends to be a
                  legacy Intel PCI Ethernet chip. Every guest register read/write hits unbacked MMIO, triggering a
                  full VM-Exit into QEMU Ring 3. Sending a single packet causes multiple exits and collapses throughput.
                </li>
                <li>
                  <strong>Tier 2 — <code>virtio-net</code> via QEMU (~8–14 µs):</strong> Instead of mimicking hardware
                  registers, the guest driver writes packet descriptors into shared guest RAM rings and batches kicks—still
                  paying a Ring-3 context switch when QEMU drains the ring.
                </li>
                <li>
                  <strong>Tier 3 — <code>vhost-net / vhost-user (DPDK)</code> (~2–6 µs):</strong> Keeps the{' '}
                  <code>virtio</code> shared-RAM ABI (preserving Live Migration!) while moving the host worker out of
                  QEMU into a kernel thread or poll-mode DPDK user daemon woken by <code>ioeventfd</code>.
                </li>
                <li>
                  <strong>Tier 4 — <code>VFIO + IOMMU + SR-IOV VF</code> (~1–2 µs, bare-metal):</strong> Slices one
                  physical NIC into isolated hardware Virtual Functions (VFs) wired straight into the VM, achieving
                  near-native latency at the cost of pinning guest RAM and complicating Live Migration.
                </li>
              </ol>
              <Callout kind="production" title="How Modern Clouds Choose Tiers">
                General cloud VMs boot straight onto <code>virtio</code> / <code>vhost</code> (or smartNIC hardware
                offloads like AWS Nitro presenting physical NVMe/ENA controllers), reserving <code>VFIO + SR-IOV</code>{' '}
                for 200+ Gbps HPC, RDMA, and GPU/AI clusters.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'virtio: Towards a De-Facto Standard For Virtual I/O Devices',
              authors: 'R. Russell',
              venue: 'ACM SIGOPS Operating Systems Review',
              year: 2008,
            },
          ],
        },
        {
          id: 'virtio-split-packed-rings-ioeventfd',
          title: 'Inside virtio: Split & Packed Virtqueues + ioeventfd / irqfd',
          subtitle: 'Lock-free shared guest RAM ring buffers eliminating Ring-3 VMM bounces on the fast path',
          tag: 'Internals · virtio Ring ABI',
          fragments: 2,
          takeaway:
            'virtio Split Virtqueues separate descriptors from Available/Used rings (upgraded to cache-friendly Packed Virtqueues in 1.1+), while KVM ioeventfd and irqfd let vhost workers bypass QEMU completely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <VirtioSplitPackedSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Split vs. Packed Virtqueue Cache Behavior</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In a <strong>Split Virtqueue</strong>, every packet touches three disjoint arrays (Descriptor
                      Table, Available Ring, Used Ring), causing multiple cache-line bounces between guest and host
                      cores. <strong>Packed Virtqueues</strong> (<code>virtio</code> 1.1+) fuse them into a single
                      16-byte-aligned descriptor ring using alternating wrap bits (<code>AVAIL</code>/<code>USED</code>),
                      matching physical NIC hardware descriptors!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Zero-QEMU Fast Path: ioeventfd + irqfd
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When the guest kicks the doorbell MMIO address, KVM matches it to a registered{' '}
                      <strong><code>ioeventfd</code></strong> and signals the host <strong><code>vhost</code></strong>{' '}
                      (dedicated virtio backend worker running outside QEMU)—either in-kernel{' '}
                      <strong><code>vhost-net</code></strong> or a user-space <strong><code>vhost-user</code></strong>{' '}
                      <strong>Data Plane Development Kit (DPDK)</strong> poll-mode daemon—never exiting{' '}
                      <code>KVM_RUN</code> to QEMU! Completions signal <strong><code>irqfd</code></strong> to inject a
                      virtual interrupt back into the guest.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow Steps 1–4 across <code>VirtioSplitPackedSvg</code> from left to right to see how{' '}
                <code>virtio</code> moves packets without touching QEMU on the data path:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Guest writes Descriptor Table + Available Ring):</strong> The guest driver places the
                  packet buffer&apos;s <code>GPA</code> and length in the <strong>Descriptor Table</strong> and advances
                  the <strong>Available Ring</strong> index in shared guest RAM.
                </li>
                <li>
                  <strong>Step 2 (Doorbell kick → KVM <code>ioeventfd</code>):</strong> The guest writes one batched
                  MMIO doorbell register. Instead of returning <code>KVM_EXIT_MMIO</code> to QEMU Ring 3,{' '}
                  <code>kvm.ko</code> intercepts the write in-kernel and trips a registered <code>ioeventfd</code>.
                </li>
                <li>
                  <strong>Step 3 (Host <code>vhost</code> drains directly):</strong> Woken by <code>ioeventfd</code>,
                  the host <code>vhost-net</code> kernel thread (or <code>vhost-user</code> DPDK poll-mode worker) reads
                  the guest descriptors directly using the VM&apos;s <code>GPA → HPA</code> memory map—zero data copies
                  through QEMU.
                </li>
                <li>
                  <strong>Step 4 (Used Ring + <code>irqfd</code> completion):</strong> Once transmitted, <code>vhost</code>{' '}
                  writes the completion entry into the <strong>Used Ring</strong> and signals KVM&apos;s{' '}
                  <code>irqfd</code> to inject a virtual interrupt into the guest vCPU.
                </li>
              </ol>
              <Callout kind="invariant" title="Packed Virtqueues &amp; Event Suppression">
                Splitting descriptors across three arrays causes multiple L1 cache-line misses per packet;{' '}
                <code>virtio 1.1+</code> <strong>Packed Virtqueues</strong> merge all three into one 16-byte-aligned
                ring using <code>AVAIL</code>/<code>USED</code> wrap bits. Under heavy load,{' '}
                <code>VIRTIO_RING_F_EVENT_IDX</code> suppresses redundant doorbell kicks and interrupts altogether so
                both sides run exit-free!
              </Callout>
            </>
          ),
          terms: ['virtio Split & Packed Virtqueues', 'ioeventfd / irqfd', 'vhost-net / vhost-user'],
        },
        {
          id: 'iommu-vfio-sriov-passthrough',
          title: 'Hardware Pass-Through: IOMMU (VT-d/AMD-Vi), VFIO & SR-IOV PF/VF',
          subtitle: 'Giving a VM direct silicon DMA without letting a rogue guest overwrite host kernel memory',
          tag: 'Internals · DMA Isolation',
          fragments: 2,
          takeaway:
            'Virtual Function I/O (VFIO) maps a PCIe device or SR-IOV Virtual Function (VF) directly into a VM while the hardware IOMMU translates DMA addresses (GPA → HPA) and isolates host DRAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <IommuVfioSriovSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why Raw DMA Without an IOMMU Is Fatal
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Direct Memory Access (DMA)</strong> lets a <strong>PCI Express (PCIe)</strong> card
                      write straight to physical DRAM bypassing the CPU MMU. Without an{' '}
                      <strong>I/O Memory Management Unit (IOMMU)</strong> (<strong>Intel VT-d</strong> /{' '}
                      <strong>AMD-Vi</strong>) translating device <strong>I/O Virtual Addresses (IOVA</strong>, equal to{' '}
                      <code>GPA</code> in pass-through) via <strong>DMA Remapping (DMAR)</strong> tables, a malicious
                      guest owning a passed-through NIC could program its DMA engine to write directly into host kernel{' '}
                      <code>HPA</code>s and gain full Ring-0 control!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. VFIO Pinning &amp; The Live-Migration Catch</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>VFIO</strong> binds the device&apos;s <strong>Base Address Register (BAR)</strong> MMIO
                      pages into the VM&apos;s <code>EPT</code> and programs the <code>IOMMU</code> with the VM&apos;s{' '}
                      <code>GPA → HPA</code> map—often slicing one NIC via <strong>SR-IOV</strong> into 1{' '}
                      <strong>Physical Function (PF)</strong> + 64 <strong>Virtual Functions (VF)</strong>, each
                      identified by PCIe <strong>Bus:Device.Function (BDF)</strong>. Trade-off: guest RAM must be pinned
                      (no swapping/ballooning) and hardware state blocks transparent Live Migration without{' '}
                      <code>virtio</code> failover bonding or VF dirty-page tracking!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across <code>IommuVfioSriovSvg</code> to see how hardware pass-through achieves
                bare-metal I/O speed without sacrificing host memory isolation:
              </p>
              <ol>
                <li>
                  <strong>Left (SR-IOV PCIe NIC):</strong> A single physical NIC exposes one privileged{' '}
                  <strong>Physical Function (PF)</strong> managed by the host driver and up to dozens of lightweight{' '}
                  <strong>Virtual Functions (VF 0, VF 1)</strong>, each with its own hardware TX/RX queues and PCIe{' '}
                  <strong>Bus:Device.Function (BDF)</strong> address assigned directly to a VM via <strong>VFIO</strong>.
                </li>
                <li>
                  <strong>Center (IOMMU — Intel VT-d / AMD-Vi):</strong> Because PCIe DMA bypasses the CPU and CPU EPT
                  completely, every DMA transfer passes through the PCIe root-complex <strong>IOMMU</strong>. The
                  IOMMU looks up the source <code>BDF</code> in its <strong>DMA Remapping (DMAR)</strong> tables and
                  translates the device&apos;s <strong>IOVA</strong> (the guest&apos;s <code>GPA</code>) into an{' '}
                  <code>HPA</code> inside that VM&apos;s pinned RAM domain.
                </li>
                <li>
                  <strong>Right (Host DRAM protection):</strong> As the dashed red arrow shows, if a compromised guest
                  programs VF 0 to DMA-write to an arbitrary address targeting the host kernel or VM 2, the IOMMU drops
                  the transaction in silicon and raises a <code>DMAR</code> fault—zero host corruption.
                </li>
              </ol>
              <Callout kind="production" title="How Clouds Reconcile SR-IOV Speed With Live Migration">
                Because VFIO requires pinned host RAM and live silicon registers cannot easily be frozen mid-DMA, clouds
                either pair each VF with a backup <code>virtio-net</code> interface inside a Linux failover bond
                (hot-unplugging the VF before migration, failing traffic over to <code>virtio</code>, migrating, then
                re-attaching a VF on the target) or use modern <strong>VFIO v2 Live Migration</strong> hardware with
                device dirty-page tracking (e.g., NVIDIA/Mellanox ConnectX-6/7).
              </Callout>
            </>
          ),
          terms: ['IOMMU (VT-d / AMD-Vi)', 'VFIO (Virtual Function I/O)', 'SR-IOV (PF / VF)'],
        },
        {
          id: 'check-virtio-vs-vfio-iommu',
          title: 'Retrieval Check: virtio Rings vs. VFIO / IOMMU Pass-Through',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'virtio + vhost keeps hardware abstracted for Live Migration while bypassing QEMU via ioeventfd/irqfd; VFIO + SR-IOV gives direct hardware access guarded by IOMMU DMA remapping.',
          visual: (
            <CheckQuestion
              scenario="A high-frequency ML training cluster passes an SR-IOV Virtual Function (VF) of a 200 Gbps RDMA NIC directly into each guest VM using Linux VFIO."
              prompt="Which hardware component prevents a compromised guest OS from programming its VF to DMA-overwrite the host hypervisor kernel's memory?"
              options={[
                {
                  id: 'a',
                  label: 'The VMCS I/O Bitmap inside VMX Root mode intercepts every DMA memory burst',
                  detail: 'VMCS bitmaps inspect PCIe bus-master transfers before DRAM writes.',
                },
                {
                  id: 'b',
                  label: 'The IOMMU (Intel VT-d / AMD-Vi), which remaps device IOVA/GPA addresses against that VF domain’s isolated HPA page tables',
                  detail: 'Any DMA outside the VM’s mapped HPA frames raises an IOMMU DMAR fault and is dropped in silicon.',
                },
                {
                  id: 'c',
                  label: 'ioeventfd + irqfd, which validate every DMA packet inside QEMU userspace',
                  detail: 'ioeventfd inspects physical PCIe DMA descriptors on the host.',
                },
                {
                  id: 'd',
                  label: 'virtio-balloon, which unmaps host kernel pages from EPT whenever VFIO is attached',
                  detail: 'Ballooning prevents DMA by swapping host kernel pages to disk.',
                },
              ]}
              correctId="b"
              explanation="PCIe bus-master DMA bypasses CPU cores and CPU EPT entirely, going straight to the memory controller. The hardware IOMMU (Intel VT-d / AMD-Vi) sits on the PCIe root complex, isolates each VF by Bus:Device.Function (BDF) into its own translation domain, and translates GPA/IOVA → HPA while blocking any DMA targeting unmapped host kernel RAM."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Debrief:</strong> Option B is correct because PCIe bus-master DMA travels directly between the
                NIC and the memory controller, bypassing CPU cores and CPU EPT entirely. Only the hardware{' '}
                <strong>IOMMU</strong> (Intel VT-d / AMD-Vi) at the PCIe root complex inspects the originating{' '}
                <code>BDF</code>, translates the device&apos;s <code>IOVA</code>/<code>GPA</code> to an isolated{' '}
                <code>HPA</code>, and blocks rogue writes via <code>DMAR</code> faults.
              </p>
              <p>
                Why the other options fail: Option A wrongly places DMA behind VMCS I/O bitmaps; Option C mistakes{' '}
                <code>ioeventfd</code>/<code>irqfd</code> (virtio doorbell signaling) for hardware DMA protection;
                Option D describes ballooning (which cannot even run while VFIO pins guest RAM). Also note the{' '}
                <strong>IOMMU Group</strong> rule: devices behind a non-ACS PCIe switch must be passed through together
                because peer-to-peer switch traffic bypasses the root IOMMU.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'live-migration-nested-confidential-sota',
      number: '10.2.3',
      title: 'Live Migration, Firecracker Snapshots, Nested VMs & Confidential Computing',
      depth: 'sota',
      summary:
        'Analyze Pre-Copy vs. Post-Copy Live Migration convergence math, Firecracker CoW snapshots and the PRNG duplication pitfall, Turtles Nested Virtualization (VMCS shadowing & EPT flattening), SOTA Confidential Computing (AMD SEV-SNP & Intel TDX), and run the interactive VirtualizationHypervisorLab.',
      prerequisites: ['Section 10.2.1 (EPT/NPT)', 'Section 10.2.2 (virtio/VFIO)'],
      terms: [
        'Pre-Copy vs. Post-Copy Migration',
        'Page Modification Logging (PML)',
        'Firecracker MicroVM',
        'Nested Virtualization (VMCS Shadowing)',
        'Trusted Computing Base (TCB)',
        'AMD SEV-SNP (Reverse Map Table)',
        'Intel TDX (Trust Domain Extensions)',
      ],
      slides: [
        {
          id: 'live-migration-precopy-postcopy',
          title: 'Live Migration: Pre-Copy Dirty-Page Convergence vs. Post-Copy',
          subtitle: 'Moving a running VM across hosts with sub-50 ms pause—and what breaks when dirty rate exceeds bandwidth',
          tag: 'SOTA · Live Migration',
          fragments: 2,
          takeaway:
            'Pre-Copy converges iff workload dirty rate D < link bandwidth B (tracked by hardware PML/EPT dirty bits); when D ≥ B, hypervisors fall back to Auto-Converge throttling or Post-Copy demand paging.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <MathFormula
                  tex="\text{Pre-Copy Convergence: } D < B \implies R_k = R_0 \left(\frac{D}{B}\right)^k \to \text{Stun } < 50\text{ ms}"
                  display
                />
              </div>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Worked Example: 16 GiB VM over a 10 Gbps Link (B = 1.25 GB/s)
                </div>
                <div className="lab-grid-2" style={{ marginTop: '0.35rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <div>
                    <strong style={{ color: 'var(--ok)' }}>Case A — Convergent (D = 4 Gbps = 0.5 GB/s, D/B = 0.4):</strong>
                    <div className="mono" style={{ fontSize: '0.74rem', marginTop: '0.2rem' }}>
                      R1: 16 GB (12.8 s) → 6.4 GB dirty → R2: 2.56 GB → R3: 1.02 GB → R4: 0.41 GB → R5: 0.16 GB → R6: 64 MB (~51 ms stun!)
                    </div>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--danger)' }}>Case B — Divergent (D = 12 Gbps = 1.5 GB/s, D/B = 1.2):</strong>
                    <div className="mono" style={{ fontSize: '0.74rem', marginTop: '0.2rem' }}>
                      R1: 16 GB (12.8 s) → 1.5×12.8 = 19.2 GB dirtied (all 16 GB!) → R2..Rk stay stuck at 16 GB → Auto-Converge or Post-Copy!
                    </div>
                  </div>
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Iterative Pre-Copy &amp; Page Modification Logging (PML)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Round 1</strong> copies all VM RAM while the guest runs. Hardware{' '}
                      <strong>EPT Accessed/Dirty (A/D) bits</strong> and Intel{' '}
                      <strong>Page Modification Logging (PML)</strong> append every dirtied <code>GPA</code> into a 512-entry
                      hardware ring buffer without exiting to KVM on every write! Rounds <code>2..k</code> ship only
                      dirtied pages until remaining RAM fits in a &lt;50 ms <strong>Stop-and-Copy</strong> stun +
                      gratuitous <strong>Address Resolution Protocol (ARP)</strong> update.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Divergence Failure Mode &amp; Post-Copy Trade-Off
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If a write-heavy database dirties RAM faster than network bandwidth (<code>D &gt; B</code>),
                      Pre-Copy never converges! Fix A: <strong>Auto-Converge</strong> injects idle duty cycles to
                      throttle guest vCPUs until <code>D &lt; B</code>. Fix B: <strong>Post-Copy</strong> pauses once,
                      transfers CPU/<code>VMCS</code> state, resumes on the target immediately, and fetches missing
                      pages over the <strong>Wide Area Network (WAN)</strong>/LAN via <code>userfaultfd</code>—at the
                      risk of permanent VM loss if the source host crashes mid-flight!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the geometric series and the worked <strong>16 GiB / 10 Gbps</strong> comparison step by
                step:
              </p>
              <ol>
                <li>
                  <strong>How KVM tracks dirty pages cheaply (PML):</strong> Instead of write-protecting every EPT leaf
                  page and paying a VM-Exit on each store, Intel <strong>Page Modification Logging (PML)</strong> uses
                  hardware EPT Dirty bits to log up to 512 dirtied <code>GPA</code>s directly into a ring buffer,
                  raising a single VM-Exit only when the buffer fills.
                </li>
                <li>
                  <strong>Case A — Convergent Pre-Copy (<MathFormula tex="D = 0.5\text{ GB/s} < B = 1.25\text{ GB/s}" />):</strong>{' '}
                  Because <MathFormula tex="D/B = 0.4 < 1" />, each round shrinks the dirty set exponentially via{' '}
                  <MathFormula tex="R_k = R_0 (0.4)^k" />: <code>16 GB → 6.4 GB → 2.56 GB → 1.02 GB → 0.41 GB → 0.16 GB → 64 MB</code>.
                  At 64 MB, copying takes ~51 ms at 1.25 GB/s, so KVM pauses the VM briefly (Stop-and-Copy), ships
                  CPU/VMCS state plus the final 64 MB, emits a gratuitous ARP so top-of-rack switches re-learn the MAC,
                  and resumes on the target.
                </li>
                <li>
                  <strong>Case B — Divergent Pre-Copy (<MathFormula tex="D = 1.5\text{ GB/s} > B = 1.25\text{ GB/s}" />):</strong>{' '}
                  During the 12.8 s Round-1 transfer, the VM dirties <MathFormula tex="1.5 \times 12.8 = 19.2\text{ GB}" />{' '}
                  (all 16 GB of RAM!). Every round stays stuck at 16 GB forever unless the VMM either throttles vCPUs
                  with <strong>Auto-Converge</strong> (forcing <MathFormula tex="D < B" />) or switches to{' '}
                  <strong>Post-Copy</strong>.
                </li>
              </ol>
              <Callout kind="invariant" title="Reliability Asymmetry: Pre-Copy vs. Post-Copy">
                During <strong>Pre-Copy</strong>, the source host holds a complete consistent image right until final
                cutover—if the network drops, the source simply keeps running. During <strong>Post-Copy</strong>, live
                writes mutate the target while un-migrated pages still sit on the source, so a source crash mid-flight
                destroys the VM!
              </Callout>
            </>
          ),
          terms: ['Pre-Copy vs. Post-Copy Migration', 'Page Modification Logging (PML)'],
          references: [
            {
              label: 'Live Migration of Virtual Machines',
              authors: 'C. Clark, K. Fraser, S. Hand, J. G. Hansen, E. Jul, C. Limpach, I. Pratt, A. Warfield',
              venue: 'NSDI',
              year: 2005,
            },
            {
              label: 'Post-Copy Based Live Virtual Machine Migration Using Adaptive Pre-Paging and Dynamic Self-Ballooning',
              authors: 'M. R. Hines, K. Gopalan',
              venue: 'VEE',
              year: 2009,
            },
          ],
        },
        {
          id: 'firecracker-cow-snapshots-prng',
          title: 'Serverless MicroVMs (Firecracker), CoW Snapshots & The PRNG Pitfall',
          subtitle: 'Sub-125 ms VM isolation—and the subtle cryptographic hazard of cloning live memory snapshots',
          tag: 'SOTA · MicroVMs & Snapshots',
          fragments: 2,
          takeaway:
            'Firecracker trims VMM overhead to ~5 MiB in memory-safe Rust and restores Copy-on-Write (CoW) VM snapshots in milliseconds—but cloning one snapshot across N invocations duplicates PRNG/TLS state unless re-seeded!',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. Firecracker MicroVM &amp; CoW Snapshot Restore
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Instead of QEMU&apos;s millions of lines of legacy BIOS/USB/VGA C code,{' '}
                    <strong>Firecracker</strong> (AWS Lambda / Fargate) is a tiny Rust VMM exposing only{' '}
                    <code>virtio-net</code>, <code>virtio-blk</code>, serial, and keyboard reset (~5 MiB per-VM overhead,
                    &lt;125 ms cold boot). With <strong>VM Snapshots</strong>, a pre-warmed VM&apos;s guest RAM file is{' '}
                    <code>mmap()</code>-ed read-only/CoW across <code>N</code> clones and demand-paged via{' '}
                    <code>userfaultfd</code> in milliseconds!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Production Cryptographic Pitfall: Cloned PRNG / TLS State
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    When 1,000 serverless MicroVMs resume from the <em>exact same</em> CoW memory snapshot, their guest
                    kernel <strong>Pseudorandom Number Generator (PRNG / CRNG)</strong>, user-space OpenSSL buffers,
                    and <strong>Transport Layer Security (TLS)</strong> session nonces start in{' '}
                    <strong>identical state</strong>—causing catastrophic nonce reuse and duplicate UUIDs! Fix: expose an{' '}
                    <strong>Advanced Configuration and Power Interface (ACPI) VM Generation ID (<code>VMGENID</code>)</strong>{' '}
                    interrupt so guest kernels immediately wipe &amp; re-seed from <code>virtio-rng</code> upon restore.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels to understand how serverless platforms achieve millisecond VM boot times—and
                the hidden cryptography bug that bites naive snapshot cloning:
              </p>
              <ol>
                <li>
                  <strong>Panel 1 (Minimal Rust VMM + CoW Snapshot Restore):</strong> QEMU carries millions of lines of
                  legacy BIOS/USB/VGA code. <strong>Firecracker</strong> strips the VMM down to memory-safe Rust with
                  only <code>virtio-net</code>, <code>virtio-blk</code>, serial, and a keyboard reset controller (~5 MiB
                  RAM overhead, &lt;125 ms cold boot). Better yet, snapping a booted microVM saves its CPU/device
                  state + RAM file so <code>N</code> clones can <code>mmap()</code> the memory file read-only/CoW and
                  demand-page via <code>userfaultfd</code> in single-digit milliseconds.
                </li>
                <li>
                  <strong>Panel 2 (The Cloned PRNG / Nonce Hazard):</strong> Every clone restored from the same memory
                  file begins executing at the exact same instruction with the exact same kernel entropy pool (CRNG) and
                  user-space PRNG bytes! Without intervention, 1,000 clones will pick identical UUIDs and reuse TLS/AES
                  nonces—catastrophically breaking confidentiality.
                </li>
                <li>
                  <strong>Defense-in-Depth Fix (<code>ACPI VMGENID</code>):</strong> Hypervisors bump a 128-bit{' '}
                  <code>VMGENID</code> memory region and trigger an ACPI interrupt upon restore so the Linux kernel
                  (5.18+) immediately re-seeds its CRNG from <code>virtio-rng</code>.
                </li>
              </ol>
              <Callout kind="pitfall" title="Snapshot Clones Break More Than Just /dev/urandom">
                Even if the Linux kernel handles <code>VMGENID</code>, user-space libraries (Go <code>math/rand</code>,
                OpenSSL DRBG caches, Java <code>SecureRandom</code>, or pre-established database connection pools) may
                have cached secrets or nonces in user heap <em>before</em> the snapshot was taken! Production serverless
                platforms either snapshot before user-code entropy init or run explicit post-restore hooks.
              </Callout>
            </>
          ),
          terms: ['Firecracker MicroVM'],
          references: [
            {
              label: 'Firecracker: Lightweight Virtualization for Serverless Applications',
              authors: 'A. Agache, M. Brooker, A. Iordache, A. Liguori, R. Neugebauer, P. Piwonka, D.-M. Popa',
              venue: 'NSDI',
              year: 2020,
            },
          ],
        },
        {
          id: 'nested-virtualization-turtles',
          title: 'Nested Virtualization (Turtles): VMCS Shadowing & EPT Flattening',
          subtitle: 'Running L2 VMs inside an L1 Guest Hypervisor on L0 hardware without 3D walks or trap explosions',
          tag: 'SOTA · Nested Virtualization',
          fragments: 2,
          takeaway:
            'In nested virtualization (L0 → L1 → L2), Intel VMCS Shadowing prevents L1 VMREAD/VMWRITE from exiting to L0, while EPT Flattening merges EPT01 ∘ EPT12 into EPT02 to avoid 3D page-table walks.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Turtles Multiplexing &amp; VMCS Shadowing
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Modern CI runners, cloud-in-cloud labs, and macOS/Windows Linux VMs run an <strong>L2</strong> VM
                    inside an <strong>L1</strong> KVM guest atop bare-metal <strong>L0</strong>. Because only{' '}
                    <code>L0</code> owns real <code>VMX Root</code>, every <code>L1</code> <code>VMREAD</code>,{' '}
                    <code>VMWRITE</code>, and <code>VMRESUME</code> originally trapped to <code>L0</code>!{' '}
                    <strong>Intel VMCS Shadowing</strong> gives <code>L1</code> hardware access to a shadow{' '}
                    <code>VMCS02</code> pointer so ordinary <code>VMREAD/VMWRITE</code> execute inside <code>L1</code>{' '}
                    with zero <code>L0</code> exits.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. EPT Flattening (EPT₀₁ ∘ EPT₁₂ → EPT₀₂)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Silicon only walks <strong>2 dimensions</strong> (Guest PT + 1 EPT), never 3! If <code>L0</code>{' '}
                    emulated 3 levels in software, a TLB miss would explode toward <MathFormula tex="O(4^3)" />{' '}
                    accesses. Instead, <code>L0</code> KVM composes <code>L1</code>&apos;s guest EPT (<code>EPT12</code>)
                    with its own host EPT (<code>EPT01</code>) into a single flattened hardware table{' '}
                    <strong><code>EPT02</code></strong> (<code>L2 GPA → L0 HPA</code>) when entering <code>L2</code>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two mechanisms pioneered by the <strong>Turtles Project (OSDI 2010)</strong> that allow
                an <strong>L2</strong> VM to run inside an <strong>L1</strong> guest hypervisor on bare-metal{' '}
                <strong>L0</strong> without crippling overhead:
              </p>
              <ol>
                <li>
                  <strong>Panel 1 — Multiplexing <code>VMCS</code> via VMCS Shadowing:</strong> Hardware only has one
                  level of <code>VMX Root</code> (<code>L0</code>). Without hardware help, every <code>L1</code>{' '}
                  <code>VMREAD</code>/<code>VMWRITE</code> to configure its <code>L2</code> VMCS (<code>VMCS12</code>)
                  would trap to <code>L0</code>! With <strong>Intel VMCS Shadowing</strong>, <code>L0</code> merges{' '}
                  <code>VMCS01</code> and <code>VMCS12</code> into a real hardware <strong><code>VMCS02</code></strong>{' '}
                  and sets a shadow link pointer so <code>L1</code>&apos;s ordinary <code>VMREAD</code>/<code>VMWRITE</code>{' '}
                  instructions read/write <code>VMCS12</code> natively at full speed—exiting to <code>L0</code> only on{' '}
                  <code>VMLAUNCH</code>/<code>VMRESUME</code>.
                </li>
                <li>
                  <strong>Panel 2 — EPT Flattening (<MathFormula tex="\text{EPT}_{01} \circ \text{EPT}_{12} \to \text{EPT}_{02}" />):</strong>{' '}
                  Silicon MMUs only walk 2 dimensions (Guest PT + 1 EPT), never 3 (which would explode toward{' '}
                  <MathFormula tex="4^3 = 64+" /> accesses). Therefore, <code>L0</code> KVM composes{' '}
                  <code>L1</code>&apos;s guest EPT (<code>EPT12</code>: L2 GPA → L1 GPA) with its own host EPT (
                  <code>EPT01</code>: L1 GPA → L0 HPA) into a single flattened hardware table{' '}
                  <strong><code>EPT02</code></strong> (<code>L2 GPA → L0 HPA</code>) loaded whenever entering{' '}
                  <code>L2</code>.
                </li>
              </ol>
            </>
          ),
          terms: ['Nested Virtualization (VMCS Shadowing)'],
          references: [
            {
              label: 'The Turtles Project: Design and Implementation of Nested Virtualization',
              authors: 'M. Ben-Yehuda, M. D. Day, Z. Dubitzky, M. Factor, N. Har’El, A. Gordon, A. Liguori, O. Wasserman, B.-A. Yassour',
              venue: 'OSDI',
              year: 2010,
            },
          ],
        },
        {
          id: 'confidential-vms-sev-snp-tdx-staff',
          title: 'Confidential VMs (AMD SEV-SNP, Intel TDX) & Staff Production Diagnostics',
          subtitle: 'Removing the cloud hypervisor from the Trusted Computing Base (TCB) — plus live fleet triage',
          tag: 'SOTA · Confidential Compute & Ops',
          fragments: 3,
          takeaway:
            'AMD SEV-SNP (Reverse Map Table) and Intel TDX (SEAM + Secure EPT) cryptographically isolate guest memory and registers even from a compromised Ring-0 KVM hypervisor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ConfidentialVmTcbSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. AMD SEV-SNP &amp; Reverse Map Table (RMP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>AMD Secure Encrypted Virtualization – Secure Nested Paging (SEV-SNP)</strong> uses AMD&apos;s{' '}
                      on-die <strong>Platform Security Processor (PSP)</strong> as a hardware{' '}
                      <strong>Root of Trust (RoT)</strong>, encrypts each VM&apos;s RAM with an{' '}
                      <strong>Advanced Encryption Standard XTS (AES-XTS)</strong> key inside the memory controller,
                      encrypts VM-Exit register state, and enforces a hardware <strong>Reverse Map Table (RMP)</strong>{' '}
                      mapping every <code>HPA</code> to at most one <code>(ASID, GPA)</code>—defeating hypervisor
                      page-remapping and replay attacks!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Intel TDX (Trust Domain Extensions)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Intel Trust Domain Extensions (TDX)</strong> isolates guest &ldquo;Trust Domains&rdquo;
                      using an Intel-signed <strong>TDX Module</strong> running in <strong>Secure Arbitration Mode (SEAM)</strong>{' '}
                      (a hardware-isolated CPU mode outside host KVM), hardware-verified <strong>Secure EPT (SEPT)</strong>{' '}
                      preventing host tampering with private page mappings, and cryptographic remote attestation before
                      releasing tenant keys.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Staff / Principal Fleet CLI Triage
                    </div>
                    <pre style={{ margin: 0, padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.71rem', overflowX: 'auto' }}>
                      <code>{`# Top VM-exit culprits on KVM host:
kvm_stat -1
perf kvm --host stat report

# Guest steal time & IOMMU/Confidential verify:
mpstat -P ALL 1        # watch %st (>5% = contention)
dmesg | grep -E "SEV|TDX|DMAR|IOMMU"
numactl --hardware && lscpu`}</code>
                    </pre>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across <code>ConfidentialVmTcbSvg</code>, the two silicon architectures, and the fleet CLI snippet:
              </p>
              <ol>
                <li>
                  <strong>Standard VM vs. Confidential VM TCB (Diagram):</strong> In a standard VM, host Linux + KVM +
                  QEMU sits <em>inside</em> the <strong>Trusted Computing Base (TCB)</strong>—a compromised cloud root
                  user or cold-boot DRAM probe can read plaintext guest RAM and VMCS registers. Confidential VMs remove
                  the entire host hypervisor from the TCB: KVM still schedules vCPUs and allocates memory, but sees only
                  AES-XTS ciphertext!
                </li>
                <li>
                  <strong>Panel 1 — AMD SEV-SNP &amp; RMP:</strong> First-generation SEV encrypted RAM, which stopped
                  passive snooping—but a rogue hypervisor still controlled <code>NPT</code> page tables and could map
                  two victim <code>GPA</code>s to one ciphertext frame or replay stale encrypted blocks. SEV-SNP&apos;s{' '}
                  <strong>PSP</strong> (on-die security co-processor) and hardware <strong>Reverse Map Table (RMP)</strong>{' '}
                  bind every <code>HPA</code> to at most one <code>(ASID, GPA)</code> and require guest{' '}
                  <code>PVALIDATE</code> confirmation.
                </li>
                <li>
                  <strong>Panel 2 — Intel TDX (<code>SEAM</code> &amp; <code>SEPT</code>):</strong> Runs an Intel-signed
                  TDX Module in hardware-isolated <strong>SEAM</strong> mode (unreachable by host KVM) and protects
                  private guest pages with <strong>Secure EPT (SEPT)</strong> alongside remote hardware attestation.
                </li>
                <li>
                  <strong>Panel 3 — Production Fleet CLI Triage:</strong> Use <code>kvm_stat -1</code> /{' '}
                  <code>perf kvm</code> on the host to pinpoint exit storms, <code>mpstat -P ALL 1</code> in the guest
                  for <code>%st &gt; 5%</code> CPU contention, <code>dmesg | grep -E &quot;SEV|TDX|DMAR|IOMMU&quot;</code>{' '}
                  to confirm hardware isolation is active, and <code>numactl --hardware</code> to check NUMA pinning.
                </li>
              </ol>
              <Callout kind="research" title="2024–2026 Frontier: Confidential GPUs &amp; Shared TDX/SEV I/O">
                Modern confidential computing extends beyond CPUs via <strong>PCIe TDISP</strong> (TEE Device Interface
                Security Protocol) and Confidential GPU computing (e.g., NVIDIA H100/Blackwell CC mode), encrypting
                PCIe/NVLink DMA payloads so AI inference weights stay outside the cloud host&apos;s{' '}
                <strong>Trusted Computing Base (TCB)</strong> end-to-end.
              </Callout>
            </>
          ),
          terms: [
            'Trusted Computing Base (TCB)',
            'AMD SEV-SNP (Reverse Map Table)',
            'Intel TDX (Trust Domain Extensions)',
          ],
          references: [
            {
              label: 'AMD SEV-SNP: Strengthening VM Isolation with Integrity Protection and More',
              authors: 'AMD',
              venue: 'AMD White Paper',
              year: 2020,
            },
            {
              label: 'Intel Trust Domain Extensions (Intel TDX) Architecture Specification',
              authors: 'Intel Corporation',
              venue: 'Intel Architecture Spec',
            },
          ],
        },
        {
          id: 'interactive-lab-virtualization',
          title: 'Interactive Lab: Virtualization & Hypervisor Internals Simulator',
          subtitle: 'Predict → Observe → Explain across VM-Exits, 2D EPT Walks, virtio/VFIO & Live Migration',
          tag: 'Interactive Lab · Step-0 POE',
          fragments: 0,
          takeaway:
            'Trace hardware VM-Exits, 24-access EPT walks vs. VPID/2 MiB huge pages, virtio/VFIO I/O paths, and Live Migration dirty-page convergence step by step.',
          visual: <VirtualizationHypervisorLab />,
          notes: (
            <>
              <p>
                Use this 4-mode simulator in <strong>Predict → Observe → Explain</strong> order—always select a
                prediction at Step 1 before advancing to Step 4:
              </p>
              <ol>
                <li>
                  <strong>Tab 1 (VM-Exit &amp; KVM_RUN):</strong> Step through an <code>OUTB 0x3F8</code> instruction in
                  VMX Non-Root hitting the VMCS I/O Bitmap, exiting to <code>kvm.ko</code> (<code>EXIT_REASON=30</code>),
                  returning <code>KVM_EXIT_IO</code> to userspace, and re-entering via <code>VMRESUME</code>.
                </li>
                <li>
                  <strong>Tab 2 (2D EPT Walk vs. VPID):</strong> Toggle between <code>4 KiB + No VPID</code>,{' '}
                  <code>4 KiB + VPID</code>, and <code>2 MiB Huge + VPID</code> to watch cold miss walks drop from{' '}
                  <code>24</code> to <code>15</code> accesses, post-exit TLB hits jump from <code>24</code> walks to{' '}
                  <code>0</code>, and TLB reach expand from <code>2 MiB</code> to <code>1 GiB</code>.
                </li>
                <li>
                  <strong>Tab 3 (virtio Rings vs. VFIO):</strong> Contrast MMIO register traps,{' '}
                  <code>virtio</code> + <code>vhost</code> (<code>ioeventfd</code>/<code>irqfd</code>), and{' '}
                  <code>VFIO + IOMMU + SR-IOV</code> pass-through.
                </li>
                <li>
                  <strong>Tab 4 (Live Migration Convergence):</strong> Switch between <code>Convergent</code> (
                  <code>D = 250 MiB/s &lt; B = 1,000 MiB/s</code>, shrinking <code>16 GiB → 64 MiB</code> for a 32 ms
                  stun) and <code>Divergent</code> (<code>D = 1,250 MiB/s &gt; B</code>, stuck at 16 GiB until
                  Auto-Converge or Post-Copy intervenes).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-memory-io-migration-sota',
          title: 'Retrieval Check: Migration, Snapshot Pitfalls & Confidential VMs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.3',
          fragments: 0,
          takeaway:
            'Pre-Copy diverges when dirty rate exceeds bandwidth, Firecracker CoW snapshots require VMGENID CRNG re-seeding, and SEV-SNP RMP blocks hypervisor page-remapping attacks.',
          visual: (
            <CheckQuestion
              scenario="A cloud security team deploys Confidential VMs on AMD SEV-SNP and restores multi-tenant Firecracker microVMs from shared Copy-on-Write (CoW) memory snapshots."
              prompt="Which pair accurately explains (1) how SEV-SNP prevents a compromised KVM hypervisor from remapping/replaying encrypted guest RAM pages, and (2) what critical bug occurs if cloned snapshots omit VMGENID?"
              options={[
                {
                  id: 'a',
                  label: '(1) SEV-SNP uses Shadow Page Tables to encrypt guest RAM; (2) cloned snapshots suffer 24-access EPT walk deadlocks',
                  detail: 'Shadow Page Tables block hypervisor replay attacks.',
                },
                {
                  id: 'b',
                  label: '(1) SEV-SNP turns off the IOMMU on every VM-Exit; (2) cloned snapshots cause %st steal time to hit 100%',
                  detail: 'Disabling IOMMU isolates host memory from guest DMA.',
                },
                {
                  id: 'c',
                  label: '(1) SEV-SNP uses ioeventfd to validate guest writes; (2) cloned snapshots force Post-Copy migration divergence',
                  detail: 'ioeventfd hashes every encrypted guest page.',
                },
                {
                  id: 'd',
                  label: '(1) SEV-SNP enforces a hardware Reverse Map Table (RMP) binding each HPA to one (ASID, GPA); (2) cloned snapshots duplicate guest PRNG/TLS nonce state',
                  detail: 'RMP rejects unauthorized page remaps, while VMGENID forces guest CRNG re-seeding on snapshot restore.',
                },
              ]}
              correctId="d"
              explanation="AMD SEV-SNP adds a hardware Reverse Map Table (RMP) that enforces strict 1-to-1 HPA → (ASID, GPA) ownership so a malicious hypervisor cannot remap or replay ciphertext frames. For Firecracker CoW memory snapshots, restoring multiple VMs from one frozen RAM image duplicates kernel PRNG/CRNG entropy and TLS nonces unless ACPI VMGENID triggers immediate re-seeding."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Debrief:</strong> Option D synthesizes two independent security invariants from this chapter:
                (1) in <strong>AMD SEV-SNP</strong>, encrypting memory alone is insufficient if an untrusted hypervisor
                can still remap <code>GPA → HPA</code> in <code>NPT</code>; the hardware{' '}
                <strong>Reverse Map Table (RMP)</strong> enforces strict 1-to-1 <code>HPA → (ASID, GPA)</code> ownership
                so remapping or replay attacks fault immediately; and (2) in <strong>Firecracker CoW snapshots</strong>,
                forking multiple VMs from one frozen memory image clones kernel PRNG/CRNG state and TLS nonces unless{' '}
                <code>ACPI VMGENID</code> forces immediate reseeding.
              </p>
              <p>
                Why the other options fail: Option A mixes up Shadow Page Tables with SEV-SNP; Option B wrongly claims
                disabling the IOMMU isolates DMA; Option C confuses <code>ioeventfd</code> (virtio I/O signaling) with
                encrypted-memory integrity.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
