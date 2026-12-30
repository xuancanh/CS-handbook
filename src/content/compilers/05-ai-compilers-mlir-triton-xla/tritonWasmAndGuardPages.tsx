import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';
import { MlirTritonFusionLab } from './labs/MlirTritonFusionLab';

export function TritonBlockFusionSvg() {
  const naiveRows = [
    { row: 'Row 0 [0..63]', bank: 'Bank 0', tone: 'danger' as const },
    { row: 'Row 1 [0..63]', bank: 'Bank 0', tone: 'danger' as const },
    { row: 'Row 2 [0..63]', bank: 'Bank 0', tone: 'danger' as const },
    { row: 'Row 3 [0..63]', bank: 'Bank 0', tone: 'danger' as const },
  ];

  const swizzledRows = [
    { row: 'Row 0 (r^0)', bank: 'Bank 0', tone: 'ok' as const },
    { row: 'Row 1 (r^2)', bank: 'Bank 2', tone: 'ok' as const },
    { row: 'Row 2 (r^4)', bank: 'Bank 4', tone: 'ok' as const },
    { row: 'Row 3 (r^6)', bank: 'Bank 6', tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 840 335"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Triton blocked tile Static Random-Access Memory (SRAM) epilogue fusion avoiding High-Bandwidth Memory (HBM) round-trips, alongside 32-bank SRAM layout comparison between naive row-major 32-way conflicts and compiler-synthesized XOR swizzling"
    >
      <defs>
        <marker
          id="comp5-triton-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker
          id="comp5-triton-ok-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp5-triton-warn-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="319"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />

      {/* Left Panel: Triton Blocked Tile & SRAM Epilogue */}
      <rect
        x="20"
        y="22"
        width="380"
        height="270"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--accent-border)"
        strokeWidth="1.4"
      />
      <text x="210" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Triton Tile SPMD: Coalesced HBM &rarr; SRAM Epilogue
      </text>

      <rect
        x="42"
        y="60"
        width="336"
        height="44"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
      />
      <text
        x="210"
        y="79"
        textAnchor="middle"
        fontSize="10.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text)"
      >
        Off-Chip HBM: Tiles A[BM×BK], B[BK×BN], Bias[BN]
      </text>
      <text
        x="210"
        y="95"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        ~3.35 TB/s bus · tl.load() coalesced 128-byte lines
      </text>

      <line
        x1="210"
        y1="104"
        x2="210"
        y2="132"
        stroke="var(--ok)"
        strokeWidth="1.9"
        markerEnd="url(#comp5-triton-ok-arr)"
      />
      <rect
        x="118"
        y="109"
        width="184"
        height="18"
        rx="9"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
      />
      <text
        x="210"
        y="121.5"
        textAnchor="middle"
        fontSize="8.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        cp.async HBM &rarr; SRAM
      </text>

      <rect
        x="42"
        y="134"
        width="336"
        height="84"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text
        x="210"
        y="155"
        textAnchor="middle"
        fontSize="10.4"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text)"
      >
        On-Chip SRAM + Warp Registers (~19+ TB/s)
      </text>
      <text
        x="210"
        y="175"
        textAnchor="middle"
        fontSize="9.4"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        1. acc += tl.dot(A_tile, B_tile)  [Tensor Core]
      </text>
      <text
        x="210"
        y="192"
        textAnchor="middle"
        fontSize="9.4"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        2. acc = gelu(acc + bias)  [Zero HBM spills!]
      </text>
      <text
        x="210"
        y="209"
        textAnchor="middle"
        fontSize="8.8"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Compiler owns warp splits &amp; shared-memory barriers
      </text>

      <line
        x1="210"
        y1="218"
        x2="210"
        y2="244"
        stroke="var(--accent)"
        strokeWidth="1.9"
        markerEnd="url(#comp5-triton-arr)"
      />
      <rect
        x="52"
        y="246"
        width="316"
        height="32"
        rx="7"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
      />
      <text
        x="210"
        y="266"
        textAnchor="middle"
        fontSize="9.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text)"
      >
        Single tl.store() &rarr; Final Y Tile in HBM
      </text>

      {/* Right Panel: 32-Bank SRAM Conflict vs XOR Swizzle */}
      <rect
        x="414"
        y="22"
        width="406"
        height="270"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="617" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        32-Bank SRAM Column Load: Naive vs. Triton Swizzle
      </text>

      {/* Sub-block 1: Naive */}
      <text x="430" y="66" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Naive 128B Row Stride (32-Way Conflict on Bank 0)
      </text>
      {naiveRows.map((item, idx) => {
        const ry = 74 + idx * 22;
        return (
          <g key={item.row}>
            <rect
              x="430"
              y={ry}
              width="136"
              height="18"
              rx="4"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
            />
            <text
              x="498"
              y={ry + 12.5}
              textAnchor="middle"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {item.row}
            </text>
            <line
              x1="566"
              y1={ry + 9}
              x2="656"
              y2="108"
              stroke="var(--danger)"
              strokeWidth="1.4"
              markerEnd="url(#comp5-triton-warn-arr)"
            />
          </g>
        );
      })}
      <rect
        x="660"
        y="84"
        width="144"
        height="52"
        rx="7"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.5"
      />
      <text
        x="732"
        y="105"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--danger)"
      >
        ALL &rarr; Bank 0
      </text>
      <text
        x="732"
        y="123"
        textAnchor="middle"
        fontSize="8.8"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        32-cycle serialization!
      </text>

      {/* Sub-block 2: Triton Swizzled */}
      <text x="430" y="182" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Triton XOR Swizzle / Padding (1-Cycle Conflict-Free)
      </text>
      {swizzledRows.map((item, idx) => {
        const ry = 190 + idx * 22;
        return (
          <g key={item.row}>
            <rect
              x="430"
              y={ry}
              width="136"
              height="18"
              rx="4"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
            />
            <text
              x="498"
              y={ry + 12.5}
              textAnchor="middle"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {item.row}
            </text>
            <line
              x1="566"
              y1={ry + 9}
              x2="658"
              y2={ry + 9}
              stroke="var(--ok)"
              strokeWidth="1.4"
              markerEnd="url(#comp5-triton-ok-arr)"
            />
            <rect
              x="662"
              y={ry}
              width="142"
              height="18"
              rx="4"
              fill="var(--ok-soft)"
              stroke="var(--ok)"
            />
            <text
              x="733"
              y={ry + 12.5}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--ok)"
            >
              {item.bank} (parallel)
            </text>
          </g>
        );
      })}

      <text
        x="420"
        y="312"
        textAnchor="middle"
        fontSize="9.6"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Invariant: Triton synthesizes shared-memory swizzling &amp; coalesced layouts automatically from tile ops
      </text>
    </svg>
  );
}

