import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function RopeComplexRotationSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="RoPE pairs embedding dimensions into 2D complex planes and rotates queries by m theta and keys by n theta so their inner product depends only on m minus n"
    >
      <defs>
        <marker id="ropeArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ropeArrP" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Vector Pair Decomposition */}
      <rect x="14" y="12" width="356" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Pair Head Channels into d/2 Complex Planes
      </text>
      <text x="30" y="50" fontSize="9.2" fill="var(--text-muted)">
        Each pair (x_{'{2k}'}, x_{'{2k+1}'}) rotates at its own clock speed θ_k
      </text>

      {[
        { y: 66, k: 'k = 0 (Fast)', theta: 'θ₀ = 1.000 rad/tok', col: 'var(--accent)', bg: 'var(--accent-soft)' },
        { y: 110, k: 'k = 16 (Mid)', theta: 'θ₁₆ = 0.100 rad/tok', col: 'var(--purple)', bg: 'var(--purple-soft)' },
        { y: 154, k: 'k = 63 (Slow)', theta: 'θ₆₃ ≈ 0.0001 rad/tok', col: 'var(--teal)', bg: 'var(--teal-soft)' },
      ].map((band) => (
        <g key={band.k}>
          <rect x="30" y={band.y} width="324" height="36" rx="6" fill={band.bg} stroke={band.col} />
          <text x="44" y={band.y + 22} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={band.col}>
            {band.k}
          </text>
          <text x="168" y={band.y + 22} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {band.theta}
          </text>
        </g>
      ))}

      {/* Right: Unit Circle Relative Angle */}
      <rect x="388" y="12" width="418" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="406" y="34" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Relative Angle Property: ⟨R_m q, R_n k⟩ = f(m − n)
      </text>
      <text x="406" y="50" fontSize="9.2" fill="var(--text-muted)">
        Rotating both vectors preserves norms and leaves only angle difference (m − n)θ
      </text>

      <circle cx="515" cy="128" r="58" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="450" y1="128" x2="580" y2="128" stroke="var(--border)" strokeWidth="1" />
      <line x1="515" y1="63" x2="515" y2="193" stroke="var(--border)" strokeWidth="1" />

      {/* Key rotated by n*theta (25 deg) */}
      <line x1="515" y1="128" x2="567" y2="104" stroke="var(--purple)" strokeWidth="2.4" markerEnd="url(#ropeArrP)" />
      <text x="580" y="102" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        R_n k (angle nθ)
      </text>

      {/* Query rotated by m*theta (75 deg) */}
      <line x1="515" y1="128" x2="531" y2="73" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#ropeArr)" />
      <text x="540" y="72" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        R_m q (angle mθ)
      </text>

      {/* Gap label */}
      <path d="M 544 115 A 32 32 0 0 0 524 98" fill="none" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="615" y="142" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Angle gap = (m − n)θ_k
      </text>
      <text x="615" y="160" fontSize="8.8" fill="var(--text-secondary)">
        Absolute m, n cancel out!
      </text>
      <text x="615" y="177" fontSize="8.5" fill="var(--text-muted)">
        Works cleanly in KV cache too
      </text>
    </svg>
  );
}

function YarnThreeBandSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="YaRN partitions RoPE dimensions by wavelength into high-frequency unscaled, medium ramp, and low-frequency interpolated bands"
    >
      <rect x="14" y="12" width="792" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        YaRN (&ldquo;NTK-by-Parts&rdquo;): Treating Fast vs. Slow RoPE Clocks Differently
      </text>
      <text x="32" y="50" fontSize="9.2" fill="var(--text-muted)">
        Compare wavelength λ_k = 2π / θ_k against training window L_train (ratio r_k = L_train / λ_k = full cycles seen in training)
      </text>

      {/* Band 1: High freq */}
      <rect x="30" y="66" width="242" height="108" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="151" y="87" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Band 1: High Freq (r_k &gt; β=32)
      </text>
      <text x="151" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        λ_k ≪ L_train (many cycles seen)
      </text>
      <text x="151" y="127" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Action: NO SCALING (γ = 1)
      </text>
      <text x="151" y="146" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Keeps 1-token &amp; syntax resolution sharp!
      </text>
      <text x="151" y="162" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        (PI broke this by ÷s)
      </text>

      {/* Band 2: Mid ramp */}
      <rect x="288" y="66" width="244" height="108" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="410" y="87" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Band 2: Mid Freq (α=1 ≤ r_k ≤ β=32)
      </text>
      <text x="410" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        1 to 32 full rotations in L_train
      </text>
      <text x="410" y="127" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Action: LINEAR RAMP γ ∈ (0, 1)
      </text>
      <text x="410" y="146" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Blends θ_k and θ_k / s smoothly
      </text>
      <text x="410" y="162" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Avoids sharp phase boundary shock
      </text>

      {/* Band 3: Low freq */}
      <rect x="548" y="66" width="242" height="108" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="669" y="87" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        Band 3: Low Freq (r_k &lt; α=1)
      </text>
      <text x="669" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        λ_k &gt; L_train (&lt;1 cycle seen!)
      </text>
      <text x="669" y="127" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        Action: FULL INTERP θ_k / s (γ = 0)
      </text>
      <text x="669" y="146" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Prevents unseen OOD angles past L_train
      </text>
      <text x="669" y="162" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        + logit temp 1/t restores entropy
      </text>
    </svg>
  );
}

