import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { AutodiffComputeGraphLab } from './labs/AutodiffComputeGraphLab';

function TensorStrideSvg() {
  const cells = [
    { idx: 0, val: '10', rc: '(0,0)', tone: 'accent' },
    { idx: 1, val: '20', rc: '(0,1)', tone: 'accent' },
    { idx: 2, val: '30', rc: '(0,2)', tone: 'accent' },
    { idx: 3, val: '40', rc: '(1,0)', tone: 'teal' },
    { idx: 4, val: '50', rc: '(1,1)', tone: 'teal' },
    { idx: 5, val: '60', rc: '(1,2)', tone: 'teal' },
  ] as const;

  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="A 2x3 tensor and its 3x2 transpose sharing one contiguous 6-element flat array in RAM via different shape and stride metadata"
    >
      {/* Top: Two views */}
      {/* Original View A */}
      <rect x="20" y="14" width="356" height="114" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="36" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        Original Tensor A (Row-Major)
      </text>
      <text x="36" y="51" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        shape = (2, 3) · strides = (3, 1)
      </text>
      {/* 2x3 grid */}
      {[
        ['10', '20', '30'],
        ['40', '50', '60'],
      ].map((row, r) =>
        row.map((v, c) => (
          <g key={`${r}-${c}`} transform={`translate(${36 + c * 52}, ${62 + r * 28})`}>
            <rect
              x="0"
              y="0"
              width="46"
              height="24"
              rx="4"
              fill={r === 0 ? 'var(--accent-soft)' : 'var(--teal-soft)'}
              stroke={r === 0 ? 'var(--accent-border)' : 'var(--teal-border)'}
            />
            <text x="23" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {v}
            </text>
          </g>
        ))
      )}
      <text x="204" y="80" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        A[1, 2] → offset:
      </text>
      <text x="204" y="97" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1·3 + 2·1 = 5 → 60
      </text>
      <text x="204" y="114" fontSize="10" fill="var(--ok)" fontWeight="600">
        Contiguous in RAM ✓
      </text>

      {/* Transpose View A.T */}
      <rect x="444" y="14" width="356" height="114" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="460" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        A.transpose(0, 1) — O(1) Zero-Copy!
      </text>
      <text x="460" y="51" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        shape = (3, 2) · strides = (1, 3)
      </text>
      {/* 3x2 grid */}
      {[
        ['10', '40'],
        ['20', '50'],
        ['30', '60'],
      ].map((row, r) =>
        row.map((v, c) => (
          <g key={`t-${r}-${c}`} transform={`translate(${460 + c * 52}, ${60 + r * 20})`}>
            <rect
              x="0"
              y="0"
              width="46"
              height="18"
              rx="4"
              fill={c === 0 ? 'var(--accent-soft)' : 'var(--teal-soft)'}
              stroke={c === 0 ? 'var(--accent-border)' : 'var(--teal-border)'}
            />
            <text x="23" y="13" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {v}
            </text>
          </g>
        ))
      )}
      <text x="580" y="79" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        A.T[2, 1] → offset:
      </text>
      <text x="580" y="96" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2·1 + 1·3 = 5 → 60
      </text>
      <text x="580" y="114" fontSize="10" fill="var(--warn)" fontWeight="600">
        Non-contiguous (jumps +3)
      </text>

      {/* Pointers down to shared buffer */}
      <path d="M 198 128 L 198 148 L 395 162" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" />
      <path d="M 622 128 L 622 148 L 425 162" fill="none" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x="295" y="146" width="230" height="19" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Both headers point to SAME data_ptr
      </text>

      {/* Bottom: Flat 1D RAM Buffer */}
      <rect x="20" y="172" width="780" height="82" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="36" y="191" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        FLAT 1D RAM BUFFER (6 float32 numbers × 4 bytes each = 24 bytes at data_ptr = 0x7f00_1000)
      </text>

      {cells.map((cell, i) => (
        <g key={cell.idx} transform={`translate(${36 + i * 126}, 200)`}>
          <rect
            x="0"
            y="0"
            width="116"
            height="44"
            rx="6"
            fill={cell.tone === 'accent' ? 'var(--accent-soft)' : 'var(--teal-soft)'}
            stroke={cell.tone === 'accent' ? 'var(--accent-border)' : 'var(--teal-border)'}
            strokeWidth="1.4"
          />
          <text x="58" y="17" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {cell.val}
          </text>
          <text x="58" y="34" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            idx[{cell.idx}] · A{cell.rc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function GemmWorkedSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked 2 by 3 times 3 by 2 matrix multiplication showing dot product entries and 2MNK floating-point operations"
    >
      {/* Matrix A (2x3) */}
      <rect x="20" y="28" width="194" height="122" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="117" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Input A (M=2 × K=3)
      </text>
      {[
        ['1', '2', '3'],
        ['4', '0', '−1'],
      ].map((row, r) =>
        row.map((v, c) => (
          <g key={`a-${r}-${c}`} transform={`translate(${36 + c * 56}, ${46 + r * 46})`}>
            <rect
              x="0"
              y="0"
              width="48"
              height="36"
              rx="6"
              fill={r === 0 ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
              stroke={r === 0 ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={r === 0 ? '1.8' : '1.2'}
            />
            <text x="24" y="23" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {v}
            </text>
          </g>
        ))
      )}

      {/* Multiply symbol */}
      <text x="242" y="96" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--text-muted)">
        ×
      </text>

      {/* Matrix W (3x2) */}
      <rect x="270" y="16" width="150" height="148" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="345" y="10" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Weights W (K=3 × N=2)
      </text>
      {[
        ['2', '−1'],
        ['0', '3'],
        ['1', '2'],
      ].map((row, r) =>
        row.map((v, c) => (
          <g key={`w-${r}-${c}`} transform={`translate(${290 + c * 58}, ${30 + r * 42})`}>
            <rect
              x="0"
              y="0"
              width="50"
              height="34"
              rx="6"
              fill={c === 0 ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
              stroke={c === 0 ? 'var(--purple)' : 'var(--border-strong)'}
              strokeWidth={c === 0 ? '1.8' : '1.2'}
            />
            <text x="25" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {v}
            </text>
          </g>
        ))
      )}

      {/* Equals symbol */}
      <text x="448" y="96" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--text-muted)">
        =
      </text>

      {/* Matrix C (2x2) */}
      <rect x="476" y="28" width="150" height="122" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="551" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Output C (M=2 × N=2)
      </text>
      {[
        ['5', '11'],
        ['7', '−6'],
      ].map((row, r) =>
        row.map((v, c) => (
          <g key={`c-${r}-${c}`} transform={`translate(${496 + c * 58}, ${46 + r * 46})`}>
            <rect
              x="0"
              y="0"
              width="50"
              height="36"
              rx="6"
              fill={r === 0 && c === 0 ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
              stroke={r === 0 && c === 0 ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={r === 0 && c === 0 ? '2' : '1.2'}
            />
            <text x="25" y="23" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {v}
            </text>
          </g>
        ))
      )}

      {/* Right callout box: exact dot product */}
      <rect x="638" y="28" width="168" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="722" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Worked Dot Products
      </text>
      <text x="722" y="72" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        C[0,0] = 1·2 + 2·0 + 3·1
      </text>
      <text x="722" y="88" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        = 2 + 0 + 3 = 5
      </text>
      <line x1="650" y1="98" x2="794" y2="98" stroke="var(--border)" />
      <text x="722" y="116" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        C[1,1] = 4(−1)+0(3)+(−1)2
      </text>
      <text x="722" y="132" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        = −4 + 0 − 2 = −6
      </text>

      {/* Bottom Formula Strip */}
      <rect x="20" y="176" width="784" height="40" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="412" y="200" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Total Arithmetic Cost: 2 · M · N · K = 2 · 2 · 2 · 3 = 24 FLOPs (K multiplies + K adds per output entry)
      </text>
    </svg>
  );
}

function ForwardDagSvg() {
  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Directed acyclic computation graph decomposing y_hat = ReLU(w*x + b) and squared loss L = (a - y)^2 into elementary nodes"
    >
      <defs>
        <marker id="dag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Inputs */}
      {[
        { label: 'x = 2.0', sub: 'input data', y: 16, stroke: 'var(--border-strong)' },
        { label: 'w = 1.5', sub: 'weight param', y: 70, stroke: 'var(--accent)' },
        { label: 'b = 0.5', sub: 'bias param', y: 124, stroke: 'var(--accent)' },
      ].map((n) => (
        <g key={n.label} transform={`translate(16, ${n.y})`}>
          <rect x="0" y="0" width="112" height="42" rx="7" fill="var(--bg-elevated)" stroke={n.stroke} strokeWidth="1.6" />
          <text x="56" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.label}
          </text>
          <text x="56" y="34" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
            {n.sub}
          </text>
        </g>
      ))}

      {/* Arrows */}
      <line x1="128" y1="37" x2="184" y2="62" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dag-arr)" />
      <line x1="128" y1="91" x2="184" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dag-arr)" />
      <line x1="308" y1="70" x2="354" y2="86" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dag-arr)" />
      <line x1="128" y1="145" x2="354" y2="106" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dag-arr)" />
      <line x1="478" y1="92" x2="522" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dag-arr)" />
      <line x1="646" y1="92" x2="688" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dag-arr)" />

      {/* Node 1: Mul */}
      <g transform="translate(186, 42)">
        <rect x="0" y="0" width="122" height="58" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
        <text x="61" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          Multiply (×)
        </text>
        <text x="61" y="36" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          p = w · x
        </text>
        <text x="61" y="51" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          p = 3.0
        </text>
      </g>

      {/* Node 2: Add */}
      <g transform="translate(356, 62)">
        <rect x="0" y="0" width="122" height="58" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
        <text x="61" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          Add Bias (+)
        </text>
        <text x="61" y="36" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          z = p + b
        </text>
        <text x="61" y="51" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          z = 3.5
        </text>
      </g>

      {/* Node 3: ReLU */}
      <g transform="translate(524, 62)">
        <rect x="0" y="0" width="122" height="58" rx="9" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
        <text x="61" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          ReLU Gate
        </text>
        <text x="61" y="36" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          a = max(0, z)
        </text>
        <text x="61" y="51" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
          a = 3.5
        </text>
      </g>

      {/* Node 4: Loss */}
      <g transform="translate(690, 56)">
        <rect x="0" y="0" width="116" height="70" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
        <text x="58" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          Scalar Loss
        </text>
        <text x="58" y="36" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          L = (a − y)²
        </text>
        <text x="58" y="51" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          target y = 5.0
        </text>
        <text x="58" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
          L = 2.25
        </text>
      </g>
    </svg>
  );
}

