import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function NonAssocTreeSvg() {
  return (
    <svg
      viewBox="0 0 740 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Floating-point non-associativity showing two reduction orders producing different bit patterns even on the exact same GPU kernel input"
    >
      {/* Left: Order A */}
      <rect x="20" y="14" width="335" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="187" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Schedule A: (10¹⁶ + (−10¹⁶)) + 1.0
      </text>
      <rect x="52" y="54" width="160" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="132" y="74" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        10¹⁶ + (−10¹⁶) = 0.0
      </text>
      <line x1="132" y1="86" x2="187" y2="112" stroke="var(--accent)" strokeWidth="2" />
      <line x1="275" y1="86" x2="187" y2="112" stroke="var(--accent)" strokeWidth="2" />
      <rect x="235" y="54" width="80" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="275" y="74" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        + 1.0
      </text>
      <rect x="122" y="114" width="130" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="187" y="137" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Result = 1.0
      </text>
      <text x="187" y="172" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        e.g., Thread block 0 finishes before block 1
      </text>

      {/* Right: Order B */}
      <rect x="385" y="14" width="335" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="552" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Schedule B: 10¹⁶ + ((−10¹⁶) + 1.0)
      </text>
      <rect x="415" y="54" width="80" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="455" y="74" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        10¹⁶
      </text>
      <rect x="515" y="54" width="180" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="605" y="74" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        −10¹⁶ + 1.0 = −10¹⁶!
      </text>
      <line x1="455" y1="86" x2="552" y2="112" stroke="var(--danger)" strokeWidth="2" />
      <line x1="605" y1="86" x2="552" y2="112" stroke="var(--danger)" strokeWidth="2" />
      <rect x="487" y="114" width="130" height="36" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="552" y="137" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Result = 0.0
      </text>
      <text x="552" y="172" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        e.g., atomicAdd arrives in different warp order
      </text>
    </svg>
  );
}

