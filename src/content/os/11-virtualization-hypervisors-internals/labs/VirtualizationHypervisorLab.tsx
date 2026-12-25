import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ScenarioId = 'vmexit' | 'ept-walk' | 'io-path' | 'live-migration';

interface PredictionOption {
  id: string;
  label: string;
}

interface ScenarioConfig {
  id: ScenarioId;
  tabLabel: string;
  title: string;
  subtitle: string;
  predictQuestion: string;
  options: PredictionOption[];
  correctChoice: string;
  stepLabels: [string, string, string, string];
  stepNotes: [string, string, string, string];
  verdictSummary: string;
}

const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  vmexit: {
    id: 'vmexit',
    tabLabel: '1. VM-Exit & KVM_RUN',
    title: 'Hardware VM-Exit Budget & /dev/kvm Dispatch',
    subtitle: 'VMX Non-Root (Guest Ring 0) → VMCS State Save → VMX Root (KVM / VMM)',
    predictQuestion:
      'Predict: When the guest kernel executes OUTB 0x3F8 (serial port I/O) in VMX Non-Root mode, what happens to CPU control and cost?',
    options: [
      { id: 'trap-vmm', label: 'VM-Exit to KVM → Userspace VMM (~1,500+ cycles)' },
      { id: 'native', label: 'Executes natively at 1 cycle without leaving guest' },
      { id: 'gp-ring1', label: 'Raises #GP to Guest OS Ring 1 handler' },
    ],
    correctChoice: 'trap-vmm',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Sensitive Instruction',
      '3. VM-Exit & KVM Dispatch',
      '4. VMRESUME & Cost',
    ],
    stepNotes: [
      'Guest vCPU runs natively in VMX Non-Root Ring 0 (CR3 = guest_cr3). Normal ALU ops execute at 1 cycle/op. Next instruction at RIP=0xffffffff8104a210 is OUTB 0x3F8, AL.',
      'Hardware checks the VMCS I/O Bitmap: port 0x3F8 is marked intercept=1. CPU aborts direct hardware port write before touching the physical UART!',
      'Hardware performs a VM-Exit (~1,100 cycles): saves Guest RIP/RSP/CR3 into VMCS Guest-State, loads Host state into VMX Root, sets EXIT_REASON=30 (IO_INSTRUCTION). KVM cannot emulate serial COM1 in-kernel, so ioctl(KVM_RUN) returns KVM_EXIT_IO to QEMU/Firecracker.',
      'Userspace VMM prints the serial byte, advances Guest RIP by 2 bytes in VMCS, and calls ioctl(KVM_RUN) → VMLAUNCH/VMRESUME (~1,500+ total cycles round-trip plus BPU/cache jitter). Batching via virtio avoids per-byte exits.',
    ],
    verdictSummary:
      'OUTB hits the VMCS I/O bitmap → hardware VM-Exit to VMX Root KVM → KVM_EXIT_IO return to userspace VMM (~1,500+ cycles + microarchitectural state flush).',
  },
  'ept-walk': {
    id: 'ept-walk',
    tabLabel: '2. 2D EPT Walk vs. VPID',
    title: '2D Extended Page Tables (EPT) TLB Miss Walk',
    subtitle: 'Guest Virtual (GVA) → Guest Physical (GPA) → Host Physical (HPA)',
    predictQuestion:
      'Predict: On a cold TLB miss with 4-level Guest Paging and 4-level Host EPT (4 KiB pages), how many page-table memory accesses occur before reading the data?',
    options: [
      { id: '8', label: '8 accesses (4 guest + 4 host)' },
      { id: '15', label: '15 accesses (3×4 + 3)' },
      { id: '24', label: '24 accesses (4×4 + 4 + 4)' },
    ],
    correctChoice: '24',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Guest PT Levels (×4 EPT)',
      '3. Data GPA (×4 EPT)',
      '4. VPID & 2 MiB Huge Pages',
    ],
    stepNotes: [
      'Guest executes MOV RAX, [GVA 0x7f00_1000] and misses the TLB. Both Guest (gCR3) and Host EPT (EPTP) use 4-level 4 KiB radix page tables.',
      'Each of the 4 guest table levels (gPML4 → gPDPT → gPD → gPT) lives at a Guest Physical Address (GPA). Translating each GPA needs 4 EPT reads + 1 DRAM read of the guest PTE = 5 accesses × 4 levels = 20 DRAM accesses!',
      'With the final guest leaf PTE read, we now know Data GPA = 0x0040_2000—still a GPA! Hardware must walk all 4 EPT levels one more time (20 + 4 = 24 DRAM accesses) just to obtain Data HPA before loading RAX.',
      'Turning on 2 MiB huge pages in both Guest & EPT cuts the worst-case walk to 3 × (3 + 1) + 3 = 15 accesses (-37.5%), and enabling VPID (Virtual Processor Identifier) tags TLB entries so VM-Exits do not flush the TLB (0 accesses on hit!).',
    ],
    verdictSummary:
      '24 DRAM page-table accesses worst-case (4×5 + 4 = 24) for 4 KiB 2D walks; 2 MiB huge pages cut this to 15, and VPID preserves TLB hits (0 walks) across VM-Exits.',
  },
  'io-path': {
    id: 'io-path',
    tabLabel: '3. virtio Rings vs. VFIO',
    title: 'I/O Virtualization Data Path: MMIO vs. virtio vs. VFIO/SR-IOV',
    subtitle: 'Comparing Trap-and-Emulate, Split Virtqueue + ioeventfd, and IOMMU Pass-Through',
    predictQuestion:
      'Predict: Which mechanism lets a guest transmit packets at near bare-metal latency WITHOUT hypervisor data-plane touches, while still isolating host RAM?',
    options: [
      { id: 'mmio', label: 'Emulated e1000 MMIO register traps' },
      { id: 'virtio-std', label: 'virtio Split Virtqueue through QEMU userspace' },
      { id: 'vfio', label: 'VFIO + IOMMU (VT-d) + SR-IOV Virtual Function' },
    ],
    correctChoice: 'vfio',
    stepLabels: [
      '1. Inspect & Predict',
      '2. MMIO vs. virtio Ring',
      '3. vhost Kernel/DPDK Bypass',
      '4. VFIO + IOMMU Pass-Through',
    ],
    stepNotes: [
      'Guest NIC driver wants to DMA-transmit a 1,500-byte packet buffer from GPA 0x1200_0000 to the physical 100 Gbps NIC.',
      'Legacy MMIO emulation (e1000) VM-Exits on every descriptor register write (~10–30 µs). Standard virtio places buffers in a shared Descriptor Table + Available Ring and batches one doorbell write via ioeventfd.',
      'With vhost-net (in-kernel) or vhost-user (DPDK userspace), the doorbell wakes a host worker thread directly via eventfd—zero QEMU data-plane bounces—and completions return on the Used Ring via irqfd.',
      'With VFIO + SR-IOV, the guest owns a hardware Virtual Function (VF) BAR directly: zero VM-Exits on TX/RX! The IOMMU (Intel VT-d / AMD-Vi) translates device DMA addresses (GPA → HPA) in silicon, isolating host RAM while blocking Live Migration unless paired with virtio failover.',
    ],
    verdictSummary:
      'VFIO + SR-IOV gives direct hardware VF access (~1–2 µs, zero data-plane VM-Exits) guarded by IOMMU DMA remapping, whereas virtio + vhost preserves seamless Live Migration.',
  },
  'live-migration': {
    id: 'live-migration',
    tabLabel: '4. Live Migration Convergence',
    title: 'Pre-Copy vs. Post-Copy Live Migration Dirty-Page Dynamics',
    subtitle: 'Dirty Rate D vs. Migration Link Bandwidth B across Iterative Rounds',
    predictQuestion:
      'Predict: A 16 GiB write-heavy database VM dirties pages at D = 1,250 MiB/s over a 10 Gbps (B = 1,000 MiB/s) migration link. What happens to standard Pre-Copy?',
    options: [
      { id: 'converge', label: 'Dirty set shrinks exponentially and cuts over in < 50 ms' },
      { id: 'diverge', label: 'Pre-Copy diverges (dirty set never shrinks); needs Auto-Converge or Post-Copy' },
      { id: 'zero-copy', label: 'KVM skips dirty pages automatically via EPT flattening' },
    ],
    correctChoice: 'diverge',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Round 1 Bulk Copy',
      '3. Dirty Loop D vs. B',
      '4. Convergence vs. Post-Copy',
    ],
    stepNotes: [
      'Migration begins for a live 16 GiB VM over a 1,000 MiB/s link. Hardware EPT Accessed/Dirty (A/D) bits and Page Modification Logging (PML) track every 4 KiB page written during each pass.',
      'Round 1 copies all 16 GiB while the VM keeps running (~16 s). If workload dirty rate D = 250 MiB/s (< B), 4 GiB becomes dirty during Round 1.',
      'Iterative Rounds 2..k re-send only pages dirtied in the prior round. When D = 250 MiB/s < B, remaining RAM decays by (D/B)^k: 4 GiB → 1 GiB → 256 MiB → 64 MiB → < 50 ms Stop-and-Copy stun! When D = 1,250 MiB/s > B, each round produces MORE dirty pages than it drains!',
      'Divergence fix: either Auto-Converge throttles guest vCPUs (forcing D < B at the cost of guest latency), or Post-Copy pauses briefly, ships CPU/VMCS state immediately, and demand-pages missing RAM over the network (bounded downtime, but source crash loses VM state).',
    ],
    verdictSummary:
      'Pre-Copy converges iff dirty rate D < link bandwidth B; when D > B, dirty pages diverge and require Auto-Converge vCPU throttling or Post-Copy demand paging.',
  },
};