export function WasmGuardPagesSvg() {
  const segments = [
    {
      title: '[0 .. heap_len) · Active RW Linear Memory',
      sub: 'Backed by physical RAM pages (e.g., 64 MiB live heap)',
      x: 34,
      w: 224,
      tone: 'ok' as const,
    },
    {
      title: '[heap_len .. 4 GiB) · Reserved Slot',
      sub: 'PROT_NONE unmapped capacity up to 32-bit max',
      x: 266,
      w: 242,
      tone: 'accent' as const,
    },
    {
      title: '[4 GiB .. 6 GiB) · 2 GiB Guard',
      sub: 'PROT_NONE catches static_offset + disp32 OOB',
      x: 516,
      w: 290,
      tone: 'purple' as const,
    },
  ];

  const palette = {
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
  };

  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Wasmtime and Cranelift 6 GiB virtual address reservation: 4 GiB 32-bit WebAssembly linear memory slot followed by a 2 GiB PROT_NONE trailing guard region allowing branchless loads and trapping out-of-bounds via hardware SIGSEGV"
    >
      <defs>
        <marker
          id="comp5-wasm-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker
          id="comp5-wasm-ok-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp5-wasm-danger-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="314"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="32" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Wasmtime / Cranelift 64-Bit Virtual Address (VA) Sandbox: 4 GiB Slot + 2 GiB PROT_NONE Guard
      </text>

      {/* Base pointer bar */}
      <rect
        x="34"
        y="48"
        width="772"
        height="26"
        rx="6"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text
        x="420"
        y="65"
        textAnchor="middle"
        fontSize="9.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        R15 = vmctx.heap_base · Effective Addr = R15 + zero_extend_64(dyn_u32) + static_disp32
      </text>

      {/* Three VA segments */}
      {segments.map((seg) => {
        const p = palette[seg.tone];
        return (
          <g key={seg.title}>
            <rect
              x={seg.x}
              y="88"
              width={seg.w}
              height="74"
              rx="8"
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1.6"
            />
            <text
              x={seg.x + seg.w / 2}
              y="114"
              textAnchor="middle"
              fontSize="9.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {seg.title}
            </text>
            <text
              x={seg.x + seg.w / 2}
              y="136"
              textAnchor="middle"
              fontSize="8.9"
              fontFamily="var(--font-mono)"
              fill={p.stroke}
            >
              {seg.sub}
            </text>
          </g>
        );
      })}

      {/* Fast path vs OOB Trap */}
      <path
        d="M 146 162 L 146 212"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2"
        markerEnd="url(#comp5-wasm-ok-arr)"
      />
      <rect
        x="34"
        y="214"
        width="366"
        height="68"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.5"
      />
      <text
        x="217"
        y="236"
        textAnchor="middle"
        fontSize="10.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        Fast Path: mov eax, [r15 + rdi + 16]
      </text>
      <text
        x="217"
        y="255"
        textAnchor="middle"
        fontSize="9.2"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        0 cmp/jb branches · MMU hardware checks validity
      </text>
      <text
        x="217"
        y="271"
        textAnchor="middle"
        fontSize="8.8"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Valid when static_offset + access_bytes &lt;= 2 GiB
      </text>

      <path
        d="M 660 162 L 660 212"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2"
        strokeDasharray="5 4"
        markerEnd="url(#comp5-wasm-danger-arr)"
      />
      <rect
        x="432"
        y="214"
        width="374"
        height="68"
        rx="8"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.5"
      />
      <text
        x="619"
        y="236"
        textAnchor="middle"
        fontSize="10.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--danger)"
      >
        OOB Access &rarr; PROT_NONE Fault (SIGSEGV)
      </text>
      <text
        x="619"
        y="255"
        textAnchor="middle"
        fontSize="9.2"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        dyn_u32 = 0xFFFFFFF8 + 16 lands inside [4..6 GiB)
      </text>
      <text
        x="619"
        y="271"
        textAnchor="middle"
        fontSize="8.8"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Trap handler matches PC in table &rarr; safe Wasm trap
      </text>

      <text
        x="420"
        y="305"
        textAnchor="middle"
        fontSize="9.6"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Invariant: 6 GiB unbacked VA costs 0 physical RAM pages while eliminating fast-path bounds branches
      </text>
    </svg>
  );
}

