import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { BlellochScanWarpLab } from './labs/BlellochScanWarpLab';

function CpuCoreVsGpuSmSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Latency-optimized CPU core with large cache and branch predictor versus throughput-optimized GPU SM with 4 warp schedulers, 256 KiB register file, and 32-bank shared memory"
    >
      {/* Left: CPU Core */}
      <rect x="12" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--text)">
        A. Latency-Optimized CPU Core (Minimize 1 Thread Time)
      </text>

      <rect x="26" y="44" width="170" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="111" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        OoO + Branch Predictor
      </text>
      <text x="111" y="83" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Speculative control logic
      </text>

      <rect x="210" y="44" width="176" height="54" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="298" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Large L1/L2/L3 Cache
      </text>
      <text x="298" y="83" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Coherent HW cache (MiB/core)
      </text>

      <rect x="26" y="110" width="360" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="206" y="129" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1–2 HW Threads · 256/512-bit AVX SIMD ALUs
      </text>
      <text x="206" y="145" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Hides ~100 ns DRAM latency via caches &amp; deep OoO buffers
      </text>

      <rect x="26" y="164" width="360" height="26" rx="5" fill="var(--bg-subtle)" />
      <text x="206" y="181" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Low thread count · ~50–150 GB/s DDR5 memory bandwidth
      </text>

      {/* Right: GPU SM */}
      <rect x="416" y="10" width="412" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="430" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        B. Throughput-Optimized GPU SM (Hide Latency via Warps)
      </text>

      {[0, 1, 2, 3].map((s) => (
        <g key={s} transform={`translate(${430 + s * 96}, 44)`}>
          <rect x="0" y="0" width="88" height="54" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x="44" y="19" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            Warp Sched {s}
          </text>
          <text x="44" y="34" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            32-lane SIMT
          </text>
          <text x="44" y="47" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            0-cycle switch
          </text>
        </g>
      ))}

      <rect x="430" y="110" width="186" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="523" y="129" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        256 KiB Register File
      </text>
      <text x="523" y="145" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All resident warps live in regs
      </text>

      <rect x="626" y="110" width="188" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="720" y="129" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Shared Mem (32 Banks)
      </text>
      <text x="720" y="145" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SW-managed SRAM (~128 KiB)
      </text>

      <rect x="430" y="164" width="384" height="26" rx="5" fill="var(--accent-soft)" />
      <text x="622" y="181" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        48–64 resident warps/SM hide ~400–800 cycle HBM latency (TB/s)
      </text>
    </svg>
  );
}

function SharedMemBanksSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="32-bank shared memory mapping showing stride-1 conflict-free, stride-32 32-way conflict serialization onto Bank 0, and idx + (idx >> 5) padding eliminating conflicts"
    >
      {/* Panel A: Stride 32 Conflict */}
      <rect x="12" y="10" width="398" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Unpadded Stride-32 Access: smem[tid * 32]
      </text>
      <text x="26" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        bank(idx) = idx % 32 → T0..T31 ALL map to Bank 0!
      </text>

      {[0, 1, 2, 3].map((t) => (
        <g key={t} transform={`translate(${26 + t * 92}, 62)`}>
          <rect x="0" y="0" width="78" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="39" y="14" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Lane T{t === 3 ? '31' : t}
          </text>
          <text x="39" y="26" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
            idx = {t === 3 ? 992 : t * 32}
          </text>
          <line x1="39" y1="32" x2={65 - t * 92} y2="62" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
        </g>
      ))}

      <rect x="26" y="124" width="106" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="79" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Bank 0 (32×!)
      </text>
      <text x="79" y="150" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        32 serial replays
      </text>

      {[1, 2, 3].map((b) => (
        <g key={b} transform={`translate(${146 + (b - 1) * 82}, 124)`}>
          <rect x="0" y="0" width="72" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="36" y="20" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            Bank {b === 3 ? '31' : b} (idle)
          </text>
        </g>
      ))}

      <rect x="26" y="165" width="370" height="22" rx="5" fill="var(--danger-soft)" />
      <text x="211" y="180" textAnchor="middle" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--danger)">
        Bandwidth collapses to 1 / 32 = 3.1% of peak SRAM throughput
      </text>

      {/* Panel B: Padded idx + (idx >> 5) */}
      <rect x="426" y="10" width="402" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="440" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Padded Offset: smem[idx + (idx &gt;&gt; 5)]
      </text>
      <text x="440" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        idx = tid*32 → pad = tid → bank = (33*tid) % 32 = tid!
      </text>

      {[0, 1, 2, 3].map((t) => {
        const lane = t === 3 ? 31 : t;
        const addr = lane * 32 + lane;
        return (
          <g key={t} transform={`translate(${440 + t * 94}, 62)`}>
            <rect x="0" y="0" width="82" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="41" y="14" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Lane T{lane}
            </text>
            <text x="41" y="26" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
              addr = {addr}
            </text>
            <line x1="41" y1="32" x2="41" y2="62" stroke="var(--ok)" strokeWidth="1.6" />
            <rect x="0" y="62" width="82" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
            <text x="41" y="76" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              Bank {lane} (1×)
            </text>
            <text x="41" y="88" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              parallel cycle 1
            </text>
          </g>
        );
      })}

      <rect x="440" y="165" width="374" height="22" rx="5" fill="var(--ok-soft)" />
      <text x="627" y="180" textAnchor="middle" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--ok)">
        Every power-of-2 stride 1..32 hits distinct banks → 100% BW
      </text>
    </svg>
  );
}

