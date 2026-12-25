import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AlertTriangle, Cpu, Layers, RotateCcw, ShieldAlert, ShieldCheck, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type WorkloadId = 'http-proxy' | 'edge-compute' | 'untrusted-code' | 'io-build';
type TierId = 'container' | 'gvisor' | 'firecracker' | 'wasm';

interface WorkloadProfile {
  id: WorkloadId;
  label: string;
  shortLabel: string;
  description: string;
  syscallsPerReq: number;
  computeMs: number;
  needsArbitraryElf: boolean;
  recommendedTier: TierId;
  whyRecommended: string;
}

interface IsolationTier {
  id: TierId;
  name: string;
  subtitle: string;
  boundaryTag: string;
  hostSyscallSurface: string;
  syscallLatencyLabel: string;
  syscallLatencyUs: number;
  ramOverheadLabel: string;
  ramOverheadMb: number;
  coldStartLabel: string;
  coldStartMs: number;
  supportsArbitraryLinuxElf: boolean;
  zeroDayCompromised: boolean;
  zeroDayVerdict: string;
  zeroDayMechanism: string;
  accentVar: string;
  softVar: string;
  borderVar: string;
  layers: { label: string; kind: 'guest' | 'boundary' | 'host' }[];
}

const WORKLOADS: WorkloadProfile[] = [
  {
    id: 'http-proxy',
    label: 'Syscall-Heavy HTTP Proxy',
    shortLabel: 'HTTP Proxy',
    description: 'High-rate socket reads/writes (~250 syscalls/req), trusted first-party Go/Rust binary.',
    syscallsPerReq: 250,
    computeMs: 0.4,
    needsArbitraryElf: false,
    recommendedTier: 'container',
    whyRecommended:
      'Trusted internal proxy pays minimal syscall tax (~150 ns/call) in a Linux Container; gVisor Sentry adds ~0.75–2.0 ms of pure syscall interception overhead per request.',
  },
  {
    id: 'edge-compute',
    label: 'Compute-Heavy Edge Function',
    shortLabel: 'Edge Function',
    description: '10,000 short bursts/sec, sub-5 ms SLA, multi-tenant JS/Rust/Wasm handlers.',
    syscallsPerReq: 4,
    computeMs: 1.5,
    needsArbitraryElf: false,
    recommendedTier: 'wasm',
    whyRecommended:
      'WASI 0.2 instantiates in ~0.5 ms with ~200 KiB RAM overhead—100× denser and 250× faster cold start than MicroVMs, while SFI (4 GiB slot + 2 GiB guard pages) isolates tenants.',
  },
  {
    id: 'untrusted-code',
    label: 'Untrusted Multi-Tenant Code',
    shortLabel: 'Untrusted Code',
    description: 'AI code-execution sandbox running arbitrary user Python + native C extensions (ELF).',
    syscallsPerReq: 120,
    computeMs: 15,
    needsArbitraryElf: true,
    recommendedTier: 'firecracker',
    whyRecommended:
      'Arbitrary Linux binaries cannot run under WASI 0.2 and are unsafe on a shared host kernel; Firecracker gives full Linux ABI inside a hardware VT-x/EPT MicroVM.',
  },
  {
    id: 'io-build',
    label: 'File-I/O Build Runner',
    shortLabel: 'File-I/O Build',
    description: 'CI build executing thousands of stat/open/read metadata ops across untrusted repos.',
    syscallsPerReq: 1400,
    computeMs: 12,
    needsArbitraryElf: true,
    recommendedTier: 'firecracker',
    whyRecommended:
      'Heavy filesystem metadata traffic stalls gVisor Sentry + Gofer IPC (~5–10 ms added per 1,400 syscalls), whereas Firecracker runs guest VFS/page-cache natively over virtio-blk.',
  },
];

