import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function HypervisorFoundationsSvg() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 226"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="Hypervisor architectures comparing Type 1 bare-metal, Type 2 hosted, and Hybrid KVM, alongside classic Ring 0 to Ring 1 guest OS deprivileging"
      >
        <defs>
          <marker id="hvWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
          </marker>
        </defs>

        {/* Left: Type 1 / Type 2 / Hybrid KVM */}
        <rect x="10" y="8" width="510" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="265" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
          Hypervisor (VMM) Architectures: Virtualizing CPU, Memory &amp; I/O
        </text>

        {/* Type 1 */}
        <rect x="22" y="42" width="152" height="164" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
        <text x="98" y="59" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Type 1 (Bare-Metal)</text>
        <text x="98" y="72" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">ESXi · Xen · Hyper-V</text>
        <rect x="32" y="82" width="62" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="63" y="98" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">VM 1</text>
        <text x="63" y="110" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Guest OS</text>
        <rect x="102" y="82" width="62" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="133" y="98" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">VM 2</text>
        <text x="133" y="110" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Guest OS</text>
        <rect x="32" y="126" width="132" height="32" rx="4" fill="var(--accent)" opacity="0.2" stroke="var(--accent)" />
        <text x="98" y="146" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)">Hypervisor (Ring 0)</text>
        <rect x="32" y="166" width="132" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="98" y="184" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Physical Hardware</text>

        {/* Type 2 */}
        <rect x="188" y="42" width="152" height="164" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
        <text x="264" y="59" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">Type 2 (Hosted)</text>
        <text x="264" y="72" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">VirtualBox · Fusion</text>
        <rect x="198" y="82" width="132" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
        <text x="264" y="99" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">Guest OS + Apps</text>
        <rect x="198" y="114" width="132" height="22" rx="4" fill="var(--warn)" opacity="0.2" stroke="var(--warn)" />
        <text x="264" y="129" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--warn)">VMM App (Host User)</text>
        <rect x="198" y="142" width="132" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="264" y="157" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">Host OS (macOS/Win)</text>
        <rect x="198" y="170" width="132" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="264" y="186" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Physical Hardware</text>

        {/* Hybrid KVM */}
        <rect x="354" y="42" width="154" height="164" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
        <text x="431" y="59" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">Hybrid (Linux KVM)</text>
        <text x="431" y="72" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Cloud Standard</text>
        <rect x="364" y="82" width="64" height="36" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="396" y="98" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">VM vCPU</text>
        <text x="396" y="110" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">QEMU / FC</text>
        <rect x="434" y="82" width="64" height="36" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="466" y="98" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">Host App</text>
        <text x="466" y="110" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">Regular proc</text>
        <rect x="364" y="126" width="134" height="32" rx="4" fill="var(--ok)" opacity="0.2" stroke="var(--ok)" />
        <text x="431" y="140" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">Linux Kernel + KVM</text>
        <text x="431" y="152" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">Reuses CFS, NUMA, drivers</text>
        <rect x="364" y="166" width="134" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="431" y="184" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Physical Hardware</text>

        {/* Right: Classic Ring Deprivileging */}
        <rect x="534" y="8" width="316" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
        <text x="692" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
          Pre-VT-x Trick: Ring Deprivileging
        </text>
        <text x="692" y="42" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
          Only 1 Ring 0 exists → Guest OS pushed down to Ring 1
        </text>

        {/* Concentric/stacked ring boxes */}
        <rect x="552" y="54" width="280" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="564" y="70" fontSize="9.2" fontWeight="700" fill="var(--text)">Ring 3 — Guest User Applications</text>
        <text x="564" y="84" fontSize="8.1" fill="var(--text-muted)">Runs natively on CPU (direct execution)</text>

        <rect x="552" y="102" width="280" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
        <text x="564" y="119" fontSize="9.2" fontWeight="700" fill="var(--warn)">Ring 1 — De-privileged Guest OS Kernel</text>
        <text x="564" y="135" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">MOV CR3 / HLT → CPU raises #GP trap!</text>

        <line x1="692" y1="146" x2="692" y2="164" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#hvWarn)" />
        <text x="702" y="159" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">#GP (General Protection Fault)</text>

        <rect x="552" y="168" width="280" height="40" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="564" y="185" fontSize="9.2" fontWeight="700" fill="var(--accent)">Ring 0 — Hypervisor (VMM)</text>
        <text x="564" y="199" fontSize="8.1" fill="var(--text-secondary)">Catches #GP, emulates instruction safely, resumes guest</text>
      </svg>

      <div className="lab-grid-3" style={{ fontSize: '0.77rem' }}>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--accent)' }}>
          <strong>1. CPU Virtualization:</strong> Run ordinary guest instructions natively; intercept privileged ops (timers, interrupts, control regs).
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--purple)' }}>
          <strong>2. Memory Virtualization:</strong> Give each guest a private 0..N physical address view (<code>gPA</code>) mapped onto real host DRAM (<code>hPA</code>).
        </div>
        <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--ok)' }}>
          <strong>3. I/O Virtualization:</strong> Safely multiplex physical NICs &amp; NVMe drives across tenants via emulation, <code>virtio</code> rings, or IOMMU passthrough.
        </div>
      </div>
    </div>
  );
}

function Ept2DWalkSvg() {
  return (
    <svg
      viewBox="0 0 860 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Two-dimensional EPT staircase page-table walk showing 4 guest levels each triggering a 4-level host EPT walk plus a final 4-level host EPT walk for the data page totaling 24 accesses, contrasted with 1D shadow page tables"
    >
      {/* Left: 2D EPT Grid */}
      <rect x="8" y="6" width="566" height="144" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="20" y="23" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        2D Hardware EPT Walk (4 Guest × 4 Host Levels = 4×5 + 4 = 24 DRAM Accesses!)
      </text>

      {/* 5 columns: gPML4, gPDPT, gPD, gPT, Data */}
      {[
        { label: 'gPML4', x: 20, final: false },
        { label: 'gPDPT', x: 126, final: false },
        { label: 'gPD', x: 232, final: false },
        { label: 'gPT', x: 338, final: false },
        { label: 'Data Page', x: 444, final: true },
      ].map((col, idx) => (
        <g key={col.label}>
          {/* Guest level header */}
          <rect
            x={col.x}
            y={32}
            width={92}
            height={22}
            rx={4}
            fill={col.final ? 'var(--ok-soft)' : 'var(--accent-soft)'}
            stroke={col.final ? 'var(--ok)' : 'var(--accent)'}
          />
          <text
            x={col.x + 46}
            y={46}
            textAnchor="middle"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={col.final ? 'var(--ok)' : 'var(--accent)'}
          >
            {col.label}
          </text>

          {/* 4 vertical EPT hops underneath */}
          {['EPT L4', 'EPT L3', 'EPT L2', 'EPT L1'].map((ept, eIdx) => (
            <rect
              key={ept}
              x={col.x + 6}
              y={58 + eIdx * 17}
              width={80}
              height={14}
              rx={2.5}
              fill="var(--bg-elevated)"
              stroke="var(--purple)"
              strokeWidth="0.9"
            />
          ))}
          {['EPT L4', 'EPT L3', 'EPT L2', 'EPT L1'].map((ept, eIdx) => (
            <text
              key={`${ept}-t`}
              x={col.x + 46}
              y={68 + eIdx * 17}
              textAnchor="middle"
              fontSize="7.6"
              fontFamily="var(--font-mono)"
              fill="var(--purple)"
            >
              {ept}
            </text>
          ))}

          {/* Count badge */}
          <text
            x={col.x + 46}
            y={140}
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={col.final ? 'var(--ok)' : 'var(--danger)'}
          >
            {col.final ? '4 EPT (+1 load)' : '4 EPT + 1 = 5'}
          </text>

          {/* Arrow to next guest level */}
          {idx < 4 && (
            <line
              x1={col.x + 92}
              y1={43}
              x2={col.x + 106}
              y2={43}
              stroke="var(--text-muted)"
              strokeWidth="1.5"
            />
          )}
        </g>
      ))}

      {/* Right: Shadow PT vs EPT Mini-Contrast */}
      <rect x="586" y="6" width="266" height="144" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="719" y="23" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Shadow PT vs. Hardware EPT
      </text>

      <rect x="598" y="32" width="242" height="50" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="608" y="47" fontSize="8.8" fontWeight="700" fill="var(--warn)">1D Shadow Page Table (Software)</text>
      <text x="608" y="60" fontSize="8" fill="var(--text-secondary)">• Cheap TLB miss (4 accesses: gVA → hPA)</text>
      <text x="608" y="73" fontSize="8" fill="var(--danger)">• VM-Exit storm on guest CR3 / fork / faults!</text>

      <rect x="598" y="90" width="242" height="52" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="608" y="105" fontSize="8.8" fontWeight="700" fill="var(--ok)">2D Hardware EPT / NPT + VPID</text>
      <text x="608" y="118" fontSize="8" fill="var(--text-secondary)">• ZERO VM-Exits on CR3 &amp; guest page faults</text>
      <text x="608" y="131" fontSize="8" fill="var(--ok)">• Mitigate 24-walk with 2 MiB/1 GiB huge pages</text>
    </svg>
  );
}

function VcpuSchedulingLiveMigrationVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 154"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="vCPU Lock-Holder Preemption timeline causing CPU steal time alongside Pre-Copy Live Migration iterative dirty-page convergence"
      >
        {/* Left: Double Scheduling / LHP */}
        <rect x="10" y="8" width="415" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.4" />
        <text x="217" y="27" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
          Double Scheduling &amp; Lock-Holder Preemption (LHP)
        </text>
        <text x="22" y="48" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">vCPU 0 (holds spinlock)</text>
        <rect x="148" y="38" width="82" height="16" rx="3" fill="var(--ok)" />
        <text x="189" y="49" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--bg)">Running</text>
        <rect x="232" y="38" width="124" height="16" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
        <text x="294" y="49" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">Preempted (%st!)</text>
        <rect x="358" y="38" width="54" height="16" rx="3" fill="var(--ok)" />
        <text x="385" y="49" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--bg)">Unlock</text>

        <text x="22" y="75" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">vCPU 1 (wants lock)</text>
        <rect x="148" y="65" width="82" height="16" rx="3" fill="var(--accent)" />
        <text x="189" y="76" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--bg)">Work</text>
        <rect x="232" y="65" width="124" height="16" rx="3" fill="var(--warn)" opacity="0.85" />
        <text x="294" y="76" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--bg)">Spins Uselessly (LHP!)</text>
        <rect x="358" y="65" width="54" height="16" rx="3" fill="var(--accent)" />
        <text x="385" y="76" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--bg)">Runs</text>

        <text x="22" y="104" fontSize="8.4" fill="var(--text-secondary)">
          <strong>Fix:</strong> Hardware <strong>PLE (Pause-Loop Exiting)</strong> traps excessive <code>PAUSE</code>
        </text>
        <text x="22" y="119" fontSize="8.4" fill="var(--text-secondary)">
          spins into KVM to yield vCPU 1; <strong>PV spinlocks</strong> sleep via hypercall.
        </text>
        <text x="22" y="135" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
          Triage: top %st (&gt;5%) · host kvm_stat (PAUSE_INSTRUCTION / HLT / EPT_VIOLATION)
        </text>

        {/* Right: Pre-Copy Live Migration */}
        <rect x="438" y="8" width="412" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
        <text x="644" y="27" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
          Live Migration: Iterative Pre-Copy Dirty-Page Loop
        </text>

        {/* Rounds */}
        <rect x="450" y="40" width="90" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="495" y="56" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">Round 1</text>
        <text x="495" y="68" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Copy all RAM</text>
        <text x="495" y="79" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">(VM still live)</text>

        <rect x="548" y="40" width="98" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="597" y="56" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">Rounds 2..k</text>
        <text x="597" y="68" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Send EPT Dirty</text>
        <text x="597" y="79" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">pages only</text>

        <rect x="654" y="40" width="96" height="44" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
        <text x="702" y="56" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">Stop &amp; Copy</text>
        <text x="702" y="68" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Pause &lt;50 ms</text>
        <text x="702" y="79" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">VMCS + tail</text>

        <rect x="758" y="40" width="80" height="44" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="798" y="56" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">Resume</text>
        <text x="798" y="68" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Target Host</text>
        <text x="798" y="79" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">ARP update</text>

        <text x="450" y="104" fontSize="8.4" fill="var(--text-secondary)">
          <strong>Convergence risk:</strong> Write-heavy DBs dirty RAM faster than NIC speed!
        </text>
        <text x="450" y="119" fontSize="8.4" fill="var(--text-secondary)">
          <strong>Fixes:</strong> Auto-converge (throttle vCPU) or <strong>Post-Copy</strong> (fault pages over LAN).
        </text>
        <text x="450" y="135" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
          Dirty tracking: EPT Accessed/Dirty (A/D) bits (PML hardware log)
        </text>
      </svg>

      <div className="lab-grid-3" style={{ fontSize: '0.77rem' }}>
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem', borderTop: '3px solid var(--danger)' }}>
          <div style={{ fontWeight: 700, color: 'var(--danger)', marginBottom: '0.2rem' }}>1. CPU Steal Time (%st)</div>
          When a host overcommits vCPUs (e.g., 4:1), runnable vCPUs wait in the host runqueue. Persistent <code>%st &gt; 5%</code> signals noisy-neighbor CPU contention.
        </div>
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem', borderTop: '3px solid var(--purple)' }}>
          <div style={{ fontWeight: 700, color: 'var(--purple)', marginBottom: '0.2rem' }}>2. Memory Ballooning (virtio-balloon)</div>
          Host inflates a guest driver balloon to allocate &amp; pin idle guest pages, then reclaims backing host frames via <code>MADV_DONTNEED</code> without crashing the guest.
        </div>
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem', borderTop: '3px solid var(--accent)' }}>
          <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: '0.2rem' }}>3. Pre-Copy vs. Post-Copy Migration</div>
          Pre-copy copies dirty pages iteratively until convergence; post-copy switches immediately and fetches missing pages on-demand (fast cutover, risky if source dies).
        </div>
      </div>
    </div>
  );
}

