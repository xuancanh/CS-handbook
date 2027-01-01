import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function VmmVsContainerBoundarySvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Isolation boundary comparison between OS Containers sharing one host kernel syscall ABI and Virtual Machines isolating separate Guest OS kernels via a Virtual Machine Monitor"
    >
      {/* Left: OS Containers */}
      <rect x="14" y="10" width="394" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="211" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        A. OS Containers (Shared Kernel Boundary)
      </text>
      <text x="211" y="47" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Linux Namespaces + cgroup v2 + seccomp filters
      </text>

      <rect x="30" y="58" width="174" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="117" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Container A Apps</text>
      <text x="117" y="92" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">User Mode (Ring 3)</text>

      <rect x="218" y="58" width="174" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="305" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Container B Apps</text>
      <text x="305" y="92" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">User Mode (Ring 3)</text>

      {/* Syscall surface line */}
      <line x1="28" y1="116" x2="394" y2="116" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="211" y="111" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ~350 Linux syscalls (1 shared Ring-0 attack surface!)
      </text>

      <rect x="30" y="126" width="362" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="211" y="144" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Single Shared Host OS Kernel (Ring 0)
      </text>
      <text x="211" y="160" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1 kernel bug or panic crashes ALL tenants
      </text>

      <rect x="30" y="176" width="362" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="211" y="195" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Hardware (CPU, RAM, NIC, NVMe)
      </text>

      {/* Right: Hardware Virtual Machines */}
      <rect x="432" y="10" width="394" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="629" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Virtual Machines (Hardware VMM Boundary)
      </text>
      <text x="629" y="47" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Each tenant runs its own private OS Kernel + virtual hardware
      </text>

      <rect x="448" y="58" width="174" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="535" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">VM 1 User Apps</text>

      <rect x="636" y="58" width="174" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="723" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">VM 2 User Apps</text>

      <rect x="448" y="93" width="174" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="535" y="108" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">Guest OS 1 (Linux)</text>
      <text x="535" y="121" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">VMX Non-Root Ring 0</text>

      <rect x="636" y="93" width="174" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="723" y="108" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">Guest OS 2 (Windows)</text>
      <text x="723" y="121" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">VMX Non-Root Ring 0</text>

      <rect x="448" y="136" width="362" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="629" y="151" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Hypervisor / VMM (Virtual Machine Monitor)
      </text>
      <text x="629" y="164" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Narrow hardware-enforced boundary (CPU + EPT + IOMMU)
      </text>

      <rect x="448" y="176" width="362" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="629" y="195" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Hardware (CPU, RAM, NIC, NVMe)
      </text>
    </svg>
  );
}

function HypervisorTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 840 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Type 1 bare-metal hypervisors, Type 2 hosted hypervisors, and Hybrid Linux KVM architecture"
    >
      {/* Type 1 */}
      <rect x="14" y="10" width="260" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="144" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Type 1: Bare-Metal VMM
      </text>
      <text x="144" y="47" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Xen · VMware ESXi · Hyper-V
      </text>
      <rect x="28" y="58" width="110" height="42" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="83" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">VM 1</text>
      <text x="83" y="91" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Guest OS + Apps</text>
      <rect x="148" y="58" width="112" height="42" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="204" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Dom0 / Ctrl VM</text>
      <text x="204" y="91" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Device Drivers</text>
      <rect x="28" y="110" width="232" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="144" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Hypervisor Kernel (Custom)
      </text>
      <text x="144" y="142" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Own scheduler, memory &amp; IRQ dispatch
      </text>
      <rect x="28" y="158" width="232" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="144" y="177" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Hardware
      </text>

      {/* Type 2 */}
      <rect x="290" y="10" width="260" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="420" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Type 2: Hosted VMM
      </text>
      <text x="420" y="47" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        QEMU-TCG · VirtualBox · Fusion
      </text>
      <rect x="304" y="58" width="232" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="420" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Guest OS + Guest Apps
      </text>
      <rect x="304" y="94" width="232" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="420" y="111" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        VMM Process (Host User Space)
      </text>
      <rect x="304" y="126" width="232" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="420" y="143" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Host OS (Linux / macOS / Windows)
      </text>
      <rect x="304" y="158" width="232" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="420" y="177" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Hardware
      </text>

      {/* Hybrid KVM */}
      <rect x="566" y="10" width="260" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="696" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Hybrid: Linux KVM
      </text>
      <text x="696" y="47" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cloud Standard (AWS · GCP · Azure/Linux)
      </text>
      <rect x="580" y="58" width="112" height="42" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="636" y="75" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">VM vCPU Thread</text>
      <text x="636" y="89" textAnchor="middle" fontSize="8" fill="var(--text-muted)">QEMU / Firecracker</text>
      <rect x="700" y="58" width="112" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="756" y="75" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">Host Process</text>
      <text x="756" y="89" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Normal Linux Task</text>
      <rect x="580" y="110" width="232" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="696" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Linux Kernel + kvm.ko
      </text>
      <text x="696" y="142" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Reuses EEVDF/CFS, NUMA, &amp; drivers
      </text>
      <rect x="580" y="158" width="232" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="696" y="177" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Hardware
      </text>
    </svg>
  );
}

function PopekGoldbergSetSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Venn diagram comparing Popek-Goldberg classically virtualizable ISA where Sensitive is a subset of Privileged versus classic x86 where 17 Sensitive instructions sit outside Privileged"
    >
      {/* Left: Ideal ISA */}
      <rect x="14" y="10" width="394" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="211" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Classically Virtualizable ISA (Sensitive ⊆ Privileged)
      </text>
      <ellipse cx="211" cy="112" rx="154" ry="62" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="211" y="68" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">All Machine Instructions</text>
      <ellipse cx="211" cy="120" rx="106" ry="42" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="211" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">Privileged (Trap in User Mode)</text>
      <ellipse cx="211" cy="128" rx="66" ry="22" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="211" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Sensitive</text>

      {/* Right: Classic x86 Violation */}
      <rect x="432" y="10" width="394" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="629" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Classic x86 Violation (Sensitive ⊈ Privileged)
      </text>
      <ellipse cx="629" cy="112" rx="158" ry="62" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <ellipse cx="574" cy="120" rx="84" ry="38" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="562" y="100" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">Privileged</text>
      <text x="562" y="114" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">HLT, MOV CR3</text>

      <ellipse cx="672" cy="120" rx="84" ry="38" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="708" y="104" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">17 Holes!</text>
      <text x="708" y="119" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        SGDT · SIDT
      </text>
      <text x="708" y="132" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        SMSW · POPF
      </text>
      <text x="629" y="178" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Run in Ring 1/3 WITHOUT trapping → silent leak or corruption!
      </text>
    </svg>
  );
}

function VmxRootNonRootSvg() {
  return (
    <svg
      viewBox="0 0 840 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Intel VT-x orthogonal VMX Root and VMX Non-Root privilege modes communicating via VMCS during VMLAUNCH, VM-Exit, and VMRESUME"
    >
      <defs>
        <marker id="vmx-arr-dan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="vmx-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* VMX Root */}
      <rect x="16" y="14" width="290" height="172" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="161" y="36" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        VMX Root Mode (Host / VMM)
      </text>
      <rect x="34" y="50" width="254" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="161" y="71" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Ring 3 — QEMU / Firecracker
      </text>
      <text x="161" y="88" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ioctl(vcpu_fd, KVM_RUN, 0)
      </text>
      <rect x="34" y="114" width="254" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="161" y="136" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Ring 0 — Host Linux + kvm.ko
      </text>
      <text x="161" y="153" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        VMXON · VMREAD/VMWRITE · VMLAUNCH
      </text>

      {/* Center VMCS */}
      <rect x="346" y="42" width="148" height="116" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="420" y="64" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        VMCS (4 KiB)
      </text>
      <text x="420" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">Guest-State Area</text>
      <text x="420" y="99" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">Host-State Area</text>
      <text x="420" y="115" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">Exit/Entry Ctrls</text>
      <text x="420" y="131" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">Exit Reason &amp; Qual</text>

      {/* Transition arrows */}
      <line x1="306" y1="68" x2="532" y2="68" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#vmx-arr-ok)" />
      <rect x="352" y="12" width="136" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="420" y="27" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        VM-Entry (VMRESUME)
      </text>

      <line x1="534" y1="168" x2="308" y2="168" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#vmx-arr-dan)" />
      <rect x="352" y="172" width="136" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="420" y="187" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        VM-Exit (800–2,000 cyc)
      </text>

      {/* VMX Non-Root */}
      <rect x="534" y="14" width="290" height="172" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="679" y="36" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        VMX Non-Root Mode (Guest)
      </text>
      <rect x="552" y="50" width="254" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="679" y="71" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Ring 3 — Guest User Processes
      </text>
      <text x="679" y="88" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        SYSCALL goes directly to Guest Ring 0!
      </text>
      <rect x="552" y="114" width="254" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="679" y="136" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Ring 0 — Guest OS Kernel (Unmodified)
      </text>
      <text x="679" y="153" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Runs MOV CR3, SGDT, POPF natively!
      </text>
    </svg>
  );
}

