import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function HypervisorVsNitroSvg() {
  return (
    <svg
      viewBox="0 0 840 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of traditional host-emulated KVM/QEMU hypervisor running I/O on host CPU cores versus AWS Nitro offloading VPC, EBS, and control plane to dedicated PCIe cards"
    >
      <defs>
        <marker id="hv-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="hv-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Traditional Hypervisor */}
      <rect x="12" y="10" width="400" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        A. Traditional Host Hypervisor (Domain-0 / QEMU)
      </text>
      <text x="28" y="48" fontSize="9.8" fill="var(--text-muted)">
        Host Central Processing Unit (CPU) shares cycles with Tenant VMs
      </text>

      <rect x="28" y="62" width="176" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="116" y="83" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tenant VM 1
      </text>
      <text x="116" y="99" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Guest OS + Virtio
      </text>

      <rect x="218" y="62" width="178" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="307" y="83" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tenant VM 2
      </text>
      <text x="307" y="99" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Guest OS + Virtio
      </text>

      <line x1="116" y1="110" x2="116" y2="128" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#hv-arr-warn)" />
      <line x1="307" y1="110" x2="307" y2="128" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#hv-arr-warn)" />

      <rect x="28" y="132" width="368" height="50" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="212" y="153" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Host Kernel (KVM) + QEMU I/O + Software Switch
      </text>
      <text x="212" y="170" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Steals ~15–30% CPU &amp; RAM · VM Exit traps on I/O
      </text>

      <rect x="28" y="194" width="368" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="212" y="214" textAnchor="middle" fontSize="10" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        Physical Network Card (NIC) + Local Solid-State Drive (SSD)
      </text>

      {/* Right: AWS Nitro Architecture */}
      <rect x="428" y="10" width="400" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. AWS Nitro Hardware Offload Architecture
      </text>
      <text x="444" y="48" fontSize="9.8" fill="var(--text-muted)">
        Dedicated PCIe cards absorb Virtualization &amp; Network I/O
      </text>

      <rect x="444" y="62" width="176" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="532" y="85" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tenant VM 1
      </text>
      <text x="532" y="102" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        ~99%+ Host CPU/RAM
      </text>
      <text x="532" y="116" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct Virtual Function
      </text>

      <rect x="634" y="62" width="178" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="723" y="85" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tenant VM 2
      </text>
      <text x="723" y="102" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        ~99%+ Host CPU/RAM
      </text>
      <text x="723" y="116" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct Storage Queue
      </text>

      <rect x="444" y="132" width="368" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="628" y="151" textAnchor="middle" fontSize="9.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        Thin Passive KVM Hypervisor (&lt; 1% CPU)
      </text>

      <line x1="532" y1="162" x2="532" y2="180" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#hv-arr-ok)" />
      <line x1="723" y1="162" x2="723" y2="180" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#hv-arr-ok)" />

      <rect x="444" y="184" width="368" height="42" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="628" y="202" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        PCIe Nitro Cards: Network · Block Storage · Security Chip
      </text>
      <text x="628" y="218" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero-copy Direct Memory Access · Hardware Root-of-Trust
      </text>
    </svg>
  );
}