export const tritonWasmAndGuardPagesTopic: Topic = {
  id: 'comp-05-triton-and-wasm',
  number: '11.2',
  title: 'Triton Blocked Tiling & WebAssembly Cranelift Sandboxing',
  summary:
    'Blocked tile Single Program, Multiple Data (SPMD) programming and SRAM bank-conflict swizzling in Triton, alongside WebAssembly (Wasm) structured Control-Flow Graph (CFG) validation and Cranelift virtual-memory guard-page bounds elimination.',
  status: 'ready',
  sections: [
    {
      id: 'comp-05-triton-sram-tiling',
      number: '11.2.1',
      title: 'Triton Blocked Tiles, Shared-Memory Layout & Bank Conflicts',
      depth: 'internals',
      summary:
        'How Triton raises GPU kernel authoring from per-thread Compute Unified Device Architecture (CUDA) Single Instruction, Multiple Threads (SIMT) indexing to blocked tiles, automatically synthesizing coalesced HBM transfers and 32-bank SRAM swizzling.',
      prerequisites: ['Section 11.1.2 (Roofline HBM vs. SRAM)', 'GPU warp / shared-memory basics'],
      terms: [
        'Single Program, Multiple Data (SPMD)',
        'Tile-Level Programming',
        'SRAM Bank Conflict',
        'XOR Swizzling',
        'Memory Coalescing',
      ],
      slides: [
        {
          id: 'triton-blocked-tile-model',
          title: 'Triton Blocked Programming: Tile-Level SPMD vs. CUDA SIMT',
          subtitle:
            'Moving from thread-level Compute Unified Device Architecture (CUDA) Single Instruction, Multiple Threads (SIMT) to blocked Single Program, Multiple Data (SPMD) tiles over on-chip Static Random-Access Memory (SRAM)',
          tag: 'Internals · Blocked GPU IR',
          fragments: 2,
          takeaway:
            'Triton shifts shared-memory layout synthesis, warp distribution, and 32-bank conflict elimination from manual CUDA C++ into an MLIR-based compiler pass.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TritonBlockFusionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tile-Level SPMD Abstraction</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      In CUDA SIMT, every programmer hand-computes <code>threadIdx.x</code>, warp
                      shuffles, and <code>__shared__</code> barriering. In Triton, each program
                      instance operates on entire 2D blocks (e.g., 64×64 FP16 tiles), letting the
                      compiler assign warps and coalesce High-Bandwidth Memory (HBM) loads.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Bank-Conflict Padding &amp; XOR Swizzling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      GPU SRAM splits into <strong>32 banks</strong> (4-byte stride). Power-of-two
                      row strides (e.g., 128B) map column 0 of every row to Bank 0 (32× stall!).
                      Triton inserts <strong>+padding</strong> or <strong>XOR swizzling</strong>{' '}
                      (<code>col ^ (row &amp; mask)</code>) to restore 1-cycle parallel SRAM access.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why naive <code>+1</code> padding is often worse than{' '}
                <strong>XOR bank swizzling</strong>: adding extra pad columns breaks 128-byte
                alignment required by asynchronous HBM-to-SRAM copy hardware (<code>cp.async</code>),
                whereas XOR swizzling preserves 16-byte contiguous alignment with zero wasted SRAM.
              </p>
              <Callout kind="research" title="Triton MLIR Pipeline">
                Under the hood, Triton lowers Python ASTs into a custom MLIR dialect stack (
                <code>Triton</code> &rarr; <code>TritonGPU</code> with layout encodings &rarr;{' '}
                <code>LLVM</code> / <code>PTX</code>), solving tile layout, software pipelining,
                and register allocation automatically.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Triton: An Intermediate Language and Compiler for Tiled Neural Network Computations',
              authors: 'Tillet, P., Kung, H. T., & Cox, D.',
              venue: 'ACM SIGPLAN International Workshop on Machine Learning and Programming Languages (MAPL), pp. 10–19',
              year: 2019,
              note: 'Original paper defining tile-level SPMD programming, coalescing, and automatic shared-memory bank conflict avoidance.',
            },
          ],
          terms: ['Single Program, Multiple Data (SPMD)', 'SRAM Bank Conflict', 'XOR Swizzling'],
        },
        {
          id: 'triton-fused-kernel-walkthrough',
          title: 'Code Walkthrough: Fused Blocked MatMul + Epilogue in Triton',
          subtitle:
            'Tracing @triton.jit Just-In-Time (JIT) block identifiers, masked HBM loads, 32-bit Floating-Point (FP32) Tensor Core accumulation, and SRAM epilogue fusion',
          tag: 'Internals · Triton Kernel',
          fragments: 0,
          takeaway:
            'A 16-line @triton.jit kernel expresses blocked HBM->SRAM tiling, Tensor Core tl.dot, and fused bias+activation epilogue without a single manual threadIdx or __syncthreads().',
          visual: (
            <CodeWalkthrough
              title="Fused Blocked MatMul + Bias + ReLU Epilogue in Triton"
              filename="fused_matmul_relu.py"
              language="python"
              code={`@triton.jit
def fused_matmul_relu(A_ptr, B_ptr, Bias_ptr, Y_ptr, M, N, K,
                      BM: tl.constexpr, BN: tl.constexpr, BK: tl.constexpr):
    pid_m, pid_n = tl.program_id(0), tl.program_id(1)
    rm = pid_m * BM + tl.arange(0, BM)[:, None]
    rn = pid_n * BN + tl.arange(0, BN)[None, :]
    acc = tl.zeros((BM, BN), dtype=tl.float32)

    for k in range(0, K, BK):
        rk = k + tl.arange(0, BK)
        a = tl.load(A_ptr + rm * K + rk[None, :], mask=(rm < M) & (rk[None, :] < K), other=0.0)
        b = tl.load(B_ptr + rk[:, None] * N + rn, mask=(rk[:, None] < K) & (rn < N), other=0.0)
        acc += tl.dot(a, b)  # Compiler emits Tensor Core MMA + XOR-swizzled SRAM

    bias = tl.load(Bias_ptr + rn, mask=(rn < N), other=0.0)
    out = tl.maximum(acc + bias, 0.0)  # Epilogue runs hot inside registers/SRAM!
    tl.store(Y_ptr + rm * N + rn, out.to(tl.float16), mask=(rm < M) & (rn < N))`}
              steps={[
                {
                  title: 'Blocked SPMD Coordinates (No threadIdx)',
                  tag: 'Lines 4–7',
                  lines: [4, 5, 6, 7],
                  explanation:
                    'tl.program_id(0/1) identifies this output tile (BM x BN). tl.arange constructs compile-time tile index vectors and allocates an FP32 accumulator block in registers.',
                },
                {
                  title: 'Coalesced Masked HBM -> SRAM Loads',
                  tag: 'Lines 9–12',
                  lines: [9, 10, 11, 12],
                  explanation:
                    'Inside the K-reduction loop, tl.load pulls contiguous BK slices across HBM with boundary predicates (mask=...) so unaligned matrix edges never read out of bounds.',
                },
                {
                  title: 'Tensor Core Blocked Dot & Swizzled SRAM',
                  tag: 'Line 13',
                  lines: [13],
                  explanation:
                    'tl.dot lowers to warp-level Tensor Core MMA instructions (nvgpu/PTX) using compiler-synthesized XOR-swizzled shared memory layouts to eliminate 32-way bank conflicts.',
                },
                {
                  title: 'Zero-Trip Epilogue Fusion & Single HBM Store',
                  tag: 'Lines 15–17',
                  lines: [15, 16, 17],
                  explanation:
                    'Bias addition and ReLU execute on the live accumulator inside registers before a single tl.store writes FP16 output Y to HBM—avoiding two full HBM round-trips.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice <code>tl.constexpr</code> parameters (<code>BM</code>, <code>BN</code>,{' '}
              <code>BK</code>): Triton specializes the MLIR/PTX binary per tile shape at compile
              time so shared-memory sizes, XOR swizzle masks, and loop unroll factors are exact
              compile-time constants (Tensor Core <code>tl.dot</code> requires{' '}
              <code>BM, BN, BK &gt;= 16</code>, and production kernels pass explicit{' '}
              <code>stride_am, stride_ak</code>). Measure shared-memory bank conflicts directly via{' '}
              <code>
                ncu --metrics l1tex__data_bank_conflicts_pipe_lsu_mem_shared_op_ld.sum
              </code>
              .
            </p>
          ),
          references: [
            {
              label: 'Triton: An Intermediate Language and Compiler for Tiled Neural Network Computations',
              authors: 'Tillet, P., Kung, H. T., & Cox, D.',
              venue: 'ACM SIGPLAN MAPL, pp. 10–19',
              year: 2019,
              note: 'Demonstrates tile-level blocked dot products and Python-hosted JIT specialization.',
            },
          ],
          terms: ['Tile-Level Programming', 'Memory Coalescing'],
        },
        {
          id: 'check-triton-sram-bank-conflicts',
          title: 'Diagnostic Check: Triton Tile Scheduling & SRAM Bank Conflicts',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.2.1',
          fragments: 0,
          takeaway:
            '32-bank GPU shared memory serializes column-wise reads across power-of-two row strides onto Bank 0; Triton automatically prevents this via XOR swizzling or padding.',
          visual: (
            <CheckQuestion
              scenario="A 64×64 FP16 tile (128 bytes per row) sits row-major in GPU shared memory (32 banks, 4 bytes wide). A warp of 32 threads loads column 0 across rows 0..31 simultaneously."
              prompt="Why does this naive row-major layout suffer a 32-way bank conflict, and how does the Triton compiler resolve it?"
              options={[
                {
                  id: 'a',
                  label: 'Each GPU streaming multiprocessor owns only a single shared SRAM bank',
                  detail: 'GPU shared memory has 32 independent 4-byte-wide banks operating concurrently.',
                },
                {
                  id: 'b',
                  label: 'Hardware tensor cores disable SRAM caching whenever masks are enabled',
                  detail: 'Masking guards out-of-bounds global loads without disabling shared SRAM banks.',
                },
                {
                  id: 'c',
                  label: 'Thread blocks must synchronize across global HBM before reading SRAM',
                  detail: 'Shared memory synchronization uses intra-block barriers, not global HBM fences.',
                },
                {
                  id: 'd',
                  label: 'Power-of-two row strides map every row onto Bank 0, serializing reads',
                  detail: 'Triton inserts XOR swizzling or padding so warp threads hit distinct banks.',
                },
              ]}
              correctId="d"
              explanation="Because 128 bytes / 4 bytes = 32 banks, every row starts at Bank 0 (addr(r, 0) % 32 == 0). All 32 warp threads collide on Bank 0 and replay serially. Triton attaches an XOR-swizzled shared-memory layout attribute in MLIR so rows map across distinct banks with zero wasted SRAM."
            />
          ),
          notes: (
            <p>
              In the final section (11.2.2), we shift from GPU tensor compilers to portable CPU
              sandboxes—examining how <strong>WebAssembly</strong> and{' '}
              <strong>Wasmtime / Cranelift</strong> achieve linear-time validation and near-native
              memory safety without bounds-check branches, followed by our interactive POE lab!
            </p>
          ),
        },
      ],
    },
    {
      id: 'comp-05-wasm-cranelift-sota',
      number: '11.2.2',
      title: 'WebAssembly Validation, Cranelift Guard Pages & Interactive Lab',
      depth: 'sota',
      summary:
        'Single-pass structured Control-Flow Graph (CFG) validation in WebAssembly (Wasm), Cranelift virtual-memory guard-page bounds elimination (4 GiB + 2 GiB PROT_NONE), and our interactive MLIR/Triton/XLA/Wasm POE simulator.',
      prerequisites: [
        'comp-02-ssa-opt (Chapter 4: SSA & Dominators)',
        'comp-11-egraphs-verification (Chapter 9: Cranelift aegraphs)',
        'Section 11.1 (MLIR & Fusion) + Section 11.2.1 (Triton SRAM)',
      ],
      terms: [
        'WebAssembly (Wasm)',
        'Structured Control Flow',
        'Cranelift',
        'Virtual-Memory Guard Pages (PROT_NONE)',
        'Memory64 (wasm64)',
      ],
      slides: [
        {
          id: 'wasm-structured-cfg-validation',
          title: 'WebAssembly (Wasm) Structured Control-Flow Validation',
          subtitle:
            'How structured block/loop/if nesting bans irreducible control flow so validators and Cranelift Just-In-Time (JIT) compilers run in a single O(n) pass',
          tag: 'SOTA · Portable Bytecode',
          fragments: 0,
          takeaway:
            'WebAssembly replaces arbitrary jumps with lexically scoped block/loop/if constructs, guaranteeing reducible control flow that validates and lowers to SSA in one linear O(n) pass.',
          visual: (
            <CodeWalkthrough
              title="Single-Pass Wasm Structured CFG Lowering in Cranelift (Rust)"
              filename="cranelift_wasm_cfg.rs"
              language="rust"
              code={`// Wasm allows only structured block / loop / if — zero arbitrary gotos!
// Example Wasm: (loop $L (block $B (br_if $B cond) (br $L)))
fn translate_wasm_op(op: WasmOp, builder: &mut FunctionBuilder, ctrl: &mut ControlStack) {
    match op {
        WasmOp::Block { ty } => {
            let merge_bb = builder.create_block();
            append_block_params_for_results(merge_bb, ty); // SSA phi replacement!
            ctrl.push(ControlFrame::Block { merge_bb });
        }
        WasmOp::Loop { ty } => {
            let header_bb = builder.create_block();
            builder.ins().jump(header_bb, &[]); // Forward-only entry -> always reducible!
            builder.switch_to_block(header_bb);
            ctrl.push(ControlFrame::Loop { header_bb, ty });
        }
        WasmOp::BrIf { depth } => {
            let target = ctrl.peek_depth(depth).branch_destination(); // Only jump UP scope!
            let cond = builder.pop_operand();
            builder.ins().brif(cond, target, &args, fallthrough_bb, &[]);
        }
    }
}`}
              steps={[
                {
                  title: 'Lexically Scoped Blocks + SSA Block Params',
                  tag: 'Lines 5–9',
                  lines: [5, 6, 7, 8, 9],
                  explanation:
                    'Opening a Wasm block allocates a merge basic block whose parameters act as SSA merge values (like MLIR/Cranelift block arguments)—eliminating post-pass Dominance Frontier phi placement.',
                },
                {
                  title: 'Single-Entry Loops Ban Irreducible CFGs',
                  tag: 'Lines 10–15',
                  lines: [10, 11, 12, 13, 14, 15],
                  explanation:
                    'Branching to a loop jumps backward to its single header_bb, while branching to a block/if jumps forward to its merge_bb. Arbitrary jumps into the middle of loops are syntactically impossible.',
                },
                {
                  title: 'O(n) Streaming Validation & Codegen',
                  tag: 'Lines 16–21',
                  lines: [16, 17, 18, 19, 20, 21],
                  explanation:
                    'Because branches only reference enclosing ControlStack frames by relative depth, Wasm modules verify operand stack types and lower to Cranelift SSA IR in one streaming linear pass.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In traditional Java Virtual Machine (JVM) or LLVM bitcode, arbitrary{' '}
                <code>goto</code> edges can create irreducible loops and force expensive quadratic
                bytecode verification or Dominator-Tree passes. WebAssembly&apos;s structured control
                flow guarantees every CFG is reducible by construction.
              </p>
              <Callout kind="invariant" title="Stack-Polymorphic Unreachable Code">
                After an unconditional <code>br</code> or <code>unreachable</code>, Wasm marks the
                current control frame polymorphic so dead trailing instructions validate in O(1)
                without needing global reachability analysis.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Bringing the Web up to Speed with WebAssembly',
              authors: 'Haas, A., Rossberg, A., Schuff, D. L., Titzer, B. L., Holman, M., Gohman, D., Wagner, L., Zakai, A., & Bastien, J. F.',
              venue: 'ACM SIGPLAN PLDI, pp. 185–200',
              year: 2017,
              note: 'Defines WebAssembly structured control flow, single-pass stack validation, and linear memory sandboxing.',
            },
          ],
          terms: ['WebAssembly (Wasm)', 'Structured Control Flow', 'Cranelift'],
        },
        {
          id: 'cranelift-guard-pages-bounds',
          title: 'Wasmtime / Cranelift: Virtual-Memory Guard Pages & Bounds Elimination',
          subtitle:
            'Using a 6 GiB Virtual Address (VA) reservation (4 GiB slot + 2 GiB PROT_NONE guard) so the OS Memory Management Unit (MMU) catches out-of-bounds loads via SIGSEGV with zero fast-path branches',
          tag: 'SOTA · Zero-Branch Sandboxing',
          fragments: 2,
          takeaway:
            'Reserving 4 GiB of linear slot plus 2 GiB of unmapped PROT_NONE guard pages turns every 32-bit Wasm bounds check into a zero-branch native load guarded by hardware MMU faults.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <WasmGuardPagesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why 4 GiB + 2 GiB = 6 GiB VA?</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      On x86-64, <code>[R15 + RDI + disp32]</code> zero-extends 32-bit{' '}
                      <code>RDI</code> (up to <code>4 GiB - 1</code>) and adds signed{' '}
                      <code>disp32</code> (<code>&lt; 2 GiB</code>). Unbacked <code>PROT_NONE</code>{' '}
                      pages cost zero physical RAM yet trap any overflow via <code>SIGSEGV</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Spectre v1 Margin &amp; Memory64 Limits
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Because <code>PROT_NONE</code> has no page-table mapping, even speculative
                      out-of-bounds loads cannot read host memory inside the 2 GiB guard. By contrast,{' '}
                      <code>Memory64</code> (<code>wasm64</code>) allows 64-bit indices exceeding
                      6 GiB, forcing Cranelift back to explicit checks or power-of-two masking.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every byte of a 32-bit WebAssembly linear address is bounded by{' '}
                <code>4 GiB</code>, and Wasmtime only elides the software bounds check when{' '}
                <code>static_offset + access_bytes &le; guard_size (2 GiB)</code>. For rare huge
                static offsets <code>&ge; 2 GiB</code>, Cranelift safely emits an explicit bounds
                branch.
              </p>
              <Callout kind="production" title="Trap Tables & Zero-Cost Exception Metadata">
                When an out-of-bounds load hits <code>PROT_NONE</code> and raises{' '}
                <code>SIGSEGV</code>, Wasmtime&apos;s signal handler checks if the faulting{' '}
                <code>RIP</code> is registered in Cranelift&apos;s compiled trap table—if yes, it
                unwinds cleanly into a deterministic Wasm trap instead of crashing the host process.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Bringing the Web up to Speed with WebAssembly',
              authors: 'Haas, A., Rossberg, A., et al.',
              venue: 'ACM SIGPLAN PLDI, pp. 185–200',
              year: 2017,
              note: 'Establishes contiguous linear memory semantics enabling virtual-memory bounds-check elision.',
            },
          ],
          terms: ['Virtual-Memory Guard Pages (PROT_NONE)', 'Memory64 (wasm64)'],
        },
        {
          id: 'mlir-triton-fusion-lab',
          title: 'Interactive Lab: MLIR Lowering, SRAM Fusion, Triton Banking & Wasm Guards',
          subtitle:
            'Predict → Observe → Explain (POE) across MLIR dialects (linalg → affine → scf → nvgpu), XLA/Inductor SRAM epilogue fusion, Triton 32-bank XOR swizzling, and Cranelift 6 GiB guard-page bounds elimination',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Modern AI and sandbox compilers share one principle: preserve structured invariants just long enough to match hardware boundaries (SRAM tiles, 32-bank layouts, or 6 GiB MMU guard pages).',
          visual: <MlirTritonFusionLab />,
          notes: (
            <p>
              Always select a prediction at <strong>Step 0 (0. Predict)</strong> before stepping:
              explore progressive MLIR lowering (Preset 1), TorchInductor/XLA SRAM epilogue fusion
              (Preset 2), Triton 32-bank XOR swizzling (Preset 3), and Cranelift virtual-memory guard
              pages (Preset 4).
            </p>
          ),
        },
        {
          id: 'check-wasm-guard-pages-synthesis',
          title: 'Diagnostic Check: WebAssembly Structured CFG & Cranelift Guard Pages',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.2.2',
          fragments: 0,
          takeaway:
            'Cranelift eliminates fast-path bounds-check branches on 32-bit Wasm heaps by reserving 4 GiB + 2 GiB PROT_NONE virtual memory and catching out-of-bounds traps via SIGSEGV.',
          visual: (
            <CheckQuestion
              scenario="Wasmtime compiles a hot 32-bit WebAssembly loop executing i32.load offset=16 on an x86-64 host into a single branchless MOV EAX, [R15 + RDI + 16] instruction."
              prompt="How does Wasmtime guarantee this branchless load cannot read host memory outside the Wasm sandbox?"
              options={[
                {
                  id: 'a',
                  label: 'Static compiler proofs eliminate runtime trapping for all heap pointers',
                  detail: 'Dynamic runtime indices cannot be proven in-bounds statically in general.',
                },
                {
                  id: 'b',
                  label: 'A 4 GiB slot plus 2 GiB PROT_NONE guard traps invalid loads via SIGSEGV',
                  detail: 'Hardware MMU translates valid loads at zero cycle cost and traps OOB.',
                },
                {
                  id: 'c',
                  label: 'Every load emits an inline mprotect syscall to validate page permissions',
                  detail: 'Invoking mprotect on every memory load would slow execution by 1000x.',
                },
                {
                  id: 'd',
                  label: 'Dynamic indices are hashed into a software TLB before each dereference',
                  detail: 'Software TLB lookups add branchy overhead compared to native MMU checks.',
                },
              ]}
              correctId="b"
              explanation="Because RDI is zero-extended to 32 bits (<= 4 GiB - 1) and static offset 16 is well within the 2 GiB trailing PROT_NONE guard, any out-of-bounds address lands cleanly inside [heap_len .. 6 GiB) unmapped pages. The OS raises SIGSEGV, which Wasmtime's trap handler maps to a safe Wasm trap."
            />
          ),
          notes: (
            <p>
              Congratulations on completing <strong>Chapter 11</strong> and the full{' '}
              <strong>Compilers</strong> track—from UTF-8 lexers and SSA Dominance Frontiers to
              graph-coloring register allocation, speculative JITs, concurrent GC barriers, MLIR/Triton
              GPU compilers, and WebAssembly sandboxes!
            </p>
          ),
        },
      ],
    },
  ],
};
