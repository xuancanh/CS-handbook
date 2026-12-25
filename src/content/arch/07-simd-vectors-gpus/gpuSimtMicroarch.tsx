import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { GpuWarpCoalescingLab } from './labs/GpuWarpCoalescingLab';

function CpuVsGpuDieSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Die silicon budget comparison: Latency-optimized CPU core with huge cache and control versus Throughput-optimized GPU SM with massive ALUs and huge register file"
    >
      {/* Left: CPU Die */}
      <rect x="14" y="14" width="380" height="236" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="204" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        CPU: Latency-Optimized (Minimize 1 Thread Time)
      </text>

      {/* Control / OoO */}
      <rect x="30" y="50" width="166" height="72" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="113" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Massive Control &amp; OoO
      </text>
      <text x="113" y="90" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        TAGE Branch Pred · 512-entry ROB
      </text>
      <text x="113" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Register Rename · Speculation
      </text>

      {/* Few wide ALUs */}
      <rect x="208" y="50" width="170" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="293" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Few High-Clock ALUs
      </text>
      <g>
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={220 + i * 38}
            y={82}
            width={30}
            height={28}
            rx={4}
            fill="var(--bg-elevated)"
            stroke="var(--ok)"
          />
        ))}
      </g>

      {/* Giant L1/L2/L3 Cache */}
      <rect x="30" y="134" width="348" height="76" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="204" y="162" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Giant Multi-Level Caches (L1 + L2 + 64–256 MB L3)
      </text>
      <text x="204" y="182" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Spends ~50–60% of die area hiding DRAM latency via spatial/temporal reuse
      </text>
      <text x="204" y="232" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Threads/core: 1–2 (SMT) · Context switch: ~µs (OS)
      </text>

      {/* Right: GPU SM Die */}
      <rect x="426" y="14" width="380" height="236" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="616" y="36" textAnchor="middle" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        GPU SM (Streaming Multiprocessor): Throughput-Optimized
      </text>

      {/* Tiny In-Order Warp Schedulers */}
      <rect x="442" y="50" width="348" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="616" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        4× Simple In-Order Warp Schedulers (No ROB · No Branch Predictor!)
      </text>

      {/* Huge 256 KiB Register File */}
      <rect x="442" y="88" width="348" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="616" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Giant On-Chip Register File (256 KiB = 65,536 × 32-bit regs / SM)
      </text>
      <text x="616" y="122" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Holds live state of up to 64 resident warps (2,048 threads) simultaneously!
      </text>

      {/* Massive ALU + Tensor Core Grid */}
      <rect x="442" y="140" width="348" height="52" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="616" y="155" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        128× FP32 CUDA Cores (ALU lanes) + 4× Tensor Cores (Matrix, §7.3)
      </text>
      {Array.from({ length: 16 }).map((_, i) => (
        <rect
          key={i}
          x={452 + i * 20.8}
          y={163}
          width={16}
          height={20}
          rx={2.5}
          fill="var(--bg-elevated)"
          stroke="var(--ok)"
        />
      ))}

      {/* Small L1 / Shared Memory */}
      <rect x="442" y="198" width="348" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="616" y="213" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Unified L1 Cache / Programmer-Managed Shared SRAM (~128–256 KiB)
      </text>

      <text x="616" y="238" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        Resident warps/SM: 48–64 · Warp switch: 0 cycles!
      </text>
    </svg>
  );
}

function GpuExecutionHierarchySvg() {
  return (
    <svg
      viewBox="0 0 820 275"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="GPU execution hierarchy mapping programmer-written scalar threads in Blocks and a Grid onto hardware Streaming Multiprocessors, 32-thread lockstep Warps, and on-chip Shared SRAM"
    >
      <defs>
        <marker id="hierArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Programmer Software Model */}
      <rect x="14" y="12" width="368" height="250" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="198" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Software Model: Write Scalar Code Per Thread
      </text>

      {/* Scalar kernel snippet + numeric trace */}
      <rect x="28" y="42" width="340" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="198" y="56" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        i = blockIdx.x * blockDim.x + threadIdx.x; c[i]=a[i]+b[i];
      </text>
      <text x="198" y="71" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        blockDim=256 → (B0,T5)⇒i=5 · (B2,T5)⇒i=2×256+5=517
      </text>

      {/* Grid container */}
      <rect x="28" y="84" width="340" height="166" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeDasharray="4 3" />
      <text x="40" y="100" fontSize="10" fontWeight="700" fill="var(--accent)">
        Grid (1 Kernel Launch = Thousands of Independent Thread Blocks)
      </text>

      {/* Block 0 expanded */}
      <rect x="40" y="108" width="212" height="130" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="146" y="124" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Thread Block 0 (CTA · 256 Threads)
      </text>
      <rect x="52" y="131" width="188" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="146" y="147" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Warp 0: T0..T31 (32 threads)
      </text>
      <rect x="52" y="160" width="188" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="146" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Warp 1: T32..T63 (32 threads)
      </text>
      <text x="146" y="198" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        … Warps 2..7 (T64..T255) …
      </text>
      <rect x="52" y="206" width="188" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="146" y="222" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Cooperate via Shared SRAM + __syncthreads()
      </text>

      {/* Sibling blocks */}
      <rect x="262" y="106" width="94" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="309" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">Block 1</text>
      <text x="309" y="138" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">256 threads</text>

      <rect x="262" y="153" width="94" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="309" y="171" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">Block 2</text>
      <text x="309" y="185" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">256 threads</text>

      <rect x="262" y="200" width="94" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="309" y="223" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">… Block N</text>

      {/* Center Mapping Arrow */}
      <line x1="384" y1="138" x2="432" y2="138" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#hierArrow)" />
      <text x="408" y="123" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">HW Block</text>
      <text x="408" y="155" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">Dispatch</text>

      {/* Right: Hardware Silicon Mapping */}
      <rect x="436" y="12" width="370" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="621" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Hardware Silicon: Blocks Schedule Onto SMs
      </text>

      {/* SM 0 */}
      <rect x="450" y="44" width="342" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="462" y="61" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Streaming Multiprocessor (SM 0) — Runs Block 0, Block 2…
      </text>

      {/* Lockstep Warp SIMT engine */}
      <rect x="462" y="69" width="318" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="621" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Warp Schedulers → Issue 1 Instruction to 32 Lockstep Lanes
      </text>
      <text x="621" y="96" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 PC / fetch shared across 32 threads → huge control-logic savings
      </text>

      {/* SM private resources */}
      <rect x="462" y="108" width="154" height="48" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="539" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        256 KiB Register File
      </text>
      <text x="539" y="141" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Private slice per thread/warp
      </text>

      <rect x="626" y="108" width="154" height="48" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="703" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        On-Chip Shared SRAM
      </text>
      <text x="703" y="141" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Private to each Thread Block
      </text>

      {/* SM 1..SM 131 */}
      <rect x="450" y="174" width="166" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="533" y="191" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">SM 1 (Block 1…)</text>
      <text x="533" y="205" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Own regs + Shared SRAM</text>

      <rect x="626" y="174" width="166" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="709" y="191" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">SM 2 … SM 131</text>
      <text x="709" y="205" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Same binary scales to any GPU!</text>

      {/* Shared L2 + HBM */}
      <rect x="450" y="222" width="342" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="621" y="240" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Shared L2 Cache + Off-Chip HBM Global Memory (Visible to Entire Grid)
      </text>
    </svg>
  );
}