function DecoupledLookbackSvg() {
  return (
    <svg
      viewBox="0 0 840 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Merrill and Garland 2016 Decoupled Look-Back single-pass scan using X invalid, A aggregate-ready, and P inclusive-prefix-ready tile status flags"
    >
      <defs>
        <marker id="dlb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Decoupled Look-Back Single-Pass Scan (Merrill &amp; Garland 2016 · ~2N HBM Traffic)
      </text>

      {[
        { id: 0, state: 'P', tone: 'ok', val: 'inc=14', note: 'Tile 0 published P' },
        { id: 1, state: 'A', tone: 'accent', val: 'agg=9', note: 'Agg ready (no P yet)' },
        { id: 2, state: 'A', tone: 'accent', val: 'agg=11', note: 'Agg ready (no P yet)' },
        { id: 3, state: 'X → A', tone: 'purple', val: 'look-back', note: 'Reads T2(A)+T1(A)+T0(P)' },
      ].map((tile, i) => {
        const x = 24 + i * 200;
        const fill =
          tile.tone === 'ok'
            ? 'var(--ok-soft)'
            : tile.tone === 'accent'
            ? 'var(--accent-soft)'
            : 'var(--purple-soft)';
        const stroke =
          tile.tone === 'ok'
            ? 'var(--ok)'
            : tile.tone === 'accent'
            ? 'var(--accent)'
            : 'var(--purple)';
        return (
          <g key={tile.id} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="184" height="86" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x="12" y="20" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              Tile {tile.id} · Flag [{tile.state}]
            </text>
            <text x="12" y="40" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {tile.val}
            </text>
            <text x="12" y="58" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {tile.note}
            </text>
            <text x="12" y="75" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {i === 3 ? 'Prefix = 14 + 9 + 11 = 34' : '1× global read + 1× write'}
            </text>
          </g>
        );
      })}

      {/* Look-back arrows from Tile 3 backwards */}
      <path d="M 624 132 C 590 162, 510 162, 480 134" fill="none" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#dlb-arr)" />
      <path d="M 424 132 C 390 162, 310 162, 280 134" fill="none" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#dlb-arr)" />
      <path d="M 224 132 C 190 162, 110 162, 80 134" fill="none" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#dlb-arr)" />

      <rect x="24" y="164" width="792" height="22" rx="5" fill="var(--bg-subtle)" />
      <text x="420" y="179" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Look-back stops immediately at the nearest predecessor in state P (inclusive prefix) — bounded O(1) expected hops!
      </text>
    </svg>
  );
}

