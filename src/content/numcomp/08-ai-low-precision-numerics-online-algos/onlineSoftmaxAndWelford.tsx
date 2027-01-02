import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  MathFormula,
} from '@/primitives';
import { OnlineSoftmaxWelfordFp8Lab } from './labs/OnlineSoftmaxWelfordFp8Lab';

function OnlineSoftmaxFlowSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 3-pass safe softmax hitting HBM three times vs 1-pass Online Softmax streaming tile by tile with rescaling factor exp(m_old - m_new)"
    >
      {/* Top Row: Classic 3-pass */}
      <text x="20" y="26" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Classic Safe Softmax (3 HBM passes — memory bound!)
      </text>
      {[
        { x: 20, w: 195, text: 'Pass 1: max m = max(xᵢ)', sub: 'Read N logits' },
        { x: 265, w: 205, text: 'Pass 2: ℓ = Σ exp(xᵢ − m)', sub: 'Read N logits again' },
        { x: 520, w: 215, text: 'Pass 3: oᵢ = exp(xᵢ−m) / ℓ', sub: 'Read + write N values' },
      ].map((b, i) => (
        <g key={b.text}>
          <rect x={b.x} y="38" width={b.w} height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x={b.x + b.w / 2} y="59" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">
            {b.text}
          </text>
          <text x={b.x + b.w / 2} y="75" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
            {b.sub}
          </text>
          {i < 2 && <text x={b.x + b.w + 25} y="66" textAnchor="middle" fontSize="16" fill="var(--danger)">→</text>}
        </g>
      ))}

      {/* Bottom Row: Online 1-pass */}
      <text x="20" y="118" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Online Softmax / FlashAttention (1 streaming pass — fuses directly with PV!)
      </text>
      <rect x="20" y="130" width="215" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="128" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Tile 1 (in SRAM)
      </text>
      <text x="128" y="170" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        m₁, ℓ₁, O₁
      </text>

      <text x="262" y="164" textAnchor="middle" fontSize="16" fill="var(--ok)">→</text>

      <rect x="290" y="130" width="250" height="58" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="415" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Tile 2: Rescale Old State!
      </text>
      <text x="415" y="168" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        α = exp(m_old − m_new)
      </text>
      <text x="415" y="181" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        ℓ ← α·ℓ + ℓ_tile · O ← α·O + P_tile·V
      </text>

      <text x="566" y="164" textAnchor="middle" fontSize="16" fill="var(--ok)">→</text>

      <rect x="594" y="130" width="141" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="665" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        End: Divide Once
      </text>
      <text x="665" y="170" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        O_final = O / ℓ
      </text>
    </svg>
  );
}

