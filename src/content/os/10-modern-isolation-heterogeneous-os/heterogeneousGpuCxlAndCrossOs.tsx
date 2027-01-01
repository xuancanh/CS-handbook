import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function GpuOsArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 860 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Modern heterogeneous AI server OS architecture showing Host CPU and DDR5 communicating over PCIe Gen5 to GPU BAR0 MMIO doorbells, command queues, and multi-terabyte-per-second HBM3e memory"
    >
      <defs>
        <marker id="gpuAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="gpuOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Host CPU + Linux Kernel + DDR5 */}
      <rect x="8" y="8" width="352" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="184" y="27" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Host Domain (CPU + Linux Kernel + DDR5)
      </text>

      <rect x="22" y="38" width="324" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="184" y="55" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--text)">
        User Process (PyTorch / CUDA / ROCm Runtime)
      </text>
      <text x="184" y="71" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Writes GPU kernel packets to Ring Buffer · Rings MMIO Doorbell!
      </text>

      <rect x="22" y="90" width="154" height="52" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="99" y="108" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">DRM / KFD Driver</text>
      <text x="99" y="122" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">Allocates queues &amp; VRAM</text>
      <text x="99" y="135" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">ioctl() control plane</text>

      <rect x="186" y="90" width="160" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="266" y="108" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">Host DDR5 DRAM</text>
      <text x="266" y="122" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">~1.5–2 TB · ~400 GB/s</text>
      <text x="266" y="135" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">Pinned Command Queue</text>

      <rect x="22" y="150" width="324" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="184" y="167" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        Host Physical Address Space (MMIO Aperture)
      </text>
      <text x="184" y="182" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        PCIe BAR0: Control Regs/Doorbell · PCIe BAR1: GPU VRAM Window
      </text>

      {/* PCIe Interconnect Bridge */}
      <line x1="360" y1="74" x2="462" y2="74" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#gpuAcc)" />
      <text x="411" y="65" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        PCIe Gen5 x16
      </text>
      <text x="411" y="88" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ~64 GB/s unidir (narrow!)
      </text>

      <line x1="462" y1="145" x2="360" y2="145" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#gpuOk)" />
      <text x="411" y="136" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        GPU DMA Pull
      </text>
      <text x="411" y="158" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        Zero-syscall launch
      </text>

      {/* Right: GPU Accelerator Domain */}
      <rect x="466" y="8" width="386" height="196" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="659" y="27" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Accelerator Domain (GPU Silicon + Private HBM3e)
      </text>

      <rect x="480" y="38" width="174" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="567" y="55" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">Hardware Command Proc</text>
      <text x="567" y="70" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Reads BAR0 doorbell write</text>
      <text x="567" y="84" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">Dispatches 32-thread warps</text>

      <rect x="664" y="38" width="174" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="751" y="55" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">GPU MMU + Page Tables</text>
      <text x="751" y="70" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Translates GPU VA → HBM</text>
      <text x="751" y="84" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Raises replayable faults</text>

      <rect x="480" y="106" width="358" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="659" y="124" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        132+ Streaming Multiprocessors (SMs) + Tensor Cores
      </text>
      <text x="659" y="139" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        SIMT (Single Instruction, Multiple Threads) · 32-thread warps
      </text>

      <rect x="480" y="156" width="358" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="659" y="172" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Device HBM3 / HBM3e Memory (80–192 GB/GPU · 3.35–8 TB/s!)
      </text>
      <text x="659" y="186" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        10×–20× faster than host DDR5 · Linked across GPUs via NVLink (~900–1,800 GB/s)
      </text>
    </svg>
  );
}

function GpuDirectAndHmmSvg() {
  return (
    <svg
      viewBox="0 0 860 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between slow legacy CPU bounce-buffer I/O and GPUDirect Storage / GPUDirect RDMA peer-to-peer DMA bypassing host DRAM, plus Linux HMM page migration"
    >
      <defs>
        <marker id="gdBad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="gdOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top: Legacy CPU Bounce Buffer Path */}
      <rect x="8" y="8" width="844" height="78" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="20" y="25" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Legacy Bounce-Buffer Path — Wastes Host CPU Cycles &amp; 2× Host DDR5 Bandwidth!
      </text>

      <rect x="20" y="34" width="136" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="88" y="51" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">NVMe / InfiniBand</text>
      <text x="88" y="65" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Checkpoints / Tensors</text>

      <line x1="156" y1="54" x2="206" y2="54" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#gdBad)" />
      <text x="181" y="47" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--danger)">DMA 1</text>

      <rect x="210" y="34" width="164" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="292" y="51" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">Host Page Cache (DDR5)</text>
      <text x="292" y="65" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">OS kernel memory copy</text>

      <line x1="374" y1="54" x2="432" y2="54" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#gdBad)" />
      <text x="403" y="47" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--danger)">CPU copy</text>

      <rect x="436" y="34" width="164" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="518" y="51" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">Host Pinned Staging Buf</text>
      <text x="518" y="65" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">cudaHostAlloc() RAM</text>

      <line x1="600" y1="54" x2="658" y2="54" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#gdBad)" />
      <text x="629" y="47" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--danger)">DMA 2</text>

      <rect x="662" y="34" width="176" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="750" y="51" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">GPU HBM3e</text>
      <text x="750" y="65" textAnchor="middle" fontSize="7.4" fill="var(--danger)">Starved behind CPU!</text>

      {/* Bottom: GPUDirect P2P + Linux HMM */}
      <rect x="8" y="96" width="844" height="98" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="20" y="114" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Modern Zero-Copy Path — GPUDirect Storage (GDS) / GPUDirect RDMA + Linux HMM Unified Memory
      </text>

      <rect x="20" y="124" width="166" height="56" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="103" y="141" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">NVMe SSD / RDMA NIC</text>
      <text x="103" y="155" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">Target address = GPU BAR1</text>
      <text x="103" y="169" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">PCIe Switch P2P DMA</text>

      <line x1="186" y1="152" x2="412" y2="152" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#gdOk)" />
      <text x="299" y="143" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Direct PCIe Peer-to-Peer DMA (Zero Host CPU / Zero DDR5 Bounce!)
      </text>
      <text x="299" y="166" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Host CPU sets metadata (cuFile GDS API / ibv_reg_mr RDMA); skips page cache
      </text>

      <rect x="418" y="124" width="194" height="56" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="515" y="141" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">GPU HBM3e Memory</text>
      <text x="515" y="155" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">Single-hop DMA straight to VRAM</text>
      <text x="515" y="169" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">400+ Gbps RoCEv2 / InfiniBand</text>

      <rect x="628" y="124" width="210" height="56" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="733" y="140" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">Linux HMM (Unified VA)</text>
      <text x="733" y="154" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">Mirrors CPU mm_struct → GPU PT</text>
      <text x="733" y="168" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--purple)">4 KiB / 2 MiB fault migration</text>
    </svg>
  );
}

function GpuMultiTenancySvg() {
  return (
    <svg
      viewBox="0 0 860 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of three GPU multi-tenancy mechanisms: Time-Slicing with temporal context switching, MPS with shared L2 and HBM spatial packing, and MIG with hard silicon walls separating SMs, L2 cache, and HBM channels"
    >
      {/* 1. Time-Slicing */}
      <rect x="10" y="8" width="268" height="182" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="144" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        1. Time-Slicing (Temporal)
      </text>
      <text x="144" y="40" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Whole GPU swaps Tenant A ↔ Tenant B
      </text>

      <rect x="24" y="50" width="112" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="80" y="69" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">t0..t1: Tenant A</text>
      <text x="80" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">100% SMs (idle gaps!)</text>

      <rect x="150" y="50" width="114" height="44" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="207" y="69" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">t1..t2: Tenant B</text>
      <text x="207" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Preemption pause</text>

      <rect x="24" y="102" width="240" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="144" y="122" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        Shared HBM &amp; L2 — No QoS / OOM Risk
      </text>

      <text x="144" y="155" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Best for: Dev/staging oversubscription
      </text>
      <text x="144" y="172" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--warn)">
        Fault Isolation: Weak · Tail Latency: High
      </text>

      {/* 2. MPS */}
      <rect x="296" y="8" width="268" height="182" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="430" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        2. NVIDIA MPS (Spatial)
      </text>
      <text x="430" y="40" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Co-runs SMs inside shared CUDA context
      </text>

      <rect x="310" y="50" width="114" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="367" y="69" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">Tenant A (60% SMs)</text>
      <text x="367" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Concurrent warps</text>

      <rect x="432" y="50" width="118" height="44" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="491" y="69" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">Tenant B (40% SMs)</text>
      <text x="491" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Concurrent warps</text>

      <rect x="310" y="102" width="240" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="430" y="116" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--warn)">
        Shared L2 Cache &amp; HBM Bandwidth
      </text>
      <text x="430" y="129" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Fatal fault in A can crash shared MPS daemon!
      </text>

      <text x="430" y="155" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Best for: Same-tenant inference packing
      </text>
      <text x="430" y="172" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        Utilization: High · Fault Isolation: Shared
      </text>

      {/* 3. MIG */}
      <rect x="582" y="8" width="268" height="182" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="716" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        3. Hardware MIG (Silicon Walls)
      </text>
      <text x="716" y="40" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Up to 7 isolated GPU instances (A100/H100)
      </text>

      {/* Partition 1 */}
      <rect x="596" y="50" width="114" height="84" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="653" y="67" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">MIG 3g.40gb (A)</text>
      <text x="653" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Dedicated SMs</text>
      <text x="653" y="97" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Dedicated L2 Slice</text>
      <text x="653" y="111" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Dedicated HBM Ctrl</text>
      <text x="653" y="126" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--ok)">Isolated Fault Domain</text>

      {/* Hard vertical wall */}
      <line x1="716" y1="48" x2="716" y2="138" stroke="var(--ok)" strokeWidth="3" strokeDasharray="3 2" />

      {/* Partition 2 */}
      <rect x="722" y="50" width="114" height="84" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="779" y="67" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">MIG 4g.40gb (B)</text>
      <text x="779" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Dedicated SMs</text>
      <text x="779" y="97" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Dedicated L2 Slice</text>
      <text x="779" y="111" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">Dedicated HBM Ctrl</text>
      <text x="779" y="126" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--ok)">Zero Noisy Neighbor</text>

      <text x="716" y="155" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Best for: Untrusted multi-tenant cloud GPUs
      </text>
      <text x="716" y="172" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        QoS &amp; Fault Isolation: Hardware Enforced
      </text>
    </svg>
  );
}