export const gpuSimtShufflesAndBankConflictsTopic: Topic = {
  id: 'gpu-simt-shuffles-bank-conflicts',
  number: '7.2',
  title: 'GPU SIMT Synchronization, Warp Primitives & Persistent Kernels',
  summary:
    'GPU SM warp scheduling, Volta+ Independent Thread Scheduling deadlocks, 32-bank shared-memory conflict padding, warp shuffle register reductions, Merrill–Garland single-pass decoupled look-back, Cooperative Groups, and Nsight Compute (ncu) profiling.',
  status: 'ready',
  sections: [
    {
      id: 'gpu-simt-its-and-banks',
      number: '7.2.1',
      title: 'GPU SIMT Execution, Independent Thread Scheduling & 32-Bank Shared Memory',
      depth: 'internals',
      summary:
        'Why GPU SMs trade cache size for warp concurrency, how Volta+ Independent Thread Scheduling breaks implicit warp barriers, and eliminating 32-way shared-memory bank conflicts in Blelloch scans.',
      prerequisites: [
        'Sec 7.1.2: Blelloch Up-Sweep / Down-Sweep Algorithm',
        'Ch 2: Memory Barriers & Hardware Reordering Intuition',
      ],
      terms: [
        'Streaming Multiprocessor (SM)',
        'Warp (32 Lanes)',
        'SIMT',
        'Independent Thread Scheduling (ITS)',
        '__syncwarp',
        'Shared-Memory Bank Conflict',
        'Bank Padding',
      ],
      slides: [
        {
          id: 'gpu-simt-execution-model',
          title: 'GPU Hardware Mental Model: SIMT Warps, Occupancy & Latency Hiding',
          subtitle: 'Instead of giant caches, an SM keeps dozens of 32-lane warps live in registers to hide 400+ cycle HBM latency',
          tag: 'Internals · Architecture',
          fragments: 3,
          takeaway:
            'A GPU Warp is 32 threads sharing one instruction stream (SIMT); SMs hide DRAM latency via zero-overhead hardware warp switching rather than large L1/L2 caches.',
          visual: (
            <div className="lab-card">
              <CpuCoreVsGpuSmSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Warp &amp; CTA Hierarchy</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Threads group into <strong>32-lane Warps</strong> (scheduling unit) inside a{' '}
                      <strong>Thread Block / CTA</strong> (sharing on-chip <code>__shared__</code> SRAM and{' '}
                      <code>__syncthreads()</code> barrier).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Zero-Cost Context Switch</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every resident warp keeps its registers pinned in the 256 KiB register file. When Warp 0 stalls
                      on HBM memory, the scheduler switches to Warp 1 in <strong>0 cycles</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Shared Memory = Manual L1</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>__shared__</code> is software-managed on-chip SRAM partitioned into <strong>32 banks</strong>{' '}
                      (4 B stride). Blelloch scans run inside <code>__shared__</code> to avoid HBM round-trips.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>SIMT vs. CPU SIMD:</strong> In CPU <code>AVX2</code>, one instruction explicitly manipulates an
                8-lane vector register (`__m256i`). In GPU <strong>SIMT</strong> (Single Instruction, Multiple Threads),
                each of the 32 threads in a warp holds its own scalar registers and thread index (`threadIdx.x`), but
                the hardware groups 32 threads into one warp so one instruction fetch/decode drives all 32 lanes
                together.
              </p>
              <Callout kind="invariant" title="Principle vs. Vendor Details">
                Hiding memory latency with massive thread-level concurrency is universal across GPU vendors (NVIDIA
                32-thread warps; AMD RDNA 32-lane / CDNA 64-lane wavefronts). Exact bank counts (32 banks × 4 B) and
                register file capacities (256 KiB/SM on NVIDIA Hopper/Ampere) are silicon parameters.
              </Callout>
            </>
          ),
        },
        {
          id: 'volta-its-and-warp-deadlock',
          title: 'Volta+ Independent Thread Scheduling & Divergent Barrier Deadlocks',
          subtitle: 'Since Volta (2017), threads within a warp hold independent PCs—divergent __syncthreads() or __syncwarp() deadlocks!',
          tag: 'Internals · SIMT Synchronization',
          takeaway:
            'Under Volta+ ITS, threads in a warp can interleave independently across branches; implicit warp-synchronous reads race, and divergent barriers deadlock.',
          visual: (
            <SequenceDiagram
              title="Divergent Barrier Deadlock under Volta+ Independent Thread Scheduling (ITS)"
              actors={[
                { id: 'T0', label: 'Lanes T0..T15', sublabel: 'mask 0x0000FFFF' },
                { id: 'SCHED', label: 'SM Warp Scheduler', sublabel: 'Per-Thread PCs' },
                { id: 'T16', label: 'Lanes T16..T31', sublabel: 'mask 0xFFFF0000' },
              ]}
              steps={[
                {
                  from: 'T0',
                  to: 'T16',
                  label: 'Enter if (tid < 16) { ... } else { ... }',
                  detail: 'All 32 lanes start active (mask 0xFFFFFFFF) at PC 0x100, then split onto distinct branch targets.',
                },
                {
                  from: 'SCHED',
                  to: 'T0',
                  label: 'Schedule T0..T15 into then-branch (PC 0x108)',
                  detail: 'Volta+ ITS tracks per-thread Program Counters and call stacks; T16..T31 remain parked at else PC 0x140.',
                },
                {
                  from: 'T0',
                  to: 'SCHED',
                  label: 'T0..T15 hit __syncthreads() (or __syncwarp(0xFFFFFFFF))',
                  kind: 'fault',
                  detail: 'DEADLOCK! Half-warp T0..T15 waits at barrier PC 0x110 for T16..T31, which are on the else path and will NEVER execute PC 0x110.',
                  cost: 'HANG',
                },
                {
                  from: 'SCHED',
                  to: 'T16',
                  label: 'Fix: Move __syncthreads() AFTER if/else reconvergence',
                  kind: 'return',
                  detail: 'Execute divergent branches first; once both halves reach post-branch PC 0x160, all 32 lanes enter the barrier together cleanly.',
                  cost: 'SAFE',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Pre-Volta vs. Volta+ (GV100, 2017):</strong> Prior to NVIDIA Volta, a warp had a <em>single</em>{' '}
                shared Program Counter and hardware active mask stack, so threads within a warp could never interleave
                across divergent paths—leading programmers to omit barriers inside warp-level reductions (unsafe
                "implicit warp-synchronous" code using <code>volatile __shared__</code>).
              </p>
              <Callout kind="pitfall" title="Real Incident: Legacy CUDA 8 Libraries Hanging on Volta GPUs">
                When Volta launched, legacy CUDA kernels that relied on implicit warp lockstep (skipping{' '}
                <code>__syncwarp()</code> or placing <code>__syncthreads()</code> inside conditional blocks) suffered
                silent data corruption and barrier deadlocks. CUDA 9 introduced <code>__syncwarp(mask)</code> and
                required explicit <code>*_sync(mask, ...)</code> intrinsics so ITS knows exactly which lanes must
                reconverge!
              </Callout>
            </>
          ),
        },
        {
          id: 'shared-memory-32-banks',
          title: '32-Bank Shared Memory & Eliminating Stride-32 Conflicts',
          subtitle: 'Blelloch strides 2, 4, 8, 16, 32 hammer Bank 0 simultaneously—padding idx + (idx >> 5) restores 100% SRAM speed',
          tag: 'Internals · SRAM Memory Layout',
          fragments: 2,
          takeaway:
            'Shared memory maps consecutive 32-bit words modulo 32 across 32 banks; power-of-2 Blelloch strides cause up to 32-way serialization unless padded by idx + (idx >> 5).',
          visual: (
            <div className="lab-card">
              <SharedMemBanksSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Why Bank Conflicts Serialize</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Each of the 32 banks serves <strong>1 distinct 32-bit address per cycle</strong>. When 32 lanes
                      access different addresses where <code>(addr % 32) == 0</code> (e.g., <code>0, 32, 64, …</code>),
                      hardware replays 32 separate cycles! (Exception: 32 lanes reading the <em>exact same</em> word
                      trigger a 1-cycle broadcast.)
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Conflict-Free Macro (GPU Gems 3)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Inserting 1 unused 4-byte padding word every 32 elements via{' '}
                      <code>idx + (idx &gt;&gt; 5) + (idx &gt;&gt; 10)</code> (Harris et al. 2007) shifts successive
                      32-word rows by +1 bank, mapping every power-of-2 Blelloch stride to distinct banks!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Verify the Math for Stride 32:</strong> If thread <code>t ∈ [0..31]</code> accesses{' '}
                <code>idx = 32 * t</code>, then <code>idx &gt;&gt; 5 = t</code>, so padded index{' '}
                <code>addr = 32*t + t = 33*t</code>. Taking modulo 32: <code>(33*t) mod 32 = (1*t) mod 32 = t</code>.
                Thread <code>t</code> hits Bank <code>t</code>! Adding <code>(idx &gt;&gt; 10)</code> prevents conflicts
                when <code>idx</code> reaches multiples of 1024.
              </p>
            </>
          ),
          references: [
            {
              label: 'Parallel Prefix Sum (Scan) with CUDA',
              authors: 'Mark Harris, Shubhabrata Sengupta, John D. Owens',
              venue: 'GPU Gems 3, Chapter 39 (Addison-Wesley)',
              year: 2007,
              note: 'Canonical CUDA Blelloch shared-memory scan and CONFLICT_FREE_OFFSET bank-padding trick.',
            },
          ],
        },
        {
          id: 'blelloch-warp-lab-slide',
          title: 'Interactive Lab: Blelloch Scan, 32-Bank Conflicts & Volta ITS',
          subtitle: 'Predict at Step 0 before stepping through Up/Down-Sweep, Stride-32 replays, and Volta divergent barrier hangs',
          tag: 'Internals · Interactive Simulator',
          takeaway:
            'Test all three hypotheses live: Blelloch halves Hillis–Steele work, idx + (idx >> 5) eliminates 32-way bank replays, and reconverging before barriers prevents ITS deadlocks.',
          visual: <BlellochScanWarpLab />,
          notes: (
            <>
              <p>
                <strong>Guided POE Lab Protocol:</strong>
              </p>
              <ol>
                <li>
                  <strong>Mode 1 (Blelloch vs. Hillis–Steele):</strong> At Step 0, predict total additions for 8 items.
                  Step through Up-Sweep (7 adds), Root Zero, and Down-Sweep (7 adds = 14 total), then switch to
                  Hillis–Steele (17 adds).
                </li>
                <li>
                  <strong>Mode 2 (32-Bank Conflicts):</strong> Select <code>Stride = 32</code> with Raw addressing and
                  step to observe <strong>32× serialization on Bank 0 (3.1% bandwidth)</strong>. Toggle{' '}
                  <code>Padded: idx + (idx &gt;&gt; 5)</code> and watch all 32 banks light up <code>1×</code>!
                </li>
                <li>
                  <strong>Mode 3 (Volta+ ITS):</strong> Step through <em>Divergent Barrier (Bug)</em> to watch half-warps
                  stall at different PCs, then verify the fix with <em>Reconverged Barrier (Safe)</em>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-simt-bank-conflicts',
          title: 'Concept Check: 32-Bank Shared-Memory Contention',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          takeaway:
            'Distinct 4-byte addresses differing by multiples of 32 words all land in the exact same shared-memory bank, serializing warp throughput.',
          visual: (
            <CheckQuestion
              scenario="A CUDA kernel allocates `__shared__ float tile[1024];` (no padding) and a 32-thread warp executes `float v = tile[tid * 32];` where `tid` is lane index 0..31."
              prompt="How many shared-memory bank conflicts occur for this warp load instruction, and why?"
              options={[
                {
                  id: 'a',
                  label: '2-way bank conflict; only adjacent even lanes share a memory bank',
                  detail: 'Underestimates stride 32 as stride 2.',
                },
                {
                  id: 'b',
                  label: '4-way bank conflict; four warp quarter-groups hit distinct banks',
                  detail: 'Confuses 32-element stride with 8-bank layouts.',
                },
                {
                  id: 'c',
                  label: '0-way conflict; 4-byte float elements broadcast automatically across lanes',
                  detail: 'Broadcast only happens when all lanes read the exact same address.',
                },
                {
                  id: 'd',
                  label: '32-way bank conflict; every lane accesses bank 0 across 32 replays',
                  detail: 'All 32 distinct words (0, 32, ..., 992) map mod 32 to Bank 0.',
                },
              ]}
              correctId="d"
              explanation="Each float is 4 bytes (one bank word). Lane `tid` accesses word index `32 * tid`, whose bank is `(32 * tid) % 32 = 0`. Because all 32 addresses are distinct (0, 32, 64, ..., 992), hardware cannot broadcast them and must serialize into 32 replays (3.1% bandwidth). Padding with `idx + (idx >> 5)` fixes this completely."
            />
          ),
          notes: (
            <>
              <p>
                Contrast this with <code>tile[0]</code> (all 32 threads read index <code>0</code>): that hits only 1 word
                address, so NVIDIA hardware broadcasts it in a single transaction with zero conflicts!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'warp-shuffles-decoupled-lookback-sota',
      number: '7.2.2',
      title: 'Warp Shuffles, Decoupled Look-Back, Cooperative Groups & ncu Profiling',
      depth: 'sota',
      summary:
        'Register-level __shfl_down_sync / __shfl_up_sync reductions, Merrill & Garland (2016) single-pass decoupled look-back scan (CUB), Cooperative Groups grid sync, Persistent Threads, and Nsight Compute (ncu) diagnostics.',
      prerequisites: [
        'Sec 7.1.1: Hillis–Steele vs. Blelloch Crossover',
        'Sec 7.2.1: GPU Warps, Volta+ ITS & Shared-Memory Banks',
      ],
      terms: [
        '__shfl_down_sync',
        '__shfl_up_sync',
        'Decoupled Look-Back',
        'Roofline Arithmetic Intensity',
        'Cooperative Groups',
        'Persistent Kernel',
        'Nsight Compute (ncu)',
      ],
      slides: [
        {
          id: 'warp-shfl-register-reductions',
          title: 'Warp Shuffle Intrinsics: Register-to-Register Reductions & Scans',
          subtitle: 'Trade shared-memory traffic and __syncthreads() for 1-cycle intra-warp register crossbar transfers',
          tag: 'SOTA · Warp Primitives',
          takeaway:
            '__shfl_down_sync reduces 32 lanes in 5 register-only steps with zero shared memory; __shfl_up_sync runs a 5-step Hillis–Steele warp scan entirely in registers.',
          visual: (
            <CodeWalkthrough
              title="Warp-Level Register Reduction & Inclusive Scan (CUDA 9+ Explicit Mask)"
              filename="warp_primitives.cu"
              language="c"
              code={`__device__ __forceinline__ float warp_reduce_sum(float val) {
    const unsigned mask = 0xFFFFFFFFu; // all 32 lanes participate
    #pragma unroll
    for (int offset = 16; offset > 0; offset >>= 1) {
        val += __shfl_down_sync(mask, val, offset);
    }
    return val; // lane 0 holds the 32-lane sum (zero shared mem!)
}

__device__ __forceinline__ int warp_scan_inclusive(int val) {
    const unsigned mask = 0xFFFFFFFFu;
    const int lane = threadIdx.x & 31;
    #pragma unroll
    for (int d = 1; d < 32; d <<= 1) { // 5-step Hillis-Steele in regs
        int n = __shfl_up_sync(mask, val, d);
        if (lane >= d) val += n;       // predicate guard: never inside shfl!
    }
    return val;
}`}
              steps={[
                {
                  title: 'Explicit 32-Bit Participation Mask (Volta+ ITS)',
                  lines: [2, 11],
                  tag: 'ITS Contract',
                  explanation:
                    '`0xFFFFFFFFu` asserts all 32 lanes execute the shuffle instruction together. Calling `__shfl_*_sync(0xFFFFFFFFu, ...)` inside an `if (lane >= d)` branch would hang under Volta ITS!',
                },
                {
                  title: '5-Step Register Tree Reduction (__shfl_down_sync)',
                  lines: [3, 4, 5, 6, 7],
                  tag: 'Warp Reduce',
                  explanation:
                    'Offsets 16, 8, 4, 2, 1 fold upper lanes directly from registers to lower lanes in ~1 cycle/hop—zero `__shared__` allocation, zero bank conflicts, and zero `__syncthreads()`.',
                },
                {
                  title: 'Why Hillis–Steele Wins Inside a 32-Lane Warp',
                  lines: [14, 15, 16, 17],
                  tag: 'Warp Scan',
                  explanation:
                    'All 32 lanes execute lockstep anyway, so 5-step `__shfl_up_sync` beats 10-step Blelloch! Notice every lane executes `__shfl_up_sync` unconditionally BEFORE `if (lane >= d)` guards the add.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Block-Level Hierarchical Scan Pattern:</strong> Modern GPU blocks combine both tiers:
              </p>
              <ol>
                <li>Each 32-lane warp computes an intra-warp inclusive scan in registers via <code>__shfl_up_sync</code>.</li>
                <li>Only lane 31 of each warp writes its warp total to a tiny <code>__shared__ int warp_sums[32]</code> array (≤ 32 ints, bank-conflict-free!).</li>
                <li>Warp 0 scans <code>warp_sums</code> in registers, and every lane adds <code>warp_sums[warp_id - 1]</code>—finishing up to 1,024 elements with only <strong>one</strong> <code>__syncthreads()</code>!</li>
              </ol>
            </>
          ),
        },
        {
          id: 'decoupled-lookback-single-pass',
          title: 'Grid-Wide Scaling: Merrill & Garland (2016) Decoupled Look-Back',
          subtitle: 'Multi-pass scan wastes 3N HBM traffic on Roofline-bound GPUs; CUB single-pass look-back hits copy bandwidth (~2N)',
          tag: 'SOTA · NVIDIA CUB / CCCL',
          fragments: 2,
          takeaway:
            'Decoupled Look-Back executes a grid-wide prefix scan in 1 kernel (~2N HBM transfers) using atomic tile status flags X (invalid), A (aggregate), and P (prefix).',
          visual: (
            <div className="lab-card">
              <DecoupledLookbackSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Roofline Arithmetic Intensity Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Scanning 4 B ints performs ~1 add per 8 B read+written (<code>0.125–0.25 FLOP/B</code>)—deeply{' '}
                      <strong>HBM memory-bandwidth bound</strong>. Classic 3-pass global scan (reduce → scan totals →
                      uniform add) pays <code>3N</code> reads + <code>2N</code> writes, running ~40–50% slower than{' '}
                      <code>memcpy</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Why Adjacent Look-Back Never Deadlocks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Crucial liveness rule: Tile <code>i</code> acquires its ID dynamically via atomic{' '}
                      <code>Fetch-and-Add</code> (so tile <code>0..k</code> are always scheduled before tile{' '}
                      <code>i</code>, preventing non-preemptive CTA starvation!). Tile <code>i</code> waits only until
                      predecessor <code>i−1</code> reaches <code>A</code> or <code>P</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How Decoupled Look-Back Works (Merrill &amp; Garland, NVIDIA NVR-2016-002):</strong>
              </p>
              <ul>
                <li>Each CTA pulls a monotonic tile index <code>tile_id = atomicAdd(&amp;counter, 1)</code>—never relying on hardware CTA launch order (which is unspecified and could deadlock if CTA 100 scheduled before CTA 0!).</li>
                <li>Tile computes its local block reduction and publishes <code>(flag = A, val = local_sum)</code> with release semantics (<code>__threadfence()</code> / atomic store).</li>
                <li>Tile walks backwards (`j = tile_id - 1, -2, ...`): if flag is <code>X</code>, spin-poll briefly; if <code>A</code>, accumulate `val` and keep walking; if <code>P</code>, add `val` and <strong>stop immediately</strong>!</li>
                <li>Once exclusive prefix <code>exc</code> is known, tile atomically updates its own descriptor to <code>(flag = P, val = exc + local_sum)</code> and writes final outputs in one coalesced pass (~<code>2N</code> HBM bytes total = peak <code>memcpy</code> speed!).</li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Single-Pass Parallel Prefix Scan with Decoupled Look-Back',
              authors: 'Duane Merrill, Michael Garland',
              venue: 'NVIDIA Technical Report NVR-2016-002',
              year: 2016,
              note: 'Production single-pass ~2N HBM bandwidth scan algorithm powering NVIDIA CUB and Thrust.',
            },
          ],
        },
        {
          id: 'cooperative-groups-persistent-kernels',
          title: 'Cooperative Groups Grid Sync & Persistent Worker-Queue Kernels',
          subtitle: 'Eliminating CPU kernel-launch overhead and irregular CTA load imbalance—and the occupancy deadlock trap',
          tag: 'SOTA · Scheduling & Irregularity',
          fragments: 3,
          takeaway:
            'cudaLaunchCooperativeKernel enables grid-wide barriers only if all CTAs fit simultaneously on SMs; Persistent Kernels poll atomic queues to balance irregular work.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>1. Cooperative Groups</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <code>cooperative_groups::this_grid().sync()</code> provides a single global barrier across all
                    thread blocks without exiting the kernel to the CPU—keeping hot state in L2/registers across
                    iterative solver steps.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>2. Occupancy Deadlock Cliff</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Because GPUs lack preemptive time-slicing for non-finished CTAs, launching more blocks than{' '}
                    <code>maxActiveBlocksPerSM × numSMs</code> causes queued blocks to wait on resident blocks stuck at{' '}
                    <code>grid.sync()</code> → <strong>instant deadlock</strong>!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>3. Persistent Kernels</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Launch exactly SM-resident worker CTAs (Gupta, Stuart &amp; Owens, InPar 2012) that loop forever
                    pulling irregular tasks (raytracing, BFS, LLM MoE routing) via warp-aggregated{' '}
                    <code>atomicAdd</code> work counters.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Warp-Aggregated Atomic Work Stealing:</strong> In a persistent kernel, if all 32 lanes of a warp
                call <code>atomicAdd(&amp;global_head, 1)</code> individually, they serialize 32× on the L2 atomic unit.
                Production CUDA kernels use <code>__activemask()</code> + <code>__popc()</code> + 1 leader{' '}
                <code>atomicAdd</code> + <code>__shfl_sync</code> broadcast—reducing global atomic contention by 32×!
              </p>
              <Callout kind="pitfall" title="Production Trap: Exceeding Cooperative Occupancy Limits">
                Always query <code>cudaOccupancyMaxActiveBlocksPerMultiprocessor</code> before calling{' '}
                <code>cudaLaunchCooperativeKernel</code>. If dynamic shared memory or register spill drops resident
                blocks/SM below the launched grid size, CUDA either rejects the launch with{' '}
                <code>cudaErrorCooperativeLaunchTooLarge</code> or hangs if you rolled a manual atomic barrier!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Study of Persistent Threads Style GPU Programming for GPGPU Workloads',
              authors: 'Kshitij Gupta, Jeff A. Stuart, John D. Owens',
              venue: 'Innovative Parallel Computing (InPar)',
              year: 2012,
              note: 'Formalized persistent thread blocks, software work queues, and occupancy/deadlock trade-offs.',
            },
          ],
        },
        {
          id: 'ncu-profiling-and-tuning-cliffs',
          title: 'Production GPU Diagnostics: Nsight Compute (ncu) & Tuning Cliffs',
          subtitle: 'Measure shared-memory bank replays, barrier stalls, branch uniformity, and HBM throughput directly on silicon',
          tag: 'SOTA · Live Diagnostics',
          takeaway:
            'Never guess GPU bottlenecks: ncu hardware PMU counters expose bank-conflict replays, warp barrier stalls, and HBM Roofline saturation to the exact SASS instruction.',
          visual: (
            <CodeWalkthrough
              title="Live GPU Bottleneck Profiling via NVIDIA Nsight Compute (ncu)"
              filename="profile_scan_kernel.sh"
              language="bash"
              code={`# 1. Inspect shared-memory bank conflict replays & barrier stalls
ncu --kernel-name regex:scan_kernel \\
    --metrics l1tex__data_bank_conflicts_pipe_lsu_mem_shared_op_ld.sum,\\
l1tex__data_bank_conflicts_pipe_lsu_mem_shared_op_st.sum,\\
smsp__warp_issue_stalled_barrier_per_warp_active.pct \\
    ./build/bench_scan

# 2. Check SIMT branch divergence & HBM DRAM Roofline utilization
ncu --metrics smsp__sass_average_branch_targets_threads_uniform.pct,\\
dram__bytes.sum,sm__throughput.avg.pct_of_peak_sustained_elapsed \\
    ./build/bench_scan

# 3. Export SASS source-correlated stall breakdown (BOUNDED kernels only!)
# WARNING: ncu replays kernels multiple times — NEVER run --set full on an
# unbounded persistent kernel (hangs!). Triage with nsys first or pass --launch-count 1.
nsys profile -o trace_timeline ./build/bench_scan
ncu --set full --launch-count 1 -o scan_profile ./build/bench_scan`}
              steps={[
                {
                  title: 'Shared-Memory Bank Conflict Counters (ld / st)',
                  lines: [2, 3, 4],
                  tag: 'Bank Conflicts',
                  explanation:
                    'Non-zero `l1tex__data_bank_conflicts_pipe_lsu_mem_shared_op_ld/st.sum` proves stride collisions are replaying instructions. Adding `idx + (idx >> 5)` should drive both counters to ~0.',
                },
                {
                  title: 'Warp Barrier Stall Percentage',
                  lines: [5],
                  tag: 'Sync Overhead',
                  explanation:
                    'High `smsp__warp_issue_stalled_barrier_per_warp_active.pct` means warps spend cycles idle at `__syncthreads()`. Replacing intra-warp shared-mem barriers with `__shfl_up_sync` cuts this sharply.',
                },
                {
                  title: 'SIMT Divergence & HBM Roofline Saturation',
                  lines: [9, 10],
                  tag: 'Roofline',
                  explanation:
                    'Branch uniformity < 100% flags divergent paths; comparing `dram__bytes.sum / elapsed` against peak HBM GB/s tells whether Decoupled Look-Back (~2N) hit memory-copy speed.',
                },
                {
                  title: 'Timeline Triage (nsys) + Bounded SASS Capture (ncu)',
                  lines: [13, 14, 15, 16, 17],
                  tag: 'SASS / Persistent Trap',
                  explanation:
                    'Because `ncu` pauses and replays kernels across multiple PMU passes, running `ncu --set full` on a persistent worker-queue kernel hangs or times out! Always triage timelines with `nsys profile` first and bound `ncu` via `--launch-count 1` on a finite work batch.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>64-bit `double` / `int64_t` Bank-Conflict Subtlety:</strong> On modern NVIDIA architectures
                (Kepler onward, 4-byte bank width in default mode; 8-byte configurable on Kepler only), an 8-byte{' '}
                <code>double</code> load across 32 threads is split into two 128-bit/64-bit half-warp phases—so two
                64-bit elements differing by 16 indices can still collide across 32 4-byte banks unless padded carefully
                or split into two 32-bit halves!
              </p>
              <Callout kind="production" title="Apply Tomorrow: CPU vs. GPU Scan Sizing (PCIe Gen5 vs. HBM3)">
                <strong>Back-of-the-Envelope Crossover Math:</strong> Scanning <code>N = 10⁶ uint32</code> (4 MB) over
                PCIe Gen5 ×16 (~64 GB/s peak, ~50 GB/s effective) pays{' '}
                <code>8 MB (H2D + D2H) / 50 GB/s ≈ 160 µs</code> plus ~10 µs kernel launch—slower than scanning 4 MB
                in-place on CPU AVX2 + Rayon (~50–100 µs)! By contrast, when <code>N = 256M uint32</code> (1 GiB) stays
                device-resident on H100 HBM3 (3.35 TB/s), single-pass Decoupled Look-Back transfers{' '}
                <code>2 GiB / 3.35 TB/s ≈ 0.60 ms</code>. Keep small/host-resident arrays (<code>N &lt; ~10⁶</code>) on
                CPU; run CUB Decoupled Look-Back on device-resident HBM arrays or <code>N ≥ 10⁷</code> pipelines.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-sota-gpu-algorithms',
          title: 'Concept Check: Decoupled Look-Back & Single-Pass HBM Traffic',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          takeaway:
            'Decoupled Look-Back saturates peak HBM bandwidth (~2N bytes) in one kernel launch using X/A/P tile status flags and monotonic Fetch-and-Add tile IDs.',
          visual: (
            <CheckQuestion
              scenario="You are optimizing a CUB-style global exclusive scan over 256M uint32 elements (1 GiB) on an H100 GPU (3.35 TB/s HBM3). Replacing a classic 3-kernel multi-pass scan with Merrill–Garland Decoupled Look-Back cuts latency nearly in half."
              prompt="How much total global HBM traffic does Decoupled Look-Back transfer in the common case, and how does it guarantee forward progress without deadlock?"
              options={[
                {
                  id: 'a',
                  label: '3N HBM transfers; blocks wait on CPU kernel barriers between passes',
                  detail: 'Describes the slower 3-kernel Reduce → Scan → Uniform-Add pipeline.',
                },
                {
                  id: 'b',
                  label: '~2N HBM transfers; blocks look back across X/A/P flags in one pass',
                  detail: '1 read + 1 write per element, using monotonic tile IDs so lower tiles finish.',
                },
                {
                  id: 'c',
                  label: '~4N HBM transfers; global atomics serialize every element in DRAM',
                  detail: 'Only 1 atomic descriptor update per ~512–1024-element tile occurs, not per item.',
                },
                {
                  id: 'd',
                  label: '~1N HBM transfers; warp shuffles bypass global memory writes wholly',
                  detail: 'Input must still be read and final prefix array written back to HBM.',
                },
              ]}
              correctId="b"
              explanation="Because scan is HBM bandwidth-bound (low arithmetic intensity), the ~1N read + ~1N write (~2N HBM traffic) of Decoupled Look-Back achieves nearly full memory-copy throughput. Monotonic Fetch-and-Add tile assignment guarantees that every predecessor tile i−1 was already dispatched before tile i, preventing CTA scheduling deadlocks while look-back stops at the nearest P flag."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Synthesis of Chapters 1–7:</strong> Notice how Chapter 7 ties together every foundational thread of
                the curriculum: <em>Work/Span &amp; Brent’s Theorem</em> (Ch 5) explain why Blelloch beats Hillis–Steele;{' '}
                <em>Release/Acquire fences</em> (Ch 2) make Decoupled Look-Back’s <code>X → A → P</code> status flags
                race-free; and <em>Hardware memory banks &amp; SIMT lockstep</em> bridge algorithm theory to silicon
                throughput!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