function LockHolderPreemptionSvg() {
  return (
    <svg
      viewBox="0 0 840 166"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Lock-Holder Preemption hazard where host scheduler preempts vCPU 0 while holding a guest spinlock causing vCPU 1 to waste cycles spinning until PLE traps"
    >
      <rect x="12" y="10" width="816" height="146" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        Double-Scheduling Hazard: Host Scheduler Preempts a Guest Spinlock Holder (LHP)
      </text>

      {/* vCPU 0 */}
      <text x="26" y="64" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        vCPU 0 (Lock Holder)
      </text>
      <rect x="174" y="46" width="136" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="242" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        spin_lock(&amp;rq) ✓
      </text>
      <rect x="316" y="46" width="290" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="461" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Descheduled by Host CFS/EEVDF (%st Steal Time!)
      </text>
      <rect x="612" y="46" width="196" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="710" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Resumes → spin_unlock()
      </text>

      {/* vCPU 1 */}
      <text x="26" y="106" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        vCPU 1 (Waiter)
      </text>
      <rect x="174" y="88" width="136" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="242" y="105" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Normal work
      </text>
      <rect x="316" y="88" width="154" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="393" y="105" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Burns 100% CPU (PAUSE)
      </text>
      <rect x="476" y="88" width="130" height="26" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="541" y="105" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        PLE VM-Exit → Yield!
      </text>
      <rect x="612" y="88" width="196" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="710" y="105" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Acquires lock immediately
      </text>

      <text x="26" y="140" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fixes: Hardware PLE (Pause-Loop Exiting) · Paravirtualized (PV) qspinlock hypercall · vCPU pinning (no overcommit)
      </text>
    </svg>
  );
}

const KVM_RUN_CODE = `int vcpu_loop(int kvm_fd, int vm_fd) {
  int vcpu_fd = ioctl(vm_fd, KVM_CREATE_VCPU, 0);
  size_t mmap_sz = ioctl(kvm_fd, KVM_GET_VCPU_MMAP_SIZE, 0);
  struct kvm_run *run = mmap(NULL, mmap_sz, PROT_READ | PROT_WRITE,
                             MAP_SHARED, vcpu_fd, 0);

  while (1) {
    if (ioctl(vcpu_fd, KVM_RUN, 0) < 0) {
      if (errno == EINTR) continue;   // Signal interrupted VMRESUME
      return -1;
    }
    switch (run->exit_reason) {
      case KVM_EXIT_IO:               // Guest executed IN / OUT
        handle_pio(run, (uint8_t *)run + run->io.data_offset);
        break;
      case KVM_EXIT_MMIO:             // Unbacked GPA read/write
        handle_mmio(run);
        break;
      case KVM_EXIT_HLT:              // Guest kernel executed HLT
        return 0;                     // Or wait for pending IRQ
      case KVM_EXIT_FAIL_ENTRY:       // Invalid VMCS guest state
        fprintf(stderr, "VM-entry failed: 0x%llx\\n",
                run->fail_entry.hardware_entry_failure_reason);
        return -1;
    }
  }
}`;

