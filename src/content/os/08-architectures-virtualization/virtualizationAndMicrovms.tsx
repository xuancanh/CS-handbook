import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';

function VirtualizationBoundariesSvg() {
  return (
    <svg
      viewBox="0 0 860 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Architectural comparison of Type 1 bare-metal hypervisors, Type 2 hosted hypervisors, KVM plus Firecracker MicroVMs, and shared-kernel OS containers"
    >
      {/* 1. Type 1 (Bare-Metal) */}
      <rect x="12" y="8" width="198" height="212" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="111" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. Type 1 (Bare-Metal)
      </text>
      <text x="111" y="40" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ESXi · Xen · Hyper-V
      </text>
      <rect x="22" y="50" width="85" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="64" y="65" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">VM 1 Apps</text>
      <text x="64" y="77" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Ring 3</text>
      <rect x="115" y="50" width="85" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="157" y="65" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">VM 2 Apps</text>
      <text x="157" y="77" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Ring 3</text>

      <rect x="22" y="90" width="85" height="34" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="64" y="105" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">Guest OS 1</text>
      <text x="64" y="117" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Non-Root R0</text>
      <rect x="115" y="90" width="85" height="34" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="157" y="105" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">Guest OS 2</text>
      <text x="157" y="117" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Non-Root R0</text>

      <rect x="22" y="132" width="178" height="36" rx="4" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" />
      <text x="111" y="148" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        Bare-Metal Hypervisor
      </text>
      <text x="111" y="161" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Hardware VT-x + EPT + IOMMU
      </text>

      <rect x="22" y="176" width="178" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="111" y="196" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Hardware
      </text>

      {/* 2. Type 2 (Hosted) */}
      <rect x="224" y="8" width="198" height="212" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="323" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        2. Type 2 (Hosted)
      </text>
      <text x="323" y="40" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        VirtualBox · Fusion
      </text>
      <rect x="234" y="50" width="178" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="323" y="65" textAnchor="middle" fontSize="8.3" fontWeight="650" fill="var(--text)">Guest Apps</text>
      <text x="323" y="76" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">VM User Space (Ring 3)</text>

      <rect x="234" y="88" width="178" height="28" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="323" y="105" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        Guest OS Kernel (Non-Root R0)
      </text>

      <rect x="234" y="121" width="178" height="23" rx="4" fill="var(--warn)" opacity="0.18" stroke="var(--warn)" />
      <text x="323" y="136" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">
        Hosted VMM Process (Ring 3)
      </text>

      <rect x="234" y="149" width="178" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="323" y="163" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        General-Purpose Host OS (macOS/Win)
      </text>

      <rect x="234" y="176" width="178" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="323" y="196" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Hardware
      </text>

      {/* 3. KVM + MicroVM */}
      <rect x="436" y="8" width="198" height="212" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="535" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        3. KVM + MicroVM
      </text>
      <text x="535" y="40" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Firecracker · Cloud Hypervisor
      </text>
      <rect x="446" y="50" width="178" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="535" y="65" textAnchor="middle" fontSize="8.3" fontWeight="650" fill="var(--text)">Untrusted Tenant Code</text>
      <text x="535" y="76" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">Serverless / AI Sandbox</text>

      <rect x="446" y="88" width="178" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="535" y="105" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">
        Dedicated Minimal Guest Kernel
      </text>

      <rect x="446" y="121" width="178" height="23" rx="4" fill="var(--ok)" opacity="0.16" stroke="var(--ok)" />
      <text x="535" y="136" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        ~50k LoC Rust VMM + jailer (§9.3)
      </text>

      <rect x="446" y="149" width="178" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="535" y="163" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--text-secondary)">
        Linux Kernel + KVM (VMX Root)
      </text>

      <rect x="446" y="176" width="178" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="535" y="196" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Hardware
      </text>

      {/* 4. OS Container */}
      <rect x="648" y="8" width="200" height="212" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="748" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        4. OS Container (§9.3)
      </text>
      <text x="748" y="40" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        runc · crun · containerd
      </text>
      <rect x="658" y="50" width="85" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="700" y="65" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">Pod A</text>
      <text x="700" y="77" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">ns + cgroup</text>
      <rect x="753" y="50" width="85" height="34" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="795" y="65" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">Pod B</text>
      <text x="795" y="77" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">ns + cgroup</text>

      <line x1="658" y1="97" x2="838" y2="97" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="748" y="111" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        ~350 Linux syscalls (seccomp)
      </text>

      <rect x="658" y="119" width="180" height="50" rx="4" fill="var(--purple-soft, var(--accent-soft))" stroke="var(--purple)" />
      <text x="748" y="140" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        Single Shared Host Kernel
      </text>
      <text x="748" y="155" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        1 Ring-0 bug breaks all tenants
      </text>

      <rect x="658" y="176" width="180" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="748" y="196" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Hardware
      </text>
    </svg>
  );
}

