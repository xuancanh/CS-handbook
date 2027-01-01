import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { IsolationBoundaryCostLab } from './labs/IsolationBoundaryCostLab';

function CrowdStrikeBlastRadiusSvg() {
  return (
    <svg
      viewBox="0 0 860 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a contained Ring-3 userspace segfault against a Ring-0 kernel driver out-of-bounds read causing a full OS bugcheck crash loop"
    >
      <defs>
        <marker id="csDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="csOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Ring 3 crash is contained */}
      <rect x="8" y="8" width="388" height="209" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="202" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Userspace Bug (Ring 3) → Hardware MMU Contains Blast Radius
      </text>

      <rect x="24" y="42" width="165" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="106" y="60" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">Buggy Userspace Agent</text>
      <text x="106" y="75" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">OOB read → *(0x9c)</text>
      <text x="106" y="92" textAnchor="middle" fontSize="8.1" fontWeight="650" fill="var(--danger)">OS kills PID via SIGSEGV</text>

      <rect x="215" y="42" width="165" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="297" y="60" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">Database / Web Server</text>
      <text x="297" y="75" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Separate address space</text>
      <text x="297" y="92" textAnchor="middle" fontSize="8.1" fontWeight="650" fill="var(--ok)">100% Unaffected</text>

      <line x1="24" y1="120" x2="380" y2="120" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 4" />
      <text x="202" y="135" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Hardware Privilege Wall (Ring 3 / Ring 0 + Per-Process Page Tables)
      </text>

      <rect x="24" y="146" width="356" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="202" y="165" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">OS Kernel (Ring 0) Stays Alive</text>
      <text x="202" y="182" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Handles #PF (Page Fault), kills 1 PID, logs core; SSH stays up to roll back.
      </text>

      {/* Right: Ring 0 CrowdStrike incident */}
      <rect x="412" y="8" width="440" height="209" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="632" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        CrowdStrike Falcon Incident (July 19, 2024) — Ring-0 Blast Radius
      </text>

      <rect x="428" y="42" width="188" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="522" y="59" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">Channel File 291 Update</text>
      <text x="522" y="74" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">21-field template; driver had 20</text>

      <line x1="616" y1="64" x2="646" y2="64" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#csDanger)" />

      <rect x="650" y="42" width="186" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="743" y="59" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">csagent.sys (Ring 0 Driver)</text>
      <text x="743" y="74" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">OOB read past [20] → *(0x9c)</text>

      <line x1="743" y1="86" x2="743" y2="108" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#csDanger)" />

      <rect x="428" y="112" width="408" height="92" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="632" y="131" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Shared Monolithic Ring-0 Address Space → Immediate BSOD (Bugcheck)
      </text>
      <text x="632" y="149" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        1. Kernel cannot safely recover from an unhandled Ring-0 page fault (corrupt state risk).
      </text>
      <text x="632" y="166" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        2. Driver loads early at boot → crashes BEFORE network stack can pull a fixed config!
      </text>
      <text x="632" y="185" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Result: ~8.5M Windows hosts in boot-loop (manual Safe Mode recovery)
      </text>
    </svg>
  );
}

function BpfLsmSafetySvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between unsafe C kernel modules loaded directly into Ring 0 and eBPF LSM programs mathematically verified before JIT compilation and attachment to LSM hooks"
    >
      <defs>
        <marker id="lsmArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="lsmBad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top row: Legacy C Kernel Module */}
      <rect x="8" y="8" width="844" height="74" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="20" y="25" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Legacy C Kernel Module (.ko / .sys) — Unrestricted Ring-0 Execution
      </text>

      <rect x="20" y="34" width="175" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="107" y="50" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">Raw C Binary (.ko / .sys)</text>
      <text x="107" y="63" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Arbitrary pointers &amp; loops</text>

      <line x1="195" y1="53" x2="265" y2="53" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#lsmBad)" />
      <text x="230" y="47" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--danger)">insmod</text>

      <rect x="270" y="34" width="230" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="385" y="50" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">No Memory / Termination Proof</text>
      <text x="385" y="63" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Links directly into kernel symbols</text>

      <line x1="500" y1="53" x2="565" y2="53" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#lsmBad)" />

      <rect x="570" y="34" width="268" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="704" y="50" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">1 Null / OOB Bug → Kernel Panic / BSOD</text>
      <text x="704" y="63" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Plus ABI breaks across kernel upgrades</text>

      {/* Bottom row: BPF LSM */}
      <rect x="8" y="94" width="844" height="96" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="20" y="112" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Linux BPF LSM (CONFIG_BPF_LSM, Linux 5.7+) — Verified Programmable Security Hooks
      </text>

      <rect x="20" y="122" width="150" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="95" y="139" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">BPF LSM Bytecode</text>
      <text x="95" y="153" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">SEC(&quot;lsm/bprm_check&quot;)</text>
      <text x="95" y="166" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">CO-RE portable</text>

      <line x1="170" y1="149" x2="208" y2="149" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#lsmArr)" />

      <rect x="212" y="122" width="208" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="316" y="138" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">In-Kernel eBPF Verifier</text>
      <text x="316" y="152" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Proves bounds, null-checks, types</text>
      <text x="316" y="165" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Rejects unsafe loads BEFORE Ring 0!</text>

      <line x1="420" y1="149" x2="458" y2="149" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#lsmArr)" />

      <rect x="462" y="122" width="152" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="538" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">BPF Trampoline JIT</text>
      <text x="538" y="152" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Native x86/ARM64 code</text>
      <text x="538" y="165" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">Direct call (~15 ns)</text>

      <line x1="614" y1="149" x2="652" y2="149" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#lsmArr)" />

      <rect x="656" y="122" width="182" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="747" y="138" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">Mandatory Access (MAC) Verdict</text>
      <text x="747" y="152" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">return 0 (Allow) / -EPERM</text>
      <text x="747" y="165" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Zero panics · Hot-swappable</text>
    </svg>
  );
}