function LatencyHidingVsCachingSvg() {
  return (
    <svg
      viewBox="0 0 820 275"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of CPU cache-miss stalls versus GPU zero-cycle warp switching backed by a 256 KiB live register file"
    >
      <defs>
        <marker id="hideArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top: CPU Caching Approach */}
      <rect x="14" y="10" width="792" height="92" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. CPU Strategy — Avoid Latency with Giant Caches (Stalls Hard on a Cache Miss)
      </text>

      <text x="28" y="61" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Thread 0</text>
      <rect x="104" y="44" width="112" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="160" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">L1 Hits (4 cyc)</text>

      <rect x="220" y="44" width="444" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="442" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        L3 Miss → Core STALLED ~200+ Cycles Waiting for DRAM (ALUs Idle!)
      </text>

      <rect x="668" y="44" width="122" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="729" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">Resume Exec</text>

      <text x="104" y="88" fontSize="9.3" fill="var(--text-secondary)">
        Only 1 architectural register set per hardware thread → OS context switch (~2,000+ cycles) is far too slow to hide a DRAM miss!
      </text>

      {/* Bottom: GPU Latency Hiding Approach */}
      <rect x="14" y="114" width="792" height="150" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="135" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. GPU Strategy — Hide 400-Cycle HBM Latency via 0-Cycle Warp Switching (Live 256 KiB Register File)
      </text>

      {/* Left: Live Register File Slices */}
      <rect x="28" y="146" width="176" height="106" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="116" y="162" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        256 KiB SM Register File
      </text>
      <rect x="38" y="169" width="156" height="16" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="116" y="180.5" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">Warp 0 Live Regs</text>
      <rect x="38" y="188" width="156" height="16" rx="3" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="116" y="199.5" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">Warp 1 Live Regs</text>
      <rect x="38" y="207" width="156" height="16" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="116" y="218.5" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">Warp 2 Live Regs</text>
      <rect x="38" y="226" width="156" height="18" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="116" y="238.5" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">Warps 3..63 Live Regs</text>

      {/* Connector */}
      <line x1="204" y1="199" x2="226" y2="199" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#hideArrowAccent)" />

      {/* Right: Dispatch Timeline */}
      <text x="232" y="161" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">W0</text>
      <rect x="256" y="148" width="66" height="18" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="289" y="160.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">LD HBM</text>
      <rect x="324" y="148" width="376" height="18" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="4 3" />
      <text x="512" y="160.5" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Warp 0 waits ~400 cycles for HBM (regs stay live — zero spill!)
      </text>
      <rect x="702" y="148" width="88" height="18" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="746" y="160.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">W0 Resumes</text>

      <text x="232" y="184" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">W1</text>
      <rect x="324" y="171" width="102" height="18" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="375" y="183.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">0-cyc → W1 Exec</text>

      <text x="232" y="207" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">W2</text>
      <rect x="426" y="194" width="102" height="18" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="477" y="206.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--teal)">0-cyc → W2 Exec</text>

      <text x="232" y="229" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">W3+</text>
      <rect x="528" y="217" width="172" height="18" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="614" y="229.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">0-cyc → W3, W4… Fill Gap</text>

      {/* Bottom ALU Utilization Bar */}
      <rect x="256" y="241" width="534" height="16" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="523" y="252.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SM Execution Units: 100% Busy — Zero Idle Cycles Across the 400-Cycle HBM Load!
      </text>
    </svg>
  );
}

function WarpDivergenceConceptSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="How a 32-thread SIMT warp serializes divergent if-else branches using active execution masks and reconverges at the post-dominator"
    >
      <defs>
        <marker id="divArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: SIMT Execution Serialization Flow */}
      <rect x="14" y="12" width="490" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="259" y="34" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        Inside One 32-Thread Warp: Divergent Branch Serialization
      </text>

      {/* Step 1: Uniform pred eval */}
      <rect x="30" y="46" width="458" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="259" y="65" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1. All 32 lanes evaluate: if (threadIdx.x % 2 == 0) → 16 true, 16 false!
      </text>

      <line x1="259" y1="76" x2="259" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#divArr)" />

      {/* Step 2: Path A */}
      <rect x="30" y="94" width="218" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="139" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        2. Run Path A (Even Lanes)
      </text>
      <text x="139" y="128" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Active Mask: 10101010…
      </text>
      <text x="139" y="143" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Odd lanes masked off (idle!)
      </text>

      {/* Arrow A -> B */}
      <line x1="248" y1="123" x2="268" y2="123" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#divArr)" />

      {/* Step 3: Path B */}
      <rect x="270" y="94" width="218" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="379" y="112" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        3. Then Run Path B (Odd Lanes)
      </text>
      <text x="379" y="128" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Active Mask: 01010101…
      </text>
      <text x="379" y="143" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Even lanes masked off (idle!)
      </text>

      <line x1="259" y1="152" x2="259" y2="170" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#divArr)" />

      {/* Step 4: Reconverge */}
      <rect x="30" y="172" width="458" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="259" y="191" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. Post-Dominator Reconvergence → Mask = 1111…1111 (32-lane lockstep)
      </text>

      <text x="259" y="224" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Total Latency = Time(A) + Time(B)  (up to 32× worst-case slowdown on 32-way switch!)
      </text>

      {/* Right: HW Evolution & Fix */}
      <rect x="520" y="12" width="286" height="226" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="663" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Hardware Mechanics &amp; Fix
      </text>

      <rect x="534" y="48" width="258" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="544" y="65" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Pre-Volta: Hardware SIMT Stack
      </text>
      <text x="544" y="80" fontSize="8.8" fill="var(--text-secondary)">
        1 shared PC per warp; pushes active masks
      </text>
      <text x="544" y="93" fontSize="8.8" fill="var(--text-secondary)">
        &amp; reconvergence PC onto a stack on split.
      </text>

      <rect x="534" y="110" width="258" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="544" y="127" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Volta+ Independent Thread Scheduling
      </text>
      <text x="544" y="142" fontSize="8.8" fill="var(--text-secondary)">
        Per-thread PC + call stack prevents intra-warp
      </text>
      <text x="544" y="156" fontSize="8.8" fill="var(--text-secondary)">
        lock deadlock; use __syncwarp() to rejoin.
      </text>

      <rect x="534" y="176" width="258" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="544" y="193" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        The Golden Rule: Branch at Warp Granularity
      </text>
      <text x="544" y="208" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        if ((tid / 32) % 2 == 0) → 0 divergence!
      </text>
      <text x="544" y="220" fontSize="8.5" fill="var(--text-secondary)">
        Different warps run different paths at 0 penalty.
      </text>
    </svg>
  );
}

function MemoryCoalescingConceptSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of coalesced unit-stride global memory access filling one 128-byte line and four 32-byte L2 sectors versus strided access wasting 87.5 percent of fetched sector bytes"
    >
      {/* Left: Coalesced Unit Stride */}
      <rect x="14" y="12" width="386" height="226" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="207" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Coalesced: float v = a[tid] (Unit Stride)
      </text>
      <text x="207" y="51" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        32 threads × 4 B = 128 contiguous bytes (0..127 B)
      </text>

      {/* Warp lanes bar */}
      <rect x="30" y="64" width="354" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="207" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Warp Lanes T0..T7 | T8..T15 | T16..T23 | T24..T31
      </text>

      {/* LSU coalescer */}
      <rect x="78" y="104" width="258" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="207" y="119.5" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Load/Store Unit (LSU) merges 32 addrs → 1 line!
      </text>

      {/* 128B L1 line split into 4 x 32B sectors */}
      <rect x="30" y="140" width="354" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="207" y="155" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        1 × 128 B L1 Cache Line = 4 × 32 B L2/HBM Sectors
      </text>
      {[0, 1, 2, 3].map((s) => (
        <g key={`coal-${s}`}>
          <rect x={40 + s * 85} y={162} width={78} height={24} rx={4} fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={79 + s * 85} y={177.5} textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            S{s}: 32B/32B
          </text>
        </g>
      ))}

      <text x="207" y="218" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        128 B useful / 128 B fetched = 100% HBM Efficiency!
      </text>

      {/* Right: Uncoalesced Stride-32 */}
      <rect x="420" y="12" width="386" height="226" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="613" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Uncoalesced: float v = a[tid * 32] (Stride-32)
      </text>
      <text x="613" y="51" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        128 B jump per lane → every lane hits a different line!
      </text>

      <rect x="436" y="64" width="354" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="613" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T0→0B | T1→128B | T2→256B | … | T31→3968B
      </text>

      <rect x="470" y="104" width="286" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="613" y="119.5" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        LSU cannot merge → 32 separate 32 B L2 sectors!
      </text>

      {/* Scattered 32B sectors */}
      {[0, 1, 2, 3].map((s) => (
        <g key={`str-${s}`}>
          <rect x={436 + s * 90} y={140} width={82} height={54} rx={5} fill="var(--bg-elevated)" stroke="var(--danger)" />
          <text x={477 + s * 90} y={156} textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            {s < 3 ? `CL${s} · S${s * 4}` : '…CL31'}
          </text>
          <rect x={442 + s * 90} y={163} width={10} height={14} rx={2} fill="var(--ok)" />
          <rect x={454 + s * 90} y={163} width={58} height={14} rx={2} fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x={477 + s * 90} y={189} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            4B / 32B used
          </text>
        </g>
      ))}

      <text x="613" y="218" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        128 B useful / 1,024 B fetched = 12.5% Efficiency (8× Waste)!
      </text>
    </svg>
  );
}

function SharedMemBankConflictSvg() {
  const banks = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Shared memory 32-way bank conflict on column stride 32 versus conflict-free +1 padding"
    >
      {/* Left: 32-way Bank Conflict */}
      <rect x="14" y="12" width="386" height="200" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Bad: float tile[32][32] → Column Read tile[tid][0]
      </text>
      <text x="207" y="51" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        bank = (tid * 32 + 0) % 32 = 0 for ALL 32 lanes!
      </text>

      {/* Lanes */}
      {banks.map((i) => {
        const x = 30 + i * 44;
        return (
          <g key={`bad-${i}`}>
            <rect x={x} y={66} width={36} height={24} rx={4} fill="var(--bg-elevated)" stroke="var(--danger)" />
            <text x={x + 18} y={82} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
              T{i}
            </text>
            <line x1={x + 18} y1={90} x2={48} y2={136} stroke="var(--danger)" strokeWidth="1.4" opacity="0.8" />
          </g>
        );
      })}

      {/* Banks */}
      {banks.map((b) => {
        const x = 30 + b * 44;
        const isHot = b === 0;
        return (
          <g key={`badb-${b}`}>
            <rect
              x={x}
              y={136}
              width={36}
              height={32}
              rx={4}
              fill={isHot ? 'var(--danger)' : 'var(--bg-subtle)'}
              stroke={isHot ? 'var(--danger)' : 'var(--border)'}
            />
            <text
              x={x + 18}
              y={156}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isHot ? '#ffffff' : 'var(--text-faint)'}
            >
              B{b}
            </text>
          </g>
        );
      })}
      <text x="207" y="192" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        32-Way Bank Conflict → Serialized into 32 Cycles (3.1% BW)!
      </text>

      {/* Right: +1 Padding Fix */}
      <rect x="420" y="12" width="386" height="200" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Fixed: float tile[32][33] (+1 Padding) → tile[tid][0]
      </text>
      <text x="613" y="51" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        bank = (tid * 33 + 0) % 32 = tid % 32 (1-to-1!)
      </text>

      {banks.map((i) => {
        const x = 436 + i * 44;
        return (
          <g key={`ok-${i}`}>
            <rect x={x} y={66} width={36} height={24} rx={4} fill="var(--bg-elevated)" stroke="var(--ok)" />
            <text x={x + 18} y={82} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
              T{i}
            </text>
            <line x1={x + 18} y1={90} x2={x + 18} y2={136} stroke="var(--ok)" strokeWidth="1.8" />
          </g>
        );
      })}

      {banks.map((b) => {
        const x = 436 + b * 44;
        return (
          <g key={`okb-${b}`}>
            <rect x={x} y={136} width={36} height={32} rx={4} fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
            <text x={x + 18} y={156} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              B{b}
            </text>
          </g>
        );
      })}
      <text x="613" y="192" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Conflict-Free → All 32 Lanes Served in 1 Cycle (100% BW)!
      </text>
    </svg>
  );
}