const TIERS: IsolationTier[] = [
  {
    id: 'container',
    name: '1. Linux Container',
    subtitle: 'namespaces + cgroups + seccomp',
    boundaryTag: 'Shared Host Ring 0',
    hostSyscallSurface: '~300+ syscalls',
    syscallLatencyLabel: '~150 ns',
    syscallLatencyUs: 0.15,
    ramOverheadLabel: '~2 MiB',
    ramOverheadMb: 2,
    coldStartLabel: '~50 ms',
    coldStartMs: 50,
    supportsArbitraryLinuxElf: true,
    zeroDayCompromised: true,
    zeroDayVerdict: 'HOST KERNEL COMPROMISED',
    zeroDayMechanism:
      'Exploit calls host io_uring / splice directly in Ring 0 → overwrites host cred/page cache → full root escape to all sibling containers.',
    accentVar: 'var(--warn)',
    softVar: 'var(--warn-soft)',
    borderVar: 'var(--warn-border)',
    layers: [
      { label: 'App Process (Ring 3)', kind: 'guest' },
      { label: 'namespaces + seccomp', kind: 'boundary' },
      { label: 'Shared Host Kernel (Ring 0)', kind: 'host' },
    ],
  },
  {
    id: 'gvisor',
    name: '2. Userspace Kernel',
    subtitle: 'gVisor Sentry (Go) + Gofer',
    boundaryTag: 'Intercepted Ring 3',
    hostSyscallSurface: '~20–70 host calls',
    syscallLatencyLabel: '~3–8 µs',
    syscallLatencyUs: 5.0,
    ramOverheadLabel: '~25 MiB',
    ramOverheadMb: 25,
    coldStartLabel: '~120 ms',
    coldStartMs: 120,
    supportsArbitraryLinuxElf: true,
    zeroDayCompromised: false,
    zeroDayVerdict: 'CONTAINED IN SENTRY',
    zeroDayMechanism:
      'Guest syscalls terminate inside memory-safe Go Sentry; host io_uring/pipe paths are never exposed through Sentry’s tiny seccomp allowlist.',
    accentVar: 'var(--accent)',
    softVar: 'var(--accent-soft)',
    borderVar: 'var(--accent-border)',
    layers: [
      { label: 'App Process (ptrace/systrap)', kind: 'guest' },
      { label: 'gVisor Sentry (Go Ring 3)', kind: 'boundary' },
      { label: 'Host Kernel (~20 syscalls)', kind: 'host' },
    ],
  },
  {
    id: 'firecracker',
    name: '3. MicroVM (KVM)',
    subtitle: 'Firecracker / Kata + VT-x / EPT',
    boundaryTag: 'Hardware Silicon Wall',
    hostSyscallSurface: '0 shared syscalls',
    syscallLatencyLabel: '~300 ns (guest)',
    syscallLatencyUs: 0.3,
    ramOverheadLabel: '~5 MiB VMM',
    ramOverheadMb: 5,
    coldStartLabel: '~125 ms',
    coldStartMs: 125,
    supportsArbitraryLinuxElf: true,
    zeroDayCompromised: false,
    zeroDayVerdict: 'CONTAINED BY VT-x / EPT',
    zeroDayMechanism:
      'Attacker only owns their disposable guest kernel; hardware VT-x non-root mode and EPT page tables block host DRAM and sibling MicroVMs.',
    accentVar: 'var(--ok)',
    softVar: 'var(--ok-soft)',
    borderVar: 'var(--ok-border)',
    layers: [
      { label: 'Guest App + Guest Linux', kind: 'guest' },
      { label: 'Hardware VT-x / EPT + VMM', kind: 'boundary' },
      { label: 'Host Kernel + KVM', kind: 'host' },
    ],
  },
  {
    id: 'wasm',
    name: '4. Wasm / WASI 0.2',
    subtitle: 'Wasmtime SFI + 4 GiB Slot + 2 GiB Guard',
    boundaryTag: 'MMU Guard + Capabilities',
    hostSyscallSurface: '0 raw syscalls',
    syscallLatencyLabel: '~80 ns (import)',
    syscallLatencyUs: 0.08,
    ramOverheadLabel: '~200 KiB',
    ramOverheadMb: 0.2,
    coldStartLabel: '~0.5 ms',
    coldStartMs: 0.5,
    supportsArbitraryLinuxElf: false,
    zeroDayCompromised: false,
    zeroDayVerdict: 'BLOCKED BY WASI / SFI',
    zeroDayMechanism:
      'Guest bytecode has zero raw syscall instructions (cannot invoke io_uring/splice); OOB pointers trap immediately on PROT_NONE 2 GiB guard pages.',
    accentVar: 'var(--purple)',
    softVar: 'var(--purple-soft)',
    borderVar: 'var(--purple-border)',
    layers: [
      { label: 'Wasm Component (AOT)', kind: 'guest' },
      { label: 'SFI 4G Slot + 2G Guard + WASI Caps', kind: 'boundary' },
      { label: 'Host Runtime + OS Kernel', kind: 'host' },
    ],
  },
];