function FourTierSpectrumSvg() {
  const tiers = [
    {
      title: 'Tier 1: Container',
      sub: 'namespaces + cgroups',
      x: 14,
      color: 'var(--warn)',
      soft: 'var(--warn-soft)',
      guest: 'App Process (Ring 3)',
      mid: 'seccomp + LSM Filter',
      host: 'Shared Host Linux Kernel',
      surface: '~300+ host syscalls',
      verdict: 'Weakest isolation · Fastest',
    },
    {
      title: 'Tier 2: gVisor',
      sub: 'Userspace Kernel (Go)',
      x: 226,
      color: 'var(--accent)',
      soft: 'var(--accent-soft)',
      guest: 'App (systrap / ptrace)',
      mid: 'Sentry (Go) + Gofer Proxy',
      host: 'Host Linux (~20 syscalls)',
      surface: '~20–70 host syscalls',
      verdict: 'Stronger · High syscall tax',
    },
    {
      title: 'Tier 3: Firecracker',
      sub: 'MicroVM (KVM + Rust VMM)',
      x: 438,
      color: 'var(--ok)',
      soft: 'var(--ok-soft)',
      guest: 'App + Tiny Guest Kernel',
      mid: 'Hardware VT-x / EPT Wall',
      host: 'Host Linux + KVM + virtio',
      surface: '0 shared guest syscalls',
      verdict: 'Hardware wall · Full Linux ABI',
    },
    {
      title: 'Tier 4: WASI 0.2',
      sub: 'Wasmtime SFI Sandbox',
      x: 650,
      color: 'var(--purple)',
      soft: 'var(--purple-soft)',
      guest: 'Wasm Component (AOT)',
      mid: '4 GiB Slot + 2 GiB Guard',
      host: 'Host Runtime + OS Kernel',
      surface: '0 raw syscalls (Caps only)',
      verdict: '0.5 ms boot · 200 KiB RAM',
    },
  ];

  return (
    <svg
      viewBox="0 0 860 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Four-tier cloud isolation spectrum comparing Linux Containers, gVisor Sentry userspace kernel, Firecracker MicroVMs, and WebAssembly WASI 0.2 SFI sandboxes"
    >
      {/* Spectrum arrow at top */}
      <text x="16" y="18" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        ← Shared Host Kernel (Higher Attack Surface)
      </text>
      <text x="844" y="18" textAnchor="end" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        Narrowest Surface / Capability-Based (SFI &amp; Hardware Walls) →
      </text>

      {tiers.map((t) => (
        <g key={t.title}>
          <rect
            x={t.x}
            y="28"
            width="196"
            height="190"
            rx="8"
            fill="var(--bg-subtle)"
            stroke={t.color}
            strokeWidth="1.5"
          />
          <text x={t.x + 98} y="47" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={t.color}>
            {t.title}
          </text>
          <text x={t.x + 98} y="60" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {t.sub}
          </text>

          {/* Guest box */}
          <rect x={t.x + 12} y="69" width="172" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x={t.x + 98} y="88" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--text)">
            {t.guest}
          </text>

          {/* Trust boundary bar */}
          <rect x={t.x + 12} y="106" width="172" height="32" rx="5" fill={t.soft} stroke={t.color} strokeWidth="1.5" />
          <text x={t.x + 98} y="121" textAnchor="middle" fontSize="7.1" fontWeight="700" fill={t.color}>
            ISOLATION BOUNDARY
          </text>
          <text x={t.x + 98} y="133" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--text)">
            {t.mid}
          </text>

          {/* Host box */}
          <rect x={t.x + 12} y="145" width="172" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x={t.x + 98} y="163" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
            {t.host}
          </text>

          {/* Footer badges */}
          <text x={t.x + 98} y="191" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill={t.color}>
            {t.surface}
          </text>
          <text x={t.x + 98} y="207" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
            {t.verdict}
          </text>
        </g>
      ))}
    </svg>
  );
}

function WasmGuardPageSvg() {
  return (
    <svg
      viewBox="0 0 860 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="WebAssembly SFI 64-bit virtual address reservation showing 64 MiB active linear memory followed by multi-gigabyte PROT_NONE hardware guard pages catching out-of-bounds loads via the CPU MMU with zero branch instructions"
    >
      <defs>
        <marker id="wasmOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="wasmBad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="844" height="186" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="22" y="27" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Zero-Branch Bounds Checking: 4 GiB Wasm32 Slot + 2 GiB PROT_NONE Guard (6 GiB VA Reservation)
      </text>
      <text x="22" y="42" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x86-64 load: MOV EAX, [R15 + RDI + disp32]  (u32 RDI &lt; 4 GiB, signed disp32 &lt; 2 GiB ⇒ elide check when offset + width ≤ 2 GiB guard)
      </text>

      {/* Virtual memory bar */}
      <rect x="24" y="62" width="160" height="58" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="104" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">Active Linear Memory</text>
      <text x="104" y="97" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">0 .. 64 MiB (4 GiB slot)</text>
      <text x="104" y="111" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">PROT_READ | PROT_WRITE</text>

      <rect x="188" y="62" width="490" height="58" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="433" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Hardware MMU Guard Region (64 MiB .. 6 GiB Virtual, 0 Bytes Physical RAM!)
      </text>
      <text x="433" y="97" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Unmapped slot (64 MiB..4 GiB) + 2 GiB trailing guard → mmap(..., PROT_NONE, MAP_NORESERVE)
      </text>
      <text x="433" y="111" textAnchor="middle" fontSize="7.4" fill="var(--danger)">
        u32 idx + signed disp32 (&lt; 2 GiB) + ≤16 B v128 load stays &lt; 6 GiB → #PF traps cleanly to Wasm Trap!
      </text>

      <rect x="684" y="62" width="152" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="760" y="82" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">Sibling Wasm / Host Heap</text>
      <text x="760" y="97" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">≥ R15 + 6 GiB</text>
      <text x="760" y="111" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--ok)">Mathematically Unreachable</text>

      {/* Arrows for worked examples */}
      <line x1="104" y1="152" x2="104" y2="124" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#wasmOk)" />
      <text x="104" y="167" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        idx = 0x0010_0000 (1 MiB)
      </text>
      <text x="104" y="180" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        1 CPU load, 0 compare branches!
      </text>

      <line x1="433" y1="152" x2="433" y2="124" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#wasmBad)" />
      <text x="433" y="167" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Malicious idx = 0xFFFF_F000 + offset 0x0010_0000 (~4.001 GiB)
      </text>
      <text x="433" y="180" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Lands inside PROT_NONE guard → instant hardware trap, sibling tenant memory untouched!
      </text>
    </svg>
  );
}

const RUST_FOR_LINUX_CODE = `// Simplified Rust-for-Linux driver boundary vs. C kernel OOB hazards
use kernel::prelude::*;
use kernel::sync::Mutex;

struct ChannelConfig {
    // Fixed-size array length is encoded in the type system!
    fields: [u64; 20],
}

impl ChannelConfig {
    fn read_field(&self, index: usize) -> Result<u64> {
        // Safe slice indexing: returns Option<&u64>, NEVER reads past end!
        let val = self.fields.get(index).ok_or(EINVAL)?;
        Ok(*val)
    }
}

struct SafeSensorDevice {
    // Mutex<T> binds the lock directly to the protected data!
    // Impossible to access \`config\` without holding the lock.
    config: Mutex<ChannelConfig>,
}

impl Drop for SafeSensorDevice {
    fn drop(&mut self) {
        // RAII guarantees deterministic cleanup on every error path (no UAF/leaks).
        pr_info!("Sensor cleanly unregistered without dangling pointers\\n");
    }
}`;

