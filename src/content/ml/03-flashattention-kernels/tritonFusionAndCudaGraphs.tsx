import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';

function UnfusedVsFusedKernelSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of unfused PyTorch ops hitting HBM 6 times across 3 kernels versus a single fused SRAM kernel hitting HBM once"
    >
      <defs>
        <marker id="ufArrowRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ufArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Half: Unfused Eager PyTorch */}
      <rect x="12" y="10" width="796" height="98" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Unfused PyTorch Eager: Residual Add → RMSNorm → SiLU (3 Kernels · 6 HBM Round-Trips!)
      </text>

      <rect x="26" y="42" width="84" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="68" y="62" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">HBM: x, r</text>
      <text x="68" y="78" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">2 reads</text>

      <line x1="110" y1="66" x2="132" y2="66" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ufArrowRed)" />

      <rect x="136" y="42" width="114" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="193" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">K1: a = x + r</text>
      <text x="193" y="77" textAnchor="middle" fontSize="7.7" fill="var(--danger)">Spill a → HBM!</text>

      <line x1="250" y1="66" x2="274" y2="66" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ufArrowRed)" />

      <rect x="278" y="42" width="80" height="48" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="318" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">HBM: a</text>
      <text x="318" y="78" textAnchor="middle" fontSize="7.6" fill="var(--danger)">W + R</text>

      <line x1="358" y1="66" x2="380" y2="66" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ufArrowRed)" />

      <rect x="384" y="42" width="126" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="447" y="61" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">K2: b = RMSNorm(a, γ)</text>
      <text x="447" y="77" textAnchor="middle" fontSize="7.7" fill="var(--danger)">Spill b → HBM!</text>

      <line x1="510" y1="66" x2="532" y2="66" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ufArrowRed)" />

      <rect x="536" y="42" width="80" height="48" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="576" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">HBM: b</text>
      <text x="576" y="78" textAnchor="middle" fontSize="7.6" fill="var(--danger)">W + R</text>

      <line x1="616" y1="66" x2="638" y2="66" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ufArrowRed)" />

      <rect x="642" y="42" width="152" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="718" y="61" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">K3: y = SiLU(b)</text>
      <text x="718" y="77" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">Total: 7 Tensor I/Os!</text>

      {/* Bottom Half: Fused Single SRAM Kernel */}
      <rect x="12" y="120" width="796" height="95" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="26" y="139" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Fused SRAM Kernel (Triton / TorchInductor): Read Once → Compute All in Registers → Write Once!
      </text>

      <rect x="26" y="152" width="112" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="82" y="171" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">HBM Load Once</text>
      <text x="82" y="187" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">x, r, weight γ</text>

      <line x1="138" y1="176" x2="168" y2="176" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#ufArrowOk)" />

      <rect x="172" y="150" width="448" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="396" y="170" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Single Fused Kernel in Registers / SRAM (~33 TB/s):
      </text>
      <text x="396" y="189" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        a = x + r   →   b = a · rsqrt(mean(a²) + ε) · γ   →   y = b · σ(b)
      </text>

      <line x1="620" y1="176" x2="650" y2="176" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#ufArrowOk)" />

      <rect x="654" y="152" width="140" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="724" y="171" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">HBM Store Once</text>
      <text x="724" y="187" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">y only (~2.3–3× faster!)</text>
    </svg>
  );
}

function CudaGraphsTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Timeline comparing eager Python CPU launch latency starving the GPU 66 percent of the time versus CUDA Graph single-call replay keeping GPU 100 percent busy"
    >
      {/* Top: Eager PyTorch Host Launch Bottleneck (1 µs = 10 px, x0 = 96) */}
      <rect x="12" y="10" width="796" height="102" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Eager PyTorch Decode: CPU Launch Tax (15 µs) &gt; GPU Kernel Runtime (5 µs) → GPU ~69% IDLE (65 µs total)!
      </text>

      {/* CPU Lane */}
      <text x="26" y="55" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">CPU Host</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={`cpu-${i}`}>
          <rect
            x={96 + i * 150}
            y="40"
            width="148"
            height="22"
            rx="4"
            fill="var(--warn-soft)"
            stroke="var(--warn)"
            strokeWidth="1.2"
          />
          <text
            x={170 + i * 150}
            y="54.5"
            textAnchor="middle"
            fontSize="7.9"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--warn)"
          >
            Launch K{i + 1} (15µs)
          </text>
        </g>
      ))}

      {/* GPU Lane: each K_i strictly begins AFTER CPU Launch K_i finishes! */}
      <text x="26" y="92" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">GPU SM</text>
      {/* Initial 15 µs wait while CPU prepares K1 */}
      <rect
        x="96"
        y="78"
        width="148"
        height="20"
        rx="3"
        fill="var(--bg-elevated)"
        stroke="var(--danger)"
        strokeDasharray="3 2"
      />
      <text
        x="170"
        y="91.5"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--danger)"
      >
        Wait K1 Dispatch (15µs)
      </text>
      {[0, 1, 2, 3].map((i) => {
        const kStart = 246 + i * 150;
        return (
          <g key={`gpu-eager-${i}`}>
            <rect
              x={kStart}
              y="76"
              width="50"
              height="24"
              rx="4"
              fill="var(--accent)"
            />
            <text
              x={kStart + 25}
              y="91.5"
              textAnchor="middle"
              fontSize="7.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="#ffffff"
            >
              K{i + 1} 5µs
            </text>
            {i < 3 && (
              <>
                <rect
                  x={kStart + 52}
                  y="78"
                  width="96"
                  height="20"
                  rx="3"
                  fill="var(--bg-elevated)"
                  stroke="var(--danger)"
                  strokeDasharray="3 2"
                />
                <text
                  x={kStart + 100}
                  y="91.5"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--danger)"
                >
                  IDLE (10µs)
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* Bottom: CUDA Graph Replay (same 1 µs = 10 px scale!) */}
      <rect x="12" y="122" width="796" height="94" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="141" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        CUDA Graph Replay: Capture Decode DAG Once → Launch 100+ Kernels in One ~2 µs Call!
      </text>

      {/* CPU Lane Graph */}
      <text x="26" y="166" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">CPU Host</text>
      <rect x="96" y="151" width="22" height="22" rx="4" fill="var(--ok)" />
      <text x="107" y="165.5" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
        2µs
      </text>
      <text x="126" y="166" fontSize="8.2" fill="var(--text-secondary)">
        <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">graph.replay() (~2µs)</tspan> — CPU free immediately; GPU command processor runs K1→K4 back-to-back!
      </text>

      {/* GPU Lane Graph: starts right after 2 µs replay at x = 118 */}
      <text x="26" y="200" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">GPU SM</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={`gpu-graph-${i}`}>
          <rect
            x={118 + i * 52}
            y="184"
            width="50"
            height="24"
            rx="4"
            fill="var(--ok)"
          />
          <text
            x={143 + i * 52}
            y="199.5"
            textAnchor="middle"
            fontSize="7.9"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="#ffffff"
          >
            K{i + 1} 5µs
          </text>
        </g>
      ))}

      <rect x="340" y="184" width="452" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="566" y="199.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Done in ~22 µs instead of ~65 µs (~3× faster small-batch LLM decode!)
      </text>
    </svg>
  );
}

function CudaVsTritonModelSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of low-level CUDA per-thread scalar programming versus OpenAI Triton block-level tiled programming"
    >
      {/* Left: CUDA C++ */}
      <rect x="12" y="10" width="388" height="188" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Raw CUDA C++: Per-Thread SIMT Programming
      </text>
      <text x="206" y="45" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        You manage every individual thread (tid = blockIdx·blockDim + threadIdx)
      </text>

      <rect x="26" y="56" width="360" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="38" y="74" fontSize="8.4" fontWeight="700" fill="var(--warn)">Manual responsibilities on every kernel:</text>
      <text x="38" y="90" fontSize="8.2" fill="var(--text-secondary)">• Explicit memory coalescing across 32 warp lanes</text>
      <text x="38" y="105" fontSize="8.2" fill="var(--text-secondary)">• Manual __shared__ allocation + 32-bank conflict padding</text>
      <text x="38" y="120" fontSize="8.2" fill="var(--text-secondary)">• Hand-coded __syncthreads() &amp; __shfl_down_sync() trees</text>

      <rect x="26" y="138" width="360" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="206" y="157" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Ceiling: 100% of Silicon (Hopper TMA / WGMMA / PTX)
      </text>
      <text x="206" y="174" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Cost: 500–2,000 lines C++/PTX · weeks of tuning per GPU arch
      </text>

      {/* Right: OpenAI Triton */}
      <rect x="420" y="10" width="388" height="188" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        OpenAI Triton: Block-Level Tile Programming
      </text>
      <text x="614" y="45" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        You write math on whole TILES (blocks); compiler handles threads!
      </text>

      <rect x="434" y="56" width="360" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="446" y="74" fontSize="8.4" fontWeight="700" fill="var(--accent)">Triton compiler (MLIR → LLVM → PTX) automates:</text>
      <text x="446" y="90" fontSize="8.2" fill="var(--text-secondary)">• Vectorized 128-bit coalesced HBM loads &amp; boundary masks</text>
      <text x="446" y="105" fontSize="8.2" fill="var(--text-secondary)">• Automatic SMEM allocation, swizzling &amp; double-buffering</text>
      <text x="446" y="120" fontSize="8.2" fill="var(--text-secondary)">• Warp-level reductions (tl.sum / tl.max) &amp; Tensor Core mma</text>

      <rect x="434" y="138" width="360" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="157" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        80–95%+ of Hand-Tuned CUDA in ~25 Lines of Python!
      </text>
      <text x="614" y="174" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Used by PyTorch TorchInductor, vLLM, Unsloth &amp; Liger-Kernel
      </text>
    </svg>
  );
}

function TorchCompileStackSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="PyTorch 2 torch.compile three-stage compiler stack: TorchDynamo bytecode capture, AOTAutograd forward-backward tracing, and TorchInductor Triton kernel codegen"
    >
      <defs>
        <marker id="tcArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Stage 1: TorchDynamo */}
      <rect x="12" y="16" width="244" height="186" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="134" y="37" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        1. TorchDynamo
      </text>
      <text x="134" y="52" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Python Bytecode Capture (PEP 523)
      </text>
      <rect x="24" y="64" width="220" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="134" y="82" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">Intercepts CPython Frame</text>
      <text x="134" y="97" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Extracts straight-line FX Graph</text>
      <text x="134" y="112" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">+ Runtime Guards (shape/dtype)</text>
      <rect x="24" y="132" width="220" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="134" y="150" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">Safe Fallback: Graph Break</text>
      <text x="134" y="165" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">Untraceable Python (.item(), if)</text>
      <text x="134" y="179" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">splits into smaller subgraphs</text>

      <line x1="256" y1="108" x2="284" y2="108" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#tcArrow)" />

      {/* Stage 2: AOTAutograd */}
      <rect x="288" y="16" width="244" height="186" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="410" y="37" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        2. AOTAutograd
      </text>
      <text x="410" y="52" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ahead-of-Time Joint Fwd + Bwd
      </text>
      <rect x="300" y="64" width="220" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="410" y="82" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">Traces Backward Before Runtime</text>
      <text x="410" y="97" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Decomposes ~2,000 PyTorch ops</text>
      <text x="410" y="112" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">into ~250 core ATen Primitives</text>
      <rect x="300" y="132" width="220" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="410" y="150" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">Min-Cut Partitioner</text>
      <text x="410" y="165" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">Automatically decides which cheap</text>
      <text x="410" y="179" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">activations to recompute vs. save!</text>

      <line x1="532" y1="108" x2="560" y2="108" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#tcArrow)" />

      {/* Stage 3: TorchInductor */}
      <rect x="564" y="16" width="244" height="186" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="686" y="37" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        3. TorchInductor
      </text>
      <text x="686" y="52" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Loop-Level Fusion &amp; Codegen
      </text>
      <rect x="576" y="64" width="220" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="686" y="82" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">Emits Fused Triton Kernels!</text>
      <text x="686" y="97" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Fuses pointwise + reductions in SRAM</text>
      <text x="686" y="112" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">+ cuBLAS / CUTLASS epilogues</text>
      <rect x="576" y="132" width="220" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="686" y="150" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">CUDA Graph Wrapping</text>
      <text x="686" y="165" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">mode=&quot;reduce-overhead&quot; auto-wraps</text>
      <text x="686" y="179" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">compiled graph into CUDA Graphs!</text>
    </svg>
  );
}

const TRITON_RMSNORM_CODE = `@triton.jit
def fused_rmsnorm_kernel(X_ptr, W_ptr, Y_ptr, stride, N, eps,
                         BLOCK_SIZE: tl.constexpr):
    # 1. Each GPU program owns one full token row
    row = tl.program_id(0)
    cols = tl.arange(0, BLOCK_SIZE)
    mask = cols < N

    # 2. Single coalesced HBM -> SRAM load (masked OOB -> 0)
    x = tl.load(X_ptr + row * stride + cols, mask=mask, other=0.0)
    w = tl.load(W_ptr + cols, mask=mask, other=0.0)
    x_fp32 = x.to(tl.float32)

    # 3. Entire RMSNorm reduction stays inside registers/SRAM!
    mean_sq = tl.sum(x_fp32 * x_fp32, axis=0) / N
    rstd = tl.rsqrt(mean_sq + eps)
    y = (x_fp32 * rstd) * w.to(tl.float32)

    # 4. Single coalesced SRAM -> HBM store (0 intermediate spills!)
    tl.store(Y_ptr + row * stride + cols, y.to(x.dtype), mask=mask)`;