function VerifiedBootChainSvg() {
  const stages = [
    {
      step: '1. Hardware RoT',
      title: 'UEFI Secure Boot',
      sub: 'ROM verifies bootloader sig',
      extra: 'PK / KEK / db UEFI keys',
      x: 12,
      color: 'var(--accent)',
      soft: 'var(--accent-soft)',
    },
    {
      step: '2. Measured Boot',
      title: 'TPM 2.0 PCR Extend',
      sub: 'SHA256(PCR || hash)',
      extra: 'Remote attestation',
      x: 182,
      color: 'var(--purple)',
      soft: 'var(--purple-soft)',
    },
    {
      step: '3. Signed Kernel',
      title: 'vmlinuz + initramfs',
      sub: 'Kernel lockdown enabled',
      extra: 'No unsigned .ko',
      x: 352,
      color: 'var(--teal)',
      soft: 'var(--teal-soft)',
    },
    {
      step: '4. Block Integrity',
      title: 'dm-verity Rootfs',
      sub: 'Read-only Merkle Tree',
      extra: 'EIO on tampered block',
      x: 522,
      color: 'var(--ok)',
      soft: 'var(--ok-soft)',
    },
    {
      step: '5. File / Runtime',
      title: 'fs-verity + IMA',
      sub: 'Per-file Merkle + runtime',
      extra: 'App binaries & metadata',
      x: 692,
      color: 'var(--warn)',
      soft: 'var(--warn-soft)',
    },
  ];

  return (
    <svg
      viewBox="0 0 860 172"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Five-stage hardware-to-userspace Verified Boot chain of trust from UEFI Secure Boot and TPM 2.0 Measured Boot through Signed Kernel, dm-verity Merkle-tree rootfs, and fs-verity/IMA"
    >
      <defs>
        <marker id="vbArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {stages.map((s, idx) => (
        <g key={s.step}>
          <rect x={s.x} y="14" width="152" height="104" rx="7" fill={s.soft} stroke={s.color} strokeWidth="1.5" />
          <text x={s.x + 76} y="31" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill={s.color}>
            {s.step}
          </text>
          <text x={s.x + 76} y="50" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
            {s.title}
          </text>
          <text x={s.x + 76} y="68" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
            {s.sub}
          </text>
          <rect x={s.x + 12} y="82" width="128" height="24" rx="4" fill="var(--bg-elevated)" stroke={s.color} />
          <text x={s.x + 76} y="97" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={s.color}>
            {s.extra}
          </text>

          {idx < stages.length - 1 && (
            <line
              x1={s.x + 152}
              y1="66"
              x2={s.x + 180}
              y2="66"
              stroke="var(--text-muted)"
              strokeWidth="1.8"
              markerEnd="url(#vbArr)"
            />
          )}
        </g>
      ))}

      {/* Bottom immutable fleet bar */}
      <rect x="12" y="130" width="832" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="428" y="151" textAnchor="middle" fontSize="8.5" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--ok)">Immutable Fleet OSs:</tspan>{' '}
        Android Verified Boot · ChromeOS · AWS Bottlerocket · Talos Linux — zero SSH/package drift; updates swap atomic A/B signed rootfs images!
      </text>
    </svg>
  );
}

function ReactorVsProactorSvg() {
  return (
    <svg
      viewBox="0 0 860 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 860, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Reactor readiness-driven I/O (Linux epoll, macOS kqueue) and Proactor completion-driven async I/O (Windows IOCP, Linux io_uring)"
    >
      <defs>
        <marker id="rpAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="rpOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Reactor */}
      <rect x="8" y="8" width="414" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="215" y="27" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Reactor Pattern — Linux epoll &amp; macOS/BSD kqueue
      </text>
      <text x="215" y="41" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Readiness Notification: Kernel tells app &quot;fd is ready&quot; → app still calls read()
      </text>

      <rect x="22" y="54" width="114" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="79" y="70" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">1. epoll_wait()</text>
      <text x="79" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">Wait for readable</text>

      <line x1="136" y1="72" x2="156" y2="72" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#rpAcc)" />

      <rect x="160" y="54" width="114" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="217" y="70" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">2. Ready Event</text>
      <text x="217" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">&quot;Socket has data&quot;</text>

      <line x1="274" y1="72" x2="294" y2="72" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#rpAcc)" />

      <rect x="298" y="54" width="112" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="354" y="70" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">3. read(fd, buf)</text>
      <text x="354" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">2nd syscall + copy</text>

      <rect x="22" y="102" width="388" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="34" y="120" fontSize="8" fill="var(--text-secondary)">
        • Great for sockets, but regular disk files on Linux always report &quot;ready&quot; in epoll!
      </text>
      <text x="34" y="136" fontSize="8" fill="var(--text-secondary)">
        • Requires a second syscall per I/O operation (read/write) after readiness wakes up.
      </text>
      <text x="34" y="150" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        kqueue extends Reactor cleanly to timers, vnodes, Mach ports &amp; signals.
      </text>

      {/* Right: Proactor */}
      <rect x="438" y="8" width="414" height="160" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="645" y="27" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Proactor Pattern — Windows IOCP &amp; Linux io_uring
      </text>
      <text x="645" y="41" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Completion Notification: Kernel executes I/O into your buffer, then signals &quot;done&quot;
      </text>

      <rect x="452" y="54" width="118" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="511" y="70" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">1. Submit Op+Buf</text>
      <text x="511" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">WSARecv / SQE</text>

      <line x1="570" y1="72" x2="590" y2="72" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#rpOk)" />

      <rect x="594" y="54" width="114" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="651" y="70" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">2. Async Kernel I/O</text>
      <text x="651" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">IRP / DMA fills buf</text>

      <line x1="708" y1="72" x2="728" y2="72" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#rpOk)" />

      <rect x="732" y="54" width="108" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="786" y="70" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">3. Completion</text>
      <text x="786" y="83" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">Data already ready!</text>

      <rect x="452" y="102" width="388" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="464" y="120" fontSize="8" fill="var(--text-secondary)">
        • Uniformly supports BOTH sockets and async NVMe/disk files (no blocking worker pool!).
      </text>
      <text x="464" y="136" fontSize="7.8" fill="var(--text-secondary)">
        • NT shipped IOCP (1994); Linux unified it via lock-free rings in io_uring (2019).
      </text>
      <text x="464" y="150" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        IOCP throttles active threads to CPU cores (LIFO cache locality).
      </text>
    </svg>
  );
}