function NitroBoardTopologySvg() {
  const cards = [
    {
      x: 24,
      title: 'Nitro Card for VPC',
      sub: 'ENA VF + SDN',
      line1: 'Geneve Encap / Decap',
      line2: 'Stateful Security Groups',
      tone: 'accent' as const,
    },
    {
      x: 224,
      title: 'Nitro Card for EBS',
      sub: 'NVMe PCIe Target',
      line1: 'Presents Block as NVMe',
      line2: 'Streams via SRD Fabric',
      tone: 'teal' as const,
    },
    {
      x: 424,
      title: 'Nitro Local Storage',
      sub: 'Instance SSD NVMe',
      line1: 'Hardware AES-XTS Crypt',
      line2: 'Wear-Leveling Offload',
      tone: 'purple' as const,
    },
    {
      x: 624,
      title: 'Nitro Controller + Chip',
      sub: 'Root-of-Trust (RoT)',
      line1: 'SPI Flash Write-Protect',
      line2: 'Signed gRPC Control API',
      tone: 'ok' as const,
    },
  ];

  const toneColors = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="AWS Nitro motherboard topology showing host CPU and DRAM connected over a PCIe bus to four dedicated Nitro offload cards"
    >
      <defs>
        <marker id="nitro-arr-bus" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Host CPU + DRAM */}
      <rect x="24" y="22" width="792" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="42" y="45" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Host Server Motherboard: Tenant CPUs + Dynamic RAM (DRAM) + Input-Output Memory Management Unit (IOMMU)
      </text>
      <text x="42" y="64" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Extended Page Tables (EPT) + Thin KVM/VFIO Virtual Machine Monitor (VMM) · Zero interactive SSH
      </text>

      {/* PCIe Bus Bar */}
      <rect x="24" y="96" width="792" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="420" y="112" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        PCIe Gen4 / Gen5 Root Complex + IOMMU DMA Isolation Boundary
      </text>

      {/* 4 Nitro Cards */}
      {cards.map((card) => {
        const c = toneColors[card.tone];
        const midX = card.x + 96;
        return (
          <g key={card.title}>
            <line
              x1={midX}
              y1="120"
              x2={midX}
              y2="136"
              stroke="var(--border-strong)"
              strokeWidth="1.8"
              markerEnd="url(#nitro-arr-bus)"
            />
            <rect x={card.x} y="140" width="192" height="80" rx="8" fill={c.fill} stroke={c.stroke} strokeWidth="1.6" />
            <text x={midX} y="160" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
              {card.title}
            </text>
            <text x={midX} y="177" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.text}>
              {card.sub}
            </text>
            <text x={midX} y="195" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
              {card.line1}
            </text>
            <text x={midX} y="210" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
              {card.line2}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const hardwareVirtualizationAndNitroTopic: Topic = {
  id: 'hardware-virtualization-and-nitro',
  number: '2.1',
  title: 'Hardware Virtualization, KVM/VFIO & the AWS Nitro Offload',
  summary:
    'Why multi-tenant cloud hosts isolate untrusted guests via hardware virtualization, how software-emulated I/O creates the Hypervisor Tax, and how AWS Nitro + KVM/VFIO + SR-IOV eliminate host-CPU virtualization overhead.',
  status: 'ready',
  sections: [
    {
      id: 'virtualization-isolation-and-hypervisor-tax',
      number: '2.1.1',
      title: 'Bare-Metal Virtualization, Multi-Tenancy & the Hypervisor Tax',
      depth: 'concept',
      summary:
        'Contrast shared-kernel OS containers with hardware-assisted Virtual Machines (VMs), then trace why traditional QEMU/virtio I/O emulation burns 15–30% of host CPU cores.',
      prerequisites: ['cloud-04-foundations (Control vs. Data Plane & Compute Isolation Spectrum)'],
      terms: [
        'Hypervisor Tax',
        'VMExit',
        'Extended Page Tables (EPT)',
        'Virtio',
      ],
      slides: [
        {
          id: 'hypervisor-first-principles-onramp',
          title: 'First Principles: How a Hypervisor Isolates Tenants & Why VMExits Hurt',
          subtitle: 'CPU privilege rings, two-dimensional memory translation, and a 1-packet VMExit walkthrough',
          tag: 'Concept · First-Principles On-Ramp',
          fragments: 2,
          takeaway:
            'Hardware virtualization lets guest code run natively at near-100% speed until it touches a virtual device—every un-offloaded I/O instruction forces a costly VMExit trap into the host hypervisor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  padding: '0.55rem 0.8rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>On-Canvas Vocabulary Primer:</strong> <strong>Hypervisor / VMM</strong> (Virtual Machine
                Monitor) = software slicing one physical server into isolated VMs; <strong>KVM</strong> (Kernel-based
                Virtual Machine) = Linux kernel virtualization driver; <strong>QEMU</strong> = user-space device
                emulator; <strong>EPT</strong> (Extended Page Tables) = hardware table translating Guest RAM → Host RAM;{' '}
                <strong>VMExit</strong> = CPU trap pausing a guest VM to ask the host hypervisor for help;{' '}
                <strong>Virtio</strong> = standardized paravirtualized ring-buffer protocol for network/disk I/O.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Normal Compute: Zero Hypervisor Traps</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <strong>Intel VT-x / AMD-V</strong>, a tenant VM runs its own Linux kernel in hardware{' '}
                      <em>non-root Ring 0</em> directly on CPU cores. Memory pointers translate through two hardware page
                      tables (Guest Virtual → Guest Physical → Host Physical via <strong>EPT</strong>) at wire speed
                      without waking the host hypervisor.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Worked 1-Packet Trap: Why Device I/O Exits
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose Tenant VM 1 writes a doorbell register to send one 1,500-byte packet. Because the physical
                      NIC is shared, the CPU halts the VM (<strong>VMExit</strong>, saving registers &amp; polluting
                      caches), wakes host <strong>KVM + QEMU</strong> to copy/encapsulate the packet onto the real NIC,
                      and finally resumes the VM (<strong>VMEntry</strong>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before comparing traditional hypervisors against AWS Nitro hardware offload, lock in the exact hardware
                mechanism that runs inside every multi-tenant cloud server:
              </p>
              <ol>
                <li>
                  <strong>Why CPU &amp; RAM virtualization are already fast:</strong> Modern CPUs carry hardware{' '}
                  <code>VT-x</code> (Intel) or <code>AMD-V</code> extensions plus Extended Page Tables (<code>EPT</code>).
                  Normal arithmetic, system calls inside the guest OS, and RAM reads stay inside the guest’s isolated
                  CPU mode with zero host intervention.
                </li>
                <li>
                  <strong>Why I/O remained the bottleneck:</strong> A server only has one physical network card (NIC) and
                  one local disk controller, yet 20 tenant VMs share it. In traditional hypervisors, every guest packet
                  or disk flush traps via a <code>VMExit</code> into host software (<code>KVM + QEMU</code>) so the host
                  can enforce Virtual Private Cloud (VPC) firewall rules and multiplexing—burning host CPU cores on every
                  packet.
                </li>
              </ol>
            </>
          ),
          terms: ['Hypervisor Tax', 'VMExit', 'Extended Page Tables (EPT)', 'Virtio'],
        },
        {
          id: 'bare-metal-vs-multi-tenant-cloud',
          title: 'Cloud Multi-Tenancy: Why Hardware VMs Replaced Shared Kernels',
          subtitle: 'Comparing traditional host-emulated KVM/QEMU I/O against dedicated AWS Nitro PCIe offload',
          tag: 'Concept · Virtualization',
          fragments: 2,
          takeaway:
            'Hardware VMs isolate untrusted tenants with separate kernels and 2D EPT address translation, but traditional host hypervisors still sacrifice CPU and cache to emulate I/O.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HypervisorVsNitroSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Containers Alone Fall Short for Public Multi-Tenancy</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Linux namespaces share one host kernel across tenants: a single kernel syscall bug or side-channel
                      exposes neighbors. Hardware <strong>Virtual Machines (VMs)</strong> run distinct guest kernels in
                      non-root Central Processing Unit (CPU) rings guarded by <strong>Extended Page Tables (EPT)</strong>{' '}
                      translating Guest Physical Addresses to Host Physical Addresses.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. The Classic Hypervisor Tax (KVM + QEMU / Xen Dom0)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In traditional <strong>Kernel-based Virtual Machine (KVM)</strong> +{' '}
                      <strong>Quick Emulator (QEMU)</strong> fleets, host CPU cores still multiplex virtual Network
                      Interface Cards (NICs) and disks, stealing <strong>15–30%</strong> of billable compute and causing
                      noisy-neighbor jitter—motivating Amazon Web Services (AWS) <strong>Nitro</strong> PCIe offload.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every public cloud must solve two conflicting problems simultaneously: give untrusted tenants near-native
                bare-metal performance while enforcing an impenetrable security boundary between neighbors sharing the
                same physical motherboard.
              </p>
              <ul>
                <li>
                  <strong>Compute isolation is cheap in silicon:</strong> Modern Intel VT-x and AMD-V execute guest
                  user and kernel code natively on CPU cores, using two-dimensional page tables (Intel EPT / AMD NPT)
                  so memory references translate in hardware without hypervisor intervention on every pointer dereference.
                </li>
                <li>
                  <strong>Device I/O emulation is expensive:</strong> Unlike CPU instructions, network packets and block
                  storage requests historically trapped into a privileged host domain (Xen Dom0 or Linux KVM + QEMU) to
                  enforce Virtual Private Cloud (VPC) firewalling, storage encryption, and multi-tenant rate limits.
                </li>
              </ul>
              <Callout kind="invariant" title="Compute Virtualization Is Solved; I/O Virtualization Was the Bottleneck">
                Once hardware CPU extensions eliminated binary translation, virtually all remaining "Hypervisor Tax"
                (reserved cores, memory overhead, and P99 tail latency spikes) shifted into the virtualized network and
                storage I/O path.
              </Callout>
            </>
          ),
          terms: ['Hypervisor Tax', 'Extended Page Tables (EPT)'],
          references: [
            {
              label: 'kvm: the Linux Virtual Machine Monitor',
              authors: 'Kivity, A., Kamay, Y., Laor, D., Lublin, U., & Liguori, A.',
              venue: 'Proceedings of the Linux Symposium (OLS)',
              year: 2007,
            },
            {
              label: 'The AWS Nitro System',
              authors: 'Liguori, A.',
              venue: 'AWS re:Invent / Hot Chips',
              year: 2018,
            },
          ],
        },
        {
          id: 'hypervisor-tax-and-virtio-bottleneck',
          title: 'Inside the Hypervisor Tax: VMExit Traps & Virtio Packet Copies',
          subtitle: 'Tracing VMExits, context switches, and software OVS packet copies on the host CPU',
          tag: 'Concept · I/O Overhead',
          fragments: 0,
          takeaway:
            'Software virtio-net triggers VMExit traps, host kernel/userspace context switches, and shared-CPU packet processing that pollute guest caches and cap tail-latency predictability.',
          visual: (
            <SequenceDiagram
              title="Traditional Virtio Network Transmit Path: Guest VM → KVM Kernel → QEMU Host → Physical NIC"
              actors={[
                { id: 'guest', label: 'Guest VM', sublabel: 'virtio-net ring' },
                { id: 'kvm', label: 'KVM Kernel', sublabel: 'Host Ring 0 (VMExit)' },
                { id: 'qemu', label: 'QEMU + OVS', sublabel: 'Host Userspace / Bridge' },
                { id: 'nic', label: 'Physical NIC', sublabel: 'DMA Engine' },
              ]}
              steps={[
                {
                  from: 'guest',
                  to: 'guest',
                  label: '1. Enqueue tx descriptor in shared virtio ring',
                  detail: 'Guest OS prepares packet buffer in Guest Physical RAM and updates the virtqueue avail index.',
                  cost: '~0.2 us',
                },
                {
                  from: 'guest',
                  to: 'kvm',
                  label: '2. Doorbell PIO / MMIO write triggers VMExit',
                  detail: 'Writing the notify register via Programmed I/O (PIO) or Memory-Mapped I/O (MMIO) traps out of VMX non-root mode into host KVM kernel, flushing CPU pipeline state and adding TLB/cache pressure.',
                  cost: 'VMExit trap',
                  kind: 'fault',
                },
                {
                  from: 'kvm',
                  to: 'qemu',
                  label: '3. KVM wakes QEMU / vhost thread on host CPU',
                  detail: 'Host scheduler switches context onto a physical core—competing with other tenant VMs for L1/L2/L3 cache lines.',
                  cost: 'Context switch',
                  kind: 'fault',
                },
                {
                  from: 'qemu',
                  to: 'qemu',
                  label: '4. Host Software Switch (OVS / iptables / Encap)',
                  detail: 'Host CPU evaluates tenant security groups, connection tracking, and tunnel headers in software before queueing onto tap/NIC.',
                  cost: '~10–25 us',
                },
                {
                  from: 'qemu',
                  to: 'nic',
                  label: '5. Host NIC driver schedules Direct Memory Access (DMA)',
                  detail: 'Host NIC reads packet bytes over PCIe and transmits onto top-of-rack switch.',
                  cost: 'DMA TX',
                },
                {
                  from: 'kvm',
                  to: 'guest',
                  label: '6. VMEntry + virtual IRQ back to Guest VM',
                  detail: 'Guest resumes with a virtual Interrupt Request (IRQ) after losing L1/L2 cache warmth; under heavy Packets-Per-Second (PPS) bursts, host cores saturate first.',
                  cost: 'VMEntry',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice what goes wrong when millions of small packets per second traverse an emulated or paravirtualized{' '}
                <code>virtio</code> path backed by host CPU threads:
              </p>
              <ul>
                <li>
                  <strong>Asymmetric CPU Accounting:</strong> Even when a guest appears "idle" in its own metrics, noisy
                  neighbors blasting small UDP packets force host cores in <code>vhost</code>/<code>OVS</code> to run at
                  100%, starving unrelated tenants of scheduler slices and shared L3 cache.
                </li>
                <li>
                  <strong>Memory Reservation Tax:</strong> Cloud operators must reserve physical cores and gigabytes of
                  host RAM for Dom0/QEMU/management agents—capacity that can never be sold to customers.
                </li>
              </ul>
              <Callout kind="pitfall" title="Interrupt Coalescing Helps Throughput, Hurts Tail Latency">
                While batching descriptors (NAPI/eventfd coalescing) amortizes <code>VMExit</code> cost at high packet
                rates, batching waits introduce multi-microsecond jitter on RPC tail latency (P99/P99.9).
              </Callout>
            </>
          ),
          terms: ['VMExit', 'Virtio'],
          references: [
            {
              label: 'virtio: Towards a De-Facto Standard For Virtual I/O Devices',
              authors: 'Russell, R.',
              venue: 'ACM SIGOPS Operating Systems Review, 42(5)',
              year: 2008,
            },
          ],
        },
        {
          id: 'check-hypervisor-tax',
          title: 'Diagnostic Check: Hardware Virtualization & the Hypervisor Tax',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Hardware CPU/EPT extensions eliminate most compute overhead, leaving host-mediated device I/O (VMExits, host copies, and software SDN) as the dominant Hypervisor Tax.',
          visual: (
            <CheckQuestion
              scenario="A cloud provider runs 32-vCPU KVM instances using traditional QEMU/virtio-net backed by host Open vSwitch (OVS). When one tenant sends 800k small packets/sec, unrelated VMs on the same physical host suffer 20% throughput drops and P99 latency spikes."
              prompt="Which mechanism explains why compute-isolated VMs still experience noisy-neighbor degradation under this architecture?"
              options={[
                {
                  id: 'a',
                  label: 'Extended Page Tables (EPT) require a software trap on every guest memory read',
                  detail: 'Intel VT-x disables hardware TLB caching whenever two VMs share one host.',
                },
                {
                  id: 'b',
                  label: 'Host CPU cores execute VMExits, OVS packet rules, and I/O thread copies for all VMs',
                  detail: 'Software-emulated networking consumes shared host cores and pollutes CPU caches.',
                },
                {
                  id: 'c',
                  label: 'Linux namespaces force all tenant VMs onto a single shared guest network stack',
                  detail: 'VMs lack independent guest kernels and contend on one kernel socket table.',
                },
                {
                  id: 'd',
                  label: 'PCIe root complexes disable DMA transfers whenever multiple VMs run concurrently',
                  detail: 'Physical NIC hardware forces the CPU to copy every byte manually via PIO.',
                },
              ]}
              correctId="b"
              explanation="While CPU execution and EPT memory translation run directly in hardware silicon, traditional QEMU/virtio + OVS networking traps guest I/O via VMExits and processes packets, firewalling, and buffer copies on shared host CPU cores. High packet rates from one tenant saturate host I/O threads and shared L3 caches, degrading neighboring VMs."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through why Option B is right and why the three distractors fail:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why Option B holds:</strong> Under traditional QEMU/virtio + host Open vSwitch (OVS), every
                  packet burst traps via <code>VMExit</code> and runs packet processing, security-group filtering, and
                  buffer copies on shared host CPU cores. When one VM blasts 800k small packets/sec, host I/O threads
                  saturate CPU cores and thrash shared L3 caches, degrading unrelated neighbor VMs.
                </li>
                <li>
                  <strong>Why Options A, C, and D fail:</strong> EPT translates guest memory in hardware silicon without
                  software traps on normal reads (A); hardware VMs each run independent guest kernels rather than sharing
                  Linux namespaces (C); and physical NICs rely heavily on Direct Memory Access (DMA) rather than manual
                  CPU byte copies (D).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'aws-nitro-kvm-vfio-and-sriov',
      number: '2.1.2',
      title: 'AWS Nitro Architecture, KVM/VFIO & SR-IOV Virtual Functions',
      depth: 'mechanism',
      summary:
        'Examine the four dedicated AWS Nitro PCIe offload cards, trace how Single Root I/O Virtualization (SR-IOV) and the IOMMU isolate direct guest DMA, and walk through Linux KVM/VFIO device assignment.',
      prerequisites: ['Section 2.1.1 (Hypervisor Tax & Multi-Tenancy)'],
      terms: [
        'AWS Nitro System',
        'SR-IOV',
        'IOMMU (VT-d / AMD-Vi)',
        'VFIO',
        'Elastic Network Adapter (ENA)',
      ],
      slides: [
        {
          id: 'aws-nitro-dedicated-pcie-cards',
          title: 'AWS Nitro: Dedicated PCIe Offload Cards & Hardware Root-of-Trust',
          subtitle: 'Offloading VPC networking, EBS NVMe storage, and firmware security onto dedicated PCIe cards',
          tag: 'Mechanism · Hardware Offload',
          fragments: 3,
          takeaway:
            'AWS Nitro disaggregates the hypervisor into purpose-built PCIe cards (VPC, EBS, Local NVMe, and Nitro Security Chip), returning ~99%+ of host CPU and RAM directly to tenants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NitroBoardTopologySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. VPC &amp; EBS Offload Cards</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The <strong>Nitro Card for VPC</strong> exposes an <strong>Elastic Network Adapter (ENA)</strong>{' '}
                      device and runs Geneve overlay encapsulation + stateful Security Groups in hardware. The{' '}
                      <strong>Nitro Card for EBS</strong> presents remote block volumes as local{' '}
                      <strong>Non-Volatile Memory Express (NVMe)</strong> controllers over AWS{' '}
                      <strong>Scalable Reliable Datagram (SRD)</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Nitro Security Chip &amp; Passive Host
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An integrated <strong>Nitro Security Chip</strong> sits on the motherboard SPI flash bus as the{' '}
                      hardware <strong>Root-of-Trust (RoT)</strong>, trapping unauthorized firmware writes and verifying
                      measured boot. The host runs a passive, stripped Linux + KVM/VFIO layer with zero interactive SSH
                      access—controlled solely via signed gRPC APIs from the Nitro Controller.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Near-Zero CPU Tax &amp; Bare-Metal Parity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because I/O never passes through host software switches or QEMU, the Nitro hypervisor stays asleep
                      at <strong>&lt; 1% CPU</strong>, giving VMs practically 100% of physical cores and enabling{' '}
                      <code>.metal</code> instances to run unvirtualized OSes on the exact same Nitro VPC/EBS hardware!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Built from AWS’s acquisition of Annapurna Labs (2015), the <strong>AWS Nitro System</strong> flipped
                virtualization upside down: instead of running hypervisor services on expensive x86/Graviton host cores,
                each subsystem runs on its own embedded ARM SoC + custom ASIC attached over PCIe.
              </p>
              <ul>
                <li>
                  <strong>Zero Host Storage Agents:</strong> The guest OS loads a completely standard upstream Linux/Windows{' '}
                  <code>nvme</code> driver; it has no idea its NVMe namespaces are actually network-attached EBS volumes
                  streamed by the Nitro EBS card.
                </li>
                <li>
                  <strong>Local NVMe Encryption:</strong> The Nitro Card for Instance Storage performs wire-speed AES-XTS
                  encryption with ephemeral per-host keys that are destroyed on teardown.
                </li>
              </ul>
              <Callout kind="production" title="Why .metal Instances Still Need Nitro">
                On EC2 bare-metal instances (e.g., <code>c7g.metal</code>, <code>i4i.metal</code>), the customer OS boots
                directly on the physical CPU with zero KVM hypervisor—yet the Nitro VPC, EBS, and Security Chip cards
                remain active on the PCIe bus to enforce VPC isolation and attach EBS volumes!
              </Callout>
            </>
          ),
          terms: ['AWS Nitro System', 'Elastic Network Adapter (ENA)'],
          references: [
            {
              label: 'The AWS Nitro System',
              authors: 'Liguori, A.',
              venue: 'AWS re:Invent / Hot Chips',
              year: 2018,
            },
            {
              label: 'A Cloud-Optimized Transport Protocol for Elastic and Scalable HPC (SRD)',
              authors: 'Shalev, L., Ayoub, H., Bshara, N., & Sabbag, E.',
              venue: 'IEEE Micro, 40(6)',
              year: 2020,
            },
          ],
        },
        {
          id: 'sriov-pf-vf-and-iommu',
          title: 'SR-IOV Virtual Functions & IOMMU DMA Memory Isolation',
          subtitle: 'Slicing one Physical Function into Virtual Functions guarded by hardware IOMMU DMA tables',
          tag: 'Mechanism · SR-IOV & IOMMU',
          fragments: 0,
          takeaway:
            'SR-IOV gives each tenant VM direct PCIe MMIO queues via a Virtual Function, while the IOMMU translates Guest Physical Addresses (GPA) to Host Physical Addresses (HPA) and blocks cross-tenant DMA.',
          visual: (
            <BitField
              title="PCIe SR-IOV & IOMMU DMA Isolation Descriptor (Requester ID BDF + VT-d/AMD-Vi Translation)"
              wordWidthLabel="Hardware DMA & Interrupt Isolation Tuple"
              defaultSelectedId="iommu-gpa"
              segments={[
                {
                  id: 'bdf',
                  bits: 'BDF 15:0',
                  name: 'PCIe Requester ID',
                  value: '00:05.3 (VF #3)',
                  widthWeight: 1.5,
                  tone: 'accent',
                  description:
                    '16-bit Bus:Device.Function (BDF) tag stamped onto every PCIe Transaction Layer Packet (TLP) by the SR-IOV Virtual Function (VF), distinct from the host-owned Physical Function (PF) 00:05.0.',
                  hardwareEffect:
                    'Root Complex routes each VF’s DMA read/write directly to that tenant’s isolated IOMMU Domain ID—never trusting guest software.',
                },
                {
                  id: 'domain',
                  bits: 'DID 15:0',
                  name: 'IOMMU Domain ID',
                  value: 'VM_1042',
                  widthWeight: 1.2,
                  tone: 'purple',
                  description:
                    'Per-VM context entry indexed by BDF in the Root/Context Table. Prevents Tenant A’s VF from accessing any HPA belonging to Tenant B or the host kernel.',
                  hardwareEffect:
                    'Out-of-bounds DMA triggers an immediate IOMMU Fault and drops the PCIe transaction before touching DRAM.',
                },
                {
                  id: 'iommu-gpa',
                  bits: 'GPA 47:12',
                  name: 'Guest Physical → Host Physical (HPA)',
                  value: '0x1A00 → 0x8F40',
                  widthWeight: 2.3,
                  tone: 'ok',
                  description:
                    'The Input-Output Memory Management Unit (IOMMU—Intel VT-d / AMD-Vi) walks second-level I/O page tables to translate the guest’s DMA descriptor address (GPA) into the real Host Physical Address (HPA).',
                  hardwareEffect:
                    'Eliminates host hypervisor bounce-buffers: the Nitro card DMAs directly into pinned guest RAM pages at line rate.',
                },
                {
                  id: 'perms',
                  bits: 'R/W 1:0',
                  name: 'DMA Perms',
                  value: 'RW (Pinned)',
                  widthWeight: 1.0,
                  tone: 'warn',
                  description:
                    'Read/Write page permissions enforced per 4 KiB / 2 MiB / 1 GiB I/O page. Guest RAM backing VFIO DMA must stay pinned in HPA so host swapping cannot break in-flight DMA.',
                  hardwareEffect:
                    'Prevents DMA write-after-free or unauthorized read of read-only firmware regions.',
                },
                {
                  id: 'irte',
                  bits: 'IRTE',
                  name: 'MSI-X Remap',
                  value: 'Posted IRQ → vCPU 2',
                  widthWeight: 1.4,
                  tone: 'teal',
                  description:
                    'Interrupt Remapping Table Entry (IRTE) converts a VF’s Message Signaled Interrupts-Extended (MSI-X) write into a posted interrupt targeting the guest’s exact virtual CPU.',
                  hardwareEffect:
                    'Delivers RX packet completion interrupts straight to a running vCPU without triggering a VMExit!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Without an <strong>IOMMU</strong>, handing a physical PCIe device directly to a VM would be catastrophic: a
                malicious guest could program the card’s DMA engine to read or overwrite arbitrary Host Physical RAM
                (including the host kernel and sibling VMs).
              </p>
              <ul>
                <li>
                  <strong>PF vs. VF separation:</strong> The trusted host/Nitro controller owns the{' '}
                  <strong>Physical Function (PF)</strong> to provision MACs, link state, and bandwidth caps; each tenant
                  receives one or more lightweight <strong>Virtual Functions (VFs)</strong> exposing only TX/RX ring
                  descriptors and doorbell registers.
                </li>
                <li>
                  <strong>Why Nitro goes beyond plain NIC SR-IOV:</strong> Commodity SR-IOV NICs have limited hardware
                  flow tables and lack full VPC SDN/EBS offload; Nitro implements programmable SR-IOV VFs directly on its
                  dedicated ASICs.
                </li>
              </ul>
              <Callout kind="invariant" title="DMA Pinning Trade-off">
                Because the IOMMU cannot easily handle page faults mid-PCIe-DMA for arbitrary devices, VFIO pins guest
                physical pages in host RAM up front—trading memory overcommit for deterministic zero-copy I/O latency.
              </Callout>
            </>
          ),
          terms: ['SR-IOV', 'IOMMU (VT-d / AMD-Vi)'],
          references: [
            {
              label: 'Single Root I/O Virtualization and Sharing Specification',
              authors: 'PCI-SIG',
              venue: 'PCI-SIG Standards',
              year: 2010,
            },
          ],
        },
        {
          id: 'kvm-vfio-and-lightweight-vmm',
          title: 'KVM + VFIO Device Pass-Through & Minimalist VMMs',
          subtitle: 'Walking through Linux VFIO device assignment, BAR0 doorbell mapping, and posted MSI-X IRQs',
          tag: 'Mechanism · KVM & VFIO',
          fragments: 0,
          takeaway:
            'VFIO binds a PCIe Virtual Function’s BARs and MSI-X interrupts straight into guest memory via IOMMU pinning, shrinking the host VMM to rare control-plane setup.',
          visual: (
            <CodeWalkthrough
              title="Conceptual VFIO Pass-Through Setup in a Lightweight VMM (Linux KVM + VFIO)"
              filename="vfio_passthrough.c"
              language="c"
              code={`// 1. Bind IOMMU group to a shared VFIO container
int container = open("/dev/vfio/vfio", O_RDWR);
int group = open("/dev/vfio/17", O_RDWR);
ioctl(group, VFIO_GROUP_SET_CONTAINER, &container);
ioctl(container, VFIO_SET_IOMMU, VFIO_TYPE1v2_IOMMU);

// 2. Pin & map Guest Physical RAM (GPA -> HPA) in IOMMU
struct vfio_iommu_type1_dma_map map = {
    .argsz = sizeof(map), .flags = VFIO_DMA_MAP_FLAG_READ | VFIO_DMA_MAP_FLAG_WRITE,
    .vaddr = (uint64_t)guest_ram_hva, .iova = 0x0, .size = 4ULL << 30
};
ioctl(container, VFIO_IOMMU_MAP_DMA, &map);

// 3. Map VF PCIe BAR0 (doorbells) + wire MSI-X irqfd to KVM
int dev = ioctl(group, VFIO_GROUP_GET_DEVICE_FD, "0000:00:05.3");
ioctl(dev, VFIO_DEVICE_GET_REGION_INFO, &bar0_info);
mmap(NULL, bar0_info.size, PROT_READ | PROT_WRITE, MAP_SHARED, dev, bar0_info.offset);
ioctl(kvm_vm_fd, KVM_IRQFD, &msix_irqfd); // Posted IRQ bypasses VMM!`}
              steps={[
                {
                  title: '1. Group the PCIe VF Inside an IOMMU Domain',
                  lines: [2, 3, 4, 5],
                  tag: 'IOMMU Isolation',
                  explanation:
                    'VFIO enforces that every device in an IOMMU hardware isolation group belongs to the same VFIO container before allowing user-space VMM access.',
                },
                {
                  title: '2. Pin Guest RAM & Program GPA → HPA Translations',
                  lines: [8, 9, 10, 11, 12],
                  tag: 'Zero-Copy DMA',
                  explanation:
                    'VFIO_IOMMU_MAP_DMA pins the 4 GiB guest RAM backing store and populates the IOMMU page tables so the Nitro card can DMA directly at line rate.',
                },
                {
                  title: '3. Map PCIe Base Address Register (BAR0) Into Guest',
                  lines: [15, 16, 17],
                  tag: 'Zero-VMExit TX',
                  explanation:
                    'Mapping the VF’s MMIO doorbell page directly into the guest’s EPT address space means guest packet transmission writes directly to the PCIe card without trapping into KVM.',
                },
                {
                  title: '4. Wire KVM irqfd for Direct Interrupt Delivery',
                  lines: [18],
                  tag: 'Posted Interrupts',
                  explanation:
                    'Binding an eventfd via KVM_IRQFD lets VF completion interrupts inject straight into the guest vCPU without waking the host VMM process.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Traditional QEMU emulated legacy PC hardware (IDE controllers, floppy drives, PS/2 keyboards, VGA BIOS),
                creating a massive attack surface and hundreds of megabytes of per-VM memory overhead.
              </p>
              <ul>
                <li>
                  <strong>Minimalist VMMs (Nitro Hypervisor, Firecracker, Cloud Hypervisor):</strong> Strip out legacy
                  emulation in favor of Virtio-MMIO / VFIO-PCI pass-through, ACPI minimal boot, and tiny Rust/C
                  codebases (~50k LOC vs. QEMU’s &gt;1M LOC).
                </li>
                <li>
                  <strong>Steady-state dataplane:</strong> Once <code>vfio_passthrough.c</code> finishes setup at VM boot,
                  the host VMM sits completely idle during network and NVMe disk I/O.
                </li>
              </ul>
            </>
          ),
          terms: ['VFIO', 'AWS Nitro System'],
          references: [
            {
              label: 'VFIO - "Virtual Function I/O"',
              authors: 'Linux Kernel Documentation',
              venue: 'docs.kernel.org/driver-api/vfio.html',
              year: 2024,
            },
            {
              label: 'Firecracker: Lightweight Virtualization for Serverless Applications',
              authors: 'Agache, A., Brooker, M., Iordache, A., Liguori, A., et al.',
              venue: 'USENIX NSDI',
              year: 2020,
            },
          ],
        },
        {
          id: 'hypervisor-vs-nitro-latency-chart',
          title: 'Quantitative Impact: Host CPU Tax & P99 Tail Latency Across I/O Paths',
          subtitle: 'Comparing P99 I/O overhead across QEMU Virtio, vhost-net, VFIO SR-IOV, and AWS Nitro offload',
          tag: 'Mechanism · Performance Profile',
          fragments: 0,
          takeaway:
            'Moving from software virtio traps to VFIO/SR-IOV and AWS Nitro PCIe offload slashes P99 packet overhead by ~5× and drops host virtualization CPU tax below 1%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Representative Per-Packet / I/O Dataplane Overhead (P99 Microseconds, Lower Is Better)"
                defaultScale="linear"
                items={[
                  {
                    label: 'QEMU Userspace Virtio',
                    sublabel: 'VMExit + host copy + software OVS (~18% host CPU tax)',
                    value: 145,
                    displayValue: '145 us',
                    tone: 'danger',
                  },
                  {
                    label: 'Kernel vhost-net + OVS',
                    sublabel: 'Bypasses QEMU loop, still runs host CPU bridge (~10% CPU tax)',
                    value: 78,
                    displayValue: '78 us',
                    tone: 'warn',
                  },
                  {
                    label: 'SR-IOV VF + VFIO Pass-Through',
                    sublabel: 'Direct BAR MMIO + IOMMU DMA (host SDN still external)',
                    value: 31,
                    displayValue: '31 us',
                    tone: 'accent',
                  },
                  {
                    label: 'AWS Nitro ENA VF + NVMe Offload',
                    sublabel: 'VFIO direct + hardware VPC SDN & EBS (< 1% host CPU)',
                    value: 28,
                    displayValue: '28 us',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative comparative order-of-magnitude latency across software-trapped vs. hardware-offloaded cloud I/O paths; exact microseconds vary by generation and payload size."
              />
              <Callout kind="production" title="Why Nitro Matters Even More at High Packet Rates (PPS)">
                At 100k–1M+ Packets Per Second (PPS) (e.g., Envoy proxies, Redis, DNS resolvers), software virtio saturates host
                hypervisor threads long before wire bandwidth fills. Nitro offloads per-packet SDN rules onto dedicated
                NIC/VPC silicon so guest CPU cores stay dedicated to application logic.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the four bars of the latency chart from top to bottom:</strong>
              </p>
              <ul>
                <li>
                  <strong>QEMU Userspace Virtio (~145 µs) → Kernel vhost-net (~78 µs):</strong> Moving the Virtio ring
                  handler from userspace QEMU into host kernel <code>vhost-net</code> removes the userspace context
                  switch, cutting overhead nearly in half—yet host CPU cores still execute the software bridge/OVS
                  switch (~10% CPU tax).
                </li>
                <li>
                  <strong>SR-IOV VFIO (~31 µs) → AWS Nitro ENA/NVMe (~28 µs):</strong> Mapping the PCIe doorbell
                  (<code>BAR0</code>) directly into the guest eliminates VMExits on the hot path, slashing P99 overhead
                  by ~5× vs. QEMU Virtio. AWS Nitro goes one step further by running VPC SDN and EBS encryption on its
                  own PCIe ASICs so host virtualization CPU tax drops below 1%.
                </li>
              </ul>
            </>
          ),
          terms: ['Hypervisor Tax', 'Elastic Network Adapter (ENA)'],
        },
        {
          id: 'check-nitro-vfio-sriov',
          title: 'Diagnostic Check: AWS Nitro, SR-IOV & IOMMU Isolation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'VFIO relies on the hardware IOMMU to map pinned Guest Physical Addresses to Host Physical Addresses per Virtual Function BDF, preventing cross-tenant DMA without VMExits.',
          visual: (
            <CheckQuestion
              scenario="A multi-tenant Nitro host assigns SR-IOV Virtual Function 00:05.3 via Linux VFIO to Tenant A’s VM. A bug in Tenant A’s guest ENA driver writes a malicious DMA descriptor targeting Host Physical Address 0x0010_0000 (belonging to Tenant B)."
              prompt="Which hardware component intercepts that invalid DMA request, and why does normal TX/RX traffic still avoid hypervisor VMExits?"
              options={[
                {
                  id: 'a',
                  label: 'QEMU checks every descriptor on VMExit; TX/RX stays fast via host kernel vhost batching',
                  detail: 'VFIO forwards all guest MMIO doorbell rings through host userspace validation.',
                },
                {
                  id: 'b',
                  label: 'The Nitro Security Chip scans guest RAM; TX/RX avoids exits via software OVS caching',
                  detail: 'The SPI flash root-of-trust inspects DMA addresses on every Ethernet packet.',
                },
                {
                  id: 'c',
                  label: 'Guest EPT blocks the NIC DMA; TX/RX stays fast because the PF disables DMA isolation',
                  detail: 'CPU Extended Page Tables intercept PCIe Transaction Layer Packets directly.',
                },
                {
                  id: 'd',
                  label: 'The IOMMU rejects unmapped GPA→HPA DMA; TX/RX writes straight to mapped VF BAR0 MMIO',
                  detail: 'PCIe Requester ID isolation bounds DMA in silicon while KVM irqfd posts IRQs.',
                },
              ]}
              correctId="d"
              explanation="Every PCIe transaction from VF 00:05.3 carries its hardware Requester ID (BDF), which the IOMMU (VT-d / AMD-Vi) binds strictly to Tenant A’s pinned GPA→HPA page table domain—blocking any DMA outside Tenant A’s RAM in silicon. Meanwhile, normal TX doorbell writes go straight to the VF’s EPT-mapped BAR0 page and RX completions arrive via posted MSI-X interrupts (KVM irqfd), bypassing VMExits."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Step-by-step analysis of why Option D is right and why A, B, and C fail:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why Option D holds:</strong> Keep the two hardware tables distinct: <strong>EPT</strong>{' '}
                  protects memory accesses issued by the <em>CPU</em> inside a guest VM, whereas the{' '}
                  <strong>IOMMU</strong> (Intel VT-d / AMD-Vi) polices <em>PCIe DMA</em> transactions issued by I/O
                  cards. Every PCIe packet from VF <code>00:05.3</code> carries its hardware BDF Requester ID, so the
                  IOMMU rejects Tenant A’s out-of-bounds DMA to Tenant B’s physical address in silicon. Meanwhile, normal
                  packets write straight to the VF’s mapped BAR0 MMIO page and complete via posted MSI-X interrupts,
                  avoiding VMExits.
                </li>
                <li>
                  <strong>Why Options A, B, and C fail:</strong> VFIO bypasses QEMU on the data path rather than
                  trapping every descriptor (A); the Nitro Security Chip guards motherboard SPI flash firmware rather
                  than scanning per-packet DMA descriptors (B); and EPT only translates CPU loads/stores, not PCIe
                  DMA (C).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