export const denormalsAndReproducibilityTopic: Topic = {
  id: 'denormals-and-reproducibility',
  number: '8.3',
  title: 'Denormal CPU Stalls via perf & Bitwise GPU Reproducibility',
  summary:
    'Hunting down 10–100× mystery slowdowns caused by subnormal microcode assists in production CPU services, and achieving bitwise reproducibility across non-associative parallel GPU reductions.',
  status: 'ready',
  sections: [
    {
      id: 'denormal-perf-triage',
      number: '8.3.1',
      title: 'Subnormal/Denormal CPU Stalls & Triaging with perf',
      depth: 'internals',
      summary:
        'Why decaying exponentials, audio filters, and sparse gradients suddenly trigger 100× latency spikes—and how to prove it in 10 seconds with Linux perf.',
      terms: ['Denormal / Subnormal', 'Microcode assist', 'fp_assist', 'MXCSR', 'FTZ (Flush-To-Zero)', 'DAZ (Denormals-Are-Zero)', 'perf stat'],
      slides: [
        {
          id: 'denormal-latency',
          title: 'The Silent 50× CPU Cliff: Denormal Microcode Assists',
          subtitle: 'When a decaying tail enters [10⁻⁴⁵, 1.18×10⁻³⁸] in FP32, hardware FPU exits fast pipeline!',
          tag: 'Production',
          takeaway: 'Denormal floats preserve gradual underflow—but on many x86 CPUs they trap into microcode (~100+ cycles/op instead of 1 cycle!).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical x86 Instruction Latency: Normal vs. Denormal FP32 Multiply"
                defaultScale="log"
                items={[
                  { label: 'Normal FP32 MUL (pipelined)', sublabel: 'Throughput: 2 per cycle (AVX)', value: 4, displayValue: '3–4 cycles', tone: 'ok' },
                  { label: 'With FTZ + DAZ enabled (MXCSR)', sublabel: 'Clamps subnormals to 0 in HW', value: 4, displayValue: '3–4 cycles', tone: 'teal' },
                  { label: 'Denormal FP32 MUL (microcode)', sublabel: 'Pipeline flush + assist trap!', value: 140, displayValue: '100–200 cycles!', tone: 'danger' },
                ]}
                footnote="Note: Modern Apple Silicon & newer Intel/AMD microarchitectures sped up SOME subnormals, yet legacy x86 servers & AVX-512 tails still suffer severe fp_assist stalls!"
              />
              <div className="lab-banner">
                <span style={{ fontSize: '0.83rem' }}>
                  Classic triggers: decaying audio IIR reverb tails, neural-net dropout/L2 weight decay, exponential moving averages (EMA), and sparse MCMC likelihoods approaching zero.
                </span>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                <strong>How this shows up in production:</strong> Your p99 latency suddenly spikes 20× during quiet audio segments or near the end of an optimization run—while CPU utilization sits at 100%, allocations are zero, and flame graphs point at an innocent-looking line like <span className="mono">y = a * x + b</span>!
              </p>
              <p>
                <strong>Recall the hardware boundary:</strong> FMA datapaths and gate-level IEEE circuits belong to Computer Architecture; here we diagnose the symptom and choose the safe numerical mitigation (<span className="mono">FTZ</span>/<span className="mono">DAZ</span> vs. scaling vs. additive epsilon).
              </p>
            </div>
          ),
        },
        {
          id: 'denormal-perf-code',
          title: 'Diagnosing fp_assist Stalls with perf & Toggling FTZ/DAZ',
          subtitle: 'Verify first with hardware counters before flipping MXCSR flags',
          tag: 'Code',
          takeaway: 'Never guess—check fp_assist counters with perf stat, then enable FTZ/DAZ only where gradual underflow is provably unnecessary.',
          visual: (
            <CodeWalkthrough
              title="Staff Triage: Measuring & Fixing Denormal Stalls"
              filename="triage_denormals.sh"
              language="bash"
              code={`# 1. Measure x86 FP microcode assists directly via perf
perf stat -e cycles,instructions,fp_assist.any,assists.any ./my_svc

# Healthy run: fp_assist.any ≈ 0
# Denormal cliff: fp_assist.any in millions–billions, IPC drops < 0.3!

# 2. Pinpoint exact hot instruction triggering stalls
perf record -e fp_assist.any:pp ./my_svc && perf report

# 3. Quick C/C++ fix (per-thread MXCSR register, SSE/AVX):
#    _MM_SET_FLUSH_ZERO_MODE(_MM_FLUSH_ZERO_ON);       // FTZ (outputs)
#    _MM_SET_DENORMALS_ZERO_MODE(_MM_DENORMALS_ZERO_ON); // DAZ (inputs)`}
              steps={[
                {
                  title: 'Check fp_assist.any hardware counter',
                  lines: [1, 5],
                  tag: 'TRIAGE',
                  explanation: 'High fp_assist.any paired with low IPC (instructions per cycle < 0.4) is the smoking-gun fingerprint of denormal microcode traps—instant 10-second proof!',
                },
                {
                  title: 'Locate the exact offending loop',
                  lines: [7, 8],
                  tag: 'PROFILE',
                  explanation: 'Precise event sampling (:pp) points directly at the exact multiply or add instruction encountering subnormal values.',
                },
                {
                  title: 'Enable MXCSR FTZ & DAZ per thread (with care!)',
                  lines: [10, 12],
                  tag: 'MITIGATE',
                  explanation: 'Note: DAZ/FTZ is per-thread state (x86 MXCSR). In Python/C++ libraries (like -ffast-math or torch.set_flush_denormal(True)), flipping it globally can silently break third-party code expecting gradual underflow (e.g., x != y => x - y != 0)!',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <Callout kind="pitfall" title="The Subtle Invariant Broken by FTZ/DAZ">
                IEEE 754 subnormals exist specifically so that <MathFormula tex="x \ne y \iff x - y \ne 0" /> holds everywhere (even near <MathFormula tex="10^{-38}" />). With FTZ enabled, two distinct tiny normals can subtract to <strong>exact zero</strong>, causing surprise divide-by-zero <span className="mono">NaN</span>s in solvers that only checked <span className="mono">if (a != b)</span>!
              </Callout>
            </div>
          ),
        },
      ],
    },
    {
      id: 'gpu-bitwise-reproducibility',
      number: '8.3.2',
      title: 'Bitwise GPU Reproducibility Across Non-Associative Reductions',
      depth: 'sota',
      summary:
        'Why identical seeds and inputs produce slightly different logits across runs on GPUs—and the modern deterministic reduction toolbox (2024–2026).',
      terms: ['Non-associativity', 'atomicAdd non-determinism', 'Split-K', 'Fixed-order tree', 'Superaccumulator', 'Ozaki scheme', 'Deterministic algorithms'],
      slides: [
        {
          id: 'repro-nonassoc',
          title: 'Why Identical GPU Runs Produce Different Bits',
          subtitle: 'Floating-point addition is commutative (a + b = b + a), NOT associative!',
          tag: 'Primer',
          takeaway: 'Any parallel reduction whose arrival order varies across runs (atomicAdd, dynamic batching, variable split-K) changes final ULP bits—and flips greedy LLM tokens!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NonAssocTreeSvg />
              <div className="lab-banner">
                <span style={{ fontSize: '0.84rem' }}>
                  Even a <strong>1-ULP difference</strong> (<MathFormula tex="\sim 10^{-7}" /> in FP32) in a single Transformer layer cascades exponentially across 80 layers—causing RL policy divergence, flaky CI regression tests, and non-reproducible LLM greedy decoding!
                </span>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                A famous 2025 realization in production LLM serving (e.g., batch-invariance investigations at Thinking Machines / vLLM): even at <span className="mono">temperature = 0</span>, the <strong>exact same prompt</strong> can output different tokens simply because other users joined the batch—changing the GPU matrix-multiply tile size and Split-K reduction order!
              </p>
              <p>
                There are <strong>four main sources</strong> of GPU non-determinism:
              </p>
              <ol>
                <li><strong><span className="mono">atomicAdd</span> scatter races</strong> (e.g., <span className="mono">scatter_add</span>, EmbeddingBag backward, unsorted COO→CSR).</li>
                <li><strong>Split-K / dynamic tile shapes</strong> (cuBLAS / FlashAttention chooses different K-reduction trees for batch=1 vs. batch=17).</li>
                <li><strong>Multi-GPU AllReduce topology changes</strong> (ring vs. tree NCCL scheduling across different node counts).</li>
                <li><strong>Non-deterministic cuDNN autotuning</strong> (picking fastest kernel per run).</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'repro-solutions',
          title: 'Four Ways to Achieve Bitwise Reproducibility (Cost vs. Exactness)',
          subtitle: 'From practical PyTorch flags to exact superaccumulators and Ozaki slicing',
          tag: 'SOTA',
          fragments: 1,
          takeaway: 'Deterministic fixed-order trees cost 5–20% throughput; batch-invariant kernels and exact Kulisch/Ozaki accumulators eliminate order dependence entirely!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Technique</th>
                      <th>How It Works</th>
                      <th>Bitwise Identical Across...</th>
                      <th>Perf Overhead</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Fixed-Order Tree Reduction</strong></td>
                      <td>Replace <span className="mono">atomicAdd</span> with segmented sort / deterministic 2-pass tree</td>
                      <td>Repeated runs on <em>same</em> GPU &amp; batch shape</td>
                      <td style={{ color: 'var(--ok)' }}>Low–Mod (5–20%)</td>
                    </tr>
                    <tr>
                      <td><strong>Batch-Invariant Kernels</strong></td>
                      <td>Lock tile size &amp; split-K independent of batch size (LLM serving)</td>
                      <td>Different batch sizes &amp; concurrent requests!</td>
                      <td style={{ color: 'var(--warn)' }}>Moderate (15–35%)</td>
                    </tr>
                    <tr>
                      <td><strong>Integer / Fixed-Point Accum.</strong></td>
                      <td>Scale floats into wide int64/int128 accumulator (integer add IS associative!)</td>
                      <td>ANY thread order, ANY GPU, ANY batch!</td>
                      <td style={{ color: 'var(--warn)' }}>Moderate</td>
                    </tr>
                    <tr>
                      <td><strong>Kulisch Superaccumulator / Ozaki</strong></td>
                      <td>Exact wide fixed-point register array (or split FP64 into INT8/FP16 slices on Tensor Cores!)</td>
                      <td>EXACT rounded result independent of order!</td>
                      <td style={{ color: 'var(--purple)' }}>Low on Tensor Cores (Ozaki!)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Enabling Deterministic Mode in PyTorch">
                  Set <span className="mono">CUBLAS_WORKSPACE_CONFIG=:4096:8</span> and call <span className="mono">torch.use_deterministic_algorithms(True)</span> (plus <span className="mono">torch.backends.cudnn.benchmark = False</span>). Remember: this guarantees determinism on <strong>identical hardware + versions + batch shapes</strong>—cross-hardware bitwise equality requires fixed-order/superaccumulator arithmetic!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the sleek 2024–2026 research breakthrough: the <strong>Ozaki scheme</strong> splits high-precision floats (even FP64!) into several non-overlapping low-precision integer slices, runs exact integer matrix multiplies on insanely fast <strong>INT8/Tensor Cores</strong>, and recombines them—simultaneously delivering <em>faster</em> FP64 emulation AND exact associative accumulation!
              </p>
            </div>
          ),
        },
        {
          id: 'repro-check-q',
          title: 'Retrieval Check: Debugging Non-Deterministic LLM Outputs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An inference API runs greedy decoding (temperature = 0, fixed seed) on identical hardware with PyTorch. A test prompt gives slightly different output tokens whenever other unrelated user requests are batched alongside it."
              prompt="What is the root numerical cause, and which fix directly solves batch-size invariance?"
              options={[
                { id: 'a', label: 'The GPU random number generator leaked entropy between concurrent requests.', detail: 'Temperature 0 still samples randomly.' },
                { id: 'b', label: 'Denormal CPU stalls corrupted the tokenizer embeddings.', detail: 'Subnormals flip greedy argmax.' },
                { id: 'c', label: 'Different batch sizes trigger different GEMM/Split-K/reduction tile schedules; floating-point non-associativity shifts logits by ULPs and flips argmax.', detail: 'Use batch-invariant fixed-reduction kernels (or exact integer/superaccumulator reductions).' },
                { id: 'd', label: 'Floating-point addition is non-commutative, so reordering rows flips signs.', detail: 'a + b ≠ b + a in IEEE 754.' },
              ]}
              correctId="c"
              explanation="IEEE 754 addition IS commutative (a + b = b + a), so swapping two inputs gives the same sum. It is NOT associative ((a+b)+c ≠ a+(b+c)): changing batch size alters cuBLAS/attention reduction trees, creating tiny ULP rounding shifts that cascade and flip near-tie argmax tokens. Batch-invariant kernels lock the reduction tree regardless of batch size."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Congratulations on finishing Chapters 5–8 of <strong>Book #41 Numerical Computing</strong>! You now own the complete numerical stability stack from IEEE 754 rounding &amp; Kahan through complex-step/Gauss/Tanh–Sinh/QMC/FFT, stiff ODEs/Verlet/CFL, sparse reordering/Krylov/AMG, all the way to Online Softmax, Welford, MXFP8/NVFP4, denormal <span className="mono">perf</span> triage, and bitwise GPU reproducibility!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
