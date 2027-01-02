import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function MicroscalingDiagramSvg() {
  return (
    <svg
      viewBox="0 0 740 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of per-tensor FP8 scaling where one outlier crushes all values vs block-wise MXFP8/NVFP4 microscaling isolating the outlier to one tile"
    >
      {/* Top: Per-tensor */}
      <rect x="20" y="14" width="700" height="74" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="36" y="34" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Per-Tensor Scale (1 shared scale for entire matrix)
      </text>
      {Array.from({ length: 16 }).map((_, i) => {
        const isOutlier = i === 2;
        return (
          <g key={`gt-${i}`}>
            <rect
              x={36 + i * 42}
              y={44}
              width="36"
              height="32"
              rx="4"
              fill={isOutlier ? 'var(--danger)' : 'var(--bg-elevated)'}
              stroke={isOutlier ? 'var(--danger)' : 'var(--border)'}
            />
            <text
              x={54 + i * 42}
              y={64}
              textAnchor="middle"
              fontSize={isOutlier ? '9.5' : '9'}
              fontWeight={isOutlier ? '700' : '400'}
              fontFamily="var(--font-mono)"
              fill={isOutlier ? '#ffffff' : 'var(--text-faint)'}
            >
              {isOutlier ? '420' : '0.0'}
            </text>
          </g>
        );
      })}

      {/* Bottom: Microscaling */}
      <rect x="20" y="106" width="700" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="36" y="126" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        OCP Microscaling (MXFP8: B=32 w/ E8M0 scale · NVFP4: B=16 w/ FP8 scale)
      </text>
      {/* 4 blocks of 4 elements for illustration */}
      {[0, 1, 2, 3].map((blk) => (
        <g key={`blk-${blk}`}>
          <rect
            x={36 + blk * 170}
            y={136}
            width="162"
            height="38"
            rx="6"
            fill={blk === 0 ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
            stroke={blk === 0 ? 'var(--warn)' : 'var(--ok)'}
            strokeWidth="1.4"
          />
          <text
            x={117 + blk * 170}
            y={152}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill={blk === 0 ? 'var(--warn)' : 'var(--ok)'}
          >
            {blk === 0 ? 'Block 0 (scale=2⁰) outlier isolated' : `Block ${blk} (scale=2⁻⁸) full bits!`}
          </text>
          <text x={117 + blk * 170} y={166} textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {blk === 0 ? '[0.3, 0.2, 420, 0.1]' : '[0.31, 0.44, 0.27, 0.39]'}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const lowPrecisionAccumAndKahanTopic: Topic = {
  id: 'low-precision-accum-and-kahan',
  number: '8.2',
  title: 'FP8/FP4 Block-Scaled Drift & Kahan BF16 Optimizer States',
  summary:
    'How outliers wreck low-precision dot products, why MXFP8/NVFP4 microscaling and FP32 accumulation save LLM training, and why naive BF16 weight updates stall forever without Kahan compensation.',
  status: 'ready',
  sections: [
    {
      id: 'fp8-fp4-block-scaling',
      number: '8.2.1',
      title: 'FP8/FP4 Block-Scaled Accumulation Drift',
      depth: 'sota',
      summary:
        'Dynamic range collapse in E4M3/E5M2/E2M1, hardware microscaling blocks (MXFP8/NVFP4), and accumulation swamping inside Tensor Cores.',
      terms: ['FP8 E4M3 / E5M2', 'MXFP8', 'NVFP4', 'Microscaling', 'Delayed vs current scaling', 'Stochastic rounding', 'Accumulation drift'],
      slides: [
        {
          id: 'fp8-primer',
          title: 'Why 8-Bit and 4-Bit Training Needs Block Microscaling',
          subtitle: 'Recall format bit budgets from Chapter 1 — now focus on scaling & accumulation drift',
          tag: 'Visual Model',
          takeaway: 'With only 2–3 mantissa bits, a single activation outlier crushes an entire tensor into zeros unless scaling is local to tiny 16–32 element blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MicroscalingDiagramSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">FP8 E4M3 (Max 448)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    3 mantissa bits → <strong>12.5% max step gap</strong> (ULP)! Preferred for forward activations &amp; weights.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">MXFP8 (OCP Standard)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    32 FP8 elements share one <strong>E8M0 power-of-2 exponent</strong> (zero rounding on scale divide!).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">NVFP4 (Blackwell 2025+)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    16 E2M1 elements (only 8 positive magnitudes!) share a fine <strong>FP8 E4M3 block scale</strong> + FP32 tensor scale.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Remember Chapter 1’s bit-level anatomy of FP8/MXFP8/NVFP4. Here in Chapter 8 we look at what happens when you run <strong>trillions of dot products</strong> in those tiny formats:
              </p>
              <ul>
                <li><strong>Outlier swamping:</strong> Transformer attention channels routinely exhibit activation spikes 50×–200× larger than typical channels. Under a single per-tensor scale, small channels drop below the minimum FP8 subnormal and round to <strong>exact zero</strong>!</li>
                <li><strong>Partial-sum truncation drift:</strong> On Hopper H100 FP8 Tensor Cores, internal dot-product accumulators actually retain fewer effective mantissa bits (~14 bits!) than full IEEE FP32 before merging—causing <strong>long-K accumulation drift</strong> (famously documented in the <strong>DeepSeek-V3</strong> technical report, 2024!). The fix: periodically promote partial tile sums (every 128 elements) to true CUDA-core <strong>FP32 registers</strong>!</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'fp8-stochastic-rounding',
          title: 'Two Remedies for Drift: Periodic FP32 Promotion & Stochastic Rounding',
          subtitle: 'Why unbiased rounding beats round-to-nearest on long low-precision runs',
          tag: 'SOTA',
          fragments: 1,
          takeaway: 'Round-to-nearest systematically drops updates smaller than ½ ULP to zero; stochastic rounding makes E[round(x)] = x unbiased!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Relative Quantization Step Size (ULP / Value) by Format"
                defaultScale="log"
                items={[
                  { label: 'FP32 (23 mantissa bits)', sublabel: 'Master weights & accumulators', value: 1.19e-7, displayValue: '1.19 × 10⁻⁷', tone: 'ok' },
                  { label: 'FP16 (10 mantissa bits)', sublabel: 'Narrow exponent range!', value: 9.77e-4, displayValue: '9.77 × 10⁻⁴', tone: 'teal' },
                  { label: 'BF16 (7 mantissa bits)', sublabel: 'Wide FP32 exponent range', value: 7.81e-3, displayValue: '0.78% (1/128)', tone: 'accent' },
                  { label: 'FP8 E4M3 (3 mantissa bits)', sublabel: 'MXFP8 block-scaled', value: 0.125, displayValue: '12.5% (1/8)', tone: 'warn' },
                  { label: 'FP4 E2M1 (1 mantissa bit)', sublabel: 'NVFP4 microscaled', value: 0.5, displayValue: '50% (1/2)', tone: 'danger' },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 Frontier Recipe (DeepSeek-V3 / NVFP4)">
                  1) Use <strong>fine-grained block scaling</strong> (1×128 activations, 128×128 weights in FP8; B=16 in NVFP4) instead of delayed global amax.<br />
                  2) Flush Tensor Core partial sums to <strong>true FP32 CUDA-core accumulators</strong> every K-tile to erase accumulation drift.<br />
                  3) Apply <strong>stochastic rounding</strong> (probabilistically round up with <MathFormula tex="p = (x - x_{\text{lo}})/\text{ULP}" />) on BF16/FP8 gradients and optimizer steps so tiny updates still accumulate on average!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Think of <strong>stochastic rounding</strong> like dithering an image: if <MathFormula tex="w = 1.0" /> and the update is <MathFormula tex="-0.001" /> (smaller than half of BF16’s step <MathFormula tex="1/128 \approx 0.0078" />), round-to-nearest drops it 100% of the time. Stochastic rounding subtracts <MathFormula tex="1/128" /> with probability <MathFormula tex="0.001 / 0.0078 \approx 12.8\%" />—so in expectation over 100 steps, the weight moves the exact right amount!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'kahan-bf16-optimizer',
      number: '8.2.2',
      title: 'Kahan-Compensated BF16 Optimizer States',
      depth: 'internals',
      summary:
        'Why storing weights directly in BF16 without FP32 master copies stalls training dead—and how Kahan compensation saves 2 bytes/param vs. FP32 master weights.',
      terms: ['BF16 weight stall', 'Swamping', 'FP32 master weights', 'Kahan summation', 'Memory savings'],
      slides: [
        {
          id: 'kahan-bf16-code',
          title: 'Rescuing Stalled BF16 Weights with Kahan Compensation',
          subtitle: 'When lr · g < 0.5 · ULP_BF16(w) ≈ 0.0039 · |w|, naive updates become literal no-ops!',
          tag: 'Code',
          takeaway: 'With lr = 1e-3 and w = 1.0, naive BF16 freezes forever! Storing a 2-byte BF16 compensation buffer c gives near-FP32 accuracy at half the memory.',
          visual: (
            <CodeWalkthrough
              title="Kahan-Compensated BF16 SGD/Adam Weight Update"
              filename="kahan_bf16_opt.py"
              language="python"
              code={`import torch

# w_bf16: model weight (2 bytes/param)
# c_bf16: Kahan compensation residual (2 bytes/param)
# Memory: 4 bytes total — matches FP32 master, OR packs cleanly!
@torch.no_grad()
def kahan_bf16_step(w_bf16, c_bf16, grad_bf16, lr: float):
    # Compute update in FP32 so tiny lr*g isn't truncated early
    update_fp32 = -lr * grad_bf16.float()

    # Add previous dropped remainder c to this step's update
    y = update_fp32 + c_bf16.float()

    # Round (w + y) back to BF16 storage
    t = (w_bf16.float() + y).to(torch.bfloat16)

    # Exact dropped residual goes into c_bf16 for the next step!
    c_bf16.copy_(((w_bf16.float() - t.float()) + y).to(torch.bfloat16))
    w_bf16.copy_(t)`}
              steps={[
                {
                  title: 'Compute raw step in FP32',
                  lines: [8, 9],
                  tag: 'NO TRUNC',
                  explanation: 'When w ≈ 1.0 and lr = 1e-4, the raw update is smaller than half of BF16’s ULP (0.0039). Naive w -= lr*g discards 100% of every step!',
                },
                {
                  title: 'Carry forward the dropped residual c',
                  lines: [11, 15],
                  tag: 'ACCUMULATE',
                  explanation: 'Adding c accumulates ~40 tiny ignored updates in a small-exponent BF16 buffer (which has full precision near 1e-4!) until their sum crosses 0.5·ULP(w)!',
                },
                {
                  title: 'Recover rounding error (w − t) + y',
                  lines: [17, 19],
                  tag: 'KAHAN',
                  explanation: 'Same exact trick as Chapter 1 Kahan summation! Both w_bf16 and c_bf16 are 16-bit, giving effectively ~15 bits of significand (near FP32!) while keeping forward-pass weights natively in BF16 without storing a separate 4-byte master copy.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the huge memory win for giant LLM clusters (70B–400B parameters): classic mixed precision stores <strong>both</strong> a 2-byte BF16 weight copy (for forward/backward) <strong>and</strong> a 4-byte FP32 master weight = <strong>6 bytes/param</strong> just for weights!
              </p>
              <p>
                With <strong>Kahan BF16</strong> (used in modern libraries like <span className="mono">torchao</span> / <span className="mono">optimi</span>), you drop the separate FP32 master weight copy and store only 2B weight + 2B compensation = <strong>4 bytes/param</strong> (saving 140 GB+ on a 70B model!).
              </p>
              <Callout kind="pitfall" title="Watch the Exponent Trick">
                Storing <span className="mono">c_bf16</span> works <em>only</em> because BF16 has the full <strong>8-bit FP32 exponent</strong> (down to <MathFormula tex="10^{-38}" />)! That means <span className="mono">c_bf16</span> can hold tiny residuals like <MathFormula tex="10^{-5}" /> with full 7-bit relative accuracy. This trick would <em>underflow</em> in narrow-exponent FP16!
              </Callout>
            </div>
          ),
        },
        {
          id: 'fp8-kahan-check-q',
          title: 'Retrieval Check: Why Naive BF16 Training Plateaus',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An LLM fine-tuning run removes FP32 master weights to save VRAM, directly executing w_bf16 -= 1e-4 * g_bf16 with |w| ≈ 2.0 and |g| ≈ 1.0. After warmup, the training loss freezes completely flat despite nonzero gradients."
              prompt="Why did training stall, and what is the mathematical threshold?"
              options={[
                { id: 'a', label: 'BF16 exponents cannot represent 1e-4 (underflows to zero).', detail: 'BF16 has an 8-bit exponent down to ~1.18e-38.' },
                { id: 'b', label: 'At |w| = 2.0, BF16 ULP = 2⁻⁶ ≈ 0.0156, so the update 1e-4 < 0.5·ULP (0.0078) rounds back to the exact same w forever.', detail: 'Fix with FP32 master weights, Kahan BF16 compensation, or stochastic rounding.' },
                { id: 'c', label: 'BF16 does not support negative numbers.', detail: 'Signed gradients are dropped.' },
                { id: 'd', label: 'Subnormal stalls caused the GPU timeout watchdog to skip backward steps.', detail: 'Only CPUs stall on subnormals.' },
              ]}
              correctId="b"
              explanation="With 7 mantissa bits, BF16 spacing at w = 2.0 is 2^(1−7) = 1/64 = 0.015625. Any update smaller than 0.5·ULP = 0.0078125 rounds straight back to 2.0 in round-to-nearest-even—silently discarding 100% of every gradient step! Kahan compensation or stochastic rounding restores progress."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Jump back to Tab 3 of the Chapter 8 lab (<span className="mono">OnlineSoftmaxWelfordFp8Lab</span>) and set <span className="mono">w₀ = 2</span> and <span className="mono">η = 10⁻³</span> to watch the flat red line freeze dead while green Kahan hugs the exact FP64 slope!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
