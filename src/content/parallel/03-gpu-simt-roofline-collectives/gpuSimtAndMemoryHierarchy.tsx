import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function CpuVsGpuSiliconSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Die-area comparison between a latency-oriented Central Processing Unit (CPU) core and a throughput-oriented Graphics Processing Unit (GPU) Streaming Multiprocessor (SM)"
    >
      {/* Left: Latency-oriented CPU */}
      <rect x="14" y="10" width="388" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Central Processing Unit (CPU) — Latency-Oriented Core
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Die budget minimizes single-thread latency via speculation &amp; deep SRAM caches
      </text>

      <rect x="30" y="62" width="168" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="114" y="81" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Out-of-Order (OoO) Control
      </text>
      <text x="114" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Branch pred., Reorder Buf, rename
      </text>

      <rect x="208" y="62" width="178" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="297" y="81" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ALU + Vector SIMD Units
      </text>
      <text x="297" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        1–2 hardware threads / core
      </text>

      <rect x="30" y="114" width="356" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="208" y="138" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Large On-Die Static RAM (SRAM) Caches (L1 / L2 / L3)
      </text>
      <text x="208" y="156" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Tries to catch Dynamic Random-Access Memory (DRAM) misses before stalling
      </text>

      <text x="208" y="194" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Goal: Finish 1 instruction stream as fast as possible
      </text>

      {/* Right: Throughput-oriented GPU SM */}
      <rect x="418" y="10" width="388" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Graphics Processing Unit (GPU) — Streaming Multiprocessor (SM)
      </text>
      <text x="434" y="48" fontSize="9.6" fill="var(--text-muted)">
        Die budget maximizes aggregate Arithmetic Logic Unit (ALU) throughput
      </text>

      <rect x="434" y="62" width="112" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="490" y="79" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        4 Warp Sched.
      </text>
      <text x="490" y="92" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        0-cycle switch
      </text>

      <rect x="554" y="62" width="236" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="672" y="79" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        256 KB Register File (65,536 × 32-bit)
      </text>
      <text x="672" y="92" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        All 64 resident warps stay live on-chip!
      </text>

      {/* Dense ALU grid */}
      <rect x="434" y="106" width="356" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="612" y="125" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Dense ALU Array (128 32-bit CUDA Cores + 4 Tensor Cores)
      </text>
      <text x="612" y="140" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        128+ SMs per chip → 16,000+ concurrent arithmetic lanes
      </text>

      <rect x="434" y="156" width="356" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.2" />
      <text x="612" y="172" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Software-Managed Shared Memory (SRAM) / L1 (up to 228 KB/SM)
      </text>

      <text x="612" y="198" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Goal: Hide 400-cycle DRAM latency by switching to another ready warp
      </text>
    </svg>
  );
}

function SimdVsSimtSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of CPU Single Instruction Multiple Data (SIMD) explicit vector lanes versus GPU Single Instruction Multiple Threads (SIMT) 32-thread warp model"
    >
      {/* Left: SIMD */}
      <rect x="14" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. CPU SIMD (AVX-512: 16 × 32-bit Vector Lanes)
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        1 thread, 1 Program Counter (PC), explicit wide vector registers
      </text>

      <rect x="30" y="62" width="356" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="208" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        vaddps zmm0, zmm1, zmm2  (explicit 512-bit op)
      </text>

      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={32 + i * 44} y={98} width={40} height={36} rx={4} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <text x={52 + i * 44} y={115} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            L{i}
          </text>
          <text x={52 + i * 44} y={128} textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            f32
          </text>
        </g>
      ))}

      <rect x="30" y="144" width="356" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="208" y="164" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Compiler/programmer handles width, tail loops &amp; k-masks
      </text>
      <text x="208" y="180" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Width tied to Instruction Set Architecture (ISA): 128b (4), 256b (8), 512b (16)
      </text>

      {/* Right: SIMT */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. GPU SIMT Warp (32 Threads in Lockstep)
      </text>
      <text x="434" y="48" fontSize="9.5" fill="var(--text-muted)">
        Scalar code per thread; hardware groups 32 threads into a warp
      </text>

      <rect x="434" y="62" width="356" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        c[tid] = a[tid] + b[tid];  (scalar C++ per thread)
      </text>

      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={436 + i * 44} y={98} width={40} height={36} rx={4} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
          <text x={456 + i * 44} y={115} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            T{i}
          </text>
          <text x={456 + i * 44} y={128} textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            reg[{i}]
          </text>
        </g>
      ))}

      <rect x="434" y="144" width="356" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="612" y="164" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Each thread owns private registers, PC &amp; divergent branch path
      </text>
      <text x="612" y="180" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Hardware active mask executes 32 threads together whenever paths match
      </text>
    </svg>
  );
}

function WarpDivergenceSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Timeline of 32-thread GPU warp executing divergent if-else branches sequentially using active thread masks"
    >
      <rect x="12" y="10" width="796" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Warp Divergence Replay: if (threadIdx.x &lt; 16) {'{'} path_A(); {'}'} else {'{'} path_B(); {'}'}
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        1 warp shares 1 instruction fetch unit per cycle → divergent branches serialize across the 32 lanes
      </text>

      {/* Phase labels */}
      {[
        { x: 140, w: 120, title: 't = 1..k: Eval cond', sub: 'Mask: 0xFFFFFFFF', fill: 'var(--accent-soft)', stroke: 'var(--accent)', txt: 'var(--accent)' },
        { x: 274, w: 185, title: 't = k+1..k+A: path_A()', sub: 'Mask: Lanes 0..15 active (16 idle)', fill: 'var(--warn-soft)', stroke: 'var(--warn)', txt: 'var(--warn)' },
        { x: 473, w: 185, title: 't = ..+B: path_B()', sub: 'Mask: Lanes 16..31 active (16 idle)', fill: 'var(--danger-soft)', stroke: 'var(--danger)', txt: 'var(--danger)' },
        { x: 672, w: 120, title: 'Reconverge', sub: 'Mask: 0xFFFFFFFF', fill: 'var(--ok-soft)', stroke: 'var(--ok)', txt: 'var(--ok)' },
      ].map((p) => (
        <g key={p.title}>
          <rect x={p.x} y={64} width={p.w} height={48} rx={6} fill={p.fill} stroke={p.stroke} strokeWidth="1.5" />
          <text x={p.x + p.w / 2} y={84} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={p.txt}>
            {p.title}
          </text>
          <text x={p.x + p.w / 2} y={100} textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
            {p.sub}
          </text>
        </g>
      ))}

      {/* Lane rows */}
      <text x="28" y="136" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Lanes 0..15
      </text>
      <rect x="140" y="122" width="120" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <rect x="274" y="122" width="185" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="366" y="136" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ACTIVE (exec A)
      </text>
      <rect x="473" y="122" width="185" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 3" />
      <text x="565" y="136" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        masked off (idle)
      </text>
      <rect x="672" y="122" width="120" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />

      <text x="28" y="166" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Lanes 16..31
      </text>
      <rect x="140" y="152" width="120" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <rect x="274" y="152" width="185" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 3" />
      <text x="366" y="166" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        masked off (idle)
      </text>
      <rect x="473" y="152" width="185" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="565" y="166" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ACTIVE (exec B)
      </text>
      <rect x="672" y="152" width="120" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />

      <text x="410" y="190" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Total Warp Time = Cost(A) + Cost(B) — 50% ALU efficiency (worst-case 32-way branch = 3.1% efficiency!)
      </text>
    </svg>
  );
}

function SharedBankConflictSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Shared-memory 32-bank layout showing 32-way bank conflict in unpadded 32x32 array versus conflict-free access in padded 32x33 array"
    >
      {/* Left: Unpadded */}
      <rect x="14" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Unpadded tile[32][32] — Column Read = 32-Way Conflict
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        bank(r, c) = (32·r + c) mod 32 = c → all rows in col 0 share Bank 0!
      </text>

      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <text x="32" y={84 + r * 26} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            row {r}:
          </text>
          {[0, 1, 2, 3].map((c) => {
            const bank = (32 * r + c) % 32;
            const isCol0 = c === 0;
            return (
              <g key={c}>
                <rect
                  x={78 + c * 74}
                  y={68 + r * 26}
                  width={68}
                  height={21}
                  rx={4}
                  fill={isCol0 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                  stroke={isCol0 ? 'var(--danger)' : 'var(--border)'}
                  strokeWidth={isCol0 ? 1.5 : 1}
                />
                <text
                  x={112 + c * 74}
                  y={82 + r * 26}
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight={isCol0 ? '700' : '400'}
                  fontFamily="var(--font-mono)"
                  fill={isCol0 ? 'var(--danger)' : 'var(--text-secondary)'}
                >
                  Bank {bank}
                </text>
              </g>
            );
          })}
        </g>
      ))}

      <rect x="30" y="174" width="356" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="208" y="190" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        T0..T31 read tile[tid][0] → 32 distinct words in Bank 0 → 32 replays!
      </text>

      {/* Right: +1 Padded */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. +1 Padded tile[32][33] — Column Read = Conflict-Free!
      </text>
      <text x="434" y="48" fontSize="9.4" fill="var(--text-muted)">
        bank(r, c) = (33·r + c) mod 32 = (r + c) mod 32 → skewed diagonals!
      </text>

      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <text x="436" y={84 + r * 26} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            row {r}:
          </text>
          {[0, 1, 2, 3].map((c) => {
            const bank = (33 * r + c) % 32;
            const isCol0 = c === 0;
            return (
              <g key={c}>
                <rect
                  x={482 + c * 74}
                  y={68 + r * 26}
                  width={68}
                  height={21}
                  rx={4}
                  fill={isCol0 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={isCol0 ? 'var(--ok)' : 'var(--border)'}
                  strokeWidth={isCol0 ? 1.5 : 1}
                />
                <text
                  x={516 + c * 74}
                  y={82 + r * 26}
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight={isCol0 ? '700' : '400'}
                  fontFamily="var(--font-mono)"
                  fill={isCol0 ? 'var(--ok)' : 'var(--text-secondary)'}
                >
                  Bank {bank}
                </text>
              </g>
            );
          })}
        </g>
      ))}

      <rect x="434" y="174" width="356" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="190" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        T0..T31 hit Banks 0..31 in 1 cycle! (Or XOR swizzle: col ^ row)
      </text>
    </svg>
  );
}