export const heterogeneousGpuCxlTopic: Topic = {
  id: 'heterogeneous-gpu-cxl-memory',
  number: '12.2',
  title: 'OS Management of GPUs, Accelerators & CXL Tiered Memory',
  summary:
    'How modern Linux manages AI-era hardware beyond "CPU + flat DRAM": PCIe BARs/DRM command queues, Linux HMM unified virtual memory, GPUDirect P2P DMA, MIG/MPS/Kubernetes DRA multi-tenancy, and CXL.mem tiered memory with DAMON.',
  status: 'ready',
  sections: [
    {
      id: 'gpu-accelerators-and-cxl-tiering',
      number: '12.2.1',
      title: 'GPUs, Unified Memory (HMM), GPUDirect, MIG/DRA & CXL.mem Tiering',
      depth: 'internals',
      summary:
        'From PCIe BAR doorbells and zero-copy GPUDirect DMA to silicon-partitioned GPU multi-tenancy (MIG vs. MPS) and cache-coherent CXL.mem far-memory tiering.',
      prerequisites: [
        'Chapter 4 (4-level paging, TLB, page faults, NUMA)',
        'Chapter 7 (MMIO, DMA, io_uring submission/completion rings)',
      ],
      terms: [
        'PCIe BAR (Base Address Register)',
        'MMIO Doorbell',
        'DRM / KFD',
        'HBM (High Bandwidth Memory)',
        'Linux HMM (Heterogeneous Memory Management)',
        'GPUDirect Storage (GDS)',
        'GPUDirect RDMA',
        'NVIDIA MIG (Multi-Instance GPU)',
        'NVIDIA MPS (Multi-Process Service)',
        'Kubernetes DRA',
        'CXL.mem',
        'CPU-less NUMA Node',
        'DAMON (Data Access MONitor)',
      ],
      slides: [
        {
          id: 'slide-cpu-dram-model-shattered',
          title: 'Why AI Servers Shatter the "CPU + Flat DRAM" OS Model',
          subtitle: 'PCIe BAR apertures, MMIO doorbells, and DRM/KFD user-mode command queues',
          tag: 'Internals · Heterogeneous Silicon',
          fragments: 3,
          takeaway:
            'In modern AI nodes, the majority of memory bandwidth lives inside discrete GPU HBM—so Linux manages GPUs via PCIe BAR MMIO doorbells and asynchronous ring buffers rather than per-op syscalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <GpuOsArchitectureSvg />
              <div className="lab-grid-3" style={{ fontSize: '0.78rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.65rem', borderLeft: '3px solid var(--accent)' }}>
                    <strong>PCIe BARs &amp; MMIO:</strong> At boot, firmware assigns each GPU physical address windows called <strong>BARs (Base Address Registers)</strong>—<code>BAR0</code> maps control/doorbell registers via <strong>MMIO (Memory-Mapped I/O — device registers mapped into CPU physical addresses)</strong>, while <code>BAR1</code> exposes device VRAM (<strong>HBM</strong>) to the PCIe fabric.
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.65rem', borderLeft: '3px solid var(--ok)' }}>
                    <strong>DRM / KFD Command Rings:</strong> Linux&rsquo;s <strong>DRM (Direct Rendering Manager)</strong> and AMD&rsquo;s <strong>KFD (Kernel Fusion Driver)</strong> set up memory-mapped ring buffers. Like <code>io_uring</code>, userspace pushes packets, rings one MMIO doorbell, and the GPU pulls work via <strong>DMA (Direct Memory Access — device memory transfers bypassing the CPU)</strong>—zero syscalls on the hot path!
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.65rem', borderLeft: '3px solid var(--purple)' }}>
                    <strong>SIMT &amp; Bandwidth Inversion:</strong> An 8× H100/B200 server executes <strong>SIMT (Single Instruction, Multiple Threads)</strong> 32-thread <em>warps</em> across 640–1,536 GB of <strong>HBM3/HBM3e</strong> at 3.35–8 TB/s <em>per GPU</em>, while host PCIe Gen5 x16 is only ~64 GB/s unidirectional. Moving tensors through the CPU starves the GPUs.
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Classic Operating Systems textbooks assume one uniform computer: symmetric CPU cores sharing one coherent DRAM pool, with slow peripheral devices (disks, NICs) managed exclusively by kernel interrupts and page caches. Modern AI training and inference servers invert that model completely.
              </p>
              <p>
                A single GPU is itself a massively parallel processor with its own hardware MMU, page tables, command scheduler, and <strong>HBM (High Bandwidth Memory)</strong> running 10×–20× faster than host DDR5. If an application had to invoke a Linux <code>ioctl()</code> syscall for every small CUDA/ROCm kernel launch (which can take only ~5–20 µs to execute), kernel transition overhead would cripple utilization. Instead, the OS kernel acts purely as the <strong>control plane</strong> (via Linux DRM/KFD drivers): allocating address spaces, programming IOMMU mappings, and mapping a hardware doorbell page from <code>BAR0</code> into the process. Once mapped, userspace submits compute packets directly into shared ring buffers and rings the MMIO doorbell—the exact asynchronous ring-buffer philosophy behind <code>io_uring</code> and NVMe queues.
              </p>
              <Callout kind="invariant" title="PCIe Bandwidth Is the Narrow Waist">
                At ~64 GB/s unidirectional (PCIe Gen5 x16), feeding an 8 TB/s GPU from host DRAM is like filling a firehose through a drinking straw (&gt;100× bandwidth mismatch). Every OS accelerator optimization—Unified Memory migration, GPUDirect Storage, and GPUDirect RDMA—exists to minimize host-CPU/PCIe crossings.
              </Callout>
            </>
          ),
          terms: ['PCIe BAR (Base Address Register)', 'MMIO Doorbell', 'DRM / KFD', 'HBM (High Bandwidth Memory)'],
          references: [
            {
              label: 'Linux Kernel GPU Driver Developer’s Guide (Documentation/gpu/drm-internals.rst)',
              authors: 'Linux DRM Subsystem Maintainers',
              year: 2024,
              note: 'Documents DRM/GEM memory management, command submission rings, and KFD user-mode queues.',
            },
          ],
        },
        {
          id: 'slide-hmm-uvm-gpudirect',
          title: 'Unified Virtual Memory (Linux HMM) & GPUDirect (GDS / RDMA)',
          subtitle: 'Migrating pages transparently on GPU page faults—and DMA-ing storage/network straight into HBM',
          tag: 'Internals · Zero-Copy Data Paths',
          fragments: 3,
          takeaway:
            'Linux HMM lets CPU and GPU share one virtual address space via page-fault migration, while GPUDirect Storage and RDMA bypass the host CPU page cache completely via PCIe Peer-to-Peer DMA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <GpuDirectAndHmmSvg />
              <div className="lab-grid-3" style={{ fontSize: '0.78rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.65rem', borderLeft: '3px solid var(--purple)' }}>
                    <strong>Linux HMM &amp; UVM:</strong> <strong>HMM (Heterogeneous Memory Management)</strong> enables <strong>UVM (Unified Virtual Memory — one shared CPU/GPU pointer space)</strong> by registering <strong>MMU notifiers</strong> on <code>mm_struct</code>. When a GPU warp touches a page in DDR5, a replayable fault migrates the 4 KiB / 2 MiB page into HBM!
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.65rem', borderLeft: '3px solid var(--ok)' }}>
                    <strong>GPUDirect Storage (GDS):</strong> Eliminates the double-copy through Linux&rsquo;s host page cache and pinned staging buffers—using <code>cuFile</code> metadata so an NVMe SSD transfers checkpoints straight into GPU BAR1/HBM via PCIe Peer-to-Peer (P2P) DMA.
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.65rem', borderLeft: '3px solid var(--accent)' }}>
                    <strong>GPUDirect RDMA &amp; Confidential GPU:</strong> Lets 400G <strong>IB/RoCEv2 (InfiniBand / RDMA [Remote DMA] over Converged Ethernet v2)</strong> NICs DMA directly into GPU HBM. In <strong>Confidential GPUs</strong> (H100/B200 <strong>TEE-I/O</strong> — Trusted Execution Environment I/O), <strong>PCIe TDISP</strong> (TEE Device Interface Security Protocol) &amp; <strong>IDE</strong> (Integrity and Data Encryption) secure P2P DMA straight into HBM—avoiding legacy <strong>SWIOTLB</strong> (Software I/O TLB plain-RAM bounce buffer) copies that halve throughput!
                  </div>
                </Fragment>
              </div>
              <div className="panel-box mono" style={{ padding: '0.42rem 0.7rem', background: 'var(--bg-subtle)', fontSize: '0.71rem', color: 'var(--text-secondary)', borderLeft: '3px solid var(--purple)' }}>
                <strong style={{ color: 'var(--purple)' }}>Worked HMM Fault-Migration Trace:</strong>{' '}
                1. GPU warp reads <code>VA 0x7f00_1000</code> (in DDR5) → 2. Replayable GPU #PF (~20–50 µs) →{' '}
                3. Linux <code>hmm_range_fault()</code> + MMU notifier unmaps CPU PTE → 4. DMA 4K/2M page to HBM <code>ZONE_DEVICE</code> (Linux kernel memory zone for non-RAM device pages) &amp; resume warp.
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Historically, programming GPUs required explicit manual copies (<code>cudaMemcpy</code>) between two completely disconnected pointer universes (host pointers vs. device pointers). <strong>Unified Virtual Memory (UVM)</strong> eliminates that split so a single pointer returned by standard <code>malloc()</code> works identically on both CPU and GPU.
              </p>
              <p>
                Under Linux, this is powered by <strong>HMM (Heterogeneous Memory Management)</strong> (<code>Documentation/mm/hmm.rst</code>). HMM does two jobs: (1) it lets a device driver mirror the CPU&rsquo;s page tables (<code>hmm_range_fault</code>) and receive instant invalidations via <strong>MMU notifiers</strong> whenever the host OS unmaps, swaps, or COW-splits a page; and (2) it exposes device HBM pages to the Linux kernel as <code>ZONE_DEVICE</code> (<code>MEMORY_DEVICE_PRIVATE</code>) structs so the kernel can migrate 4 KiB or 2 MiB pages back and forth on demand. On NVIDIA Grace Hopper / Grace Blackwell (NVLink-C2C coherent interconnects), hardware cache coherence even allows fine-grained cache-line access without full page migration!
              </p>
              <Callout kind="pitfall" title="GPU Page-Fault Thrashing Warning">
                Convenience is not free: a single GPU replayable page fault across PCIe stalls thousands of SIMT threads for ~20–50 µs while the host interrupt handler migrates the page. Production LLM training/inference engines still explicitly prefetch hot weights into HBM and reserve UVM/HMM demand paging for cold KV-cache overflow or graphs exceeding single-GPU HBM.
              </Callout>
            </>
          ),
          terms: [
            'Linux HMM (Heterogeneous Memory Management)',
            'Unified Virtual Memory (UVM)',
            'MMU Notifiers',
            'GPUDirect Storage (GDS)',
            'GPUDirect RDMA',
          ],
          references: [
            {
              label: 'Linux Kernel Documentation — Heterogeneous Memory Management (Documentation/mm/hmm.rst)',
              authors: 'Jérôme Glisse et al. (Linux Kernel)',
              year: 2019,
              note: 'Core kernel subsystem synchronizing CPU page tables and device-private memory migration.',
            },
            {
              label: 'NVIDIA GPUDirect Storage & GPUDirect RDMA Architecture Guides',
              authors: 'NVIDIA Corporation',
              year: 2023,
              note: 'Specifies cuFile direct NVMe-to-HBM DMA and peer-to-peer NIC RDMA memory registration.',
            },
          ],
        },
        {
          id: 'slide-gpu-multitenancy-mig-mps-dra',
          title: 'GPU Multi-Tenancy: Time-Slicing, MPS, Hardware MIG & K8s DRA',
          subtitle: 'Why GPUs lack traditional preemptive OS isolation—and how silicon partitioning + DRA solve it',
          tag: 'Internals · Accelerator Isolation',
          fragments: 2,
          takeaway:
            'Time-slicing and MPS share L2/HBM and fail strict tenant isolation; true multi-tenant cloud GPUs require hardware MIG silicon partitioning orchestrated by Kubernetes DRA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <GpuMultiTenancySvg />
              <div className="lab-grid-2" style={{ fontSize: '0.79rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--ok)' }}>
                    <strong>Why Hardware MIG Matters (7-Compute / 8-HBM Math):</strong> A100/H100 GPUs expose <strong>7 GPC (Graphics Processing Cluster) compute slices</strong> and <strong>8 HBM memory slices</strong>. <strong>MIG</strong> physically fences SMs, L2 slices, and memory controllers: <code>1g.10gb</code> = 1/7 compute + 1/8 HBM, <code>3g.40gb</code> = 3/7 compute + 4/8 HBM, <code>7g.80gb</code> = 7 compute + 8 HBM—eliminating noisy-neighbor <strong>QoS (Quality of Service — predictable tail-latency)</strong> interference!
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--purple)' }}>
                    <strong>Kubernetes DRA (Dynamic Resource Allocation):</strong> Legacy K8s device plugins only understood opaque integers (<code>nvidia.com/gpu: 1</code>). <strong>DRA</strong> introduces structured <code>DeviceClass</code> &amp; <code>ResourceClaim</code> APIs so schedulers can dynamically carve MIG profiles, enforce NVLink topology affinity, and share MPS slices declaratively.
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A surprising gap for engineers coming from CPU Kubernetes clusters is that Linux <code>cgroups</code> do <em>not</em> natively schedule GPU Streaming Multiprocessors (SMs) or throttle GPU HBM bandwidth the way <code>cpu.max</code> and <code>memory.max</code> control CPU pods.
              </p>
              <p>
                Choosing the wrong GPU sharing mode causes severe production incidents:
              </p>
              <ul>
                <li>
                  <strong>Time-Slicing:</strong> Easy to configure via the NVIDIA GPU Operator, but gives zero memory-limit protection (Tenant B can OOM Tenant A) and injects millisecond-scale context-switch jitter.
                </li>
                <li>
                  <strong>MPS (Multi-Process Service):</strong> Packs small inference models spatially onto the same GPU so SMs stay busy, boosting throughput 2×–4×. However, all clients share L2 cache and HBM bandwidth (noisy-neighbor p99 spikes), and an unrecoverable GPU memory fault in one client can reset the shared MPS execution context for siblings.
                </li>
                <li>
                  <strong>MIG (Multi-Instance GPU):</strong> Hardware-enforced partitioning (A100/H100/B200). An ECC error or illegal memory access inside MIG instance 1 cannot corrupt or stall MIG instance 2—making MIG the gold standard for untrusted multi-tenant inference clusters.
                </li>
              </ul>
              <Callout kind="production" title="Kubernetes DRA Replaces Rigid Integer GPU Counts">
                Before Kubernetes <strong>DRA (Dynamic Resource Allocation)</strong> (Beta in K8s 1.32+, GA in 1.34), switching a node between full H100 training jobs and 7× MIG inference slices required draining nodes and re-labeling static node pools. DRA elevates accelerators to first-class structured resources with driver-managed claims, topology awareness, and per-pod parameters.
              </Callout>
            </>
          ),
          terms: [
            'NVIDIA MIG (Multi-Instance GPU)',
            'NVIDIA MPS (Multi-Process Service)',
            'Time-Slicing',
            'Kubernetes DRA',
          ],
          references: [
            {
              label: 'NVIDIA Multi-Instance GPU (MIG) User Guide & CUDA MPS Architecture',
              authors: 'NVIDIA Corporation',
              year: 2024,
              note: 'Hardware SM, L2, and HBM memory-controller partitioning architecture on Ampere/Hopper/Blackwell.',
            },
            {
              label: 'Kubernetes Dynamic Resource Allocation (KEP-4381: Structured Parameters)',
              authors: 'Kubernetes SIG Node',
              year: 2024,
              note: 'Replaces integer-only Device Plugins with structured ResourceClaim/DeviceClass scheduling.',
            },
          ],
        },
        {
          id: 'slide-cxl-tiered-memory-damon',
          title: 'Compute Express Link (CXL.mem) Tiered Memory & Linux DAMON',
          subtitle: 'Solving the hyperscale DRAM cost wall by pooling coherent far memory at ~250–400 ns',
          tag: 'Internals · CXL Memory Tiering',
          takeaway:
            'CXL (Compute Express Link) CXL.mem inserts a cache-coherent ~300 ns memory tier between ~90 ns local DRAM and ~100 µs NVMe swap—managed by Linux as a CPU-less NUMA node using DAMON and hot-page promotion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <StateTrace
                title="Linux CXL.mem Tiered Page Lifecycle (Local DDR5 Node 0 ↔ CPU-less CXL Node 2)"
                columns={['Kernel / Hardware State', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: '1. Hot Allocation',
                    summary:
                      'Worker allocates 2 MiB pages on local NUMA Node 0 (DDR5, ~90 ns). CXL.mem pool attaches as CPU-less Node 2 (~300 ns, 0 CPUs, higher ACPI SLIT [System Locality Information Table] distance).',
                    status: 'ok',
                    state: {
                      'Page Location': 'Node 0 (Local DDR5, ~90 ns)',
                      'PTE Accessed Bit (A)': '1 (Hot — frequent loads/stores)',
                      'DAMON Access Freq': '92% sampled windows hit',
                      'Page Fault / Swap I/O': 'None (native CPU load/store)',
                    },
                  },
                  {
                    label: '2. Goes Cold (DAMON)',
                    summary:
                      'Conversation / embedding table becomes idle. Linux DAMON (Data Access MONitor) adaptively samples PTE Accessed bits across address regions with <1% CPU overhead and marks the region cold.',
                    state: {
                      'Page Location': 'Node 0 (Local DDR5, ~90 ns)',
                      'PTE Accessed Bit (A)': '0 (Cleared & untouched for 60s)',
                      'DAMON Access Freq': '0% (Cold region candidate)',
                      'Page Fault / Swap I/O': 'None',
                    },
                  },
                  {
                    label: '3. Cold Demotion (No Swap!)',
                    summary:
                      'Under local DDR5 pressure, kswapd/DAMOS (DAMON-based Operation Schemes — automated hot/cold tiering rules) demotes cold pages directly to CPU-less CXL Node 2 via memory-to-memory DMA instead of evicting them to 100 µs NVMe swap—freeing precious DDR5!',
                    status: 'normal',
                    state: {
                      'Page Location': 'Node 2 (CXL.mem Pool, ~300 ns)',
                      'PTE Accessed Bit (A)': '0 (Cold in far memory)',
                      'DAMON Access Freq': '0% (Parked in cheap CXL tier)',
                      'Page Fault / Swap I/O': '0 disk writes (300× faster than NVMe)',
                    },
                  },
                  {
                    label: '4. Hot Promotion (NUMA Hint)',
                    summary:
                      'Traffic returns! CPU reads directly over CXL.mem (~300 ns) without stalling on disk; Linux numa_balancing (PROT_NONE hint fault) detects hotness and promotes the page back to local DDR5 Node 0!',
                    status: 'ok',
                    state: {
                      'Page Location': 'Node 0 (Promoted back to DDR5!)',
                      'PTE Accessed Bit (A)': '1 (Hot again)',
                      'DAMON Access Freq': '88% (Active working set)',
                      'Page Fault / Swap I/O': '1 minor NUMA hint fault (~2 µs)',
                    },
                  },
                ]}
              />
              <div className="lab-banner" style={{ fontSize: '0.76rem', padding: '0.42rem 0.72rem' }}>
                <strong>CXL 2.0 vs. CXL 3.0 &amp; Promotion Rate-Limiting:</strong> <strong>CXL 2.0</strong> pools memory to single hosts via switches (cut ~7–10% fleet DRAM <strong>TCO — Total Cost of Ownership</strong>, Pond ASPLOS 2023); <strong>CXL 3.0</strong> adds fabric switching, hardware back-invalidation coherency for multi-host sharing, and <strong>DCD (Dynamic Capacity Devices)</strong> hot-add. Linux caps NUMA promotion storms via <code>vm.numa_balancing_promote_rate_limit_MBps</code>.
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 4 we learned about two-socket NUMA systems where remote-socket DRAM adds ~50–60 ns. <strong>CXL (Compute Express Link)</strong> extends that hierarchy over PCIe Gen5/Gen6 electrical lanes using the <strong>CXL.mem</strong> protocol: the CPU issues ordinary cache-coherent <code>MOV</code> load/store instructions directly to external memory expanders or multi-host memory pools at ~250–400 ns—roughly 3×–4× slower than local DDR5, yet <strong>300× faster than NVMe SSD swap (~100 µs)</strong>!
              </p>
              <p>
                Linux models CXL memory cleanly by reusing its existing NUMA subsystem: each CXL memory device appears as a <strong>CPU-less NUMA node</strong> (a node in <code>/sys/devices/system/node/</code> with memory but zero CPU cores, ranked lower in the kernel&rsquo;s <code>memory_tiers</code> abstraction). Rather than discarding cold pages to disk during reclaim, Linux&rsquo;s <strong>Memory Tiering</strong> demotes cold pages from Tier 0 (local DDR5) down to Tier 1 (CXL.mem). To decide which pages are cold or hot without scanning billions of individual 4 KiB page tables:
              </p>
              <ul>
                <li>
                  <strong>DAMON (Data Access MONitor, Linux 5.15+):</strong> Adaptively merges/splits virtual address regions of similar access temperature and checks PTE <code>Accessed</code> bits on just one sample page per region, driving automated <strong>DAMOS</strong> (DAMON-based Operation Schemes) demotion/reclaim policies.
                </li>
                <li>
                  <strong>NUMA Balancing Promotion (<code>NUMA_BALANCING_MEMORY_TIERING</code>):</strong> Periodically marks CXL-resident PTEs with a hint trap; when accessed frequently, the kernel migrates hot pages back to fast local DDR5 while enforcing a promotion rate limit so promotion traffic cannot thrash the PCIe/CXL link.
                </li>
              </ul>
              <Callout kind="research" title="Pond (Microsoft Azure, ASPLOS 2023)">
                Li et al. showed across Azure&rsquo;s production VM fleet that memory stranding (all vCPUs booked while 20–25% of DRAM sits idle, or vice versa) is a massive cloud tax. By pooling CXL memory across 8–16 sockets and pairing latency-aware ML placement with Linux tiering, Pond reduces fleet DRAM spend substantially while keeping VM slowdown within tight SLA bounds.
              </Callout>
            </>
          ),
          terms: ['CXL.mem', 'CPU-less NUMA Node', 'DAMON (Data Access MONitor)', 'NUMA Memory Tiering'],
          references: [
            {
              label: 'Pond: CXL-Based Memory Pooling Systems for Cloud Platforms',
              authors: 'Huaicheng Li, Daniel S. Berger, Lisa Hsu, Daniel Ernst, Pantea Zardoshti, Stanko Novakovic, Monish Shah, Samir Rajadnya, Scott Lee, Ishwar Agarwal, Mark D. Hill, Marcus Fontoura, Ricardo Bianchini',
              venue: 'ACM ASPLOS',
              year: 2023,
              note: 'Demonstrated production Azure memory stranding analysis and CXL pooling architecture.',
            },
            {
              label: 'Linux Kernel Documentation — DAMON (Documentation/mm/damon/) & Memory Tiering',
              authors: 'SeongJae Park, Ying Huang et al. (Linux Kernel)',
              year: 2022,
              note: 'Adaptive region-based access monitoring and CPU-less NUMA demotion/promotion.',
            },
          ],
        },
        {
          id: 'slide-gpu-cxl-sizing-math',
          title: 'Apply Tomorrow: AI/GPU & CXL Tier Sizing Math',
          subtitle: 'Back-of-the-envelope bandwidth, KV-cache tiering, and GPU sharing trade-offs',
          tag: 'Practice · Sizing Math',
          takeaway:
            'PCIe Gen5 x16 (~64 GB/s) is 50×–125× slower than GPU HBM3e, making GDS checkpointing and HBM/DDR5/CXL.mem KV-cache placement first-order latency decisions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Derivation
                title="Checkpoint Load & LLM KV-Cache Tier Latency Budgets"
                steps={[
                  {
                    label: '1. 70B FP16 Checkpoint Load (~140 GB) over PCIe Gen5 x16 (~64 GB/s unidir)',
                    tex: 'T_{\\text{GDS}} \\approx \\frac{140\\text{ GB}}{55\\text{ GB/s}} \\approx 2.5\\text{ s} \\quad \\text{vs.} \\quad T_{\\text{bounce}} \\approx 5\\text{–}8\\text{ s (2}\\times\\text{ DDR5 + CPU copy)}',
                    note: 'GPUDirect Storage (GDS) streams NVMe → GPU BAR1 at near wire rate (~50–55 GB/s across RAID0 Gen5 NVMe); host page-cache bounce copies saturate DDR5 and stall CPU cores.',
                  },
                  {
                    label: '2. KV-Cache (Key-Value attention cache) Tiering: Latency vs. Capacity',
                    tex: '\\text{HBM3e (80–192 GB, 3.35–8 TB/s)} \\to \\text{DDR5 (~90 ns)} \\to \\text{CXL.mem (~300 ns)} \\to \\text{NVMe (~100 }\\mu\\text{s)}',
                    note: 'Cold session KV-caches parked in CXL.mem load ~300× faster than NVMe swap, keeping multi-turn TTFT (Time To First Token) sub-millisecond on follow-up prompts.',
                  },
                ]}
              />
              <div className="lab-grid-4" style={{ fontSize: '0.75rem' }}>
                <div className="panel-box" style={{ padding: '0.42rem 0.58rem', borderTop: '3px solid var(--purple)' }}>
                  <strong>Dedicated GPU</strong>
                  <div style={{ color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    Training &amp; 70B+ LLM serving; full NVLink + HBM3e bandwidth.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.42rem 0.58rem', borderTop: '3px solid var(--ok)' }}>
                  <strong>Hardware MIG</strong>
                  <div style={{ color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    Untrusted multi-tenant inference; hard SM/L2/HBM silicon walls.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.42rem 0.58rem', borderTop: '3px solid var(--accent)' }}>
                  <strong>NVIDIA MPS</strong>
                  <div style={{ color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    Same-tenant small models packed spatially; shared L2/fault domain.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.42rem 0.58rem', borderTop: '3px solid var(--warn)' }}>
                  <strong>Time-Slicing</strong>
                  <div style={{ color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    Dev/notebooks only; no memory limits and ms context-switch jitter.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both sizing calculations step by step so the architectural bottlenecks are concrete:
              </p>
              <ol>
                <li>
                  <strong>Checkpoint Load Derivation (GDS vs. Host Bounce):</strong> A 70-billion-parameter model in FP16 (2 bytes/weight) occupies <code>70 &times; 10<sup>9</sup> &times; 2 B &approx; 140 GB</code> (and a 405B FP8 model occupies ~405 GB). Across a PCIe Gen5 x16 link (~64 GB/s theoretical, ~50–55 GB/s sustained payload rate), <strong>GPUDirect Storage (GDS)</strong> streams checkpoints from striped Gen5 NVMe directly into GPU BAR1: <code>140 GB / 55 GB/s &approx; 2.5 s</code>. By contrast, the legacy host-bounce path reads NVMe into the Linux page cache (DMA #1), copies via the CPU into a pinned <code>cudaHostAlloc</code> buffer, and DMAs again to the GPU (DMA #2)—traversing host DDR5 twice, saturating CPU memory channels, and stretching load time to ~5–8 s per GPU.
                </li>
                <li>
                  <strong>4-Tier KV-Cache Latency Ladder:</strong> During multi-turn LLM serving, active conversation Key-Value caches must sit in <strong>HBM3e</strong> (80–192 GB/GPU at 3.35–8 TB/s, ~tens of ns on-package) so token generation stays compute/HBM-bound. When active + idle sessions outgrow HBM, tiering walks down: <strong>Local DDR5</strong> (~90 ns, ~400 GB/s) &rarr; <strong>CXL.mem far memory</strong> (~250–400 ns, ~3&times; slower than DDR5, yet load/store cache-coherent) &rarr; <strong>NVMe SSD swap</strong> (~100 &micro;s, ~300&times; slower than CXL.mem). Keeping paused-session KV-caches in CXL.mem avoids 100 &micro;s NVMe page faults and keeps follow-up Time-To-First-Token (TTFT) sub-millisecond.
                </li>
              </ol>
              <p>
                Pair that tiering ladder with the right GPU sharing mode: dedicated GPUs for training/70B+ serving, Hardware MIG for untrusted multi-tenant isolation, MPS for same-tenant throughput packing, and Time-Slicing strictly for dev/staging.
              </p>
            </>
          ),
        },
        {
          id: 'slide-gpu-cxl-live-playbook',
          title: 'Live Fleet Playbook: GPU/CXL CLI & Host-OS Production Traps',
          subtitle: '30-second Linux 6.x verification commands plus the two silent bare-metal/Kubernetes GPU outages',
          tag: 'Practice · SRE Triage',
          takeaway:
            'Always verify PCIe topology (nvidia-smi topo -m), MIG/CXL sysfs state, and watch for PCIe ACS P2P bounce-routing and PyTorch pin_memory=True host cgroup OOMKills.',
          visual: (
            <div className="lab-grid-2" style={{ fontSize: '0.76rem' }}>
              <div className="panel-box" style={{ padding: '0.52rem 0.72rem', borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.28rem' }}>
                  Live Linux 6.x Inspection Commands
                </div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    fontSize: '0.68rem',
                    lineHeight: 1.5,
                    background: 'var(--bg-code)',
                    padding: '0.45rem 0.55rem',
                    borderRadius: 6,
                    color: 'var(--text)',
                    overflowX: 'auto',
                  }}
                >
                  {`# 1. GPU NVLink vs PCIe P2P matrix & MIG slices
nvidia-smi topo -m
nvidia-smi mig -lgip && nvidia-smi mig -lgi
dcgmi dmon -e 1001,1002,1003   # SM / Tensor / HBM util

# 2. CXL.mem topology, NUMA tiers & DAMON
numactl -H && cxl list -u
ls /sys/kernel/mm/memory_tiers/ /sys/kernel/mm/memory_tiering/
ls /sys/kernel/mm/damon/admin/`}
                </pre>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--danger)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--danger)', marginBottom: '0.18rem' }}>
                    Trap 1: PCIe ACS Forcing Root-Complex Bounce
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    <strong>PCIe Access Control Services (ACS)</strong> on PCIe switches forces GPU↔NVMe/NIC P2P DMA
                    traffic up to the CPU Root Complex (slashing GDS/RDMA bandwidth and spiking CPU PCIe utilization)
                    until ACS is disabled on P2P switches (<code>nvidia-smi topo -m</code> shows <code>PHB</code> [crossing a PCIe Host Bridge] or <code>SYS</code> [crossing CPU sockets] instead of <code>PIX</code> [direct single-PCIe-switch P2P]).
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--warn)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--warn)', marginBottom: '0.18rem' }}>
                    Trap 2: PyTorch <code>pin_memory=True</code> Host Cgroup OOM
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    PyTorch <code>DataLoader(pin_memory=True)</code> and NCCL staging call <code>cudaHostAlloc()</code>,
                    pinning (<code>mlock</code>-like) host DRAM pages as <code>Unevictable</code>. That inflates pod
                    cgroup <code>memory.current</code> until kubelet OOMKills the training pod while{' '}
                    <code>nvidia-smi</code> shows plenty of free GPU HBM!
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through each live diagnostic command in order during bare-metal or Kubernetes GPU triage:
              </p>
              <ol>
                <li>
                  <strong><code>nvidia-smi topo -m</code> &amp; <code>mig</code>:</strong> Inspect the GPU-to-GPU and GPU-to-NIC interconnect matrix. Healthy H100/B200 servers show <code>NV18</code> (NVLink) between GPUs and <code>PIX</code> (same PCIe switch) between a GPU and its paired RDMA NIC/NVMe. Seeing <code>PHB</code> (PCIe Host Bridge) or <code>SYS</code> (cross-socket QPI/UPI) means PCIe ACS or NUMA misplacement is bouncing GPUDirect traffic through the CPU Root Complex. Use <code>mig -lgip</code> (supported profiles) and <code>-lgi</code> (active instances) to verify hardware silicon slices.
                </li>
                <li>
                  <strong><code>dcgmi dmon -e 1001,1002,1003</code>:</strong> Streams Data Center GPU Manager telemetry—SM Active (<code>1001</code>), SM Occupancy (<code>1002</code>), and Tensor/DRAM bandwidth utilization (<code>1003</code>)—at sub-second cadence to distinguish compute-bound kernels from PCIe/host-input stalls.
                </li>
                <li>
                  <strong><code>numactl -H &amp;&amp; cxl list -u</code>:</strong> <code>numactl -H</code> reveals whether CXL.mem is mounted as a CPU-less NUMA node (0 CPUs, non-zero memory, higher distance in the NUMA distance matrix), while <code>cxl list -u</code> dumps CXL root decoders, switches, memdevs, and active regions in human-readable JSON.
                </li>
                <li>
                  <strong>Sysfs Tiering &amp; DAMON (<code>/sys/kernel/mm/memory_tiers/</code> &amp; <code>damon/admin/</code>):</strong> <code>memory_tiers/</code> confirms how Linux ranked DDR5 (<code>memory_tier4</code>) above CXL.mem (<code>memory_tier22</code>) for demotion order, while <code>damon/admin/</code> exposes live kdamond sampling intervals, monitored virtual/physical regions, and active DAMOS demotion quotas.
                </li>
              </ol>
              <Callout kind="pitfall" title="Silent Host-OS GPU Outage Pattern">
                Always check pod host RAM alongside GPU HBM: PyTorch <code>DataLoader(pin_memory=True)</code> pins host pages as <code>Unevictable</code>, inflating cgroup <code>memory.current</code> until kubelet OOMKills the training pod even when <code>nvidia-smi</code> reports plenty of free GPU memory!
              </Callout>
            </>
          ),
        },
        {
          id: 'slide-check-gpu-cxl',
          title: 'Retrieval Check: Multi-Tenant GPUs & CXL Tiered Memory',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check · 12.2.1',
          visual: (
            <CheckQuestion
              scenario="You run a multi-tenant AI inference cluster on H100 GPUs. Paying customers share physical GPUs and require strict fault + p99 latency isolation (one tenant’s buggy CUDA kernel must NEVER crash or throttle another). Meanwhile, idle LLM session KV-caches (Key-Value attention caches) exceed local DDR5 by 3× and need <1 µs read latency when a user sends a follow-up prompt."
              prompt="Which hardware + Linux OS combination solves BOTH requirements?"
              options={[
                {
                  id: 'a',
                  label: 'GPU Time-Slicing + NVMe swap space on local Gen5 SSDs',
                  detail: 'Context-switch whole GPU and page cold KV-caches to NVMe.',
                },
                {
                  id: 'b',
                  label: 'NVIDIA MPS spatial sharing + Linux HMM demand paging directly to SSD',
                  detail: 'Shared CUDA context for tenants with file-backed swap.',
                },
                {
                  id: 'c',
                  label: 'Hardware MIG (orchestrated via Kubernetes DRA) + CXL.mem CPU-less NUMA tier with DAMON/NUMA balancing',
                  detail: 'Silicon-isolated SM/L2/HBM partitions + ~300 ns coherent far-memory tier.',
                },
                {
                  id: 'd',
                  label: 'Standard Kubernetes integer GPU plugin + disabling cgroup memory limits',
                  detail: 'Rely on host page cache and Linux OOM killer.',
                },
              ]}
              correctId="c"
              explanation="Hardware MIG (Option C) physically partitions SMs, L2 cache slices, and HBM memory controllers so one tenant cannot cause L2 noisy-neighbor jitter or crash a sibling’s GPU context (unlike MPS or Time-Slicing), while Kubernetes DRA schedules MIG slices cleanly. For cold KV-caches needing <1 µs access, CXL.mem exposed as a CPU-less NUMA node gives ~250–400 ns coherent load/store latency—300× faster than ~100 µs NVMe swap—with DAMON/NUMA tiering automatically demoting cold pages and promoting hot sessions back to local DDR5."
            />
          ),
          notes: (
            <p>
              Notice why each distractor fails one of the two hard constraints: Time-Slicing and MPS share L2 cache/HBM and lack hard fault isolation between untrusted paying tenants; NVMe SSD swap (~50–100 µs per 4 KiB page fault) violates the sub-microsecond read requirement by two orders of magnitude. Only <strong>Hardware MIG + CXL.mem tiering</strong> satisfies both silicon isolation and sub-microsecond cold-memory access.
            </p>
          ),
        },
      ],
    },
  ],
};