function ActivationCheckpointingSvg() {
  const layers = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9'];
  const checkpoints = new Set([0, 3, 6]); // every sqrt(9) = 3 layers

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Standard Backpropagation storing all 9 layer activations in GPU memory versus Activation Checkpointing storing only 3 checkpoint boundaries and recomputing segments"
    >
      {/* Row 1: Standard Backprop */}
      <rect x="14" y="10" width="792" height="90" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Standard Backprop — Store Every Activation: O(L) Memory · 1× Fwd + 2× Bwd = 3× Compute
      </text>
      {layers.map((l, i) => (
        <g key={`std-${l}`} transform={`translate(${28 + i * 84}, 44)`}>
          <rect x="0" y="0" width="74" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
          <text x="37" y="19" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Act {l}
          </text>
          <text x="37" y="34" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--danger)">
            IN VRAM
          </text>
        </g>
      ))}

      {/* Row 2: Activation Checkpointing */}
      <rect x="14" y="114" width="792" height="94" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="28" y="135" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Activation Checkpointing — Save Every √L Boundary: O(√L) Memory · +1× Recompute = 4× (+33% FLOPs)
      </text>
      {layers.map((l, i) => {
        const kept = checkpoints.has(i);
        return (
          <g key={`chk-${l}`} transform={`translate(${28 + i * 84}, 148)`}>
            <rect
              x="0"
              y="0"
              width="74"
              height="46"
              rx="6"
              fill={kept ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={kept ? 'var(--ok)' : 'var(--warn)'}
              strokeWidth="1.5"
              strokeDasharray={kept ? undefined : '4 3'}
            />
            <text x="37" y="19" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Act {l}
            </text>
            <text
              x="37"
              y="35"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill={kept ? 'var(--ok)' : 'var(--warn)'}
            >
              {kept ? 'SAVED CKPT' : 'RECOMPUTE'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const tensorsAndAutodiffTopic: Topic = {
  id: 'tensors-and-autodiff',
  number: '3.1',
  title: 'Tensors, Compute Graphs & Reverse-Mode Autodiff',
  summary:
    'How deep learning frameworks represent multi-dimensional arrays in flat RAM, execute neural networks as matrix-multiply DAGs, compute billions of gradients in one backward sweep, and break the activation memory wall.',
  status: 'ready',
  sections: [
    {
      id: 'tensors-autodiff-foundations',
      number: '3.1.1',
      title: 'Tensors, Matrix Multiply & Reverse-Mode Autodiff',
      depth: 'concept',
      summary:
        'Start from flat arrays in memory and high-school calculus: build tensors, strided views, GEMM FLOPs, forward DAGs, reverse-mode Chain Rule, and activation checkpointing.',
      prerequisites: [
        'ML Chapters 1–2 (Linear/Logistic Regression, Gradients, Empirical Risk)',
        'Basic arrays & memory indexing',
        'High-school derivatives (Chain Rule)',
      ],
      terms: [
        'Tensor',
        'Shape & Strides',
        'Row-Major Layout',
        'GEMM (2MNK FLOPs)',
        'Computational DAG',
        'Activation',
        'ReLU',
        'Reverse-Mode Autodiff',
        'Backpropagation',
        'Activation Checkpointing',
      ],
      slides: [
        {
          id: 'tensor-memory-strides',
          title: 'What Is a Tensor? Shapes, Strides & Row-Major RAM',
          subtitle: 'Why transpose() costs zero memory copies while contiguous() rewrites RAM',
          tag: 'Foundation · Memory Layout',
          fragments: 2,
          takeaway:
            'A tensor is a lightweight header (data_ptr, shape, strides) over a flat 1D buffer — transpose() is an O(1) metadata swap, whereas contiguous() pays an O(N) RAM copy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TensorStrideSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.5rem 0.85rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.45,
                }}
              >
                <strong>Quick Vocabulary Primer:</strong>{' '}
                <strong>Tensor</strong> = n-dimensional array (0D scalar, 1D vector, 2D matrix, 3D+ batch) ·{' '}
                <strong>Rank / Shape</strong> = axis count and lengths (e.g., <code>(2, 3)</code> is rank 2) ·{' '}
                <strong>dtype</strong> = element format (<code>float32</code> = 4 bytes; <code>bf16/fp16</code> = 2 bytes) ·{' '}
                <strong>VRAM vs. host RAM</strong> = fast GPU memory vs. CPU system memory ·{' '}
                <strong>Matmul shape rule</strong> = <code>(M×K)·(K×N) → (M×N)</code> (inner <code>K</code> must match).
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Row-Major Strides &amp; Broadcasting</div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      RAM is 1D (here each <strong>float32</strong> uses <strong>4 bytes</strong>). Row-major layout
                      sets <MathFormula tex="\text{stride}[k] = \prod_{m>k} \text{shape}[m]" /> (so{' '}
                      <code>stride[-1] = 1</code>), while <code>stride = 0</code> repeats a scalar/vector at zero copy cost:
                    </p>
                    <MathFormula tex="\text{offset}(i, j) = i \cdot \text{stride}[0] + j \cdot \text{stride}[1]" display />
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Universal Strided Math vs. PyTorch APIs</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      The <code>(data_ptr, shape, strides)</code> tuple is universal (NumPy, PyTorch, JAX, column-major
                      BLAS). <code>transpose()</code> swaps strides in <strong>O(1)</strong>; PyTorch's{' '}
                      <code>contiguous()</code> allocates an <strong>O(N)</strong> copy so GPU warps read coalesced
                      cache lines.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In machine learning, a <strong>tensor</strong> is simply a generalization of arrays to any number of
                dimensions (also called <em>rank</em>): a 0D tensor is a single number (scalar), a 1D tensor is a
                vector, a 2D tensor is a matrix, and a 3D/4D tensor holds batches of sequences or images (for example,
                shape <code>(batch, sequence_length, hidden_dim)</code>).
              </p>
              <p>
                Every tensor consists of two separate pieces: (1) a raw flat 1D buffer of numbers in CPU RAM or GPU
                VRAM (for example, 32-bit <code>float32</code> numbers take 4 bytes each), and (2) a tiny descriptor
                storing <code>data_ptr</code>, <code>dtype</code>, <code>shape</code>, and <code>strides</code>. In{' '}
                <strong>row-major</strong> order (C, NumPy, PyTorch default), <code>stride[k]</code> equals the product
                of all trailing dimensions, so the rightmost dimension has stride <code>1</code>. By contrast, Fortran
                and cuBLAS/BLAS routines historically assume <strong>column-major</strong> order (<code>stride[0] = 1</code>),
                which frameworks handle by passing transpose flags or swapped strides to BLAS without copying memory.
              </p>
              <p>
                Setting <code>stride = 0</code> on a dimension enables <strong>broadcasting</strong>: adding a{' '}
                <code>(1, d)</code> bias to a <code>(B, d)</code> matrix repeats the bias across all <code>B</code> rows
                in hardware without duplicating bytes in RAM. Conversely, non-contiguous strides break hardware memory
                coalescing, forcing GPU warps to fetch scattered cache lines instead of contiguous bursts.
              </p>
              <Callout kind="pitfall" title="PyTorch .view(-1) vs. .reshape(-1) After .transpose()">
                In PyTorch's API, <code>-1</code> means "automatically infer the flattened length" (e.g.,{' '}
                <code>2×3 = 6</code>). Calling <code>x.transpose(0, 1).view(-1)</code> throws a runtime error because{' '}
                <code>view()</code> strictly requires row-major contiguous strides to reinterpret dimensions with zero
                copy. Calling <code>.contiguous().view(-1)</code> (or <code>.reshape(-1)</code>, which copies silently
                when non-contiguous) allocates a new buffer and pays full memory bandwidth to reorder elements.
              </Callout>
            </>
          ),
          terms: ['Tensor', 'Shape & Strides', 'Row-Major Layout'],
        },
        {
          id: 'gemm-universal-primitive',
          title: 'Matrix Multiplication (GEMM): The Universal AI Primitive',
          subtitle: 'Worked (2×3) × (3×2) calculation and the 2·M·N·K compute law',
          tag: 'Foundation · Compute Cost',
          fragments: 2,
          takeaway:
            'Nearly every dense neural-network layer reduces to batched General Matrix Multiply (GEMM) costing exactly 2·M·N·K floating-point operations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <GemmWorkedSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.48rem 0.85rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.45,
                }}
              >
                <strong>Unit Check:</strong> <strong>1 FLOP</strong> = 1 scalar multiply <em>or</em> 1 add (so 1
                multiply-accumulate / MAC = <strong>2 FLOPs</strong>; here <code>2·2·2·3 = 24 FLOPs</code> total).{' '}
                <strong>FLOPs</strong> (plural) counts total work, whereas <strong>FLOP/s</strong> measures hardware
                compute throughput (operations per second).
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Batched Matrices Beat Single Vectors</div>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Stacking <strong>M</strong> inputs (rows of <code>A</code>) lets hardware load each weight in{' '}
                      <code>W</code> once and reuse it across all <strong>M</strong> examples—turning memory-starved
                      scalar loops into dense arithmetic.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Concrete Scale: 2·M·N·K FLOPs</div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      One dense layer with <code>M = N = K = 4,096</code> executes:
                    </p>
                    <MathFormula tex="2 \times 4096^3 \approx 137.4 \times 10^9\text{ FLOPs (137.4 GFLOPs)}" display />
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>GEMM</strong> stands for <em>General Matrix Multiply</em>: computing{' '}
                <code>C = A × W</code> (more generally <code>C ← α(A·W) + βC</code> in BLAS, with{' '}
                <code>α = 1, β = 0</code> here), where <code>A</code> has shape <code>(M, K)</code> and <code>W</code>{' '}
                has shape <code>(K, N)</code>. Each of the <code>M · N</code> output entries is an inner product of
                length <code>K</code>, requiring <code>K</code> multiplications and <code>K</code> additions. Because
                one fused multiply-add (FMA) hardware instruction executes both <code>a·w + acc</code>, each FMA counts
                as <strong>2 floating-point operations</strong>.
              </p>
              <p>
                That gives the single most important back-of-the-envelope formula in AI systems:{' '}
                <strong>FLOPs(GEMM) = 2 · M · N · K</strong>. Note the strict unit distinction: <strong>FLOPs</strong>{' '}
                (plural) is a total operation <em>count</em> (e.g., 137.4 GFLOPs for one layer), whereas{' '}
                <strong>FLOP/s</strong> (operations per second) is hardware <em>throughput</em>. Modern GPUs dedicate most
                of their silicon to matrix engines delivering hundreds of trillions of FLOP/s (TFLOP/s).
              </p>
              <Callout kind="invariant" title="Reuse Scales With M (Assuming On-Chip Tiling)">
                With on-chip SRAM/cache tiling, multiplying <code>A (M×K)</code> and <code>W (K×N)</code> reads{' '}
                <code>(MK + KN)</code> inputs and writes <code>MN</code> outputs while performing <code>2MNK</code>{' '}
                operations (un-tiled naive loops re-read <code>O(MNK)</code> numbers from DRAM!). Here{' '}
                <strong>on-chip SRAM</strong> is the tiny, ultra-fast scratchpad memory sitting directly on the GPU
                chip, while <strong>HBM</strong> (High Bandwidth Memory) is the larger, slower main VRAM stack beside it
                (full GPU memory hierarchy in Chapter 5). When <code>M = 1</code>, every loaded weight is used
                once—severely memory-bandwidth bound. As <code>M</code> grows, arithmetic work per transferred byte
                rises proportionally.
              </Callout>
            </>
          ),
          terms: ['GEMM (2MNK FLOPs)'],
        },
        {
          id: 'forward-pass-compute-dag',
          title: 'Forward Pass & Computational DAGs',
          subtitle: 'Decomposing a neural network into primitive operations ending in one scalar loss',
          tag: 'Concept · Computation Graph',
          fragments: 3,
          takeaway:
            'Every neural network executes as a Directed Acyclic Graph (DAG) of elementary ops whose intermediate outputs (activations) reduce to a single scalar loss L.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ForwardDagSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Weights vs. Activations</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <strong>Weights (parameters)</strong> like <code>w, b</code> persist across steps and store what
                      the model has learned. <strong>Activations</strong> (<code>p, z, a</code>) are temporary
                      intermediate outputs computed fresh for every input batch.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why ReLU Non-Linearity?</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Without a non-linear gate like <code>ReLU(z) = max(0, z)</code>, stacking 100 linear layers
                      collapses algebraically into <strong>one single matrix</strong>: <code>W₂(W₁x) = (W₂W₁)x</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. One Scalar Loss L</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Training compresses prediction error into a single real number (e.g.,{' '}
                      <code>L = (a − y)² = 2.25</code>). Lower <code>L</code> means better predictions; our goal is to
                      nudge every weight to shrink <code>L</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Directed Acyclic Graph (DAG)</strong> is a graph with directed edges (data flows from inputs
                to outputs) and no cycles. During the <strong>forward pass</strong>, the framework executes each node in
                topological order—multiply, add, apply a non-linear activation function, compute the loss—while quietly
                recording a "tape" of which operation created each output tensor.
              </p>
              <p>
                Keeping <strong>weights</strong> and <strong>activations</strong> conceptually separate is vital for
                systems engineering: weight count is fixed by the model architecture, whereas activation count scales
                directly with <em>batch size</em>, <em>sequence length</em>, and <em>number of layers</em>.
              </p>
              <Callout kind="invariant" title="Dynamic Tape vs. Static Graph">
                Modern frameworks like PyTorch use <em>define-by-run</em> (dynamic) graphs: regular Python loops and
                conditionals build the DAG on the fly during each forward pass, making debugging straightforward. Later
                compiler passes (e.g., <code>torch.compile</code>) can trace the DAG and merge adjacent operations into
                a single GPU kernel (<strong>operator fusion</strong>) to avoid round-tripping intermediate activations
                to VRAM.
              </Callout>
            </>
          ),
          terms: ['Computational DAG', 'Activation', 'ReLU'],
        },
        {
          id: 'reverse-mode-autodiff',
          title: 'Reverse-Mode Autodiff (Backpropagation)',
          subtitle: 'Why sweeping right-to-left beats forward-mode by 1,000,000,000× for 1B parameters',
          tag: 'Concept · Chain Rule at Scale',
          fragments: 2,
          takeaway:
            'Because training maps P parameters to 1 scalar loss (ℝᴾ → ℝ¹), reverse-mode autodiff computes every parameter gradient in ONE backward sweep—a P× speedup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.75rem 0.95rem' }}>
                  <div className="panel-box-title">
                    Worked Right-to-Left Chain Rule (x = 2.0, w = 1.5, b = 0.5, y = 5.0 → a = 3.5, L = 2.25)
                  </div>
                  <div className="lab-grid-4" style={{ gap: '0.55rem' }}>
                    <div className="panel-box" style={{ padding: '0.5rem 0.65rem', background: 'var(--purple-soft)', borderColor: 'var(--purple-border)' }}>
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--purple)', fontWeight: 700 }}>
                        Step 1 · Loss Seed
                      </div>
                      <div className="mono" style={{ fontSize: '0.8rem', marginTop: 3 }}>
                        ∂L/∂a = 2(a−y)
                      </div>
                      <div className="mono" style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text)' }}>
                        = 2(3.5−5) = −3.0
                      </div>
                    </div>
                    <div className="panel-box" style={{ padding: '0.5rem 0.65rem', background: 'var(--bg-subtle)' }}>
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--purple)', fontWeight: 700 }}>
                        Step 2 · ReLU Gate
                      </div>
                      <div className="mono" style={{ fontSize: '0.78rem', marginTop: 3 }}>
                        ∂a/∂z = 1 (z &gt; 0), else 0
                      </div>
                      <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                        ∂L/∂z = −3.0 · 1 = −3.0
                      </div>
                    </div>
                    <div className="panel-box" style={{ padding: '0.5rem 0.65rem', background: 'var(--bg-subtle)' }}>
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--purple)', fontWeight: 700 }}>
                        Step 3 · Add Bias
                      </div>
                      <div className="mono" style={{ fontSize: '0.78rem', marginTop: 3 }}>
                        ∂z/∂p = 1, ∂z/∂b = 1
                      </div>
                      <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                        ∂L/∂p = ∂L/∂b = −3.0
                      </div>
                    </div>
                    <div className="panel-box" style={{ padding: '0.5rem 0.65rem', background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ok)', fontWeight: 700 }}>
                        Step 4 · Weight Grad
                      </div>
                      <div className="mono" style={{ fontSize: '0.8rem', marginTop: 3 }}>
                        ∂p/∂w = x = 2.0
                      </div>
                      <div className="mono" style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--ok)' }}>
                        ∂L/∂w = −3.0·2 = −6.0
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <MetricChart
                  title="Graph Passes Required for 1 Billion Parameters (P = 10⁹) → 1 Scalar Loss"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Finite Differences',
                      sublabel: 'Perturb each weight wᵢ + ε separately (approximate)',
                      value: 1_000_000_000,
                      displayValue: '10⁹ passes',
                      tone: 'danger',
                    },
                    {
                      label: 'Forward-Mode Autodiff',
                      sublabel: 'Exact, but 1 pass per input parameter',
                      value: 1_000_000_000,
                      displayValue: '10⁹ passes',
                      tone: 'warn',
                    },
                    {
                      label: 'Reverse-Mode (Backprop)',
                      sublabel: 'Exact, 1 backward sweep after 1 forward pass (~3× fwd FLOPs)',
                      value: 1,
                      displayValue: '1 bwd sweep (10⁹×)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Every node multiplies its incoming upstream gradient (∂L/∂out) by its own local derivative (∂out/∂in) — no global symbolic algebra needed."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Automatic differentiation (autodiff)</strong> is neither numerical finite differences (slow and
                inaccurate due to floating-point rounding) nor symbolic algebra (which explodes into exponentially huge
                expressions). Instead, it applies the calculus <strong>Chain Rule</strong> numerically node-by-node over
                the computational DAG.
              </p>
              <p>
                For any function mapping <MathFormula tex="P" /> inputs to <MathFormula tex="M" /> outputs,{' '}
                <MathFormula tex="f: \mathbb{R}^P \to \mathbb{R}^M" />, its <strong>Jacobian</strong> is the{' '}
                <MathFormula tex="M \times P" /> matrix of all partial derivatives{' '}
                <MathFormula tex="J_{ij} = \partial y_i / \partial x_j" /> (how each output sensitivity responds to
                each input). There are two directions to accumulate these derivatives:
              </p>
              <ul>
                <li>
                  <strong>Forward-mode autodiff</strong> seeds one input variable with derivative <code>1</code> and
                  pushes derivatives forward. One sweep computes 1 column of the Jacobian—so computing gradients for all{' '}
                  <MathFormula tex="P" /> weights takes <MathFormula tex="O(P)" /> passes.
                </li>
                <li>
                  <strong>Reverse-mode autodiff (backpropagation)</strong> seeds the single output loss{' '}
                  <MathFormula tex="\partial L / \partial L = 1" /> and sweeps backward through the DAG. One backward
                  sweep computes 1 row of the Jacobian—giving exact gradients for <em>all</em> <MathFormula tex="P" />{' '}
                  weights in <MathFormula tex="O(M) = O(1)" /> passes (1 forward + 1 backward sweep, ~3× forward FLOPs)!
                </li>
              </ul>
              <Callout kind="research" title="Landmark Foundation">
                Reverse-mode automatic differentiation was formalized by Seppo Linnainmaa (1970) and popularized for
                multi-layer neural networks by Rumelhart, Hinton, and Williams in their landmark 1986 <em>Nature</em>{' '}
                paper, making deep network training computationally tractable.
              </Callout>
            </>
          ),
          terms: ['Reverse-Mode Autodiff', 'Backpropagation'],
          references: [
            {
              label: 'Learning representations by back-propagating errors',
              authors: 'Rumelhart, D. E., Hinton, G. E., & Williams, R. J.',
              venue: 'Nature 323(6088), pp. 533–536',
              year: 1986,
            },
          ],
        },
        {
          id: 'activation-memory-wall',
          title: 'The Activation Memory Wall & Activation Checkpointing',
          subtitle: 'Why activations dominate training VRAM—and trading ~33% extra FLOPs for O(√L) RAM',
          tag: 'Concept · Memory vs. Compute',
          fragments: 2,
          takeaway:
            'Backprop needs forward activations to compute local derivatives, creating an O(L) memory wall; activation checkpointing trades ~33% extra compute for O(√L) activation RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ActivationCheckpointingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Concrete Activation Byte Budget (Why O(L) Hurts)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Backward needs <code>x</code> for <code>∂L/∂w = (∂L/∂p)·x</code>. Saving <em>just one</em>{' '}
                      <code>(B, S, d)</code> 2-byte tensor per layer at <code>B=8, S=4096, d=4096, L=32</code> costs{' '}
                      <code>8×4096×4096×2 B × 32 = 8.6 GB</code>—and real layers save ~10+ tensors!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. O(√L) Proof &amp; ~33% Linear-GEMM Cost</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Saving <code>k</code> uniform checkpoints stores{' '}
                      <MathFormula tex="M(k) = k + L/k" /> buffers; minimizing (<MathFormula tex="1 - L/k^2 = 0" />)
                      gives <MathFormula tex="k^* = \sqrt{L}, M^* = 2\sqrt{L}" />. For linear GEMMs (1× fwd + 2× bwd =
                      3×), recomputing +1× fwd adds <code>4×/3× = +33%</code> FLOPs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Reverse-mode autodiff's 10⁹× compute miracle comes with a steep systems price: because the backward pass
                visits layers in <em>reverse</em> order (layer <code>L</code> down to layer <code>1</code>), every
                layer's intermediate activation tensor must stay pinned in fast GPU video memory (VRAM) until its turn
                arrives. On deep networks with large batches or long sequences, these saved activations easily exceed
                the size of the model weights themselves.
              </p>
              <p>
                <strong>Activation checkpointing</strong> (also called <em>gradient checkpointing</em> or{' '}
                <em>rematerialization</em>, introduced by Chen et al. 2016) breaks this wall. Assuming{' '}
                <em>uniform layers</em> (comparable activation size per block), saving checkpoints every{' '}
                <code>L/k</code> layers requires holding <code>k</code> boundary checkpoints plus <code>L/k</code>{' '}
                within-segment activations during backward: <MathFormula tex="\min_k (k + L/k)" /> yields{' '}
                <MathFormula tex="k^* = \sqrt{L}" /> and <MathFormula tex="M^* = 2\sqrt{L}" /> total activation buffers.
                Note that the <code>2×</code> backward FLOP ratio holds specifically for linear GEMMs (each forward GEMM
                triggers two backward GEMMs: input gradient and weight gradient, derived in Section 3.1.2).
              </p>
              <Callout kind="production" title="When Engineers Flip On Checkpointing">
                In production training (e.g., <code>torch.utils.checkpoint</code>), activation checkpointing is the
                first lever pulled whenever increasing batch size or sequence length triggers an Out-Of-Memory (OOM)
                crash. Paying ~33% extra arithmetic often lets you double or quadruple batch size, improving overall GPU
                utilization.
              </Callout>
            </>
          ),
          terms: ['Activation Checkpointing'],
          references: [
            {
              label: 'Training Deep Nets with Sublinear Memory Cost',
              authors: 'Chen, T., Xu, B., Zhang, C., & Guestrin, C.',
              venue: 'arXiv:1604.06174',
              year: 2016,
            },
          ],
        },
        {
          id: 'autodiff-interactive-lab',
          title: 'Interactive Lab: Step Through Forward, Backward & Checkpointing',
          subtitle: 'Inspect Chain Rule gradients, Dead ReLU collapse, exploding updates, and checkpoint RAM savings',
          tag: 'Interactive Lab · Autodiff DAG',
          takeaway:
            'Every node applies one local derivative; a single zero slope (Dead ReLU) blocks upstream learning, while checkpointing trades recomputation for lower RAM.',
          visual: <AutodiffComputeGraphLab />,
          notes: (
            <>
              <p>
                Use the three presets and sliders to observe how forward values (blue) and backward gradients (purple)
                propagate through the 4-node DAG:
              </p>
              <ol>
                <li>
                  <strong>Active Neuron (z &gt; 0):</strong> Step from <code>1. Forward Pass</code> to{' '}
                  <code>4. SGD Weight Update</code>. Notice how <code>∂L/∂w = −6.0</code> nudges <code>w</code> upward
                  from <code>1.5 → 2.1</code> and drops loss from <code>2.25 → 0.00</code>.
                </li>
                <li>
                  <strong>Dead ReLU (z ≤ 0!):</strong> Because <code>z = −2.5</code>, the ReLU gate outputs{' '}
                  <code>0</code> with local slope <code>0</code>. Even though the loss is huge (<code>L = 25.0</code>),
                  zero multiplies through the Chain Rule and freezes both <code>w</code> and <code>b</code>.
                </li>
                <li>
                  <strong>Exploding Gradient:</strong> With <code>x = 8.0, w = 0.5, y = 8.0</code>, the gradient spikes
                  to <code>−64.0</code> and a single step overshoots <code>w</code> from <code>0.5 → 6.9</code>,
                  exploding loss from <code>16.0 → 2304.0</code>.
                </li>
                <li>
                  <strong>Activation Checkpointing Toggle:</strong> Compare caching all 3 intermediate tensors (
                  <code>p, z, a</code>) against discarding all 3 and recomputing them from the saved boundary input{' '}
                  <code>x</code> during the backward sweep.
                </li>
              </ol>
            </>
          ),
          terms: ['Reverse-Mode Autodiff', 'Activation Checkpointing'],
        },
        {
          id: 'autodiff-check-question',
          title: 'Diagnostic Check: Autodiff Memory & Gradient Flow',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1',
          takeaway:
            'Activation memory scales linearly with depth L (and batch size) unless checkpointed; reverse-mode computes all gradients in O(1) passes.',
          visual: (
            <CheckQuestion
              scenario="A 64-layer neural network runs cleanly during inference (forward pass only) using 12 GB of GPU memory, but crashes with Out-Of-Memory (OOM) on an 80 GB GPU as soon as training begins with batch size 32."
              prompt="Which mechanism explains why training needs vastly more memory than forward-only inference—and what is the exact compute/memory trade-off of enabling Activation Checkpointing?"
              options={[
                {
                  id: 'a',
                  label: 'Forward-mode autodiff allocates a separate copy of the model weights per batch item',
                  detail: 'Checkpointing shares one weight buffer across all 32 items for 33% less memory.',
                },
                {
                  id: 'b',
                  label: 'Reverse-mode autodiff runs 64 separate forward passes to get 64 layer gradients',
                  detail: 'Checkpointing caches those 64 passes so compute overhead drops by about 33%.',
                },
                {
                  id: 'c',
                  label: 'Backprop saves all 64 layers of intermediate activations in GPU memory until backward',
                  detail: 'Checkpointing keeps √L boundaries (O(√L) RAM) by paying ~33% extra FLOPs.',
                },
                {
                  id: 'd',
                  label: 'Calling transpose() during the backward pass duplicates all weight matrices in RAM',
                  detail: 'Checkpointing avoids transpose copies by switching tensors to column-major order.',
                },
              ]}
              correctId="c"
              explanation="Inference discards each layer's activations as soon as the next layer finishes. Training with reverse-mode autodiff must retain intermediate activations across all 64 layers (plus optimizer states) until the backward pass reaches each layer. Activation checkpointing frees intermediate tensors and recomputes forward segments on demand—cutting activation RAM from O(L) to O(√L) for one extra forward pass (~33% total compute)."
            />
          ),
          notes: (
            <>
              <p>
                Notice why every distractor fails: <strong>(a)</strong> is backwards—forward-mode autodiff shares the
                same weights across a batch and is rarely used for training because it takes <code>P</code> passes for{' '}
                <code>P</code> parameters; <strong>(b)</strong> confuses reverse-mode with finite differences (reverse-mode
                computes <em>all</em> 64 layer gradients in <strong>one</strong> backward sweep, not 64 separate forward
                passes); and <strong>(d)</strong> gets memory layout wrong—<code>transpose()</code> is an{' '}
                <code>O(1)</code> stride metadata swap that never copies weight matrices in RAM.
              </p>
              <p>
                Only <strong>(c)</strong> captures the real training bottleneck: backprop must keep intermediate
                activations alive from forward until backward reaches each layer. In Topic 3.2, we add the second half
                of the training memory equation: optimizer states and mixed-precision master weights (16 bytes per
                parameter!).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'matrix-vjp-autograd-internals',
      number: '3.1.2',
      title: 'Matrix Backprop (VJP), Autograd Runtime & Selective Checkpointing',
      depth: 'mechanism',
      summary:
        'Bridge scalar Chain Rule to matrix GEMM Vector-Jacobian Products (proving the 2× backward FLOP law), prevent grad_fn tape memory leaks, and trade 5–10% FLOPs with Selective Activation Checkpointing.',
      prerequisites: ['Section 3.1.1 (GEMM 2MNK, Reverse-Mode Autodiff, Checkpointing)'],
      terms: [
        'Vector-Jacobian Product (VJP)',
        'Jacobian-Vector Product (JVP)',
        'Griewank & Walther (Revolve)',
        'grad_fn Tape Leak',
        'Gradient Accumulation',
        'Selective Activation Checkpointing (SAC)',
      ],
      slides: [
        {
          id: 'matrix-backprop-vjp',
          title: 'Matrix Backprop (VJP): Proving Backward = 2× Forward FLOPs',
          subtitle: 'Extending scalar Chain Rule to linear layer Y = X·W via Vector-Jacobian Products',
          tag: 'Mechanism · Matrix Autodiff',
          fragments: 2,
          takeaway:
            'Every forward GEMM (Y = XW, 2MNK FLOPs) spawns TWO backward GEMMs—input gradient dX = dY·Wᵀ and weight gradient dW = Xᵀ·dY—totalling 4MNK FLOPs (2× forward).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)', padding: '0.7rem 0.95rem' }}>
                <div className="panel-box-title">
                  Forward Linear Layer: <span className="mono">Y = X · W</span> where{' '}
                  <span className="mono">X(M×K), W(K×N) → Y(M×N)</span> costs <span className="mono">2·M·N·K FLOPs</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  During backprop, the upstream layer hands us the gradient <MathFormula tex="dY = \partial \mathcal{L}/\partial Y" />{' '}
                  (shape <MathFormula tex="M \times N" />). Matching matrix shapes uniquely determines both backward GEMMs:
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Input Gradient (Pass Signal Backwards)
                    </div>
                    <MathFormula tex="\frac{\partial \mathcal{L}}{\partial X} = \left(\frac{\partial \mathcal{L}}{\partial Y}\right) W^\top \quad (M{\times}N)\cdot(N{\times}K) \to (M{\times}K)" display />
                    <div className="kv-list" style={{ marginTop: '0.45rem' }}>
                      <div className="kv-row">
                        <span>Arithmetic cost</span>
                        <strong className="mono">2 · M · N · K FLOPs (1× fwd)</strong>
                      </div>
                      <div className="kv-row">
                        <span>Forward tensor required</span>
                        <strong className="mono">W (persistent weights)</strong>
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Weight Gradient (Update This Layer)
                    </div>
                    <MathFormula tex="\frac{\partial \mathcal{L}}{\partial W} = X^\top \left(\frac{\partial \mathcal{L}}{\partial Y}\right) \quad (K{\times}M)\cdot(M{\times}N) \to (K{\times}N)" display />
                    <div className="kv-list" style={{ marginTop: '0.45rem' }}>
                      <div className="kv-row">
                        <span>Arithmetic cost</span>
                        <strong className="mono">2 · M · N · K FLOPs (1× fwd)</strong>
                      </div>
                      <div className="kv-row">
                        <span>Forward tensor required</span>
                        <strong className="mono" style={{ color: 'var(--warn)' }}>X (saved activation!)</strong>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.84rem' }}>
                <span>
                  <strong>Total Linear-Layer Compute:</strong> <code>1× Fwd (2MNK) + 2× Bwd (4MNK) = 6MNK FLOPs</code>{' '}
                  — and notice why <code>X</code> must stay in VRAM until backward finishes!
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how reverse-mode autodiff never materializes a giant <MathFormula tex="(MN) \times (KN)" />{' '}
                Jacobian matrix in memory. Instead, every node implements a <strong>Vector-Jacobian Product (VJP)</strong>:
                a compact rule that takes the upstream gradient <MathFormula tex="dY" /> and multiplies it directly by
                the transpose of the local linear operator.
              </p>
              <p>
                Why does the shape check alone prove the formula? Because <MathFormula tex="dX" /> must share the exact
                shape <MathFormula tex="(M \times K)" /> of <MathFormula tex="X" />, the only valid contraction of{' '}
                <MathFormula tex="dY (M \times N)" /> and <MathFormula tex="W (K \times N)" /> is{' '}
                <MathFormula tex="dY \cdot W^\top" />. Likewise, <MathFormula tex="dW (K \times N)" /> can only be
                formed by <MathFormula tex="X^\top \cdot dY" />. And because <code>transpose</code> is an{' '}
                <code>O(1)</code> stride swap passed straight to the GEMM kernel, neither backward multiply copies
                matrices first!
              </p>
              <Callout kind="invariant" title="Inference vs. Training FLOPs Multiplier">
                During forward-only inference, only <code>Y = XW</code> executes (<code>2MNK</code> per layer).
                Training runs <code>6MNK</code> per layer (or <code>8MNK</code> with full activation checkpointing),
                which is why training takes 3–4× more FLOPs per token than forward inference.
              </Callout>
            </>
          ),
          terms: ['Vector-Jacobian Product (VJP)'],
        },
        {
          id: 'autograd-runtime-selective-ckpt',
          title: 'Autograd Runtime Mechanics & Selective Checkpointing',
          subtitle: 'Preventing grad_fn tape leaks, gradient accumulation, and 2024–2026 Selective Checkpointing (SAC)',
          tag: 'Internals · Production Runtime',
          fragments: 3,
          takeaway:
            'Detach logged scalars to avoid grad_fn OOM leaks, accumulate microbatches cleanly, and use Selective Activation Checkpointing to cut VRAM at only ~5–10% FLOP cost.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Tape Retention Leaks</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Every tensor with <code>requires_grad=True</code> holds a <code>grad_fn</code> pointer to its entire
                    ancestor DAG. Appending <code>losses.append(loss)</code> without <code>loss.detach()</code> or{' '}
                    <code>loss.item()</code> pins the whole training graph in VRAM until OOM! Wrap eval/inference in{' '}
                    <code>torch.inference_mode()</code>.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Gradient Accumulation</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <code>loss.backward()</code> <em>adds</em> into <code>param.grad</code> by default. Running{' '}
                    <code>K</code> microbatches of <code>loss / K</code> before <code>optimizer.step()</code> and{' '}
                    <code>zero_grad()</code> simulates a <code>K×</code> larger batch with <code>1/K</code> activation
                    VRAM (static 16 B/param stays fixed).
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Selective Checkpointing (SAC)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Full checkpointing wastes <code>+33%</code> FLOPs recomputing heavy GEMMs. Modern{' '}
                    <strong>Selective Activation Checkpointing</strong> keeps expensive matrix-multiply/attention outputs
                    and recomputes only cheap memory-bound ops (Norms, Softmax, activations) for{' '}
                    <strong>~5–10% FLOP cost</strong>!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two subtle PyTorch runtime distinctions matter in production:
              </p>
              <ul>
                <li>
                  <strong><code>torch.no_grad()</code> vs. <code>torch.inference_mode()</code>:</strong> Both disable
                  building the <code>grad_fn</code> autograd tape, cutting inference activation memory to O(1) layers.{' '}
                  <code>inference_mode()</code> additionally disables tensor version-counter tracking for slightly lower
                  CPU dispatch overhead when no gradients will ever be needed.
                </li>
                <li>
                  <strong>Gradient accumulation math:</strong> Because cross-entropy loss averages over tokens, divide
                  each microbatch loss by <code>K</code> (the number of accumulation steps) before calling{' '}
                  <code>backward()</code> so the summed gradient equals the exact mean over the full effective batch.
                </li>
              </ul>
              <Callout kind="production" title="2024–2026 Default: Selective Checkpointing Over Full Checkpointing">
                In modern GPU clusters (H100/B200), memory bandwidth—not raw arithmetic—is what limits cheap
                elementwise ops (RMSNorm, GeLU/SiLU, Dropout, Softmax). Discarding their large activation buffers and
                recomputing them on the fly while preserving GEMM outputs shrinks activation VRAM dramatically while
                spending only ~5–10% extra step time instead of 33%.
              </Callout>
            </>
          ),
          terms: ['grad_fn Tape Leak', 'Gradient Accumulation', 'Selective Activation Checkpointing (SAC)'],
        },
        {
          id: 'jvp-vjp-griewank-theory',
          title: 'Graduate Theory: JVP vs. VJP Operators & Optimal Checkpointing (Griewank)',
          subtitle: 'Tangent pushforward vs. adjoint pullback, Hessian–vector products, and the Griewank–Walther (2000) memory-time trade-off',
          tag: 'Graduate Theory · Autodiff & Rematerialization',
          fragments: 2,
          takeaway:
            'JVP pushes tangents forward (O(P) for full J, ideal when P ≪ M or for Hessian–vector products); VJP pulls adjoints backward (O(M)); Griewank & Walther (2000) prove k* = √L uniform checkpoints minimize M(k) = k + L/k while binomial Revolve hits O(log L) RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Forward JVP (Tangent) vs. Reverse VJP (Adjoint)
                    </div>
                    <MathFormula
                      tex="\text{JVP}: v \mapsto J(x)\,v \;\;(\mathbb{R}^P \to \mathbb{R}^M) \quad\text{vs.}\quad \text{VJP}: u^\top \mapsto u^\top J(x) \;\;(\mathbb{R}^M \to \mathbb{R}^P)"
                      display
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      For <MathFormula tex="f:\mathbb{R}^P \to \mathbb{R}^M" />, JVP computes 1 Jacobian column per pass
                      (<strong>O(1) RAM</strong>, wins when <MathFormula tex="P \ll M" /> or for{' '}
                      <strong>Hessian–vector products</strong> <MathFormula tex="Hv = \text{JVP}(\nabla f, v)" />); VJP
                      computes 1 Jacobian row per pass (wins for scalar loss <MathFormula tex="M=1 \ll P" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Griewank &amp; Walther (2000) Checkpointing Bounds
                    </div>
                    <MathFormula
                      tex="M(k) = k + \frac{L}{k} \;\Longrightarrow\; \frac{dM}{dk} = 1 - \frac{L}{k^2} = 0 \;\Longrightarrow\; k^* = \sqrt{L},\; M^* = 2\sqrt{L}"
                      display
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Wait—<MathFormula tex="k^*=\sqrt{L}" /> assumes <strong>uniform layer activation sizes</strong> and
                      1-level segments! Recursive <strong>binomial Revolve</strong> schedules (<MathFormula tex="c(t,m)=\binom{t+m}{m}" />)
                      push memory down to <MathFormula tex="O(\log L)" /> with <MathFormula tex="O(\log L)" /> recompute
                      passes.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Derivation
                title="Proof Sketch: Uniform-Layer Checkpointing & Binomial Revolve Trade-Off"
                steps={[
                  {
                    label: 'Uniform-Layer Memory Function M(k) Across L Homogeneous Blocks',
                    tex: 'M(k) = \\underbrace{k}_{\\text{boundary checkpoints}} + \\underbrace{L / k}_{\\text{within-segment activations during backward}} \\;\\ge\\; 2\\sqrt{k \\cdot (L/k)} = 2\\sqrt{L}',
                    note: 'By AM–GM (or dM/dk = 0), equality holds iff k = L/k ⇒ k* = √L segments of √L layers each, adding at most +1 forward pass (+33% FLOPs for 2× backward GEMMs).',
                  },
                  {
                    label: 'Why Real LLMs Break the Uniform-Layer Assumption (Bridge to SAC)',
                    tex: 'M_{\\text{attn}}(S) \\gg M_{\\text{norm}}(S) \\quad\\text{and}\\quad \\text{FLOP}_{\\text{GEMM}} \\gg \\text{FLOP}_{\\text{elementwise}}',
                    note: 'Transformer sublayers are non-uniform in both byte size and FLOP/byte ratio: Selective Activation Checkpointing (SAC) solves a knapsack/min-cut over heterogeneous ops rather than spacing every √L layers.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                From linear algebra, the derivative <MathFormula tex="Df(x)" /> is a linear map whose matrix representation
                is the <MathFormula tex="M \times P" /> Jacobian <MathFormula tex="J(x)" />. <strong>Forward-mode autodiff</strong>{' '}
                evaluates the directional derivative (<strong>JVP</strong>, pushforward <MathFormula tex="J(x)v" />) in lockstep
                with the primal computation—requiring zero saved activation tape! <strong>Reverse-mode autodiff</strong>{' '}
                evaluates the Hilbert-space adjoint (<strong>VJP</strong>, pullback <MathFormula tex="u^\top J(x)" />), which
                must invert execution order and therefore store intermediate primals.
              </p>
              <p>
                Composing forward-over-reverse (<code>jvp(grad(f), v)</code>) computes exact <strong>Hessian–vector products</strong>{' '}
                <MathFormula tex="H(x)v = \nabla^2 f(x)v" /> in <MathFormula tex="O(1)" /> passes without ever materializing
                the <MathFormula tex="P \times P" /> Hessian—powering second-order optimizers (K-FAC, Shampoo, Sophia) and
                curvature diagnostics.
              </p>
              <Callout kind="research" title="Griewank &amp; Walther (2000) Binomial Revolve Theorem">
                Griewank &amp; Walther proved that with <MathFormula tex="m" /> checkpoint slots and at most{' '}
                <MathFormula tex="t" /> extra forward steps per stage, the maximum trackable chain length is{' '}
                <MathFormula tex="\binom{t+m}{m}" />. Setting <MathFormula tex="t=1" /> gives the classic{' '}
                <MathFormula tex="2\sqrt{L}" /> (or <MathFormula tex="\approx L" /> linear-recompute) regime; allowing{' '}
                <MathFormula tex="t, m = O(\log L)" /> yields logarithmic memory at logarithmic recomputation cost.
              </Callout>
            </>
          ),
          terms: ['Jacobian-Vector Product (JVP)', 'Griewank & Walther (Revolve)'],
          references: [
            {
              label: 'Algorithm 799: Revolve: An Implementation of Checkpointing for the Reverse or Adjoint Mode of Computational Differentiation',
              authors: 'Griewank, A., & Walther, A.',
              venue: 'ACM Transactions on Mathematical Software (TOMS) 26(1)',
              year: 2000,
            },
          ],
        },
      ],
    },
  ],
};