export const onlineSoftmaxAndWelfordTopic: Topic = {
  id: 'online-softmax-and-welford',
  number: '8.1',
  title: 'Online Softmax, FlashAttention Rescaling & Welford Variance',
  summary:
    'One-pass numerically exact algorithms that keep modern LLM training and inference free from overflow, underflow, and catastrophic cancellation without extra memory passes.',
  status: 'ready',
  sections: [
    {
      id: 'online-softmax-section',
      number: '8.1.1',
      title: 'Log-Sum-Exp Shift & Online Softmax Rescaling',
      depth: 'mechanism',
      summary:
        'From naive exp overflow to the exact 1-pass (m, ℓ) recurrence powering FlashAttention (note: GPU warp/SRAM kernel tiling lives in Book ML).',
      terms: ['Log-sum-exp trick', 'Online Softmax', 'FlashAttention rescaling', 'Milakov–Gimelshein', 'Overflow / Underflow'],
      slides: [
        {
          id: 'softmax-primer',
          title: 'Why Naive Softmax Explodes at x = 89 (FP32) or x = 710 (FP64)',
          subtitle: 'Vocabulary primer + the shift invariance that makes Softmax safe',
          tag: 'Primer',
          takeaway: 'Subtracting any constant c from all logits leaves Softmax mathematically identical—choosing c = max(x) guarantees exp(xᵢ − m) ∈ (0, 1]!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title">Naive Softmax (Broken!)</div>
                  <MathFormula display tex="p_i = \frac{e^{x_i}}{\sum_j e^{x_j}}" />
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--danger)' }}>
                    FP16 overflows at <strong>x = 11.1</strong>! FP32 overflows at <strong>88.7</strong>! Once one logit hits <span className="mono">+Inf</span>, output becomes <span className="mono">Inf / Inf = NaN</span>.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title">Safe Shifted Softmax</div>
                  <MathFormula display tex="p_i = \frac{e^{x_i - m}}{\sum_j e^{x_j - m}}, \quad m = \max_j x_j" />
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--ok)' }}>
                    Every exponent satisfies <MathFormula tex="x_i - m \le 0 \implies e^{x_i - m} \in [0, 1]" />. Impossible to overflow, and denominator <MathFormula tex="\ge 1" /> (never zero!).
                  </p>
                </div>
              </div>
              <OnlineSoftmaxFlowSvg />
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the same trick works for <strong>Log-Sum-Exp</strong>: <MathFormula tex="\operatorname{LSE}(x) = m + \log\!\left(\sum_j e^{x_j - m}\right)" />.
              </p>
              <p>
                Safe 3-pass Softmax solves overflow, yet it has to know <MathFormula tex="m = \max(x)" /> <em>before</em> computing the sum. For long-context Transformers (128k–1M tokens), materializing the full <MathFormula tex="N \times N" /> attention matrix in GPU HBM breaks memory capacity. <strong>Online Softmax</strong> (Milakov &amp; Gimelshein 2018) fixes this numerically with a 1-pass running state <MathFormula tex="(m, \ell)" />!
              </p>
            </div>
          ),
        },
        {
          id: 'online-softmax-derivation',
          title: 'Proving Online Softmax Rescaling Is Exact (Up to Rounding)',
          subtitle: 'Merging two arbitrary tiles A and B with zero recomputation',
          tag: 'Derivation',
          takeaway: 'Multiplying the old sum ℓ_A by exp(m_A − m_new) retroactively changes its baseline from m_A to m_new in a single scalar multiply!',
          visual: (
            <Derivation
              title="Exact Associative Merge of Online Softmax Statistics"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Tile A and Tile B maintain local (max, shifted-sum)',
                  tex: '(m_A, \\ell_A) = \\Big(\\max_{i\\in A} x_i,\\; \\sum_{i\\in A} e^{x_i - m_A}\\Big), \\qquad (m_B, \\ell_B)',
                  note: 'Both sums are bounded and overflow-free inside their own tile.',
                },
                {
                  label: 'Combine maxes and rescale each sum to the new baseline',
                  tex: 'm_{AB} = \\max(m_A, m_B), \\qquad \\ell_{AB} = \\ell_A\\,e^{m_A - m_{AB}} + \\ell_B\\,e^{m_B - m_{AB}}',
                  note: 'Because m_A − m_AB ≤ 0 and m_B − m_AB ≤ 0, both rescaling factors stay safely inside (0, 1]!',
                },
                {
                  label: 'Extend directly to FlashAttention output accumulator O',
                  tex: 'O_{AB} = O_A\\,e^{m_A - m_{AB}} + O_B\\,e^{m_B - m_{AB}}, \\qquad \\text{Attention} = \\frac{O_{\\text{all}}}{\\ell_{\\text{all}}}',
                  note: 'Exact algebraic equivalence to full softmax—and associative! That lets FlashDecoding split long KV caches across GPUs in parallel.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                <strong>Sibling boundary note:</strong> GPU shared-memory warp tiling and Tensor Core scheduling for FlashAttention-2/3 live in our Machine Learning Systems book; here we own the <em>numerical rescaling invariant</em> that prevents overflow/underflow and enables associative parallel reduction.
              </p>
              <Callout kind="production" title="Subtle Base-2 Optimization (FlashAttention-2/3)">
                GPUs compute <span className="mono">exp2f(x)</span> directly in SFU hardware (faster than <span className="mono">expf</span>!). Kernels multiply logits by <MathFormula tex="\log_2(e) \approx 1.442695" /> once and run the entire online softmax recurrence in base 2! Watch out: use FP32 accumulators for <MathFormula tex="(m, \ell, O)" /> even when <MathFormula tex="Q, K, V" /> are FP16/BF16/FP8!
              </Callout>
            </div>
          ),
        },
      ],
    },
    {
      id: 'welford-variance-section',
      number: '8.1.2',
      title: 'Welford Online Variance & Chan’s Parallel Merge',
      depth: 'mechanism',
      summary:
        'Why the textbook E[X²] − E[X]² formula returns negative variance in IEEE 754 float32/float64, and how Welford fixes it in one pass.',
      terms: ['Welford algorithm', 'Chan parallel merge', 'Catastrophic cancellation', 'LayerNorm', 'RMSNorm'],
      slides: [
        {
          id: 'welford-worked',
          title: 'Worked Example: When Textbook Variance Goes Negative!',
          subtitle: 'Computing Var([10⁸ + 1, 10⁸ + 2, 10⁸ + 3]) in IEEE 754 float64',
          tag: 'Worked Example',
          takeaway: 'Textbook Σx²/n − x̄² squares the huge mean offset first and subtracts two 16-digit twins—Welford subtracts the mean BEFORE squaring.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title">Textbook One-Pass (Catastrophic!)</div>
                  <MathFormula display tex="\sigma^2 = \frac{1}{n}\sum x_i^2 - \bar{x}^2" />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    For <span className="mono">x = [10⁸+1, 10⁸+2, 10⁸+3]</span>:<br />
                    <span className="mono">xᵢ² ≈ 10¹⁶</span> (needs 54 bits just to hold the offset!).<br />
                    All 16 digits of <MathFormula tex="10^{16}" /> cancel against <MathFormula tex="\bar{x}^2" />, producing <strong>garbage or −0.5</strong>!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title">Welford 1-Pass Recurrence (1962)</div>
                  <MathFormula display tex="\begin{aligned} \delta_1 &= x_n - \mu_{n-1} \\ \mu_n &= \mu_{n-1} + \delta_1 / n \\ M_{2,n} &= M_{2,n-1} + \delta_1 (x_n - \mu_n) \end{aligned}" />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ok)' }}>
                    Notice <MathFormula tex="\delta_1" /> and <MathFormula tex="(x_n - \mu_n)" /> subtract the baseline <em>before</em> squaring → guaranteed <MathFormula tex="M_2 \ge 0" /> and full precision!
                  </p>
                </div>
              </div>
              <div className="panel-box" style={{ textAlign: 'center', fontSize: '0.82rem' }}>
                <strong>Chan’s Parallel Merge (1979)</strong> for combining two GPU warps/shards <MathFormula tex="(n_A, \mu_A, M_{2,A})" /> and <MathFormula tex="(n_B, \mu_B, M_{2,B})" />:{' '}
                <MathFormula tex="M_{2,AB} = M_{2,A} + M_{2,B} + (\mu_B - \mu_A)^2 \frac{n_A n_B}{n_A + n_B}" />
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Every GPU <strong>LayerNorm</strong> / <strong>BatchNorm</strong> / telemetry percentile library uses Welford + Chan’s parallel merge (for example, PyTorch and Triton reduction kernels combine per-thread Welford tuples via warp shuffle using Chan’s formula!).
              </p>
              <p>
                A subtle bonus of <strong>RMSNorm</strong> (used in Llama 3 / Gemma / DeepSeek): it skips mean centering entirely, computing only <MathFormula tex="\sqrt{\frac{1}{d}\sum x_i^2 + \epsilon}" />—always non-negative and zero subtraction!
              </p>
            </div>
          ),
        },
        {
          id: 'welford-code',
          title: 'Welford + Chan Merge in Clean Production Code',
          subtitle: 'Exact non-negative variance even with 10⁹ baseline shifts',
          tag: 'Code',
          takeaway: 'Using δ₁ = x − μ_old and δ₂ = x − μ_new (NOT δ₁²) is what guarantees exact stability and M₂ ≥ 0.',
          visual: (
            <CodeWalkthrough
              title="Welford Accumulator & Chan Parallel Combiner"
              filename="welford_chan.py"
              language="python"
              code={`from dataclasses import dataclass

@dataclass
class WelfordState:
    n: int = 0
    mean: float = 0.0
    m2: float = 0.0

    def update(self, x: float) -> None:
        self.n += 1
        d1 = x - self.mean          # delta BEFORE mean update
        self.mean += d1 / self.n
        d2 = x - self.mean          # delta AFTER mean update
        self.m2 += d1 * d2          # always >= 0 in exact & safe in FP!

    @staticmethod
    def merge(a: "WelfordState", b: "WelfordState") -> "WelfordState":
        if a.n == 0: return b
        if b.n == 0: return a
        n = a.n + b.n
        delta = b.mean - a.mean
        mean = a.mean + delta * (b.n / n)
        m2 = a.m2 + b.m2 + delta * delta * (a.n * b.n / n)
        return WelfordState(n, mean, m2)`}
              steps={[
                {
                  title: 'Track (n, mean, m2) in O(1) memory',
                  lines: [4, 7],
                  tag: 'STATE',
                  explanation: 'Only 3 scalars per feature channel—no need to buffer raw samples.',
                },
                {
                  title: 'Asymmetric product d1 * d2 cancels drift',
                  lines: [9, 14],
                  tag: 'INVARIANT',
                  explanation: 'Since d1 and d2 share the same sign when updating toward x, d1 * d2 is provably non-negative even in floating point (assuming n doesn’t overflow).',
                },
                {
                  title: 'Chan merge makes Welford associative for GPUs/MapReduce',
                  lines: [16, 24],
                  tag: 'PARALLEL',
                  explanation: 'Each thread/worker updates independently, then merges in O(log P) tree steps—ideal for distributed training LayerNorm stats and observability histograms.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how <strong>both</strong> Online Softmax and Welford share the exact same architectural pattern: find a compact sufficient statistic tuple (<MathFormula tex="(m, \ell)" /> or <MathFormula tex="(n, \mu, M_2)" />) that supports an <strong>overflow/cancellation-free associative merge</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'online-check-q',
          title: 'Retrieval Check: Online Softmax & Welford',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A distributed training framework aggregates per-worker LayerNorm mean and variance using naive sums (Σx and Σx²) across 128 GPUs, and computes attention logits in FP16 with large outlier spikes (+25.0)."
              prompt="Which two numerical failures occur, and what pair of algorithms fixes both in 1 pass?"
              options={[
                { id: 'a', label: 'Variance goes negative/inaccurate from catastrophic cancellation, and FP16 exp(25) overflows to Inf → NaN.', detail: 'Fix with Welford + Chan merge and FP32 Online Softmax (m, ℓ) rescaling.' },
                { id: 'b', label: 'Both fail due to subnormal underflow; turn on FTZ/DAZ to fix them.', detail: 'Subnormals cause +Inf and negative variance.' },
                { id: 'c', label: 'Softmax loses precision from non-holomorphic branches; use complex-step.', detail: 'Complex-step stabilizes attention.' },
                { id: 'd', label: 'Only FP16 overflow matters; textbook Σx²/n − x̄² is always numerically exact in FP32.', detail: 'Variance cannot cancel in FP32.' },
              ]}
              correctId="a"
              explanation="In FP16, max normal is 65,504 ≈ exp(11.09), so exp(25) overflows immediately to +Inf, producing NaN. Meanwhile Σx²/n − x̄² loses precision rapidly whenever the mean dominates the standard deviation (even in FP32!). Welford + Chan merge keeps M₂ ≥ 0 accurately, and FP32 Online Softmax prevents overflow in a single streaming pass."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Next up, try our interactive Chapter 8 lab right on the following slide—drag both sliders and watch Naive Softmax turn into <span className="mono">NaN</span> and Naive Variance blow up while Online Softmax &amp; Welford stay rock solid!
              </p>
            </div>
          ),
        },
        {
          id: 'ch8-lab-slide',
          title: 'Interactive Lab: Softmax, Welford, FP8 Scaling & BF16 Kahan',
          subtitle: 'Hands-on workbench for all core AI low-precision numerics traps',
          tag: 'Interactive Lab',
          visual: <OnlineSoftmaxWelfordFp8Lab />,
          notes: (
            <div className="study-notes">
              <p>
                Explore all three tabs: Tab 1 shows Softmax overflow &amp; Welford cancellation; Tab 2 shows a single outlier crushing FP8 per-tensor scaling vs. block scaling; Tab 3 shows a naive BF16 optimizer completely stalling until Kahan compensation rescues it!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