function KernelEscalationSvg() {
  return (
    <svg
      viewBox="0 0 820 112"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kernel engineering escalation ladder: Profile first with nsys and ncu, then escalate from torch.compile to Triton to CUTLASS or CuTe-DSL"
    >
      <defs>
        <marker id="k-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      {/* Step 0: Profile */}
      <rect x="12" y="14" width="160" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="92" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">0. Profile First</text>
      <text x="92" y="52" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">nsys (gaps/sync)</text>
      <text x="92" y="67" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">ncu (SM vs HBM)</text>
      <text x="92" y="84" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Never guess bottlenecks</text>

      <line x1="172" y1="56" x2="196" y2="56" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#k-arr)" />

      {/* Step 1: torch.compile */}
      <rect x="200" y="14" width="190" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="295" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">1. torch.compile (Default)</text>
      <text x="295" y="52" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">80–95% Peak · 1 LOC</text>
      <text x="295" y="68" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Fuses Norms/MLP/FlexAttn</text>
      <text x="295" y="84" textAnchor="middle" fontSize="8" fill="var(--ok)" fontWeight="600">+ CUDA Graphs</text>

      <line x1="390" y1="56" x2="414" y2="56" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#k-arr)" />

      {/* Step 2: Triton */}
      <rect x="418" y="14" width="190" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="513" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">2. OpenAI Triton</text>
      <text x="513" y="52" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">85–95% Peak · Days</text>
      <text x="513" y="68" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Custom fused memory tiles</text>
      <text x="513" y="84" textAnchor="middle" fontSize="8" fill="var(--accent)" fontWeight="600">W4A16, PagedAttn, XEnt</text>

      <line x1="608" y1="56" x2="632" y2="56" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#k-arr)" />

      {/* Step 3: CUTLASS / CuTe-DSL */}
      <rect x="636" y="14" width="172" height="84" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="722" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">3. CUTLASS / CuTe</text>
      <text x="722" y="52" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">95–100% Peak · Weeks+</text>
      <text x="722" y="68" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">TMA/WGMMA, tcgen05</text>
      <text x="722" y="84" textAnchor="middle" fontSize="8" fill="var(--warn)" fontWeight="600">Only if &gt;30% GPU hrs</text>
    </svg>
  );
}