export function IsolationBoundaryCostLab() {
  const { reducedMotion } = useSlidePlayback();
  const [workloadId, setWorkloadId] = useState<WorkloadId>('untrusted-code');
  const [zeroDayActive, setZeroDayActive] = useState(false);
  const [exploitPulse, setExploitPulse] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const workload = WORKLOADS.find((w) => w.id === workloadId) ?? WORKLOADS[0];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      if (zeroDayActive) {
        const compromised = containerRef.current.querySelector('[data-tier="container"]');
        const defended = containerRef.current.querySelectorAll('[data-defended="true"]');
        if (compromised) {
          gsap.fromTo(
            compromised,
            { x: -6 },
            {
              x: 0,
              duration: 0.42,
              ease: 'elastic.out(1.2, 0.35)',
              overwrite: 'auto',
            }
          );
        }
        if (defended.length > 0) {
          gsap.fromTo(
            defended,
            { scale: 0.98 },
            { scale: 1, duration: 0.28, stagger: 0.05, ease: 'power2.out', overwrite: 'auto' }
          );
        }
      }
    },
    { scope: containerRef, dependencies: [zeroDayActive, exploitPulse, reducedMotion] }
  );

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const cards = containerRef.current.querySelectorAll('.iso-tier-card');
      gsap.fromTo(
        cards,
        { y: 4, opacity: 0.9 },
        { y: 0, opacity: 1, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [workloadId, reducedMotion] }
  );

  const triggerZeroDay = () => {
    setZeroDayActive(true);
    setExploitPulse((p) => p + 1);
  };

  const formatRequestTime = (tier: IsolationTier) => {
    if (workload.needsArbitraryElf && !tier.supportsArbitraryLinuxElf) {
      return 'Incompatible ABI';
    }
    const syscallMs = (workload.syscallsPerReq * tier.syscallLatencyUs) / 1000;
    const totalMs = workload.computeMs + syscallMs;
    if (totalMs < 10) return `${totalMs.toFixed(2)} ms`;
    return `${totalMs.toFixed(1)} ms`;
  };

  const formatSyscallTax = (tier: IsolationTier) => {
    if (workload.needsArbitraryElf && !tier.supportsArbitraryLinuxElf) {
      return 'Needs WASI compile';
    }
    const taxMs = (workload.syscallsPerReq * tier.syscallLatencyUs) / 1000;
    if (taxMs < 0.1) return `+${Math.round(taxMs * 1000)} µs`;
    return `+${taxMs.toFixed(2)} ms`;
  };

  return (
    <CustomLab
      title="4-Tier Cloud Isolation Spectrum & Kernel Zero-Day Simulator"
      badge="Interactive Isolation Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${zeroDayActive ? 'danger-active' : 'primary'}`}
            onClick={triggerZeroDay}
          >
            <ShieldAlert size={13} />
            Inject Kernel Zero-Day (Dirty Pipe / io_uring)
          </button>
          {zeroDayActive && (
            <button
              type="button"
              className="step-btn"
              onClick={() => setZeroDayActive(false)}
            >
              <RotateCcw size={13} /> Reset
            </button>
          )}
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Workload Selector Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            padding: '0.45rem 0.7rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '0.73rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                color: 'var(--text-muted)',
              }}
            >
              Workload:
            </span>
            {WORKLOADS.map((w) => (
              <button
                key={w.id}
                type="button"
                className={`step-pill ${workloadId === w.id ? 'active' : ''}`}
                onClick={() => setWorkloadId(w.id)}
              >
                {w.shortLabel}
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
            <span className="mono" style={{ fontWeight: 600 }}>
              {workload.syscallsPerReq} syscalls/req
            </span>
            {' · '}
            {workload.description}
          </div>
        </div>

        {/* 4-Tier Comparison Grid */}
        <div className="lab-grid-4">
          {TIERS.map((tier) => {
            const isRecommended = workload.recommendedTier === tier.id;
            const isIncompatible = workload.needsArbitraryElf && !tier.supportsArbitraryLinuxElf;
            const isBreached = zeroDayActive && tier.zeroDayCompromised;
            const isDefended = zeroDayActive && !tier.zeroDayCompromised;

            const cardBorder = isBreached
              ? 'var(--danger)'
              : isDefended
              ? 'var(--ok)'
              : isRecommended
              ? tier.accentVar
              : 'var(--border)';

            const cardBg = isBreached
              ? 'var(--danger-soft)'
              : isRecommended && !zeroDayActive
              ? 'var(--bg-elevated)'
              : 'var(--bg-elevated)';

            return (
              <div
                key={tier.id}
                data-tier={tier.id}
                data-defended={isDefended ? 'true' : 'false'}
                className="iso-tier-card panel-box"
                style={{
                  padding: '0.6rem 0.7rem',
                  borderColor: cardBorder,
                  borderWidth: isBreached || isRecommended ? 2 : 1,
                  background: cardBg,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                  opacity: isIncompatible && !zeroDayActive ? 0.72 : 1,
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.3rem' }}>
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                      {tier.name}
                    </div>
                    <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      {tier.subtitle}
                    </div>
                  </div>
                  {isRecommended && !zeroDayActive && (
                    <span
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        padding: '0.12rem 0.36rem',
                        borderRadius: 'var(--radius-full)',
                        background: tier.softVar,
                        border: `1px solid ${tier.borderVar}`,
                        color: tier.accentVar,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Best Fit
                    </span>
                  )}
                  {isIncompatible && !zeroDayActive && (
                    <span
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        padding: '0.12rem 0.36rem',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-strong)',
                        color: 'var(--text-muted)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      No ELF ABI
                    </span>
                  )}
                </div>

                {/* Mini Architecture Stack */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  {tier.layers.map((layer, idx) => {
                    const isHostLayer = layer.kind === 'host';
                    const isBoundaryLayer = layer.kind === 'boundary';
                    const layerBg =
                      isBreached && (isHostLayer || isBoundaryLayer)
                        ? 'var(--danger-soft)'
                        : isDefended && isBoundaryLayer
                        ? 'var(--ok-soft)'
                        : isBoundaryLayer
                        ? tier.softVar
                        : 'var(--bg-subtle)';
                    const layerStroke =
                      isBreached && (isHostLayer || isBoundaryLayer)
                        ? 'var(--danger)'
                        : isDefended && isBoundaryLayer
                        ? 'var(--ok)'
                        : isBoundaryLayer
                        ? tier.borderVar
                        : 'var(--border)';
                    return (
                      <div
                        key={layer.label}
                        className="mono"
                        style={{
                          fontSize: '0.67rem',
                          padding: '0.22rem 0.4rem',
                          borderRadius: 'var(--radius-xs)',
                          border: `1px solid ${layerStroke}`,
                          background: layerBg,
                          color:
                            isBreached && isHostLayer
                              ? 'var(--danger)'
                              : isDefended && isBoundaryLayer
                              ? 'var(--ok)'
                              : 'var(--text)',
                          fontWeight: isBoundaryLayer || (isBreached && isHostLayer) ? 700 : 500,
                          textAlign: 'center',
                        }}
                      >
                        {idx === 1 && isDefended ? '🛡 ' : ''}
                        {idx === 2 && isBreached ? '☠ ' : ''}
                        {layer.label}
                      </div>
                    );
                  })}
                </div>

                {/* Metrics KV */}
                <div className="kv-list" style={{ gap: '0.22rem', fontSize: '0.74rem' }}>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Host Surface</span>
                    <span
                      className="mono"
                      style={{
                        fontWeight: 700,
                        color: tier.zeroDayCompromised ? 'var(--danger)' : 'var(--ok)',
                      }}
                    >
                      {tier.hostSyscallSurface}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Syscall Cost</span>
                    <span className="mono">{tier.syscallLatencyLabel}</span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>RAM / Cold Start</span>
                    <span className="mono">
                      {tier.ramOverheadLabel} · {tier.coldStartLabel}
                    </span>
                  </div>
                  <div
                    className="kv-row"
                    style={{
                      paddingTop: '0.22rem',
                      marginTop: '0.1rem',
                      borderTop: '1px dashed var(--border)',
                    }}
                  >
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                      Est. Req / Tax
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontWeight: 700,
                        color: isIncompatible
                          ? 'var(--text-muted)'
                          : tier.id === 'gvisor' && workload.syscallsPerReq >= 250
                          ? 'var(--warn)'
                          : 'var(--text)',
                      }}
                    >
                      {formatRequestTime(tier)} ({formatSyscallTax(tier)})
                    </span>
                  </div>
                </div>

                {/* Zero-Day Outcome Banner */}
                {zeroDayActive ? (
                  <div
                    style={{
                      padding: '0.35rem 0.45rem',
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${isBreached ? 'var(--danger)' : 'var(--ok)'}`,
                      background: isBreached ? 'var(--bg-elevated)' : 'var(--ok-soft)',
                      fontSize: '0.71rem',
                      lineHeight: 1.38,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.28rem',
                        fontWeight: 700,
                        color: isBreached ? 'var(--danger)' : 'var(--ok)',
                        marginBottom: '0.15rem',
                      }}
                    >
                      {isBreached ? <AlertTriangle size={12} /> : <ShieldCheck size={12} />}
                      <span>{tier.zeroDayVerdict}</span>
                    </div>
                    <div style={{ color: 'var(--text-secondary)' }}>{tier.zeroDayMechanism}</div>
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.7rem',
                      color: 'var(--text-muted)',
                      paddingTop: '0.1rem',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Layers size={11} /> {tier.boundaryTag}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                      {tier.ramOverheadMb <= 2 ? <Zap size={11} /> : <Cpu size={11} />}
                      {tier.id === 'wasm'
                        ? '81,920 RAM (21.8k VA/proc*)'
                        : `${Math.round(16384 / Math.max(tier.ramOverheadMb, 0.2)).toLocaleString()} / 16 GiB`}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Insight Banner */}
        <div
          className={`lab-banner ${zeroDayActive ? 'lab-banner--danger' : 'lab-banner--ok'}`}
          style={{ padding: '0.5rem 0.8rem', fontSize: '0.8rem' }}
        >
          {zeroDayActive ? (
            <div>
              <strong>Zero-Day Verdict (e.g., Dirty Pipe CVE-2022-0847 / io_uring UAF):</strong>{' '}
              Standard Linux Containers share the host Ring-0 kernel—any unpatched kernel syscall bug
              collapses isolation across the whole node. Moving to{' '}
              <strong>gVisor Sentry</strong> (re-implemented userspace kernel),{' '}
              <strong>Firecracker</strong> (VT-x/EPT hardware boundary), or{' '}
              <strong>WASI 0.2</strong> (zero raw syscalls + PROT_NONE MMU guard pages) stops host
              kernel compromise before Ring 0 is touched.
            </div>
          ) : (
            <div>
              <strong>Workload Guidance ({workload.label}):</strong> {workload.whyRecommended}{' '}
              <span style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                (*4-level x86-64 user VA is 128 TiB, capping a single Wasm process at 128 TiB ÷ 6 GiB ≈ 21,845
                instances [16,384 at 8 GiB]; reaching 81,920 on 16 GiB RAM requires multi-process pooling or smaller
                static memory caps.)
              </span>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