function PopekGoldbergVisual() {
  return (
    <div className="lab-grid-2">
      <Fragment index={0} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
          <div className="panel-box-title">Popek &amp; Goldberg (1974): Three VMM Properties</div>
          <div className="kv-list" style={{ fontSize: '0.82rem' }}>
            <div>
              <strong>1. Equivalence (Fidelity):</strong> A program running under the VMM exhibits behavior
              essentially identical to bare metal (except timing and available resources).
            </div>
            <div>
              <strong>2. Resource Control (Safety):</strong> The VMM retains complete control over all
              virtualized hardware resources; no guest can directly bypass isolation.
            </div>
            <div>
              <strong>3. Efficiency:</strong> A statistically dominant subset of instructions executes
              directly on the CPU without VMM intervention.
            </div>
          </div>
          <div style={{ marginTop: '0.65rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
            <MathFormula
              tex="\text{Classically Virtualizable} \iff \mathcal{S}_{\text{sensitive}} \subseteq \mathcal{P}_{\text{privileged}}"
              display
            />
          </div>
        </div>
      </Fragment>

      <Fragment index={1} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
            Why Classic x86 Failed Trap-and-Emulate
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.81rem' }}>
            <div
              style={{
                padding: '0.5rem 0.6rem',
                borderRadius: 6,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                PRIVILEGED INSTRUCTIONS (trap with #GP General Protection Fault in Ring 1/3)
              </div>
              <code>MOV CR3, reg</code> (page table), <code>LGDT</code>/<code>LIDT</code> (load descriptor tables),{' '}
              <code>HLT</code>, <code>INVLPG</code>
            </div>

            <div
              style={{
                padding: '0.5rem 0.6rem',
                borderRadius: 6,
                background: 'var(--danger-soft)',
                border: '1px solid var(--danger-border)',
              }}
            >
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--danger)', fontWeight: 700, marginBottom: '0.2rem' }}>
                17 SENSITIVE BUT UNPRIVILEGED HOLES (no trap!)
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>
                <code>POPF</code> (silently ignores interrupt flag <code>IF</code> instead of trapping!),{' '}
                <code>SGDT</code>/<code>SIDT</code>/<code>SLDT</code> (read host descriptor table addresses),{' '}
                <code>SMSW</code> (read control flags), <code>PUSH CS</code> (leaks Ring 1 ≠ Ring 0).
              </div>
            </div>

            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Because <span className="mono">POPF</span> silently fails in Ring 1 rather than trapping to the
              hypervisor, a de-privileged guest OS cannot be safely run via pure trap-and-emulate on legacy x86.
            </div>
          </div>
        </div>
      </Fragment>
    </div>
  );
}

function VirtualizationTechniquesVisual() {
  const modes = [
    {
      name: 'Trap-and-Emulate',
      era: 'IBM VM/370 · Hardware VT-x',
      guestMod: 'Unmodified Guest OS',
      mechanism: 'Run guest in lower privilege; CPU traps every sensitive instruction into VMM handler.',
      pros: 'Cleanest mental model; zero code rewriting.',
      cons: 'Impossible on pre-2005 x86; frequent traps hurt performance if unassisted.',
      accent: 'var(--accent)',
    },
    {
      name: 'Dynamic Binary Translation',
      era: 'VMware ESX (1998–2006)',
      guestMod: 'Unmodified Guest OS (Ring 1)',
      mechanism: 'VMM JIT-rewrites Ring 0 guest basic blocks on the fly, replacing sensitive ops (e.g. POPF, CLI) with safe emulation sequences; Ring 3 runs natively.',
      pros: 'Runs unmodified Windows/Linux on legacy x86; can even beat early VT-x on trap-heavy workloads.',
      cons: 'Complex translator cache, self-modifying code overhead, shadow page table sync.',
      accent: 'var(--warn)',
    },
    {
      name: 'Paravirtualization (PV)',
      era: 'Xen (SOSP 2003)',
      guestMod: 'Modified Guest Kernel',
      mechanism: 'Replace sensitive instructions and page-table writes in guest source code with explicit batched hypercalls to the hypervisor.',
      pros: 'Amortizes trap overhead (batched PTE updates); high efficiency without hardware support.',
      cons: 'Requires guest OS source modification & maintenance (infeasible for closed-source OSes).',
      accent: 'var(--purple)',
    },
  ];

  return (
    <div className="lab-grid-3">
      {modes.map((m, idx) => (
        <Fragment key={m.name} index={idx} focusMode="highlight">
          <div
            className="panel-box"
            style={{
              borderTop: `3px solid ${m.accent}`,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
              height: '100%',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: m.accent }}>{m.name}</div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {m.era}
              </div>
            </div>
            <div
              className="mono"
              style={{
                fontSize: '0.71rem',
                padding: '0.2rem 0.45rem',
                borderRadius: 4,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
              }}
            >
              {m.guestMod}
            </div>
            <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>{m.mechanism}</div>
            <div
              style={{
                marginTop: 'auto',
                paddingTop: '0.4rem',
                borderTop: '1px solid var(--border)',
                fontSize: '0.76rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.2rem',
              }}
            >
              <div>
                <strong style={{ color: 'var(--ok)' }}>+</strong> {m.pros}
              </div>
              <div>
                <strong style={{ color: 'var(--danger)' }}>−</strong> {m.cons}
              </div>
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function IoVirtualizationTiersVisual() {
  const tiers = [
    {
      name: '1. Full Device Emulation',
      stack: 'Guest Driver → MMIO Trap → KVM → QEMU (e1000/IDE)',
      cost: '1–4 VM-Exits + userspace switch per packet/op',
      note: 'Maximum compatibility (runs legacy OS drivers unmodified); dismal throughput & CPU burn.',
      accent: 'var(--danger)',
    },
    {
      name: '2. Paravirtualized virtio',
      stack: 'Guest virtio Driver ↔ Shared Vrings (Split / Packed) ↔ VMM',
      cost: 'Batched rings + ioeventfd / irqfd + EVENT_IDX doorbell suppression',
      note: 'virtio 1.1 packed vring merges 3 split rings (desc/avail/used) into 1 cache-line-friendly ring.',
      accent: 'var(--warn)',
    },
    {
      name: '3. vhost / vhost-user',
      stack: 'Guest virtio ↔ Host Kernel (vhost-net) or DPDK Daemon',
      cost: 'Zero QEMU datapath switches; optional busy-polling',
      note: 'Moves virtqueue handling out of QEMU into host kernel threads or isolated DPDK/SPDK dataplanes.',
      accent: 'var(--accent)',
    },
    {
      name: '4. Direct Passthrough (VFIO)',
      stack: 'Guest Native Driver ↔ PCIe SR-IOV VF (IOMMU VT-d / AMD-Vi)',
      cost: 'Near-native (~98%+) line rate; zero hypervisor data path',
      note: 'IOMMU isolates DMA & posted interrupts bypass VMM; live migration bridged by VFIO v2 & vDPA (virtio hardware offload).',
      accent: 'var(--ok)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
      <div className="lab-grid-2">
        {tiers.map((t, idx) => (
          <Fragment key={t.name} index={idx} focusMode="highlight">
            <div className="panel-box" style={{ borderLeft: `3px solid ${t.accent}`, height: '100%' }}>
              <div style={{ fontWeight: 700, fontSize: '0.84rem', color: t.accent }}>{t.name}</div>
              <div
                className="mono"
                style={{
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  margin: '0.25rem 0',
                  padding: '0.2rem 0.4rem',
                  background: 'var(--bg-subtle)',
                  borderRadius: 4,
                }}
              >
                {t.stack}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                <strong>Datapath:</strong> {t.cost}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{t.note}</div>
            </div>
          </Fragment>
        ))}
      </div>

      <MetricChart
        title="Approximate VM-Exit Overhead per 1,000 Network Packets (Illustrative Order of Magnitude)"
        defaultScale="log"
        items={[
          {
            label: 'Full Emulation (QEMU e1000)',
            sublabel: 'MMIO traps + QEMU switch per RX/TX',
            value: 2000,
            displayValue: '~2,000 exits',
            tone: 'danger',
          },
          {
            label: 'virtio-net (QEMU userspace)',
            sublabel: 'Batched vrings + IRQ coalescing',
            value: 80,
            displayValue: '~40–100 exits',
            tone: 'warn',
          },
          {
            label: 'vhost-net / vhost-user (DPDK)',
            sublabel: 'In-kernel / poll-mode virtqueue backend',
            value: 15,
            displayValue: '~0–20 exits',
            tone: 'accent',
          },
          {
            label: 'VFIO + SR-IOV + Posted IRQs',
            sublabel: 'Direct hardware DMA & interrupt delivery',
            value: 1,
            displayValue: '~0 exits (native)',
            tone: 'ok',
          },
        ]}
        footnote="Actual exit counts vary strongly with NAPI/polling configuration, packet batching, and hardware interrupt-posting (APICv / AVIC)."
      />
    </div>
  );
}

function FirecrackerComparisonVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
      <div className="lab-grid-3">
        <Fragment index={0} focusMode="highlight">
          <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
            <div className="panel-box-title">Traditional QEMU / KVM VM</div>
            <div className="kv-list" style={{ fontSize: '0.79rem' }}>
              <div><strong>Isolation:</strong> Hardware VT-x / EPT + dedicated guest kernel.</div>
              <div><strong>VMM TCB:</strong> &gt;1.5M LoC C (BIOS/UEFI, PCI, VGA, USB, legacy devices).</div>
              <div><strong>Footprint:</strong> ~1–10 s boot; ~50–150+ MiB VMM overhead.</div>
            </div>
          </div>
        </Fragment>

        <Fragment index={1} focusMode="highlight">
          <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
            <div className="panel-box-title" style={{ color: 'var(--ok)' }}>AWS Firecracker MicroVM</div>
            <div className="kv-list" style={{ fontSize: '0.79rem' }}>
              <div><strong>Isolation:</strong> Hardware VT-x / EPT + minimal Linux kernel + <code>jailer</code> (syscall filter / resource caps / chroot — §8.3).</div>
              <div><strong>VMM TCB:</strong> ~50k LoC Rust; only 4 devices (<code>virtio-net</code>, <code>virtio-block</code>, <code>virtio-vsock</code> host↔guest socket, serial).</div>
              <div><strong>Footprint:</strong> <strong>&lt;125 ms</strong> boot; <strong>&lt;5 MiB</strong> memory overhead/microVM (NSDI 2020).</div>
            </div>
          </div>
        </Fragment>

        <Fragment index={2} focusMode="highlight">
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
            <div className="panel-box-title">Standard Linux Container (§8.3)</div>
            <div className="kv-list" style={{ fontSize: '0.79rem' }}>
              <div><strong>Isolation:</strong> Namespaces (visibility) + cgroups (quotas) + seccomp-BPF (syscall filter) on a <strong>shared host kernel</strong>.</div>
              <div><strong>Kernel TCB:</strong> ~30M+ LoC host Linux kernel syscall surface.</div>
              <div><strong>Footprint:</strong> ~10–50 ms start; &lt;1 MiB overhead. Unsafe alone for untrusted multi-tenant code.</div>
            </div>
          </div>
        </Fragment>
      </div>

      <MetricChart
        title="Cold-Start Latency & Density Trade-Off (Firecracker NSDI 2020 Targets)"
        defaultScale="log"
        items={[
          { label: 'Linux Container (runc)', sublabel: 'Shared host kernel', value: 25, displayValue: '~10–50 ms', tone: 'accent' },
          { label: 'Firecracker MicroVM', sublabel: 'Dedicated kernel, minimal Rust VMM', value: 125, displayValue: '<125 ms (<5 MiB)', tone: 'ok' },
          { label: 'Traditional QEMU/KVM VM', sublabel: 'Full BIOS/PCI/systemd boot', value: 2500, displayValue: '~1–10 s', tone: 'warn' },
        ]}
      />
    </div>
  );
}

function ConfidentialComputeVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <svg
        viewBox="0 0 860 198"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
        role="img"
        aria-label="Confidential Computing hardware trust boundary showing Trusted Silicon and Guest Encrypted Private Memory isolated by AMD RMP or Intel SEAM TDX Module from an Untrusted Host Hypervisor"
      >
        <defs>
          <marker id="ccBlock" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
          <marker id="ccOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
        </defs>

        {/* Left: Trusted Silicon TCB */}
        <rect x="10" y="8" width="466" height="182" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
        <text x="24" y="27" fontSize="10.8" fontWeight="700" fill="var(--ok)">
          TRUSTED COMPUTING BASE (CPU Silicon + Signed Firmware Only)
        </text>

        {/* Guest VM */}
        <rect x="24" y="38" width="212" height="94" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
        <text x="130" y="56" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Confidential Guest VM</text>
        <text x="130" y="72" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">Plaintext in CPU caches/regs</text>
        <text x="130" y="87" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">Per-VM AES / MK-TME Key</text>
        <text x="130" y="103" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Validates pages (PVALIDATE)</text>
        <text x="130" y="118" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Attests quote → Tenant KMS</text>

        {/* Hardware Integrity Gate */}
        <rect x="252" y="38" width="210" height="94" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
        <text x="357" y="56" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">Hardware Integrity Gate</text>
        <text x="357" y="73" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">AMD: RMP Table (1-to-1 hPA)</text>
        <text x="357" y="88" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">Intel: SEAM TDX Module</text>
        <text x="357" y="103" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Owns Secure EPT (S-EPT)</text>
        <text x="357" y="118" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Scrubs guest regs on VM-Exit</text>

        {/* DRAM Encrypted bar */}
        <rect x="24" y="142" width="438" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="243" y="159" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
          Private Guest DRAM: AES-Encrypted Ciphertext + Integrity Tag
        </text>
        <text x="243" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
          Blocks host reads, EPT aliasing (SEVered), page swaps &amp; ciphertext replay
        </text>

        {/* Boundary Wall */}
        <line x1="494" y1="8" x2="494" y2="190" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="6 4" />
        <text x="494" y="100" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)" transform="rotate(-90 494 100)">
          TRUST BOUNDARY
        </text>

        {/* Right: Untrusted Cloud Host */}
        <rect x="512" y="8" width="338" height="182" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
        <text x="681" y="27" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
          UNTRUSTED HOST (Hypervisor / Cloud Root)
        </text>

        <rect x="526" y="38" width="310" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
        <text x="681" y="55" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">Host Linux KVM / QEMU / Admin</text>
        <text x="681" y="70" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Reads private RAM → sees only ciphertext</text>
        <text x="681" y="85" textAnchor="middle" fontSize="8.2" fill="var(--danger)">Remap / alias private hPA → Hardware Fault!</text>

        {/* Blocked arrow */}
        <line x1="526" y1="68" x2="466" y2="68" stroke="var(--danger)" strokeWidth="2" strokeDasharray="3 3" markerEnd="url(#ccBlock)" />

        {/* Explicit shared I/O bounce buffer */}
        <rect x="526" y="108" width="310" height="70" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.4" />
        <text x="681" y="125" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
          Explicit Shared I/O Channel (Unencrypted)
        </text>
        <text x="681" y="141" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          SWIOTLB Bounce Buffer (virtio-net / blk)
        </text>
        <text x="681" y="156" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
          Guest copies TLS-encrypted packets out for DMA
        </text>
        <text x="681" y="170" textAnchor="middle" fontSize="7.9" fill="var(--ok)">
          Future: PCIe TDISP / SEV-TIO (Encrypted GPU DMA)
        </text>
        <line x1="464" y1="143" x2="522" y2="143" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ccOk)" />
      </svg>

      <div className="lab-grid-2">
        <Fragment index={0} focusMode="highlight">
          <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)', padding: '0.5rem 0.7rem', fontSize: '0.78rem' }}>
            <strong style={{ color: 'var(--purple)' }}>AMD SEV-SNP (Secure Nested Paging):</strong> Per-VM AES-128
            key (tagged by ASID) + hardware <strong>Reverse Map Table (RMP)</strong> enforcing 1-to-1{' '}
            <code>hPA → (ASID, gPA)</code> ownership + <strong>ASP</strong> (AMD Secure Processor) signed attestation.
          </div>
        </Fragment>
        <Fragment index={1} focusMode="highlight">
          <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)', padding: '0.5rem 0.7rem', fontSize: '0.78rem' }}>
            <strong style={{ color: 'var(--teal)' }}>Intel TDX (Trust Domain Extensions):</strong> Per-TD{' '}
            <strong>MK-TME</strong> memory encryption + isolated <strong>SEAM</strong> mode running Intel’s signed{' '}
            <strong>TDX Module</strong> (owns <strong>Secure EPT</strong> &amp; register scrubbing) + hardware quote for tenant <strong>KMS</strong>.
          </div>
        </Fragment>
      </div>
    </div>
  );
}

export const virtualizationAndMicrovmsTopic: Topic = {
  id: 'hardware-virtualization-microvms',
  number: '8.2',
  title: 'Hardware Virtualization and MicroVMs',
  summary:
    'Popek & Goldberg (1974), Intel VT-x / AMD-V VMCS & VM-Exit costs, 2D EPT/NPT 24-access page-walk math & VPID, virtio/vhost/VFIO, KVM + Firecracker microVMs, and Confidential Computing (SEV-SNP & TDX).',
  status: 'ready',
  sections: [
    {
      id: 'popek-goldberg-and-techniques',
      number: '8.2.1',
      title: 'Popek & Goldberg Theorem and Virtualization Techniques',
      depth: 'concept',
      summary:
        'The formal mathematical requirement for trap-and-emulate virtualization, why classic x86 violated it, and how binary translation and paravirtualization bridged the gap before VT-x.',
      prerequisites: ['Section 8.1 (Protection Domains)', 'Chapter 2 (CPU Rings & Traps)'],
      terms: [
        'Popek and Goldberg',
        'sensitive instruction',
        'privileged instruction',
        'trap-and-emulate',
        'binary translation',
        'paravirtualization',
        'hypercall',
      ],
      slides: [
        {
          id: 'hypervisor-foundations-and-rings',
          title: 'What Is a Hypervisor? Type 1 vs. Type 2, KVM & Ring Deprivileging',
          subtitle: 'Before formal Popek & Goldberg set theory, anchor the three hardware resources a VMM virtualizes and why classic x86 pushed guest kernels into Ring 1.',
          tag: 'Foundational Primer',
          takeaway: 'A hypervisor (VMM) multiplexes CPU, memory, and I/O across isolated guest OSes; before hardware VT-x, VMMs kept Ring 0 for themselves and deprivileged the guest OS into Ring 1 so privileged ops trapped with #GP.',
          visual: <HypervisorFoundationsSvg />,
          terms: ['hypervisor', 'VMM', 'Type 1', 'Type 2', 'KVM', 'Ring deprivileging', '#GP'],
          notes: (
            <>
              <p>
                A <strong>Virtual Machine Monitor (VMM)</strong> — commonly called a <strong>hypervisor</strong> —
                presents each guest operating system with the illusion of dedicated bare-metal hardware across three
                axes: <strong>CPU execution</strong>, <strong>physical memory</strong> (mapping Guest Physical
                Addresses <code>gPA</code> onto real Host Physical Addresses <code>hPA</code>), and{' '}
                <strong>I/O devices</strong> (NICs, NVMe disks, timers, interrupt controllers).
              </p>
              <ul>
                <li>
                  <strong>Type 1 (Bare-Metal) Hypervisors</strong> (VMware ESXi, Xen, Microsoft Hyper-V) boot directly
                  on physical hardware in Ring 0.
                </li>
                <li>
                  <strong>Type 2 (Hosted) Hypervisors</strong> (VirtualBox, VMware Fusion) run as an application on top
                  of a general-purpose desktop OS.
                </li>
                <li>
                  <strong>Hybrid Hypervisors (Linux KVM):</strong> Turn the existing Linux kernel itself into a Type 1
                  hypervisor so VMs execute directly on hardware while reusing Linux’s battle-tested scheduler, NUMA
                  allocator, and device drivers.
                </li>
              </ul>
              <Callout kind="invariant" title="Why De-Privileging Puts the Guest OS in Ring 1">
                On a classic CPU without hardware virtualization extensions, there is only <strong>one Ring 0</strong>.
                The hypervisor must own Ring 0 to retain control of the machine, so it pushes the guest OS kernel down
                to <strong>Ring 1</strong> (leaving guest applications in Ring 3). Whenever the guest OS executes a
                privileged instruction (like writing <code>CR3</code> to switch page tables), the CPU raises a{' '}
                <strong><code>#GP</code> (General Protection Fault)</strong> trap into Ring 0 — allowing the hypervisor
                to safely emulate the operation on virtualized state.
              </Callout>
            </>
          ),
        },
        {
          id: 'popek-goldberg-theorem',
          title: 'Popek & Goldberg (1974): Formal Conditions for Virtualization',
          subtitle: 'An ISA supports classic trap-and-emulate virtualization if and only if every sensitive instruction traps in non-privileged mode.',
          tag: 'Formal Foundation',
          fragments: 1,
          takeaway: 'Classic x86 had 17 sensitive-yet-unprivileged instructions (like POPF and SGDT) that failed silently instead of trapping — violating Popek & Goldberg.',
          visual: <PopekGoldbergVisual />,
          terms: ['Popek and Goldberg', 'sensitive instruction', 'privileged instruction', 'POPF', 'trap-and-emulate', '#GP'],
          notes: (
            <>
              <p>
                In 1974, Gerald Popek and Robert Goldberg established the formal criteria for a Virtual Machine
                Monitor (VMM): <strong>equivalence</strong>, <strong>resource control</strong>, and{' '}
                <strong>efficiency</strong>. They categorized CPU instructions into two sets:
              </p>
              <ul>
                <li>
                  <strong>Privileged instructions</strong>: trap (raise a hardware <code>#GP</code> General Protection
                  Fault) when executed outside supervisor mode (Ring 0) — for example <code>MOV CR3</code> (switch page
                  tables), <code>LGDT</code>/<code>LIDT</code> (load Global/Interrupt Descriptor Table registers), and{' '}
                  <code>HLT</code>.
                </li>
                <li>
                  <strong>Sensitive instructions</strong>: either attempt to change hardware configuration/resource
                  allocation (<em>control-sensitive</em>) or behave differently depending on the current privilege
                  level or physical memory mapping (<em>behavior-sensitive</em>).
                </li>
              </ul>
              <p>
                <strong>Popek &amp; Goldberg Theorem:</strong> A VMM can be constructed via pure{' '}
                <em>trap-and-emulate</em> if and only if the set of sensitive instructions is a subset of the
                privileged instructions (<span className="mono">Sensitive ⊆ Privileged</span>).
              </p>
              <Callout kind="pitfall" title="The Classic x86 Virtualization Holes">
                Robin &amp; Irvine (USENIX Security 2000) audited the Intel IA-32 ISA and documented{' '}
                <strong>17 sensitive but unprivileged instructions</strong>. The textbook example is{' '}
                <code>POPF</code>: when a de-privileged guest OS in Ring 1 executes <code>POPF</code> to toggle the
                interrupt-enable flag (<code>IF</code>), the CPU does <em>not</em> raise <code>#GP</code> — it
                silently leaves <code>IF</code> unchanged! Similarly, <code>SGDT</code>/<code>SIDT</code>/<code>SLDT</code>{' '}
                (store/read descriptor tables), <code>SMSW</code> (read machine status word), and <code>PUSH CS</code>{' '}
                (push code-segment selector containing the current privilege ring) expose real host state or Ring 1 ≠
                Ring 0 without trapping, breaking isolation and equivalence.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Formal Requirements for Virtualizable Third Generation Architectures',
              authors: 'Gerald J. Popek, Robert P. Goldberg',
              venue: 'Communications of the ACM, Vol. 17, No. 7',
              year: 1974,
            },
            {
              label: 'Analysis of the Intel Pentium’s Ability to Support a Secure Virtual Machine Monitor',
              authors: 'John Scott Robin, Cynthia E. Irvine',
              venue: 'USENIX Security',
              year: 2000,
            },
          ],
        },
        {
          id: 'virtualization-techniques-comparison',
          title: 'Trap-and-Emulate vs. Binary Translation vs. Paravirtualization',
          subtitle: 'Before Intel VT-x (2005) and AMD-V (2006), systems engineers invented two software workarounds to virtualize x86.',
          tag: 'Virtualization Taxonomy',
          fragments: 2,
          takeaway: 'Hardware extensions (VT-x / AMD-V) unified the best of both worlds: unmodified guest OSes without dynamic binary translation complexity.',
          visual: <VirtualizationTechniquesVisual />,
          terms: ['trap-and-emulate', 'binary translation', 'paravirtualization', 'Xen', 'VMware', 'hypercall', 'HVM'],
          notes: (
            <>
              <p>
                Before hardware virtualization extensions arrived in silicon, two landmark systems solved x86’s
                virtualization holes from opposite directions:
              </p>
              <ul>
                <li>
                  <strong>Dynamic Binary Translation (VMware ESX):</strong> Guest user code runs directly in Ring 3
                  at native speed, while guest kernel code is de-privileged to Ring 1 and dynamically translated on
                  a basic-block basis into a translation cache. Sensitive instructions like <code>POPF</code> or{' '}
                  <code>CLI</code> are rewritten in software to update virtual CPU flags, while guest memory was mapped
                  via software <strong>shadow page tables</strong> (VMM-maintained <code>gVA → hPA</code> tables,
                  detailed in §8.2.2). Remarkably, Adams &amp; Agesen (ASPLOS 2006) showed that VMware’s mature binary
                  translator actually <em>outperformed</em> first-generation Intel VT-x on trap-intensive workloads
                  because software rewriting avoided expensive early hardware traps (<strong>VM-Exits</strong>, next
                  slide)!
                </li>
                <li>
                  <strong>Paravirtualization (Xen, SOSP 2003):</strong> Rather than hiding virtualization from the
                  guest, Xen modified the guest Linux kernel to replace sensitive operations with explicit{' '}
                  <strong>hypercalls</strong> (much like syscalls into a hypervisor) and asynchronous event
                  channels. Guests could batch dozens of page-table modifications into a single hypercall.
                </li>
              </ul>
              <Callout kind="production" title="Modern Synthesis: HVM + Paravirtualized Drivers">
                Today’s cloud hypervisors (KVM, AWS Nitro, Hyper-V, Xen <strong>HVM</strong> — Hardware-assisted
                Virtual Machine) use hardware extensions (VT-x / AMD-V + EPT/NPT) for CPU and memory so any unmodified
                OS boots out of the box, combined with <strong>paravirtualized I/O</strong> (<code>virtio</code>{' '}
                shared ring buffers, §8.2.2) and enlightened kernel helpers — <strong><code>kvm-clock</code></strong>{' '}
                (paravirtualized timekeeping avoiding timer traps) and <strong>PV spinlocks</strong> (paravirtualized
                locks that yield to the hypervisor rather than spinning on a preempted vCPU).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Xen and the Art of Virtualization',
              authors: 'Paul Barham, Boris Dragovic, Keir Fraser, Steven Hand, Tim Harris, Alex Ho, Rolf Neugebauer, Ian Pratt, Andrew Warfield',
              venue: 'SOSP',
              year: 2003,
            },
            {
              label: 'A Comparison of Software and Hardware Techniques for x86 Virtualization',
              authors: 'Keith Adams, Ole Agesen',
              venue: 'ASPLOS',
              year: 2006,
            },
          ],
        },
      ],
    },
    {
      id: 'vtx-ept-and-io-virtualization',
      number: '8.2.2',
      title: 'Intel VT-x / AMD-V, 2D Page Walks (EPT/NPT), and I/O Virtualization',
      depth: 'internals',
      summary:
        'VMX Root vs. Non-Root operation, VMCS & VM-Exit costs, exact 24-memory-access 2D EPT/NPT translation math with VPID, and the I/O virtualization spectrum from QEMU emulation to virtio, vhost, and VFIO.',
      prerequisites: ['Section 8.2.1', 'Chapter 4 (4-Level Page Tables & TLB)', 'Section 8.1.2 (IOMMU)'],
      terms: ['Intel VT-x', 'AMD-V', 'VMCS', 'VM-Exit', 'EPT', 'NPT', 'VPID', 'virtio', 'vhost', 'VFIO'],
      slides: [
        {
          id: 'vtx-vmcs-vmexit',
          title: 'Intel VT-x / AMD-V: VMX Root vs. Non-Root & VM-Exit Cost',
          subtitle: 'Silicon adds an orthogonal privilege dimension so the guest OS runs natively in Ring 0 without Ring compression.',
          tag: 'Hardware Execution',
          takeaway: 'Every VM-Exit saves/restores the VMCS and stalls the CPU pipeline for ~400–1,000+ cycles (often 1–5 µs with software dispatch and Spectre/L1TF mitigations).',
          visual: (
            <SequenceDiagram
              title="Intel VT-x Execution Lifecycle (VMX Root ↔ VMX Non-Root via VMCS)"
              actors={[
                { id: 'host', label: 'Host Kernel (KVM)', sublabel: 'VMX Root · Ring 0' },
                { id: 'cpu', label: 'CPU Hardware', sublabel: 'VMCS (4 KiB struct)' },
                { id: 'guest', label: 'Guest OS + App', sublabel: 'VMX Non-Root · Ring 0/3' },
              ]}
              steps={[
                {
                  from: 'host',
                  to: 'cpu',
                  label: 'Configure VMCS & execute VMLAUNCH / VMRESUME',
                  detail:
                    'KVM programs the 4 KiB Virtual Machine Control Structure (VMCS; AMD calls it VMCB) with exit bitmaps, guest registers, host restore state, and the Extended Page Table Pointer (EPTP — for 2D guest→host memory translation, derived next slide).',
                  cost: '~300–600 cyc',
                },
                {
                  from: 'cpu',
                  to: 'guest',
                  label: 'VM-Entry → Guest runs natively in Non-Root Ring 0/3',
                  detail:
                    'Guest syscalls (Ring 3 ↔ Ring 0), guest page faults, and ordinary instructions execute directly on silicon with zero hypervisor traps.',
                  cost: 'Native speed',
                },
                {
                  from: 'guest',
                  to: 'cpu',
                  label: 'Intercepted event (CPUID, MMIO, HLT, EPT violation)',
                  detail:
                    'Guest hits a VMCS-configured exit condition — e.g., accessing an emulated device register, executing HLT/CPUID, or faulting on an unmapped guest-to-host EPT page.',
                  kind: 'fault',
                },
                {
                  from: 'cpu',
                  to: 'host',
                  label: 'VM-Exit: Hardware snapshots guest state to VMCS',
                  detail:
                    'CPU saves guest RIP/RSP/CRs/segment state into VMCS, loads host RIP/CR3, records exit reason, and (on vulnerable CPUs) flushes L1D / branch predictors.',
                  cost: '~400–1,000+ cyc',
                  kind: 'fault',
                },
                {
                  from: 'host',
                  to: 'host',
                  label: 'KVM handles exit (or delegates to QEMU/Firecracker)',
                  detail:
                    'Fast-path exits (virtual APIC timer, Model-Specific Register [MSR] emulation, EPT mapping) finish inside KVM (~1–3 µs). Slow-path exits return to userspace VMM via ioctl (~5–15 µs).',
                  cost: '1–15 µs',
                },
                {
                  from: 'host',
                  to: 'guest',
                  label: 'VMRESUME returns control to guest vCPU',
                  detail:
                    'CPU reloads guest state from VMCS — keeping TLB entries tagged by Virtual Processor ID (VPID, next slide) intact — and resumes the guest instruction stream.',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['Intel VT-x', 'AMD-V', 'VMX Root', 'VMX Non-Root', 'VMCS', 'VMCB', 'VM-Exit', 'MSR'],
          notes: (
            <>
              <p>
                Intel VT-x (2005) and AMD-V / SVM (2006) resolved Popek &amp; Goldberg in hardware by introducing an
                orthogonal execution mode: <strong>VMX Root</strong> (where the host hypervisor runs, Rings 0–3)
                and <strong>VMX Non-Root</strong> (where the guest runs, also with full Rings 0–3). Because the
                guest OS keeps Ring 0 inside Non-Root mode, <code>SYSENTER</code>/<code>SYSCALL</code> and guest
                privilege checks work unmodified.
              </p>
              <p>
                Transitions are governed by a hardware-managed 4 KiB memory region called the{' '}
                <strong>VMCS</strong> (Intel) or <strong>VMCB</strong> (AMD), holding six areas: guest state, host
                state, VM-execution controls (which instructions/interrupts cause exits), VM-exit controls,
                VM-entry controls, and exit-information fields.
              </p>
              <Callout kind="production" title="Why Hypervisor Engineers Obsess Over VM-Exit Frequency">
                Even on modern Xeon/EPYC silicon, a bare hardware VM-Exit + VM-Entry round-trip costs roughly
                400–1,000 cycles (~150–400 ns), and adding KVM C dispatch, register save/restore, and security
                mitigations — such as flushing the L1D cache against <strong>L1TF</strong> (L1 Terminal Fault, a
                speculative-execution leak) or Indirect Branch Prediction Barriers — pushes a real round-trip to{' '}
                <strong>1–5+ µs</strong>. Features like <strong>APICv / AVIC</strong> (Intel/AMD hardware virtual
                interrupt controllers that inject interrupts straight into running vCPUs without VM-Exits),{' '}
                <strong>halt-polling</strong> (KVM briefly spinning on guest <code>HLT</code> to catch imminent
                wakeups without a full host sleep/wakeup), and <strong>EPT</strong> (Extended Page Tables, next slide)
                exist specifically to eliminate the most frequent exit causes.
              </Callout>
            </>
          ),
        },
        {
          id: 'ept-2d-page-walk',
          title: '2D Address Translation (EPT / NPT): The 24-Access Worst Case & VPID',
          subtitle: 'Hardware nested paging eliminates VM-Exits on guest CR3 switches — at the price of a quadratic 2D page-table walk on TLB misses.',
          tag: 'Quantitative Derivation',
          takeaway: '4-level guest paging over 4-level EPT/NPT requires up to 4×5 + 4 = 24 page-walk memory accesses per TLB miss — making VPID and 2 MiB/1 GiB huge pages essential.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Ept2DWalkSvg />
              <Derivation
                title="Worst-Case Memory Accesses: 4-Level Guest × 4-Level Host (EPT/NPT) TLB Miss"
                steps={[
                  {
                    label: 'Goal: Translate Guest Virtual Address (gVA) → Host Physical Address (hPA)',
                    tex: '\\text{gVA} \\xrightarrow{\\text{Guest PT (gCR3)}} \\text{gPA} \\xrightarrow{\\text{Host EPT (EPTP)}} \\text{hPA}',
                    note: 'Without hardware EPT, hypervisors maintained software Shadow Page Tables (gVA → hPA directly): fast 4-access TLB miss, but VM-Exit storms on guest CR3 switches and page-table writes.',
                  },
                  {
                    label: 'Cost to Read ONE Guest Page-Table Entry (PML4E / PDPTE / PDE / PTE)',
                    tex: 'C_{\\text{guest level}} = \\underbrace{4}_{\\text{EPT walk (gPA} \\to \\text{hPA)}} + \\underbrace{1}_{\\text{Read guest PTE}} = 5 \\text{ accesses}',
                    note: 'Every pointer inside the guest page table (starting from gCR3) is a Guest Physical Address (gPA), so the hardware walker must walk the 4-level host EPT just to locate that guest table in host DRAM!',
                  },
                  {
                    label: 'Walk All 4 Guest Levels + Final Data Page EPT Walk',
                    tex: 'N_{\\text{walk}}(L_g, L_h) = L_g (L_h + 1) + L_h \\implies N_{\\text{walk}}(4, 4) = 4 \\times 5 + 4 = \\mathbf{24} \\text{ accesses}',
                    note: '20 accesses locate the data page’s gPA, plus 4 final EPT lookups to reach its hPA (+1 load of the data byte = 25 DRAM fetches cold vs. 5 native!). For 5-level paging (LA57), 5×6 + 5 = 35 walk accesses.',
                  },
                  {
                    label: 'Hardware Mitigations: VPID / ASID, Huge Pages & Paging-Structure Caches',
                    tex: '\\text{2 MiB Guest + 2 MiB EPT } (3{\\times}3):\\; 15 \\quad | \\quad \\text{1 GiB EPT } (L_h{=}2):\\; 3 \\times 3 + 2 = 11',
                    note: 'Intel VPID (AMD ASID) tags TLB entries per vCPU so VM-Exit/Entry skips TLB flushes. Paging-Structure Caches (PWCs) cache upper prefixes, while 2 MiB/1 GiB host huge pages collapse EPT depth.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['EPT', 'NPT', '2D page walk', 'VPID', 'ASID', 'Shadow Page Table', 'huge pages', 'PWC'],
          notes: (
            <>
              <p>
                First-generation VT-x / AMD-V lacked nested paging, forcing hypervisors to maintain{' '}
                <strong>Shadow Page Tables</strong> (write-protecting every guest page table so guest edits trapped
                into the VMM to synchronize shadow PTEs). While shadow paging kept TLB misses cheap (1D walk = 4
                accesses), workload phases like process creation (<code>fork</code>/<code>exec</code>) or heavy
                context switching suffered catastrophic VM-Exit storms.
              </p>
              <p>
                <strong>Intel EPT (Extended Page Tables)</strong> and <strong>AMD NPT (Nested Page Tables)</strong>{' '}
                offload the second translation dimension into silicon: the CPU hardware page walker performs the
                nested <span className="mono">gVA → gPA → hPA</span> walk automatically. Guest context switches (
                <code>CR3</code> writes) and guest page faults no longer cause VM-Exits!
              </p>
              <Callout kind="production" title="Production Application: HFT, Low-Latency VMs & Cloud Databases">
                For <span className="mono">L_g</span> guest levels and <span className="mono">L_h</span> host EPT
                levels, the worst-case number of translation memory accesses is{' '}
                <span className="mono">L_g × (L_h + 1) + L_h</span> — turning 4 native accesses into{' '}
                <strong>24 accesses</strong> (6× amplification). In <strong>HFT / low-latency trading VMs</strong>{' '}
                and cloud databases with large random working sets (64–512 GiB), engineers combine{' '}
                <strong>1 GiB / 2 MiB host EPT huge pages</strong> (<code>hugetlbfs</code>) with guest huge pages
                and vCPU pinning (<code>isolcpus</code>) to collapse 2D walk depth and eliminate unpredictable TLB
                walk jitter — routinely recovering 10–25% throughput and slashing p99.9 latency.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Accelerating Two-Dimensional Page Walks for Virtualized Systems',
              authors: 'Ravi Bhargava, Benjamin Serebrin, Francesco Spadini, Srilatha Manne',
              venue: 'ASPLOS',
              year: 2008,
            },
          ],
        },
        {
          id: 'nested-virtualization-turtles',
          title: 'Nested Virtualization: The Turtles Project (OSDI 2010), VMCS Shadowing & Flattened EPT',
          subtitle: 'How an L0 bare-metal hypervisor runs an L1 guest hypervisor (KVM/Hyper-V) running L2 VMs without O(L³) page walks or VM-Exit storms.',
          tag: 'Graduate Seminar',
          fragments: 1,
          takeaway: 'Turtles multiplexes hardware VT-x onto L1 via merged VMCS02 + flattened EPT02 (Shadow EPT); Intel VMCS Shadowing lets L1 read/write VMCS12 in hardware without trapping to L0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="Nested VMX Trap-and-Emulate vs. Hardware VMCS Shadowing (L0 → L1 → L2)"
                actors={[
                  { id: 'l0', label: 'L0 Host (KVM)', sublabel: 'Real VMX Root' },
                  { id: 'l1', label: 'L1 Guest VMM', sublabel: 'Virtual VMX Root' },
                  { id: 'l2', label: 'L2 Nested VM', sublabel: 'VMX Non-Root' },
                ]}
                steps={[
                  {
                    from: 'l1',
                    to: 'l0',
                    label: 'VMLAUNCH (traps to L0!)',
                    detail: 'Intel VT-x has only 1 hardware VMX Root layer. L1 running inside VMX Non-Root traps VMLAUNCH to L0.',
                    cost: 'Trap #1',
                  },
                  {
                    from: 'l0',
                    to: 'l0',
                    label: 'Merge VMCS01 + VMCS12 → VMCS02 & flatten EPT02',
                    detail: 'L0 composes L1’s controls (VMCS12) with L0’s isolation rules into hardware VMCS02, and flattens EPT01∘EPT12 → Shadow EPT02 (gPA2 → hPA) so L2 avoids 3D page walks!',
                    cost: '2D Flattened EPT',
                  },
                  {
                    from: 'l0',
                    to: 'l2',
                    label: 'VMLAUNCH(VMCS02) → L2 runs natively on silicon',
                    detail: 'L2 executes directly on CPU with hardware EPT02 translations.',
                    kind: 'return',
                  },
                  {
                    from: 'l2',
                    to: 'l0',
                    label: 'L2 VM-Exit → L0 inspects & reflects to L1 (if L1 owns reason)',
                    detail: 'If L2 exits for an L1-managed event (e.g. CPUID), L0 rewrites VMCS12 and injects a virtual VM-Exit into L1; with Intel VMCS Shadowing, L1 reads/writes VMCS12 fields directly without L0 traps!',
                    kind: 'fault',
                    cost: 'Shadowing cuts ~3× exits',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem', borderLeft: '3px solid var(--purple)' }}>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong style={{ color: 'var(--purple)' }}>Why Multi-Dimensional EPT Flattening Matters:</strong>{' '}
                    Unflattened 3-level paging (<MathFormula tex="\text{gVA}_2 \to \text{gPA}_2 \to \text{gPA}_1 \to \text{hPA}" />)
                    would require <MathFormula tex="O(L^3) \approx 124" /> memory accesses per TLB miss! Composing{' '}
                    <code>EPT01 ∘ EPT12 → Shadow EPT02</code> keeps hardware walks at 24 accesses, while{' '}
                    <strong>Intel VMCS Shadowing</strong> eliminates L0 traps on L1&rsquo;s <code>VMREAD/VMWRITE</code>.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['nested virtualization', 'Turtles project', 'VMCS shadowing', 'EPT02', 'shadow EPT', 'L0 L1 L2'],
          notes: (
            <>
              <p>
                Cloud environments routinely need <strong>nested virtualization</strong>: running Kubernetes Kata
                Containers, Firecracker MicroVMs, Windows <strong>VBS/HVCI</strong> (Virtual Trust Level 1), or
                WSL2 <em>inside</em> a cloud VM! Yet Intel VT-x and AMD-V provide only a single non-nested hardware
                hypervisor layer.
              </p>
              <Callout kind="research" title="The Turtles Project (Ben-Yehuda et al., OSDI 2010)">
                Ben-Yehuda et al. introduced <strong>single-hypervisor multiplexing</strong> in Linux KVM: the bare-metal{' '}
                <code>L0</code> hypervisor traps <code>L1</code>&rsquo;s VMX control instructions, merges{' '}
                <code>VMCS01</code> and <code>VMCS12</code> into a single hardware-active <code>VMCS02</code>, and
                builds a flattened two-dimensional <strong>Shadow EPT (<code>EPT02</code>)</strong> combining{' '}
                <code>EPT01</code> and <code>EPT12</code>. Because early Turtles trapped every <code>VMREAD</code> and{' '}
                <code>VMWRITE</code> issued by <code>L1</code>, Intel added hardware <strong>VMCS Shadowing</strong>{' '}
                (Haswell+), allowing <code>L1</code> to read/write its shadowed <code>VMCS12</code> fields in silicon
                without VM-Exiting to <code>L0</code>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Turtles Project: Design and Implementation of Nested Virtualization',
              authors: 'Muli Ben-Yehuda, Michael D. Day, Zvi Dubitzky, Michael Factor, Nadav Har’El, Abel Gordon, Anthony Liguori, Orit Wasserman, Ben-Ami Yassour',
              venue: 'USENIX OSDI',
              year: 2010,
            },
          ],
        },
        {
          id: 'io-virtualization-virtio-vfio',
          title: 'I/O Virtualization: Emulation vs. virtio, vhost, and VFIO',
          subtitle: 'Emulating legacy hardware traps on every register access; modern VMs move from batched shared rings to direct IOMMU passthrough.',
          tag: 'Datapath Spectrum',
          fragments: 3,
          takeaway: 'virtio eliminates register-level traps via shared rings, vhost removes the QEMU switch, and VFIO + IOMMU removes the hypervisor from the I/O fast path entirely.',
          visual: <IoVirtualizationTiersVisual />,
          terms: ['virtio', 'split virtqueue', 'packed virtqueue', 'vhost', 'vhost-user', 'VFIO', 'SR-IOV', 'vDPA'],
          notes: (
            <>
              <p>
                Network and NVMe storage are where virtualization overhead shows up first. Full device emulation
                (e.g., QEMU emulating an Intel e1000 NIC) forces a VM-Exit plus a userspace context switch on
                almost every MMIO doorbell and status register read.
              </p>
              <ul>
                <li>
                  <strong><code>virtio</code> (Russell, 2008; OASIS Virtio 1.0–1.2):</strong> Standardizes a
                  paravirtualized ring-buffer ABI over guest RAM. Classic <strong>split virtqueues</strong> use
                  three separate memory areas (<code>Descriptor Table</code>, <code>Available Ring</code>,{' '}
                  <code>Used Ring</code>), which causes multiple cache-line bounces across cores.{' '}
                  <strong>Virtio 1.1 packed virtqueues</strong> combine all three into a single compact descriptor
                  ring with 1-bit wrap-counter phase flags (<code>AVAIL</code>/<code>USED</code>), improving CPU
                  cache locality and hardware offload friendliness. <strong><code>EVENT_IDX</code></strong> is a shared
                  index in the ring letting guest and host suppress redundant doorbell traps/interrupts until a batch
                  index is reached.
                </li>
                <li>
                  <strong><code>vhost</code> &amp; <code>vhost-user</code>:</strong> Instead of bouncing virtqueue
                  notifications through QEMU, KVM binds guest MMIO doorbell writes to an{' '}
                  <strong><code>ioeventfd</code></strong> (an in-kernel Linux <code>eventfd</code> notification channel
                  that wakes a backend directly without returning to QEMU) and injects completions via{' '}
                  <strong><code>irqfd</code></strong> (an <code>eventfd</code> wired straight into KVM’s virtual
                  interrupt controller). <code>vhost-net</code> services rings in a host kernel thread, while{' '}
                  <code>vhost-user</code> hands the shared memory ring to a poll-mode userspace DPDK/SPDK daemon.
                </li>
                <li>
                  <strong><code>VFIO</code> (Virtual Function I/O) Direct Passthrough &amp; SR-IOV:</strong> Grants the
                  guest direct MMIO access to a physical PCIe device or an <strong>SR-IOV VF</strong> (Single Root I/O
                  Virtualization Virtual Function — a hardware-partitioned slice of one physical NIC). The host
                  programs the <strong>IOMMU</strong> (VT-d / AMD-Vi) so the NIC’s DMA writes land safely in guest RAM,
                  and hardware posted interrupts inject MSI-X directly into a running vCPU without a VM-Exit.
                </li>
              </ul>
              <Callout kind="production" title="HFT & Low-Latency VMs vs. Live-Migration Trade-Off">
                <strong>HFT, telco NFV (Network Functions Virtualization), and HPC VMs</strong> pair{' '}
                <strong>VFIO direct NIC passthrough</strong> (SR-IOV + VT-d/AMD-Vi + posted interrupts) with 1 GiB EPT
                huge pages and DPDK/kernel-bypass inside the guest to hit bare-metal single-digit microsecond network
                jitter. The trade-off: because a VFIO passthrough NIC holds queue state in silicon, live migration is
                much harder than software <code>virtio</code> — modern clouds bridge this with <strong>vDPA</strong>{' '}
                (virtio Data Path Acceleration — physical NICs speaking native virtio rings) and{' '}
                <strong>VFIO Migration v2</strong> dirty-page tracking.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'virtio: Towards a De-Facto Standard For Virtual I/O Devices',
              authors: 'Rusty Russell',
              venue: 'ACM SIGOPS Operating Systems Review, Vol. 42, No. 5',
              year: 2008,
            },
          ],
        },
        {
          id: 'vcpu-scheduling-balloon-live-migration',
          title: 'vCPU Double Scheduling, Steal Time (%st), Ballooning & Live Migration',
          subtitle: 'What happens when the host scheduler preempts a vCPU holding a guest lock, overcommits RAM, or migrates a live VM across racks.',
          tag: 'Cloud VM Operations',
          takeaway: 'Overcommitted cloud VMs face double-scheduling Lock-Holder Preemption (diagnosed via %st steal time and mitigated by PLE/PV spinlocks), dynamic memory reclaim via virtio-balloon, and iterative EPT dirty-page pre-copy live migration.',
          visual: <VcpuSchedulingLiveMigrationVisual />,
          terms: ['double scheduling', 'Lock-Holder Preemption', 'PLE', 'PV spinlocks', 'CPU steal time', 'virtio-balloon', 'live migration', 'pre-copy'],
          notes: (
            <>
              <p>
                Running an OS inside a VM creates a two-level resource-management stack — the <em>guest scheduler</em>{' '}
                assigns threads to vCPUs while the <em>host hypervisor</em> multiplexes vCPUs onto physical cores —
                giving rise to three classic cloud VM behaviors every Staff engineer must recognize:
              </p>
              <ol>
                <li>
                  <strong>Double Scheduling, Lock-Holder Preemption (LHP) &amp; CPU Steal Time (<code>%st</code>):</strong>{' '}
                  Because the host Linux scheduler cannot see guest kernel spinlocks, it may preempt <code>vCPU 0</code>{' '}
                  mid-critical-section to run another tenant. Sibling <code>vCPU 1</code> then spins on{' '}
                  <code>PAUSE</code> burning its entire timeslice waiting for a descheduled lock holder! Hardware{' '}
                  <strong>PLE (Pause-Loop Exiting)</strong> detects excessive <code>PAUSE</code> loops and triggers a
                  VM-Exit so KVM yields <code>vCPU 1</code>; <strong>PV spinlocks</strong> explicitly sleep via a
                  hypercall and wake on unlock. Inside a guest, monitor <strong><code>%st</code> (steal time)</strong>{' '}
                  in <code>top</code>/<code>mpstat</code>: it measures the exact percentage of time a runnable vCPU was
                  starved because the host scheduled another VM. On the host hypervisor, run{' '}
                  <code>kvm_stat -1</code> (or <code>perf kvm stat record/report</code>) to attribute host CPU burn to
                  exact VM-exit reasons (<code>PAUSE_INSTRUCTION</code> for PLE contention, <code>EPT_VIOLATION</code>{' '}
                  for 2D page-fault churn, <code>HLT</code>, or <code>MSR_WRITE</code>).
                </li>
                <li>
                  <strong>Memory Overcommit via <code>virtio-balloon</code>:</strong> Unlike CPU, you cannot trivially
                  take RAM back from a guest because the guest OS assumes its physical memory is fixed. A{' '}
                  <strong>balloon driver</strong> inside the guest allocates and pins unused guest pages on hypervisor
                  command and reports their <code>gPA</code>s to KVM, which calls <code>madvise(MADV_DONTNEED)</code>{' '}
                  on the backing host frames so other VMs can use that DRAM without causing guest corruption.
                </li>
                <li>
                  <strong>Live Migration (Pre-Copy Dirty-Page Convergence):</strong> To evacuate a physical server
                  without rebooting tenant VMs, KVM copies all guest RAM over the network while the VM stays live, then
                  repeatedly re-sends only pages modified during the prior pass (tracked in silicon via EPT{' '}
                  <strong>Accessed/Dirty bits</strong> and Intel PML). Once the dirty set shrinks below a threshold,
                  KVM briefly pauses the VM (&lt;20–50 ms <em>stop-and-copy</em>), transfers remaining dirty pages +
                  VMCS register state, and resumes on the destination host. If a write-heavy database dirties RAM faster
                  than NIC bandwidth (non-convergence), hypervisors enable <strong>auto-converge</strong> (throttling
                  vCPUs) or <strong>post-copy migration</strong> (switching immediately and fetching missing pages on
                  demand via userfaultfd).
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Live Migration of Virtual Machines',
              authors: 'Christopher Clark, Keir Fraser, Steven Hand, Jacob Gorm Hansen, Eric Jul, Christian Limpach, Ian Pratt, Andrew Warfield',
              venue: 'USENIX NSDI',
              year: 2005,
            },
          ],
        },
        {
          id: 'virtualization-check-question',
          title: 'Diagnostic Check: The EPT Huge-Page Regression',
          subtitle: 'Apply 2D page-table walk math to diagnose a real cloud database performance regression.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A latency-sensitive 64 GiB in-memory key-value store runs inside a KVM/VT-x VM (4-level guest paging + 4-level host EPT). An infrastructure change disables 2 MiB Transparent Huge Pages on the host hypervisor, reverting EPT mappings to 4 KiB pages. Host CPU utilization jumps +18% and p99 latency spikes, with perf showing huge increases in dtlb_load_misses.walk_duration."
              prompt="Why did reverting host EPT from 2 MiB to 4 KiB pages cause such a sharp performance cliff compared to bare metal?"
              options={[
                {
                  id: 'a',
                  label: 'Reverting EPT to 4 KiB forces a VM-Exit on every guest TLB miss.',
                  detail: 'KVM must emulate every address translation in software.',
                },
                {
                  id: 'b',
                  label: 'A cold TLB miss under 4-level guest × 4-level EPT requires up to 24 page-walk memory accesses (4×5 + 4), and 4 KiB EPT pages shrink TLB/PWC coverage by 512×.',
                  detail: 'Each of the 4 guest levels triggers an EPT walk, plus a final EPT walk for the data page.',
                },
                {
                  id: 'c',
                  label: 'Disabling host huge pages automatically disables Intel VPID, causing full TLB flushes on every guest syscall.',
                  detail: 'Syscalls inside Non-Root mode cannot use VPID.',
                },
                {
                  id: 'd',
                  label: '4 KiB EPT pages prevent virtio-net from batching DMA descriptors across page boundaries.',
                  detail: 'Network overhead explains the dTLB walk duration spike.',
                },
              ]}
              correctId="b"
              explanation="With hardware EPT, guest TLB misses do NOT cause VM-Exits — the CPU hardware walker resolves them directly. However, a 4-level × 4-level 2D walk costs up to 4×(4+1) + 4 = 24 memory accesses (vs. 4 on bare metal). Dropping host EPT from 2 MiB to 4 KiB adds an extra EPT level to every nested walk and slashes EPT/paging-structure cache coverage by 512×, turning random 64 GiB memory lookups into long dTLB walk stalls."
            />
          ),
          terms: ['EPT', '2D page walk', 'huge pages', 'VPID', 'TLB miss'],
          notes: (
            <>
              <p>
                This failure mode is classic in production cloud fleets running databases (Redis, RocksDB,
                PostgreSQL, JVM heaps) inside VMs. Look specifically at the hardware performance counter{' '}
                <code>dtlb_load_misses.walk_active</code> / <code>walk_duration</code>: even when the guest uses
                4 KiB pages, backing guest memory with <strong>2 MiB or 1 GiB host huge pages</strong> (via{' '}
                <code>hugetlbfs</code> or THP) collapses the inner EPT walk from 4 levels down to 3 or 2 levels and
                dramatically improves paging-structure cache hit rates.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'firecracker-and-confidential-compute',
      number: '8.2.3',
      title: 'KVM + Firecracker MicroVMs and Confidential Computing',
      depth: 'sota',
      summary:
        'How KVM + AWS Firecracker achieve sub-125 ms hardware-isolated microVMs for multi-tenant serverless workloads, and how AMD SEV-SNP & Intel TDX remove the cloud host hypervisor from the TCB.',
      prerequisites: ['Section 8.2.2 (VT-x, EPT & virtio)', 'Section 8.1.2 (TCB Analysis)'],
      terms: ['KVM', 'Firecracker', 'microVM', 'Confidential Computing', 'AMD SEV-SNP', 'RMP', 'Intel TDX', 'SEAM'],
      slides: [
        {
          id: 'kvm-and-firecracker',
          title: 'KVM + Firecracker MicroVMs: VM Isolation at Container Density',
          subtitle: 'Stripping legacy emulation out of the VMM delivers hardware VT-x isolation in <125 ms and <5 MiB per VM.',
          tag: 'Serverless SOTA',
          fragments: 2,
          takeaway: 'Firecracker pairs Linux KVM with a minimal ~50k-LoC Rust VMM (just 4 virtio/serial devices) so untrusted multi-tenant serverless functions get hardware isolation without QEMU’s bloat.',
          visual: <FirecrackerComparisonVisual />,
          terms: ['KVM', 'Firecracker', 'microVM', 'Rust VMM', 'jailer', 'AWS Lambda'],
          notes: (
            <>
              <p>
                <strong>KVM (Kernel-based Virtual Machine)</strong> turns the Linux kernel itself into a
                hardware-assisted hypervisor via <code>/dev/kvm</code> <code>ioctl</code>s. Each guest vCPU is
                simply an ordinary host Linux thread scheduled by the host’s CFS/EEVDF scheduler and subject to
                standard cgroups — meaning Linux reuses decades of battle-tested SMP scheduling, NUMA, and memory
                management instead of reinventing a hypervisor kernel.
              </p>
              <p>
                For multi-tenant serverless compute (AWS Lambda, AWS Fargate), standard Linux containers were too
                risky (a single host kernel CVE allows cross-tenant escape), while traditional QEMU/KVM VMs were
                too slow and heavy (multi-second boot, ~1.5M+ lines of C attack surface).{' '}
                <strong>AWS Firecracker</strong> (Agache et al., NSDI 2020) solved this with radical minimalism:
              </p>
              <ul>
                <li>
                  <strong>Minimal Rust VMM:</strong> No BIOS/UEFI, no PCI bus emulation, no USB/VGA/PS2/ACPI —
                  boots a stripped Linux kernel directly into RAM in <strong>&lt;125 ms</strong> with{' '}
                  <strong>&lt;5 MiB</strong> memory overhead per microVM (enabling thousands of microVMs per host).
                </li>
                <li>
                  <strong>Tiny device model:</strong> Exposes only <code>virtio-net</code>,{' '}
                  <code>virtio-block</code>, <strong><code>virtio-vsock</code></strong> (a direct host-to-guest socket
                  transport requiring no TCP/IP stack or virtual NIC), a serial console, and a 1-key reset controller —
                  plus built-in rate limiters to prevent noisy-neighbor I/O starvation.
                </li>
                <li>
                  <strong>Defense-in-depth <code>jailer</code>:</strong> Every Firecracker VMM process itself is
                  sandboxed with Linux <strong>namespaces</strong> (isolated views of host PIDs/network/mounts),{' '}
                  <strong>cgroups</strong> (CPU/memory limits), <code>chroot</code>, dropped privileges, and a strict{' '}
                  <strong>seccomp-BPF</strong> syscall allowlist (~40 syscalls) — all container-isolation primitives
                  examined in full in §8.3.
                </li>
              </ul>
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
          id: 'confidential-computing-sev-tdx',
          title: 'Confidential Computing: Removing the Cloud Hypervisor from the TCB',
          subtitle: 'Traditional virtualization protects the host from guests; AMD SEV-SNP and Intel TDX protect the guest from a compromised host.',
          tag: 'Hardware Security SOTA',
          fragments: 1,
          takeaway: 'Confidential VMs shrink the tenant TCB to CPU silicon + signed firmware, using per-VM memory encryption plus hardware integrity maps (RMP / S-EPT) so even root on the host cannot inspect or tamper with guest RAM.',
          visual: <ConfidentialComputeVisual />,
          terms: ['Confidential Computing', 'AMD SEV-SNP', 'RMP', 'ASP', 'Intel TDX', 'MK-TME', 'SEAM', 'Secure EPT', 'SWIOTLB', 'attestation'],
          notes: (
            <>
              <p>
                In classic cloud virtualization, the hypervisor (KVM + QEMU/Firecracker + host OS + cloud admin)
                sits <em>inside</em> every tenant’s Trusted Computing Base (TCB): a compromised host kernel or
                malicious insider can dump any guest’s DRAM or CPU registers at will.{' '}
                <strong>Confidential Computing</strong> inverts this threat model, treating the entire host OS and
                hypervisor as untrusted!
              </p>
              <ul>
                <li>
                  <strong>Why encryption alone was not enough:</strong> First-generation AMD SEV encrypted guest
                  DRAM, but researchers (e.g., <em>SEVered</em>, Morbitzer et al. 2018) showed a malicious
                  hypervisor could still corrupt or leak plaintext by remapping EPT/NPT entries (aliasing two{' '}
                  <code>gPA</code>s to one <code>hPA</code>, or replaying stale ciphertext pages).
                </li>
                <li>
                  <strong>AMD SEV-SNP</strong> fixed this with the <strong>Reverse Map Table (RMP)</strong>: a
                  hardware-enforced table indexed by Host Physical Address ensuring a strict 1-to-1 ownership
                  invariant (<span className="mono">hPA → (ASID, gPA, Validated)</span>). Any attempt by the host
                  hypervisor to remap, alias, or overwrite a guest-validated private page triggers a hardware
                  fault, while the on-die <strong>ASP (AMD Secure Processor)</strong> manages keys and signs remote
                  attestation reports.
                </li>
                <li>
                  <strong>Intel TDX</strong> introduces a CPU-isolated execution mode (<strong>SEAM</strong>)
                  running an Intel-signed <strong>TDX Module</strong>. The host VMM cannot directly mutate guest
                  EPT entries or read guest VMCS state; it invokes SEAM calls, and the TDX Module manages{' '}
                  <strong>Secure EPT (S-EPT)</strong> and zeroes registers across VM-Exits.
                </li>
              </ul>
              <Callout kind="production" title="Production Applications: Regulated Finance, Healthcare & Confidential AI">
                <strong>AMD SEV-SNP</strong> and <strong>Intel TDX</strong> (available on AWS, GCP Confidential VMs,
                and Azure Confidential Compute) are deployed for <strong>regulated healthcare/financial workloads</strong>{' '}
                (HIPAA/PCI data-in-use protection) and <strong>confidential AI/LLM inference</strong> — verifying a
                hardware attestation quote before the tenant’s <strong>KMS (Key Management Service)</strong> releases
                keys that decrypt proprietary model weights and user prompts inside encrypted RAM. Practical caveats
                remain: DMA I/O must copy through unencrypted shared bounce buffers (<strong><code>SWIOTLB</code></strong>{' '}
                — Software I/O TLB) unless paired with PCIe <strong>TDISP / SEV-TIO</strong> (TEE Device Interface
                Security Protocol / Trusted I/O, enabling hardware-encrypted Confidential GPU DMA), and host scheduling
                / page-fault side channels remain outside hardware guarantees.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'AMD SEV-SNP: Strengthening VM Isolation with Integrity Protection and More',
              authors: 'David Kaplan (AMD White Paper)',
              venue: 'AMD',
              year: 2020,
            },
            {
              label: 'Intel Trust Domain Extensions (Intel TDX) Architecture Specification',
              authors: 'Intel Corporation',
              venue: 'Intel Technical Documentation',
              year: 2023,
            },
            {
              label: 'SEVered: Subverting AMD’s Virtual Machine Encryption',
              authors: 'Mathias Morbitzer, Manuel Huber, Julian Horsch, Sascha Wessel',
              venue: 'EuroSec (ACM)',
              year: 2018,
            },
          ],
        },
        {
          id: 'confidential-compute-check',
          title: 'Diagnostic Check: Why Encryption-Only SEV Failed (SEVered)',
          subtitle: 'Test your understanding of memory confidentiality vs. integrity against a compromised host hypervisor.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A cloud security architect evaluates first-generation AMD SEV (which encrypts guest DRAM with a per-VM AES-128 key, without integrity protection) versus AMD SEV-SNP / Intel TDX. A red team with root on the untrusted host hypervisor cannot read the VM’s AES key, yet still extracts plaintext secrets from the encrypted guest VM (the SEVered attack)."
              prompt="How did the compromised hypervisor defeat encryption-only SEV without knowing the AES key, and how do SEV-SNP / Intel TDX block it?"
              options={[
                {
                  id: 'a',
                  label: 'The host hypervisor disabled the IOMMU so virtio-net could DMA plaintext out of encrypted DRAM; SEV-SNP enables VT-d by default.',
                  detail: 'IOMMU misconfiguration allowed DMA plaintext extraction.',
                },
                {
                  id: 'b',
                  label: 'The untrusted hypervisor still controlled the nested page tables (NPT/EPT), allowing it to remap or alias guest gPA mappings (pointing sensitive ciphertext pages at a guest-exposed buffer or replaying stale pages); SEV-SNP’s Reverse Map Table (RMP) and TDX’s Secure EPT (S-EPT) enforce strict hardware-verified 1-to-1 hPA ↔ (ASID, gPA) ownership.',
                  detail: 'Encryption without address-mapping integrity lets the hypervisor trick the guest CPU into decrypting arbitrary pages into observable outputs.',
                },
                {
                  id: 'c',
                  label: 'AES-128 keys are stored inside the 4 KiB VMCS in plaintext; SEV-SNP moves the VMCS into SWIOTLB.',
                  detail: 'SWIOTLB hides the AES key from the hypervisor.',
                },
                {
                  id: 'd',
                  label: 'First-generation SEV only encrypted Ring 3 user pages while leaving guest Ring 0 kernel pages unencrypted.',
                  detail: 'SEV-SNP adds Ring 0 encryption.',
                },
              ]}
              correctId="b"
              explanation="Confidentiality (AES encryption) alone cannot stop a malicious hypervisor that still owns the nested page tables! In the SEVered attack, the host remapped a guest’s web-server response buffer gPA to point to the physical frame (hPA) holding an encrypted secret page — causing the guest CPU itself to decrypt the secret and transmit it over HTTP. AMD SEV-SNP closes this with the hardware Reverse Map Table (RMP) enforcing a strict 1-to-1 hPA → (ASID, gPA, Validated) mapping, and Intel TDX moves EPT ownership into the CPU-isolated SEAM TDX Module (Secure EPT)."
            />
          ),
          terms: ['SEVered', 'AMD SEV-SNP', 'RMP', 'Intel TDX', 'Secure EPT', 'memory integrity'],
          notes: (
            <>
              <p>
                This distinction is a classic Staff+ security design invariant: <strong>encryption without integrity</strong>{' '}
                is broken whenever the adversary controls the address translation layer (EPT/NPT). Always verify that
                confidential cloud deployments use integrity-protected generations (<strong>AMD SEV-SNP</strong> or{' '}
                <strong>Intel TDX</strong>) with remote attestation tied to your tenant KMS before releasing secrets.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