export const tritonFusionAndCudaGraphsTopic: Topic = {
  id: 'triton-fusion-cuda-graphs',
  number: '5.2',
  title: 'Kernel Fusion, OpenAI Triton, torch.compile & CUDA Graphs',
  summary:
    'Eliminating memory-bound HBM round-trips via kernel fusion, crushing CPU host launch latency with CUDA Graphs, writing fused block-level GPU kernels in OpenAI Triton, and mastering the PyTorch 2 torch.compile compiler stack.',
  status: 'ready',
  sections: [
    {
      id: 'fusion-cudagraphs-triton',
      number: '5.2.1',
      title: 'Kernel Fusion, CUDA Graphs & OpenAI Triton',
      depth: 'internals',
      summary:
        'Why unfused pointwise/norm ops crawl on HBM, why CPU host launch overhead starves GPUs during LLM decode (and how CUDA Graphs eliminate it), and a line-by-line walkthrough of a fused Triton RMSNorm kernel.',
      prerequisites: [
        'Topic 5.1 (HBM vs. SRAM bandwidth cliff, GPU Kernel, Thread Block & Warp)',
        'Chapter 4 (RMSNorm, SwiGLU/SiLU, Prefill vs. Decode latency)',
      ],
      terms: [
        'Kernel Fusion',
        'Host Launch Overhead',
        'CUDA Stream',
        'CUDA Graphs',
        'OpenAI Triton',
        'Program ID (tl.program_id)',
        'Coalesced Load & Masking',
      ],
      slides: [
        {
          id: 'unfused-ops-hbm-roundtrips',
          title: 'Why Unfused PyTorch Ops Crawl: The HBM Round-Trip Tax',
          subtitle: 'Every separate elementwise or normalization kernel dumps its output to slow HBM3 and reloads it',
          tag: 'Memory-Bound Fusion',
          fragments: 2,
          takeaway:
            'Attention is only one piece of a Transformer layer — unfused Residual + RMSNorm + SiLU ops have Arithmetic Intensity < 1 FLOP/byte and waste 70%+ of their runtime moving temporary tensors to/from HBM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <UnfusedVsFusedKernelSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Arithmetic Intensity of Unfused Ops
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For a BF16 tensor of size <MathFormula tex="M" /> elements, unfused <code>a = x + r</code> reads <MathFormula tex="4M" /> B and writes <MathFormula tex="2M" /> B for <MathFormula tex="1M" /> FLOP → <strong>0.17 FLOP/byte</strong> (vs. H100’s <strong>295 FLOP/byte</strong> ridge!). Unfused Residual+RMSNorm+SiLU touches HBM <strong>7 tensor passes</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Operator Fusion Law (Producer → Consumer in SRAM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Fusing Residual + RMSNorm + SiLU into <strong>one single kernel</strong> reads <MathFormula tex="x, r" /> once and writes <MathFormula tex="y" /> once (3 tensor passes instead of 7) — a direct <strong>2.3×–3× wall-clock speedup</strong> with identical math!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In a modern Llama/Qwen Transformer layer, large linear projections (<code>QKV</code>, <code>O</code>, <code>Gate/Up/Down</code> GEMMs) saturate Tensor Cores during prefill, while a swarm of small "glue" operations — <strong>RoPE</strong>, <strong>Residual Add</strong>, <strong>RMSNorm</strong>, <strong>SwiGLU (SiLU × Gate)</strong>, and <strong>Cross-Entropy Loss</strong> — sit between the GEMMs.
              </p>
              <p>
                In eager PyTorch, each glue op is a separate GPU kernel. Because GPU registers and on-chip SRAM are cleared between kernel launches, every intermediate tensor <code>a</code>, <code>b</code> must be written across the 3.35 TB/s HBM3 bus and immediately read back by the next kernel (<code>γ</code> is a tiny 1D <code>[d]</code> norm weight vector vs. the 7 large <code>[B·S, d]</code> activation tensor I/Os). In production training (e.g. Liger-Kernel, Megatron-Core, TorchInductor), fusing RMSNorm, RoPE, SwiGLU, and Fused Linear Cross-Entropy cuts non-GEMM layer time by <strong>3×–5×</strong> and saves gigabytes of activation HBM (for example, avoiding materializing a giant <code>[B × S, 128,256]</code> vocab logits tensor for Cross-Entropy!).
              </p>
              <Callout kind="production" title="Fused Linear Cross-Entropy (Vocab Bottleneck)">
                Llama 3’s vocabulary size is <code>128,256</code>. At batch×seq = 32,768 tokens in FP32, materializing the final logits tensor alone takes <code>32,768 × 128,256 × 4 B = 16.8 GiB</code>! Chunked fused Triton Cross-Entropy kernels (used in Liger-Kernel and Apple’s Cut Cross-Entropy) tile over tokens in SRAM and never materialize the full logits matrix in HBM.
              </Callout>
            </>
          ),
          terms: ['Kernel Fusion', 'Memory-Bound Operators', 'HBM Round-Trip Tax', 'Fused RMSNorm'],
        },
        {
          id: 'host-launch-overhead-cuda-graphs',
          title: 'Host Launch Overhead & CUDA Graphs',
          subtitle: 'When a 5 µs H100 decode kernel waits 15 µs for Python + CUDA driver dispatch — GPU sits 66%+ idle!',
          tag: 'Eliminating CPU Launch Bubbles',
          fragments: 3,
          takeaway:
            'At small batch sizes during LLM decode, Python + CUDA driver launch latency (10–20 µs) exceeds GPU kernel execution time (~5 µs); CUDA Graphs replay the entire decode step in one ~2 µs host call.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CudaGraphsTimelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why CPU Bound Happens on H100
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every eager PyTorch op walks Python → C++ <strong>ATen</strong> dispatcher (PyTorch’s core C++ tensor runtime) → CUDA driver → PCIe host-to-GPU queue (~10–20 µs). An H100 finishes a decode RMSNorm in <strong>3–5 µs</strong>, draining the GPU command queue!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. How CUDA Graphs Work
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Run one warmup pass inside a <strong>CUDA Stream</strong> capture block: CUDA records the exact DAG of kernels and fixed HBM pointers. On subsequent tokens, copy new inputs into the static buffers and call <code>graph.replay()</code> once!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. The Static-Shape Catch (Bucketing)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      CUDA Graphs freeze tensor shapes, pointer addresses, and control flow (no CPU-GPU sync like <code>.item()</code>!). Engines like vLLM pre-capture <strong>bucketed batch sizes</strong> (<code>1, 2, 4, 8, 16, 32...</code>) and pad live batches up!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>CUDA Stream</strong> is an in-order FIFO work queue on the GPU into which the CPU enqueues kernels asynchronously. For huge training GEMMs (each lasting 500–2,000 µs), a 15 µs CPU launch time is completely hidden because the CPU runs far ahead of the GPU.
              </p>
              <p>
                During <strong>low-latency LLM decode</strong> (small batch sizes 1–16 on an 8B model with 32 layers × ~10 kernels/layer = <strong>320 kernel launches per generated token!</strong>), each kernel takes only 3–8 µs on H100. Multiplying 320 launches × 15 µs = <strong>4.8 ms of pure CPU overhead per token</strong> — often doubling or tripling Inter-Token Latency (ITL) even though the GPU is idle!
              </p>
              <Callout kind="pitfall" title="Production CUDA Graph Footguns">
                1. <strong>Memory Footprint:</strong> Every captured batch-size bucket holds its own private activation memory pool (though vLLM/PyTorch share a single Graph Memory Pool across buckets to minimize overhead).<br />
                2. <strong>Silent Corruption Bug:</strong> If you pass a brand-new tensor allocation into <code>graph.replay()</code> instead of copying data <em>in-place</em> (<code>static_input.copy_(new_data)</code>), the graph keeps reading stale bytes from the old captured pointer!<br />
                3. <strong>No Dynamic Control Flow:</strong> Any <code>if tensor.sum() &gt; 0:</code> forces a CPU-GPU sync and fails capture immediately.
              </Callout>
            </>
          ),
          terms: ['Host Launch Overhead', 'CUDA Stream', 'CUDA Graphs', 'Batch Bucketing'],
        },
        {
          id: 'triton-block-programming-model',
          title: 'OpenAI Triton: Block-Level GPU Programming',
          subtitle: 'Tillet et al. (MAPL 2019) — write tiled tensor math in Python while the compiler handles threads, coalescing & SMEM',
          tag: 'Block-Level SPMD',
          fragments: 2,
          takeaway:
            'CUDA forces engineers to index individual threads, warp shuffles, and SMEM bank conflicts by hand; Triton raises the programming unit from one scalar thread to one SRAM tile (block).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CudaVsTritonModelSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SPMD Tiling &amp; Hardware Abstractions Automated
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      One Triton <em>program</em> (1 block via <code>tl.program_id</code>) loads a power-of-2 tile (<code>tl.arange</code>). The compiler automates <strong>memory coalescing</strong> (32 warp lanes merging contiguous HBM reads into one 128B cache-line transfer) and <strong>SMEM bank-conflict avoidance</strong> (preventing serialized 32-bank SRAM accesses).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Autotuning Tile Sizes Across GPUs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>@triton.autotune</code> benchmarks <code>BLOCK_SIZE</code>, <code>num_warps</code> (warps per block), and <code>num_stages</code> (async HBM→SMEM prefetch depth) on target GPUs (A100, H100, MI300X), caching the compiled NVIDIA <strong>PTX</strong> or AMD <strong>HSACO</strong> binary!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Philippe Tillet, H. T. Kung, and David Cox introduced <strong>Triton (ACM SIGPLAN MAPL 2019)</strong> to close the productivity gap between PyTorch and hand-tuned CUDA C++. The key insight is that almost all deep learning kernels — FlashAttention, fused RMSNorm, quantized GEMM, RoPE, softmax — operate on <strong>small contiguous 1D or 2D tiles</strong> that fit inside SM SRAM.
              </p>
              <p>
                In raw CUDA C++, engineers must manually enforce <strong>memory coalescing</strong> (aligning 32 warp lanes to contiguous addresses for 128-byte transactions), insert padding/<strong>swizzling</strong> (XOR address permutation) so 32-bit SRAM banks don’t serialize on <strong>bank conflicts</strong>, write explicit block barriers (<code>__syncthreads()</code>) and warp register shuffles (<code>__shfl_down_sync()</code>), and manage <strong>double-buffering</strong> (loading tile <code>j+1</code> while computing tile <code>j</code>). Triton’s <strong>MLIR</strong> (Multi-Level Intermediate Representation) compiler pipeline (<code>TritonIR → TritonGPUIR → LLVM IR → PTX / HSACO</code>) handles all of those automatically from block-level Python!
              </p>
              <Callout kind="research" title="Triton Powers Modern AI Compilers">
                Beyond human-authored custom kernels, Triton is the primary GPU code-generation target for <strong>PyTorch 2’s TorchInductor</strong>, <strong>FlexAttention</strong>, and <strong>JAX Pallas</strong> — plus Triton compiles to AMD ROCm GPUs (MI300X) and Intel XPU from the same Python source!
              </Callout>
            </>
          ),
          terms: ['OpenAI Triton', 'Block-Level SPMD', 'Triton Autotune', 'MLIR / PTX Codegen'],
          references: [
            {
              label: 'Triton: An Intermediate Language and Compiler for Tiled Neural Network Computations',
              authors: 'Philippe Tillet, H. T. Kung, David Cox',
              venue: 'ACM SIGPLAN MAPL',
              year: 2019,
            },
          ],
        },
        {
          id: 'triton-fused-rmsnorm-walkthrough',
          title: 'Triton Kernel Walkthrough: Fused Row-Wise RMSNorm',
          subtitle: '20 lines of Python compiling to a single coalesced SRAM kernel — zero intermediate HBM spills',
          tag: 'Code Walkthrough',
          takeaway:
            'With tl.program_id, power-of-2 block ranges, boundary masking, and on-chip tl.sum/tl.rsqrt reductions, 20 lines of Triton replace 3+ eager PyTorch kernels and hit ~90% of H100 HBM3 bandwidth.',
          visual: (
            <CodeWalkthrough
              title="Fused Row-Wise RMSNorm Kernel in OpenAI Triton"
              filename="fused_rmsnorm_triton.py"
              language="python"
              code={TRITON_RMSNORM_CODE}
              steps={[
                {
                  title: 'Kernel Signature & Compile-Time Tile Size',
                  tag: 'JIT ENTRY',
                  lines: [1, 2, 3],
                  explanation:
                    '@triton.jit compiles this Python function into GPU PTX via MLIR/LLVM. BLOCK_SIZE is marked tl.constexpr (power of 2 ≥ hidden dim N, e.g., 4096) so the compiler specializes register allocation and loop unrolling at compile time.',
                },
                {
                  title: 'Program ID, Block Offsets & Boundary Mask',
                  tag: 'SPMD TILING',
                  lines: [4, 5, 6, 7],
                  explanation:
                    'Launch grid = (num_rows,). Each GPU program grabs its unique token row via tl.program_id(0). cols = tl.arange(0, BLOCK_SIZE) constructs a vector of column indices, and mask = cols < N guards against out-of-bounds reads when N is not a power of 2.',
                },
                {
                  title: 'Single Coalesced HBM Load + FP32 Upcast',
                  tag: 'HBM → SRAM',
                  lines: [9, 10, 11, 12],
                  explanation:
                    'tl.load pulls the entire row x and norm weight w from HBM in vectorized 128-bit coalesced transactions! Masked-out lanes safely receive other=0.0 (crucial so padded lanes add 0 to the sum of squares). Upcasting x to FP32 prevents variance overflow.',
                },
                {
                  title: 'Pure On-Chip Reduction & Scaling (0 HBM I/O)',
                  tag: 'SRAM / REGS',
                  lines: [14, 15, 16, 17],
                  explanation:
                    'Squaring x_fp32, warp/block-reducing tl.sum across the entire row, computing reciprocal sqrt tl.rsqrt(mean_sq + eps), and multiplying by weight w ALL execute inside registers and on-chip SRAM — zero intermediate tensors ever touch HBM!',
                },
                {
                  title: 'Single Coalesced Write-Back to HBM',
                  tag: 'SRAM → HBM',
                  lines: [19, 20],
                  explanation:
                    'Cast y back to the input precision (BF16/FP16) and emit one single masked tl.store to HBM. Total HBM traffic: read X once + read W once + write Y once — saturating ~85–95% of H100’s 3.35 TB/s HBM3 bandwidth!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the exact same 20-line pattern generalizes to <strong>Fused Row-Wise Softmax</strong> (replace lines 15–17 with <code>row_max = tl.max(x_fp32, axis=0)</code>, <code>num = tl.exp(x_fp32 - row_max)</code>, <code>y = num / tl.sum(num, axis=0)</code> — setting <code>other=-float('inf')</code> in <code>tl.load</code> so padded lanes contribute <MathFormula tex="e^{-\infty} = 0" />!).
              </p>
              <Callout kind="pitfall" title="Watch the Padding Value (other=...)!">
                A classic Triton bug is using <code>other=0.0</code> for masked lanes in a <strong>Softmax</strong> kernel: since <MathFormula tex="e^{0} = 1" />, every out-of-bounds padded lane falsely adds <code>+1</code> to the softmax denominator! Use <code>other=0.0</code> for sum-of-squares (RMSNorm) and <code>other=-float('inf')</code> for Softmax / max reductions.
              </Callout>
              <Callout kind="production" title="What If Hidden Dim N Exceeds Single-Block SRAM?">
                For typical LLM hidden dimensions (<code>N = 4,096</code> or <code>8,192</code>), the entire row fits cleanly inside one block’s registers/SRAM (16–32 KB in FP32). If <code>N</code> is huge (e.g. <code>N = 128,256</code> vocab Softmax), you tile across columns in a <code>for</code> loop using the exact Online Softmax / Welford two-pass pattern from Section 5.1.1!
              </Callout>
            </>
          ),
          terms: ['tl.program_id', 'tl.arange', 'tl.load / tl.store', 'Boundary Masking', 'Fused RMSNorm'],
          references: [
            {
              label: 'Triton: An Intermediate Language and Compiler for Tiled Neural Network Computations',
              authors: 'Philippe Tillet, H. T. Kung, David Cox',
              venue: 'ACM SIGPLAN MAPL',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-fusion-triton-cudagraphs',
          title: 'Retrieval Check: Fusion, Triton & CUDA Graphs',
          subtitle: 'Spot a classic production bug when combining Triton kernels and CUDA Graphs',
          tag: 'Predict → Observe → Explain',
          visual: (
            <CheckQuestion
              scenario="You write a fused Triton row-softmax kernel with BLOCK_SIZE = 4096 for a hidden dimension N = 3072. To guard out-of-bounds indices (3072..4095), you write: x = tl.load(X_ptr + cols, mask=cols < N, other=0.0), then compute row_max = tl.max(x, 0) and exp(x - row_max) / tl.sum(exp(x - row_max), 0)."
              prompt="What subtle numerical bug happens when all valid logits in a row are negative (e.g., around −5.0)?"
              options={[
                {
                  id: 'a',
                  label: 'Padded lanes hold 0.0 (larger than −5.0!), hijacking row_max to 0.0 and adding 1,024 × e⁰ to the denominator',
                  detail: 'With other=-float("inf"), masked lanes never win tl.max and exp(-inf) = 0 adds zero to tl.sum.',
                },
                {
                  id: 'b',
                  label: 'The GPU throws an illegal memory access fault at index 3072 because mask does not guard tl.sum reductions',
                  detail: 'mask=cols < N guards memory loads at index 3072 and prevents out-of-bounds reads.',
                },
                {
                  id: 'c',
                  label: 'Nothing breaks — Triton automatically attaches the tl.load mask bitfield to all downstream tl.max and tl.sum reductions',
                  detail: 'Triton does not track load masks implicitly inside register tiles once loaded.',
                },
                {
                  id: 'd',
                  label: 'Triton refuses to compile because BLOCK_SIZE (4096) does not equal hidden dimension N (3072) at JIT time',
                  detail: 'Only BLOCK_SIZE must be a power of two; N can be any runtime dimension.',
                },
              ]}
              correctId="a"
              explanation="Triton does NOT propagate load masks implicitly into tl.max or tl.sum — once loaded, padded lanes are ordinary floating-point elements in your register tile! Setting other=0.0 injects 1,024 fake zeros that hijack row_max (when real logits are negative) and add 1,024 × e^(0 − row_max) to the softmax denominator! Always use the mathematical identity element for your reduction: other=-float('inf') for max/softmax, and other=0.0 for sums."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why (a) is correct:</strong> <code>mask=cols &lt; N</code> only guards the <code>tl.load</code> instruction; once values sit in registers, Triton treats padded lanes as normal floats. With <code>other=0.0</code>, those 1,024 out-of-bounds lanes hold <code>0.0</code>. When every real logit in the row is negative (e.g., around <code>−5.0</code>), <code>tl.max</code> returns <code>0.0</code> instead of the true max, and <code>tl.sum(exp(x - row_max))</code> adds <code>1,024 × e⁰ = 1,024</code> bogus mass to the denominator! Always pad with the reduction’s identity element: <code>other=-float(&#39;inf&#39;)</code> for max/softmax, <code>other=0.0</code> for sums.
              </p>
              <p>
                <strong>Why the distractors fail:</strong>
              </p>
              <ul>
                <li><strong>(b)</strong> is wrong because <code>mask</code> safely prevents any illegal HBM read at indices <code>3072..4095</code>.</li>
                <li><strong>(c)</strong> is false: Triton never carries load-mask metadata into downstream <code>tl.max</code> or <code>tl.sum</code> ops.</li>
                <li><strong>(d)</strong> confuses compile-time and runtime constraints: only <code>BLOCK_SIZE</code> must be a power of 2; <code>N</code> can be any runtime integer.</li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'torch-compile-and-kernel-strategy',
      number: '5.2.2',
      title: 'PyTorch 2 torch.compile Stack & Staff Kernel Decision Matrix',
      depth: 'sota',
      summary:
        'How PyTorch 2’s TorchDynamo, AOTAutograd, and TorchInductor compile eager Python into fused Triton kernels and CUDA Graphs automatically, how to hunt graph breaks and recompilation storms, and when Staff engineers choose torch.compile vs. Triton vs. CUTLASS/CUDA.',
      prerequisites: [
        'Section 5.2.1 (Kernel Fusion, CUDA Graphs, OpenAI Triton)',
      ],
      terms: [
        'torch.compile',
        'TorchDynamo (PEP 523)',
        'AOTAutograd',
        'TorchInductor',
        'Graph Break',
        'Dynamic Shapes & Guards',
        'CUTLASS / CuTe',
      ],
      slides: [
        {
          id: 'torch-compile-stack-architecture',
          title: 'PyTorch 2 torch.compile: Dynamo → AOTAutograd → Inductor',
          subtitle: 'Ansel et al. (ASPLOS 2024) — turning eager Python models into fused Triton kernels + CUDA Graphs automatically',
          tag: 'Compiler Architecture',
          fragments: 3,
          takeaway:
            'torch.compile keeps PyTorch’s eager Python ergonomics while capturing bytecode via TorchDynamo, tracing joint forward/backward graphs via AOTAutograd, and generating fused Triton kernels via TorchInductor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TorchCompileStackSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. TorchDynamo (CPython Hook)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Uses Python’s PEP 523 frame evaluation API to symbolically trace bytecode into an <strong>FX Graph</strong> of tensor ops, emitting lightweight <strong>Guards</strong> checking shapes/dtypes on future calls.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. AOTAutograd + Min-Cut
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Captures both forward AND backward passes ahead of time and solves a <strong>min-cut graph partitioning</strong> problem to decide which cheap ops to recompute vs. save — minimizing HBM traffic!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. TorchInductor Codegen
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Lowers core <strong>ATen</strong> (PyTorch&apos;s C++ tensor operator library) ops to loop-level IR, automatically fuses chains of pointwise + reduction ops into <strong>OpenAI Triton</strong> kernels, and optionally wraps execution in <strong>CUDA Graphs</strong> (<code>reduce-overhead</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before PyTorch 2 (Ansel et al., ASPLOS 2024), ML compilers faced a painful dilemma: static graph frameworks (TensorFlow 1, TorchScript) broke standard Python control flow, debugging, and third-party libraries, whereas eager execution suffered from unfused HBM round-trips and 15 µs Python launch latency.
              </p>
              <p>
                <strong>TorchDynamo</strong> solved graph capture cleanly by operating at the <strong>CPython bytecode level</strong>: whenever it encounters pure tensor operations, it stitches them into an FX graph; whenever it encounters unsupported arbitrary Python (e.g., logging, NumPy, data-dependent branching), it inserts a safe <em>graph break</em>, falls back to CPython for that statement, and resumes compiling right after!
              </p>
              <Callout kind="production" title="Choosing torch.compile Modes in Production">
                • <code>mode=&quot;default&quot;</code>: Fast compile time, fuses Triton kernels, zero extra CUDA Graph memory.<br />
                • <code>mode=&quot;reduce-overhead&quot;</code>: Wraps compiled graphs in <strong>CUDA Graphs</strong> — massive wins for small-batch inference/decode, but increases HBM footprint for static buffers.<br />
                • <code>mode=&quot;max-autotune&quot;</code>: Benchmarks Triton + CUTLASS GEMM templates (slow cold compile, best steady-state throughput for long training runs).
              </Callout>
            </>
          ),
          terms: ['torch.compile', 'TorchDynamo', 'FX Graph', 'AOTAutograd', 'TorchInductor'],
          references: [
            {
              label: 'PyTorch 2: Faster Machine Learning Through Dynamic Python Bytecode Transformation and Graph Compilation',
              authors: 'Jason Ansel, Edward Yang, Horace He, Natalia Gimelshein, et al.',
              venue: 'ASPLOS',
              year: 2024,
            },
          ],
        },
        {
          id: 'graph-breaks-and-dynamic-shapes',
          title: 'Production torch.compile Traps: Graph Breaks & Recompiles',
          subtitle: 'Why one stray .item() or unguarded dynamic sequence length silently destroys fusion and causes 10s latency spikes',
          tag: 'Production Forensics',
          takeaway:
            'A single graph break splits fusion and breaks CUDA Graphs; unguarded variable sequence lengths trigger JIT recompilation storms — diagnose both in seconds with TORCH_LOGS="graph_breaks,recompiles" and fullgraph=True.',
          visual: (
            <SequenceDiagram
              title="Tracing a Production torch.compile Graph Break & Recompilation Storm"
              actors={[
                { id: 'py', label: 'Python Model', sublabel: 'forward(x)' },
                { id: 'dyn', label: 'TorchDynamo', sublabel: 'Guards & Capture' },
                { id: 'ind', label: 'TorchInductor', sublabel: 'Triton Codegen' },
                { id: 'gpu', label: 'H100 GPU', sublabel: 'HBM + SMs' },
              ]}
              steps={[
                {
                  from: 'py',
                  to: 'dyn',
                  label: 'Call #1: x shape [1, 512, 4096]',
                  detail: 'TorchDynamo captures the bytecode frame, specializes shapes statically to S=512 by default, and installs a Guard checking x.shape == (1, 512, 4096).',
                  cost: 'Cold JIT',
                },
                {
                  from: 'dyn',
                  to: 'py',
                  label: 'TRAP 1: if x.max().item() > 10: → GRAPH BREAK!',
                  detail: '.item() forces a CPU–GPU synchronization to inspect a GPU value in Python! Dynamo splits the model into Graph A (before if) and Graph B (after if), preventing cross-boundary fusion and breaking single CUDA Graph capture.',
                  cost: 'Split + Sync!',
                  kind: 'fault',
                },
                {
                  from: 'dyn',
                  to: 'ind',
                  label: 'Compile Graph A & Graph B into Triton',
                  detail: 'TorchInductor compiles each fragment separately. Worse: tensors crossing the graph break must be materialized back out to HBM!',
                  cost: '2–15 s JIT',
                },
                {
                  from: 'py',
                  to: 'dyn',
                  label: 'TRAP 2: Call #2 arrives with S = 513 (Guard Miss!)',
                  detail: 'Next user prompt has length 513 instead of 512. The static shape guard fails → Dynamo triggers a brand-new Inductor recompile (multi-second tail-latency stall!), and after recompile_limit=8 silently falls back to uncompiled eager PyTorch!',
                  cost: 'Recompile Storm!',
                  kind: 'fault',
                },
                {
                  from: 'dyn',
                  to: 'gpu',
                  label: 'FIX: fullgraph=True + mark_dynamic(x, 1) (SymInt)',
                  detail: 'Marking sequence dim 1 symbolic via torch._dynamo.mark_dynamic(x, 1) (or dynamic=True) emits ONE shape-polymorphic Triton kernel parameterized by SymInt s0 — zero recompiles across all sequence lengths, and fullgraph=True fails fast in CI on any graph break!',
                  cost: '0 Recompiles ✓',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two operational failure modes account for 90% of Staff-level <code>torch.compile</code> debugging tickets in production AI fleets:
              </p>
              <ol>
                <li><strong>Silent Graph Breaks:</strong> Calling <code>.item()</code>, <code>.cpu()</code>, <code>.numpy()</code>, Python <code>print(tensor)</code>, or data-dependent <code>if tensor.any():</code> forces TorchDynamo to cut the graph in half. Always assert <code>torch.compile(model, fullgraph=True)</code> in CI for latency-critical hot paths so accidental breaks fail tests immediately instead of silently degrading production p99 latency.</li>
                <li><strong>Recompilation Storms &amp; Eager Fallback:</strong> In serving workloads where prompt length varies on every request (511, 512, 513, …), static guards miss repeatedly. After <code>torch._dynamo.config.recompile_limit</code> (default 8) misses, Dynamo gives up and executes uncompiled eager Python forever! Fix this by marking variable dimensions with <code>torch._dynamo.mark_dynamic(x, dim)</code> (or padding to bucketed lengths when using CUDA Graphs).</li>
              </ol>
              <Callout kind="production" title="Your First Diagnostic Command">
                Run with <code>TORCH_LOGS=&quot;graph_breaks,recompiles,guards&quot; python train.py</code> (or <code>torch._dynamo.explain(fn)(*args)</code>) to print the exact Python file and line number causing every graph break or guard miss!
              </Callout>
            </>
          ),
          terms: ['Graph Break', 'Runtime Guard', 'Recompilation Storm', 'Dynamic Shapes (SymInt)', 'fullgraph=True'],
          references: [
            {
              label: 'PyTorch 2: Faster Machine Learning Through Dynamic Python Bytecode Transformation and Graph Compilation',
              authors: 'Jason Ansel, Edward Yang, Horace He, Natalia Gimelshein, et al.',
              venue: 'ASPLOS',
              year: 2024,
              note: 'Sections 3–4: Guards, graph breaks, and SymPy-backed symbolic shapes.',
            },
          ],
        },
        {
          id: 'torch-compile-vs-xla-mlir',
          title: 'Compiler Landscape: torch.compile vs. XLA / GSPMD & MLIR',
          subtitle: 'Dynamic Python bytecode capture (Inductor/Triton) vs. static whole-program HLO (OpenXLA/TPU) & modern Python kernel DSLs',
          tag: 'Compiler Ecosystems',
          fragments: 3,
          takeaway:
            'torch.compile prioritizes dynamic PyTorch flexibility via bytecode guards and Triton codegen; OpenXLA requires static shapes in HLO to unlock whole-program algebraic fusion and GSPMD sharding across TPUs/GPUs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <KernelEscalationSvg />
              <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>PyTorch 2 <code>torch.compile</code></th>
                    <th>JAX / OpenXLA (HLO + GSPMD)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Graph Capture</td>
                    <td>Dynamic CPython bytecode (<code>TorchDynamo</code> + Guards + graph breaks)</td>
                    <td>Static whole-program tracing (<code>jax.jit</code> → pure functional <strong>StableHLO / HLO</strong>)</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Dynamic Shapes &amp; Python</td>
                    <td>Native <code>SymInt</code> dynamic dims + arbitrary Python via safe breaks</td>
                    <td>Recompiles per shape; zero side effects or dynamic Python allowed</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Distributed Sharding</td>
                    <td>Explicit/composable FSDP2 / Tensor Parallel (Ch 7) + Inductor</td>
                    <td><strong>GSPMD</strong> compiler auto-partitions single global HLO graph across TPU/GPU pods</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Codegen Target</td>
                    <td>Loop-level IR → <strong>OpenAI Triton</strong> / C++ / CUTLASS</td>
                    <td>HLO algebraic optimizer → LLVM / <strong>TPU Mosaic</strong> / GPU PTX (via <strong>MLIR</strong>)</td>
                  </tr>
                </tbody>
              </table>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. MLIR Multi-Level Lowering
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Modern AI compilers share <strong>MLIR</strong> dialects to lower progressively: high-level tensor ops (<code>StableHLO</code> / <code>TritonIR</code>) → hardware tile layouts (<code>TritonGPUIR</code>) → <code>LLVM IR</code> → PTX or TPU ISA.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. When OpenXLA + GSPMD Wins
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Fixed-shape pretraining on Google TPUs or large JAX GPU clusters: whole-program HLO sees across every layer boundary and overlaps collectives automatically via <strong>GSPMD</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. 2025–2026 Python Kernel DSLs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Bridging Triton and raw C++ CUTLASS: <strong>CuTe-DSL</strong> (powers FA-4 on Blackwell), <strong>PyTorch Helion</strong> (autotuned Triton generator), and <strong>ThunderKittens</strong> (C++ tile abstractions).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every major frontier training stack sits on one of two compiler philosophies: <strong>PyTorch 2’s incremental JIT</strong> (preserving eager Python semantics while fusing captured FX subgraphs into Triton) or <strong>OpenXLA’s whole-program static compiler</strong> (used by JAX, Google TPUs, and PyTorch/XLA).
              </p>
              <p>
                Under <strong>XLA / OpenXLA</strong>, the entire model step is traced into a pure-functional <strong>HLO (High-Level Optimizer)</strong> graph (interchanged via MLIR’s <code>StableHLO</code> dialect). Because shapes and control flow are static, XLA’s <strong>GSPMD</strong> (General and Scalable Parallelization for ML Computation Graphs) pass takes user sharding annotations on just a few tensors and propagates optimal SPMD sharding + AllReduce/ReduceScatter collectives across thousands of chips!
              </p>
              <Callout kind="research" title="Convergence on Python-Embedded Tile DSLs">
                Meanwhile, at the single-GPU kernel layer, engineers no longer want to choose strictly between Triton’s compiler magic and 3,000-line C++ CUTLASS templates. New Python-embedded DSLs like <strong>CuTe-DSL</strong> (used for FlashAttention-4), <strong>PyTorch Helion</strong>, and <strong>ThunderKittens</strong> expose explicit warp/TMEM/TMA tile primitives with Python-speed iteration!
              </Callout>
            </>
          ),
          terms: ['OpenXLA / HLO', 'GSPMD Sharding', 'StableHLO / MLIR', 'CuTe-DSL / Helion / ThunderKittens'],
        },
        {
          id: 'kernel-engineering-decision-matrix',
          title: 'Staff Decision Matrix: torch.compile vs. Triton vs. CUTLASS',
          subtitle: 'Choosing the highest-leverage layer & profiling first with nsys / ncu before writing custom PTX',
          tag: 'Systems Engineering Tradeoffs',
          fragments: 3,
          takeaway:
            'Profile first with nsys and ncu; default to torch.compile (80–95% peak), drop to Triton for custom memory-bound tiles, and reserve CUTLASS/CuTe-DSL strictly for Hopper/Blackwell GEMM & FlashAttention.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <KernelEscalationSvg />
              <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                <thead>
                  <tr>
                    <th>Layer</th>
                    <th>Engineering Cost</th>
                    <th>Peak Perf</th>
                    <th>Production Sweet Spot</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>
                      1. torch.compile
                    </td>
                    <td>1 line (hours for breaks)</td>
                    <td className="mono" style={{ color: 'var(--ok)' }}>80–95%</td>
                    <td>
                      Elementwise chains, RMSNorm/SwiGLU, FlexAttention, CUDA Graphs
                    </td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                      2. OpenAI Triton
                    </td>
                    <td>20–150 LOC Python (days)</td>
                    <td className="mono" style={{ color: 'var(--accent)' }}>85–95%</td>
                    <td>
                      Fused Cross-Entropy, W4A16/FP8 (Ch 6), PagedAttention (Ch 10), AMD/NVIDIA
                    </td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>
                      3. CUTLASS / CuTe
                    </td>
                    <td>500–3,000 LOC (weeks+)</td>
                    <td className="mono" style={{ color: 'var(--warn)' }}>95–100%</td>
                    <td>
                      Peak FP8/FP4 GEMM, FA-3 (<code>setmaxnreg</code>), Blackwell <code>tcgen05</code>/UMMA persistent kernels
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Profile Timeline (Nsight Systems)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Run <code>nsys profile -t cuda,nvtx,osrt --cuda-graph-trace=node</code>. Idle gaps between kernels mean <strong>CPU launch bound</strong> (use CUDA Graphs, not a faster kernel!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Kernel Roofline (Nsight Compute)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Run <code>ncu --metrics sm__throughput.avg.pct_of_peak_sustained_elapsed,dram__bytes.sum</code> to check if a single kernel is SM-compute or HBM-bandwidth bound.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. CUTLASS/CuTe for Silicon Frontier
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Reserve C++/CuTe-DSL for kernels dominating &gt;30% of cluster hours (FP8/FP4 GEMM, FA-3/4, cluster multicast across SMs, persistent SM-resident loops).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>NVIDIA CUTLASS (and its layout algebra CuTe)</strong> is a C++ template library providing building blocks for Tensor Core GEMMs, Hopper TMA/WGMMA pipelines, and Blackwell 5th-gen Tensor Core UMMA (<code>tcgen05.mma</code>) instructions, including <strong>persistent kernels</strong> (thread blocks stay resident on SMs looping over tiles) and <strong>cluster multicast</strong> (broadcasting one HBM load across multiple SMs in a thread-block cluster). Glossary pointers: <strong>W4A16</strong> (4-bit weights, 16-bit activations) is covered in Ch 6; <strong>PagedAttention</strong> is covered in Ch 10.
              </p>
              <p>
                <strong>Exact Profiling Commands for Production Debugging:</strong>
              </p>
              <ul>
                <li><strong>Timeline &amp; CUDA Graph node capture:</strong> <code>nsys profile -t cuda,nvtx,osrt --cuda-graph-trace=node python infer.py</code></li>
                <li><strong>Per-kernel SM compute vs. DRAM bytes:</strong> <code>ncu --metrics sm__throughput.avg.pct_of_peak_sustained_elapsed,dram__bytes.sum python kernel_bench.py</code></li>
              </ul>
              <Callout kind="pitfall" title="Batch-Invariant Floating-Point Nondeterminism">
                Floating-point addition is <strong>non-associative</strong>: <MathFormula tex="(a + b) + c \neq a + (b + c)" /> in finite precision. Changing request batch size, Split-K chunk count, or atomic reduction scheduling alters parallel tree-reduction order in GEMM and FlashDecoding kernels — causing identical prompts to produce slightly different logits across batch sizes! Production eval/RL pipelines requiring bitwise reproducibility must enforce batch-invariant reduction trees (fixed tile/split schedules).
              </Callout>
              <Callout kind="invariant" title="Chapter 5 → Chapter 6 Bridge">
                We have now eliminated wasted HBM traffic via FlashAttention SRAM tiling, kernel fusion, and CUDA Graphs. Next in <strong>Chapter 6 (Quantization &amp; Low-Precision Numerics)</strong>, we attack the remaining HBM bytes directly: shrinking weights, activations, and KV caches from 16 bits down to 8-bit FP8 and 4-bit INT4/FP4!
              </Callout>
            </>
          ),
          terms: ['CUTLASS / CuTe', 'Nsight Systems (nsys)', 'Nsight Compute (ncu)', 'Batch-Invariant Nondeterminism'],
        },
        {
          id: 'check-compiler-stack-sota',
          title: 'Retrieval Check: Diagnosing a Production Compiler Regression',
          subtitle: 'Apply your full Chapter 5 toolkit to an actual LLM serving latency incident',
          tag: 'Predict → Observe → Explain',
          visual: (
            <CheckQuestion
              scenario="Your team wraps an LLM decode loop with torch.compile(model, mode='reduce-overhead') in production. The first 8 user requests take 4 seconds each (JIT compilation), and every subsequent request runs at the EXACT same slow speed as uncompiled eager PyTorch — with 12 µs idle gaps between every 4 µs kernel in Nsight Systems."
              prompt="What root cause explains BOTH the 8 slow compilations AND the permanent fallback to slow eager execution with GPU idle gaps?"
              options={[
                {
                  id: 'a',
                  label: 'Triton kernels cannot run on Hopper H100 GPUs in reduce-overhead mode, forcing TorchInductor to fall back to eager CUDA',
                  detail: 'TorchInductor natively generates Triton and CUDA Graph wrappers on Hopper.',
                },
                {
                  id: 'b',
                  label: 'Varying sequence lengths missed static shape guards 8 times, hitting recompile_limit=8 and permanently reverting to eager Python',
                  detail: 'Fix via torch._dynamo.mark_dynamic(x, seq_dim) or bucketed padding for CUDA Graphs.',
                },
                {
                  id: 'c',
                  label: 'FlashAttention-2 triggered 12 µs HBM3 bank conflicts on every decode kernel, stalling Tensor Cores for 8 warmup iterations',
                  detail: 'HBM3 does not have SMEM bank conflicts, and idle gaps come from CPU launch overhead.',
                },
                {
                  id: 'd',
                  label: 'AOTAutograd compiled the backward pass during inference, running 8 redundant min-cut recomputations before disabling torch.compile',
                  detail: 'Inference under torch.inference_mode() skips AOTAutograd backward tracing completely.',
                },
              ]}
              correctId="b"
              explanation="The exact magic number 8 is TorchDynamo’s default recompile_limit! Because every live user prompt had a slightly different sequence length, static shape guards missed 8 times in a row, burning 8 cold compiles and then permanently bailing out to uncompiled eager PyTorch — re-introducing Python host launch bubbles (12 µs idle gaps between 4 µs GPU kernels!). Marking the sequence dimension dynamic (mark_dynamic) or bucketing decode lengths for CUDA Graph replay eliminates the recompilation storm immediately."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why (b) is correct:</strong> The clue “first 8 requests compile in 4s each, then permanent eager speed with 12 µs idle gaps” matches TorchDynamo’s default <code>recompile_limit = 8</code>. Each variable sequence length misses the static shape guard, burning a cold recompile until the 8-miss cap triggers a permanent silent fallback to uncompiled eager Python — bringing back the CPU host launch bubbles visible in Nsight Systems. Marking the sequence dimension symbolic (<code>mark_dynamic</code>) or padding to fixed buckets eliminates the storm.
              </p>
              <p>
                <strong>Why the distractors fail:</strong>
              </p>
              <ul>
                <li><strong>(a)</strong> is false: TorchInductor natively generates Triton kernels and CUDA Graph wrappers on Hopper H100 GPUs.</li>
                <li><strong>(c)</strong> mixes up hardware terms: bank conflicts happen in SMEM, not HBM3, and 12 µs inter-kernel gaps in <code>nsys</code> are the classic signature of CPU dispatch latency.</li>
                <li><strong>(d)</strong> is wrong because <code>torch.inference_mode()</code> skips backward-pass tracing and AOTAutograd min-cut recomputation.</li>
              </ul>
              <p>
                Always check <code>TORCH_LOGS=&quot;recompiles,graph_breaks&quot;</code> first whenever <code>torch.compile</code> regresses in serving.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