type EptMode = '4k-no-vpid' | '4k-vpid' | '2m-vpid';
type MigWorkload = 'convergent' | 'divergent';

export function VirtualizationHypervisorLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenarioId, setScenarioId] = useState<ScenarioId>('vmexit');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [eptMode, setEptMode] = useState<EptMode>('4k-no-vpid');
  const [migWorkload, setMigWorkload] = useState<MigWorkload>('divergent');
  const containerRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS[scenarioId];

  const selectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.vhv-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [scenarioId, step, eptMode, migWorkload, reducedMotion] }
  );

  const showVerdict = step === 3;
  const matched = prediction !== null && prediction === scenario.correctChoice;

  // Derived EPT metrics
  const eptStats =
    eptMode === '4k-no-vpid'
      ? { guestLvls: 4, hostLvls: 4, missWalk: 24, exitTlbHit: '24 (TLB flushed!)', reach: '2 MiB (512×4 KiB)' }
      : eptMode === '4k-vpid'
      ? { guestLvls: 4, hostLvls: 4, missWalk: 24, exitTlbHit: '0 (VPID kept!)', reach: '2 MiB (512×4 KiB)' }
      : { guestLvls: 3, hostLvls: 3, missWalk: 15, exitTlbHit: '0 (VPID kept!)', reach: '1 GiB (512×2 MiB)' };

  // Derived Migration bars (Round 1..4 remaining MiB)
  const migRounds =
    migWorkload === 'convergent'
      ? [
          { label: 'R1 (Full)', mib: 16384, nextDirty: 4096 },
          { label: 'R2', mib: 4096, nextDirty: 1024 },
          { label: 'R3', mib: 1024, nextDirty: 256 },
          { label: 'R4', mib: 256, nextDirty: 64 },
          { label: 'Stun (32 ms)', mib: 64, nextDirty: 0 },
        ]
      : [
          { label: 'R1 (Full)', mib: 16384, nextDirty: 16384 },
          { label: 'R2', mib: 16384, nextDirty: 16384 },
          { label: 'R3', mib: 16384, nextDirty: 16384 },
          { label: 'R4', mib: 16384, nextDirty: 16384 },
          { label: 'Diverged!', mib: 16384, nextDirty: 16384 },
        ];

  return (
    <CustomLab
      title="Virtualization & Hypervisor Internals Simulator"
      badge="Step-0 POE · 4-Mode Trace"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {scenario.stepLabels.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === scenario.stepLabels.length - 1}
            onClick={() => setStep((s) => Math.min(scenario.stepLabels.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Tabs */}
        <div className="step-pills">
          {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${scenarioId === id ? 'active' : ''}`}
              onClick={() => selectScenario(id)}
            >
              {SCENARIOS[id].tabLabel}
            </button>
          ))}
        </div>

        {/* Step Pills */}
        <div className="step-pills">
          {scenario.stepLabels.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Prediction Question Stem directly ABOVE Predict: buttons */}
        <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--accent-border)' }}>
          <div style={{ fontSize: '0.84rem', fontWeight: 650, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {scenario.predictQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {scenario.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scenario Visual Canvas */}
        <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.5rem',
            }}
          >
            <div>
              <strong className="mono" style={{ fontSize: '0.83rem', color: 'var(--text)' }}>
                {scenario.title}
              </strong>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{scenario.subtitle}</div>
            </div>

            {scenarioId === 'ept-walk' && (
              <div className="prim-controls">
                {(
                  [
                    ['4k-no-vpid', '4 KiB + No VPID'],
                    ['4k-vpid', '4 KiB + VPID'],
                    ['2m-vpid', '2 MiB Huge + VPID'],
                  ] as const
                ).map(([mId, lbl]) => (
                  <button
                    key={mId}
                    type="button"
                    className={`step-btn ${eptMode === mId ? 'active' : ''}`}
                    onClick={() => setEptMode(mId)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            )}

            {scenarioId === 'live-migration' && (
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${migWorkload === 'convergent' ? 'active' : ''}`}
                  onClick={() => setMigWorkload('convergent')}
                >
                  D = 250 MiB/s (&lt; B)
                </button>
                <button
                  type="button"
                  className={`step-btn ${migWorkload === 'divergent' ? 'active' : ''}`}
                  onClick={() => setMigWorkload('divergent')}
                >
                  D = 1,250 MiB/s (&gt; B)
                </button>
              </div>
            )}
          </div>

          {/* 1. VM-Exit & KVM_RUN SVG */}
          {scenarioId === 'vmexit' && (
            <svg
              viewBox="0 0 820 212"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="VMX Non-Root to VMX Root VM-Exit transition and KVM_RUN userspace dispatch"
            >
              <defs>
                <marker id="vhv-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="vhv-arr-dan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
                <marker id="vhv-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              {/* VMX Non-Root Box */}
              <rect
                x="18"
                y="20"
                width="230"
                height="172"
                rx="10"
                fill={step <= 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                stroke={step <= 1 ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth="1.8"
              />
              <text x="133" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
                VMX Non-Root (Guest)
              </text>
              <text x="133" y="58" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Guest Kernel in real Ring 0
              </text>
              <rect x="34" y="70" width="198" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="133" y="88" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
                ADD RAX, RBX (1 cyc)
              </text>
              <text x="133" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
                Direct Execution ✓
              </text>
              <rect
                x="34"
                y="124"
                width="198"
                height="52"
                rx="6"
                fill={step >= 1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
                stroke={step >= 1 ? 'var(--danger)' : 'var(--border)'}
                strokeWidth={step >= 1 ? 1.8 : 1}
              />
              <text x="133" y="144" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill={step >= 1 ? 'var(--danger)' : 'var(--text)'}>
                OUTB 0x3F8, AL
              </text>
              <text x="133" y="162" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
                {step >= 1 ? 'VMCS I/O Bitmap[0x3F8] = 1!' : 'Next instruction at RIP'}
              </text>

              {/* Center VMCS + Hardware Switch */}
              <rect x="292" y="20" width="216" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
              <text x="400" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
                VMCS (Hardware Control)
              </text>
              <text x="400" y="58" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                4 KiB Physical Control Region
              </text>
              <rect x="308" y="70" width="184" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="400" y="90" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
                {step >= 2 ? 'Guest RIP saved (0x8104a210)' : 'Guest State: Active'}
              </text>
              <rect x="308" y="109" width="184" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="400" y="129" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--danger)' : 'var(--text-muted)'}>
                {step >= 2 ? 'EXIT_REASON: 30 (IO_INSTR)' : 'EXIT_REASON: —'}
              </text>
              <rect x="308" y="148" width="184" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="400" y="167" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill={step >= 3 ? 'var(--ok)' : 'var(--text-muted)'}>
                {step >= 3 ? 'RIP += 2 → VMRESUME (~1,500 cyc)' : 'Host State: KVM Ready'}
              </text>

              {/* VMX Root (KVM + VMM) */}
              <rect
                x="552"
                y="20"
                width="250"
                height="172"
                rx="10"
                fill={step >= 2 ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                stroke={step >= 2 ? 'var(--warn)' : 'var(--border-strong)'}
                strokeWidth="1.8"
              />
              <text x="677" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
                VMX Root (Host Kernel + VMM)
              </text>
              <rect x="568" y="56" width="218" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="677" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                Linux KVM (Ring 0)
              </text>
              <text x="677" y="93" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {step >= 2 ? 'Exits ioctl(KVM_RUN) → User' : 'Sleeping inside KVM_RUN'}
              </text>
              <rect x="568" y="120" width="218" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="677" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
                QEMU / Firecracker (Ring 3)
              </text>
              <text x="677" y="158" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {step >= 2 ? 'Handles KVM_EXIT_IO (0x3F8)' : 'Waiting on vCPU thread'}
              </text>

              {/* Connecting arrows placed cleanly between boxes */}
              {step >= 1 && (
                <g className="vhv-anim">
                  <line x1="248" y1="86" x2="290" y2="86" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#vhv-arr-dan)" />
                  <text x="269" y="77" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    EXIT
                  </text>
                </g>
              )}
              {step >= 2 && (
                <g className="vhv-anim">
                  <line x1="508" y1="86" x2="550" y2="86" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#vhv-arr-acc)" />
                  <text x="529" y="77" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    KVM
                  </text>
                </g>
              )}
              {step >= 3 && (
                <g className="vhv-anim">
                  <line x1="550" y1="162" x2="250" y2="162" stroke="var(--ok)" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#vhv-arr-ok)" />
                  <text x="400" y="204" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    ioctl(KVM_RUN) → VMRESUME (restores Guest-State, ~1,500+ total cycles)
                  </text>
                </g>
              )}
            </svg>
          )}

          {/* 2. 2D EPT Page Walk SVG */}
          {scenarioId === 'ept-walk' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <svg
                viewBox="0 0 820 198"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                role="img"
                aria-label="2D Extended Page Tables walk comparing 4 KiB 24-access walk vs 2 MiB 15-access walk and VPID"
              >
                {Array.from({ length: eptStats.guestLvls + 1 }, (_, colIdx) => {
                  const isData = colIdx === eptStats.guestLvls;
                  const guestNames =
                    eptStats.guestLvls === 4
                      ? ['gPML4', 'gPDPT', 'gPD', 'gPT', 'Data GPA']
                      : ['gPML4', 'gPDPT', 'gPD (2M)', 'Data GPA'];
                  const colW = eptStats.guestLvls === 4 ? 136 : 172;
                  const gap = 18;
                  const startX = 24 + colIdx * (colW + gap);
                  const active =
                    step === 0
                      ? false
                      : step === 1
                      ? !isData
                      : step >= 2;
                  const isVpidHit = step === 3 && eptMode !== '4k-no-vpid';

                  return (
                    <g key={guestNames[colIdx]} className="vhv-anim">
                      <rect
                        x={startX}
                        y={16}
                        width={colW}
                        height={28}
                        rx="6"
                        fill={
                          isVpidHit
                            ? 'var(--ok-soft)'
                            : active
                            ? isData
                              ? 'var(--purple-soft)'
                              : 'var(--accent-soft)'
                            : 'var(--bg-subtle)'
                        }
                        stroke={
                          isVpidHit
                            ? 'var(--ok)'
                            : active
                            ? isData
                              ? 'var(--purple)'
                              : 'var(--accent)'
                            : 'var(--border-strong)'
                        }
                        strokeWidth="1.6"
                      />
                      <text
                        x={startX + colW / 2}
                        y={34}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        {guestNames[colIdx]}
                      </text>

                      {/* EPT hops below each guest level */}
                      {Array.from({ length: eptStats.hostLvls }, (__, hIdx) => {
                        const yBox = 54 + hIdx * 24;
                        return (
                          <g key={`ept-${colIdx}-${hIdx}`}>
                            <rect
                              x={startX + 10}
                              y={yBox}
                              width={colW - 20}
                              height={19}
                              rx="4"
                              fill={isVpidHit ? 'var(--bg-subtle)' : active ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
                              stroke={isVpidHit ? 'var(--border)' : active ? 'var(--purple)' : 'var(--border)'}
                              opacity={isVpidHit ? 0.45 : 1}
                            />
                            <text
                              x={startX + colW / 2}
                              y={yBox + 13}
                              textAnchor="middle"
                              fontSize="8.8"
                              fontFamily="var(--font-mono)"
                              fill={isVpidHit ? 'var(--text-muted)' : 'var(--purple)'}
                            >
                              EPT L{4 - hIdx}
                            </text>
                          </g>
                        );
                      })}

                      <text
                        x={startX + colW / 2}
                        y={166}
                        textAnchor="middle"
                        fontSize="9.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={isVpidHit ? 'var(--ok)' : active ? 'var(--danger)' : 'var(--text-muted)'}
                      >
                        {isVpidHit
                          ? 'VPID TLB Hit (0)'
                          : isData
                          ? `${eptStats.hostLvls} EPT reads`
                          : `${eptStats.hostLvls} EPT + 1 PTE`}
                      </text>
                    </g>
                  );
                })}

                <text x="410" y="190" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {step === 3 && eptMode !== '4k-no-vpid'
                    ? `VPID Active: TLB Hit across VM-Exit = 0 DRAM walks (Cold Miss = ${eptStats.missWalk} accesses)`
                    : `Cold TLB Miss Walk Total = ${eptStats.missWalk} DRAM page-table accesses | TLB Reach = ${eptStats.reach}`}
                </text>
              </svg>
            </div>
          )}

          {/* 3. virtio vs VFIO I/O SVG */}
          {scenarioId === 'io-path' && (
            <svg
              viewBox="0 0 820 206"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of emulated MMIO trap, virtio split virtqueue with vhost ioeventfd/irqfd, and VFIO IOMMU SR-IOV pass-through"
            >
              {[
                {
                  x: 16,
                  title: 'A. Emulated MMIO (e1000)',
                  sub: 'Trap-and-Emulate per register',
                  tone: 'danger',
                  activeStep: 1,
                  line1: 'Guest writes TX reg → VM-Exit',
                  line2: 'KVM → QEMU → Host socket',
                  badge: '~10–30 µs · High CPU',
                },
                {
                  x: 284,
                  title: 'B. virtio + vhost (ioeventfd)',
                  sub: 'Shared Desc / Avail / Used Rings',
                  tone: 'accent',
                  activeStep: 2,
                  line1: 'Batch buffers → Avail Ring',
                  line2: 'ioeventfd → vhost kernel/DPDK',
                  badge: '~3–8 µs · Live-Migratable',
                },
                {
                  x: 552,
                  title: 'C. VFIO + IOMMU + SR-IOV',
                  sub: 'Hardware Virtual Function (VF)',
                  tone: 'ok',
                  activeStep: 3,
                  line1: 'Guest writes VF BAR directly',
                  line2: 'IOMMU (GPA→HPA) HW DMA',
                  badge: '~1–2 µs · Zero Data Exits',
                },
              ].map((card) => {
                const isLit = step === card.activeStep || step === 0;
                const borderVar = `var(--${card.tone})`;
                const softVar = `var(--${card.tone}-soft)`;
                return (
                  <g key={card.title} className="vhv-anim" opacity={isLit ? 1 : 0.45}>
                    <rect
                      x={card.x}
                      y={16}
                      width="252"
                      height="174"
                      rx="10"
                      fill={step === card.activeStep ? softVar : 'var(--bg-subtle)'}
                      stroke={borderVar}
                      strokeWidth={step === card.activeStep ? 2.2 : 1.3}
                    />
                    <text x={card.x + 126} y={40} textAnchor="middle" fontSize="11" fontWeight="700" fill={borderVar}>
                      {card.title}
                    </text>
                    <text x={card.x + 126} y={56} textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
                      {card.sub}
                    </text>
                    <rect x={card.x + 16} y={70} width="220" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                    <text x={card.x + 126} y={91} textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
                      {card.line1}
                    </text>
                    <rect x={card.x + 16} y={112} width="220" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                    <text x={card.x + 126} y={133} textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
                      {card.line2}
                    </text>
                    <rect x={card.x + 26} y={155} width="200" height="24" rx="12" fill="var(--bg-elevated)" stroke={borderVar} />
                    <text x={card.x + 126} y={171} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={borderVar}>
                      {card.badge}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}

          {/* 4. Live Migration Convergence SVG */}
          {scenarioId === 'live-migration' && (
            <svg
              viewBox="0 0 820 198"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Pre-Copy live migration remaining dirty RAM bars across rounds comparing convergent and divergent workloads"
            >
              <text x="20" y="22" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                16 GiB VM · Link Bandwidth B = 1,000 MiB/s · Workload Dirty Rate D ={' '}
                {migWorkload === 'convergent' ? '250 MiB/s (D < B ✓)' : '1,250 MiB/s (D > B ✗)'}
              </text>

              {migRounds.map((r, idx) => {
                const barX = 128;
                const maxBarW = 540;
                const y = 38 + idx * 30;
                const visible = step === 0 ? idx === 0 : step === 1 ? idx <= 1 : step === 2 ? idx <= 3 : true;
                const widthPx = visible ? Math.max(10, (r.mib / 16384) * maxBarW) : 0;
                const barColor =
                  migWorkload === 'divergent' && idx >= 1
                    ? 'var(--danger)'
                    : idx === 4
                    ? 'var(--ok)'
                    : 'var(--accent)';

                return (
                  <g key={r.label} className="vhv-anim" opacity={visible ? 1 : 0.25}>
                    <text x="20" y={y + 15} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {r.label}
                    </text>
                    <rect x={barX} y={y + 1} width={maxBarW} height={20} rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
                    {widthPx > 0 && <rect x={barX} y={y + 1} width={widthPx} height={20} rx="4" fill={barColor} opacity="0.85" />}
                    <text x={barX + maxBarW + 12} y={y + 15} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={barColor}>
                      {r.mib.toLocaleString()} MiB
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        {/* Step Narrative & POE Verdict */}
        <div
          className={`lab-banner ${
            !showVerdict
              ? ''
              : matched
              ? 'lab-banner--ok'
              : prediction !== null
              ? 'lab-banner--warn'
              : 'lab-banner--ok'
          }`}
          style={{ fontSize: '0.84rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict &&
                (matched || prediction === null ? (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                ))}
              <div>
                <strong>{scenario.stepLabels[step]}:</strong> {scenario.stepNotes[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.3rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Takeaway:</strong> {scenario.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: matched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {matched ? 'Prediction matched ✓' : 'Prediction differed — inspect Step 3–4 trace'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