export const kernelSafetyAndSandboxingTopic: Topic = {
  id: 'kernel-safety-and-sandboxing',
  number: '12.1',
  title: 'Kernel Extension Safety, BPF LSM & 4-Tier Cloud Sandboxing',
  summary:
    'Why monolithic Ring-0 bugs cause global outages (CrowdStrike postmortem), how BPF LSM, Rust-for-Linux, and Landlock shrink kernel blast radius, and the 4-tier cloud isolation spectrum from Containers to gVisor, Firecracker, and WASI 0.2.',
  status: 'ready',
  sections: [
    {
      id: 'ring0-blast-radius-extensibility',
      number: '12.1.1',
      title: 'Ring-0 Blast Radius, BPF LSM, Rust-for-Linux & Landlock',
      depth: 'concept',
      summary:
        'Dissecting why Ring-0 extensibility broke 8.5 million machines in July 2024, and how eBPF verification, Rust memory safety, and unprivileged Landlock/seccomp-unotify isolate fault domains.',
      prerequisites: [
        'Chapter 1 (Ring 3 vs. Ring 0 privilege separation)',
        'Chapter 6 (VFS & Linux Security Modules)',
        'Chapter 11 (eBPF Verifier & JIT)',
      ],
      terms: [
        'Ring-0 Blast Radius',
        'BSOD (Bugcheck)',
        'EDR (Endpoint Detection & Response)',
        'BPF LSM',
        'Rust-for-Linux',
        'Landlock LSM',
        'seccomp-unotify',
      ],
      slides: [
        {
          id: 'slide-crowdstrike-ring0-blast-radius',
          title: 'Ring-0 Blast Radius: The CrowdStrike Falcon Postmortem',
          subtitle: 'Why running dynamic parsers inside monolithic Ring 0 turns one OOB (out-of-bounds) read into a global outage',
          tag: 'Concept · Fault Isolation',
          fragments: 3,
          takeaway:
            'Monolithic kernels share one hardware address space across all drivers: a single out-of-bounds read in Ring 0 crashes the entire host, whereas Ring-3 faults kill only one process.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CrowdStrikeBlastRadiusSvg />
              <div className="lab-grid-3" style={{ fontSize: '0.79rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.7rem', borderLeft: '3px solid var(--danger)' }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>1. Dynamic Logic in Ring 0</div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      <strong>EDR (Endpoint Detection &amp; Response)</strong> security agents traditionally ship as privileged kernel drivers (<code>csagent.sys</code>) to intercept syscalls and block tampering.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.7rem', borderLeft: '3px solid var(--warn)' }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>2. Zero Intra-Kernel Isolation</div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      On July 19, 2024, the <strong>IPC (Inter-Process Communication)</strong> Template Type defined 21 input parameter fields, whereas <code>csagent.sys</code> supplied only 20 input values. When Channel File 291 activated non-wildcard matching on field 21, the driver read <strong>OOB (out-of-bounds)</strong> past the 20-element array and dereferenced invalid low address <code>0x000000000000009c</code>—forcing an immediate Windows <strong>BSOD (Bugcheck)</strong>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.7rem', borderLeft: '3px solid var(--accent)' }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>3. Boot-Loop Recovery Cliff</div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Because the driver initialized before networking came up, ~8.5 million hosts crashed on every reboot—blocking automated cloud rollback and requiring manual recovery.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1 we established that the CPU hardware privilege boundary (<strong>Ring 3</strong> user mode vs. <strong>Ring 0</strong> kernel mode) protects the operating system and sibling processes from application bugs. If a userspace service dereferences a bad pointer, the CPU MMU raises a page fault (<code>#PF</code>), the kernel delivers <code>SIGSEGV</code> (or an access violation on Windows), terminates that single process, and every other service on the host continues undisturbed.
              </p>
              <p>
                Inside a <strong>monolithic kernel</strong> (Linux, Windows NT), however, there is no hardware address-space boundary between the core kernel and loadable drivers. All kernel code runs in the same Ring-0 privilege domain. When a kernel-mode driver hits an unhandled invalid memory access, the OS cannot safely keep running because corrupted kernel state could silently destroy filesystems or leak cross-tenant memory—so the kernel intentionally halts via a <strong>Kernel Panic</strong> (Linux) or <strong>Blue Screen of Death / Bugcheck</strong> (Windows).
              </p>
              <Callout kind="pitfall" title="CrowdStrike July 19, 2024 — Structural Takeaway">
                The root architectural lesson was not merely a missing bounds check in one parser—it was coupling rapidly pushed dynamic threat-detection data directly into an unverified C/C++ Ring-0 kernel driver loaded at boot time. Modern OS architecture responds with three defenses: (1) verified sandboxes inside the kernel (<strong>eBPF / BPF LSM</strong>), (2) memory-safe driver languages (<strong>Rust-for-Linux</strong>), and (3) pushing security parsing out to Ring-3 user mode while keeping only minimal event hooks in Ring 0.
              </Callout>
            </>
          ),
          terms: ['Ring-0 Blast Radius', 'BSOD (Bugcheck)', 'EDR (Endpoint Detection & Response)'],
          references: [
            {
              label: 'CrowdStrike Falcon Content Update for Windows Hosts — External Technical Root Cause Analysis (Channel File 291)',
              authors: 'CrowdStrike',
              year: 2024,
              note: 'Detailed postmortem of the IPC Template Type (21 fields) vs. csagent.sys (20 supplied values) mismatch causing an OOB read past the 20-element array.',
            },
          ],
        },
        {
          id: 'slide-bpf-lsm-safe-extensibility',
          title: 'Safe Kernel Extensibility: eBPF Verifier + BPF LSM',
          subtitle: 'Replacing crash-prone C kernel modules with mathematically verified Mandatory Access Control hooks',
          tag: 'Concept · Kernel Safety',
          fragments: 3,
          takeaway:
            'BPF LSM combines Chapter 6’s LSM security hooks with Chapter 11’s eBPF Verifier—letting fleets deploy dynamic Ring-0 security policy with static memory-safety and termination proofs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <BpfLsmSafetySvg />
              <div className="lab-grid-3" style={{ fontSize: '0.79rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--accent)' }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>What Is BPF LSM?</div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Added in Linux 5.7 (<code>CONFIG_BPF_LSM</code>), <strong>BPF LSM</strong> exposes every Linux Security Module hook (<code>file_open</code>, <code>bprm_check_security</code>, <code>socket_connect</code>) to <strong>eBPF (Extended Berkeley Packet Filter)</strong> programs—sandboxed kernel bytecode compiled by the kernel&rsquo;s <strong>JIT (Just-In-Time)</strong> compiler—that can actively <em>block</em> operations (returning <code>-EPERM</code>), not just observe them.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--ok)' }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>Static Proof Before Load</div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Before a single instruction enters Ring 0, the <strong>eBPF Verifier</strong> symbolically proves every pointer is non-null and within bounds, stack depth is bounded, and all loops terminate. An OOB read like Channel File 291 is rejected at load time!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--purple)' }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>Zero-Downtime Fleet Updates</div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Combined with <strong>BTF (BPF Type Format)</strong> and <strong>CO-RE (Compile Once &ndash; Run Everywhere)</strong>, one compiled policy binary runs safely across Linux 5.15&ndash;6.12 kernels regardless of kernel <strong>ABI (Application Binary Interface)</strong> struct shifts and updates rules atomically via BPF maps—no module recompilation or reboot.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before <strong>BPF LSM</strong>, enforcing custom runtime security policies inside Linux required either writing static policy languages for SELinux/AppArmor (rigid, hard to express stateful container-aware rules) or shipping out-of-tree C kernel modules (<code>.ko</code>) that hooked syscall tables—bringing the exact same Ring-0 crash and kernel-upgrade breakage risk seen in Windows drivers.
              </p>
              <p>
                With <code>CONFIG_BPF_LSM</code> enabled (and <code>lsm=...,bpf</code> on the kernel command line), security tools such as <strong>Cilium Tetragon</strong> and <strong>KRSI</strong> (Kernel Runtime Security Instrumentation, originally developed at Google) attach verified eBPF programs directly to LSM hooks via low-overhead <strong>BPF trampolines</strong> (~15 ns per hook invocation). Crucially, unlike asynchronous userspace EDRs that only alert <em>after</em> a malicious <code>execve()</code> or <code>ptrace()</code> has already succeeded, BPF LSM evaluates synchronously inside the kernel hook and can deny the operation or terminate the offending process with <code>SIGKILL</code> before the exploit completes.
              </p>
              <Callout kind="invariant" title="Extensibility Without Surrendering Fault Isolation">
                eBPF shifts kernel extensibility from <em>&ldquo;trust every byte of vendor C code in Ring 0&rdquo;</em> to <em>&ldquo;verify safety invariants statically before execution.&rdquo;</em> Even if a dynamically pushed policy map contains malformed entries, the verified BPF bytecode must explicitly bounds-check every map lookup before dereferencing it.
              </Callout>
            </>
          ),
          terms: ['BPF LSM', 'CO-RE', 'BPF Trampoline'],
          references: [
            {
              label: 'Linux Kernel Documentation — LSM BPF Programs (Documentation/bpf/prog_lsm.rst)',
              authors: 'KP Singh et al. (Linux Kernel)',
              year: 2020,
              note: 'Introduced in Linux 5.7 for programmable, verified Mandatory Access Control.',
            },
          ],
        },
        {
          id: 'slide-rust-for-linux-and-edr-shift',
          title: 'Memory-Safe Drivers (Rust-for-Linux) & User-Mode EDR',
          subtitle: 'Eliminating spatial/temporal memory bugs at compile time when full drivers must still run in Ring 0',
          tag: 'Concept · Memory Safety',
          takeaway:
            'eBPF handles bounded policy and telemetry; for full device drivers that must remain in Ring 0, Rust-for-Linux enforces bounds, ownership, and lock discipline at compile time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <CodeWalkthrough
                title="Rust-for-Linux Driver Safety vs. Classic C Kernel Hazards"
                filename="drivers/misc/safe_sensor.rs"
                language="rust"
                code={RUST_FOR_LINUX_CODE}
                steps={[
                  {
                    title: '1. Bounds Checked by Construction',
                    lines: [5, 6, 7, 11, 12, 13, 14],
                    tag: 'Spatial Safety',
                    explanation:
                      'Using .get(index) on a fixed-size [u64; 20] slice forces explicit handling of out-of-bounds indices (returning -EINVAL) instead of dereferencing arbitrary Ring-0 memory.',
                  },
                  {
                    title: '2. Lock-Data Coupling (Mutex<T>)',
                    lines: [18, 19, 20, 21],
                    tag: 'Data-Race Freedom',
                    explanation:
                      'In C kernels, locks and the structs they protect are separate variables—forgetting mutex_lock() compiles silently. Rust Mutex<T> makes accessing T impossible without holding the lock guard.',
                  },
                  {
                    title: '3. Deterministic Cleanup via Drop (RAII)',
                    lines: [24, 25, 26, 27, 28],
                    tag: 'Temporal Safety',
                    explanation:
                      'Use-after-free (UAF) and double-free bugs dominate Linux CVE counts (~60–70% of memory-safety CVEs). RAII (Resource Acquisition Is Initialization—tying resource cleanup to object lifetime) + Drop ensures every allocation and device registration unwinds cleanly on error paths.',
                  },
                ]}
              />
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.78rem', padding: '0.45rem 0.75rem' }}>
                <strong>Industry &amp; Research Shift (2020–2026):</strong> Linux merged <strong>Rust-for-Linux</strong> in <strong>6.1</strong> (wrapping the kernel&rsquo;s C <strong>FFI — Foreign Function Interface</strong>), Microsoft is moving EDR parsers out of Ring 0, and research explores intralingual/<strong>SFI (Software Fault Isolation — in-process memory/control-flow sandboxing)</strong> kernels: <strong>Theseus</strong> (OSDI 2020), <strong>KFlex</strong> (SOSP 2024), and <strong>Asterinas Framekernel</strong> (ATC 2025).
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                eBPF is intentionally restricted (Turing-incomplete for arbitrary loops, limited stack, no arbitrary hardware MMIO register drivers). Therefore, real hardware device drivers—NVMe controllers, GPU schedulers, network cards, and Android&rsquo;s Binder IPC driver—must still run natively in Ring 0. Historically, ~60–70% of high-severity OS kernel vulnerabilities in both Linux and Windows have been memory-safety bugs in C/C++: out-of-bounds reads/writes, use-after-free (UAF), and data races.
              </p>
              <p>
                <strong>Rust-for-Linux</strong> (mainlined starting in Linux 6.1) introduces safe Rust abstractions wrapping the kernel&rsquo;s C FFI (Foreign Function Interface) boundaries. Unsafe pointer manipulation is quarantined inside a small, audited <code>kernel</code> crate, while individual drivers are written in safe Rust where the borrow checker proves temporal and spatial memory safety at compile time with zero garbage-collector pauses. Beyond Linux, <strong>Theseus</strong> (OSDI 2020) enforces OS state &amp; live cell replacement via Rust lifetimes, <strong>Asterinas Framekernel</strong> (USENIX ATC 2025) isolates all <code>unsafe</code> hardware primitives inside a tiny <code>ostd</code> framework while keeping all OS services in safe Rust, and <strong>KFlex</strong> (SOSP 2024) pairs lightweight SFI with safe heap abstractions for kernel extensions beyond eBPF&rsquo;s verifier limits.
              </p>
              <Callout kind="production" title="Post-CrowdStrike OS Vendor Convergence">
                Both major ecosystems are converging on the same principle: keep Ring 0 minimal and memory-safe. Apple deprecated legacy third-party macOS Kernel Extensions (<code>kext</code>s) in favor of userspace <strong>System Extensions / Endpoint Security Framework</strong>; Linux standardized on <strong>eBPF / BPF LSM</strong> + <strong>Rust-for-Linux</strong>; and Microsoft is migrating Windows security vendors away from Ring-0 kernel drivers toward user-mode telemetry hooks and hardened Ring-3 security services.
              </Callout>
            </>
          ),
          terms: ['Rust-for-Linux', 'FFI Boundary', 'RAII', 'System Extensions', 'Theseus', 'Asterinas Framekernel', 'KFlex'],
          references: [
            {
              label: 'Rust for Linux — Kernel Documentation (Documentation/rust/)',
              authors: 'Miguel Ojeda, Alex Gaynor, Wedson Almeida Filho et al.',
              year: 2022,
              note: 'Initial Rust infrastructure merged in Linux 6.1; expanded to production drivers in Linux 6.8–6.12.',
            },
            {
              label: 'Theseus (OSDI 2020), KFlex (SOSP 2024) & Asterinas Framekernel (USENIX ATC 2025)',
              authors: 'Boos et al. / Dwivedi et al. / Tian et al.',
              year: 2025,
              note: 'Intralingual Rust OS design, SFI kernel extensions, and Framekernel unsafe-TCB minimization.',
            },
            {
              label: 'Windows Resiliency Initiative & Endpoint Security Platform Architecture',
              authors: 'Microsoft Security / Windows Engineering',
              year: 2024,
              note: 'Post-July 2024 initiative moving security products out of Ring-0 kernel mode.',
            },
          ],
        },
        {
          id: 'slide-landlock-seccomp-unotify',
          title: 'Unprivileged Self-Sandboxing: Landlock & seccomp-unotify',
          subtitle: 'How an ordinary non-root process locks down its own filesystem and delegates sensitive syscalls',
          tag: 'Concept · Least Privilege',
          takeaway:
            'Landlock lets any unprivileged process permanently restrict its own filesystem/network capabilities without root; seccomp-unotify delegates policy decisions to a userspace supervisor—beware pointer TOCTOU!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Unprivileged Self-Sandboxing Lifecycle with Linux Landlock LSM (Linux 5.13+)"
                actors={[
                  { id: 'app', label: 'Worker Process', sublabel: 'Unprivileged UID 1000' },
                  { id: 'kernel', label: 'Linux Kernel', sublabel: 'Landlock LSM' },
                  { id: 'vfs', label: 'VFS / Inodes', sublabel: '/var/data vs /etc' },
                ]}
                steps={[
                  {
                    from: 'app',
                    to: 'kernel',
                    label: 'landlock_create_ruleset(FS_READ | FS_WRITE | NET_TCP)',
                    detail:
                      'App declares which classes of access it intends to restrict (filesystem paths and, since Linux 6.7, TCP bind/connect ports). Requires zero root privileges!',
                    cost: '~1 µs',
                  },
                  {
                    from: 'app',
                    to: 'kernel',
                    label: 'landlock_add_rule(ruleset_fd, path_fd="/var/data", READ_ONLY)',
                    detail:
                      'App attaches an explicit allowlist rule tied to an open directory file descriptor (O_PATH — path-only descriptor without opening file contents)—immune to symlink path-string races.',
                  },
                  {
                    from: 'app',
                    to: 'kernel',
                    label: 'prctl(PR_SET_NO_NEW_PRIVS) + landlock_restrict_self(ruleset_fd)',
                    detail:
                      'Process irrevocably seals itself and all future children into this Landlock domain. Rulesets are stackable (monotonic): children can only tighten, never widen permissions.',
                    cost: 'Irrevocable',
                  },
                  {
                    from: 'app',
                    to: 'vfs',
                    label: 'open("/var/data/input.json", O_RDONLY) → fd 4',
                    detail:
                      'Landlock LSM hook inspects the file hierarchy against the process ruleset stack; /var/data is explicitly allowed for read-only access.',
                    kind: 'return',
                  },
                  {
                    from: 'app',
                    to: 'vfs',
                    label: 'Compromised parser calls open("/etc/shadow", O_RDONLY) → -EACCES!',
                    detail:
                      'Even if a memory bug gives an attacker shellcode execution inside the worker, the kernel Landlock LSM rejects every path outside /var/data before opening the inode.',
                    kind: 'fault',
                  },
                ]}
              />
              <div className="lab-grid-2" style={{ fontSize: '0.76rem' }}>
                <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--ok)' }}>
                  <strong>Landlock LSM (Linux 5.13+):</strong> Unprivileged, path-aware access control via open <code>O_PATH</code> (path-only) FDs—used by Chrome, OpenSSH, and systemd without <code>CAP_SYS_ADMIN</code> (broad root-equivalent capability) or mount namespaces.
                </div>
                <div className="panel-box" style={{ padding: '0.45rem 0.65rem', borderLeft: '3px solid var(--warn)' }}>
                  <strong><code>seccomp-unotify</code> Pointer TOCTOU (Time-of-Check to Time-of-Use race):</strong> Traps syscalls to a Ring-3 supervisor. Never inspect pointer strings and resume via <code>FLAG_CONTINUE</code> (sibling threads mutate RAM mid-race!); instead emulate and inject FDs via <code>SECCOMP_IOCTL_NOTIF_ADDFD</code>.
                </div>
              </div>
              <table className="state-trace-table" style={{ fontSize: '0.72rem' }}>
                <thead>
                  <tr>
                    <th>Mechanism (12.1.1)</th>
                    <th>Privilege</th>
                    <th>Inspection Scope</th>
                    <th>When to Choose (Decision Matrix)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: 700, color: 'var(--accent)' }}>BPF LSM</td>
                    <td className="mono">CAP_BPF (eBPF cap) + LSM</td>
                    <td>Kernel objects (dentry/task)</td>
                    <td>Fleet-wide dynamic MAC policy &amp; runtime EDR enforcement (<code>-EPERM</code> / <code>SIGKILL</code>)</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700, color: 'var(--ok)' }}>Rust-for-Linux</td>
                    <td className="mono">Ring-0 build</td>
                    <td>Full MMIO/DMA drivers</td>
                    <td>Hardware device drivers (NVMe, GPU, Binder) needing Ring-0 speed + memory safety</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700, color: 'var(--teal)' }}>Landlock LSM</td>
                    <td className="mono">Unprivileged</td>
                    <td>VFS paths + TCP bind/connect</td>
                    <td>App self-sandboxing (workers, renderers, parsers) with zero root</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700, color: 'var(--warn)' }}>seccomp-BPF / unotify</td>
                    <td className="mono">NO_NEW_PRIVS</td>
                    <td>Syscall nr + scalar args</td>
                    <td>Container syscall allowlisting; use <code>ADDFD</code> (never <code>FLAG_CONTINUE</code>) for emulation</td>
                  </tr>
                </tbody>
              </table>
              <div className="panel-box mono" style={{ padding: '0.38rem 0.65rem', background: 'var(--bg-subtle)', fontSize: '0.71rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text)' }}>12.1 CLI Verification:</strong>{' '}
                <code>cat /sys/kernel/security/lsm</code> · <code>bpftool prog list</code> ·{' '}
                <code>grep Seccomp /proc/&lt;pid&gt;/status</code> · <code>sysctl kernel.io_uring_disabled</code>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Traditional Linux isolation primitives had an awkward usability gap: setting up <code>chroot</code>, mount namespaces, or SELinux policies required root (<code>CAP_SYS_ADMIN</code>), while unprivileged <code>seccomp-bpf</code> filters could only inspect raw integer syscall arguments—not filesystem path strings pointed to in user memory. As a result, ordinary programs (a PDF renderer, a compiler worker, or an OpenSSH worker process) could not easily drop ambient access to <code>~/.ssh</code> or <code>/etc</code> on their own.
              </p>
              <p>
                <strong>Landlock LSM</strong> (merged in Linux 5.13 by Mickaël Salaün) closes this gap cleanly: any unprivileged process can create a ruleset, add allowed directory file descriptors (or TCP ports in ABI v4+), call <code>prctl(PR_SET_NO_NEW_PRIVS, 1)</code>, and invoke <code>landlock_restrict_self()</code>. Because Landlock hooks into the kernel&rsquo;s VFS dentry/inode traversal directly, it is both path-aware and race-free.
              </p>
              <Callout kind="pitfall" title="seccomp-unotify Pointer TOCTOU Warning">
                With <code>SECCOMP_RET_USER_NOTIF</code>, a supervisor process receives a notification when a target thread calls a trapped syscall, inspects the arguments, and either emulates the action itself (returning an fd via <code>SECCOMP_IOCTL_NOTIF_ADDFD</code>) or tells the kernel to continue (<code>SECCOMP_USER_NOTIF_FLAG_CONTINUE</code>). Never use <code>FLAG_CONTINUE</code> after reading a pathname from the target&rsquo;s memory via <code>process_vm_readv</code>: a malicious sibling thread in the target process can overwrite that buffer between the supervisor&rsquo;s check and the kernel&rsquo;s execution! Safe supervisors always perform the operation on the target&rsquo;s behalf and inject the resulting file descriptor atomically.
              </Callout>
            </>
          ),
          terms: ['Landlock LSM', 'seccomp-unotify', 'PR_SET_NO_NEW_PRIVS', 'TOCTOU'],
          references: [
            {
              label: 'Linux Kernel Documentation — Landlock: unprivileged access control (Documentation/userspace-api/landlock.rst)',
              authors: 'Mickaël Salaün (Linux Kernel)',
              year: 2021,
              note: 'Merged in Linux 5.13; TCP network rules added in Linux 6.7.',
            },
            {
              label: 'seccomp_unotify(2) — Linux Programmer’s Manual',
              authors: 'Tycho Andersen, Michael Kerrisk',
              year: 2020,
              note: 'Documents SECCOMP_RET_USER_NOTIF, ADDFD fd injection, and TOCTOU caveats.',
            },
          ],
        },
        {
          id: 'slide-check-kernel-extensibility',
          title: 'Retrieval Check: Ring-0 Blast Radius & Safe Extensibility',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check · 12.1.1',
          visual: (
            <CheckQuestion
              scenario="Your security platform team maintains 50,000 production Linux 6.6 hosts and wants to push hourly dynamic policy rules that synchronously block unauthorized binary executions and sensitive file reads without risking a fleet-wide kernel panic."
              prompt="Which architecture provides synchronous in-kernel enforcement while mathematically preventing Ring-0 out-of-bounds crash loops?"
              options={[
                {
                  id: 'a',
                  label: 'Out-of-tree C kernel module (.ko) parsing hourly rule files in Ring 0',
                  detail: 'Direct syscall-table hooks inside a compiled C module.',
                },
                {
                  id: 'b',
                  label: 'BPF LSM program verified at load time + atomic BPF map policy updates',
                  detail: 'CONFIG_BPF_LSM hooks returning -EPERM with Verifier bounds proofs.',
                },
                {
                  id: 'c',
                  label: 'seccomp-unotify with SECCOMP_USER_NOTIF_FLAG_CONTINUE on file path strings',
                  detail: 'Userspace daemon reads pointer buffers and resumes target syscalls.',
                },
                {
                  id: 'd',
                  label: 'Userspace auditd log tailer sending SIGKILL asynchronously',
                  detail: 'Reads /var/log/audit after syscalls return to user mode.',
                },
              ]}
              correctId="b"
              explanation="BPF LSM (Option B) runs synchronously inside kernel LSM hooks (blocking unauthorized execve/open before completion via -EPERM), while the in-kernel eBPF Verifier mathematically enforces bounds checks, null safety, and bounded execution—eliminating the C Ring-0 crash-loop blast radius of Option A. Option C suffers from classic multithreaded pointer TOCTOU races if using FLAG_CONTINUE, and Option D is asynchronous (reactive after the exploit already ran)."
            />
          ),
          notes: (
            <p>
              Notice how the four options represent the real historical evolution of endpoint security engineering: Option A is the legacy Ring-0 driver model (high enforcement power, catastrophic blast radius); Option D is asynchronous Ring-3 auditing (safe from panics, too slow to prevent execution); Option C illustrates the subtle <code>seccomp-unotify</code> TOCTOU trap; and Option B (<strong>BPF LSM</strong>) hits the modern sweet spot of synchronous Ring-0 enforcement with static load-time safety verification.
            </p>
          ),
        },
      ],
    },
    {
      id: 'four-tier-cloud-isolation-spectrum',
      number: '12.1.2',
      title: 'The 4-Tier Cloud Isolation Spectrum: Containers, gVisor, Firecracker & WASI',
      depth: 'sota',
      summary:
        'Quantitative and architectural trade-offs across Linux Containers, userspace kernels (gVisor), hardware MicroVMs (Firecracker/Kata), and Software Fault Isolation (WebAssembly / WASI 0.2).',
      prerequisites: [
        'Chapters 9 & 10 (Namespaces, cgroups, seccomp, KVM, VT-x/EPT)',
        'Section 12.1.1 (Ring-0 Blast Radius)',
      ],
      terms: [
        'gVisor Sentry',
        'Gofer',
        'Firecracker MicroVM',
        'Software Fault Isolation (SFI)',
        'WebAssembly (Wasm) Linear Memory',
        '4 GiB Slot + 2 GiB Guard Pages',
        'WASI 0.2 Component Model',
      ],
      slides: [
        {
          id: 'slide-4tier-isolation-spectrum',
          title: 'The 4-Tier Cloud Isolation Spectrum',
          subtitle: 'Every isolation tier trades syscall attack surface against startup latency, memory overhead, and Linux ABI fidelity',
          tag: 'SOTA · Isolation Spectrum',
          fragments: 3,
          takeaway:
            'Strong multi-tenant isolation requires inserting a hardened boundary between untrusted code and the shared host kernel: a userspace kernel (gVisor), hardware VT-x/EPT (Firecracker), or MMU-guarded SFI (WASI 0.2).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <FourTierSpectrumSvg />
              <div className="lab-grid-3" style={{ fontSize: '0.78rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderLeft: '3px solid var(--accent)' }}>
                    <strong>gVisor (Userspace Kernel):</strong> Intercepts guest syscalls (via <code>systrap</code>/<code>ptrace</code>/KVM) and re-implements Linux in memory-safe Go (<strong>Sentry</strong>) with a separate file-proxy process (<strong>Gofer</strong>)—shrinking host kernel exposure to ~20–70 filtered syscalls.
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderLeft: '3px solid var(--ok)' }}>
                    <strong>Firecracker / Kata (MicroVM):</strong> Gives each workload its own minimal guest Linux kernel behind Intel VT-x / AMD-V &amp; <strong>EPT (Extended Page Tables)</strong> hardware walls, backed by a ~50k-LoC Rust <strong>VMM (Virtual Machine Monitor)</strong> exposing only 4 minimal <code>virtio</code> devices (~125 ms cold boot, ~5 MiB overhead).
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderLeft: '3px solid var(--purple)' }}>
                    <strong>WebAssembly / WASI 0.2 (WebAssembly System Interface):</strong> Compiles portable bytecode to native CPU instructions bounded by <strong>SFI (Software Fault Isolation)</strong> and explicit capability imports—achieving ~0.5 ms cold start and ~200 KiB memory footprint!
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                As we saw in Chapter 9, a standard <strong>Linux Container</strong> is not a hardware security boundary: it is a set of Linux processes isolated by <code>namespaces</code> (visibility), <code>cgroups</code> (resource accounting), and <code>seccomp-bpf</code> (syscall filtering), all sharing the exact same Ring-0 host kernel. Even with Docker&rsquo;s default seccomp profile blocking ~44 syscalls, ~260–300+ complex kernel syscalls remain reachable—including high-CVE subsystems like <code>io_uring</code>, netfilter, and overlay/pipe page-cache paths. To close <code>io_uring</code> zero-day exposure globally without fragile per-pod filters, Linux 6.6+ added <code>sysctl kernel.io_uring_disabled</code> (<code>1</code> disables unprivileged <code>io_uring</code>; <code>2</code> disables it system-wide).
              </p>
              <p>
                Cloud providers running hostile or untrusted multi-tenant code therefore choose among three stronger tiers:
              </p>
              <ul>
                <li>
                  <strong>gVisor (Google):</strong> Replaces direct host kernel access with an unprivileged userspace kernel written in Go (<code>Sentry</code>) plus a sandboxed filesystem proxy (<code>Gofer</code>). Works even inside cloud VMs that lack nested hardware virtualization (no nested VT-x required!), at the cost of ~3–8 µs per intercepted syscall and higher I/O metadata overhead.
                </li>
                <li>
                  <strong>Firecracker (AWS, NSDI 2020) &amp; Kata Containers:</strong> Strips away legacy QEMU emulation (no BIOS, PCI bus, USB, or VGA—over 1M+ LoC deleted) down to a minimal Rust VMM on Linux KVM. Full Linux binary compatibility with true silicon-enforced isolation, booting a guest kernel in ~125 ms (or &lt;5 ms via snapshot restore).
                </li>
                <li>
                  <strong>WebAssembly + WASI 0.2 (Wasmtime / Lucet / Spin):</strong> Drops the Linux ELF ABI altogether in favor of a mathematically constrained bytecode ISA and typed capability interfaces—unlocking sub-millisecond instantiation and thousands of tenants per host process.
                </li>
              </ul>
            </>
          ),
          terms: ['gVisor Sentry', 'Gofer', 'Firecracker MicroVM', 'WASI 0.2 Component Model'],
          references: [
            {
              label: 'Firecracker: Lightweight Virtualization for Serverless Applications',
              authors: 'Alexandru Agache, Marc Brooker, Alexandra Iordache, Anthony Liguori, Rolf Neugebauer, Phil Piwonka, Diana-Maria Popa',
              venue: 'USENIX NSDI',
              year: 2020,
              note: 'Demonstrated ~125 ms boot time, <5 MiB VMM memory overhead, and ~50k LoC Rust VMM powering AWS Lambda & Fargate.',
            },
            {
              label: 'gVisor Architecture Guide — Sentry, Gofer & Systrap Platform',
              authors: 'Google gVisor Engineering',
              year: 2023,
              note: 'Details userspace syscall interception, Systrap shared-memory stub optimization, and host seccomp minimization.',
            },
          ],
        },
        {
          id: 'slide-wasm-sfi-guard-pages',
          title: 'Inside WebAssembly Isolation: SFI, Guard Pages & WASI 0.2',
          subtitle: 'How Wasm isolates untrusted native code inside one OS process with zero branch overhead per memory load',
          tag: 'SOTA · SFI Mechanics',
          fragments: 3,
          takeaway:
            'By reserving a 4 GiB linear-memory slot plus a 2 GiB trailing PROT_NONE guard (6 GiB VA), Wasmtime offloads bounds checks to the CPU MMU for signed disp32 offsets—while WASI 0.2 replaces ambient POSIX authority with explicit capabilities.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <WasmGuardPageSvg />
              <div className="lab-grid-3" style={{ fontSize: '0.78rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderLeft: '3px solid var(--purple)' }}>
                    <strong>1. Software Fault Isolation (SFI):</strong> Instead of hardware VM switches, the <strong>AOT (Ahead-Of-Time)</strong> compiler (e.g., Cranelift in Wasmtime) emits native code that can only jump to valid function tables (Control-Flow Integrity) and only address memory via one pinned base register (<code>R15</code>) plus a signed <code>disp32</code> (32-bit displacement) offset.
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderLeft: '3px solid var(--ok)' }}>
                    <strong>2. Virtual Guard Pages = 0 RAM (VA Capped):</strong> Reserving 6 GiB <strong>VA (Virtual Address)</strong> space (4 GiB slot + 2 GiB <code>PROT_NONE</code> [no read/write/exec] guard with <code>MAP_NORESERVE</code> [reserve VA without backing RAM/swap]) consumes <em>0 DRAM frames</em>. Yet 4-level x86-64 user VA is 128 TiB (<code>128 TiB / 6 GiB &approx; 21,845</code> instances/process, or 16,384 at 8 GiB)—so 80k+ sandboxes require multi-process pooling or smaller static caps!
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderLeft: '3px solid var(--accent)' }}>
                    <strong>3. WASI 0.2 Component Model:</strong> A Wasm module starts with <em>zero</em> ambient authority (no filesystem, no sockets, no clock). The host explicitly injects typed capabilities (e.g., <code>wasi:http/outgoing-handler</code>, one pre-opened directory handle) defined in <strong>WIT (WebAssembly Interface Types)</strong>.
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A rusty engineer&rsquo;s first question about WebAssembly (Haas et al., PLDI 2017) is: <em>&ldquo;If you run untrusted tenant code inside the same OS process without VM exits, don&rsquo;t software bounds checks on every single array load destroy CPU performance?&rdquo;</em>
              </p>
              <p>
                The answer is a classic OS virtual-memory trick called <strong>Virtual Guard Pages</strong>. In 32-bit WebAssembly (<code>wasm32</code>), every memory load computes <code>base + zero_extend_64(dynamic_u32_index) + static_u32_offset</code>. Wait—watch two subtle architectural bounds rules! First, an 8-byte <code>i64.load</code> or 16-byte <code>v128.load</code> at <code>8 GiB - 2</code> would spill up to <code>8 GiB + 14</code> past an 8 GiB reservation. Second, x86-64&rsquo;s immediate displacement <code>disp32</code> in <code>[R15 + RDI + disp32]</code> is <em>signed</em> (<code>[-2 GiB, +2 GiB - 1]</code>), so offsets <code>&ge; 2 GiB</code> cannot be encoded directly as <code>disp32</code>. Consequently, Wasmtime defaults to a <strong>4 GiB linear slot + 2 GiB trailing <code>PROT_NONE</code> guard</strong> (6 GiB VA total, <code>static_memory_offset_guard_size = 2 GiB</code>) and elides explicit branch checks whenever <code>static_offset + access_bytes &le; guard_size</code> (emitting an explicit check only for rare huge static offsets <code>&ge; 2 GiB</code>). The compiled instruction for normal loads is a single <code>MOV EAX, [R15 + RDI + disp32]</code>—zero branches; out-of-bounds accesses hit <code>PROT_NONE</code> and trap cleanly via <code>SIGSEGV</code>. By contrast, 64-bit WebAssembly (<code>wasm64</code> / Memory64) allows dynamic <code>u64</code> indices that exceed a 4–6 GiB static VA reservation, forcing compilers to emit explicit software bounds checks or power-of-two bitmasks unless the runtime caps heap size via a smaller static maximum.
              </p>
              <Callout kind="research" title="Spectre v1 & Shared-Process Side Channels">
                Virtual guard pages enforce strict <em>architectural</em> memory safety, but speculative CPU execution (Spectre v1) inside a shared host process can still transiently read out-of-bounds secrets across sibling sandboxes if left unmitigated. Production multi-tenant runtimes like Wasmtime and V8 combine SFI with index masking / speculative load hardening (SLH), coarse timer precision, or process-per-trust-domain pooling for adversarial code.
              </Callout>
            </>
          ),
          terms: [
            'Software Fault Isolation (SFI)',
            'WebAssembly (Wasm) Linear Memory',
            '4 GiB Slot + 2 GiB Guard Pages',
            'WASI 0.2 Component Model',
          ],
          references: [
            {
              label: 'Bringing the Web up to Speed with WebAssembly',
              authors: 'Andreas Haas, Andreas Rossberg, Derek L. Schuff, Ben L. Titzer, Michael Holman, Dan Gohman, Luke Wagner, Alon Zakai, JF Bastien',
              venue: 'ACM PLDI',
              year: 2017,
              note: 'Foundational paper defining Wasm linear memory, structured control flow, and SFI safety semantics.',
            },
            {
              label: 'WASI 0.2 (Preview 2) & WebAssembly Component Model Specification',
              authors: 'Bytecode Alliance / W3C WebAssembly Community Group',
              year: 2024,
              note: 'Standardizes WIT typed interfaces and capability-based host bindings (wasi:cli, wasi:http, wasi:io).',
            },
          ],
        },
        {
          id: 'slide-isolation-cost-lab',
          title: 'Interactive Lab: 4-Tier Isolation Cost & Zero-Day Simulator',
          subtitle: 'Switch workloads to inspect syscall/cold-start overhead, then inject a Ring-0 kernel zero-day',
          tag: 'Interactive Lab',
          takeaway:
            'No single isolation tier dominates all axes: measure syscall rate, ABI requirements, and tenant trust level—and verify what happens when an unpatched host kernel zero-day hits.',
          visual: <IsolationBoundaryCostLab />,
          notes: (
            <>
              <p>
                Use the <strong>Workload Selector</strong> to observe how workload shape changes the optimal boundary:
              </p>
              <ul>
                <li>
                  <strong>Syscall-Heavy HTTP Proxy:</strong> Notice how gVisor&rsquo;s ~3–8 µs userspace syscall interception adds ~1.25 ms of pure overhead per 250-syscall request, whereas native Linux Containers add only ~38 µs.
                </li>
                <li>
                  <strong>Compute-Heavy Edge Function:</strong> Short-lived bursts are dominated by cold start and memory density—WASI 0.2 (~0.5 ms cold start, ~200 KiB RAM) packs 10×–125× more instances per host than containers or MicroVMs.
                </li>
                <li>
                  <strong>Untrusted Multi-Tenant Code / File-I/O Build Runner:</strong> Arbitrary Linux ELF binaries (Python + native wheels, compilers) require full Linux ABI compatibility. Click <strong>Inject Kernel Zero-Day</strong> to see why a raw Linux Container collapses on bugs like <strong>Dirty Pipe (CVE-2022-0847)</strong> (a Linux page-cache splice bug allowing unprivileged writes to read-only root files) or <code>io_uring</code> use-after-free (UAF) exploits, whereas Firecracker and gVisor stop host Ring-0 compromise.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'slide-production-isolation-matrix',
          title: 'Production Decision Matrix: Choosing the Right Isolation Tier',
          subtitle: 'Mapping cold-start latency, memory density, and real hyperscale platforms across the 4 tiers',
          tag: 'SOTA · Production Playbook',
          fragments: 2,
          takeaway:
            'Match isolation strength to the threat model: Containers for trusted teams, gVisor where nested VT-x is absent, Firecracker for untrusted Linux binaries, and WASI 0.2 for sub-ms edge compute.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Cold-Start Instantiation Latency Across the 4 Isolation Tiers (Log₁₀ vs Linear)"
                defaultScale="log"
                items={[
                  {
                    label: 'Wasm / WASI 0.2 (Wasmtime)',
                    sublabel: '~200 KiB RAM · SFI + Caps',
                    value: 0.5,
                    displayValue: '0.5 ms',
                    tone: 'purple',
                  },
                  {
                    label: 'Firecracker Snapshot Restore',
                    sublabel: 'Pre-booted MicroVM + UFFD lazy RAM',
                    value: 5,
                    displayValue: '~5 ms',
                    tone: 'teal',
                  },
                  {
                    label: 'Linux Container (runc)',
                    sublabel: '~2 MiB RAM · Shared host kernel',
                    value: 50,
                    displayValue: '~50 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'gVisor Sandbox (runsc)',
                    sublabel: '~25 MiB RAM · Go Sentry + Gofer',
                    value: 120,
                    displayValue: '~120 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'Firecracker Cold Boot (KVM)',
                    sublabel: '~5 MiB VMM · Dedicated guest kernel',
                    value: 125,
                    displayValue: '~125 ms',
                    tone: 'ok',
                  },
                ]}
                footnote="Approximate production order-of-magnitude instantiation latency (Agache et al. NSDI 2020; Bytecode Alliance Wasmtime benchmarks)."
              />
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-4" style={{ fontSize: '0.76rem' }}>
                  <div className="panel-box" style={{ padding: '0.48rem 0.62rem', borderTop: '3px solid var(--warn)' }}>
                    <strong>Containers</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Trusted internal microservices, high-I/O databases, Kubernetes pods hardened with seccomp + Landlock.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.48rem 0.62rem', borderTop: '3px solid var(--accent)' }}>
                    <strong>gVisor (runsc)</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Multi-tenant K8s pods in cloud VMs without bare-metal VT-x (Google Cloud Run, GKE Sandbox).
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.48rem 0.62rem', borderTop: '3px solid var(--ok)' }}>
                    <strong>Firecracker / Kata</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Hostile multi-tenant serverless &amp; AI code sandboxes running arbitrary ELF binaries (AWS Lambda, Fly.io, E2B).
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.48rem 0.62rem', borderTop: '3px solid var(--purple)' }}>
                    <strong>Wasm / WASI 0.2</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Edge <strong>FaaS (Function-as-a-Service)</strong>, database/proxy user plugins (Envoy, Fastly Compute, Fermyon Spin, Cloudflare Workers).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="lab-banner lab-banner--ok" style={{ padding: '0.45rem 0.72rem', fontSize: '0.76rem', lineHeight: 1.45 }}>
                  <strong>UFFD Snapshot Restore &amp; Defense-in-Depth:</strong> Firecracker cuts 125 ms cold boot to ~5 ms via <strong><code>userfaultfd</code> (UFFD)</strong>—mapping a template memory snapshot so guest RAM faults page-in lazily on demand (plus ACPI <code>VMGENID</code> [Virtual Machine Generation ID] <strong>CSPRNG</strong> [Cryptographically Secure Pseudo-Random Number Generator] re-seeding!)—and stacks inside a <code>jailer</code> locked by namespaces, cgroups, seccomp, and <code>kernel.io_uring_disabled=1</code>.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the second bar in the chart above: <strong>Firecracker Snapshot Restore (~5 ms)</strong>. Instead of cold-booting a guest Linux kernel from scratch on every serverless invocation (~125 ms), modern platforms boot a template MicroVM once, pause it, serialize its memory &amp; vCPU state, and resume fresh clones lazily using Linux <code>userfaultfd</code> (UFFD) copy-on-write page faults—getting near-Wasm startup latency with full Linux ABI and VT-x/EPT hardware isolation!
              </p>
              <Callout kind="production" title="Firecracker Snapshot Pitfall: Entropy & VMGENID">
                Restoring 1,000 MicroVM clones from the exact same memory snapshot clones the guest kernel&rsquo;s <strong>CSPRNG (Cryptographically Secure Pseudo-Random Number Generator)</strong> state! If the hypervisor does not re-seed guest entropy on restore (via ACPI <strong><code>VMGENID</code> — Virtual Machine Generation ID</strong> — or a <code>virtio-rng</code> notification), two different tenants could generate identical TLS nonces or UUIDs—a real cryptographic failure mode discovered in early cloud snapshot deployments.
              </Callout>
            </>
          ),
          terms: ['Firecracker Snapshot Restore', 'userfaultfd (UFFD)', 'VMGENID'],
          references: [
            {
              label: 'Firecracker: Lightweight Virtualization for Serverless Applications',
              authors: 'Alexandru Agache et al.',
              venue: 'USENIX NSDI',
              year: 2020,
            },
          ],
        },
        {
          id: 'slide-check-isolation-spectrum',
          title: 'Retrieval Check: Architecting an AI Code-Execution Sandbox',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check · 12.1.2',
          visual: (
            <CheckQuestion
              scenario="You are architecting a multi-tenant AI coding-agent platform on bare-metal Linux servers. Users run untrusted Python scripts that pip-install arbitrary C-extension wheels (NumPy, FFmpeg, custom ELF binaries) and perform heavy local file I/O during compilation. You must stop host kernel zero-days (e.g., io_uring UAF) while booting sandboxes in <150 ms."
              prompt="Which isolation tier best satisfies ALL three constraints (arbitrary Linux ELF ABI, Ring-0 zero-day containment, and high file-I/O speed)?"
              options={[
                {
                  id: 'a',
                  label: 'Standard Linux Containers with Docker default seccomp profile',
                  detail: 'Shared host kernel with namespaces + cgroups v2.',
                },
                {
                  id: 'b',
                  label: 'Firecracker MicroVM (KVM VT-x/EPT + tiny guest kernel + virtio-blk)',
                  detail: 'Dedicated disposable guest kernel behind hardware virtualization.',
                },
                {
                  id: 'c',
                  label: 'WebAssembly / WASI 0.2 (Wasmtime SFI)',
                  detail: 'AOT-compiled Wasm bytecode with 4 GiB slot + 2 GiB virtual guard pages.',
                },
                {
                  id: 'd',
                  label: 'gVisor Sentry with ptrace platform over Gofer file proxy',
                  detail: 'Every stat/open/read intercepted in userspace Go and proxied.',
                },
              ]}
              correctId="b"
              explanation="Firecracker MicroVMs (Option B) give each untrusted tenant a real Linux kernel (running arbitrary C extensions & ELF binaries seamlessly), native guest VFS/page-cache performance over virtio-blk for build I/O, ~125 ms cold boot (or ~5 ms snapshot restore), and a hardware VT-x/EPT wall that contains Ring-0 zero-days inside the disposable guest. Option A fails zero-day containment (shared host kernel), Option C cannot execute unmodified native Linux ELF wheels without recompiling to WASI, and Option D suffers heavy syscall/Gofer metadata overhead on compile-heavy file I/O."
            />
          ),
          notes: (
            <p>
              This exact trade-off explains why production AI code-execution platforms (such as E2B, Modal, and Fly.io Machines) default to <strong>Firecracker MicroVMs</strong> (or Cloud Hypervisor) on bare-metal hosts, while using <strong>gVisor</strong> as a fallback on non-bare-metal cloud instances where hardware VT-x is unavailable, and reserving <strong>WASI 0.2</strong> for polyglot serverless functions compiled directly to WebAssembly.
            </p>
          ),
        },
      ],
    },
  ],
};