const TRANSPOSE_CODE = `__global__ void transpose_swizzled(const float *in, float *out, int N) {
  // +1 column padding shifts row stride from 32 -> 33 words (coprime to 32)
  __shared__ float tile[32][33];

  int x = blockIdx.x * 32 + threadIdx.x;
  int y = blockIdx.y * 32 + threadIdx.y;

  // 1. Coalesced global load (threads along x read contiguous addresses)
  //    Row write into tile[threadIdx.y][threadIdx.x] is conflict-free!
  tile[threadIdx.y][threadIdx.x] = in[y * N + x];
  __syncthreads();

  // 2. Flip block coordinates for transposed coalesced global write-back
  int tx = blockIdx.y * 32 + threadIdx.x;
  int ty = blockIdx.x * 32 + threadIdx.y;

  // 3. Column read tile[threadIdx.x][threadIdx.y]:
  //    bank = (33 * threadIdx.x + threadIdx.y) mod 32 -> 32 distinct banks!
  //    Alternative (zero extra SRAM): tile[row][col ^ row] XOR swizzle
  out[ty * N + tx] = tile[threadIdx.x][threadIdx.y];
}`;

export const gpuSimtAndMemoryHierarchyTopic: Topic = {
  id: 'gpu-simt-and-memory-hierarchy',
  number: '8.1',
  title: 'GPU SIMT Execution, Warp Divergence & Shared-Memory Banking',
  summary:
    'Understand how Graphics Processing Units (GPUs) trade single-thread speculation for massive register files and 32-thread Single Instruction, Multiple Threads (SIMT) warps, why branch divergence serializes warps, and how 128-byte coalescing plus 32-bank Shared Memory padding/swizzling unlock peak SRAM bandwidth.',
  status: 'ready',
  sections: [
    {
      id: 'simd-vs-simt-architecture',
      number: '8.1.1',
      title: 'CPU SIMD Lanes vs. GPU SIMT Lockstep Warps',
      depth: 'concept',
      summary:
        'Contrast latency-oriented Central Processing Units (CPUs) using explicit Single Instruction, Multiple Data (SIMD) vectors against throughput-oriented GPUs using 32-thread SIMT warps and zero-cycle hardware multithreading.',
      prerequisites: [
        'Chapter 1 (CPU SIMD Lanes)',
        'Chapter 2 (Work–Span DAGs & Parallelism)',
        'Chapter 4 (Data-Parallel Primitives)',
      ],
      terms: [
        'Streaming Multiprocessor (SM)',
        'Single Instruction, Multiple Data (SIMD)',
        'Single Instruction, Multiple Threads (SIMT)',
        'Warp (32-Thread Lockstep Group)',
        'Zero-Cycle Warp Context Switch',
      ],
      slides: [
        {
          id: 'latency-vs-throughput-architecture',
          title: 'Latency-Oriented CPU vs. Throughput-Oriented GPU Silicon',
          subtitle: 'Why a Graphics Processing Unit (GPU) trades deep Static Random-Access Memory (SRAM) caches for 256 KB register files and zero-cycle warp switching',
          tag: 'Concept · Silicon Budget',
          fragments: 2,
          takeaway:
            'CPUs invest transistors in Out-of-Order (OoO) speculation and megabyte SRAM caches to minimize single-thread latency; GPUs invest in dense Arithmetic Logic Units (ALUs) and huge register files to hide 400-cycle DRAM stalls across dozens of resident warps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CpuVsGpuSiliconSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Hiding Memory Latency Without Big Caches</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A High Bandwidth Memory (HBM) / Dynamic Random-Access Memory (DRAM) fetch still takes ~400 cycles on a GPU.
                      Instead of stalling a single core or burning die area on huge L3 caches, each{' '}
                      <strong>Streaming Multiprocessor (SM)</strong> keeps up to 64 warps (2,048 threads) resident in a
                      256 KB register file and switches to a ready warp in <strong>0 cycles</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Occupancy &amp; Little’s Law
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      By Little’s Law, hiding 400 cycles of memory latency at 4 instructions/cycle requires{' '}
                      <MathFormula tex="\approx 1{,}600" /> independent operations in flight per SM—which is why low
                      occupancy (too many registers or Shared Memory per thread block) starves the warp schedulers!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two silicon floorplans in the diagram above. On the left, a CPU core gives most of its
                transistors to control logic, branch predictors, Out-of-Order (OoO) reorder buffers, and multi-megabyte
                L1/L2/L3 caches so <strong>one or two threads</strong> finish as quickly as possible. On the right, a GPU
                <strong>Streaming Multiprocessor (SM)</strong> strips away deep speculation and giant per-core caches,
                packing in dense compute lanes alongside a <strong>256 KB register file</strong> per SM.
              </p>
              <Callout kind="invariant" title="Latency Tolerance vs. Latency Reduction">
                A common misconception is that GPUs have "faster memory latency" than CPUs. In reality, off-chip GPU DRAM
                takes ~400 cycles (~300–500 ns)—just as slow! A CPU core tries to <em>avoid</em> that stall via huge
                caches; a GPU SM <em>hides</em> the stall by keeping 48–64 warps permanently loaded in on-chip SRAM
                registers so switching away from a stalled warp costs <strong>0 cycles</strong>.
              </Callout>
            </>
          ),
          terms: ['Streaming Multiprocessor (SM)', 'Zero-Cycle Warp Context Switch'],
          references: [
            {
              label: 'NVIDIA Tesla: A Unified Graphics and Computing Architecture',
              authors: 'Lindholm, E., Nickolls, J., Oberman, S., & Montrym, J.',
              venue: 'IEEE Micro, 28(2), pp. 39–55',
              year: 2008,
            },
          ],
        },
        {
          id: 'simd-lanes-vs-simt-warps',
          title: 'CPU SIMD Vectors vs. GPU SIMT Warps',
          subtitle: 'Comparing explicit Single Instruction, Multiple Data (SIMD) registers (e.g., Advanced Vector Extensions AVX-512) against Single Instruction, Multiple Threads (SIMT) 32-thread warps',
          tag: 'Concept · Execution Model',
          fragments: 2,
          takeaway:
            'SIMD exposes fixed vector width (e.g., AVX-512 16× FP32 lanes) in the instruction set; SIMT lets programmers write scalar Compute Unified Device Architecture (CUDA) threads while hardware dynamically executes 32-thread warps in lockstep.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SimdVsSimtSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why SIMT Scales Across Generations</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <strong>Single Instruction, Multiple Data (SIMD)</strong> such as Advanced Vector Extensions
                      512-bit (AVX-512), doubling vector width from 256 to 512 bits requires new opcodes and recompiling
                      intrinsics. With <strong>Single Instruction, Multiple Threads (SIMT)</strong>, the warp width (32
                      threads) is decoupled from the number of physical CUDA cores per SM, so scalar kernels scale cleanly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. What SIMT Adds Over Pure SIMD
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every SIMT thread owns an independent thread index (<code>threadIdx.x</code>), private register
                      slice, private local call stack, and independent branch outcome—giving programmers thread-level
                      expressiveness with SIMD-level instruction-fetch amortization (1 fetch drives 32 lanes).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two execution diagrams above line by line. On the left, CPU <strong>SIMD</strong> (covered in
                Chapter 1) puts 8 floats into one explicit vector register (<code>ymm0</code>) and forces you to manage
                tail elements and mask registers manually in a single thread. On the right, GPU <strong>SIMT</strong>{' '}
                lets you write scalar-looking code for thread <code>tid</code>, while hardware groups 32 consecutive
                threads (<code>0..31</code>) into one lockstep <strong>warp</strong> that shares one instruction fetch.
              </p>
              <Callout kind="production" title="Sub-Core Partitioning in Modern NVIDIA SMs">
                Notice the subtle trade-off: SIMT feels like independent multithreading, but all 32 lanes of a warp still
                broadcast one instruction stream whenever control flow agrees. In Volta, Ampere, and Hopper GPUs, each
                SM is split into 4 sub-partitions, each holding 1 warp scheduler, 16,384 32-bit registers, and 32 FP32
                CUDA cores—keeping dozens of warps ready to feed the arithmetic pipes every cycle.
              </Callout>
            </>
          ),
          terms: [
            'Single Instruction, Multiple Data (SIMD)',
            'Single Instruction, Multiple Threads (SIMT)',
            'Warp (32-Thread Lockstep Group)',
          ],
          references: [
            {
              label: 'NVIDIA Tesla: A Unified Graphics and Computing Architecture',
              authors: 'Lindholm, E., Nickolls, J., Oberman, S., & Montrym, J.',
              venue: 'IEEE Micro, 28(2), pp. 39–55',
              year: 2008,
            },
            {
              label: 'Dynamic Warp Formation and Scheduling for Efficient GPU Control Flow',
              authors: 'Fung, W. W. L., Sham, I., Yuan, G., & Aamodt, T. M.',
              venue: 'IEEE/ACM International Symposium on Microarchitecture (MICRO), pp. 407–420',
              year: 2007,
            },
          ],
        },
        {
          id: 'warp-scheduling-latency-hiding-trace',
          title: 'Worked Trace: Zero-Cycle Warp Switching & Little’s Law',
          subtitle: 'Hand-tracing how 1 SM sub-partition hides a 400-cycle HBM load by issuing ready Warps 1..15 back-to-back',
          tag: 'Trace · Latency Hiding',
          fragments: 1,
          takeaway:
            'Because every resident warp owns private registers in the 256 KB SM register file, stalling Warp 0 triggers an instant 0-cycle switch to Warp 1; by Little’s Law, hiding a 400-cycle stall across 4 warp schedulers demands ~50 resident warps (1,600 ops).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="1 SM Sub-Partition Timeline (400-cycle HBM stall hidden by round-robin ready warps)"
                columns={['Warp / Pipe Slot', 'State Value', 'Transition']}
                steps={[
                  {
                    label: 'Cycle 0: W0 Issues LDG',
                    summary: 'Warp 0 requests data from HBM3 global memory and stalls while waiting ~400 cycles.',
                    status: 'fault',
                    state: {
                      'Warp 0 State': 'STALLED (waiting 400 cyc on HBM3)',
                      'Warp 1..3 State': 'READY (operands live in regfile)',
                      'Active ALU Issue': 'Warp 0 LDG.E [addr]',
                      'Context Switch Cost': '0 cycles (regs stay pinned)',
                    },
                  },
                  {
                    label: 'Cycle 1: W1 Issues FFMA',
                    summary: 'Hardware warp scheduler switches to ready Warp 1 in 0 cycles because every warp keeps private registers in SRAM.',
                    status: 'ok',
                    state: {
                      'Warp 0 State': 'STALLED (399 cyc left)',
                      'Warp 1..3 State': 'RUNNING -> W1 FFMA on 32 CUDA cores',
                      'Active ALU Issue': 'Warp 1 FFMA (100% ALU busy!)',
                      'Context Switch Cost': '0 cycles (no register save/restore)',
                    },
                  },
                  {
                    label: 'Cycle 2..399: W2..W15 Keep Pipes Full',
                    summary: 'Remaining resident warps rotate through the sub-core pipelines every cycle, completely masking W0 HBM latency.',
                    status: 'normal',
                    state: {
                      'Warp 0 State': 'STALLED -> W1..W15 absorb latency',
                      'Warp 1..3 State': 'READY queue rotates every cycle',
                      'Active ALU Issue': '32 ops/cyc sustained across 4 sub-cores',
                      'Context Switch Cost': '0 cycles',
                    },
                  },
                  {
                    label: 'Cycle 400: W0 Resumes Ready',
                    summary: 'HBM3 line arrives in register R4; Warp 0 resumes arithmetic immediately with zero pipeline bubbles.',
                    status: 'ok',
                    state: {
                      'Warp 0 State': 'READY (HBM3 line arrived in R4)',
                      'Warp 1..3 State': 'Continue round-robin interleaved',
                      'Active ALU Issue': 'Warp 0 FADD R4 (0 cycles wasted!)',
                      'Context Switch Cost': '0 cycles',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Worked Sizing: Why 16 Resident Warps Starve While 50+ Saturate the SM
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    An SM has <strong>4 warp schedulers</strong> issuing up to 1 instruction/cycle each (4 warp-insts/cyc)
                    with <strong>400 cycles</strong> HBM3 latency: by Little’s Law,{' '}
                    <MathFormula tex="L = \lambda \cdot W = 4\text{ insts/cyc} \times 400\text{ cyc} = 1{,}600\text{ in-flight ops}" />
                    . At 1 instruction per warp in flight (32 threads), you need{' '}
                    <MathFormula tex="50\text{ warps}" /> (or 25 warps if each thread issues 2 independent operations via
                    Instruction-Level Parallelism). With only <strong>16 warps</strong> and 1 op/warp, the pipelines go
                    idle for <MathFormula tex="400 - 16/4 = 396" /> cycles!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four timeline snapshots in the trace above to see what makes GPU latency hiding work. At{' '}
                <strong>Cycle 0</strong>, Warp 0 executes a global memory load (<code>LDG.E</code>) and stalls for 400
                cycles waiting for High Bandwidth Memory (HBM3). On a CPU core, switching threads would mean saving 32
                registers onto a stack and reloading another thread’s state—hundreds of cycles of overhead. On a GPU SM,
                Warp 1’s registers are <em>already sitting</em> in its slice of the 256 KB register file, so at{' '}
                <strong>Cycle 1</strong> the scheduler immediately dispatches Warp 1’s floating-point math (<code>FFMA</code>)
                with zero stall!
              </p>
              <p>
                Read the <strong>Worked Sizing</strong> card below the trace carefully: hiding 400 cycles across all 4
                sub-partitions of one SM requires roughly <strong>50 resident warps</strong> when each warp has 1 load in
                flight (or fewer if you extract Instruction-Level Parallelism by unrolling 2–4 independent loads per
                thread before using them).
              </p>
            </>
          ),
        },
        {
          id: 'check-sm-latency-hiding',
          title: 'Diagnostic Check: GPU Register Files vs. CPU Caches',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'GPUs allocate massive register files (e.g., 256 KB per SM) instead of multi-megabyte L1/L2 per-core caches so warp schedulers can context-switch in zero cycles to hide ~400-cycle DRAM stalls.',
          visual: (
            <CheckQuestion
              scenario="A kernel launches 32 thread blocks on a GPU Streaming Multiprocessor (SM), but each thread uses 128 32-bit registers (out of 65,536 registers per SM), capping occupancy at 16 resident warps instead of 64."
              prompt="Why does cutting resident warps from 64 down to 16 hurt throughput on a memory-heavy kernel?"
              options={[
                {
                  id: 'a',
                  label: 'The GPU must spill registers to PCIe host memory on every cycle',
                  detail: 'Registers live in on-chip SRAM, not host memory over PCIe.',
                },
                {
                  id: 'b',
                  label: 'Fewer resident warps leave the warp scheduler with no ready warps during 400-cycle DRAM stalls',
                  detail: 'GPUs rely on zero-cycle warp switching across many resident warps to hide off-chip latency.',
                },
                {
                  id: 'c',
                  label: 'Reducing warps shrinks the CUDA warp size from 32 threads down to 8 threads',
                  detail: 'Warp size is fixed at 32 threads regardless of occupancy.',
                },
                {
                  id: 'd',
                  label: 'High register usage disables Single Instruction, Multiple Threads (SIMT) instruction broadcast',
                  detail: 'All 32 threads in an active warp still share instruction fetch.',
                },
              ]}
              correctId="b"
              explanation="GPU SMs do not rely on massive caches or Out-of-Order speculation to hide ~400-cycle DRAM latency. Instead, they keep up to 64 warps live in a 256 KB register file so the warp scheduler can issue another ready warp in 0 cycles while stalled warps wait on DRAM. High register pressure reduces resident warps and exposes raw memory latency."
            />
          ),
          notes: (
            <>
              <p>
                Look at the register budget in the prompt: an SM has <code>65,536</code> 32-bit registers total. If every
                thread requests <code>128</code> registers, the SM can hold at most{' '}
                <code>65,536 / 128 = 512</code> threads = <code>512 / 32 = 16</code> resident warps (25% occupancy).
              </p>
              <p>
                Connecting this to the Little’s Law calculation on the previous slide: across 4 warp schedulers, 16 warps
                only give each scheduler 4 warps to cycle through—far short of covering a 400-cycle DRAM fetch. In NVIDIA
                Nsight Compute, this bottleneck appears as low achieved occupancy paired with{' '}
                <code>Stall Long Scoreboard</code> (waiting on global DRAM).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'warp-divergence-and-bank-conflicts',
      number: '8.1.2',
      title: 'Warp Divergence, Memory Coalescing & 32-Bank Shared Memory',
      depth: 'mechanism',
      summary:
        'Analyze how divergent branches serialize a 32-thread warp, how Independent Thread Scheduling (ITS) prevents warp-lock deadlock, and how 128-byte coalescing plus 32-bank padding/XOR swizzling eliminate shared-memory replay penalties.',
      prerequisites: ['Section 8.1.1 (CPU SIMD vs. GPU SIMT Warps)'],
      terms: [
        'Warp Divergence',
        'Independent Thread Scheduling (ITS)',
        'Global Memory Coalescing',
        '32-Bank Shared-Memory Conflict',
        'XOR Bank Swizzle',
      ],
      slides: [
        {
          id: 'warp-divergence-and-its',
          title: 'Warp Divergence Replay & Independent Thread Scheduling (ITS)',
          subtitle: 'Divergent branches serialize active thread masks, paying Cost(then) + Cost(else) cycles per warp',
          tag: 'Mechanism · Control Flow',
          fragments: 2,
          takeaway:
            'Branches are only free when all 32 threads in a warp take the same path; within-warp divergence replays each taken branch sequentially, while Volta+ Independent Thread Scheduling (ITS) tracks per-thread Program Counters (PCs) to prevent lock deadlocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <WarpDivergenceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Warp-Uniform vs. Divergent Branches</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If threads <code>0..31</code> all enter <code>if</code> and threads <code>32..63</code> enter{' '}
                      <code>else</code>, divergence is <strong>zero</strong> because each 32-thread warp is uniform!
                      Divergence occurs only when threads <em>inside the same warp</em> take different paths (such as{' '}
                      <code>tid % 2 == 0</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Pre-Volta Stack vs. Independent Thread Scheduling (ITS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pre-Volta GPUs forced 1 shared <strong>Program Counter (PC)</strong> and reconvergence stack—so a
                      thread spinning on a warp-mate’s lock could deadlock forever! Volta+{' '}
                      <strong>Independent Thread Scheduling (ITS)</strong> gives every thread its own PC/stack and
                      interleaves divergent paths, using <code>__syncwarp()</code> to reconverge for lockstep speed.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the execution masks in the warp divergence diagram above from top to bottom. Suppose Lanes{' '}
                <code>0..31</code> hit <code>if (tid % 2 == 0)</code>. First, hardware executes the <code>then</code>{' '}
                path with active bitmask <code>0x55555555</code>—all odd lanes remain powered on in lockstep but have
                their register writes masked off. Next, hardware flips the bitmask to <code>0xAAAAAAAA</code> and
                executes the <code>else</code> path while the even lanes sit masked out. Total cost is{' '}
                <strong>Cost(then) + Cost(else)</strong>!
              </p>
              <p>
                On short conditional branches (a few instructions), the compiler avoids branching entirely using{' '}
                <strong>predication</strong> (introduced in Chapter 1): it sets a per-lane boolean predicate and issues
                both sides cleanly. For heavy divergent loops, compacting work items ahead of time using Chapter 4’s
                stream compaction keeps all 32 lanes doing real work.
              </p>
            </>
          ),
          terms: ['Warp Divergence', 'Independent Thread Scheduling (ITS)'],
          references: [
            {
              label: 'Dynamic Warp Formation and Scheduling for Efficient GPU Control Flow',
              authors: 'Fung, W. W. L., Sham, I., Yuan, G., & Aamodt, T. M.',
              venue: 'IEEE/ACM International Symposium on Microarchitecture (MICRO), pp. 407–420',
              year: 2007,
            },
            {
              label: 'Volta: Performance and Programmability',
              authors: 'Choquette, J., Giroux, O., & Foley, D.',
              venue: 'IEEE Micro, 38(2), pp. 42–52',
              year: 2018,
            },
          ],
        },
        {
          id: 'coalescing-and-32-bank-shared-memory',
          title: 'Global Coalescing & 32-Bank Shared-Memory (SRAM) Conflicts',
          subtitle: 'Contiguous 128-byte transactions off-chip; 32-bank conflict-free padding (+1) or Exclusive-OR (XOR) swizzling on-chip',
          tag: 'Mechanism · Memory Access',
          fragments: 2,
          takeaway:
            'Global accesses coalesce when a warp’s 32 threads hit contiguous 4-byte words (1 × 128 B sector); on-chip Shared Memory (SRAM) uses 32 4-byte banks where distinct addresses sharing a bank serialize N-way unless padded (+1) or XOR-swizzled.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SharedBankConflictSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Global Memory Coalescing (Off-Chip)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When 32 threads load <code>float a[tid]</code>, the memory controller merges all 32 × 4 B = 128 B
                      requests into <strong>one 128-byte cache-line transaction</strong> (four 32-byte sectors). Accessing
                      with stride 32 (<code>a[tid * 32]</code>) triggers 32 separate cache-line transactions, wasting{' '}
                      <MathFormula tex="31/32 = 96.9\%" /> of off-chip bandwidth!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Shared-Memory 32-Bank Rule &amp; Broadcast Exception
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Shared Memory (SRAM) divides words across 32 banks:{' '}
                      <MathFormula tex="\text{bank}(w) = w \bmod 32" />. If multiple threads read the{' '}
                      <strong>exact same word address</strong>, hardware performs a free 1-cycle broadcast. Only{' '}
                      <em>distinct addresses</em> mapping to the same bank cause an <MathFormula tex="N" />-way replay—fixed
                      by <code>tile[32][33]</code> padding or <strong>Exclusive-OR (XOR)</strong> swizzle{' '}
                      <code>tile[r][c ^ r]</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Examine the Shared Memory (SRAM) bank map in the diagram above. Shared Memory slices consecutive 4-byte
                words round-robin across <strong>32 banks</strong>: word 0 sits in Bank 0, word 1 in Bank 1, and word 32
                wraps back to Bank 0 (<code>bank = word_addr mod 32</code>). In the unpadded <code>tile[32][32]</code>{' '}
                column read on the left, row <code>r</code> starts at word <code>32·r</code>, so every thread reads a
                different address in Bank 0—forcing <strong>32 serialized replay cycles</strong>. Adding <code>+1</code>{' '}
                padding (<code>tile[32][33]</code>) shifts each row by 1 bank so all 32 threads land on Banks{' '}
                <code>0..31</code> simultaneously in 1 cycle!
              </p>
              <Callout kind="pitfall" title="Broadcast vs. Bank Conflict &amp; XOR Swizzling">
                A classic trap: if all 32 threads read the <em>exact same</em> word (<code>tile[0][0]</code>), hardware
                triggers a free 1-cycle broadcast with <strong>zero</strong> conflicts. For 128-bit Tensor Core loads (
                <code>ldmatrix</code>) where <code>tile[32][33]</code> breaks 16-byte alignment and wastes 3.1% SRAM,
                FlashAttention and CUTLASS use an <strong>XOR swizzle</strong> (<code>tile[r][c ^ r]</code>)—a bijection
                on <code>0..31</code> that gives conflict-free column access with zero wasted bytes!
              </Callout>
            </>
          ),
          terms: [
            'Global Memory Coalescing',
            '32-Bank Shared-Memory Conflict',
            'XOR Bank Swizzle',
          ],
          references: [
            {
              label: 'Benchmarking GPUs to Tune Dense Linear Algebra',
              authors: 'Volkov, V., & Demmel, J. W.',
              venue: 'ACM/IEEE Conference on Supercomputing (SC), pp. 1–11',
              year: 2008,
            },
            {
              label: 'An Efficient Matrix Transpose in CUDA C/C++ (CUDA Best Practices)',
              authors: 'Harris, M.',
              venue: 'NVIDIA Technical Blog / CUDA C++ Programming Guide',
              year: 2013,
            },
          ],
        },
        {
          id: 'code-bank-conflict-transpose',
          title: 'Code Walkthrough: Coalesced Transpose via 32×33 Shared-Memory Tile',
          subtitle: 'Converting strided global writes into coalesced global transactions plus conflict-free 32-bank SRAM reads',
          tag: 'Mechanism · CUDA C++',
          fragments: 2,
          takeaway:
            'Stage non-contiguous matrix transposes through Shared Memory: coalesce the global read, transpose inside 32-bank conflict-free SRAM (tile[32][33] or XOR swizzle), and coalesce the global write.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Coalesced Shared-Memory Matrix Transpose (CUDA C)"
                filename="transpose_swizzled.cu"
                language="c"
                code={TRANSPOSE_CODE}
                steps={[
                  {
                    title: 'Pad shared tile stride to 33',
                    lines: [3],
                    tag: 'Bank Skew',
                    explanation:
                      'Declaring tile[32][33] makes row stride 33 words. Since gcd(33, 32) = 1, consecutive rows shift by +1 bank instead of landing in the same bank.',
                  },
                  {
                    title: 'Coalesced global load into SRAM',
                    lines: [8, 9, 10, 11],
                    tag: '128 B Sector',
                    explanation:
                      'Adjacent threads (threadIdx.x = 0..31) read contiguous global floats in[y * N + x] (1 coalesced 128 B transaction) and write row-wise to tile[ty][tx] across 32 distinct banks.',
                  },
                  {
                    title: 'Block-level barrier before transpose',
                    lines: [11],
                    tag: 'Sync',
                    explanation:
                      '__syncthreads() ensures all warps in the 32×32 thread block have finished populating Shared Memory before any warp reads the transposed column.',
                  },
                  {
                    title: 'Conflict-free column read & coalesced store',
                    lines: [14, 15, 19, 20],
                    tag: 'Zero Conflict',
                    explanation:
                      'Reading tile[threadIdx.x][threadIdx.y] steps along column threadIdx.y, hitting banks (33·tx + ty) mod 32 = 32 distinct banks in 1 cycle, then writes contiguously to out[ty * N + tx].',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Not Transpose Directly in Global Memory?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Writing <code>out[x * N + y] = in[y * N + x]</code> directly forces either the global load or the
                      global store to stride by <MathFormula tex="N" /> elements across DRAM rows—slashing HBM bandwidth
                      by up to <MathFormula tex="32\times" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. When XOR Swizzle Beats +1 Padding
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For 128-bit (<code>float4</code>) vectorized Shared Memory instructions on Tensor Core tiles,
                      replacing <code>tile[32][33]</code> with <code>tile[32][32]</code> indexed as{' '}
                      <code>tile[r][c ^ r]</code> preserves 16-byte alignment and wastes 0 bytes of SRAM.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two phases of <code>transposeCoalesced</code> above separated by{' '}
                <code>__syncthreads()</code>:
              </p>
              <ul>
                <li>
                  <strong>Stage 1 (Global Load → SRAM):</strong> Threads with consecutive <code>threadIdx.x</code> load
                  a horizontal row <code>idata[...]</code> (coalesced 128-byte DRAM reads) and write horizontally into{' '}
                  <code>tile[threadIdx.y][threadIdx.x]</code> (1 conflict-free SRAM store per bank).
                </li>
                <li>
                  <strong>Stage 2 (SRAM → Coalesced Global Write):</strong> After <code>__syncthreads()</code> ensures
                  the 32×32 tile is populated, threads swap roles: consecutive <code>threadIdx.x</code> read down a
                  column of <code>tile[threadIdx.x][threadIdx.y]</code> (free of Bank-0 conflicts thanks to{' '}
                  <code>[32][33]</code> padding) and write horizontally to transposed output <code>odata[...]</code>—keeping
                  the slow off-chip DRAM write 100% coalesced!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'An Efficient Matrix Transpose in CUDA C/C++',
              authors: 'Harris, M.',
              venue: 'NVIDIA Technical Blog / CUDA C++ Programming Guide',
              year: 2013,
            },
          ],
        },
        {
          id: 'check-32-bank-conflict',
          title: 'Diagnostic Check: 32-Bank Shared-Memory Conflict Degree',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Bank index is (word_address) mod 32. Stride-32 column access maps all 32 warp threads to distinct addresses in Bank 0 (32-way conflict); +1 padding shifts stride to 33 (gcd(33,32)=1), yielding 1 conflict-free transaction.',
          visual: (
            <CheckQuestion
              scenario="A 32-thread CUDA warp (tid = 0..31) executes val = tile[tid][0] on __shared__ float tile[32][32] (4-byte floats, 32 banks). Then you change the declaration to __shared__ float tile[32][33]."
              prompt="How many serialized Shared Memory transactions occur before and after adding +1 column padding?"
              options={[
                {
                  id: 'a',
                  label: '32-way conflict (32 transactions) unpadded → 1 conflict-free transaction padded',
                  detail: '(32·tid) mod 32 = 0 hits Bank 0 at 32 distinct addresses; (33·tid) mod 32 = tid hits all 32 banks.',
                },
                {
                  id: 'b',
                  label: '1 transaction unpadded (broadcast) → 32-way conflict padded',
                  detail: 'Broadcast only applies if every thread reads the identical address.',
                },
                {
                  id: 'c',
                  label: '2-way conflict unpadded → 1 transaction padded',
                  detail: '32-bit floats span 32 banks, not 16 banks.',
                },
                {
                  id: 'd',
                  label: '32-way conflict in both cases because column 0 always starts at Bank 0',
                  detail: 'Each row shifts by +33 words (+1 bank mod 32) when padded.',
                },
              ]}
              correctId="a"
              explanation="In tile[32][32], element tile[tid][0] sits at word offset 32·tid, so bank = (32·tid) mod 32 = 0 for every lane tid = 0..31—32 distinct addresses in Bank 0 serialize into 32 replays. With tile[32][33], word offset is 33·tid, so bank = (33·tid) mod 32 = tid—all 32 threads hit 32 distinct banks in 1 cycle."
            />
          ),
          notes: (
            <>
              <p>
                Verify the bank formula yourself with <code>tid = 0, 1, 2</code>:
              </p>
              <ul>
                <li>
                  <strong>Unpadded <code>tile[32][32]</code>:</strong> <code>tile[0][0]</code> is word <code>0</code>{' '}
                  (Bank 0), <code>tile[1][0]</code> is word <code>32</code> (<code>32 mod 32 = Bank 0</code>), and{' '}
                  <code>tile[2][0]</code> is word <code>64</code> (Bank 0). All 32 lanes collide on Bank 0 at distinct
                  words → <strong>32 serialized replays</strong>.
                </li>
                <li>
                  <strong>Padded <code>tile[32][33]</code>:</strong> <code>tile[1][0]</code> shifts to word{' '}
                  <code>33</code> (Bank 1), and <code>tile[2][0]</code> shifts to word <code>66</code> (Bank 2). Every
                  thread hits <code>Bank tid</code> → <strong>1 conflict-free cycle</strong>! (For 8-byte{' '}
                  <code>double</code> elements in 64-bit bank mode, odd <code>+1</code> padding still works.)
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