export const verifiedBootAndCrossOsTopic: Topic = {
  id: 'verified-boot-and-cross-os',
  number: '12.3',
  title: 'Verified Boot, Immutable OSs & Cross-OS Rosetta Stone (Linux / NT / XNU)',
  summary:
    'Cryptographic fleet integrity from UEFI Secure Boot and TPM 2.0 to dm-verity Merkle rootfs, supply-chain execution forensics via XZ Utils (CVE-2024-3094), and a Staff-level architectural map across Linux, Windows NT, and macOS XNU.',
  status: 'ready',
  sections: [
    {
      id: 'fleet-integrity-and-cross-os-architecture',
      number: '12.3.1',
      title: 'Verified Boot, XZ Utils IFUNC Forensics & Linux / NT / XNU Rosetta Stone',
      depth: 'sota',
      summary:
        'Cryptographic boot chains, immutable rootfs verification, how a build-time IFUNC hook hijacked OpenSSH, and how Windows NT (IRP/IOCP) and macOS XNU (Mach/BSD/kqueue/PPL/PAC) map onto Linux internals.',
      prerequisites: [
        'Chapter 2 (ELF dynamic linking, shared libraries, GOT/PLT)',
        'Chapter 6 (Block devices & VFS)',
        'Chapter 7 (epoll & io_uring async I/O)',
      ],
      terms: [
        'UEFI Secure Boot',
        'TPM 2.0 Measured Boot (PCR)',
        'dm-verity',
        'Merkle Tree',
        'fs-verity',
        'IMA / EVM',
        'STT_GNU_IFUNC',
        'Windows NT Object Manager & IRPs',
        'IOCP (I/O Completion Ports)',
        'Proactor vs. Reactor',
        'XNU (Mach + BSD)',
        'kqueue & Grand Central Dispatch',
        'Apple Silicon PPL & PAC',
      ],
      slides: [
        {
          id: 'slide-verified-boot-immutable-os',
          title: 'Chain of Trust & Immutable Fleet OSs (Secure Boot → dm-verity)',
          subtitle: 'Cryptographically proving every byte from motherboard firmware to read-only rootfs blocks',
          tag: 'SOTA · Fleet Integrity',
          fragments: 3,
          takeaway:
            'Immutable fleet OSs (Bottlerocket, Talos, Android, ChromeOS) extend hardware Root of Trust through TPM 2.0 PCR measurements into a read-only dm-verity Merkle-tree rootfs—turning any disk tampering into an immediate I/O error.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <VerifiedBootChainSvg />
              <div className="lab-grid-3" style={{ fontSize: '0.78rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.65rem', borderLeft: '3px solid var(--accent)' }}>
                    <strong>Secure Boot vs. Measured Boot:</strong> Anchored in a <strong>Hardware RoT (Root of Trust)</strong>, <strong>UEFI Secure Boot</strong> checks signatures against enrolled <strong>PK / KEK / db</strong> (Platform Key / Key Exchange Key / Signature Database) keys. <strong>TPM 2.0 (Trusted Platform Module — tamper-resistant security chip) Measured Boot</strong> hashes every stage into append-only <strong>PCRs (Platform Configuration Registers)</strong> (<code>tpm2_pcrread</code>) for attestation.
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.65rem', borderLeft: '3px solid var(--ok)' }}>
                    <strong><code>dm-verity</code> (device-mapper Block Merkle Tree):</strong> Hashes every 4 KiB block of a read-only rootfs into a Merkle Tree whose signed root hash sits in initramfs (inspect live via <code>veritysetup status &lt;name&gt;</code>)—tampering returns <code>EIO</code> or panics.
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.65rem', borderLeft: '3px solid var(--warn)' }}>
                    <strong><code>fs-verity</code> &amp; IMA/EVM:</strong> For writable storage, <strong><code>fs-verity</code></strong> verifies per-file Merkle trees, while Linux <strong>IMA (Integrity Measurement Architecture)</strong> &amp; <strong>EVM (Extended Verification Module)</strong> attest/appraise file &amp; xattr integrity at runtime.
                  </div>
                </Fragment>
              </div>
              <div className="panel-box mono" style={{ padding: '0.42rem 0.7rem', background: 'var(--bg-subtle)', fontSize: '0.71rem', color: 'var(--text-secondary)', borderLeft: '3px solid var(--ok)' }}>
                <strong style={{ color: 'var(--ok)' }}>Worked <code>dm-verity</code> Merkle Sizing (1 GiB Rootfs, 4 KiB Blocks, SHA-256 = 32 B):</strong>{' '}
                262,144 data blocks · <code>4096/32 = 128</code> hashes/block → L0 = 2,048 blocks (8 MiB), L1 = 16, L2 = 1 root (~<strong>0.8%</strong> overhead; cold read checks <strong>3 hashes</strong>).{' '}
                <strong>CLI:</strong> <code>mokutil --sb-state</code> · <code>veritysetup status &lt;name&gt;</code> · <code>tpm2_pcrread</code> · <code>readelf -sW /lib/*/liblzma.so.5 | grep IFUNC</code>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Traditional mutable Linux servers (<code>apt upgrade</code> in place over years of SSH sessions) suffer from configuration drift and persistent rootkits: if an attacker gains temporary root, they can quietly trojanize <code>/usr/sbin/sshd</code> or drop a malicious kernel module that survives reboot.
              </p>
              <p>
                Modern cloud &amp; mobile fleets eliminate persistent OS tampering via <strong>Verified Boot + Immutable Rootfs</strong>:
              </p>
              <ol>
                <li>
                  <strong>UEFI Secure Boot</strong> checks the cryptographic signature of the bootloader and Linux kernel image against firmware-enrolled keys before jumping to them.
                </li>
                <li>
                  <strong>TPM 2.0 Measured Boot</strong> computes a running cryptographic hash chain into hardware <strong>Platform Configuration Registers (PCRs)</strong>. Because the <code>extend</code> operation is one-way (<code>SHA256(old || new)</code>), malware booted later cannot forge clean PCR values—allowing a fleet control plane to verify a host&rsquo;s exact boot state remotely before releasing TLS keys or secrets!
                </li>
                <li>
                  <strong><code>dm-verity</code></strong> verifies every 4 KiB block read from the read-only root partition against a pre-built Merkle tree whose root hash was embedded inside the signed kernel/initramfs. Because verification happens page-by-page lazily on read (and caches verified pages in RAM), boot remains fast even for multi-gigabyte images.
                </li>
              </ol>
              <Callout kind="production" title="Atomic A/B Fleet Upgrades">
                Systems like <strong>AWS Bottlerocket</strong>, <strong>Talos Linux</strong>, <strong>ChromeOS</strong>, and <strong>Android</strong> ship with no package manager (and often no SSH shell!). Updates write a new signed image to an inactive Partition B, reboot into B, and automatically roll back to Partition A if health checks fail.
              </Callout>
            </>
          ),
          terms: ['UEFI Secure Boot', 'TPM 2.0 Measured Boot (PCR)', 'dm-verity', 'Merkle Tree', 'fs-verity', 'IMA / EVM'],
          references: [
            {
              label: 'Linux Kernel Documentation — dm-verity (Documentation/admin-guide/device-mapper/verity.rst) & fs-verity (Documentation/filesystems/fsverity.rst)',
              authors: 'Will Drewry, Eric Biggers et al. (Linux Kernel)',
              year: 2019,
              note: 'Block-level and file-level Merkle-tree cryptographic integrity verification in mainline Linux.',
            },
          ],
        },
        {
          id: 'slide-xz-utils-ifunc-forensics',
          title: 'Supply-Chain Execution Forensics: XZ Utils (CVE-2024-3094)',
          subtitle: 'How a poisoned test archive used glibc STT_GNU_IFUNC to hijack OpenSSH before main() even ran',
          tag: 'SOTA · Dynamic Linker Forensics',
          takeaway:
            'Verified Boot stops offline disk tampering, but a build-time supply-chain backdoor ships inside the signed binary—and ELF STT_GNU_IFUNC lets any transitive library run Ring-3 resolver code before main().',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SequenceDiagram
                title="CVE-2024-3094 (XZ Utils 5.6.0/5.6.1, March 2024) — Execution Hijack Timeline"
                actors={[
                  { id: 'build', label: 'Distro Build', sublabel: 'xz tarball' },
                  { id: 'ld', label: 'ld-linux.so', sublabel: 'ELF Linker' },
                  { id: 'lzma', label: 'liblzma.so', sublabel: 'Via libsystemd' },
                  { id: 'sshd', label: 'OpenSSH sshd', sublabel: 'Auth Path' },
                ]}
                steps={[
                  {
                    from: 'build',
                    to: 'lzma',
                    label: 'Malicious m4 macro injects obfuscated .o from binary test file',
                    detail:
                      'Clean git repo hid the payload inside binary test archives in the release tarball. During Debian/Fedora .deb/.rpm builds, a modified build script compiled the backdoor directly into liblzma.so—which the distro then legitimately signed!',
                  },
                  {
                    from: 'sshd',
                    to: 'ld',
                    label: 'sshd starts → loads libsystemd.so → transitively loads liblzma.so',
                    detail:
                      'Upstream OpenSSH does not even link liblzma directly! However, distro patches added systemd sd_notify() support via libsystemd, which pulls in liblzma as a transitive ELF DT_NEEDED (shared-library dependency header) entry.',
                  },
                  {
                    from: 'ld',
                    to: 'lzma',
                    label: 'Dynamic linker invokes STT_GNU_IFUNC resolver before main()',
                    detail:
                      'ELF STT_GNU_IFUNC (GNU Indirect Function) is normally used to pick CPU-optimized routines (e.g., AVX2 vs. SSE2) at load time. ld-linux.so executes the backdoor’s IFUNC resolver automatically during symbol binding.',
                    kind: 'fault',
                  },
                  {
                    from: 'lzma',
                    to: 'sshd',
                    label: 'Resolver hooks RSA_public_decrypt() in sshd’s GOT!',
                    detail:
                      'Checking that argv[0] is /usr/sbin/sshd, the payload installs an audit/GOT (Global Offset Table — dynamic linker function-pointer table) hook intercepting OpenSSH’s RSA_public_decrypt(). A crafted client cert signed with the attacker’s Ed448 key triggers silent pre-auth remote code execution!',
                    kind: 'fault',
                  },
                  {
                    from: 'sshd',
                    to: 'build',
                    label: 'Discovered via +500 ms SSH login latency & Valgrind errors!',
                    detail:
                      'PostgreSQL developer Andres Freund investigated why SSH logins on Debian Sid were ~500 ms slower than normal and using extra CPU—exposing one of the most sophisticated open-source supply-chain attacks in history days before stable distro release.',
                    kind: 'return',
                    cost: '+500 ms anomaly',
                  },
                ]}
              />
              <div className="lab-banner lab-banner--warn" style={{ padding: '0.42rem 0.72rem', fontSize: '0.78rem' }}>
                <strong>Why This Connects Chapters 2, 11 &amp; 12:</strong> Every extra transitive shared library in a privileged daemon&rsquo;s <code>ldd</code> graph expands its Ring-3 <strong>TCB (Trusted Computing Base — all code trusted not to subvert security)</strong>—and disciplined performance profiling (Chapter 11!) caught a nation-state backdoor purely from a 500 ms latency regression.
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>CVE-2024-3094</strong> (March 2024) is the canonical Staff-level case study showing why <em>cryptographic image signing alone (<code>dm-verity</code> / Secure Boot) is necessary but NOT sufficient</em>. If an attacker compromises an upstream dependency&rsquo;s release artifact <em>before</em> the OS vendor compiles and signs the package, the poisoned binary carries a 100% valid signature and passes every <code>dm-verity</code> Merkle check!
              </p>
              <p>
                Mechanically, the exploit abused an obscure but standard ELF dynamic-linker feature from Chapter 2&rsquo;s loader pipeline: <strong><code>STT_GNU_IFUNC</code> (GNU Indirect Function)</strong>. Normally, libraries like <code>glibc</code> and <code>liblzma</code> mark performance-critical functions (like <code>crc64</code> or <code>memcpy</code>) as <code>IFUNC</code> symbols so <code>ld-linux.so</code> calls a small C resolver function at process startup to pick the fastest CPU instruction set (SSE4, AVX2, AVX-512) and writes the winning address into the <strong>GOT (Global Offset Table)</strong>. Because <code>liblzma</code>&rsquo;s <code>IFUNC</code> resolver ran during <code>ld.so</code> relocation <em>before <code>_dl_protect_relro</code> sealed <code>PT_GNU_RELRO</code></em> read-only, the malicious resolver retained write access and redirected OpenSSH&rsquo;s <code>RSA_public_decrypt</code> function pointer to its own backdoor hook.
              </p>
              <Callout kind="invariant" title="Minimize Transitive Dependencies & Privilege Domains">
                Following the XZ incident, OpenSSH removed its direct <code>libsystemd</code> linkage (using a standalone minimal socket notifier instead), proving a core OS engineering rule: privileged network daemons should link the absolute minimum set of shared libraries and isolate authentication parsers inside unprivileged sandboxes (Landlock / seccomp / privilege-separated children).
              </Callout>
            </>
          ),
          terms: ['STT_GNU_IFUNC', 'GOT (Global Offset Table)', 'RELRO', 'CVE-2024-3094'],
          references: [
            {
              label: 'oss-security — backdoor in upstream xz/liblzma leading to ssh server compromise (CVE-2024-3094)',
              authors: 'Andres Freund',
              venue: 'oss-security mailing list',
              year: 2024,
              note: 'Original March 29, 2024 disclosure triggered by a ~500 ms SSH latency investigation and Valgrind diagnostics.',
            },
          ],
        },
        {
          id: 'slide-nt-and-xnu-foundations',
          title: 'Inside Windows NT & macOS XNU Before the Rosetta Stone',
          subtitle: 'Unpacking NT’s Object Manager, IRP filter stack & DPCs alongside XNU’s Mach tasks/ports + BSD fusion',
          tag: 'Foundational Architecture',
          fragments: 2,
          takeaway:
            'Windows NT models every resource as an Object Manager HANDLE and drives I/O via async IRPs + DPCs; macOS XNU fuses Mach capability ports/VM with BSD POSIX/kqueue inside one Ring-0 kernel.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.77rem', padding: '0.46rem 0.72rem' }}>
                <strong>Why Study NT &amp; XNU Alongside Linux?</strong> Linux is only one of three production kernel families. Before mapping equivalents in the Rosetta Stone next, ground the two non-Linux architectures: <strong>Windows NT</strong> manages every kernel resource as a security-tagged object behind async driver packet stacks, while <strong>macOS/iOS XNU</strong> (&ldquo;X is Not Unix&rdquo;) fuses a Mach capability core with a BSD POSIX layer in one Ring-0 address space.
              </div>
              <div className="lab-grid-2" style={{ fontSize: '0.77rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Windows NT Executive Architecture
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>Object Manager &amp; <code>HANDLE</code>:</strong> Unlike POSIX&rsquo;s filesystem-centric{' '}
                        <code>fd</code>, NT unifies files, processes, threads, mutexes, and registry keys under a kernel
                        namespace with uniform <strong>ACL (Access Control List)</strong> security descriptors and per-process <code>HANDLE</code> tables.
                      </li>
                      <li>
                        <strong>Async <code>IRP</code> Driver Stack:</strong> Every I/O request is a heap packet (
                        <code>I/O Request Packet</code>) routed asynchronously through stacked filter drivers (antivirus, BitLocker,
                        NTFS, NVMe) toward <code>IOCP</code> completion.
                      </li>
                      <li>
                        <strong><code>DIRQL</code> &rarr; <code>DPC</code>:</strong> Hardware <strong>ISRs (Interrupt Service Routines)</strong> run briefly at high{' '}
                        <strong><code>DIRQL</code> (Device Interrupt Request Level)</strong> and queue a <strong>Deferred Procedure Call (<code>DPC</code>)</strong> at{' '}
                        <code>DISPATCH_LEVEL</code> (NT&rsquo;s exact counterpart to Linux <code>softirq</code>).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      macOS / iOS XNU Hybrid Architecture
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>Mach Core (Tasks, Threads &amp; Ports):</strong> Owns virtual memory objects, preemption,
                        and capability-based <strong>Mach Ports</strong> (unforgeable IPC rights used by <strong>XPC</strong> [Apple&rsquo;s structured IPC framework],{' '}
                        <code>launchd</code>, and sandboxed macOS/iOS apps).
                      </li>
                      <li>
                        <strong>Co-Located BSD Layer:</strong> Linked into the same Ring-0 address space to provide POSIX
                        PIDs, VFS/APFS, TCP/IP sockets, and <strong><code>kqueue</code></strong> without microkernel IPC
                        trap overhead.
                      </li>
                      <li>
                        <strong><code>DriverKit</code> Userspace Isolation:</strong> Legacy Ring-0 <code>kext</code>s (kernel extensions) are
                        deprecated; hardware drivers run in unprivileged Ring-3 <code>DriverKit</code> processes talking
                        via Mach IPC!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Windows NT Object Manager', 'IRP', 'DPC', 'XNU', 'Mach Ports', 'DriverKit'],
          notes: (
            <>
              <p>
                Walk through the two non-Linux architectures layer by layer so every entry in the Rosetta Stone on the next slide feels mechanical rather than memorized:
              </p>
              <ol>
                <li>
                  <strong>Windows NT — Uniform Objects (<code>HANDLE</code>):</strong> Where Unix/Linux tries to model everything as a path or file descriptor in VFS (requiring separate syscalls for SysV/POSIX semaphores, processes, and registry-free config), NT puts an <strong>Object Manager</strong> at the center of the kernel. Processes, threads, files, events, sections (shared memory), and registry keys are all kernel objects governed by one <strong>ACL (Access Control List)</strong> security check at open time, returning an opaque per-process integer index called a <code>HANDLE</code>.
                </li>
                <li>
                  <strong>Windows NT — Async <code>IRP</code> &amp; <code>DIRQL</code> &rarr; <code>DPC</code>:</strong> Because NT was designed from day one around asynchronous I/O, every read/write/ioctl allocates an <strong><code>IRP</code> (I/O Request Packet)</strong> passed down a stack of layered drivers (e.g., EDR/antivirus minifilter &rarr; BitLocker volume encryption &rarr; NTFS filesystem &rarr; NVMe storport driver). When the NVMe controller raises a hardware interrupt, the CPU jumps to the driver&rsquo;s <strong>ISR</strong> at elevated <strong>DIRQL</strong> (masking lower interrupts), acknowledges the device in microseconds, and queues a <strong>DPC (Deferred Procedure Call)</strong> at <code>DISPATCH_LEVEL</code>—directly analogous to Linux&rsquo;s top-half IRQ &rarr; <code>softirq</code> split—which completes the <code>IRP</code> and posts a packet to the app&rsquo;s <strong>IOCP</strong>.
                </li>
                <li>
                  <strong>macOS / iOS XNU — Mach + BSD Hybrid:</strong> Pure microkernels (like classic Mach 3.0) paid a painful IPC context-switch tax whenever a filesystem or network stack lived in separate servers. Apple&rsquo;s <strong>XNU</strong> solves this by linking the <strong>Mach</strong> core (address spaces/tasks, threads, scheduler, VM objects, and capability <strong>Mach Ports</strong>) directly with the <strong>BSD</strong> subsystem (POSIX PIDs, VFS, APFS, sockets, <code>kqueue</code>) inside a single Ring-0 address space—using Mach ports and <strong>XPC</strong> cleanly across Ring-3 app sandboxes.
                </li>
                <li>
                  <strong>XNU <code>DriverKit</code> Shift:</strong> Notice the exact parallel to Chapter 12.1&rsquo;s post-CrowdStrike lesson: Apple deprecated third-party Ring-0 C++ <code>kext</code>s (kernel extensions) and moved USB, NIC, audio, and HID drivers into unprivileged Ring-3 <strong><code>DriverKit</code></strong> user processes communicating with the kernel over Mach IPC, isolating driver crashes to a single restartable userspace daemon.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'slide-cross-os-rosetta-stone',
          title: 'Cross-OS Architectural Rosetta Stone: Linux ↔ Windows NT ↔ macOS XNU',
          subtitle: 'Translating Staff-level OS mental models cleanly across all three dominant production kernels',
          tag: 'SOTA · Cross-OS Map',
          takeaway:
            'All three major OSs solve the same hardware problems with distinct kernel philosophies: Linux favors monolithic POSIX/VFS simplicity, Windows NT favors layered async IRPs & an Object Manager, and macOS XNU fuses Mach IPC with BSD.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <table className="state-trace-table" style={{ fontSize: '0.77rem' }}>
                <thead>
                  <tr>
                    <th style={{ width: '16%' }}>Subsystem</th>
                    <th style={{ width: '27%' }}>Linux (6.x)</th>
                    <th style={{ width: '29%' }}>Windows NT (11 / Server)</th>
                    <th style={{ width: '28%' }}>macOS / iOS XNU (Darwin)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Kernel Architecture</td>
                    <td>
                      <strong>Monolithic</strong> (loadable modules + verified <strong>eBPF</strong>)
                    </td>
                    <td>
                      <strong>Layered Hybrid</strong> (Executive + <strong>HAL</strong> [Hardware Abstraction Layer] + <strong>Object Manager</strong>)
                    </td>
                    <td>
                      <strong>Hybrid Mach + BSD</strong> (&ldquo;X is Not Unix&rdquo; in one Ring-0 space)
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Uniform Resource Handle</td>
                    <td>
                      <code>int fd</code> (everything is a VFS file descriptor)
                    </td>
                    <td>
                      <code>HANDLE</code> via <strong>Object Manager</strong> (files, mutexes, procs, registry)
                    </td>
                    <td>
                      Dual: BSD <code>fd</code> + <strong>Mach Ports</strong> (capability IPC rights)
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Interrupt Deferral</td>
                    <td>
                      Hard IRQ → <strong>softirq</strong> / threaded IRQ / workqueue
                    </td>
                    <td>
                      ISR (<strong>DIRQL</strong>, Device IRQ Level) → <strong>DPC (Deferred Procedure Call)</strong> at <code>DISPATCH_LEVEL</code>
                    </td>
                    <td>
                      Hardware <strong>FIQ</strong> (Fast IRQ)/IRQ → <strong>I/O Kit WorkLoop</strong> / Mach thread
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Driver I/O Pipeline</td>
                    <td>
                      <code>bio</code> / <code>sk_buff</code> / VFS ops
                    </td>
                    <td>
                      <strong>IRPs (I/O Request Packets)</strong> passed async down layered driver stacks
                    </td>
                    <td>
                      <strong>I/O Kit</strong> (restricted C++ driver classes) + <strong>DriverKit</strong> (userspace!)
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Scalable Async I/O &amp; Thread Pool</td>
                    <td>
                      <code>epoll</code> (Reactor) &amp; <strong><code>io_uring</code></strong> (Proactor)
                    </td>
                    <td>
                      <strong>IOCP (I/O Completion Ports)</strong> (Proactor) + Win32 Thread Pool
                    </td>
                    <td>
                      <strong><code>kqueue</code></strong> (unified Reactor) + <strong>GCD (Grand Central Dispatch)</strong>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Default Filesystem</td>
                    <td>
                      <code>ext4</code> / <code>XFS</code> / <code>btrfs</code> (journal / CoW)
                    </td>
                    <td>
                      <strong>NTFS</strong> (Master File Table [MFT] + <strong>USN</strong> [Update Sequence Number] journal + ACLs)
                    </td>
                    <td>
                      <strong>APFS</strong> (Copy-on-Write clones, snapshots, per-file encryption)
                    </td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Kernel Hardening</td>
                    <td>
                      KASLR, LSM/BPF LSM, Landlock, Rust-for-Linux
                    </td>
                    <td>
                      <strong>VBS / HVCI</strong> (Virtualization-Based Security / Hypervisor Code Integrity)
                    </td>
                    <td>
                      <strong>Apple Silicon PPL &amp; PAC</strong> (silicon pointer signing &amp; intra-kernel wall)
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="lab-banner" style={{ padding: '0.42rem 0.72rem', fontSize: '0.78rem' }}>
                <strong>Key Structural Insight:</strong> Notice how Windows <strong>HVCI</strong> and Apple <strong>PPL</strong> both create a <em>higher-privilege silicon wall below Ring 0</em> so even a compromised kernel driver cannot silently patch executable kernel code or forge page tables!
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff engineers frequently jump between Linux cloud backends, Windows enterprise/gaming/Azure infrastructure, and macOS developer/iOS mobile fleets. Understanding the exact architectural equivalents prevents false assumptions (for example, assuming macOS <code>fork()</code> is as cheap and thread-safe as Linux, or wondering why Windows uses <code>CreateProcess</code> instead of <code>fork + exec</code>—because NT&rsquo;s Object Manager and subsystem architecture was designed cleanly around direct process creation rather than copy-on-write process cloning!).
              </p>
              <p>
                Three cross-OS design details worth cementing:
              </p>
              <ul>
                <li>
                  <strong>Windows NT IRPs &amp; DPCs:</strong> Every Windows I/O operation is packaged into a heap-allocated <strong>IRP (I/O Request Packet)</strong> that flows asynchronously down a stack of filter drivers (antivirus, encryption, filesystem, disk). When a hardware interrupt fires, the ISR executes briefly at high IRQL and queues a <strong>DPC (Deferred Procedure Call)</strong>—the direct counterpart to Linux&rsquo;s <code>softirq</code>.
                </li>
                <li>
                  <strong>macOS XNU Hybrid Kernel:</strong> Combines the <strong>Mach</strong> core (tasks, threads, virtual memory, and capability-based <strong>Mach ports</strong> for IPC) with the <strong>BSD</strong> subsystem (POSIX syscalls, VFS, TCP/IP stack, <code>kqueue</code>). Rather than paying microkernel IPC overhead between Mach and BSD, Apple links both inside a single Ring-0 address space while pushing third-party hardware drivers out to userspace via <strong>DriverKit</strong>.
                </li>
                <li>
                  <strong>Grand Central Dispatch (GCD):</strong> Apple&rsquo;s user-kernel cooperative thread-pool runtime (<code>libdispatch</code>) maps lightweight queues onto kernel-managed <code>pthread</code> workqueues so apps avoid spawning hundreds of idle threads.
                </li>
              </ul>
            </>
          ),
          terms: [
            'Windows NT Object Manager & IRPs',
            'DPC (Deferred Procedure Call)',
            'XNU (Mach + BSD)',
            'Mach Ports',
            'kqueue & Grand Central Dispatch',
            'VBS / HVCI',
          ],
          references: [
            {
              label: 'Windows Internals, 7th Edition (Parts 1 & 2)',
              authors: 'Pavel Yosifovich, Alex Ionescu, Mark E. Russinovich, David A. Solomon',
              venue: 'Microsoft Press',
              year: 2017,
              note: 'Definitive reference for Windows NT Object Manager, IRPs, DPCs, IOCP, NTFS, and VBS/HVCI.',
            },
            {
              label: 'Mac OS X and iOS Internals / *OS Internals (Vol. I–III)',
              authors: 'Jonathan Levin / Amit Singh',
              year: 2019,
              note: 'Detailed architectural breakdown of XNU Mach+BSD, Mach ports, kqueue, GCD, and APFS.',
            },
          ],
        },
        {
          id: 'slide-proactor-reactor-and-ppl-pac',
          title: 'Deep Dive: Proactor vs. Reactor & Silicon Kernel Walls (PPL / PAC)',
          subtitle: 'Why Windows IOCP anticipated io_uring by 25 years—and how Apple Silicon splits Ring 0 in hardware',
          tag: 'SOTA · Cross-OS Primitives',
          fragments: 2,
          takeaway:
            'IOCP and io_uring unify async file and network I/O via the completion-based Proactor model, while Apple Silicon PAC and PPL defend Ring 0 itself using cryptographic pointer signatures and hardware memory domains.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ReactorVsProactorSvg />
              <div className="lab-grid-2" style={{ fontSize: '0.79rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.7rem', borderLeft: '3px solid var(--purple)' }}>
                    <strong>Apple Silicon PAC (Pointer Authentication Codes):</strong> On 64-bit ARM64e, virtual addresses use only ~40–48 bits; PAC stores a keyed cryptographic <strong>MAC (Message Authentication Code — not Mandatory Access Control)</strong> of the pointer + context modifier in the unused upper bits (<code>PACIA</code>). Before jumping to a function pointer or return address, <code>AUTIA</code> verifies the signature—instantly trapping <strong>ROP (Return-Oriented Programming — gadget-chaining)</strong> and pointer-overwrite exploits!
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.7rem', borderLeft: '3px solid var(--ok)' }}>
                    <strong>Apple Silicon PPL (Page Protection Layer):</strong> Uses custom ARM page-permission registers (<strong>SPRR/APRR — System/Access Permission Restriction Registers</strong>) to create an <strong>intra-kernel Ring &ldquo;-0.5&rdquo;</strong> (superseded by <strong>SPTM — Secure Page Table Monitor</strong> on newer chips)—blocking even a compromised Ring-0 kernel from altering page tables or trust caches.
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Comparing async I/O across OSs reveals why cross-platform runtimes (like <code>libuv</code> in Node.js, Rust&rsquo;s <code>tokio</code>/<code>mio</code>, or Go&rsquo;s netpoller) historically had to maintain thread pools for disk I/O on Linux/macOS:
              </p>
              <ul>
                <li>
                  <strong>Reactor (<code>epoll</code> / <code>kqueue</code>):</strong> Notifies your event loop when a file descriptor is <em>ready</em> to read/write without blocking. That works wonderfully for network sockets, but Linux <code>epoll</code> always marks regular buffered disk files as &ldquo;ready,&rdquo; so calling <code>read()</code> on an uncached disk page still blocks the event-loop thread!
                </li>
                <li>
                  <strong>Proactor (Windows <code>IOCP</code> / Linux <code>io_uring</code>):</strong> The application hands the kernel both the operation and the target user buffer upfront. The kernel executes the disk or socket I/O asynchronously (via Windows IRPs or Linux NVMe/socket submission queues) and delivers a <em>completion</em> event only after the bytes have already landed in memory.
                </li>
              </ul>
              <p>
                On the security frontier, both Apple and Microsoft recognized the exact monolithic Ring-0 weakness we opened Chapter 12 with (CrowdStrike / kernel memory-corruption CVEs). Rather than rewriting monolithic kernels into slow microkernels, they leveraged silicon: Microsoft uses <strong>Hyper-V VBS/HVCI</strong> (Virtualization-Based Security, placing kernel page-table protection &amp; code integrity inside a higher-privilege hypervisor world, <strong>VTL1 — Virtual Trust Level 1</strong>), while Apple Silicon uses <strong>PAC</strong> (cryptographic pointer integrity) and <strong>PPL / SPTM</strong> (Secure Page Table Monitor, hardware memory-domain isolation enforcing page-table invariants even against a compromised XNU kernel!).
              </p>
              <Callout kind="research" title="Convergence of OS Architecture (2025–2026)">
                Notice the unifying arc across all 12 chapters of Operating Systems: we began in Chapter 1 with a single binary wall (Ring 3 vs. Ring 0) on a single CPU + DRAM box, and we conclude in Chapter 12 with <strong>multi-layered silicon and verified-software walls</strong>—eBPF Verifier, Rust-for-Linux, SFI 4 GiB guard pages, VT-x/EPT MicroVMs, Hardware MIG, CXL.mem tiers, TPM/dm-verity chains, and intra-kernel HVCI/PPL domains.
              </Callout>
            </>
          ),
          terms: ['Proactor vs. Reactor', 'IOCP (I/O Completion Ports)', 'Apple Silicon PPL & PAC'],
          references: [
            {
              label: 'ARMv8.3-A Pointer Authentication (PAuth) & Apple Platform Security Guide',
              authors: 'Arm Ltd. / Apple Inc.',
              year: 2024,
              note: 'Documents PAC pointer signing (PACIA/AUTIA) and hardware-enforced Page Protection Layer (PPL) / Secure Page Table Monitor (SPTM).',
            },
            {
              label: 'Efficient IO with io_uring vs. Windows I/O Completion Ports',
              authors: 'Jens Axboe (Linux Kernel) / Microsoft Win32 Docs',
              year: 2020,
              note: 'Contrasts submission/completion ring Proactor I/O against readiness-based epoll/kqueue.',
            },
          ],
        },
        {
          id: 'slide-check-fleet-integrity-cross-os',
          title: 'Capstone Retrieval Check: Verified Boot, Supply Chain & Cross-OS I/O',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Capstone Check · 12.3.1',
          visual: (
            <CheckQuestion
              scenario="A fleet runs immutable Linux hosts booted with UEFI Secure Boot, TPM 2.0 Measured Boot, and a read-only dm-verity Merkle-tree rootfs. An attacker compromises an upstream open-source library’s release tarball (à la XZ Utils CVE-2024-3094) so the distro build server compiles an ELF STT_GNU_IFUNC backdoor into a shared library before packaging and signing the immutable OS image."
              prompt="Which statement accurately diagnoses what happens when that signed OS image boots on the fleet?"
              options={[
                {
                  id: 'a',
                  label: 'dm-verity detects the IFUNC backdoor on first read and returns EIO',
                  detail: 'Merkle tree block hashes reject malicious machine code automatically.',
                },
                {
                  id: 'b',
                  label: 'UEFI Secure Boot blocks boot because TPM 2.0 PCRs detect the GOT hook',
                  detail: 'Firmware refuses to launch any image containing IFUNC resolvers.',
                },
                {
                  id: 'c',
                  label: 'Secure Boot and dm-verity BOTH pass—because the backdoor was compiled and signed inside the trusted image—requiring defense-in-depth (minimal dependencies, sandboxing, BPF LSM/anomaly profiling)',
                  detail: 'Verified Boot proves image integrity from build-to-disk, not upstream source trustworthiness.',
                },
                {
                  id: 'd',
                  label: 'Switching the daemon from epoll (Reactor) to io_uring (Proactor) prevents ld-linux.so from running IFUNC resolvers',
                  detail: 'Async I/O completion rings disable ELF dynamic linking.',
                },
              ]}
              correctId="c"
              explanation="Option C is the critical Principal-level insight: UEFI Secure Boot, TPM 2.0 Measured Boot, and dm-verity cryptographically guarantee that the running bits match the exact image signed at build time (defeating offline disk tampering and persistent rootkits). However, if an attacker poisons an upstream tarball BEFORE compilation and signing (CVE-2024-3094), the backdoor is baked into the valid Merkle tree and passes boot verification cleanly! Defending against build-time supply-chain attacks requires reproducible builds, minimizing privileged transitive dependencies (like removing libsystemd from sshd), Landlock/MicroVM sandboxing, and vigilant performance/eBPF anomaly detection."
            />
          ),
          notes: (
            <p>
              This capstone brings together the core security philosophy of modern systems engineering: <strong>every mechanism enforces a specific trust boundary and nothing more</strong>. <code>dm-verity</code> protects storage integrity after signing; <code>BPF LSM</code> and <code>Landlock</code> constrain runtime behavior; <code>Firecracker</code> and <code>WASI 0.2</code> contain untrusted workloads; and observability (Chapter 11—the exact +500 ms latency spike Andres Freund noticed!) catches anomalies when upstream trust assumptions fail.
            </p>
          ),
        },
      ],
    },
  ],
};