export const ropeNtkYarnExtrapolationTopic: Topic = {
  id: 'rope-ntk-yarn-extrapolation',
  number: '6.2',
  title: 'RoPE Complex Math, Position Interpolation, NTK & YaRN',
  summary:
    'Deriving Rotary Position Embedding (RoPE) in ℂ^(d/2), proving exact relative-offset inner products, and extending context windows via PI, NTK-aware base scaling, and YaRN.',
  status: 'ready',
  sections: [
    {
      id: 'rope-complex-rotation-math',
      number: '6.2.1',
      title: 'RoPE: Rotary Position Embedding via Complex Plane Rotations',
      depth: 'mechanism',
      summary:
        'How rotating 2D query/key pairs by position-proportional angles yields an exact relative-position inner product with zero learned parameters.',
      terms: [
        'RoPE',
        'Complex Multiplication',
        'Rotation Matrix',
        'Base Frequency',
        'Relative Inner Product',
      ],
      slides: [
        {
          id: 'rope-visual-intuition',
          title: 'Encoding Position as Rotation Angle in 2D Subspaces',
          subtitle: 'Queries and keys carry pure semantic length while their angle difference encodes token distance.',
          tag: 'Core Geometry',
          takeaway:
            'RoPE pairs every two head channels into a 2D plane and rotates position m by m·θ_k, making ⟨R_m q, R_n k⟩ depend strictly on relative distance m − n.',
          visual: <RopeComplexRotationSvg />,
          notes: (
            <>
              <p>
                Rotary Position Embedding (<strong>RoPE</strong>, Su et al., 2021) solves the two biggest flaws of
                earlier schemes: unlike Sinusoidal additions, it never pollutes value vectors <MathFormula tex="V" /> or
                residual streams; unlike ALiBi, it imposes no hard exponential decay against distant needles.
              </p>
              <p>
                Instead, RoPE slices each head&rsquo;s <MathFormula tex="d_h" />-dimensional query <MathFormula tex="q" />{' '}
                and key <MathFormula tex="k" /> into <MathFormula tex="d_h / 2" /> adjacent 2D pairs, treating each pair{' '}
                <MathFormula tex="(x_{2k}, x_{2k+1})" /> as a complex number <MathFormula tex="x_{2k} + i x_{2k+1}" />.
                Token at position <MathFormula tex="m" /> is multiplied by <MathFormula tex="e^{i m \theta_k}" />, where{' '}
                <MathFormula tex="\theta_k = \theta_{\text{base}}^{-2k/d_h}" /> (classically{' '}
                <MathFormula tex="\theta_{\text{base}} = 10{,}000" />, raised to <MathFormula tex="500{,}000+" /> in
                Llama 3 / Qwen 2.5).
              </p>
            </>
          ),
        },
        {
          id: 'rope-formal-derivation',
          title: 'Formal Proof & Hand Calculation: Why Absolute Positions Cancel',
          subtitle: 'Deriving R_m^T R_n = R_{n-m} and computing an explicit 2D example.',
          tag: 'Worked Math',
          visual: (
            <Derivation
              title="Complex & Matrix Proof of RoPE Relative Inner Product"
              steps={[
                {
                  label: '2D rotation matrix at position m for pair k',
                  tex: 'R_m^{(k)} = \\begin{pmatrix} \\cos(m\\theta_k) & -\\sin(m\\theta_k) \\\\ \\sin(m\\theta_k) & \\cos(m\\theta_k) \\end{pmatrix}, \\quad \\theta_k = \\theta_{\\text{base}}^{-2k/d_h}',
                  note: 'In complex arithmetic, multiplying z = x_0 + i x_1 by e^{i m θ_k} = cos(mθ_k) + i sin(mθ_k) gives this exact 2×2 transform.',
                },
                {
                  label: 'Inner product of rotated query (pos m) and rotated key (pos n)',
                  tex: '\\langle R_m q,\\; R_n k \\rangle = q^\\top (R_m^\\top R_n) k = q^\\top R_{n - m} k = \\text{Re}\\!\\left(\\sum_{k=0}^{d_h/2 - 1} q_k k_k^*\\, e^{i(m - n)\\theta_k}\\right)',
                  note: 'Orthogonal rotation transpose equals inverse rotation (R_{-m}); composing rotation by -m then +n yields R_{n-m}. Only (m − n) survives!',
                },
                {
                  label: 'Hand-calculated 2D numerical example (θ = π/4, q = [1, 0], k = [1, 0])',
                  tex: 'm=3,\\; n=1 \\implies R_3 q = [\\cos \\tfrac{3\\pi}{4},\\; \\sin \\tfrac{3\\pi}{4}] = [-0.707,\\; 0.707],\\quad R_1 k = [0.707,\\; 0.707]',
                  note: 'Take the dot product: (-0.707)(0.707) + (0.707)(0.707) = 0.000 — which equals cos((3−1)π/4) = cos(π/2) = 0!',
                },
                {
                  label: 'Check shift invariance: shift both tokens by +100 (m=103, n=101)',
                  tex: '\\langle R_{103} q,\\; R_{101} k \\rangle = q^\\top R_{101 - 103} k = \\cos(-\\pi / 2) = 0.000',
                  note: 'Exact same attention logit! Every token stores its rotated K at its absolute index in the KV cache, yet dot products stay strictly relative.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why RoPE integrates cleanly with KV caching: when token <MathFormula tex="n" /> enters the KV
                cache, we rotate <MathFormula tex="k_n" /> <em>once</em> by <MathFormula tex="n \theta_k" /> and store it.
                Later, when token <MathFormula tex="m" /> queries the cache, we rotate <MathFormula tex="q_m" /> by{' '}
                <MathFormula tex="m \theta_k" /> and take one standard dot product—giving exact relative distance{' '}
                <MathFormula tex="m - n" /> with zero extra bias matrix allocations!
              </p>
              <Callout kind="production" title="Fast Elementwise RoPE Implementation (No 2x2 Matrix Needed)">
                In CUDA / PyTorch, nobody constructs <MathFormula tex="d_h \times d_h" /> block-diagonal matrices. Because
                a 2D rotation expands to <MathFormula tex="(x_0 \cos\alpha - x_1 \sin\alpha,\; x_1 \cos\alpha + x_0 \sin\alpha)" />,
                kernels compute <code>x * cos + rotate_half(x) * sin</code> in <MathFormula tex="O(d_h)" /> elementwise ops!
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'pi-ntk-yarn-extrapolation',
      number: '6.2.2',
      title: 'Context Extension: Position Interpolation, NTK-Aware & YaRN',
      depth: 'sota',
      summary:
        'Why unscaled RoPE collapses past L_train, why naive Position Interpolation blurs local syntax, and how NTK-aware scaling and YaRN extend windows 8×–32× cleanly.',
      terms: [
        'Position Interpolation',
        'NTK-Aware RoPE',
        'YaRN',
        'Wavelength Partition',
        'Attention Temperature',
      ],
      slides: [
        {
          id: 'why-rope-fails-ood',
          title: 'Why RoPE Breaks Beyond L_train — And Why Linear PI Hurts High Frequencies',
          subtitle: 'Slow clocks enter unseen angles; uniform compression squashes fast syntax clocks.',
          tag: 'Failure & Fix',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Failure 1: Unscaled Extrapolation
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                      During 4k training, the slowest pair (<MathFormula tex="\theta_{63} \approx 10^{-4}" />) only ever
                      rotates up to <MathFormula tex="4096 \times 10^{-4} \approx 0.41\text{ rad}" /> (<MathFormula tex="23^\circ" />).
                      At 32k tokens, it hits <MathFormula tex="3.2\text{ rad}" /> (<MathFormula tex="183^\circ" />)—flipping
                      sign on attention weights the model never saw! Perplexity explodes from ~6 to &gt;1,000.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Failure 2: Uniform Position Interpolation (PI)
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                      PI (Chen et al., 2023) divides position <MathFormula tex="m \mapsto m / s" /> everywhere (for{' '}
                      <MathFormula tex="s = L_{\text{new}} / L_{\text{train}} = 8" />). Slow clocks stay safe inside{' '}
                      <MathFormula tex="[0, 0.41]\text{ rad}" />, <em>but</em> the fast clock (<MathFormula tex="k=0" />)
                      drops from <MathFormula tex="1.0" /> to <MathFormula tex="0.125\text{ rad/tok}" />—crowding 8
                      adjacent tokens into the angular space of 1 token!
                    </p>
                  </div>
                </Fragment>
              </div>
              <YarnThreeBandSvg />
            </div>
          ),
          notes: (
            <>
              <p>
                Think of RoPE dimensions like a wall of clocks ticking at geometrically decreasing speeds. A fast clock
                (second hand, <MathFormula tex="k=0" />) completes 650 full revolutions inside a 4,096-token window—so it
                has already seen every angle from <MathFormula tex="0" /> to <MathFormula tex="2\pi" /> hundreds of
                times! It has <strong>zero out-of-distribution angle problem</strong> at 32k.
              </p>
              <p>
                By contrast, a slow clock (year hand, <MathFormula tex="k=63" />) completes less than 7% of one circle
                during 4k training. Only the slow clocks suffer OOD extrapolation! <strong>NTK-aware scaling</strong>{' '}
                (bloc97, 2023) noticed this and raised the base <MathFormula tex="\theta_{\text{base}}' = \theta_{\text{base}} \cdot s^{d/(d-2)}" />:
                high frequencies barely move, while low frequencies scale down smoothly.
              </p>
            </>
          ),
        },
        {
          id: 'yarn-internals-code',
          title: 'Inside YaRN: Three-Band Ramp + Attention Logit Temperature',
          subtitle: 'Why YaRN outperforms pure PI and pure NTK with under 0.1% pretraining tokens.',
          tag: 'SOTA Internals',
          takeaway:
            'YaRN partitions RoPE channels by training-window cycles r_k = L_train / λ_k and rescales pre-softmax attention logits by 1/t = (0.1 ln s + 1)^2 to stabilize entropy.',
          visual: (
            <CodeWalkthrough
              title="YaRN Frequency Schedule & Logit Temperature (Peng et al., 2023)"
              filename="yarn_rope_scaling.py"
              language="python"
              code={`import math

def yarn_inv_freq(dim: int, base: float, scale: float, l_train: int, alpha=1.0, beta=32.0):
    k = [2 * i for i in range(dim // 2)]
    inv_freq = [1.0 / (base ** (i / dim)) for i in k]     # raw theta_k
    wavelengths = [2 * math.pi / f for f in inv_freq]     # lambda_k
    r_cycles = [l_train / lam for lam in wavelengths]      # cycles seen in train

    # 1. Partition by wavelength ratio r_k: 0=interp, 1=keep raw
    scaled = []
    for f, r in zip(inv_freq, r_cycles):
        gamma = max(0.0, min(1.0, (r - alpha) / (beta - alpha)))
        scaled.append((1.0 - gamma) * (f / scale) + gamma * f)

    # 2. Temperature scaling on QK^T logits keeps softmax entropy sharp
    mscale = 0.1 * math.log(scale) + 1.0  # multiply Q and K by mscale (== 1/sqrt(t))
    return scaled, mscale`}
              steps={[
                {
                  title: 'Compute cycles seen during pretraining (r_k)',
                  lines: [4, 5, 6, 7],
                  tag: 'Wavelength',
                  explanation:
                    'Each pair wavelength λ_k = 2π/θ_k tells how many tokens one full 2π revolution takes; r_k = L_train / λ_k counts rotations observed during pretraining.',
                },
                {
                  title: 'Linearly ramp interpolation factor γ across [α, β]',
                  lines: [10, 11, 12, 13],
                  tag: 'NTK-by-parts',
                  explanation:
                    'Dimensions with >32 training cycles keep γ=1 (exact raw θ_k for crisp local syntax); dimensions with <1 cycle get γ=0 (full 1/s interpolation); middle bands blend smoothly.',
                },
                {
                  title: 'Scale attention logits via mscale = 0.1 ln(s) + 1',
                  lines: [15, 16],
                  tag: 'Entropy Fix',
                  explanation:
                    'Over longer contexts, more distractor keys compete in softmax, flattening attention entropy. Multiplying Q and K by mscale sharpens logits without retraining.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice step 3 (<code>mscale</code>): when you stretch a model from 4k to 64k (<MathFormula tex="s = 16" />),
                softmax sums over 16× more tokens, diluting attention focus. Multiplying <MathFormula tex="Q" /> and{' '}
                <MathFormula tex="K" /> by <MathFormula tex="0.1 \ln(16) + 1 \approx 1.277" /> scales pre-softmax dot
                products by <MathFormula tex="1.277^2 \approx 1.63\times" />, restoring sharp attention peaks!
              </p>
              <Callout kind="research" title="Modern Long-Context Recipes (Llama 3 / Qwen 2.5 / DeepSeek)">
                In 2024–2026 frontier models, teams combine <strong>ABF (Adjusted Base Frequency)</strong>—raising{' '}
                <MathFormula tex="\theta_{\text{base}}" /> from 10,000 to 500,000 or 1,000,000 during progressive
                long-context continued pretraining (e.g. 8k → 32k → 128k)—with <strong>YaRN</strong> at inference time
                to stretch trained 32k/128k models further to 128k–1M tokens.
              </Callout>
            </>
          ),
        },
        {
          id: 'rope-yarn-check',
          title: 'Quick Check: Why YaRN Keeps High Frequencies Unscaled',
          subtitle: 'Diagnosing the exact failure mode that separates PI from YaRN.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You extend a 4k-trained Llama model to 32k (s = 8) using naive uniform Position Interpolation (PI) without fine-tuning, and immediately notice poor local grammar and confused adjacent token references. Why did this happen?"
              options={[
                {
                  id: 'a',
                  label: 'PI forces slow low-frequency dimensions past 2π radians',
                  detail: 'PI slows down all frequencies by 1/s so slow dimensions stay well below their 4k maximum angle.',
                },
                {
                  id: 'b',
                  label: 'PI divides high-frequency dimensions by 8, compressing adjacent token angles into 1/8 of their trained separation',
                  detail: 'Local token distinctions collapse before fine-tuning can re-adapt.',
                },
                {
                  id: 'c',
                  label: 'PI alters the value vectors V by multiplying them with complex rotations',
                  detail: 'RoPE and PI only rotate Q and K, never V.',
                },
                {
                  id: 'd',
                  label: 'PI breaks permutation equivariance by removing the causal attention mask',
                  detail: 'PI keeps the causal mask intact.',
                },
              ]}
              correctId="b"
              explanation="High-frequency RoPE pairs encode fine-grained relative distances (1–5 tokens apart) and already cycled hundreds of times during 4k training. Dividing them by s=8 squashes nearby tokens into nearly identical angles, hurting local resolution—which YaRN prevents by leaving high-frequency bands unscaled (γ = 1)."
            />
          ),
          notes: (
            <p>
              Always remember: <strong>slow bands</strong> need interpolation to avoid unseen OOD angles;{' '}
              <strong>fast bands</strong> must remain unscaled to preserve adjacent-token sharpness.
            </p>
          ),
        },
      ],
    },
  ],
};