function ArchitectureComparisonSlideVisual() {
  const rows = [
    {
      model: 'Type 1 (Bare-Metal VMM)',
      boundary: 'Hardware VT-x/AMD-V + EPT + IOMMU',
      tcb: 'Custom hypervisor + control domain',
      boot: '~1–10 s',
      overhead: '~50–150+ MiB',
      fit: 'Enterprise consolidation, heterogeneous OSes (Linux + Windows)',
      color: 'var(--accent)',
    },
    {
      model: 'Type 2 (Hosted VMM)',
      boundary: 'Hardware VT-x via host OS kernel driver',
      tcb: 'Full desktop OS + VMM userspace emulator',
      boot: '~1–10 s',
      overhead: '~100–250+ MiB',
      fit: 'Local workstation VMs & cross-OS developer testing',
      color: 'var(--warn)',
    },
    {
      model: 'KVM + MicroVM (Firecracker)',
      boundary: 'Hardware VT-x/EPT + minimal Rust VMM + jailer',
      tcb: 'Host Linux KVM + ~50k LoC Rust (4 devices)',
      boot: '<125 ms',
      overhead: '<5 MiB',
      fit: 'Multi-tenant serverless (AWS Lambda) & untrusted AI sandboxes',
      color: 'var(--ok)',
    },
    {
      model: 'OS Container (runc)',
      boundary: 'Namespaces + cgroup v2 + seccomp-BPF (§9.3)',
      tcb: '~30M+ LoC shared host Linux kernel ABI',
      boot: '~10–50 ms',
      overhead: '<1 MiB',
      fit: 'Trusted first-party microservices needing maximum density',
      color: 'var(--purple)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <VirtualizationBoundariesSvg />

      <Fragment index={1} focusMode="highlight">
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem', overflowX: 'auto' }}>
          <table className="data-table" style={{ fontSize: '0.76rem', width: '100%' }}>
            <thead>
              <tr>
                <th>Architecture</th>
                <th>Isolation Boundary</th>
                <th>Host TCB Surface</th>
                <th>Start</th>
                <th>Overhead</th>
                <th>Best Fit</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.model}>
                  <td style={{ fontWeight: 700, color: r.color, whiteSpace: 'nowrap' }}>{r.model}</td>
                  <td>{r.boundary}</td>
                  <td>{r.tcb}</td>
                  <td className="mono" style={{ whiteSpace: 'nowrap' }}>{r.boot}</td>
                  <td className="mono" style={{ whiteSpace: 'nowrap' }}>{r.overhead}</td>
                  <td>{r.fit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Fragment>
    </div>
  );
}

function Chapter9BridgeVisual() {
  const pillars = [
    {
      section: '§10.1.1 – §10.1.2',
      title: 'Popek–Goldberg & x86 Holes',
      detail: 'Why Sensitive ⊆ Privileged failed on 17 x86 instructions (POPF, SGDT) and how Binary Translation vs. Paravirtualization bridged it.',
      color: 'var(--accent)',
    },
    {
      section: '§10.1.3',
      title: 'Intel VT-x, VMCS & /dev/kvm',
      detail: 'VMX Root vs. Non-Root, 4 KiB VMCS state transitions, real ioctl(KVM_RUN) loop, VM-exit budgets & Lock-Holder Preemption (%st, PLE).',
      color: 'var(--purple)',
    },
    {
      section: '§10.2.1',
      title: '2D EPT / NPT & Overcommit',
      detail: 'gVA → gPA → hPA translation, deriving the 24-access 2D page-walk penalty, VPID/huge-page fixes, and virtio-balloon / KSM trade-offs.',
      color: 'var(--warn)',
    },
    {
      section: '§10.2.2',
      title: 'virtio, vhost & VFIO/SR-IOV',
      detail: 'From slow MMIO emulation traps to split/packed virtqueues + ioeventfd, and zero-exit IOMMU hardware passthrough.',
      color: 'var(--ok)',
    },
    {
      section: '§10.2.3',
      title: 'Live Migration, Snapshots & SEV-SNP/TDX',
      detail: 'Pre-copy dirty convergence, Firecracker CoW snapshots (+ PRNG trap), Nested VMX (Turtles), and Confidential VMs removing the host from TCB.',
      color: 'var(--teal)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
      <CheckQuestion
        scenario="Your platform team runs multi-tenant AI agent code-execution sandboxes from untrusted users. You need sub-150 ms cold starts, thousands of tenants per server, and hardware-enforced isolation so a guest Linux kernel zero-day exploit cannot escape to sibling tenants on the same host."
        prompt="Which architecture from Chapter 9 satisfies both the cold-start budget and the hardware isolation requirement?"
        options={[
          {
            id: 'a',
            label: 'Standard Linux Containers (runc with default seccomp-BPF)',
            detail: 'Starts in ~20 ms, sharing the host Linux kernel syscall boundary.',
          },
          {
            id: 'b',
            label: 'Traditional QEMU/KVM VM with full BIOS, PCI, USB & IDE emulation',
            detail: 'Hardware VT-x/EPT isolation with ~1–10 s boot and ~100 MiB VMM overhead.',
          },
          {
            id: 'c',
            label: 'KVM + MicroVM (e.g., AWS Firecracker)',
            detail: 'Hardware VT-x/EPT + dedicated minimal guest kernel + ~50k LoC Rust VMM (<125 ms start, <5 MiB overhead).',
          },
          {
            id: 'd',
            label: 'Type 2 Hosted Desktop Hypervisor (VirtualBox / Fusion)',
            detail: 'Runs inside a general-purpose desktop OS with heavy device emulation.',
          },
        ]}
        correctId="c"
        explanation="Standard OS containers (§9.3) hit the latency target but expose ~300+ shared host-kernel syscalls—one host Ring-0 zero-day compromises all tenants. Full QEMU/KVM VMs isolate kernels in hardware but fail the <150 ms cold-start and high-density budget. KVM + Firecracker MicroVMs strip legacy BIOS/PCI/USB emulation down to a ~50k LoC Rust VMM with 4 minimal devices, achieving hardware VT-x/EPT isolation in <125 ms and <5 MiB overhead."
      />

      <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.8rem' }}>
        <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.4rem' }}>
          Architectural Bridge → Chapter 10: Hardware Virtualization &amp; Hypervisor Internals
        </div>
        <div className="lab-grid-3" style={{ fontSize: '0.75rem', gap: '0.45rem' }}>
          {pillars.map((p) => (
            <div
              key={p.section}
              className="panel-box"
              style={{ padding: '0.45rem 0.55rem', borderTop: `2px solid ${p.color}` }}
            >
              <div className="mono" style={{ fontSize: '0.69rem', fontWeight: 700, color: p.color }}>
                {p.section}
              </div>
              <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '0.15rem' }}>{p.title}</div>
              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.38 }}>{p.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const virtualizationAndMicrovmsTopic: Topic = {
  id: 'hardware-virtualization-microvms',
  number: '9.2',
  title: 'Hardware Virtualization and MicroVMs',
  summary:
    'Architectural overview of where hardware hypervisors and MicroVMs sit relative to OS kernels and containers (Type 1 vs. Type 2 vs. KVM/Firecracker vs. Containers), plus the handoff bridge to Chapter 10’s deep hypervisor internals.',
  status: 'ready',
  sections: [
    {
      id: 'popek-goldberg-and-techniques',
      number: '9.2.1',
      title: 'Where Virtualization Fits: Hypervisors, MicroVMs & Ch 10 Bridge',
      depth: 'concept',
      summary:
        'How Virtual Machine Monitors (Type 1, Type 2, and KVM + Firecracker MicroVMs) trade boot latency, memory footprint, and TCB surface against shared-kernel OS containers — bridging into Chapter 10.',
      prerequisites: ['Section 9.1 (Kernel Architectures & Protection Domains)', 'Chapter 2 (User/Kernel Mode)'],
      terms: [
        'hypervisor',
        'Virtual Machine Monitor',
        'Type 1',
        'Type 2',
        'KVM',
        'Firecracker',
        'microVM',
        'Trusted Computing Base',
      ],
      slides: [
        {
          id: 'hypervisor-foundations-and-rings',
          title: 'Where Virtualization Fits: Type 1, Type 2, KVM, MicroVMs & Containers',
          subtitle: 'Comparing hardware-enforced Virtual Machine Monitors against shared-kernel OS containers across TCB, boundary, start latency, and footprint.',
          tag: 'Architectural Overview',
          fragments: 1,
          takeaway: 'A hypervisor isolates entire guest OS kernels behind a narrow hardware boundary (CPU virtualization, Guest-to-Host memory translation, IOMMU) — whereas OS containers share one host kernel; MicroVMs (KVM + Firecracker) close the speed/density gap between them.',
          visual: <ArchitectureComparisonSlideVisual />,
          terms: ['hypervisor', 'VMM', 'Type 1', 'Type 2', 'KVM', 'Firecracker', 'microVM', 'container'],
          notes: (
            <>
              <p>
                Topic 9.1 examined how OS kernels place device drivers and subsystems inside or outside Ring 0.{' '}
                <strong>Hardware virtualization</strong> adds a distinct architectural layer: a{' '}
                <strong>Virtual Machine Monitor (VMM)</strong> — or <strong>hypervisor</strong> — multiplexes physical
                CPU, physical memory (mapping each guest’s Guest Physical Addresses onto real Host Physical Addresses),
                and I/O devices so multiple independent guest operating systems run side-by-side on one machine.
              </p>
              <ul>
                <li>
                  <strong>Type 1 (Bare-Metal) Hypervisors</strong> (VMware ESXi, Xen, Microsoft Hyper-V) boot directly
                  on bare metal with no general-purpose host OS underneath, keeping the hypervisor core small and
                  supporting mixed guest OSes (Linux + Windows).
                </li>
                <li>
                  <strong>Type 2 (Hosted) Hypervisors</strong> (VirtualBox, VMware Fusion) run as an ordinary desktop
                  application atop macOS or Windows — great for local development, heavier in TCB and I/O overhead.
                </li>
                <li>
                  <strong>Hybrid KVM + MicroVMs (AWS Firecracker, Cloud Hypervisor):</strong> Linux <strong>KVM</strong>{' '}
                  (Kernel-based Virtual Machine) turns the host Linux kernel itself into a hardware-assisted
                  hypervisor so each guest virtual CPU is scheduled by Linux’s normal scheduler. Stripping legacy
                  BIOS/PCI/USB emulation down to a minimal ~50k-line Rust VMM gives{' '}
                  <strong>Firecracker MicroVMs</strong> sub-125 ms boots and &lt;5 MiB per-VM overhead — bringing
                  hardware VM isolation to serverless and AI sandbox densities.
                </li>
                <li>
                  <strong>OS Containers (§9.3):</strong> Run processes directly on a <em>single shared host Linux kernel</em>{' '}
                  isolated by namespaces, cgroups, and seccomp filters (~10–50 ms start, &lt;1 MiB overhead), trading
                  hardware kernel isolation for maximum density.
                </li>
              </ul>
              <Callout kind="invariant" title="When Containers Suffice vs. When Hardware VMs Are Mandatory">
                Because a shared host kernel exposes ~300+ complex system calls, a single host Ring-0 vulnerability
                breaks every container on the node. Use hardened containers (§9.3–§9.4) for trusted first-party
                microservices; step up to hardware-isolated MicroVMs or full VMs (whose CPU, 2D memory, I/O, live
                migration, and Confidential Computing internals are taught in full in <strong>Chapter 10</strong>)
                whenever executing untrusted multi-tenant code or requiring heterogeneous guest kernels.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Firecracker: Lightweight Virtualization for Serverless Applications',
              authors: 'Alexandru Agache, Marc Brooker, Alexandra Iordache, Anthony Liguori, Rolf Neugebauer, Phil Piwonka, Diana-Maria Popa',
              venue: 'USENIX NSDI',
              year: 2020,
            },
          ],
        },
        {
          id: 'virtualization-handoff-bridge',
          title: 'Handoff Diagnostic & Synthesis Bridge to Chapter 10',
          subtitle: 'Apply Chapter 9’s isolation trade-offs to select the right execution boundary — and preview the five hypervisor subsystems unpacked in Chapter 10.',
          tag: 'Synthesis & Ch 10 Bridge',
          visual: <Chapter9BridgeVisual />,
          terms: ['MicroVM', 'Firecracker', 'KVM', 'VT-x', 'EPT', 'virtio', 'VFIO', 'SEV-SNP', 'Intel TDX'],
          notes: (
            <>
              <p>
                Notice how Topic 9.2 fits cleanly between <strong>Topic 9.1 (Kernel Architectures)</strong> and{' '}
                <strong>Topics 9.3–9.4 (Linux Containers, OverlayFS &amp; Cilium)</strong>:
              </p>
              <ul>
                <li>
                  <strong>Next in Chapter 9 (§9.3–§9.4):</strong> We inspect the exact Linux kernel mechanisms powering
                  containers — namespaces, cgroup v2 CPU/memory throttling, seccomp-BPF syscall allowlists, union
                  filesystems (OverlayFS), and eBPF pod networking (note: Firecracker’s own <code>jailer</code> wraps
                  each microVM process using these exact §9.3 primitives for defense-in-depth!).
                </li>
                <li>
                  <strong>Deep Dive in Chapter 10 (Hardware Virtualization &amp; Hypervisor Internals):</strong> Once
                  Chapter 9’s architectural landscape is complete, Chapter 10 unpacks every hardware and kernel mechanism
                  inside modern VMMs: Popek–Goldberg’s formal condition and x86’s 17 holes, Intel VT-x <code>VMCS</code>{' '}
                  and Linux <code>/dev/kvm</code> <code>KVM_RUN</code> loops, the 24-access 2D <code>EPT</code> page
                  walk, <code>virtio</code> vs. <code>VFIO</code>/<code>SR-IOV</code>, Live Migration, Nested VMX,
                  Confidential Computing (AMD SEV-SNP / Intel TDX), and an interactive hypervisor simulator.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
