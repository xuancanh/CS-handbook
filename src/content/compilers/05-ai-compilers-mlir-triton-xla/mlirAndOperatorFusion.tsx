import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

export function MlirDialectMatrixSvg() {
  const frontends = [
    { label: 'PyTorch / Torch-MLIR', y: 78 },
    { label: 'JAX / StableHLO', y: 138 },
    { label: 'ONNX / TensorFlow', y: 198 },
  ];

  const backends = [
    { label: 'x86 AVX-512 CPU', y: 78 },
    { label: 'NVIDIA GPU (PTX)', y: 138 },
    { label: 'TPU / Custom NPU', y: 198 },
  ];

  const dialects = [
    { label: 'linalg', sub: 'Tensor + Map', y: 72, tone: 'accent' as const },
    { label: 'affine', sub: 'Polyhedral Tile', y: 126, tone: 'purple' as const },
    { label: 'scf', sub: 'Structured Loop', y: 180, tone: 'teal' as const },
    { label: 'nvgpu / llvm', sub: 'Target SSA / PTX', y: 234, tone: 'ok' as const },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 840 335"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of N by M point-to-point compiler lowering explosion versus Multi-Level Intermediate Representation (MLIR) N plus M progressive dialect lowering through linalg, affine, scf, and nvgpu or llvm"
    >
      <defs>
        <marker
          id="comp5-mlir-arr"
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
          id="comp5-mlir-warn-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="comp5-mlir-ok-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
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

      {/* Left Side: N x M Explosion */}
      <rect
        x="20"
        y="22"
        width="344"
        height="268"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--danger-border)"
        strokeWidth="1.4"
      />
      <text x="192" y="44" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Without MLIR: N × M Lowering Explosion
      </text>

      {frontends.map((fe) =>
        backends.map((be, bi) => (
          <line
            key={`${fe.label}-${be.label}`}
            x1="148"
            y1={fe.y + 19}
            x2="236"
            y2={be.y + 19}
            stroke={bi === 1 ? 'var(--danger)' : 'var(--text-muted)'}
            strokeWidth="1.3"
            strokeDasharray={bi === 1 ? undefined : '4 3'}
            opacity="0.7"
            markerEnd={bi === 1 ? 'url(#comp5-mlir-warn-arr)' : 'url(#comp5-mlir-arr)'}
          />
        ))
      )}

      {frontends.map((fe) => (
        <g key={fe.label}>
          <rect
            x="32"
            y={fe.y}
            width="116"
            height="38"
            rx="7"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <text
            x="90"
            y={fe.y + 23}
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {fe.label}
          </text>
        </g>
      ))}

      {backends.map((be) => (
        <g key={be.label}>
          <rect
            x="238"
            y={be.y}
            width="114"
            height="38"
            rx="7"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <text
            x="295"
            y={be.y + 23}
            textAnchor="middle"
            fontSize="9.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {be.label}
          </text>
        </g>
      ))}

      <rect
        x="38"
        y="250"
        width="308"
        height="26"
        rx="6"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
      />
      <text
        x="192"
        y="267"
        textAnchor="middle"
        fontSize="9.4"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--danger)"
      >
        3 frontends × 3 targets = 9 siloed bridges!
      </text>

      {/* Right Side: MLIR N + M Progressive Lowering */}
      <rect
        x="380"
        y="22"
        width="440"
        height="268"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--ok-border)"
        strokeWidth="1.4"
      />
      <text x="600" y="44" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        MLIR: N + M Progressive Dialect Lowering
      </text>

      {/* Left Frontends -> linalg */}
      {frontends.map((fe) => (
        <g key={`mlir-${fe.label}`}>
          <rect
            x="392"
            y={fe.y}
            width="102"
            height="34"
            rx="6"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
            strokeWidth="1.3"
          />
          <text
            x="443"
            y={fe.y + 21}
            textAnchor="middle"
            fontSize="9.1"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {fe.label.split(' ')[0]}
          </text>
          <line
            x1="494"
            y1={fe.y + 17}
            x2="528"
            y2="91"
            stroke="var(--accent)"
            strokeWidth="1.5"
            markerEnd="url(#comp5-mlir-arr)"
          />
        </g>
      ))}

      {/* Dialect Spine */}
      {dialects.map((d, idx) => {
        const p = palette[d.tone];
        return (
          <g key={d.label}>
            <rect
              x="530"
              y={d.y}
              width="136"
              height="38"
              rx="7"
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1.6"
            />
            <text
              x="598"
              y={d.y + 16}
              textAnchor="middle"
              fontSize="10.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {d.label}
            </text>
            <text
              x="598"
              y={d.y + 30}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              fill={p.stroke}
            >
              {d.sub}
            </text>
            {idx < dialects.length - 1 && (
              <line
                x1="598"
                y1={d.y + 38}
                x2="598"
                y2={dialects[idx + 1].y - 2}
                stroke="var(--ok)"
                strokeWidth="1.7"
                markerEnd="url(#comp5-mlir-ok-arr)"
              />
            )}
          </g>
        );
      })}

      {/* nvgpu/llvm -> Backends */}
      {backends.map((be) => (
        <g key={`mlir-be-${be.label}`}>
          <line
            x1="666"
            y1="253"
            x2="700"
            y2={be.y + 17}
            stroke="var(--ok)"
            strokeWidth="1.5"
            markerEnd="url(#comp5-mlir-ok-arr)"
          />
          <rect
            x="702"
            y={be.y}
            width="106"
            height="34"
            rx="6"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
            strokeWidth="1.3"
          />
          <text
            x="755"
            y={be.y + 21}
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {be.label}
          </text>
        </g>
      ))}

      <text
        x="420"
        y="311"
        textAnchor="middle"
        fontSize="9.8"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Invariant: Every dialect preserves just enough structure for its pass, then lowers progressively
      </text>
    </svg>
  );
}

