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

const grid2Style = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '0.65rem',
} as const;

const cardStyle = {
  minWidth: 0,
  padding: '0.65rem 0.8rem',
} as const;

export function MlirDialectMatrixSvg() {
  const frontends = [
    { label: 'PyTorch / Torch', y: 78 },
    { label: 'JAX / StableHLO', y: 138 },
    { label: 'ONNX / TF Graph', y: 198 },
  ];

  const backends = [
    { label: 'x86 AVX-512', y: 78 },
    { label: 'NVIDIA PTX', y: 138 },
    { label: 'TPU / NPU', y: 198 },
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
            x1="158"
            y1={fe.y + 19}
            x2="228"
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
            x="30"
            y={fe.y}
            width="128"
            height="38"
            rx="7"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <text
            x="94"
            y={fe.y + 23}
            textAnchor="middle"
            fontSize="9.4"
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
            x="230"
            y={be.y}
            width="124"
            height="38"
            rx="7"
            fill="var(--bg-elevated)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <text
            x="292"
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
            fontSize="9.4"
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
            fontSize="9.2"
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
        fontSize="9.6"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Invariant: Every dialect preserves just enough structure for its pass, then lowers progressively
      </text>
    </svg>
  );
}

export function RooflineModelSvg() {
  return (
    <svg
      viewBox="0 0 840 258"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Conceptual log-log Roofline chart showing the sloped memory-bandwidth roof, flat peak-compute roof, ridge point separating memory-bound from compute-bound kernels, and positions of unfused ReLU, fused Bias plus ReLU, and fused MatMul kernels"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="242"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        The Roofline Model (Log-Log Intuition): Why Low Arithmetic Intensity Stalls on HBM
      </text>

      {/* Axes */}
      <line x1="88" y1="194" x2="770" y2="194" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="88" y1="50" x2="88" y2="194" stroke="var(--text-muted)" strokeWidth="1.5" />
      <text x="429" y="232" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
        Arithmetic Intensity I = FLOPs / HBM Byte (log scale: left = memory-heavy, right = compute-heavy)
      </text>
      <text
        x="32"
        y="124"
        textAnchor="middle"
        fontSize="9.8"
        fontWeight="700"
        fill="var(--text-secondary)"
        transform="rotate(-90 32 124)"
      >
        Throughput (FLOP/s)
      </text>

      {/* Memory-bound & compute-bound region shading */}
      <rect x="89" y="52" width="381" height="141" fill="var(--danger-soft)" opacity="0.22" />
      <rect x="470" y="52" width="298" height="141" fill="var(--ok-soft)" opacity="0.25" />

      <text x="275" y="69" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        MEMORY-BOUND (limited by B_HBM × I)
      </text>
      <text x="619" y="69" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        COMPUTE-BOUND (limited by P_peak)
      </text>

      {/* Roofline curve: sloped memory roof -> flat compute roof */}
      <polyline
        points="110,188 470,84 760,84"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Ridge point vertical dashed guide */}
      <line
        x1="470"
        y1="84"
        x2="470"
        y2="194"
        stroke="var(--purple)"
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <circle cx="470" cy="84" r="5" fill="var(--purple)" />
      <rect
        x="408"
        y="196"
        width="124"
        height="16"
        rx="4"
        fill="var(--purple-soft)"
      />
      <text
        x="470"
        y="207.5"
        textAnchor="middle"
        fontSize="8.6"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--purple)"
      >
        Ridge ≈ 295 FLOP/B
      </text>

      {/* Compute ceiling label */}
      <text
        x="754"
        y="76"
        textAnchor="end"
        fontSize="9"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        P_peak (e.g. ~989 TFLOP/s FP16)
      </text>

      {/* Memory slope label */}
      <text
        x="212"
        y="138"
        textAnchor="middle"
        fontSize="8.9"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
        transform="rotate(-16 212 138)"
      >
        Slope = HBM Bandwidth (3.35 TB/s)
      </text>

      {/* Kernel dots */}
      <circle cx="155" cy="175" r="5.5" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="163" y="182" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Unfused Add+ReLU (0.25)
      </text>

      <circle cx="240" cy="150.5" r="5.5" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="249" y="154" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Fused Add+ReLU (0.50)
      </text>

      <circle cx="348" cy="119" r="5.5" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="357" y="123" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Standalone GELU (2.0)
      </text>

      <circle cx="618" cy="84" r="6" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="618" y="106" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fused MatMul + Epilogue (≫ 295)
      </text>
      <text x="618" y="120" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bias + GELU hidden inside registers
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
        'comp-02-ssa-opt (Chapter 4: SSA IR, block parameters & loop optimizations)',
        'comp-08-loop-polyhedral (Chapter 5: Loop Tiling & Polyhedral Affine IR)',
        'comp-03-backend (Chapter 7: Instruction selection & target lowering)',
      ],
      terms: [
        'Multi-Level Intermediate Representation (MLIR)',
        'Dialect',
        'Op (Operation)',
        'Region',
        'Block Arguments',
        'Progressive Lowering',
      ],
      slides: [
        {
          id: 'mlir-opening-primer',
          title: 'On-Ramp Primer: Why AI Compilers Need Multiple Levels of IR',
          subtitle:
            'Plain-English vocabulary before we trace MLIR lowering: every tensor framework and hardware chip speaks a different abstraction level',
          tag: 'Primer · Zero-Jargon Start',
          fragments: 0,
          takeaway:
            'MLIR is a toolkit for hosting multiple domain-specific languages (Dialects) inside one shared SSA representation so compilers optimize step by step instead of throwing away structure too early.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem', background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Core Mental Model: Like Translating Architecture Blueprints Step by Step
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  You would not hand a bricklayer a single flat list of 10 million brick coordinates
                  and ask them to &ldquo;make the kitchen bigger.&rdquo; Compilers face the same
                  problem: if you immediately translate a matrix multiplication into raw scalar CPU
                  loops, you lose the big picture needed for tiling and accelerator instructions.
                  <strong> MLIR</strong> keeps the blueprint at the right zoom level for each pass.
                </p>
              </div>
              <div style={grid2Style}>
                <div className="panel-box" style={cardStyle}>
                  <div className="panel-box-title">N × M Compiler Matrix</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Connecting <em>N</em> AI frameworks (PyTorch, JAX, ONNX) to <em>M</em> chips
                    (CPU, GPU, TPU) with custom one-off bridges costs <code>N × M</code> codebases.
                    Sharing middle layers reduces that to <code>N + M</code>.
                  </p>
                </div>
                <div className="panel-box" style={cardStyle}>
                  <div className="panel-box-title">Dialect &amp; Op (Operation)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    A <strong>Dialect</strong> is a named vocabulary of instructions (e.g.,{' '}
                    <code>linalg</code> for matrices, <code>scf</code> for loops, <code>nvgpu</code>{' '}
                    for NVIDIA GPUs). An <strong>Op</strong> is one instruction inside a dialect,
                    like <code>linalg.matmul</code> or <code>scf.for</code>.
                  </p>
                </div>
                <div className="panel-box" style={cardStyle}>
                  <div className="panel-box-title">Region &amp; Block Argument (Recall Ch 4)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    A <strong>Region</strong> is a list of basic blocks nested inside an Op (such as
                    a loop body). Instead of fragile SSA <code>phi</code> nodes (Chapter 4), blocks
                    declare explicit inputs called <strong>Block Arguments</strong>—like function
                    parameters for loops.
                  </p>
                </div>
                <div className="panel-box" style={cardStyle}>
                  <div className="panel-box-title">Progressive Lowering (Dialect Conversion)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Translating one dialect down to the next lower level only after finishing the
                    optimizations suited to the higher level. You mark high-level ops{' '}
                    <em>illegal</em> and target ops <em>legal</em>, and MLIR rewrites them safely.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to <strong>Chapter 11</strong>—the capstone of our Compilers track! In
                earlier chapters, we compiled scalar languages into a single flat Static Single
                Assignment (SSA) IR (Chapter 4), tiled loops with polyhedral math (Chapter 5), and
                generated machine code (Chapter 7).
              </p>
              <p>
                Modern AI models introduce a fresh challenge: huge multi-dimensional{' '}
                <strong>tensors</strong> targeting wildly diverse hardware (CPUs, GPUs, TPUs, and
                custom NPUs). Read each of the four vocabulary cards above slowly—every term will
                reappear immediately on the next two slides. Notice especially how{' '}
                <strong>Block Arguments</strong> solve the same SSA merge problem as{' '}
                <code>phi</code> instructions from Chapter 4, except they stay valid even when loop
                transformation passes split or reorder basic blocks.
              </p>
            </>
          ),
          terms: ['Dialect', 'Op (Operation)', 'Region', 'Block Arguments', 'Progressive Lowering'],
        },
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
              <div style={grid2Style}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={cardStyle}>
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
                  <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--accent-border)' }}>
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
                Walk through the diagram from left to right. On the <strong>left (red box)</strong>,
                three frontends (PyTorch, JAX, ONNX) each wire a separate, custom bridge to three
                backends (x86 AVX-512 CPU, NVIDIA PTX GPU, TPU/NPU). That gives{' '}
                <code>3 × 3 = 9</code> siloed compilers—and adding a single new AI chip forces you
                to rewrite every frontend bridge from scratch.
              </p>
              <p>
                On the <strong>right (green box)</strong>, every frontend lowers into one shared
                spine of MLIR dialects:
              </p>
              <ul>
                <li>
                  <code>linalg</code> keeps matrix shapes and parallel/reduction axes explicit so
                  the compiler can fuse operations together.
                </li>
                <li>
                  <code>affine</code> introduces linear loop bounds so polyhedral passes (Chapter 5)
                  can tile and reorder loops for cache/SRAM reuse.
                </li>
                <li>
                  <code>scf</code> (Structured Control Flow) lowers affine bounds into clean,
                  nested <code>for</code>/<code>if</code> regions carrying SSA values safely.
                </li>
                <li>
                  <code>nvgpu</code> / <code>llvm</code> finally emit target-specific Tensor Core
                  or CPU instructions, fanning out to all hardware targets.
                </li>
              </ul>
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
                Step through the four rows of the trace above to watch one computation—
                <code>MatMul + ReLU</code>—gradually trade high-level meaning for hardware detail:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (<code>linalg.matmul</code>):</strong> Tensors are pure immutable
                  values (no pointers yet, so zero aliasing ambiguity). There are no explicit loops
                  yet—just metadata saying <code>M</code> and <code>N</code> can run in parallel
                  while <code>K</code> is a sum reduction.
                </li>
                <li>
                  <strong>Step 2 (<code>affine.for</code>):</strong> <em>Bufferization</em>{' '}
                  converts abstract tensors into concrete memory buffers (<code>memref</code>).
                  Because loop bounds stay simple linear expressions, polyhedral tiling cleanly
                  splits the matrix into <code>64×64×32</code> blocks that fit on fast on-chip
                  memory.
                </li>
                <li>
                  <strong>Step 3 (<code>scf.for</code>):</strong> Structured loops pass the
                  running sum using <code>iter_args(%acc)</code>—a <strong>Block Argument</strong>.
                  Unlike LLVM <code>phi</code> nodes (which break whenever you rewire predecessor
                  edges during loop transformations), <code>iter_args</code> keeps SSA local to the
                  loop region.
                </li>
                <li>
                  <strong>Step 4 (<code>nvgpu → llvm</code>):</strong> Only here do we flatten
                  structured loops into raw branches and pointer arithmetic (LLVM{' '}
                  <code>GEP</code> = GetElementPtr), emitting NVIDIA Tensor Core{' '}
                  <code>mma.sync</code> (matrix multiply-accumulate) instructions for PTX.
                </li>
              </ul>
              <Callout kind="production" title="Dialect Conversion & Legality Targets">
                MLIR&apos;s Dialect Conversion driver takes a <code>ConversionTarget</code> (marking{' '}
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
            <>
              <p>
                Pause and verify why each wrong option misses the mark before advancing:
              </p>
              <ul>
                <li>
                  <strong>Option A (False):</strong> LLVM handles floating-point loops natively—its
                  blind spot is recovering <em>multi-dimensional tensor structure</em> after loops
                  are flattened into pointer arithmetic.
                </li>
                <li>
                  <strong>Option B (False):</strong> MLIR is a compiler infrastructure, not an
                  interpreter; high-level dialects like <code>linalg</code> are lowered ahead-of-time
                  or JIT-compiled all the way down to machine code.
                </li>
                <li>
                  <strong>Option C (Correct):</strong> Going straight to LLVM destroys the tensor
                  shapes, parallel/reduction axes, and affine loop bounds that tiling, fusion, and
                  Tensor Core lowering rely on.
                </li>
                <li>
                  <strong>Option D (False):</strong> LLVM IR is famously SSA-based and already has
                  vector types; what it lacks is polyhedral matrix semantics and nested Regions.
                </li>
              </ul>
              <p>
                Next, Section 11.1.2 answers the hardware question behind AI compilers: <em>which</em>{' '}
                transformations actually make GPU models faster?
              </p>
            </>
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
      prerequisites: [
        'Section 11.1.1 (MLIR Dialects)',
        'GPU memory hierarchy (HBM vs. SRAM) & Roofline concepts are introduced inline below',
      ],
      terms: [
        'High-Bandwidth Memory (HBM)',
        'Static Random-Access Memory (SRAM)',
        'Roofline Arithmetic Intensity',
        'Memory-Bound vs. Compute-Bound',
        'Operator Fusion',
        'TorchDynamo / TorchInductor / XLA',
      ],
      slides: [
        {
          id: 'fusion-hardware-primer',
          title: 'On-Ramp Primer: GPU Memory, Roofline Physics & Fusion Tools',
          subtitle:
            'Self-contained primer defining HBM vs. on-chip SRAM, the Roofline model, Arithmetic Intensity, TorchDynamo, TorchInductor, and XLA (HLO)',
          tag: 'Primer · Hardware & Stack',
          fragments: 0,
          takeaway:
            'Moving bytes between off-chip HBM and on-chip SRAM dominates modern AI runtime; compilers fuse consecutive operations so intermediate results never leave fast on-chip memory.',
          visual: (
            <div style={grid2Style}>
              <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  HBM vs. On-Chip SRAM &amp; Registers
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>HBM (High-Bandwidth Memory):</strong> Large off-chip GPU RAM (e.g., 80 GB)
                  that holds model weights and tensors, moving data at ~2–3.35 TB/s.{' '}
                  <strong>SRAM / Shared Memory &amp; Registers:</strong> Tiny scratchpads living
                  directly on the compute chip (kilobytes per core), roughly an order of magnitude
                  faster (~19+ TB/s aggregate).
                </p>
              </div>
              <div className="panel-box" style={cardStyle}>
                <div className="panel-box-title">Roofline Model &amp; Arithmetic Intensity</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  The <strong>Roofline Model</strong> plots max attainable speed against{' '}
                  <strong>Arithmetic Intensity</strong> (<code>FLOPs ÷ HBM bytes</code>). Left of
                  the knee (ridge point) you are <strong>Memory-Bound</strong> (compute sits idle
                  waiting for HBM); right of it you are <strong>Compute-Bound</strong> (running near
                  peak math speed).
                </p>
              </div>
              <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Operator Fusion &amp; Epilogue Fusion
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Operator Fusion</strong> combines back-to-back GPU kernels into one kernel
                  so intermediate arrays stay in registers/SRAM instead of writing to HBM and
                  re-reading. <strong>Epilogue Fusion</strong> tacks small operations (Bias, ReLU,
                  GELU) onto the tail of a big matrix multiply while its tile is still hot on-chip.
                </p>
              </div>
              <div className="panel-box" style={cardStyle}>
                <div className="panel-box-title">TorchDynamo, TorchInductor &amp; XLA (HLO)</div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>TorchDynamo</strong> intercepts Python bytecode to capture a static{' '}
                  <code>FX</code> computation graph. <strong>TorchInductor</strong> fuses that graph
                  into fast GPU/CPU code. <strong>XLA (Accelerated Linear Algebra)</strong> does the
                  same for JAX/TensorFlow using its <strong>HLO</strong> (High-Level Optimizer) IR.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                No separate Computer Architecture course is needed for the rest of this chapter—this
                single slide supplies every hardware idea you need:
              </p>
              <ul>
                <li>
                  Think of <strong>HBM</strong> as a massive warehouse across the street and{' '}
                  <strong>on-chip SRAM / registers</strong> as your workbench. Math units are
                  blazingly fast, so running back and forth to the warehouse after every single
                  addition wastes almost all your time walking.
                </li>
                <li>
                  <strong>Arithmetic Intensity</strong> simply measures how much useful math you
                  perform per byte hauled across the street from HBM. Low intensity means{' '}
                  <strong>memory-bound</strong>; high intensity means <strong>compute-bound</strong>.
                </li>
                <li>
                  <strong>TorchDynamo + TorchInductor</strong> (PyTorch 2) and{' '}
                  <strong>XLA HLO</strong> (JAX/TensorFlow) are production compilers built around
                  one obsession: fusing adjacent steps together so intermediate tensors stay on your
                  workbench.
                </li>
              </ul>
            </>
          ),
          terms: [
            'High-Bandwidth Memory (HBM)',
            'Static Random-Access Memory (SRAM)',
            'Memory-Bound vs. Compute-Bound',
            'Operator Fusion',
          ],
        },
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RooflineModelSvg />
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
            </div>
          ),
          notes: (
            <>
              <p>
                First read the <strong>Roofline chart</strong> from left to right. The blue line
                has two segments: a sloped ramp (<code>B_HBM × I</code>) where HBM memory bandwidth
                caps your speed, and a flat ceiling (<code>P_peak</code>) where raw math throughput
                caps your speed. The corner where they meet is the <strong>ridge point</strong> (
                <code>I_ridge = P_peak / B_HBM</code>):
              </p>
              <ul>
                <li>
                  For an H100-class GPU (<code>P_peak ≈ 989 TFLOP/s</code> FP16 dense,{' '}
                  <code>B_HBM ≈ 3.35 TB/s</code>), divide those two numbers to get{' '}
                  <code>I_ridge ≈ 295 FLOP/Byte</code>. Notice the units: TFLOP/s divided by TB/s
                  cancels both tera (10¹²) and seconds!
                </li>
                <li>
                  Now click through each step of the <strong>Derivation</strong> below the chart.
                  In <code>I_GELU</code>, <code>N</code> is the number of FP16 elements in the
                  tensor. Each element takes roughly <code>8</code> floating-point ops to evaluate
                  GELU, and occupies <code>2</code> bytes—so reading it in and writing it back out
                  transfers <code>4N</code> bytes. That gives{' '}
                  <code>8N / 4N = 2.0 FLOP/Byte</code>, which sits over 100× to the left of the
                  ridge point!
                </li>
              </ul>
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
          id: 'worked-example-relu-fusion',
          title: 'Worked Example: Unfused vs. Fused y = ReLU(x + b)',
          subtitle:
            'Computing exact HBM bytes and Arithmetic Intensity (FLOP/byte) when fusing two simple elementwise kernels drops HBM traffic from 2 round-trips to 1',
          tag: 'Worked Example · Exact Numbers',
          fragments: 0,
          takeaway:
            'Fusing y = ReLU(x + b) executes the exact same 2N FLOPs but cuts HBM traffic in half (8N → 4N bytes), doubling Arithmetic Intensity from 0.25 to 0.50 FLOP/byte.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={grid2Style}>
                <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Unfused (2 Kernels · 2 HBM Round-Trips)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Kernel 1 (<code>t = x + b</code>):</strong> reads <code>x</code> (32 MiB)
                    &rarr; writes temp <code>t</code> (32 MiB) = <strong>64 MiB</strong>.<br />
                    <strong>Kernel 2 (<code>y = ReLU(t)</code>):</strong> re-reads <code>t</code>{' '}
                    (32 MiB) &rarr; writes <code>y</code> (32 MiB) = <strong>64 MiB</strong>.<br />
                    <strong>Total HBM: 128 MiB</strong> (<code>8N</code> bytes)
                  </p>
                </div>
                <div className="panel-box" style={{ ...cardStyle, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Fused (1 Kernel · 1 HBM Round-Trip)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Single Kernel:</strong> reads <code>x</code> (32 MiB), computes{' '}
                    <code>t = x + b</code> and <code>y = max(t, 0)</code> <em>in registers</em>,
                    writes <code>y</code> (32 MiB) = <strong>64 MiB</strong>.<br />
                    Intermediate tensor <code>t</code> never touches HBM!<br />
                    <strong>Total HBM: 64 MiB</strong> (<code>4N</code> bytes)
                  </p>
                </div>
              </div>
              <Derivation
                title="Exact FLOP/Byte Calculation (4096×4096 FP16 Tensor, Broadcast Bias b[4096])"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Tensor Size & Total FLOPs (Same for Both!)',
                    tex: 'N = 4096 \\times 4096 = 16{,}777{,}216 \\text{ elems}, \\quad 2\\text{ B/elem} \\implies 32\\text{ MiB}; \\quad \\text{FLOPs} = 2N = 33.6\\text{ MFLOPs}',
                    note: '1 add (x + b) + 1 max/compare (ReLU) = 2 FLOPs per element. Row-broadcast bias b (4096 × 2 B = 8 KiB) fits in cache and is negligible (0.02% of 32 MiB).',
                  },
                  {
                    label: 'Unfused Arithmetic Intensity (2 HBM Round-Trips)',
                    tex: 'I_{\\text{unfused}} = \\frac{2N\\text{ FLOPs}}{8N\\text{ Bytes (128 MiB)}} = 0.25\\text{ FLOP/Byte}',
                    note: 'Temp tensor t costs an unnecessary 32 MiB write + 32 MiB read = 64 MiB of wasted off-chip traffic.',
                  },
                  {
                    label: 'Fused Arithmetic Intensity (1 HBM Round-Trip)',
                    tex: 'I_{\\text{fused}} = \\frac{2N\\text{ FLOPs}}{4N\\text{ Bytes (64 MiB)}} = 0.50\\text{ FLOP/Byte}',
                    note: 'Exact 2× jump in Arithmetic Intensity and 2× reduction in HBM bytes → ~2× speedup when memory-bound!',
                  },
                  {
                    label: 'Why Epilogue Fusion Onto MatMul Goes Even Further',
                    tex: '0.50\\text{ FLOP/Byte} \\ll I_{\\text{ridge}} \\approx 295\\text{ FLOP/Byte}',
                    note: 'Even fused, Add+ReLU alone is still memory-bound—which is why fusing it into the end of a heavy MatMul (epilogue fusion) eliminates even the 64 MiB read+write of x and y!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                This tiny worked example makes the Roofline math concrete. Notice every single
                number before you move on:
              </p>
              <ul>
                <li>
                  Our input <code>x</code> is a <code>4096 × 4096</code> FP16 matrix. Each FP16
                  number takes <code>2</code> bytes, so{' '}
                  <code>N = 16,777,216</code> elements × <code>2</code> bytes ={' '}
                  <code>33,554,432</code> bytes = <strong>32 MiB</strong>.
                </li>
                <li>
                  Each element undergoes two scalar operations: <code>x + b</code> (1 FLOP) and{' '}
                  <code>max(t, 0)</code> (1 FLOP), totaling <code>2N</code> FLOPs. Fusion does{' '}
                  <strong>not</strong> reduce the number of FLOPs!
                </li>
                <li>
                  The row-broadcast bias vector <code>b</code> has only <code>4096</code> elements
                  (<code>8 KiB</code>), which loads once into GPU cache and is reused across all
                  4,096 rows—so even including it literally adds just <code>0.008 MiB</code> (leaving
                  the 2× ratio unchanged).
                </li>
                <li>
                  In the <strong>unfused</strong> version, Kernel 1 writes intermediate{' '}
                  <code>t</code> (32 MiB) out to HBM and Kernel 2 immediately reads <code>t</code>{' '}
                  (32 MiB) back in. In the <strong>fused</strong> version, <code>t</code> stays
                  inside a thread register, cutting HBM traffic from <code>128 MiB</code> to{' '}
                  <code>64 MiB</code> and doubling Arithmetic Intensity from{' '}
                  <code>0.25</code> to <code>0.50 FLOP/Byte</code>.
                </li>
              </ul>
              <p>
                Keep Step 4 in mind too: even <code>0.50 FLOP/Byte</code> is still far below the
                H100&apos;s ridge point (<code>295 FLOP/Byte</code>). So the ultimate win is fusing{' '}
                <code>Add + ReLU</code> directly onto the end of the <code>MatMul</code> that
                produced <code>x</code>—so <code>x</code> itself never touches HBM either!
              </p>
            </>
          ),
          terms: ['Roofline Arithmetic Intensity', 'Operator Fusion'],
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
                Read the sequence diagram left to right to follow a single Python function wrapped
                in <code>@torch.compile</code> from its first call to fused GPU execution:
              </p>
              <ol>
                <li>
                  <strong>PEP 523 frame hook:</strong> CPython allows extensions to intercept Python
                  bytecode right before a function runs. TorchDynamo steps in without requiring you
                  to rewrite your model.
                </li>
                <li>
                  <strong>Guarded FX graph:</strong> Dynamo symbolically walks the bytecode and
                  records tensor ops into a clean <code>torch.fx</code> graph. Because Python is
                  dynamic, it attaches lightweight <em>guards</em> (checking shape, dtype, and
                  device). If it hits untraceable Python side effects, it inserts a clean{' '}
                  <em>graph break</em> and falls back to normal Python just for that line.
                </li>
                <li>
                  <strong>AOTAutograd:</strong> Traces both the forward and backward (gradient)
                  passes ahead of time and decomposes thousands of PyTorch operators into ~250 core
                  ATen primitives so the fusion engine has a small, uniform vocabulary.
                </li>
                <li>
                  <strong>Fusion engine (Inductor or XLA HLO):</strong> Plans which consecutive ops
                  can stay inside SRAM/registers together—folding constants, merging reductions, and
                  fusing epilogues.
                </li>
                <li>
                  <strong>Codegen:</strong> TorchInductor emits blocked <strong>Triton</strong>{' '}
                  GPU kernels (Topic 11.2.1) or OpenMP C++ on CPU, cached behind the Dynamo guards
                  for future calls.
                </li>
              </ol>
              <Callout kind="production" title="XLA HLO vs. TorchInductor Loop-Level IR">
                Both <strong>Google XLA</strong> (used by JAX/TensorFlow via High-Level Optimizer,
                HLO) and <strong>TorchInductor</strong> perform algebraic simplification (e.g.,
                canceling redundant transposes) and producer-consumer fusion—XLA lowering via
                MLIR/LLVM while TorchInductor emits blocked <strong>Triton</strong> kernels
                directly. Inspect graph breaks and emitted Triton code via{' '}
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
          terms: ['TorchDynamo / TorchInductor / XLA', 'Operator Fusion'],
        },
        {
          id: 'operator-fusion-hbm-vs-sram',
          title: 'Operator Fusion: Epilogue Fusion & Polyhedral Loop Tiling',
          subtitle:
            'Quantifying HBM traffic for 4096×4096 FP16 MatMul + Bias + Gaussian Error Linear Unit (GELU) + Residual Add',
          tag: 'Mechanism · Bandwidth Savings',
          fragments: 0,
          takeaway:
            'Fusing pointwise and reduction consumers into a producer tile epilogue cuts HBM memory traffic by >2.5× and turns memory-bound layers compute-bound.',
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
            <>
              <p>
                Verify every bar in the chart above by counting the <code>32 MiB</code> tensor
                transfers (assuming the tiny 8 KiB bias vector is cached):
              </p>
              <ul>
                <li>
                  <strong>PyTorch Eager (320 MiB, 4 kernels):</strong> MatMul reads{' '}
                  <code>X, W</code> and writes <code>T1</code> (3×32 = 96 MiB). Bias reads{' '}
                  <code>T1</code> and writes <code>T2</code> (64 MiB). GELU reads <code>T2</code>{' '}
                  and writes <code>T3</code> (64 MiB). Residual Add reads <code>T3, Res</code> and
                  writes <code>Y</code> (96 MiB). Total: <code>96 + 64 + 64 + 96 = 320 MiB</code>!
                </li>
                <li>
                  <strong>Pointwise-Only Fusion (192 MiB, 2 kernels):</strong> Merging{' '}
                  <code>Bias + GELU + Add</code> removes <code>T2</code> and <code>T3</code>, saving
                  128 MiB—yet <code>MatMul</code> still writes <code>T1</code> (96 MiB) and Kernel 2
                  reads <code>T1, Res</code> and writes <code>Y</code> (96 MiB).
                </li>
                <li>
                  <strong>Epilogue Fusion (128 MiB, 1 kernel):</strong> Keeping the MatMul tile in
                  registers eliminates <code>T1</code> as well, reading <code>X, W, Res</code> once
                  and writing <code>Y</code> once—hitting the theoretical minimum of{' '}
                  <code>128 MiB</code>!
                </li>
              </ul>
              <p>
                Watch the Pitfall Callout carefully: fusion is a trade-off, not &ldquo;fuse
                everything blindly.&rdquo; If too many intermediate values live in registers at once,
                the GPU spills them back into slow HBM-backed local memory. On NVIDIA GPUs, verify
                fused shared-memory kernels avoid bank conflicts using Nsight Compute:{' '}
                <code>
                  ncu --metrics l1tex__data_bank_conflicts_pipe_lsu_mem_shared_op_ld.sum python
                  app.py
                </code>
                .
              </p>
            </>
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
            <>
              <p>
                Review each option to lock in the core Roofline intuition:
              </p>
              <ul>
                <li>
                  <strong>Option A (Correct):</strong> Total FLOPs stay identical; the 2.4× speedup
                  comes from slashing HBM traffic (the denominator of Arithmetic Intensity) by
                  keeping intermediate tensors on-chip in registers and SRAM.
                </li>
                <li>
                  <strong>Option B (False):</strong> Fusion does not simplify matrix multiply math;
                  it removes redundant memory reads and writes between kernels.
                </li>
                <li>
                  <strong>Option C (False):</strong> During a forward pass, tensors already live in
                  GPU HBM—PCIe is not even on the hot path here.
                </li>
                <li>
                  <strong>Option D (False):</strong> Tensor Cores stay specialized for matrix
                  multiply-accumulate, while fused elementwise ops run on floating-point vector
                  units.
                </li>
              </ul>
              <p>
                Fusing kernels inside SRAM is the goal—but writing custom fused CUDA kernels by hand
                requires tedious thread-level synchronization and shared-memory bank tuning.{' '}
                <strong>Topic 11.2</strong> shows how <strong>Triton</strong> automates tile
                programming and how <strong>WebAssembly / Cranelift</strong> sandboxes compiled code
                safely.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
