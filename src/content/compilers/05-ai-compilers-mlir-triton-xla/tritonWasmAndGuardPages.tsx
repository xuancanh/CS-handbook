import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { MlirTritonFusionLab } from './labs/MlirTritonFusionLab';

const grid2Style = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '0.65rem',
} as const;

const cardStyle = {
  minWidth: 0,
  padding: '0.65rem 0.8rem',
} as const;

export function TritonBlockFusionSvg() {
  const naiveRows = [
    { row: 'Row 0 [col 0]', bank: 'Bank 0' },
    { row: 'Row 1 [col 0]', bank: 'Bank 0' },
    { row: 'Row 2 [col 0]', bank: 'Bank 0' },
    { row: 'Row 3 [col 0]', bank: 'Bank 0' },
  ];

  const swizzledRows = [
    { row: 'Row 0 (0 ^ 0)', bank: 'Bank 0' },
    { row: 'Row 1 (0 ^ 1)', bank: 'Bank 1' },
    { row: 'Row 2 (0 ^ 2)', bank: 'Bank 2' },
    { row: 'Row 3 (0 ^ 3)', bank: 'Bank 3' },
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
        x="36"
        y="60"
        width="348"
        height="44"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
      />
      <text
        x="210"
        y="79"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text)"
      >
        Off-Chip HBM: A[BM×BK], B[BK×BN], Bias[BN]
      </text>
      <text
        x="210"
        y="95"
        textAnchor="middle"
        fontSize="8.8"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        ~3.35 TB/s bus · tl.load() coalesced 128B lines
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
        x="36"
        y="134"
        width="348"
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
        fontSize="10.2"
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
        fontSize="9.2"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        1. acc += tl.dot(A_tile, B_tile) [Tensor Core]
      </text>
      <text
        x="210"
        y="192"
        textAnchor="middle"
        fontSize="9.2"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        2. acc = gelu(acc + bias) [Zero HBM spills!]
      </text>
      <text
        x="210"
        y="209"
        textAnchor="middle"
        fontSize="8.6"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Compiler owns warp splits &amp; SRAM barriers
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
        x="48"
        y="246"
        width="324"
        height="32"
        rx="7"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
      />
      <text
        x="210"
        y="266"
        textAnchor="middle"
        fontSize="9.6"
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
      <text x="430" y="66" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Naive 128B Row Stride (32-Way Conflict on Bank 0)
      </text>
      {naiveRows.map((item, idx) => {
        const ry = 74 + idx * 22;
        return (
          <g key={item.row}>
            <rect
              x="430"
              y={ry}
              width="140"
              height="18"
              rx="4"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
            />
            <text
              x="500"
              y={ry + 12.5}
              textAnchor="middle"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {item.row}
            </text>
            <line
              x1="570"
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
        fontSize="8.6"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        32-cycle replay!
      </text>

      {/* Sub-block 2: Triton Swizzled */}
      <text x="430" y="182" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        XOR Swizzle: c_word ^ (r &amp; 31) (1-Cycle Parallel)
      </text>
      {swizzledRows.map((item, idx) => {
        const ry = 190 + idx * 22;
        return (
          <g key={item.row}>
            <rect
              x="430"
              y={ry}
              width="140"
              height="18"
              rx="4"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
            />
            <text
              x="500"
              y={ry + 12.5}
              textAnchor="middle"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {item.row}
            </text>
            <line
              x1="570"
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
        fontSize="9.4"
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
      title: '[0 .. heap_len) · Active RW',
      sub1: 'Physical RAM pages',
      sub2: '(e.g., 64 MiB live heap)',
      x: 34,
      w: 224,
      tone: 'ok' as const,
    },
    {
      title: '[heap_len .. 4 GiB) · Slot',
      sub1: 'PROT_NONE unmapped',
      sub2: 'capacity up to 32-bit max',
      x: 266,
      w: 242,
      tone: 'accent' as const,
    },
    {
      title: '[4 GiB .. 6 GiB) · 2 GiB Guard',
      sub1: 'PROT_NONE trailing guard',
      sub2: 'catches offset + disp32 OOB',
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
      <text x="26" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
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
        fontSize="9.6"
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
              height="78"
              rx="8"
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1.6"
            />
            <text
              x={seg.x + seg.w / 2}
              y="112"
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
              y="132"
              textAnchor="middle"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fill={p.stroke}
            >
              {seg.sub1}
            </text>
            <text
              x={seg.x + seg.w / 2}
              y="148"
              textAnchor="middle"
              fontSize="8.6"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              {seg.sub2}
            </text>
          </g>
        );
      })}

      {/* Fast path vs OOB Trap */}
      <path
        d="M 146 166 L 146 212"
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
        fontSize="10"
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
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        0 cmp/jb branches · MMU hardware checks bounds
      </text>
      <text
        x="217"
        y="271"
        textAnchor="middle"
        fontSize="8.6"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Valid when static_offset + access_bytes &lt;= 2 GiB
      </text>

      <path
        d="M 660 166 L 660 212"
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
        fontSize="10"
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
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        dyn_u32 = 0xFFFFFFF8 + 16 lands inside [4..6 GiB)
      </text>
      <text
        x="619"
        y="271"
        textAnchor="middle"
        fontSize="8.6"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Trap handler matches PC in table &rarr; Wasm trap
      </text>

      <text
        x="420"
        y="305"
        textAnchor="middle"
        fontSize="9.4"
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
      prerequisites: [
        'Section 11.1.2 (Roofline HBM vs. SRAM)',
        'Warps, 32-bank SRAM & bank conflicts are defined inline in this section',
      ],
      terms: [
        'Warp',
        'Single Program, Multiple Data (SPMD)',
        'Tile-Level Programming',
        'SRAM Bank Conflict',
        'XOR Swizzling',
        'Memory Coalescing',
      ],
      slides: [
        {
          id: 'triton-opening-primer',
          title: 'On-Ramp Primer: Warps, Triton Tiles & 32-Bank SRAM',
          subtitle:
            'Self-contained GPU vocabulary before diving into Triton kernels and XOR swizzling—zero external architecture lookup required',
          tag: 'Primer · GPU Execution & SRAM',
          fragments: 0,
          takeaway:
            'Triton lets you write simple 2D tile math (tl.load, tl.dot, tl.store) while the compiler automatically coordinates 32-thread warps, coalesced HBM reads, and bank-conflict-free SRAM.',
          visual: (
            <div style={grid2Style}>
              <div className="panel-box" style={cardStyle}>
                <div className="panel-box-title">Warp &amp; SPMD vs. SIMT</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  A GPU runs threads in lockstep groups of 32 called a <strong>Warp</strong>. Classic
                  CUDA uses <strong>SIMT</strong> (you manually index every single thread). Triton
                  uses blocked <strong>SPMD</strong>: one program instance operates on an entire 2D{' '}
                  <strong>Tile / Block</strong> of elements, and the compiler splits work across
                  threads.
                </p>
              </div>
              <div className="panel-box" style={cardStyle}>
                <div className="panel-box-title">tl.load, tl.dot &amp; tl.store</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong><code>tl.load</code></strong> pulls a tile from slow off-chip HBM into
                  on-chip SRAM/registers using <strong>Memory Coalescing</strong> (adjacent threads
                  grab contiguous 128-byte cache lines together). <strong><code>tl.dot</code></strong>{' '}
                  runs a tile matrix multiply on Tensor Cores; <strong><code>tl.store</code></strong>{' '}
                  writes the finished tile back to HBM.
                </p>
              </div>
              <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  32-Bank SRAM &amp; Bank Conflict
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  On-chip SRAM is sliced into <strong>32 parallel banks</strong>, each 4 bytes wide:
                  <code> bank = (byte_addr ÷ 4) mod 32</code>. If 32 threads in a warp hit 32{' '}
                  <em>different</em> banks, all finish in <strong>1 cycle</strong>. If all 32 hit the{' '}
                  <em>same</em> bank, that is a <strong>32-way bank conflict</strong> (32 cycles!).
                </p>
              </div>
              <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  XOR Swizzling
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  A tiny bitwise permutation (exclusive-OR between the column index and row index)
                  that shifts each row sideways across banks when stored in SRAM. It wastes{' '}
                  <strong>zero extra bytes</strong> of SRAM and preserves 128-byte alignment for fast
                  HBM copies—unlike naive <code>+1</code> padding columns.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the <strong>32-Bank SRAM</strong> analogy—it makes the next two slides
                effortless: imagine a grocery store with <strong>32 checkout lanes</strong> (banks
                0 through 31). A warp is a busload of 32 shoppers arriving at the exact same moment.
              </p>
              <ul>
                <li>
                  If each shopper walks to a <em>different</em> lane, all 32 check out in{' '}
                  <strong>1 cycle</strong>.
                </li>
                <li>
                  If every shopper insists on using <strong>Lane 0</strong>, the cashier has to
                  serve them one by one—a <strong>32-way bank conflict</strong> that makes the warp
                  32× slower!
                </li>
              </ul>
              <p>
                <strong>XOR swizzling</strong> is the compiler&apos;s clever rule that assigns each
                row&apos;s shoppers to a different checkout lane using a single free bitwise XOR
                instruction.
              </p>
            </>
          ),
          terms: ['Warp', 'Single Program, Multiple Data (SPMD)', 'SRAM Bank Conflict', 'XOR Swizzling'],
        },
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
              <div style={grid2Style}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={cardStyle}>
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
                  <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Bank-Conflict Padding &amp; XOR Swizzling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      GPU SRAM splits into <strong>32 banks</strong> (4-byte stride). Power-of-two
                      row strides (e.g., 128B) map column 0 of every row to Bank 0 (32× stall!).
                      Triton inserts <strong>+padding</strong> or <strong>XOR swizzling</strong>{' '}
                      (<code>c_word ^ (r &amp; 31)</code>) to restore 1-cycle parallel SRAM access.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both halves of the diagram:
              </p>
              <ul>
                <li>
                  <strong>Left panel (Triton dataflow):</strong> Tiles flow straight from off-chip
                  HBM into on-chip SRAM via asynchronous copy hardware (<code>cp.async</code>).
                  Both matrix multiplication (<code>tl.dot</code>) and fused epilogue math (
                  <code>gelu(acc + bias)</code>) execute hot on-chip, followed by a single final{' '}
                  <code>tl.store()</code> back to HBM.
                </li>
                <li>
                  <strong>Right panel (32-bank SRAM):</strong> When a warp reads down column 0
                  across consecutive rows of a 128-byte-wide row-major tile, every row wraps exactly
                  around 32 banks (<code>128 B ÷ 4 B = 32</code>), slamming all 32 threads onto{' '}
                  <strong>Bank 0</strong>. Applying XOR swizzling sends Row 0 to Bank 0, Row 1 to
                  Bank 1, Row 2 to Bank 2, and so on—100% parallel in 1 cycle!
                </li>
              </ul>
              <p>
                Notice why naive <code>+1</code> padding is often worse than{' '}
                <strong>XOR bank swizzling</strong>: adding extra pad columns breaks 128-byte
                alignment required by asynchronous HBM-to-SRAM copy hardware (<code>cp.async</code>),
                whereas XOR swizzling preserves contiguous alignment with zero wasted SRAM.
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
          id: 'triton-xor-swizzle-trace',
          title: 'Worked Trace: Concrete Row/Column SRAM Bank Indices (Naive vs. XOR)',
          subtitle:
            'Tracing column-0 loads across a 32×64 FP16 tile (128 bytes/row = 32 banks/row): exact byte offset, 4-byte word index, and target SRAM bank',
          tag: 'Worked Trace · Bank Math',
          fragments: 0,
          takeaway:
            'With 128-byte row strides, (r × 32 + 0) mod 32 always collapses to Bank 0; XORing the 4-byte word column index with (r & 31) creates a bijection that maps all 32 warp threads to distinct banks.',
          visual: (
            <StateTrace
              title="Column-0 Load Across 32-Bank SRAM (64 FP16 elems = 128 B/row, 4 B/bank)"
              columns={['Thread / Row', 'Naive Bank', 'XOR-Swizzled Bank']}
              steps={[
                {
                  label: 'r = 0, c_word = 0',
                  summary: 'Row 0 byte offset 0 sits at Bank 0 in both layouts.',
                  state: {
                    ByteAddr: '0 × 128 + 0 = 0',
                    NaiveBank: '(0 ÷ 4) % 32 = Bank 0',
                    SwizzledBank: '0 ^ (0 & 31) = Bank 0',
                    Conflicts: 'Baseline anchor',
                  },
                },
                {
                  label: 'r = 1, c_word = 0',
                  summary: 'Row 1 wraps a full 32 banks (128 B / 4 B = 32): naive collides on Bank 0!',
                  status: 'fault',
                  state: {
                    ByteAddr: '1 × 128 + 0 = 128',
                    NaiveBank: '(128 ÷ 4) % 32 = 32 % 32 = Bank 0 (COLLISION!)',
                    SwizzledBank: '0 ^ (1 & 31) = Bank 1 (Distinct!)',
                    Conflicts: 'Naive: 2-way already · XOR: 0',
                  },
                },
                {
                  label: 'r = 2, c_word = 0',
                  summary: 'Every additional row advances 32 banks—repeating Bank 0 naively while XOR visits Bank 2.',
                  status: 'fault',
                  state: {
                    ByteAddr: '2 × 128 + 0 = 256',
                    NaiveBank: '(256 ÷ 4) % 32 = 64 % 32 = Bank 0 (COLLISION!)',
                    SwizzledBank: '0 ^ (2 & 31) = Bank 2 (Distinct!)',
                    Conflicts: 'Naive: 3-way · XOR: 0',
                  },
                },
                {
                  label: 'r = 7, c_word = 0',
                  summary: 'Even reading across a row (fixed r = 7, varying c_word 0..31) remains conflict-free because XOR is a bijection!',
                  status: 'ok',
                  state: {
                    ByteAddr: '7 × 128 + 0 = 896',
                    NaiveBank: '(896 ÷ 4) % 32 = 224 % 32 = Bank 0 (COLLISION!)',
                    SwizzledBank: '0 ^ (7 & 31) = Bank 7 (Distinct!)',
                    Conflicts: 'Row read c^7 also visits all 32 banks',
                  },
                },
                {
                  label: 'r = 31, c_word = 0',
                  summary: 'Final warp thread lands on Bank 31 under XOR—all 32 threads served simultaneously in 1 cycle!',
                  status: 'ok',
                  state: {
                    ByteAddr: '31 × 128 + 0 = 3968',
                    NaiveBank: '(3968 ÷ 4) % 32 = Bank 0 (32-WAY STALL!)',
                    SwizzledBank: '0 ^ (31 & 31) = Bank 31 (1-cycle!)',
                    Conflicts: 'Total: Naive 32 cycles vs. XOR 1 cycle',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Verify the arithmetic yourself at each step! Each bank is <strong>4 bytes</strong>{' '}
                wide (holding 2 FP16 numbers). A 64-element FP16 row occupies{' '}
                <code>64 × 2 = 128 bytes</code>, which equals <code>128 ÷ 4 = 32</code> banks—an
                exact multiple of the 32 hardware banks.
              </p>
              <ul>
                <li>
                  <strong>Why Naive Fails:</strong> For any row <code>r</code>, column 0 sits at
                  word address <code>32r + 0</code>. Taking modulo 32 always cancels{' '}
                  <code>32r</code>, leaving <code>Bank 0</code> for all 32 threads!
                </li>
                <li>
                  <strong>Why XOR Works Both Ways:</strong> Bitwise XOR with a fixed mask{' '}
                  <code>(r &amp; 31)</code> is a one-to-one shuffle (bijection) on integers{' '}
                  <code>0..31</code>. That guarantees <strong>two</strong> wins at once:
                  column loads (varying <code>r</code>, fixed <code>c_word</code>) hit 32 distinct
                  banks, <em>and</em> row loads (fixed <code>r</code>, varying <code>c_word</code>)
                  also hit 32 distinct banks!
                </li>
                <li>
                  <strong>Hardware note:</strong> On real Ampere/Hopper GPUs using 16-byte{' '}
                  <code>cp.async</code> vector copies, Triton applies the exact same XOR idea at
                  16-byte chunk granularity (e.g., <code>#triton_gpu.shared&lt;vec=8, perPhase=1, maxPhase=8&gt;</code>)
                  so contiguous 16-byte loads stay aligned while rows rotate across banks.
                </li>
              </ul>
            </>
          ),
          terms: ['SRAM Bank Conflict', 'XOR Swizzling'],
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
            <>
              <p>
                Walk through the kernel line by line—notice how Python reads almost like NumPy
                broadcasting, yet compiles to native GPU Tensor Core assembly:
              </p>
              <ul>
                <li>
                  <strong>Lines 2–3 (<code>tl.constexpr</code>):</strong> Tile dimensions{' '}
                  <code>BM</code>, <code>BN</code>, <code>BK</code> are compile-time constants so
                  Triton can specialize SRAM sizes, XOR swizzle masks, and loop unroll factors per
                  tile shape (Tensor Core <code>tl.dot</code> requires{' '}
                  <code>BM, BN, BK &ge; 16</code>).
                </li>
                <li>
                  <strong>Lines 4–7:</strong> <code>pid_m, pid_n</code> pick which output block
                  this program instance owns. The trailing <code>[:, None]</code> and{' '}
                  <code>[None, :]</code> reshape 1D vectors into column and row vectors so{' '}
                  <code>rm * K + rk[None, :]</code> broadcasts into a 2D block of memory addresses.
                  We accumulate in <strong>FP32</strong> to prevent rounding drift across long{' '}
                  <code>K</code> sums.
                </li>
                <li>
                  <strong>Lines 9–13:</strong> Each loop iteration pulls a thin slice of{' '}
                  <code>A</code> and <code>B</code>. Passing <code>mask=...</code> and{' '}
                  <code>other=0.0</code> safely pads jagged matrix edges with zero.
                </li>
                <li>
                  <strong>Lines 15–17:</strong> Here is <strong>epilogue fusion</strong> in plain
                  sight: <code>acc + bias</code> and <code>tl.maximum(..., 0.0)</code> run directly
                  on the register-resident <code>acc</code> before a single cast to FP16 and one{' '}
                  <code>tl.store</code> back to HBM.
                </li>
              </ul>
              <p>
                Production kernels also accept explicit row/col strides (<code>stride_am, stride_ak</code>)
                to support transposed views without copying. Measure shared-memory bank conflicts
                directly via{' '}
                <code>
                  ncu --metrics l1tex__data_bank_conflicts_pipe_lsu_mem_shared_op_ld.sum
                </code>
                .
              </p>
            </>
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
            <>
              <p>
                Check every option before continuing to WebAssembly:
              </p>
              <ul>
                <li>
                  <strong>Option A (False):</strong> GPU shared memory has 32 independent 4-byte
                  banks designed to serve a full 32-thread warp in parallel.
                </li>
                <li>
                  <strong>Option B (False):</strong> Boundary masks only prevent out-of-bounds HBM
                  reads at matrix edges; they do not disable SRAM banking.
                </li>
                <li>
                  <strong>Option C (False):</strong> Intra-block synchronization uses fast on-chip
                  barriers (<code>__syncthreads</code>), never off-chip HBM fences.
                </li>
                <li>
                  <strong>Option D (Correct):</strong> A 128-byte row is exactly 32 four-byte
                  banks wide, so row <code>r</code> column 0 always maps to Bank 0. XOR swizzling
                  shuffles rows onto distinct banks at zero SRAM cost.
                </li>
              </ul>
              <p>
                In our final section (<strong>11.2.2</strong>), we shift from GPU tensor compilers
                to portable CPU sandboxes—seeing how <strong>WebAssembly</strong> and{' '}
                <strong>Wasmtime / Cranelift</strong> achieve linear-time validation and near-native
                memory safety without bounds-check branches.
              </p>
            </>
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
        'Virtual memory pages, PROT_NONE & SIGSEGV guard pages are defined inline below',
      ],
      terms: [
        'WebAssembly (Wasm)',
        'Structured Control Flow',
        'Linear Memory',
        'Cranelift',
        'Virtual-Memory Guard Pages (PROT_NONE)',
        'Memory64 (wasm64)',
      ],
      slides: [
        {
          id: 'wasm-opening-primer',
          title: 'On-Ramp Primer: WebAssembly, Linear Memory & Guard Pages',
          subtitle:
            'Self-contained bytecode & OS virtual-memory primer explaining Wasm stack validation and PROT_NONE / SIGSEGV guard pages inline',
          tag: 'Primer · Wasm & Virtual Memory',
          fragments: 0,
          takeaway:
            'WebAssembly combines restricted structured control flow (for O(n) single-pass validation) with a flat contiguous Linear Memory that OS virtual-memory guard pages protect at zero CPU branch cost.',
          visual: (
            <div style={grid2Style}>
              <div className="panel-box" style={cardStyle}>
                <div className="panel-box-title">Wasm Stack Machine &amp; Structured CFG</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>WebAssembly (Wasm)</strong> is a compact portable bytecode run on a{' '}
                  <strong>stack machine</strong> (instructions push/pop values on an implicit stack).
                  It bans arbitrary <code>goto</code> jumps—allowing only nested{' '}
                  <strong><code>block</code> / <code>loop</code> / <code>if</code></strong> with
                  relative branches (<code>br</code>) to enclosing scopes.
                </p>
              </div>
              <div className="panel-box" style={cardStyle}>
                <div className="panel-box-title">Linear Memory &amp; Bounds Checks</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  Every Wasm module gets a single flat byte array called{' '}
                  <strong>Linear Memory</strong> (addressed by 32-bit offsets from <code>0</code> to{' '}
                  <code>heap_len</code>). For sandboxing, a buggy or malicious module must never read
                  or write outside that range—traditionally enforced by a slow{' '}
                  <strong>bounds check</strong> (<code>if addr &gt;= len trap</code>) on every load.
                </p>
              </div>
              <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  Virtual Memory Page &amp; PROT_NONE
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  The CPU&apos;s hardware <strong>MMU (Memory Management Unit)</strong> maps fake
                  program addresses (<em>virtual addresses</em>) to physical RAM in chunks called{' '}
                  <strong>pages</strong> (usually 4 KiB). Marking a page{' '}
                  <strong><code>PROT_NONE</code></strong> reserves its address range with{' '}
                  <strong>0 bytes of real RAM</strong> and forbids any read or write.
                </p>
              </div>
              <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  SIGSEGV Guard Page &amp; Cranelift
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  If code touches a <code>PROT_NONE</code> <strong>guard page</strong>, the CPU
                  raises a hardware page fault that the OS delivers as a{' '}
                  <strong><code>SIGSEGV</code></strong> signal. <strong>Cranelift</strong> (the
                  Rust-based compiler inside Wasmtime) catches that signal and converts it into a
                  safe Wasm trap—skipping software bounds-check branches!
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                No separate Operating Systems course is needed to understand Cranelift&apos;s guard
                page trick! Think of <strong>virtual memory</strong> like a gigantic hotel blueprint
                with trillions of room numbers, where the hotel only actually builds the rooms you
                check into (physical RAM pages).
              </p>
              <ul>
                <li>
                  Marking unused room numbers right after your active rooms as{' '}
                  <strong><code>PROT_NONE</code></strong> costs <strong>zero</strong> real RAM—they
                  exist only in the address-book blueprint—and sets an invisible tripwire on them.
                </li>
                <li>
                  If Wasm code tries to peek past the end of its Linear Memory, it steps onto the
                  tripwire and the hardware MMU immediately rings the{' '}
                  <strong><code>SIGSEGV</code></strong> alarm—with zero <code>if</code> statements
                  slowing down valid memory reads!
                </li>
              </ul>
            </>
          ),
          terms: ['WebAssembly (Wasm)', 'Linear Memory', 'Virtual-Memory Guard Pages (PROT_NONE)'],
        },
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
                Notice how cleanly this Rust translator echoes <strong>MLIR Block Arguments</strong>{' '}
                from Section 11.1.1! Walk through the three <code>match</code> arms:
              </p>
              <ul>
                <li>
                  <strong><code>WasmOp::Block</code> (Lines 5–9):</strong> Creates a future{' '}
                  <code>merge_bb</code> at the end of the block, giving it block parameters to
                  receive the block&apos;s result value—zero post-pass Dominance Frontier{' '}
                  <code>phi</code> insertion needed (compare Chapter 4).
                </li>
                <li>
                  <strong><code>WasmOp::Loop</code> (Lines 10–15):</strong> Creates a single{' '}
                  <code>header_bb</code> entry point. Branching to a <code>loop</code> jumps{' '}
                  <em>backward</em> to repeat it; branching to a <code>block</code> jumps{' '}
                  <em>forward</em> to exit it (a &ldquo;break&rdquo;). Because there is no arbitrary{' '}
                  <code>goto</code>, tangled two-entry (&ldquo;irreducible&rdquo;) loops cannot even
                  be encoded in valid Wasm bytes.
                </li>
                <li>
                  <strong><code>WasmOp::BrIf</code> (Lines 16–21):</strong> <code>depth</code>{' '}
                  counts outward on the lexical <code>ControlStack</code> (0 = innermost scope, 1 =
                  parent scope). That means a browser or server can validate types and compile Wasm
                  to native code in a single streaming <code>O(n)</code> pass while bytes are still
                  downloading.
                </li>
              </ul>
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
              <div style={grid2Style}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={cardStyle}>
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
                  <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Spectre v1 Margin &amp; Memory64 Limits
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Because <code>PROT_NONE</code> has no page-table mapping, even speculative
                      out-of-bounds loads cannot read host memory inside the 2 GiB guard. By
                      contrast, <code>Memory64</code> (<code>wasm64</code>) allows 64-bit indices
                      exceeding 6 GiB, forcing Cranelift back to explicit checks or power-of-two
                      masking.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three colored regions in the virtual-address diagram from left to right:
              </p>
              <ul>
                <li>
                  <strong>Green (<code>[0 .. heap_len)</code>):</strong> The live Wasm heap backed
                  by real physical RAM (say, 64 MiB). Normal in-bounds loads land here and run at
                  full native speed with <strong>zero</strong> <code>cmp</code>/<code>jb</code>{' '}
                  bounds-check branches!
                </li>
                <li>
                  <strong>Blue (<code>[heap_len .. 4 GiB)</code>):</strong> Unmapped{' '}
                  <code>PROT_NONE</code> room reserved so the Wasm heap can grow up to its 32-bit
                  maximum without moving <code>R15</code>.
                </li>
                <li>
                  <strong>Purple (<code>[4 GiB .. 6 GiB)</code>):</strong> The 2 GiB trailing guard
                  region. Why exactly 2 GiB? Because an x86-64 load instruction adds a dynamic
                  unsigned 32-bit index (max <code>4 GiB - 1</code>) plus a signed 32-bit constant
                  offset <code>disp32</code> (max <code>+2 GiB - 1</code>). Their sum can never
                  exceed <code>6 GiB</code>—so an out-of-bounds access always hits{' '}
                  <code>PROT_NONE</code>!
                </li>
              </ul>
              <p>
                Wasmtime only elides the software bounds check when{' '}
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
            <>
              <p>
                Use this four-preset simulator to test your intuition across the entire chapter.
                For each preset, read the prompt, lock in your prediction at{' '}
                <strong>0. Predict</strong>, and then click <strong>Next</strong> through all four
                stages:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (MLIR Lowering):</strong> Watch how <code>linalg</code>{' '}
                  preserves tensor structure before <code>affine</code> tiles it,{' '}
                  <code>scf</code> introduces clean SSA <code>iter_args</code>, and{' '}
                  <code>nvgpu/llvm</code> flattens to Tensor Core PTX.
                </li>
                <li>
                  <strong>Preset 2 (XLA/Inductor Fusion):</strong> Contrast 3 separate eager HBM
                  round-trips against one TorchDynamo-captured, epilogue-fused kernel keeping{' '}
                  <code>T1</code> and <code>T2</code> inside SRAM/registers.
                </li>
                <li>
                  <strong>Preset 3 (Triton Bank Swizzle):</strong> Reproduce the 32-way Bank 0
                  collision on a 128-byte row-major tile, then watch XOR swizzling restore 1-cycle
                  parallel bank access.
                </li>
                <li>
                  <strong>Preset 4 (Wasm Guard Pages):</strong> Watch Cranelift emit a single
                  branchless <code>mov eax, [r15 + rdi + 16]</code>, execute a valid in-bounds load
                  at native speed, and trap an out-of-bounds offset cleanly via{' '}
                  <code>PROT_NONE → SIGSEGV</code>.
                </li>
              </ul>
            </>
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
            <>
              <p>
                Review every option for this final synthesis check:
              </p>
              <ul>
                <li>
                  <strong>Option A (False):</strong> Dynamic array indices come from runtime data,
                  so compilers cannot prove every load is in bounds statically.
                </li>
                <li>
                  <strong>Option B (Correct):</strong> The 4 GiB slot covers every possible 32-bit{' '}
                  <code>RDI</code> index, and the 2 GiB trailing <code>PROT_NONE</code> guard covers
                  the constant <code>offset=16</code>—turning hardware page faults into safe Wasm
                  traps at zero fast-path branch cost.
                </li>
                <li>
                  <strong>Option C (False):</strong> Issuing an OS <code>mprotect</code> syscall
                  before every load would destroy performance by orders of magnitude.
                </li>
                <li>
                  <strong>Option D (False):</strong> Software TLB hashing adds branchy lookup
                  overhead—whereas the hardware CPU MMU already handles virtual-to-physical
                  translation in parallel with every load.
                </li>
              </ul>
              <p>
                Congratulations on completing <strong>Chapter 11</strong> and the full{' '}
                <strong>Compilers</strong> track—from grammars and UTF-8 lexers (Ch 1–2) and SSA
                Dominance Frontiers (Ch 4) to graph-coloring register allocation (Ch 7), e-graphs
                (Ch 9), speculative JITs &amp; GC barriers (Ch 10), and now MLIR, XLA, Triton, and
                WebAssembly sandboxes!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