export const mlirAndOperatorFusionTopic: Topic = {
  id: 'comp-05-mlir-and-fusion',
  number: '11.1',
  title: 'MLIR Dialects, Tensor Graphs & Operator Fusion',
  summary:
    'Solving the N x M compiler matrix via Multi-Level Intermediate Representation (MLIR) dialects, TorchDynamo FX graph capture, and Roofline-driven operator fusion in SRAM.',
  status: 'ready',
  sections: [
    {
      id: 'comp-05-mlir-dialects',
      number: '11.1.1',
      title: 'MLIR & Progressive Dialect Lowering',
      depth: 'concept',
      summary:
        'Why a single flat Low Level Virtual Machine (LLVM) IR cannot optimize tensors, and how MLIR extensible dialects lower progressively from linalg through affine and Structured Control Flow (scf) to target hardware.',
      prerequisites: [
        'comp-02-ssa-opt (Chapter 4: SSA IR & loop optimizations)',
        'comp-08-loop-polyhedral (Chapter 5: Loop Tiling & Polyhedral Affine IR)',
        'comp-03-backend (Chapter 7: Instruction selection & target lowering)',
      ],
      terms: [
        'Multi-Level Intermediate Representation (MLIR)',
        'Dialect',
        'Progressive Lowering',
        'Block Arguments',
        'Region',
      ],
      slides: [
        {
          id: 'mlir-n-times-m-problem',
          title: 'The N × M Compiler Matrix & Multi-Level Intermediate Representation (MLIR)',
          subtitle:
            'Replacing N×M siloed bridges between Artificial Intelligence (AI) frameworks and Central Processing Unit (CPU), Graphics Processing Unit (GPU, Parallel Thread Execution PTX), Tensor Processing Unit (TPU), and Neural Processing Unit (NPU) targets with extensible Dialects',
          tag: 'Concept · Dialect Architecture',
          fragments: 2,
          takeaway:
            'MLIR lets one Intermediate Representation (IR) host multiple abstraction levels (linalg, affine, scf, nvgpu, llvm) simultaneously so compilers reuse passes instead of rebuilding N×M bridges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MlirDialectMatrixSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Flat LLVM IR Fails AI</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Standard Low Level Virtual Machine (LLVM) IR flattens matrix multiplications
                      into scalar pointer loops too early. Once tensor shapes and iteration domains
                      disappear into raw branches, polyhedral tiling and Tensor Core lowering become
                      nearly impossible to recover.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Progressive Lowering (N + M)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Instead of jumping straight to machine instructions, MLIR lowers{' '}
                      <code>linalg</code> &rarr; <code>affine</code> &rarr; Structured Control Flow
                      (<code>scf</code>) &rarr; NVIDIA GPU (<code>nvgpu</code>) / <code>llvm</code>.
                      Each dialect runs the exact transformations suited to its abstraction level.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before MLIR, PyTorch, TensorFlow, JAX, and Julia each maintained private tensor IRs
                and separate backends for x86 CPUs, NVIDIA GPUs, and custom accelerators—creating an
                unsustainable <strong>N × M maintenance matrix</strong>.
              </p>
              <Callout kind="invariant" title="Single SSA Substrate, Open Vocabulary">
                MLIR does not hardcode a fixed opcode table. Operations, types, and attributes live
                inside modular namespaces called <strong>Dialects</strong>, allowing high-level
                tensor ops and low-level GPU instructions to coexist in the same module during
                partial lowering.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'MLIR: Scaling Compiler Infrastructure for Domain Specific Computation',
              authors: 'Lattner, C., Amini, M., Bondhugula, U., Cohen, A., Davis, A., Pienaar, J., Riddle, R., Shpeisman, T., Vasilache, N., & Zinenko, O.',
              venue: 'IEEE/ACM International Symposium on Code Generation and Optimization (CGO), pp. 2–14',
              year: 2021,
              note: 'Introduces MLIR regions, dialects, progressive lowering, and declarative rewrite infrastructure.',
            },
          ],
          terms: ['Multi-Level Intermediate Representation (MLIR)', 'Dialect', 'Progressive Lowering'],
        },
        {
          id: 'mlir-regions-block-args-lowering',
          title: 'Progressive Lowering: Regions, Block Arguments & Dialect Legalization',
          subtitle:
            'Tracing a Matrix Multiply (MatMul) + Rectified Linear Unit (ReLU) across Static Single Assignment (SSA) regions, loop-carried iter_args, and Parallel Thread Execution (PTX) without Control-Flow Graph (CFG) φ-node surgery',
          tag: 'Concept · IR Mechanics',
          fragments: 0,
          takeaway:
            'MLIR operations own nested Regions and pass values via Block Arguments (like scf.for iter_args), keeping Static Single Assignment (SSA) intact across loop tiling and vectorization.',
          visual: (
            <StateTrace
              title="Progressive MLIR Lowering Trace: MatMul + ReLU"
              columns={['Dialect / Pass', 'Active IR Construct', 'Preserved Invariant']}
              steps={[
                {
                  label: 'linalg.matmul',
                  summary:
                    'High-level structured tensor op captures parallel (M, N) and reduction (K) iterators explicitly.',
                  state: {
                    Dialect: 'linalg (tensor<?x?xf16>)',
                    ControlFlow: 'Implicit affine indexing maps (no loops yet)',
                    SSAForm: 'Value-semantic tensors (no aliasing)',
                    TargetOpt: 'Fuses MatMul + ReLU producer-consumer DAG',
                  },
                },
                {
                  label: 'affine.for',
                  summary:
                    'Bufferization assigns memory regions (memref) and polyhedral tiling splits loops into 64x64x32 blocks.',
                  state: {
                    Dialect: 'affine + memref',
                    ControlFlow: 'Nested affine.for with linear bounds',
                    SSAForm: 'Region-isolated loops; easy dependence check',
                    TargetOpt: 'Loop tiling & skewing for on-chip SRAM reuse',
                  },
                },
                {
                  label: 'scf.for',
                  summary:
                    'Structured Control Flow (scf) lowers affine bounds and carries accumulators via SSA block arguments.',
                  status: 'ok',
                  state: {
                    Dialect: 'scf + vector<16x16xf16>',
                    ControlFlow: 'scf.for %k = %c0 to %K iter_args(%acc)',
                    SSAForm: 'Block args replace fragile CFG phi-nodes',
                    TargetOpt: 'Software pipelining & unroll-and-jam',
                  },
                },
                {
                  label: 'nvgpu -> llvm',
                  summary:
                    'Conversion target marks scf/vector illegal and legalizes to nvgpu.mma.sync + LLVM basic blocks.',
                  status: 'ok',
                  state: {
                    Dialect: 'nvgpu -> nvvm -> llvm (PTX)',
                    ControlFlow: 'Flat LLVM CFG branches + pointer GEP',
                    SSAForm: 'Standard LLVM SSA registers & intrinsics',
                    TargetOpt: 'Tensor Core warp-level MMA machine instructions',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why MLIR uses <strong>Regions</strong> (nested lists of blocks owned by an op
                like <code>scf.for</code>) and <strong>Block Arguments</strong> instead of LLVM
                <code>phi</code> instructions. A <code>phi</code> node hardcodes predecessor basic
                blocks, so transforming a loop breaks every incoming edge.
              </p>
              <Callout kind="production" title="Dialect Conversion & Legality Targets">
                MLIR&apos;s Dialect Conversion driver takes a <code>ConversionTarget</code> (marking
                <code>linalg</code> illegal and <code>scf</code> legal) plus rewrite patterns,
                automatically threading type conversions (<code>tensor</code> &rarr;{' '}
                <code>memref</code>) across region boundaries.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Practical Automatic Polyhedral Parallelizer and Locality Optimizer',
              authors: 'Bondhugula, U., Hartono, A., Ramanujam, J., & Sadayappan, P.',
              venue: 'ACM SIGPLAN PLDI, pp. 101–113',
              year: 2008,
              note: 'Foundation for affine polyhedral loop tiling, fusion, and skewing transformations.',
            },
          ],
          terms: ['Block Arguments', 'Region', 'Static Single Assignment (SSA)'],
        },
        {
          id: 'check-mlir-progressive-lowering',
          title: 'Diagnostic Check: MLIR Dialects & Progressive Lowering',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.1.1',
          fragments: 0,
          takeaway:
            'Lowering straight to flat LLVM IR discards tensor iteration domains prematurely; MLIR dialects preserve exactly the invariants needed at each optimization stage.',
          visual: (
            <CheckQuestion
              scenario="A compiler engineer proposes skipping MLIR's linalg, affine, and scf dialects and emitting LLVM IR directly from PyTorch FX graphs for both x86 CPUs and NVIDIA GPUs."
              prompt="What fundamental capability is lost if tensor computations bypass intermediate MLIR dialects straight into flat LLVM IR?"
              options={[
                {
                  id: 'a',
                  label: 'LLVM IR rejects floating-point loops unless unrolled by the frontend',
                  detail: 'LLVM natively optimizes scalar loops, though lacking tensor layout info.',
                },
                {
                  id: 'b',
                  label: 'MLIR interprets linalg dialects at runtime without native machine code',
                  detail: 'MLIR compiles ahead-of-time or JIT via progressive dialect conversion.',
                },
                {
                  id: 'c',
                  label: 'Lowering directly destroys high-level tensor & loop invariants prematurely',
                  detail: 'affine/linalg preserve iteration maps needed for tiling before flattening.',
                },
                {
                  id: 'd',
                  label: 'LLVM IR lacks Static Single Assignment registers for multi-core vector ops',
                  detail: 'LLVM IR is SSA-based with vector types; it lacks polyhedral matrix semantics.',
                },
              ]}
              correctId="c"
              explanation="Once a matrix multiplication is lowered into raw LLVM pointer arithmetic and CFG branches, affine dependence bounds and producer-consumer tensor shapes are obscured. Progressive lowering keeps each abstraction intact until its tiling, fusion, and vectorization passes finish."
            />
          ),
          notes: (
            <p>
              With MLIR&apos;s progressive lowering architecture clear, Section 11.1.2 examines the
              hardware physics driving modern AI compilers: the <strong>Roofline Model</strong> and{' '}
              <strong>Operator Fusion</strong> in XLA and PyTorch 2.
            </p>
          ),
        },
      ],
    },
    {
      id: 'comp-05-xla-inductor-fusion',
      number: '11.1.2',
      title: 'XLA, torch.compile & Roofline Operator Fusion',
      depth: 'mechanism',
      summary:
        'Why GPU performance is gated by off-chip High-Bandwidth Memory (HBM) traffic rather than Floating-Point Operations (FLOPs), and how TorchDynamo, TorchInductor, and XLA fuse operators into on-chip Static Random-Access Memory (SRAM).',
      prerequisites: ['Section 11.1.1 (MLIR Dialects)', 'GPU memory hierarchy (HBM vs. on-chip SRAM)'],
      terms: [
        'Roofline Arithmetic Intensity',
        'High-Bandwidth Memory (HBM)',
        'Static Random-Access Memory (SRAM)',
        'Operator Fusion',
        'TorchDynamo / TorchInductor',
      ],
      slides: [
        {
          id: 'roofline-arithmetic-intensity',
          title: 'The Memory Bandwidth Wall & Roofline Arithmetic Intensity',
          subtitle:
            'Deriving why unfused 16-bit Floating-Point (FP16) GPU kernels like Gaussian Error Linear Unit (GELU) stall on off-chip High-Bandwidth Memory (HBM) instead of on-chip Static Random-Access Memory (SRAM)',
          tag: 'Mechanism · Performance Model',
          fragments: 0,
          takeaway:
            'A GPU kernel is memory-bandwidth-bound whenever its Arithmetic Intensity (FLOPs per HBM byte) sits below the hardware ridge point; fusion raises Arithmetic Intensity by eliminating HBM round-trips.',
          visual: (
            <Derivation
              title="Deriving Roofline Fusion Speedup (FLOPs vs. HBM Bytes)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Arithmetic Intensity Definition',
                  tex: 'I = \\frac{\\text{Total FLOPs Executed}}{\\text{Bytes Transferred over HBM}} \\quad [\\text{FLOP/Byte}]',
                  note: 'Only off-chip HBM traffic counts in the denominator; hits in registers or on-chip SRAM are free with respect to the HBM memory bus.',
                },
                {
                  label: 'Roofline Attainable Throughput & Ridge Point',
                  tex: 'P_{\\text{max}}(I) = \\min\\!\\left(P_{\\text{peak}},\\; B_{\\text{HBM}} \\cdot I\\right), \\qquad I_{\\text{ridge}} = \\frac{P_{\\text{peak}}}{B_{\\text{HBM}}}',
                  note: 'On modern Tensor Core GPUs (e.g., ~989 TFLOP/s FP16 dense vs. 3.35 TB/s HBM3), I_ridge ≈ 295 FLOP/Byte.',
                },
                {
                  label: 'Unfused Elementwise Kernels (Memory-Bound Cliff)',
                  tex: 'I_{\\text{GELU}} \\approx \\frac{8N\\text{ FLOPs}}{4N\\text{ Bytes (read + write FP16)}} = 2.0 \\ll I_{\\text{ridge}}',
                  note: 'Running GELU or BiasAdd as a standalone kernel achieves < 1% of peak compute because every element crosses the slow HBM bus twice.',
                },
                {
                  label: 'Fused SRAM Epilogue Eliminates HBM Round-Trips',
                  tex: '\\text{Bytes}_{\\text{fused}} = \\text{Bytes}_{\\text{MatMul}} + 0_{\\text{intermediate}} \\implies T_{\\text{fused}} \\approx T_{\\text{MatMul}}',
                  note: 'Keeping the MatMul tile accumulator inside GPU registers/SRAM lets Bias + GELU execute at register speed before a single final store to HBM.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Modern AI accelerators scaled arithmetic throughput roughly 10× faster than memory
                bandwidth over the last decade. As a result, launching separate kernels for{' '}
                <code>MatMul</code>, <code>BiasAdd</code>, <code>Dropout</code>, and{' '}
                <code>GELU</code> turns the GPU into a wildly expensive memory copier.
              </p>
              <Callout kind="invariant" title="Hardware Physics Drives Compiler Fusion">
                On-chip SRAM / register files deliver an order of magnitude higher bandwidth (~19+
                TB/s aggregate SRAM/L1 vs. ~2–3.35 TB/s HBM). Every compiler pass in XLA and
                TorchInductor exists to keep intermediate tensors inside SRAM.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Roofline: An Insightful Visual Performance Model for Multicore Architectures',
              authors: 'Williams, S., Waterman, A., & Patterson, D.',
              venue: 'Communications of the ACM, 52(4), pp. 65–76',
              year: 2009,
              note: 'Establishes the Arithmetic Intensity ridge point separating memory-bound and compute-bound kernels.',
            },
          ],
          terms: ['Roofline Arithmetic Intensity', 'High-Bandwidth Memory (HBM)', 'Static Random-Access Memory (SRAM)'],
        },
        {
          id: 'torch-compile-dynamo-inductor',
          title: 'Graph Capture & Codegen: TorchDynamo (FX) + TorchInductor & XLA',
          subtitle:
            'How Python Enhancement Proposal (PEP) 523 frame hooks capture Functional Transformations (FX) graphs, Ahead-Of-Time Autograd (AOTAutograd) lowers gradients, and Accelerated Linear Algebra (XLA) / Inductor fuse kernels',
          tag: 'Mechanism · Compilation Pipeline',
          fragments: 0,
          takeaway:
            'TorchDynamo safely extracts guarded FX subgraphs from arbitrary Python bytecode so TorchInductor or XLA High-Level Optimizer (HLO) can fuse loops into native Triton or C++ kernels.',
          visual: (
            <SequenceDiagram
              title="torch.compile End-to-End Compilation Flow"
              actors={[
                { id: 'py', label: 'CPython VM', sublabel: 'PEP 523 Hook' },
                { id: 'dyn', label: 'TorchDynamo', sublabel: 'Bytecode Tracer' },
                { id: 'aot', label: 'AOTAutograd', sublabel: 'Joint Graph' },
                { id: 'ind', label: 'Inductor / XLA', sublabel: 'Fusion Engine' },
                { id: 'gpu', label: 'Triton / PTX', sublabel: 'Fused Kernel' },
              ]}
              steps={[
                {
                  from: 'py',
                  to: 'dyn',
                  label: '1. Intercept Python Frame',
                  detail: 'CPython PEP 523 redirects frame evaluation into TorchDynamo before interpreting opcodes.',
                  cost: '1st call JIT',
                },
                {
                  from: 'dyn',
                  to: 'aot',
                  label: '2. Emit Guarded FX Graph',
                  detail: 'Emits tensor shape/dtype/device guards; falls back cleanly on Python graph breaks.',
                  cost: 'FX IR',
                },
                {
                  from: 'aot',
                  to: 'ind',
                  label: '3. Joint Fwd+Bwd ATen IR',
                  detail: 'AOTAutograd traces autograd ahead-of-time and decomposes ops into ~250 core primitives.',
                  cost: 'SSA DAG',
                },
                {
                  from: 'ind',
                  to: 'ind',
                  label: '4. Fuse & Simplify Loops',
                  detail: 'Inductor loop-level IR (or XLA HLO) folds constants, merges reductions, and plans SRAM epilogues.',
                  cost: 'Zero HBM spill',
                },
                {
                  from: 'ind',
                  to: 'gpu',
                  label: '5. Emit Fused Triton Kernel',
                  detail: 'Generates Python/Triton blocked kernels (or OpenMP C++ on CPU) cached behind Dynamo guards.',
                  cost: 'Native speed',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Early graph compilers forced users to rewrite Python without control flow.{' '}
                <strong>TorchDynamo</strong> flips that model: it inspects CPython bytecode at runtime
                via PEP 523, captures straight-line tensor regions into an <code>FX</code> graph
                guarded by shape/stride checks, and gracefully breaks out to Python only around
                untraceable side effects.
              </p>
              <Callout kind="production" title="XLA HLO vs. TorchInductor Loop-Level IR">
                Both <strong>Google XLA</strong> (used by JAX/TensorFlow via High-Level Optimizer,
                HLO) and <strong>TorchInductor</strong> perform algebraic simplification (e.g.,
                canceling redundant transposes) and producer-consumer fusion—XLA lowering via MLIR/LLVM
                while TorchInductor emits blocked <strong>Triton</strong> kernels directly. Inspect
                graph breaks and emitted Triton code via{' '}
                <code>TORCH_LOGS=&quot;graph_breaks,output_code&quot; python model.py</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PyTorch 2: Faster Machine Learning Through Dynamic Python Bytecode Transformation and Graph Compilation',
              authors: 'Ansel, J., Yang, E., He, H., Gimelshein, N., et al.',
              venue: 'ACM ASPLOS, Vol. 2, pp. 929–947',
              year: 2024,
              note: 'Details TorchDynamo PEP 523 frame capture, AOTAutograd, and TorchInductor Triton codegen.',
            },
          ],
          terms: ['TorchDynamo / TorchInductor', 'Operator Fusion'],
        },
        {
          id: 'operator-fusion-hbm-vs-sram',
          title: 'Operator Fusion: Epilogue Fusion & Polyhedral Loop Tiling',
          subtitle:
            'Quantifying HBM traffic for 4096×4096 FP16 MatMul + Bias + Gaussian Error Linear Unit (GELU) + Residual Add',
          tag: 'Mechanism · Bandwidth Savings',
          fragments: 0,
          takeaway:
            'Fusing pointwise and reduction consumers into a producer tile epilogue cuts HBM memory traffic by >3x and turns memory-bound layers compute-bound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="HBM Bytes Transferred: 4096×4096 FP16 MatMul + Bias + GELU + Residual"
                defaultScale="linear"
                items={[
                  {
                    label: 'PyTorch Eager (4 Unfused Kernels)',
                    sublabel: 'MatMul + Bias + GELU + Add each spill 32 MiB to HBM',
                    value: 320,
                    displayValue: '320 MiB',
                    tone: 'danger',
                  },
                  {
                    label: 'Pointwise-Only Fusion (2 Kernels)',
                    sublabel: 'MatMul still writes T1 (32 MiB); Bias+GELU+Add fused',
                    value: 192,
                    displayValue: '192 MiB',
                    tone: 'warn',
                  },
                  {
                    label: 'MatMul + SRAM Epilogue Fusion (1 Kernel)',
                    sublabel: 'Read X, W, Res + Write Y (128 MiB); Bias+GELU+Add in SRAM',
                    value: 128,
                    displayValue: '128 MiB',
                    tone: 'ok',
                  },
                  {
                    label: 'Information-Theoretic Lower Bound',
                    sublabel: 'Read X, W, Res (3×32 MiB) + Write Y (32 MiB = 128 MiB total)',
                    value: 128,
                    displayValue: '128 MiB',
                    tone: 'accent',
                  },
                ]}
                footnote="Each 4096×4096 FP16 tensor occupies 32 MiB. Eliminating intermediate writes/reads saves 192 MiB per block."
              />
              <Callout kind="pitfall" title="Polyhedral Loop Tiling, Skewing & Register-Spill Hazard">
                To keep working sets inside SRAM for stencils or reductions, compilers apply{' '}
                <strong>Loop Tiling</strong> (partitioning iteration spaces into cache-sized
                blocks) and <strong>Loop Skewing</strong> (tilting dependence vectors so adjacent
                rows execute in parallel waves). However, fusing <em>too many</em> live tensors
                exhausts hardware registers per thread, spilling back to slow local memory in HBM!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Horizontal pointwise fusion (merging <code>Bias + GELU + Add</code>) already removes
              two HBM trips, yet the largest win comes from <strong>epilogue fusion</strong>:
              consuming the <code>MatMul</code> accumulator directly inside registers before it ever
              touches HBM. On NVIDIA GPUs, verify fused shared-memory kernels avoid bank conflicts
              using Nsight Compute:{' '}
              <code>
                ncu --metrics l1tex__data_bank_conflicts_pipe_lsu_mem_shared_op_ld.sum python
                app.py
              </code>
              .
            </p>
          ),
        },
        {
          id: 'check-roofline-operator-fusion',
          title: 'Diagnostic Check: Roofline Intensity & Operator Fusion',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.1.2',
          fragments: 0,
          takeaway:
            'Operator fusion boosts performance not by removing arithmetic operations, but by keeping intermediate tensor tiles in registers/SRAM so off-chip HBM round-trips vanish.',
          visual: (
            <CheckQuestion
              scenario="An engineer uses torch.compile on a Transformer MLP block (Linear -> Bias -> GELU -> Residual Add). Profiling shows total FLOPs did not decrease, yet end-to-end block latency dropped by 2.4x."
              prompt="Why did TorchInductor deliver a 2.4x speedup despite executing the exact same number of floating-point operations?"
              options={[
                {
                  id: 'a',
                  label: 'Eliminates intermediate HBM round-trips by keeping values in SRAM/regs',
                  detail: 'Consumers read outputs straight from on-chip registers before HBM store.',
                },
                {
                  id: 'b',
                  label: 'Decreases total floating-point operations inside the matrix multiply',
                  detail: 'MatMul FLOPs stay fixed; fusion targets memory-bus bytes, not FLOPs.',
                },
                {
                  id: 'c',
                  label: 'Bypassing PCIe buses by storing model weights inside host CPU L3 cache',
                  detail: 'Training/inference tensors already reside in device HBM during execution.',
                },
                {
                  id: 'd',
                  label: 'Converts FP16 tensor cores into integer ALUs for elementwise kernels',
                  detail: 'Elementwise ops run on FP16/FP32 vector units rather than integer ALUs.',
                },
              ]}
              correctId="a"
              explanation="Standalone Bias, GELU, and Residual kernels sit far left of the GPU Roofline ridge point because each kernel reads and writes full tensors across off-chip HBM. Fusing them into the MatMul epilogue keeps intermediates in registers and SRAM, slashing HBM traffic."
            />
          ),
          notes: (
            <p>
              Fusing kernels inside SRAM is the goal—but writing custom fused CUDA kernels by hand
              requires tedious thread-level synchronization and shared-memory bank tuning. Topic 7.2
              shows how <strong>Triton</strong> automates tile programming and how{' '}
              <strong>WebAssembly / Cranelift</strong> sandboxes compiled code safely.
            </p>
          ),
        },
      ],
    },
  ],
};