export const gpuSimtMicroarchTopic: Topic = {
  id: 'gpu-simt-microarch',
  number: '7.2',
  title: 'GPU SIMT Microarchitecture',
  summary:
    'How GPUs invert the CPU transistor budget to hide 400-cycle HBM latency with 0-cycle warp switching, interactive warp divergence and global memory coalescing labs, 32-bank shared memory conflicts, and SM occupancy math.',
  status: 'ready',
  sections: [
    {
      id: 'cpu-vs-gpu-latency-vs-throughput',
      number: '7.2.1',
      title: 'CPU Latency Optimization vs. GPU Throughput & Zero-Cycle Warp Switching',
      depth: 'concept',
      summary:
        'Why CPUs devote most of their die to caches, branch predictors, and OoO buffers while GPU Streaming Multiprocessors (SMs) invest in thousands of ALUs and massive register files to hold 64+ resident warps.',
      prerequisites: [
        'Chapters 3–4 (Branch Prediction & Superscalar Out-of-Order)',
        'Chapter 5 (Caches, DRAM & HBM Bandwidth)',
      ],
      terms: [
        'SIMT',
        'Streaming Multiprocessor (SM)',
        'thread block',
        'grid',
        'warp',
        'wavefront',
        'shared memory',
        'register file',
        'warp scoreboard',
        'zero-overhead warp switching',
        'Thread-Level Parallelism (TLP)',
        'latency hiding',
        'SM occupancy',
        'Little’s Law',
        'CUDA Graphs',
      ],
      slides: [
        {
          id: 'cpu-vs-gpu-die-budget',
          title: 'Latency-Optimized CPUs vs. Throughput-Optimized GPUs',
          subtitle:
            'Given a fixed 800 mm² silicon budget, CPUs optimize single-thread latency while GPUs strip out control speculation to maximize aggregate throughput.',
          tag: 'Architecture Philosophy',
          takeaway:
            'CPUs spend silicon on caches and OoO speculation to shrink one thread’s latency; GPUs spend silicon on ALUs and giant register files to hide latency across thousands of threads.',
          visual: <CpuVsGpuDieSvg />,
          terms: ['CPU vs GPU', 'Streaming Multiprocessor (SM)', 'CUDA Core', 'Tensor Core', 'Shared SRAM', 'register file', 'die area'],
          notes: (
            <>
              <p>
                A modern server CPU (Chapters 3–6) is engineered to run an unpredictable, pointer-chasing single
                thread (like a database query planner or kernel syscall) as fast as physically possible. To do
                that, it spends the majority of its silicon budget on <strong>giant L2/L3 caches</strong>,
                massive reorder buffers (500+ entries), register renamers, and multi-kilobyte TAGE branch
                predictors — leaving a relatively small fraction of die area for actual arithmetic units.
              </p>
              <p>
                A GPU makes the exact opposite wager: <em>assume the workload exposes tens of thousands of
                independent parallel threads</em> (pixels, matrix tiles, neural network activations). By
                ripping out branch predictors, speculative execution, and huge L3 caches, an NVIDIA H100 packs{' '}
                <strong>132 Streaming Multiprocessors (SMs)</strong> — independent multi-lane compute clusters
                — onto one die. Each SM pairs 128 scalar <strong>FP32 CUDA Cores</strong> (32-bit float ALU
                lanes), 4 dedicated matrix-multiply <strong>Tensor Cores</strong> (covered in Topic 7.3), a
                programmer-managed on-chip scratchpad (<strong>Shared SRAM</strong>), and a giant 256 KiB
                register file holding up to 64 <strong>resident warps</strong> (active 32-thread groups loaded
                simultaneously onto the SM).
              </p>
              <Callout kind="invariant" title="SIMT = SIMD Hardware with a Per-Thread Programming Model">
                In NVIDIA’s <strong>SIMT (Single Instruction, Multiple Threads)</strong> model (Lindholm et al.,
                IEEE Micro 2008), programmers write scalar-looking code for one thread, but hardware groups{' '}
                <strong>32 consecutive threads into a Warp</strong> (AMD’s datacenter <strong>CDNA</strong> and
                gaming <strong>RDNA</strong> GPU architectures call 64 or 32 threads a <em>Wavefront</em>) that
                fetches and issues one shared instruction in lockstep across SIMD ALUs.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'NVIDIA Tesla: A Unified Graphics and Computing Architecture',
              authors: 'Erik Lindholm, John Nickolls, Stuart Oberman, and John Montrym',
              venue: 'IEEE Micro',
              year: 2008,
            },
          ],
        },
        {
          id: 'gpu-execution-hierarchy',
          title: 'The GPU Execution Hierarchy: Threads → Warps (32) → Thread Blocks → Grid → SMs',
          subtitle:
            'How programmers write simple scalar-looking per-thread code while hardware maps blocks onto Streaming Multiprocessors and executes 32 threads in lockstep.',
          tag: 'Execution Model',
          takeaway:
            'Programmers organize scalar threads into Thread Blocks (CTAs) and a Grid; hardware schedules independent Blocks onto SMs, groups 32 threads into a lockstep Warp, and lets threads inside one Block share fast on-chip SRAM.',
          visual: <GpuExecutionHierarchySvg />,
          terms: ['Thread', 'Warp', 'Thread Block', 'Cooperative Thread Array (CTA)', 'Grid', 'Streaming Multiprocessor (SM)', 'Shared SRAM', '__syncthreads'],
          notes: (
            <>
              <p>
                Writing GPU code in NVIDIA <strong>CUDA</strong> or AMD <strong>HIP</strong> (AMD’s CUDA-compatible
                C++ GPU API) feels deceptively simple: you write a scalar-looking function for <em>one</em> thread
                and compute its unique global array index from three hardware built-ins:
              </p>
              <MathFormula
                display
                tex="i = \texttt{blockIdx.x} \times \texttt{blockDim.x} + \texttt{threadIdx.x}"
              />
              <p>
                For example, if each block has <code>blockDim.x = 256</code> threads, then Thread 5 inside
                Block 0 computes <code>i = 0 × 256 + 5 = 5</code>, while Thread 5 inside Block 2 computes{' '}
                <code>i = 2 × 256 + 5 = 517</code>. Behind the scenes, software maps cleanly onto four physical
                hardware layers:
              </p>
              <ol>
                <li>
                  <strong>Thread (Private Registers):</strong> The smallest unit of execution. Each thread gets its
                  own private registers for local variables.
                </li>
                <li>
                  <strong>Warp (32 Threads in Lockstep):</strong> Hardware automatically slices every Thread Block
                  into groups of <strong>32 consecutive threads</strong> (a <strong>Warp</strong> on NVIDIA, or a
                  32/64-thread <em>Wavefront</em> on AMD). One warp scheduler fetches and decodes a <em>single</em>{' '}
                  instruction and executes it across all 32 lanes simultaneously — amortizing control overhead 32×.
                </li>
                <li>
                  <strong>Thread Block / CTA (Cooperative Thread Array on 1 SM):</strong> A programmer-chosen group
                  of threads (commonly 128–512 threads = 4–16 warps) guaranteed to execute together on the{' '}
                  <em>same</em> <strong>Streaming Multiprocessor (SM)</strong>. Threads in one block exchange data
                  through ultra-fast on-chip <strong>Shared SRAM</strong> and wait for each other using the
                  block-wide hardware barrier <code>__syncthreads()</code> (ensuring all threads finish writing
                  Shared SRAM before any thread reads it).
                </li>
                <li>
                  <strong>Grid (Entire Kernel Launch Across All SMs):</strong> Hundreds or thousands of independent
                  Thread Blocks. The GPU’s hardware block dispatcher schedules Blocks onto whichever SMs have free
                  register and SRAM capacity.
                </li>
              </ol>
              <Callout kind="invariant" title="Why Block Independence Gives Free Hardware Scaling">
                Because Thread Blocks cannot depend on running simultaneously with other Blocks, the exact same
                compiled GPU binary runs seamlessly on a laptop GPU with 20 SMs or a datacenter H100 with 132 SMs —
                bigger GPUs simply drain the Grid’s Block queue proportionally faster!
              </Callout>
            </>
          ),
        },
        {
          id: 'latency-hiding-vs-caching',
          title: 'Latency Hiding vs. Caching: Zero-Cycle Warp Switching & Scoreboards',
          subtitle:
            'CPUs try to shrink memory latency with massive caches; GPUs accept 400-cycle HBM latency and hide it via Thread-Level Parallelism (TLP) and 0-cycle warp switching.',
          tag: 'Latency Hiding',
          takeaway:
            'A GPU context switch costs 0 cycles because every resident warp owns its private slice of the 256 KiB SM register file; the hardware scoreboard simply picks any ready warp on the next clock tick.',
          visual: <LatencyHidingVsCachingSvg />,
          terms: ['latency hiding', 'caching', 'zero-cycle warp switching', 'warp scoreboard', 'Thread-Level Parallelism (TLP)', '256 KiB register file', 'HBM latency'],
          notes: (
            <>
              <p>
                Off-chip memory is physically slow on <em>both</em> CPUs and GPUs (hundreds of clock cycles to
                cross package wires to DRAM or HBM). The deepest architectural split between CPUs and GPUs is{' '}
                <strong>how they cope with that latency</strong>:
              </p>
              <ul>
                <li>
                  <strong>CPU Philosophy — Latency Avoidance (Caching):</strong> A CPU core runs only 1–2 hardware
                  threads with one small architectural register file. On an L3 cache miss, the reorder buffer
                  fills up and ALUs stall for ~200+ cycles; trapping into the OS for a software context switch
                  costs ~1–5 µs (thousands of cycles) and pollutes L1/TLB — far too slow to cover a DRAM miss.
                </li>
                <li>
                  <strong>GPU Philosophy — Latency Hiding via Thread-Level Parallelism (TLP):</strong> Instead of
                  fighting the 400-cycle HBM round-trip, a GPU SM loads <strong>48–64 resident warps</strong>{' '}
                  concurrently and statically partitions its massive <strong>256 KiB register file</strong>{' '}
                  (65,536 × 32-bit registers) among them so zero registers ever need saving or restoring!
                </li>
              </ul>
              <p>
                How does each SM sub-partition (4 warp schedulers per SM) know which warp can run next? Every
                resident warp has a lightweight hardware <strong>warp scoreboard</strong> — a bitmask tracking
                which registers are currently waiting on pending HBM loads or long-latency math ops. The instant{' '}
                <strong>Warp 0</strong> issues a global HBM load and stalls on its scoreboard, the scheduler
                points to ready <strong>Warp 1</strong> on the very next clock tick (<strong>0-cycle switch!</strong>),
                then Warp 2, Warp 3, etc. By the time the scheduler cycles back to Warp 0, its HBM data has
                returned and the ALUs never missed a single cycle.
              </p>
            </>
          ),
        },
        {
          id: 'sm-occupancy-and-littles-law',
          title: 'SM Occupancy Limiters & Little’s Law Worked Derivation',
          subtitle:
            'Latency hiding only works if enough resident warps fit on each SM to keep megabytes of HBM requests in flight — three finite hardware budgets cap SM occupancy.',
          tag: 'Worked Derivation',
          takeaway:
            'Saturating H100’s 3.35 TB/s HBM3 at 400 ns latency requires ~1.34 MB in flight chip-wide (~80 coalesced warp loads/SM); excessive registers or Shared SRAM cap occupancy and expose raw HBM stalls.',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>1. Register File Cap</div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--purple)', fontWeight: 700 }}>
                      65,536 × 32-bit regs / SM
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.18rem' }}>
                      128 regs/thread → only 16 warps/SM (25% occ.)
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>2. Shared SRAM Cap</div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent)', fontWeight: 700 }}>
                      Up to 228 KiB SMEM / SM
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.18rem' }}>
                      64 KiB/block → at most 3 resident blocks/SM
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.55rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>3. Hardware Slot Cap</div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ok)', fontWeight: 700 }}>
                      Max 64 warps · 32 blocks / SM
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.18rem' }}>
                      Tiny 32-thread blocks hit the 32-block cap (50% occ.)
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <Derivation
                  title="Deriving SM Occupancy & In-Flight HBM Concurrency on NVIDIA H100 (132 SMs)"
                  steps={[
                    {
                      label: 'Define SM Occupancy (fraction of hardware warp slots filled)',
                      tex: '\\text{Occupancy} = \\frac{\\text{Resident Warps per SM}}{\\text{Max Warps per SM (64)}} = \\frac{\\min\\!(\\text{Reg cap},\\; \\text{SMEM cap},\\; 64)}{64}',
                      note: 'Whichever of the 3 SM hardware resources runs out first caps how many warps can live on the SM simultaneously.',
                    },
                    {
                      label: 'Register-limited example: 128 registers/thread vs. 64 registers/thread',
                      tex: '\\frac{65{,}536\\text{ regs}}{128 \\times 32\\text{ regs/warp}} = 16\\text{ warps/SM (25\\%)} \\quad\\text{vs.}\\quad \\frac{65{,}536}{64 \\times 32} = 32\\text{ warps/SM (50\\%)}',
                      note: 'Doubling per-thread registers halves resident warps — leaving fewer ready warps to hide memory stalls.',
                    },
                    {
                      label: 'Apply Little’s Law (Ch 5) to H100 HBM3 (3.35 TB/s, ~400 ns latency)',
                      tex: '\\text{Bytes in flight} = \\text{BW} \\times L = 3.35\\text{ TB/s} \\times 400\\text{ ns} \\approx 1.34\\text{ MB} \\implies \\frac{1.34\\text{ MB}}{132\\text{ SMs}} \\approx 10.2\\text{ KB/SM}',
                      note: 'The entire GPU must keep 1.34 MB of memory requests simultaneously outstanding just to saturate HBM3!',
                    },
                    {
                      label: 'Convert per-SM bytes in flight into concurrent coalesced warp loads',
                      tex: '\\frac{10.2\\text{ KB/SM}}{128\\text{ B per warp load}} \\approx 80\\text{ in-flight loads/SM}',
                      note: 'Achieved by combining ~32–48 resident warps (TLP) with 2–3 independent unrolled loads per warp (ILP).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          terms: ['SM occupancy', 'occupancy limiters', 'register pressure', 'Little’s Law', 'PCIe bottleneck', 'CUDA Graphs'],
          notes: (
            <>
              <p>
                <strong>SM Occupancy</strong> measures how many of an SM’s 64 hardware warp slots (2,048 threads
                on Hopper H100) are actively populated. Notice why all three SM limiters matter:
              </p>
              <ul>
                <li>
                  <strong>Register Pressure:</strong> At 32 registers/thread, all 64 warps fit (100% occupancy).
                  At 128 registers/thread, only 16 warps fit (25% occupancy) — only 4 warps per sub-partition!
                </li>
                <li>
                  <strong>Shared SRAM Pressure:</strong> Requesting 96 KiB of Shared Memory per Thread Block lets
                  at most 2 blocks fit in a 228 KiB SM.
                </li>
                <li>
                  <strong>Block-Slot Cap:</strong> Launching tiny 1-warp (32-thread) blocks hits the hardware
                  32-block/SM cap at only 32 warps (50% occupancy). Always use ≥128–256 threads/block!
                </li>
              </ul>
              <Callout kind="pitfall" title="The #1 Backend Offload Mistake: Host↔Device PCIe Wall & Launch Overhead">
                Before offloading a microservice routine to a GPU, check the <strong>PCIe transfer wall</strong>:
                an H100’s on-package HBM3 runs at <strong>3,350 GB/s</strong>, whereas PCIe Gen5 x16 delivers only{' '}
                <strong>~64 GB/s</strong> (PCIe Gen4: ~32 GB/s) — over <strong>50× slower</strong>! Copying a
                small array over PCIe, launching a tiny kernel (each CPU→GPU launch costs <strong>~5–10 µs</strong>{' '}
                of driver/queue overhead), and copying results back routinely runs <em>slower</em> than staying on
                the CPU! Production GPU services keep data resident in HBM, use <strong>pinned host memory</strong>{' '}
                (<code>cudaMallocHost</code>) for asynchronous DMA overlaps, and fuse sequences of tiny kernels
                into <strong>CUDA Graphs</strong> (replaying an entire DAG of kernels in one single launch).
              </Callout>
            </>
          ),
        },
        {
          id: 'gpu-occupancy-littles-law-check',
          title: 'Retrieval Check: SM Occupancy Limiters & HBM Latency Hiding',
          subtitle: 'Apply SM register budgeting and Little’s Law to diagnose a stalled GPU kernel.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An NVIDIA H100 SM has 65,536 × 32-bit registers and supports up to 64 resident warps (32 threads/warp). Your memory-bound kernel compiles to 128 registers per thread and uses 0 Shared Memory."
              prompt="What is the maximum theoretical SM occupancy, and why can this hurt a memory-bound kernel?"
              options={[
                {
                  id: 'a',
                  label: '100% occupancy (64 warps/SM) because Shared Memory usage is zero',
                  detail: 'Occupancy is capped by the MOST restrictive of the 3 SM resources (registers, SMEM, max slots)',
                },
                {
                  id: 'b',
                  label: '25% occupancy (16 warps/SM = 65,536 ÷ [128 × 32]); too few ready warps remain to keep ~10 KB/SM of HBM loads in flight',
                  detail: 'Each warp consumes 4,096 registers, capping resident warps at 16/64 and exposing 400-cycle HBM stalls',
                },
                {
                  id: 'c',
                  label: '50% occupancy (32 warps/SM) because each warp only uses 16 lanes at a time',
                  detail: 'All 32 threads in a warp allocate private registers in the 256 KiB SM register file',
                },
                {
                  id: 'd',
                  label: '0% occupancy because exceeding 64 registers/thread causes a kernel launch failure',
                  detail: 'Hardware allows up to 255 registers/thread — it simply reduces the number of resident warps per SM',
                },
              ]}
              correctId="b"
              explanation="Each 32-thread warp requires 32 × 128 = 4,096 registers. Dividing the SM’s 65,536-register budget by 4,096 yields at most 16 resident warps per SM out of 64 max = 25% occupancy (just 4 warps per warp scheduler). By Little’s Law, a memory-bound kernel needs dozens of outstanding loads per SM to hide 400 ns HBM latency — at 25% occupancy, all 4 warps on a scheduler can stall on HBM simultaneously."
            />
          ),
          terms: ['SM occupancy', 'register file', 'Little’s Law', 'HBM latency'],
          notes: (
            <p>
              In CUDA, you can inspect exact register counts per thread via <code>nvcc --ptxas-options=-v</code>{' '}
              and constrain register usage with <code>__launch_bounds__(maxThreadsPerBlock, minBlocksPerSM)</code>{' '}
              — though be careful not to cap registers so tightly that the compiler spills variables to slow
              HBM-backed local memory!
            </p>
          ),
        },
      ],
    },
    {
      id: 'gpu-warp-coalescing-and-smem',
      number: '7.2.2',
      title: 'Warp Divergence, Global Memory Coalescing & Shared-Memory Bank Conflicts',
      depth: 'internals',
      summary:
        'Conceptual foundations and interactive simulation of SIMT active masks and 32 B sector coalescing, plus 32-bank shared-memory conflicts, +1 padding, Volkov’s insight, Nsight profiling, and MIG multi-tenancy.',
      prerequisites: [
        'Section 7.2.1 (GPU SM, Occupancy & Warp Scheduling)',
        'Chapter 5 (Cache Lines & Set Associativity)',
      ],
      terms: [
        'warp divergence',
        'active mask',
        'SIMT stack',
        'post-dominator reconvergence',
        'Independent Thread Scheduling',
        '__syncwarp',
        'memory coalescing',
        '128 B cache line',
        '32 B L2 sector',
        'shared memory bank conflict',
        '+1 padding',
        'XOR swizzling',
        'Nsight Compute',
        'NVIDIA MIG',
      ],
      slides: [
        {
          id: 'warp-divergence-and-masks',
          title: 'Warp Divergence, Active Execution Masks & Independent Thread Scheduling',
          subtitle:
            'Because 32 threads in a warp share one instruction stream, an intra-warp if/else branch forces hardware to serialize both paths with predicate masks.',
          tag: 'SIMT Hazard',
          takeaway:
            'Branching across warps costs zero cycles; branching inside a warp serializes every taken path via 32-bit active masks — always align conditionals to 32-thread warp boundaries.',
          visual: <WarpDivergenceConceptSvg />,
          terms: ['warp divergence', 'active mask', 'SIMT stack', 'post-dominator reconvergence', 'Independent Thread Scheduling', '__syncwarp'],
          notes: (
            <>
              <p>
                A GPU SM’s warp scheduler fetches only <strong>one instruction per cycle</strong> for all 32
                threads in a warp. When every thread evaluates an <code>if</code> condition to the same boolean
                value (a <em>uniform branch</em>), all 32 lanes jump together with 100% efficiency.
              </p>
              <p>
                When threads inside the <em>same</em> warp disagree (<strong>warp divergence</strong>, such as{' '}
                <code>if (threadIdx.x % 2 == 0)</code>), hardware cannot execute both sides in parallel:
              </p>
              <ol>
                <li>
                  <strong>Active Execution Mask &amp; SIMT Stack:</strong> Hardware builds a 32-bit{' '}
                  <strong>active mask</strong> (1 bit per lane) and pushes the untaken path +{' '}
                  <strong>post-dominator reconvergence address</strong> (the first instruction guaranteed to
                  execute after the <code>if/else</code> joins) onto an internal <strong>SIMT stack</strong>.
                </li>
                <li>
                  <strong>Serialized Path Execution:</strong> The warp executes Path A with only the matching
                  lanes enabled (inactive lanes waste their ALU slots), then flips the active mask and executes
                  Path B, before reconverging at the post-dominator. Total branch time ={' '}
                  <code>Time(A) + Time(B)</code>!
                </li>
                <li>
                  <strong>Volta+ Independent Thread Scheduling (ITS):</strong> Starting with NVIDIA Volta (2017),
                  GPUs replaced the single shared warp PC with <strong>per-thread program counters and call
                  stacks</strong>, allowing diverged lanes to interleave safely without deadlocking on
                  intra-warp mutexes. Because Volta+ no longer guarantees implicit lockstep after divergence,
                  code that communicates across lanes (e.g., warp shuffles) must call{' '}
                  <code>__syncwarp(mask)</code> explicitly.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'global-memory-coalescing-concepts',
          title: 'Global Memory Coalescing: 128 B Cache Lines & 32 B L2 Sectors',
          subtitle:
            'Off-chip HBM transfers fixed 32-byte sectors (4 per 128 B L1 cache line) — strided warp loads multiply memory transactions and throw away up to 87.5% of bandwidth.',
          tag: 'Memory Coalescing',
          takeaway:
            'Adjacent threads (tid, tid+1, …) must access adjacent memory addresses (a[tid]) so the Load/Store Unit merges 32 requests into 4 contiguous 32 B sectors (100% HBM efficiency).',
          visual: <MemoryCoalescingConceptSvg />,
          terms: ['memory coalescing', 'Load/Store Unit (LSU)', '128 B cache line', '32 B L2 sector', 'unit stride', 'over-fetch'],
          notes: (
            <>
              <p>
                When a 32-thread warp executes a global memory load (<code>float v = a[idx]</code>), the SM’s{' '}
                <strong>Load/Store Unit (LSU)</strong> inspects all 32 per-thread memory addresses in that cycle
                and tries to <strong>coalesce</strong> (merge) them into the fewest possible memory transactions:
              </p>
              <ul>
                <li>
                  <strong>128-Byte L1 Cache Lines &amp; 32-Byte L2/HBM Sectors:</strong> Modern NVIDIA GPUs use
                  128-byte L1 cache lines subdivided into four <strong>32-byte sectors</strong> (the minimum
                  transfer unit between L1, L2, and HBM). Each 32 B sector holds 8 × FP32 floats.
                </li>
                <li>
                  <strong>Unit-Stride Access (<code>a[tid]</code>):</strong> All 32 lanes read 128 contiguous
                  bytes → the LSU emits <strong>4 contiguous 32 B sectors (= 1 × 128 B L1 line)</strong>. Every
                  single fetched byte is used: <code>128 B / 128 B = 100%</code> bus efficiency!
                </li>
                <li>
                  <strong>Strided Access (<code>a[tid * 32]</code>):</strong> Adjacent lanes jump 128 bytes apart,
                  landing in 32 completely different cache lines and 32 different 32 B sectors. HBM must fetch{' '}
                  <code>32 × 32 B = 1,024 B</code> just to deliver <code>128 B</code> of useful floats —
                  <strong>12.5% sector efficiency</strong> (87.5% of precious HBM bandwidth thrown away!).
                </li>
              </ul>
              <Callout kind="invariant" title="SoA Applies to GPUs Just Like CPU SIMD (Section 7.1.2)">
                Storing GPU particle or embedding arrays in Struct-of-Arrays (SoA) order — or staging matrix
                columns through Shared Memory before writing out — ensures consecutive warp threads always hit
                contiguous global memory sectors. Next, experiment with both mechanisms live in the interactive lab!
              </Callout>
            </>
          ),
        },
        {
          id: 'gpu-warp-coalescing-lab',
          title: 'Interactive Lab: Warp Divergence & Global Memory Coalescing',
          subtitle:
            'Step through SIMT active execution masks (10101010 → 01010101) and measure exact 32 B L2/HBM sector efficiency across Unit Stride, Misaligned, Stride-4, and Stride-32.',
          tag: 'Flagship Interactive Lab',
          takeaway:
            'Divergent intra-warp branches serialize both paths; strided global loads multiply 32 B L2/HBM sector transactions and slash bus efficiency down to 12.5%.',
          visual: <GpuWarpCoalescingLab />,
          terms: ['warp divergence', 'active mask', 'memory coalescing', '32 B sector', 'unit stride', 'stride-32'],
          notes: (
            <>
              <p>Run both interactive modes in the lab above to verify the exact hardware numbers:</p>
              <ol>
                <li>
                  <strong>Mode 1 — Warp Divergence:</strong> Step through <code>if (tid % 2 == 0)</code>. Even
                  and odd lanes live inside the <em>same</em> warp, so hardware runs <code>pathA()</code> under
                  mask <code>10101010</code> (50% idle ALUs), then flips to <code>01010101</code> for{' '}
                  <code>pathB()</code> — doubling latency. Switch to <strong>Warp-Aligned</strong> (
                  <code>if (warpId % 2 == 0)</code>): all lanes agree, skipping <code>pathB()</code> completely
                  for 100% ALU efficiency!
                </li>
                <li>
                  <strong>Mode 2 — Global Memory Coalescing (8-Lane Quarter-Warp = 32 B Useful):</strong> Compare{' '}
                  <code>Unit Stride: a[tid]</code> (all 8 lanes fit inside 1 × 32 B sector → 32 B / 32 B ={' '}
                  <strong>100%</strong>), <code>Misaligned: a[tid + 4]</code> (splits across 2 sectors → 32 B /
                  64 B = <strong>50%</strong>), <code>Stride-4: a[tid * 4]</code> (4 sectors →{' '}
                  <strong>25%</strong>), and <code>Stride-32: a[tid * 32]</code> (8 distinct 32 B sectors across
                  8 distinct 128 B cache lines → 32 B / 256 B = <strong>12.5%</strong> efficiency — throwing away
                  87.5% of HBM bandwidth!).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'shared-mem-bank-conflicts',
          title: 'Shared Memory (SMEM) 32-Bank Conflicts, +1 Padding & Occupancy Trade-Offs',
          subtitle:
            'On-chip Shared Memory (SMEM) runs at ~100× L2/HBM bandwidth per byte — unless two lanes hit different addresses in the same 4-byte bank.',
          tag: 'SMEM Internals',
          takeaway:
            'Adding +1 column of padding (float tile[32][33]) shifts consecutive rows across distinct banks via gcd(33, 32) = 1, turning a 32-cycle stall into a 1-cycle read.',
          visual: <SharedMemBankConflictSvg />,
          terms: ['Shared Memory (SMEM)', '32 banks', 'bank conflict', 'broadcast', '+1 padding', 'Volkov’s Insight', 'local memory spill', 'Nsight Compute', 'NVIDIA MIG'],
          notes: (
            <>
              <p>
                Each GPU SM contains fast programmer-managed on-chip SRAM called <strong>Shared Memory (SMEM)</strong>{' '}
                (up to 228 KiB per SM on NVIDIA Hopper H100). To sustain 128 bytes/cycle per SM (32 lanes × 4 B
                simultaneously), SMEM is physically organized into <strong>32 independent SRAM banks</strong>,
                striped at 4-byte (32-bit word) granularity:
              </p>
              <MathFormula
                display
                tex="\text{bank}(\text{addr}) = \left\lfloor \frac{\text{addr}}{4} \right\rfloor \bmod 32"
              />
              <ul>
                <li>
                  <strong>Conflict-free (1 cycle):</strong> All 32 lanes access 32 <em>different</em> banks, OR
                  multiple lanes read the <em>exact same</em> 4-byte word (hardware <strong>broadcast</strong>).
                </li>
                <li>
                  <strong>N-way Bank Conflict (N cycles):</strong> When <MathFormula tex="N" /> lanes access{' '}
                  <em>different</em> addresses mapping to the same bank, the SRAM port serializes them into{' '}
                  <MathFormula tex="N" /> sequential cycles. Reading a column of a{' '}
                  <code>__shared__ float tile[32][32]</code> matrix transpose tile strides by 32 floats = 128
                  bytes → every lane lands in Bank 0 → catastrophic <strong>32-way conflict</strong>!
                </li>
                <li>
                  <strong>The <code>+1</code> Padding Fix:</strong> Declare <code>__shared__ float tile[32][33]</code>.
                  Because <MathFormula tex="\gcd(33, 32) = 1" />, row <code>tid</code> column <code>0</code> maps
                  to bank <code>(tid × 33) % 32 = tid</code> — 32 distinct banks in <strong>1 cycle</strong>!
                </li>
              </ul>
              <Callout kind="pitfall" title="Volkov’s Insight & The CUDA 'Local Memory' Trap">
                Maximizing SM occupancy to 100% is <em>not</em> always fastest! Vasily Volkov (GTC 2010) proved
                that allocating more registers per thread (e.g., 64–96 regs/thread for register-level tiling and
                ILP) lowers occupancy to ~50% yet often outperforms 100%-occupancy kernels by cutting SMEM traffic
                and avoiding <strong>register spilling to CUDA &ldquo;local&rdquo; memory</strong>. Beware the
                name: CUDA <em>local memory</em> is <strong>NOT</strong> fast on-chip SRAM — it is thread-private
                spill storage backed by <strong>slow off-chip HBM</strong> (cached only in L1/L2)!
              </Callout>
              <Callout kind="production" title="Production Profiling (Nsight), Fleet Telemetry & PCIe ACS Trap">
                <strong>Kernel &amp; Timeline Profiling:</strong> Use <strong>NVIDIA Nsight Compute (<code>ncu</code>)</strong>{' '}
                to inspect exact SM Occupancy Limiters (regs vs. SMEM vs. blocks), Global Load Sector Efficiency
                (<code>l1tex__t_sectors_pipe_lsu_mem_global_op_ld</code>), and SMEM Bank Conflict Replays; use{' '}
                <strong>Nsight Systems (<code>nsys</code>)</strong> to spot CPU kernel-launch gaps and PCIe stalls.{' '}
                <strong>Fleet Diagnostics &amp; PCIe ACS P2P Trap:</strong> Run <code>nvidia-smi topo -m</code> to
                verify NVLink/PCIe switch affinity—if BIOS/IOMMU enables <strong>PCIe ACS (Access Control Services)</strong>,
                GPU↔GPU or GPUDirect RDMA traffic hair-pins up through the CPU root complex instead of staying on the
                PCIe switch, halving P2P bandwidth! Monitor live SM/memory health with <code>dcgmi dmon</code> or{' '}
                <code>nvidia-smi dmon -s pucvmet</code> (watch ECC row-remapping Xid errors and per-process CUDA context
                HBM overhead of ~300–600 MiB), and verify multi-GPU transport paths via <code>NCCL_DEBUG=INFO</code>.{' '}
                <strong>Kubernetes Multi-Tenancy:</strong> Sharing one A100/H100 across pods via{' '}
                <strong>MPS</strong> (Multi-Process Service) or time-slicing shares L2 cache and HBM bandwidth
                (creating noisy-neighbor tail latency), whereas <strong>NVIDIA MIG (Multi-Instance GPU)</strong>{' '}
                physically partitions SMs, L2 slices, and HBM channels in hardware for strict QoS isolation.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Better Performance at Lower Occupancy',
              authors: 'Vasily Volkov',
              venue: 'NVIDIA GPU Technology Conference (GTC)',
              year: 2010,
            },
            {
              label: 'NVIDIA H100 Tensor Core GPU Architecture Whitepaper',
              authors: 'NVIDIA Corporation',
              year: 2022,
              note: 'Documents SM 9.0 specs: 256 KiB register file, 228 KiB configurable L1/SMEM, 4 warp schedulers, MIG, and TMA.',
            },
          ],
        },
        {
          id: 'gpu-internals-check',
          title: 'Retrieval Check: Diagnosing Shared-Memory Bank Conflicts & Coalescing',
          subtitle: 'Apply bank-modulo arithmetic to predict GPU SMEM throughput.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A CUDA kernel tiles a 32×32 FP32 matrix transpose in __shared__ float s[32][32]. During the transposed write-out phase, thread tid (0..31) in a warp reads s[tid][col] for a fixed col = 5."
              prompt="What happens in Shared Memory hardware, and what is the minimal structural fix?"
              options={[
                {
                  id: 'a',
                  label: '1-cycle hardware broadcast because all threads use col = 5',
                  detail: 'Broadcast only triggers when all threads read the exact same address',
                },
                {
                  id: 'b',
                  label: '32-way bank conflict (all 32 threads hit Bank 5 at distinct rows); fix by padding to float s[32][33]',
                  detail: 'Stride-32 maps every row to the same bank mod 32; stride-33 distributes rows across all 32 banks',
                },
                {
                  id: 'c',
                  label: 'Warp divergence splits execution into 32 serialized masks',
                  detail: 'There is no conditional branch in this memory access',
                },
                {
                  id: 'd',
                  label: 'Global HBM coalescing failure issuing 32 × 32 B L2 sector transactions',
                  detail: 'Shared memory resides in on-chip SM SRAM, not off-chip HBM',
                },
              ]}
              correctId="b"
              explanation="Element s[tid][5] sits at word offset (tid * 32 + 5). Taking mod 32 yields Bank 5 for all 32 threads — at 32 DIFFERENT addresses (not a broadcast!). Hardware serializes the read into a 32-way bank conflict (32 cycles). Padding the declaration to float s[32][33] changes the bank index to (tid * 33 + 5) % 32 = (tid + 5) % 32, hitting 32 unique banks in 1 cycle."
            />
          ),
          terms: ['32-way bank conflict', '+1 padding', 'XOR swizzling', 'shared memory', 'mod 32'],
          notes: (
            <p>
              Notice the exact distinction between <strong>broadcast</strong> (all lanes read the <em>same</em>{' '}
              word <code>s[0][5]</code> → 1 cycle) and <strong>bank conflict</strong> (lanes read{' '}
              <em>different</em> words that collide mod 32, like <code>s[tid][5]</code> → 32 cycles). Modern
              Hopper/Blackwell GEMM kernels also use <strong>XOR swizzling</strong> (storing element{' '}
              <code>(row, col)</code> at physical column <code>col ^ row</code>): because XOR with a fixed{' '}
              <code>row</code> (or fixed <code>col</code>) is a 1-to-1 bijection on <code>&#123;0..31&#125;</code>,
              every row read AND every column read permutes cleanly across all 32 distinct banks with zero
              collisions and zero wasted padding bytes!
            </p>
          ),
        },
      ],
    },
  ],
};