export const virtualizationTheoryCpuTopic: Topic = {
  id: 'virtualization-theory-cpu',
  number: '10.1',
  title: 'Virtualization Foundations, Popek–Goldberg & CPU Virtualization',
  summary:
    'From hypervisor isolation boundaries and Type 1/Type 2/KVM taxonomy through the Popek–Goldberg (1974) theorem, classic x86’s 17 virtualization holes, Intel VT-x VMX Root/Non-Root & VMCS internals, Linux /dev/kvm KVM_RUN dispatch, to vCPU scheduling and Lock-Holder Preemption.',
  status: 'ready',
  sections: [
    {
      id: 'hypervisor-isolation-taxonomy',
      number: '10.1.1',
      title: 'Hypervisor Models & Isolation Boundaries',
      depth: 'concept',
      summary:
        'Contrast what a Virtual Machine Monitor (VMM) isolates compared to Operating System (OS) containers, and classify Type 1 bare-metal, Type 2 hosted, and Hybrid Linux Kernel-based Virtual Machine (KVM) designs.',
      prerequisites: ['Chapter 1 (User/Kernel Mode)', 'Chapter 9 (Kernel Architectures & Containers)'],
      terms: [
        'Virtual Machine Monitor (VMM)',
        'Type 1 Hypervisor',
        'Type 2 Hypervisor',
        'Kernel-based Virtual Machine (KVM)',
        'Virtual CPU (vCPU)',
      ],
      slides: [
        {
          id: 'vmm-isolation-boundaries',
          title: 'What a Hypervisor (Virtual Machine Monitor) Isolates vs. OS Containers',
          subtitle: 'Separating virtual hardware (CPU, RAM, I/O) from a shared Operating System (OS) kernel',
          tag: 'Concept · Isolation Boundary',
          fragments: 2,
          takeaway:
            'OS containers share one Ring-0 kernel across ~350 system calls, whereas a Virtual Machine Monitor (VMM) gives each Virtual Machine (VM) its own kernel behind a narrow hardware-enforced boundary.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <VmmVsContainerBoundarySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three Resources &amp; Hardware Boundary Terms</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every Virtual Machine (<strong>VM</strong>) needs three hardware illusions: a{' '}
                      <strong>Virtual Central Processing Unit (vCPU)</strong> executing normal instructions natively,
                      isolated <strong>Guest Physical Memory</strong>, and virtualized{' '}
                      <strong>Input/Output (I/O)</strong> devices. The VMM enforces isolation via three hardware pillars:
                      <strong> VMX Non-Root</strong> (hardware-restricted guest CPU mode),{' '}
                      <strong>EPT</strong> (Extended Page Tables, a 2nd-level guest-to-host page table), and{' '}
                      <strong>IOMMU</strong> (hardware DMA address translator isolating device writes).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Multi-Tenant Clouds Require VMs + Trap Trace
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Containers isolate processes via Linux namespaces and Application Binary Interface (ABI) filters,
                      but one Ring-0 kernel bug compromises all containers on that host. A{' '}
                      <strong>Virtual Machine Monitor (VMM)</strong> runs untrusted tenant kernels inside hardware
                      isolation—for example: Guest OS runs <code>OUTB 0x3F8</code> → CPU hardware traps into the VMM →
                      VMM emulates the virtual serial byte → resumes guest at <code>RIP + 2</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two halves of the diagram from top to bottom to see why <strong>containers</strong> and{' '}
                <strong>virtual machines</strong> solve fundamentally different trust problems:
              </p>
              <ol>
                <li>
                  <strong>Left panel (OS Containers):</strong> Container A and Container B run user-space binaries in{' '}
                  <code>Ring 3</code> isolated by Linux namespaces, <code>cgroup v2</code> resource limits, and{' '}
                  <code>seccomp</code> syscall filters. However, every process still crosses the dashed red line—roughly
                  350+ Linux system calls—into <em>one shared Ring-0 host kernel</em>. One kernel privilege-escalation bug
                  or panic takes down every tenant on the machine.
                </li>
                <li>
                  <strong>Right panel (Hardware VMs):</strong> Each VM receives its own private Guest OS kernel (Linux,
                  Windows, or a custom unikernel) running in <strong>VMX Non-Root Ring 0</strong>—a hardware-restricted
                  CPU mode where the guest kernel thinks it owns the machine, yet cannot touch real host hardware.
                </li>
                <li>
                  <strong>Three hardware enforcement pillars:</strong> Below the guests sits the hypervisor/VMM behind a
                  narrow hardware boundary: CPU execution interception (VT-x/AMD-V), <strong>EPT</strong> (2nd-level
                  guest-to-host page tables constraining which RAM frames a VM can reach), and the{' '}
                  <strong>IOMMU</strong> (a hardware DMA address translator blocking devices from writing outside a
                  VM&apos;s assigned memory).
                </li>
                <li>
                  <strong>Concrete trap-and-emulate trace:</strong> When Guest OS 1 executes an unvirtualized device
                  instruction such as <code>OUTB 0x3F8, AL</code> (serial port write), silicon intercepts the instruction
                  and transfers control to the VMM. The VMM logs or forwards the serial byte on a virtual UART, advances
                  the guest instruction pointer past <code>OUTB</code>, and resumes Guest OS 1—without Guest OS 1 ever
                  touching physical I/O pins.
                </li>
              </ol>
              <Callout kind="invariant" title="Attack Surface & Blast Radius">
                Public clouds (AWS EC2/Lambda, GCP, Azure) routinely run Kubernetes/container pods <em>inside</em> VMs or
                microVMs: containers provide packaging and fast deployment, while the VMM provides the hard multi-tenant
                security boundary.
              </Callout>
            </>
          ),
          terms: ['Virtual Machine Monitor (VMM)', 'Virtual CPU (vCPU)'],
          references: [
            {
              label: 'Popek & Goldberg (1974): Formal Requirements for Virtualizable Third Generation Architectures',
              authors: 'G. J. Popek, R. P. Goldberg',
              venue: 'Communications of the ACM (CACM)',
              year: 1974,
            },
          ],
        },
        {
          id: 'hypervisor-taxonomy-type1-type2-kvm',
          title: 'Hypervisor Taxonomy: Type 1, Type 2 & Hybrid Linux KVM',
          subtitle: 'Bare-metal hypervisors vs. hosted emulators vs. turning the Linux kernel into a Type-1 hypervisor',
          tag: 'Concept · Architecture Taxonomy',
          fragments: 3,
          takeaway:
            'Linux Kernel-based Virtual Machine (KVM) collapses Type 1 and Type 2: kvm.ko runs directly on bare-metal Ring 0 while reusing Linux scheduling, memory management, and device drivers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <HypervisorTaxonomySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Type 1 (Bare-Metal)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Boots directly on hardware without a host OS (<strong>Xen</strong>, <strong>VMware ESXi</strong>,{' '}
                      <strong>Microsoft Hyper-V</strong>). Small hypervisor microkernel; often delegates device drivers to
                      a privileged control VM (e.g., Xen <code>Dom0</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Type 2 (Hosted)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Runs as a normal user-space program atop an existing OS (<strong>QEMU</strong> with Tiny Code
                      Generator [<strong>TCG</strong>], VirtualBox). Great for cross-architecture emulation, but suffers
                      extra OS crossings if lacking kernel acceleration.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Hybrid (Linux KVM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Kernel-based Virtual Machine (KVM)</strong> turns Linux itself into a bare-metal hypervisor
                      via <code>kvm.ko</code>. Each <code>vCPU</code> is a regular scheduled thread under{' '}
                      <strong>Completely Fair Scheduler (CFS) / Earliest Eligible Virtual Deadline First (EEVDF)</strong>{' '}
                      with full <strong>Non-Uniform Memory Access (NUMA)</strong> and driver support, paired with{' '}
                      <strong>QEMU</strong> or <strong>Firecracker</strong> in user space.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three columns in the architecture diagram from left to right to see how Linux{' '}
                <strong>KVM</strong> unified two historically separate worlds:
              </p>
              <ol>
                <li>
                  <strong>Type 1 (Bare-Metal VMM — left):</strong> Hypervisors like Xen, VMware ESXi, and Microsoft
                  Hyper-V boot directly on silicon with no general-purpose host OS underneath. Because a minimal
                  hypervisor kernel lacks thousands of storage/NIC drivers, Type 1 designs either embed drivers into a
                  monolithic hypervisor (ESXi) or delegate I/O to a privileged control VM such as Xen{' '}
                  <code>Dom0</code> or the Hyper-V root partition.
                </li>
                <li>
                  <strong>Type 2 (Hosted VMM — center):</strong> Programs like QEMU-TCG or desktop VirtualBox launch
                  as ordinary user-space applications on top of macOS, Windows, or Linux. Without kernel virtualization
                  hooks, every guest privilege transition or memory access must pass through user-space translation and
                  host OS abstractions.
                </li>
                <li>
                  <strong>Hybrid (Linux KVM — right):</strong> Merged into Linux 2.6.20 (2007),{' '}
                  <code>kvm.ko</code> turns the existing Linux kernel into a bare-metal Type 1 hypervisor. Each guest{' '}
                  <code>vCPU</code> is scheduled as a normal Linux thread by <strong>CFS/EEVDF</strong> alongside
                  ordinary processes, reusing Linux&apos;s battle-tested <strong>NUMA</strong> allocator and hardware
                  drivers while delegating device emulation to a lean user-space VMM (QEMU, Cloud Hypervisor, or
                  Firecracker).
                </li>
              </ol>
              <Callout kind="production" title="Why Cloud Providers Converged on KVM + Custom User-Space VMMs">
                Because each VM is simply a Linux process with <code>vCPU</code> threads, cloud operators control VMs
                using standard <code>cgroup v2</code>, <code>taskset</code>, and <code>perf</code> tooling—avoiding the
                maintenance burden of a parallel driver ecosystem.
              </Callout>
            </>
          ),
          terms: ['Type 1 Hypervisor', 'Type 2 Hypervisor', 'Kernel-based Virtual Machine (KVM)'],
          references: [
            {
              label: 'kvm: the Linux Virtual Machine Monitor',
              authors: 'A. Kivity, Y. Kamay, D. Laor, U. Lublin, A. Liguori',
              venue: 'Ottawa Linux Symposium (OLS)',
              year: 2007,
            },
          ],
        },
        {
          id: 'check-hypervisor-isolation',
          title: 'Retrieval Check: Isolation Boundaries & KVM Architecture',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.1',
          fragments: 0,
          takeaway:
            'KVM executes guest vCPUs directly on bare-metal hardware via kvm.ko while scheduling each vCPU as a standard Linux thread.',
          visual: (
            <CheckQuestion
              scenario="A platform team moves untrusted third-party code from Linux containers into KVM + Firecracker microVMs, while still enforcing CPU quotas with Linux cgroup v2."
              prompt="Why can cgroup v2 still throttle a KVM microVM just like a normal process, and what isolation property changes?"
              options={[
                {
                  id: 'a',
                  label: 'KVM runs inside a Type 2 interpreter that translates every syscall into host pipes',
                  detail: 'Guest kernels lose Ring-0 privilege and forward every user call to host libc.',
                },
                {
                  id: 'b',
                  label: 'Each KVM vCPU is a standard Linux thread managed by EEVDF/CFS, while guest syscalls stay inside the private Guest OS kernel',
                  detail: 'Host cgroup v2 schedules the vCPU thread, while the guest kernel isolates tenant apps from the host kernel.',
                },
                {
                  id: 'c',
                  label: 'KVM disables the Linux kernel completely and boots a separate Xen Dom0 control VM',
                  detail: 'Hardware virtualization requires removing the host scheduler from Ring 0.',
                },
                {
                  id: 'd',
                  label: 'Containers already run separate Guest OS kernels per pod, so only I/O emulation changes',
                  detail: 'Namespaces create independent Ring-0 kernels for each container.',
                },
              ]}
              correctId="b"
              explanation="In Linux KVM, each vCPU maps to a regular host OS thread running ioctl(KVM_RUN), so Linux EEVDF/CFS and cgroup v2 manage its CPU time natively. Meanwhile, guest applications trap system calls to their own isolated Guest OS kernel rather than the shared host kernel."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Debrief:</strong> Option B captures the defining insight of Linux KVM&apos;s hybrid model.
                Because each guest <code>vCPU</code> runs inside a standard host OS thread calling{' '}
                <code>ioctl(KVM_RUN)</code>, Linux&apos;s <code>cgroup v2</code> CPU quotas and EEVDF/CFS scheduler
                throttle that thread identically to any other process. Yet inside that thread, hardware VT-x/AMD-V
                gives the guest its own private Ring-0 kernel—so tenant <code>SYSCALL</code>s and kernel bugs never
                touch the host Linux kernel.
              </p>
              <p>
                Why the other options fail: Option A describes software emulation/binary translation rather than KVM
                hardware execution; Option C describes Xen rather than KVM; Option D confuses OS containers (which
                share the host kernel) with hardware VMs.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'popek-goldberg-and-x86-holes',
      number: '10.1.2',
      title: 'Popek–Goldberg (1974) Theorem & Classic x86 Holes',
      depth: 'mechanism',
      summary:
        'Derive the Popek–Goldberg formal virtualizability theorem (Sensitive ⊆ Privileged), inspect why classic x86 violated it with 17 sensitive-unprivileged instructions, and compare Binary Translation, Paravirtualization, and Hardware Extensions.',
      prerequisites: ['Section 10.1.1 (VMM Isolation)'],
      terms: [
        'Popek–Goldberg Theorem',
        'Trap-and-Emulate',
        'Dynamic Binary Translation (BT)',
        'Paravirtualization (PV)',
        'Hypercall',
      ],
      slides: [
        {
          id: 'popek-goldberg-formal-theorem',
          title: 'Formal Foundation: The Popek & Goldberg (1974) Theorem',
          subtitle: 'When can an Instruction Set Architecture (ISA) run Trap-and-Emulate virtualization safely?',
          tag: 'Mechanism · Formal Theory',
          fragments: 2,
          takeaway:
            'A classical Trap-and-Emulate Virtual Machine Monitor (VMM) can be constructed if and only if the set of Sensitive instructions is a subset of Privileged instructions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PopekGoldbergSetSvg />
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <MathFormula
                  tex="\text{Classically Virtualizable (Trap-and-Emulate)} \iff \mathcal{S}_{\text{sensitive}} \subseteq \mathcal{P}_{\text{privileged}}"
                  display
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three Required VMM Properties</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>Equivalence:</strong> Behavior identical to bare metal (modulo timing and allocated
                        resource capacity).
                      </div>
                      <div>
                        <strong>Resource Control:</strong> Guest software can never touch real hardware resources not
                        explicitly granted by the VMM.
                      </div>
                      <div>
                        <strong>Efficiency:</strong> Statistically dominant innocuous instructions run directly on
                        hardware with zero VMM traps.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Instruction Classification (1974)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>Privileged:</strong> Traps (faults) whenever executed outside the highest hardware
                        privilege mode.
                      </div>
                      <div>
                        <strong>Control-Sensitive:</strong> Attempts to change machine configuration or memory mappings
                        (e.g., page-table base, interrupt mask).
                      </div>
                      <div>
                        <strong>Behavior-Sensitive:</strong> Execution outcome depends on real privilege level or
                        physical hardware configuration (e.g., reading real Ring/flags).
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the Venn diagram on the left versus the right to see why{' '}
                <strong>Popek &amp; Goldberg (1974)</strong> drew the exact condition{' '}
                <MathFormula tex="\mathcal{S}_{\text{sensitive}} \subseteq \mathcal{P}_{\text{privileged}}" />:
              </p>
              <ol>
                <li>
                  <strong>Goal of Trap-and-Emulate:</strong> Place the Guest OS in a de-privileged mode (such as{' '}
                  <code>Ring 1</code>) while the VMM owns the real highest privilege mode (<code>Ring 0</code>).
                </li>
                <li>
                  <strong>Innocuous instructions (outer ring):</strong> Arithmetic, branches, and register moves (
                  <code>ADD</code>, <code>MOV</code>, <code>JMP</code>) run directly on silicon at native speed—this
                  satisfies <strong>Efficiency</strong>.
                </li>
                <li>
                  <strong>Control- and Behavior-Sensitive instructions (inner green oval):</strong> Any instruction
                  that alters machine configuration (page tables, interrupt mask) or whose outcome changes based on real
                  privilege level must lie <em>completely inside</em> the blue <strong>Privileged</strong> oval so that
                  executing it outside Ring 0 triggers a hardware trap into the VMM.
                </li>
                <li>
                  <strong>VMM emulation preserves Equivalence &amp; Resource Control:</strong> On each trap, the Ring-0
                  VMM inspects the faulting guest instruction, updates the VM&apos;s <em>virtual</em> registers/tables,
                  and resumes the guest—making the guest behave identically to bare metal while never touching real
                  host resources.
                </li>
              </ol>
              <Callout kind="invariant" title="Why the Right Venn Diagram Breaks">
                Whenever any instruction sits in <code>Sensitive \ Privileged</code> (the protruding red crescent on
                the right), a de-privileged guest can execute it <em>without trapping</em>—either silently failing or
                reading real host machine state.
              </Callout>
            </>
          ),
          terms: ['Popek–Goldberg Theorem', 'Trap-and-Emulate'],
          references: [
            {
              label: 'Formal Requirements for Virtualizable Third Generation Architectures',
              authors: 'G. J. Popek, R. P. Goldberg',
              venue: 'Communications of the ACM (CACM)',
              year: 1974,
            },
          ],
        },
        {
          id: 'x86-17-virtualization-holes',
          title: 'Why Classic x86 Failed Popek–Goldberg: The 17 Virtualization Holes',
          subtitle: 'Ring Deprivileging (Guest in Ring 1) breaks when sensitive instructions execute silently without trapping',
          tag: 'Mechanism · Classic x86 Bugs',
          fragments: 2,
          takeaway:
            'Robin & Irvine (2000) cataloged 17 classic IA-32/x86 sensitive instructions (including SGDT, SIDT, SMSW, and POPF) that fail to trap when run in Ring 1 or Ring 3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                <div className="panel-box-title">Hand-Traceable Classic x86 Holes (Guest OS De-Privileged to Ring 1)</div>
                <table className="state-trace-table" style={{ marginTop: '0.35rem' }}>
                  <thead>
                    <tr>
                      <th>Instruction</th>
                      <th>Type</th>
                      <th>Expected in Ring 1</th>
                      <th>Actual Classic x86 Behavior</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">POPF (Pop Flags)</td>
                      <td>Control-Sensitive</td>
                      <td>Trap (<code>#GP</code>) so VMM updates virtual Interrupt Flag (<code>IF</code>)</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 600 }}>
                        Silently drops writes to <code>IF</code>! Guest thinks IRQs are masked, breaking atomicity.
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">SGDT / SIDT / SLDT</td>
                      <td>Behavior-Sensitive</td>
                      <td>Trap so VMM returns Guest&apos;s virtual descriptor table base</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 600 }}>
                        Reads REAL host Global/Interrupt Descriptor Table address without trapping (isolation leak).
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">SMSW (Store CR0[15:0])</td>
                      <td>Behavior-Sensitive</td>
                      <td>Trap so VMM returns virtual Control Register 0 (<code>CR0</code>)</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 600 }}>
                        Unprivileged read leaks host <code>CR0</code> Machine Status Word directly to guest.
                      </td>
                    </tr>
                    <tr>
                      <td className="mono">MOV AX, CS / PUSHF</td>
                      <td>Behavior-Sensitive</td>
                      <td>Trap so Guest sees Ring 0 in Current Privilege Level (<code>CPL</code>)</td>
                      <td style={{ color: 'var(--warn)', fontWeight: 600 }}>
                        Guest reads <code>CS.CPL == 1</code> instead of <code>0</code> → kernel panics or misbehaves!
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Silent Failure Case: POPF
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Suppose a Guest OS executes <code>CLI</code> (which traps via General Protection Fault [<code>#GP</code>]),
                      or pops a saved <code>EFLAGS</code> (x86 processor status/flags register) image via{' '}
                      <code>POPF</code> to disable interrupts before modifying a kernel runqueue. Because{' '}
                      <code>POPF</code> silently ignores <code>IF</code> changes when{' '}
                      <code>CPL &gt; IOPL</code> (I/O Privilege Level, bits 12–13 of <code>EFLAGS</code>) without raising{' '}
                      <code>#GP</code>, interrupts remain enabled and the guest corrupts its own kernel!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Architectural Root Cause</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      1980s x86 (80286/386) prioritized backward compatibility over Popek–Goldberg formal virtualizability.
                      With 17 sensitive-but-unprivileged instructions (Robin &amp; Irvine 2000), pure{' '}
                      <strong>Trap-and-Emulate</strong> on unmodified guests was mathematically impossible on classic x86.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four rows of the table to see how classic 32-bit x86 failed both halves of{' '}
                <strong>Popek–Goldberg</strong> when a Guest OS was placed in <code>Ring 1</code>:
              </p>
              <ol>
                <li>
                  <strong>Silent Control-Sensitive Drop (<code>POPF</code>):</strong> When the guest kernel runs in{' '}
                  <code>Ring 1</code> (<code>CPL = 1 &gt; IOPL = 0</code>), executing <code>POPF</code> to clear the
                  Interrupt Flag (<code>IF = 0</code>) does <em>not</em> raise <code>#GP</code>; silicon simply ignores
                  the <code>IF</code> bit! The guest kernel proceeds into a critical section believing interrupts are
                  masked while hardware interrupts can still fire mid-mutation.
                </li>
                <li>
                  <strong>Silent Descriptor Leaks (<code>SGDT / SIDT / SLDT</code>):</strong> These instructions read the
                  CPU&apos;s Global/Interrupt/Local Descriptor Table base registers—and on classic x86 they were
                  unprivileged! A Ring-1 guest reading <code>SIDT</code> learns the <em>real host</em> IDT address
                  instead of trapping to receive its virtualized table.
                </li>
                <li>
                  <strong>Control-Register &amp; Privilege Leaks (<code>SMSW</code>, <code>MOV AX, CS</code>,{' '}
                  <code>PUSHF</code>):</strong> <code>SMSW</code> leaks the lower 16 bits of real <code>CR0</code>,
                  while <code>MOV AX, CS</code> reveals <code>CPL == 1</code> instead of <code>0</code>, breaking OS
                  boot checks that assert Ring-0 ownership.
                </li>
              </ol>
              <Callout kind="pitfall" title="Silent Drops Are Worse Than Slow Traps">
                If an instruction traps too often, performance drops. If a sensitive instruction fails to trap at all,
                <strong>correctness and isolation fail silently</strong>—making pure Trap-and-Emulate mathematically
                impossible on classic IA-32/x86 (17 sensitive-unprivileged instructions cataloged by Robin &amp; Irvine,
                2000).
              </Callout>
            </>
          ),
          references: [
            {
              label: "Analysis of the Intel Pentium's Ability to Support a Secure Virtual Machine Monitor",
              authors: 'J. S. Robin, C. E. Irvine',
              venue: 'USENIX Security Symposium',
              year: 2000,
            },
          ],
        },
        {
          id: 'bt-vs-pv-vs-hardware-vtx',
          title: 'Three Historical Fixes: Binary Translation, Paravirtualization & Hardware VT-x',
          subtitle: 'How VMware, Xen, and Intel/AMD silicon solved the 17 x86 virtualization holes',
          tag: 'Mechanism · Historical Evolution',
          fragments: 3,
          takeaway:
            'Binary Translation (VMware) rewrote unsafe x86 blocks dynamically; Paravirtualization (Xen) modified the guest OS to call explicit hypercalls; Hardware Extensions (Intel VT-x / AMD-V) fixed the ISA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Dynamic Binary Translation (BT)
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>VMware Workstation / ESX (1999):</strong> Inspects Ring-1 guest kernel basic blocks at
                      runtime, leaves safe instructions intact, and <strong>rewrites</strong> non-trapping sensitive
                      instructions (<code>POPF</code>, <code>SGDT</code>, <code>CLI</code>) into safe VMM sequences
                      cached in a translation cache.
                    </p>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      + Unmodified guests (Windows/Linux)
                      <br />− Complex JIT &amp; BT cache overhead
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Paravirtualization (PV)
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Xen (2003):</strong> Modifies Guest OS source code to replace problematic instructions and
                      page-table batches with explicit <strong>hypercalls</strong> (software traps like{' '}
                      <code>INT 0x82</code> into the VMM)—just like user apps invoke syscalls into a kernel!
                    </p>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      + High speed &amp; batching before VT-x
                      <br />− Requires recompiling Guest OS
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Hardware Extensions (VT-x / AMD-V)
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Intel VT-x (2005), AMD-V (2006), ARMv8 EL2:</strong> Adds an orthogonal guest execution
                      mode in silicon so unmodified Guest OS kernels run in real <code>Ring 0</code> while configurable
                      bitmaps trap sensitive operations cleanly.
                    </p>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ok)' }}>
                      + Unmodified guests + native Ring 0
                      <br />+ Universal cloud standard today
                    </div>
                  </div>
                </Fragment>
              </div>

              <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                <div className="panel-box-title">Example: VMware Binary Translation Rewriting Guest Kernel Code</div>
                <div className="mono" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Guest Kernel Basic Block:{' '}
                  <span style={{ color: 'var(--danger)' }}>PUSHFD; CLI; MOV EAX, [EBX]; POPFD</span>
                  {'  '}→ BT Rewrites to →{'  '}
                  <span style={{ color: 'var(--ok)' }}>
                    vCPU_PUSHF; CLEAR vCPU_IF; MOV EAX, [EBX]; vCPU_POPF_CHECK_PENDING_IRQ
                  </span>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the three historical eras to see how each solved x86&apos;s 17 virtualization holes without
                violating Popek–Goldberg isolation:
              </p>
              <ol>
                <li>
                  <strong>Dynamic Binary Translation (BT — VMware 1999):</strong> Kept unmodified Guest OS kernels in{' '}
                  <code>Ring 1</code>, scanned kernel basic blocks just-in-time before execution, and rewrote the
                  unsafe non-trapping instructions (<code>POPF</code>, <code>SGDT</code>, <code>CLI</code>) into safe
                  inline sequences targeting virtualized vCPU state (shown in the rewrite bar at the bottom). Safe
                  user-mode <code>Ring 3</code> instructions still executed natively at full speed.
                </li>
                <li>
                  <strong>Paravirtualization (PV — Xen 2003):</strong> Avoided binary rewriting by patching Guest OS
                  source code directly so sensitive operations (like <code>POPF</code> or page-table updates) became
                  explicit <strong>hypercalls</strong> (<code>INT 0x82</code>) into the hypervisor, allowing batched
                  updates at the cost of requiring modified guest kernels (and struggling with closed-source Windows).
                </li>
                <li>
                  <strong>Hardware Extensions (Intel VT-x 2005 / AMD-V 2006 / ARMv8 EL2):</strong> Fixed the ISA
                  itself by introducing an orthogonal guest execution mode so unmodified kernels run natively in real
                  guest <code>Ring 0</code> while configurable hardware bitmaps trap hypervisor-sensitive events.
                </li>
              </ol>
              <Callout kind="production" title="Surprise Lesson From Adams &amp; Agesen (ASPLOS 2006)">
                First-generation hardware VT-x (before EPT and VPID) was actually <em>slower</em> than VMware&apos;s
                software Binary Translation on trap-heavy workloads: early VM-Exits cost ~2,400 cycles, whereas BT
                patched <code>CLI</code>/<code>STI</code> into fast inline memory writes with zero exits! Once silicon
                added <strong>EPT/NPT</strong> and <strong>VPID</strong>, hardware VT-x won decisively—while PV I/O (
                <code>virtio</code>), PV clocks, and PV spinlocks survived as hybrid software speedups atop VT-x.
              </Callout>
            </>
          ),
          terms: ['Dynamic Binary Translation (BT)', 'Paravirtualization (PV)', 'Hypercall'],
          references: [
            {
              label: 'A Comparison of Software and Hardware Techniques for x86 Virtualization',
              authors: 'K. Adams, O. Agesen',
              venue: 'ASPLOS',
              year: 2006,
            },
            {
              label: 'Xen and the Art of Virtualization',
              authors: 'P. Barham, B. Dragovic, K. Fraser, S. Hand, T. Harris, A. Ho, R. Neugebauer, I. Pratt, A. Warfield',
              venue: 'SOSP',
              year: 2003,
            },
          ],
        },
        {
          id: 'check-popek-goldberg-popf',
          title: 'Retrieval Check: Popek–Goldberg & x86 Virtualization Holes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.2',
          fragments: 0,
          takeaway:
            'Classic x86 violated Popek–Goldberg because sensitive instructions like POPF and SGDT did not trap in Ring 1, requiring Binary Translation, Paravirtualization, or Intel VT-x/AMD-V.',
          visual: (
            <CheckQuestion
              scenario="A VMM places an unmodified 32-bit x86 Guest OS kernel into Ring 1 (without VT-x or Binary Translation). The guest kernel executes POPF to restore EFLAGS with Interrupt Flag IF=0."
              prompt="What happens on classic x86 hardware, and which Popek–Goldberg condition does this violate?"
              options={[
                {
                  id: 'a',
                  label: 'POPF raises #GP cleanly, preserving Equivalence and Resource Control',
                  detail: 'All control-sensitive instructions on classic x86 trap when CPL > 0.',
                },
                {
                  id: 'b',
                  label: 'POPF writes CR3 directly, violating Resource Control only for user-mode Ring 3',
                  detail: 'POPF modifies page-table base registers without privilege checks.',
                },
                {
                  id: 'c',
                  label: 'POPF forces an automatic VM-Exit into VMX Root mode',
                  detail: 'Classic x86 CPUs natively entered VMX Root on any flags update.',
                },
                {
                  id: 'd',
                  label: 'POPF silently ignores the IF bit change without trapping, violating Sensitive ⊆ Privileged',
                  detail: 'Because POPF is sensitive yet unprivileged, the guest believes interrupts are masked when they are not.',
                },
              ]}
              correctId="d"
              explanation="Under classic IA-32/x86 Ring 1 execution (CPL > IOPL), POPF is a control-sensitive instruction that silently drops updates to the Interrupt Flag (IF) instead of trapping via #GP. This directly violates Popek & Goldberg's requirement that Sensitive ⊆ Privileged."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Debrief:</strong> Option D pinpoints the classic x86 bug: <strong>Privileged</strong> means
                &ldquo;traps via <code>#GP</code> when executed outside Ring 0,&rdquo; while <strong>Sensitive</strong>{' '}
                means &ldquo;reads or mutates real machine privilege/interrupt/table state.&rdquo; Because{' '}
                <code>POPF</code> in Ring 1 silently drops writes to the Interrupt Flag (<code>IF</code>) when{' '}
                <code>CPL &gt; IOPL</code> instead of trapping, it sits in <code>Sensitive \ Privileged</code> and
                breaks Trap-and-Emulate.
              </p>
              <p>
                Why the other options fail: Option A wrongly assumes x86 traps all sensitive instructions; Option B
                confuses <code>POPF</code> (flags) with <code>CR3</code> (page tables); Option C describes Intel VT-x
                VMX Non-Root mode, which did not exist on classic IA-32 hardware.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'vt-x-vmcs-kvm-and-vcpu-scheduling',
      number: '10.1.3',
      title: 'Intel VT-x (VMX), VMCS, Linux /dev/kvm & vCPU Scheduling',
      depth: 'internals',
      summary:
        'Trace Intel Virtual Machine Extensions (VMX) Root vs. Non-Root modes, inspect the Virtual Machine Control Structure (VMCS), quantify VM-Exit cycle budgets, walk through the real C /dev/kvm KVM_RUN loop, and diagnose Lock-Holder Preemption (LHP), %st steal time, and Pause-Loop Exiting (PLE).',
      prerequisites: ['Section 10.1.2 (Popek–Goldberg & Hardware Extensions)', 'Chapter 3 (CFS/EEVDF Scheduling)'],
      terms: [
        'VMX Root / Non-Root',
        'Virtual Machine Control Structure (VMCS)',
        'VM-Exit',
        'KVM_RUN',
        'Lock-Holder Preemption (LHP)',
        'Pause-Loop Exiting (PLE)',
        'CPU Steal Time (%st)',
      ],
      slides: [
        {
          id: 'vmx-root-nonroot-and-vmcs',
          title: 'VMX Architecture: Orthogonal VMX Root vs. Non-Root & VMCS',
          subtitle: 'Restoring Popek–Goldberg cleanly by giving both Host and Guest full Ring 0..3 privilege levels',
          tag: 'Internals · Intel VT-x / VMCS',
          fragments: 2,
          takeaway:
            'Intel Virtual Machine Extensions (VMX) introduces an orthogonal mode bit: VMX Root runs the VMM, VMX Non-Root runs the Guest OS in real Ring 0, and a 4 KiB VMCS mediates every transition.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <VmxRootNonRootSvg />
              <BitField
                title="Logical Regions of the 4 KiB Virtual Machine Control Structure (VMCS)"
                wordWidthLabel="5 rendered VMCS region groups (6 architectural regions via VMREAD / VMWRITE)"
                defaultSelectedId="guest-state"
                segments={[
                  {
                    id: 'guest-state',
                    bits: 'Region 1',
                    name: 'Guest-State Area',
                    value: 'RIP, RSP, CR0/3/4, CS..GS',
                    widthWeight: 2,
                    tone: 'accent',
                    description:
                      'Saved automatically on VM-Exit and loaded automatically on VM-Entry (VMLAUNCH/VMRESUME). Holds guest registers, segment selectors, and interruptibility state.',
                    hardwareEffect: 'Hardware restores Guest CR3 & RIP in a single microcoded transition.',
                  },
                  {
                    id: 'host-state',
                    bits: 'Region 2',
                    name: 'Host-State Area',
                    value: 'Host RIP, RSP, CR3',
                    widthWeight: 1.8,
                    tone: 'warn',
                    description:
                      'Loaded into physical CPU registers on every VM-Exit so the host KVM handler starts executing deterministically in VMX Root Ring 0.',
                    hardwareEffect: 'Points Host RIP directly to kvm_vmx_exit_handlers entry point.',
                  },
                  {
                    id: 'exec-ctrl',
                    bits: 'Region 3',
                    name: 'VM-Exec Controls',
                    value: 'Bitmaps (I/O, MSR, PLE)',
                    widthWeight: 2,
                    tone: 'purple',
                    description:
                      'Configurable pin-based and processor-based bitmasks deciding which events trigger VM-Exit: external interrupts, HLT, CPUID, I/O port bitmaps, MSR bitmaps, and EPT Pointer (EPTP).',
                    hardwareEffect: 'Controls exit selectivity—e.g. letting Guest SYSCALL stay in guest without exiting.',
                  },
                  {
                    id: 'exit-ctrl',
                    bits: 'Region 4',
                    name: 'VM-Exit / Entry Ctrls',
                    value: 'MSR save/load, EFER',
                    widthWeight: 1.6,
                    tone: 'teal',
                    description:
                      'Combines two architectural control regions (VM-Exit Controls and VM-Entry Controls) governing transition side-effects: saving/loading Model-Specific Registers (MSRs), switching IA32_EFER (64-bit mode), and injecting pending virtual interrupts on entry.',
                    hardwareEffect: 'Injects virtual IRQ/NMI directly upon VMRESUME without extra guest traps.',
                  },
                  {
                    id: 'exit-info',
                    bits: 'Region 5',
                    name: 'VM-Exit Information',
                    value: 'EXIT_REASON + Qual',
                    widthWeight: 1.6,
                    tone: 'danger',
                    description:
                      'Read-only diagnostic fields populated by silicon on VM-Exit: Exit Reason (e.g., CPUID=10, IO=30, EPT_VIOLATION=48), Exit Qualification, and faulting Guest Physical Address (GPA).',
                    hardwareEffect: 'KVM reads EXIT_REASON via VMREAD to dispatch the right C handler.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. VMX Lifecycle Instructions</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Host enables VMX via <code>VMXON</code>, activates a vCPU&apos;s VMCS via <code>VMPTRLD</code>,
                      enters the guest the first time with <code>VMLAUNCH</code>, and re-enters on subsequent slices with{' '}
                      <code>VMRESUME</code>. (AMD-V uses the analogous <code>VMRUN</code> +{' '}
                      <strong>Virtual Machine Control Block (VMCB)</strong>, AMD&apos;s 4 KiB control structure.)
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why SGDT/POPF/SYSCALL Stop Failing</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inside <strong>VMX Non-Root</strong>, the Guest OS runs in real <code>Ring 0</code>: its own{' '}
                      <code>SYSCALL</code>, <code>POPF</code>, and <code>SGDT</code> operate against virtualized
                      guest tables and guest <code>Ring 0</code> at native speed, while hypervisor-sensitive ops like{' '}
                      <code>CPUID</code> or <code>EPT</code> misses trigger hardware <strong>VM-Exit</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the diagram and the interactive <strong>VMCS BitField</strong> together to see how Intel VT-x
                eliminates Ring-1 deprivileging completely:
              </p>
              <ol>
                <li>
                  <strong>Two orthogonal modes (Left vs. Right):</strong> Instead of squeezing Host VMM and Guest OS into
                  one set of Rings 0–3, VMX adds an orthogonal CPU mode bit: <strong>VMX Root</strong> (for host
                  Linux/KVM and QEMU/Firecracker) and <strong>VMX Non-Root</strong> (for the guest). Inside VMX
                  Non-Root, the guest OS runs in real <code>Ring 0</code>, so guest <code>SYSCALL</code> transitions
                  stay inside the VM and instructions like <code>SGDT</code>/<code>POPF</code> operate cleanly on
                  virtualized guest state.
                </li>
                <li>
                  <strong>The 4 KiB VMCS mediates every transition (Center):</strong> Before running a vCPU, KVM
                  executes <code>VMPTRLD</code> to bind that vCPU&apos;s 4 KiB VMCS, then populates its architectural
                  regions via <code>VMWRITE</code>:
                  <ul>
                    <li>
                      <em>Region 1 (Guest-State):</em> Loaded into CPU registers on <code>VMLAUNCH</code>/
                      <code>VMRESUME</code> and saved automatically on <code>VM-Exit</code>.
                    </li>
                    <li>
                      <em>Region 2 (Host-State):</em> Loaded atomically on every <code>VM-Exit</code> so KVM begins
                      executing cleanly in VMX Root Ring 0.
                    </li>
                    <li>
                      <em>Region 3 &amp; 4 (Exec / Exit / Entry Controls):</em> Pin- and processor-based bitmasks
                      deciding which instructions (e.g., <code>CPUID</code>, <code>HLT</code>, I/O ports, MSRs, or PLE
                      loops) trigger exits, plus MSR save/restore and virtual interrupt injection.
                    </li>
                    <li>
                      <em>Region 5 (VM-Exit Information):</em> Read-only hardware diagnostics (<code>EXIT_REASON</code>,
                      qualification, faulting GPA) read by KVM via <code>VMREAD</code> to dispatch the right handler.
                    </li>
                  </ul>
                </li>
              </ol>
              <Callout kind="invariant" title="VMCS Must Never Be Accessed by Normal MOV Stores">
                The CPU caches active VMCS fields inside internal silicon buffers. Host KVM must read and configure
                fields exclusively via <code>VMREAD</code> and <code>VMWRITE</code> after <code>VMPTRLD</code>—writing
                raw memory bytes into the 4 KiB VMCS backing page produces undefined hardware state.
              </Callout>
            </>
          ),
          terms: ['VMX Root / Non-Root', 'Virtual Machine Control Structure (VMCS)', 'VM-Exit'],
          references: [
            {
              label: 'Intel 64 and IA-32 Architectures Software Developer Manual, Vol. 3C (VMX)',
              authors: 'Intel Corporation',
              venue: 'Intel SDM',
            },
          ],
        },
        {
          id: 'vmexit-cycle-budget',
          title: 'Anatomy of a VM-Exit & Cycle Budget (~800–2,000 Cycles)',
          subtitle: 'Why minimizing VM-Exits—and understanding their microarchitectural tax—defines VMM speed',
          tag: 'Internals · Latency & Sequence',
          fragments: 2,
          takeaway:
            'A hardware VM-Exit + VMRESUME round-trip costs ~800–2,000 CPU cycles directly, plus indirect Branch Prediction Unit (BPU), Level-1 Data Cache (L1d), and TLB warmup penalties.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Hardware VM-Exit → KVM → Userspace VMM → VMRESUME Sequence"
                actors={[
                  { id: 'guest', label: 'Guest vCPU', sublabel: 'VMX Non-Root' },
                  { id: 'cpu', label: 'CPU / VMCS', sublabel: 'Microcode' },
                  { id: 'kvm', label: 'Linux kvm.ko', sublabel: 'VMX Root Ring 0' },
                  { id: 'vmm', label: 'QEMU / FC', sublabel: 'VMX Root Ring 3' },
                ]}
                steps={[
                  {
                    from: 'guest',
                    to: 'cpu',
                    label: 'Execute intercept instruction (CPUID / OUTB)',
                    detail: 'Guest hits a VM-Execution Control bitmap bit or unconditional exit (CPUID, VMCALL).',
                    cost: '1 cyc',
                  },
                  {
                    from: 'cpu',
                    to: 'kvm',
                    label: 'Hardware VM-Exit state swap',
                    detail: 'Microcode saves Guest RIP/RSP/CR3/segment state to VMCS, records EXIT_REASON, loads Host-State Area, and jumps to KVM.',
                    cost: '~450–1,000 cyc',
                    kind: 'fault',
                  },
                  {
                    from: 'kvm',
                    to: 'vmm',
                    label: 'Return from ioctl(KVM_RUN) if userspace device',
                    detail: 'If KVM handles it in-kernel (e.g. MSR/APIC/CPUID), it skips Ring 3; for serial/PCI I/O, ioctl returns KVM_EXIT_IO to userspace.',
                    cost: '+150–400 cyc',
                  },
                  {
                    from: 'vmm',
                    to: 'kvm',
                    label: 'VMM emulates device & re-calls ioctl(KVM_RUN)',
                    detail: 'QEMU/Firecracker updates virtual device state and re-enters KVM.',
                    cost: '~200+ cyc',
                    kind: 'return',
                  },
                  {
                    from: 'kvm',
                    to: 'guest',
                    label: 'VMRESUME restores Guest-State & pipeline',
                    detail: 'Hardware restores Guest registers/CR3 and resumes execution; indirect penalties hit BPU / L1d / TLB (without VPID).',
                    cost: '~400–900 cyc',
                    kind: 'return',
                  },
                ]}
              />

              <MetricChart
                title="Control-Boundary Crossing Cost Comparison (Approximate Cycles / Latency)"
                defaultScale="log"
                items={[
                  { label: 'vDSO read (clock_gettime)', sublabel: 'Virtual Dynamic Shared Object (user-mapped page, 0 mode switch)', value: 45, displayValue: '~45 cyc (~15 ns)', tone: 'ok' },
                  { label: 'Linux SYSCALL (getpid)', sublabel: 'Ring 3 → Ring 0 + Kernel Page-Table Isolation (KPTI / Meltdown)', value: 300, displayValue: '~300 cyc (~100 ns)', tone: 'accent' },
                  { label: 'In-Kernel VM-Exit + VMRESUME', sublabel: 'CPUID / EPT handler in kvm.ko (no Ring 3)', value: 1200, displayValue: '~800–1,500 cyc', tone: 'warn' },
                  { label: 'Userspace VM-Exit (KVM_EXIT_IO)', sublabel: 'VMX Non-Root → KVM → QEMU → VMRESUME', value: 2500, displayValue: '~2,000–4,000 cyc', tone: 'danger' },
                ]}
                footnote="Log scale highlights why crossing into Ring 3 VMM costs ~50x a vDSO call and ~8x a Linux syscall—plus Spectre / Microarchitectural Data Sampling (MDS) flushes (IBPB / VERW buffer scrub) on cross-tenant exits."
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Direct vs. Microarchitectural Cost</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Saving/restoring dozens of control registers in microcode accounts for ~800–2,000 cycles directly.
                      Indirectly, Spectre / Microarchitectural Data Sampling (<strong>MDS</strong>) mitigations often
                      flush the <strong>Branch Prediction Unit (BPU)</strong> via Indirect Branch Prediction Barrier (
                      <code>IBPB</code>) or scrub CPU staging buffers with <strong><code>VERW</code></strong> and evict{' '}
                      <strong>Level-1 Data Cache (L1d)</strong> lines!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Design Rule: Keep Fast Paths In-Guest or In-Kernel
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Modern KVM avoids VM-Exits aggressively: <strong><code>vDSO</code></strong> (kernel-mapped
                      user page) + paravirtual <strong><code>kvmclock</code></strong> (shared-memory guest clock) lets
                      guests read time with 0 exits; <strong><code>x2APIC</code></strong> (MSR-based interrupt
                      controller with hardware posted interrupts) delivers virtual IRQs without exiting; and{' '}
                      <strong><code>ioeventfd</code></strong> (Linux eventfd kernel-bypass doorbell) avoids bouncing to
                      Ring 3 on every I/O kick.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <strong>5-step SequenceDiagram</strong> alongside the <strong>log-scale MetricChart</strong>{' '}
                to see where every cycle goes during a VM-Exit round-trip:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Trigger):</strong> The guest vCPU executes an intercepted instruction (e.g.,{' '}
                  <code>CPUID</code>, which exits unconditionally, or <code>OUTB</code> hitting a 1 bit in the VMCS I/O
                  Bitmap).
                </li>
                <li>
                  <strong>Step 2 (Hardware VM-Exit state swap, ~450–1,000 cycles):</strong> CPU microcode freezes the
                  guest, writes guest registers into the VMCS Guest-State Area, records <code>EXIT_REASON</code>, loads
                  the VMCS Host-State Area, and jumps into <code>kvm.ko</code> in VMX Root Ring 0.
                </li>
                <li>
                  <strong>Step 3 &amp; 4 (In-Kernel vs. Userspace VMM, +150–400 + 200+ cycles):</strong> If{' '}
                  <code>kvm.ko</code> can handle the exit directly (e.g., virtual APIC timer, EPT page fault, or
                  standard <code>CPUID</code>), it skips Steps 3–4 completely (~800–1,500 cycles total in the chart). If
                  it must emulate a legacy userspace device (e.g., serial port <code>KVM_EXIT_IO</code>),{' '}
                  <code>ioctl(KVM_RUN)</code> returns to QEMU/Firecracker in Ring 3, pushing the round-trip to
                  ~2,000–4,000 cycles.
                </li>
                <li>
                  <strong>Step 5 (VMRESUME + indirect microarchitectural tax, ~400–900 cycles):</strong> Hardware
                  restores guest state and resumes the vCPU, but Spectre/MDS security barriers (<code>IBPB</code> and{' '}
                  <code>VERW</code>) and L1d/BPU pollution slow down the next hundreds of guest instructions.
                </li>
              </ol>
              <Callout kind="production" title="Reading the MetricChart Log Scale">
                A userspace VM-Exit (~2,500 cycles) is roughly <strong>8×</strong> slower than a Linux{' '}
                <code>SYSCALL</code> (~300 cycles with KPTI) and <strong>55×</strong> slower than a{' '}
                <code>vDSO</code> clock read (~45 cycles)—which is why production VMMs keep timekeeping (
                <code>kvmclock</code>), interrupts (posted <code>x2APIC</code>), and I/O doorbells (
                <code>ioeventfd</code>) off the Ring-3 exit path.
              </Callout>
            </>
          ),
          terms: ['VM-Exit', 'KVM_RUN'],
        },
        {
          id: 'kvm-run-ioctl-walkthrough',
          title: 'Inside Linux /dev/kvm: The real ioctl(KVM_RUN) Loop in C',
          subtitle: 'How a minimal user-space VMM (like Firecracker or kvmtool) drives a vCPU via Input/Output Control (ioctl)',
          tag: 'Internals · C Code Walkthrough',
          fragments: 0,
          takeaway:
            'A Linux VMM is just a normal user process: open /dev/kvm, mmap a shared struct kvm_run page, and loop on ioctl(vcpu_fd, KVM_RUN, 0) to handle exits.',
          visual: (
            <CodeWalkthrough
              title="Minimal KVM vCPU Execution & Exit-Dispatch Loop"
              filename="vmm_vcpu_loop.c"
              language="c"
              code={KVM_RUN_CODE}
              steps={[
                {
                  title: 'Create vCPU & mmap shared kvm_run page',
                  lines: [2, 3, 4, 5],
                  tag: 'Setup',
                  explanation:
                    'ioctl(KVM_CREATE_VCPU) allocates a VMCS in kvm.ko. Mapping the vcpu_fd shares struct kvm_run directly between host kernel and user VMM so exit reasons and I/O payloads transfer with zero copy.',
                },
                {
                  title: 'Enter VMX Non-Root via KVM_RUN',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'VM-Entry',
                  explanation:
                    'ioctl(vcpu_fd, KVM_RUN, 0) enters kvm.ko, loads the VMCS, and executes VMLAUNCH/VMRESUME. The call blocks inside kernel mode running guest code until an unhandled exit or signal (EINTR) occurs.',
                },
                {
                  title: 'Handle Port I/O (KVM_EXIT_IO) & MMIO',
                  lines: [12, 13, 14, 15, 16, 17, 18],
                  tag: 'Device Emulation',
                  explanation:
                    'When the guest writes a serial port (OUTB) or unbacked Memory-Mapped I/O (MMIO) address, kvm_run reports exit_reason = KVM_EXIT_IO or KVM_EXIT_MMIO along with the port, size, direction, and data offset.',
                },
                {
                  title: 'Handle Guest HLT & Entry Failures',
                  lines: [19, 20, 21, 22, 23, 24, 25],
                  tag: 'Lifecycle',
                  explanation:
                    'Halt (HLT) indicates an idle guest vCPU (usually KVM parks in-kernel when irqchip is enabled, or exits to VMM). KVM_EXIT_FAIL_ENTRY catches invalid VMCS guest-state setups before guest execution starts.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk line-by-line through <code>vcpu_loop(int kvm_fd, int vm_fd)</code> to see how every KVM hypervisor
                (QEMU, Cloud Hypervisor, crosvm, and Firecracker) actually runs a virtual CPU from user space:
              </p>
              <ol>
                <li>
                  <strong>Prerequisite before this loop:</strong> The VMM opened <code>/dev/kvm</code> (getting{' '}
                  <code>kvm_fd</code>), created a VM (<code>vm_fd = ioctl(kvm_fd, KVM_CREATE_VM, 0)</code>), and
                  registered anonymous <code>mmap()</code> guest RAM via{' '}
                  <code>ioctl(vm_fd, KVM_SET_USER_MEMORY_REGION, ...)</code>.
                </li>
                <li>
                  <strong>Lines 2–5 (vCPU &amp; shared <code>kvm_run</code> page):</strong>{' '}
                  <code>KVM_CREATE_VCPU</code> allocates a kernel vCPU object and its 4 KiB VMCS. Next,{' '}
                  <code>KVM_GET_VCPU_MMAP_SIZE</code> queries the exact kernel struct size, and{' '}
                  <code>mmap(..., MAP_SHARED, vcpu_fd, 0)</code> maps <code>struct kvm_run *run</code> into both kernel
                  and user virtual memory so exit payloads never require extra <code>read()</code>/<code>copy_to_user</code>{' '}
                  syscalls.
                </li>
                <li>
                  <strong>Lines 6–10 (Entering the guest with <code>KVM_RUN</code>):</strong> Calling{' '}
                  <code>ioctl(vcpu_fd, KVM_RUN, 0)</code> transitions the host thread into <code>kvm.ko</code>, runs{' '}
                  <code>VMLAUNCH</code>/<code>VMRESUME</code>, and stays in VMX Non-Root until an unhandled exit or
                  host POSIX signal (<code>EINTR</code>, which simply loops and re-enters).
                </li>
                <li>
                  <strong>Lines 11–24 (Dispatching <code>run-&gt;exit_reason</code>):</strong> When{' '}
                  <code>KVM_RUN</code> returns, the VMM switches on <code>run-&gt;exit_reason</code>: handling Port
                  I/O (<code>KVM_EXIT_IO</code>, reading payload bytes at <code>(uint8_t *)run + run-&gt;io.data_offset</code>),
                  unbacked <code>KVM_EXIT_MMIO</code> device registers, idle <code>KVM_EXIT_HLT</code>, or invalid VMCS
                  state (<code>KVM_EXIT_FAIL_ENTRY</code>) before looping back into <code>KVM_RUN</code>.
                </li>
              </ol>
            </>
          ),
          terms: ['KVM_RUN'],
          references: [
            {
              label: 'Linux Kernel Documentation: The Definitive KVM API',
              authors: 'Linux Kernel Community',
              venue: 'Documentation/virt/kvm/api.rst',
            },
          ],
        },
        {
          id: 'vcpu-scheduling-lhp-ple-steal',
          title: 'vCPU Scheduling, Lock-Holder Preemption (LHP), %st & PLE',
          subtitle: 'The double-scheduling hazard when host CFS/EEVDF preempts a guest vCPU holding a spinlock',
          tag: 'Internals · Production Scheduling',
          fragments: 2,
          takeaway:
            'When a host scheduler preempts a vCPU inside a guest kernel spinlock, peer vCPUs waste entire quanta spinning—fixed by Pause-Loop Exiting (PLE) and Paravirtualized (PV) spinlocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LockHolderPreemptionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. CPU Steal Time (%st) &amp; LHP Collapse
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because the host scheduler (CFS/EEVDF) sees vCPUs as opaque threads, it can preempt{' '}
                      <code>vCPU 0</code> right after <code>spin_lock()</code> on an overcommitted host. The guest
                      observes this wait as <strong>CPU Steal Time (<code>%st</code>)</strong> in <code>top</code>/
                      <code>mpstat</code>—while <code>vCPU 1</code> spins furiously for milliseconds waiting on a
                      descheduled peer!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Hardware PLE, PV Spinlocks &amp; CLI Triage
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Pause-Loop Exiting (PLE)</strong> configures the VMCS to VM-Exit if a guest executes
                      repeated <code>PAUSE</code> instructions within <code>PLE_Gap</code>/<code>PLE_Window</code>{' '}
                      cycles, letting KVM yield to the lock holder. Better yet, paravirtualized queued spinlock (
                      <strong>PV <code>qspinlock</code></strong>, Linux&apos;s scalable FIFO kernel lock) sleeps via{' '}
                      <code>HLT</code>/hypercall and wakes via <code>KVM_HC_KICK_CPU</code> Inter-Processor Interrupt
                      (IPI).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the two vCPU timelines in <code>LockHolderPreemptionSvg</code> to diagnose
                double scheduling:
              </p>
              <ol>
                <li>
                  <strong>Green start (<code>vCPU 0</code>):</strong> <code>vCPU 0</code> acquires a guest kernel
                  spinlock (<code>spin_lock(&amp;rq)</code>). Normally a spinlock is held for tens of nanoseconds.
                </li>
                <li>
                  <strong>Red dashed bar (Host preemption → <code>%st</code>):</strong> Because the host scheduler
                  (CFS/EEVDF) has no visibility into guest kernel locks, on an overcommitted host it preempts{' '}
                  <code>vCPU 0</code>&apos;s thread for milliseconds to run another tenant. The guest sees this lost CPU
                  quantum as <strong>Steal Time (<code>%st</code>)</strong>.
                </li>
                <li>
                  <strong>Amber bar (<code>vCPU 1</code> spinning blind):</strong> Meanwhile, <code>vCPU 1</code>{' '}
                  tries to acquire the same lock and burns 100% CPU executing <code>PAUSE</code> in a tight loop waiting
                  for a lock holder that isn&apos;t even scheduled!
                </li>
                <li>
                  <strong>Purple bar (Hardware PLE rescue):</strong> With <strong>Pause-Loop Exiting (PLE)</strong>{' '}
                  enabled in the VMCS, repeated <code>PAUSE</code> instructions exceeding <code>PLE_Window</code>{' '}
                  trigger a <code>PAUSE_INSTRUCTION</code> VM-Exit so KVM yields <code>vCPU 1</code>&apos;s core to
                  let <code>vCPU 0</code> finish and unlock. Better still, <strong>PV <code>qspinlock</code></strong>{' '}
                  halts immediately and wakes via a hypercall kick.
                </li>
              </ol>
              <Callout kind="production" title="Staff/Principal Production Triage Checklist">
                Inside the guest, run <code>mpstat -P ALL 1</code>: persistent <code>%st &gt; 5%</code> signals host
                vCPU overcommit. On the host, run <code>kvm_stat</code> or <code>perf kvm stat report</code>: spikes in{' '}
                <code>PAUSE_INSTRUCTION</code> exits prove active Lock-Holder Preemption. Latency-critical databases
                eliminate LHP entirely by pinning 1 vCPU : 1 physical core (<code>virsh vcpupin</code> /{' '}
                <code>isolcpus</code>).
              </Callout>
            </>
          ),
          terms: ['Lock-Holder Preemption (LHP)', 'Pause-Loop Exiting (PLE)', 'CPU Steal Time (%st)'],
        },
        {
          id: 'check-vcpu-lhp-ple',
          title: 'Retrieval Check: VM-Exits, LHP & Pause-Loop Exiting',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.3',
          fragments: 0,
          takeaway:
            'High %st steal time paired with kvm_stat PAUSE_INSTRUCTION exits points directly to Lock-Holder Preemption under host CPU overcommit.',
          visual: (
            <CheckQuestion
              scenario="On a 4:1 CPU-overcommitted KVM host, a 16-vCPU guest database suffers 10x p99 tail-latency spikes. Inside the guest, mpstat shows %st = 18%, while host kvm_stat shows 450,000 PAUSE_INSTRUCTION VM-Exits/sec."
              prompt="What phenomenon is occurring, and why is KVM firing PAUSE_INSTRUCTION exits?"
              options={[
                {
                  id: 'a',
                  label: 'Lock-Holder Preemption (LHP): host EEVDF/CFS preempted a vCPU holding a guest spinlock, and hardware PLE is trapping spinning peer vCPUs to yield',
                  detail: 'Repeated PAUSE instructions cross the VMCS PLE_Window threshold so KVM can deschedule spinners in favor of the lock holder.',
                },
                {
                  id: 'b',
                  label: 'Guest user-space threads are executing POPF in Ring 1 without VT-x enabled',
                  detail: 'POPF silent drops trigger hardware PAUSE_INSTRUCTION VM-Exits.',
                },
                {
                  id: 'c',
                  label: 'The guest is experiencing 24-access EPT page-table walks on every L1 cache hit',
                  detail: 'EPT walks report PAUSE_INSTRUCTION exit reasons in kvm_stat.',
                },
                {
                  id: 'd',
                  label: 'Host cgroup v2 memory pressure forced KSM to unmerge all guest spinlocks',
                  detail: 'KSM raises %st CPU steal time when deduplicating anonymous memory.',
                },
              ]}
              correctId="a"
              explanation="Host CPU overcommit (%st = 18%) causes Lock-Holder Preemption: a vCPU holding a guest kernel spinlock is preempted by the host scheduler while peer vCPUs spin in PAUSE loops. Hardware Pause-Loop Exiting (PLE) intercepts those sustained PAUSE spins (reporting PAUSE_INSTRUCTION exits in kvm_stat) so KVM can yield the CPU back to the preempted lock holder."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Debrief:</strong> Option A connects the two orthogonal observability signals from guest and
                host: inside the guest, <code>%st = 18%</code> proves host EEVDF/CFS is preempting runnable vCPU
                threads; on the host, <code>450,000 PAUSE_INSTRUCTION</code> VM-Exits/sec in <code>kvm_stat</code>{' '}
                proves peer vCPUs are hitting the VMCS <code>PLE_Window</code> threshold while spinning on preempted
                lock holders.
              </p>
              <p>
                Why the other options fail: Option B mixes up classic Ring-1 <code>POPF</code> holes with PLE; Option C
                confuses EPT page walks (<code>EPT_VIOLATION</code>, not <code>PAUSE_INSTRUCTION</code>); Option D
                blames KSM memory merging for CPU steal time. Remediation: pin 1 vCPU : 1 physical core or ensure{' '}
                <code>CONFIG_PARAVIRT_SPINLOCKS</code> is enabled.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
