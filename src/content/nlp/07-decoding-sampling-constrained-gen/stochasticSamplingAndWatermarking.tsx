import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function TruncationMethodsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Top-k fixed cutoff, Top-p cumulative nucleus cutoff, and Min-p relative-to-peak cutoff on peaked vs flat distributions"
    >
      {/* 1. Top-k */}
      <rect x="14" y="12" width="252" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="140" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Top-k (Fixed Count k)
      </text>
      <text x="140" y="50" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Always keeps exactly k tokens
      </text>
      {/* Bars */}
      {[92, 14, 8, 5, 3].map((h, i) => (
        <rect
          key={i}
          x={46 + i * 38}
          y={144 - h}
          width="24"
          height={h}
          rx="3"
          fill={i < 3 ? 'var(--purple)' : 'var(--border-strong)'}
        />
      ))}
      <line x1="152" y1="60" x2="152" y2="148" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="140" y="168" textAnchor="middle" fontSize="8.4" fill="var(--danger)">
        Peaked step: admits 0.01 junk!
      </text>
      <text x="140" y="184" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Flat step: starves creative choices
      </text>

      {/* 2. Top-p (Nucleus) */}
      <rect x="284" y="12" width="252" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="410" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Nucleus Top-p (Cumulative)
      </text>
      <text x="410" y="50" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Smallest set summing ≥ p (e.g. 0.9)
      </text>
      {[92, 14, 8, 5, 3].map((h, i) => (
        <rect
          key={i}
          x={316 + i * 38}
          y={144 - h}
          width="24"
          height={h}
          rx="3"
          fill={i === 0 ? 'var(--teal)' : 'var(--border-strong)'}
        />
      ))}
      <line x1="346" y1="60" x2="346" y2="148" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="410" y="168" textAnchor="middle" fontSize="8.4" fill="var(--ok)">
        Adapts set size to entropy!
      </text>
      <text x="410" y="184" textAnchor="middle" fontSize="8.4" fill="var(--warn)">
        High τ: tail balloons into 100s
      </text>

      {/* 3. Min-p */}
      <rect x="554" y="12" width="252" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="680" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Min-p (Relative to Peak)
      </text>
      <text x="680" y="50" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Keep tokens with p_v ≥ p_base · p_max
      </text>
      {[72, 54, 42, 10, 5].map((h, i) => (
        <rect
          key={i}
          x={586 + i * 38}
          y={144 - h}
          width="24"
          height={h}
          rx="3"
          fill={i < 3 ? 'var(--ok)' : 'var(--border-strong)'}
        />
      ))}
      <line x1="576" y1="118" x2="780" y2="118" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="680" y="168" textAnchor="middle" fontSize="8.4" fill="var(--ok)">
        Scales with top confidence p_max!
      </text>
      <text x="680" y="184" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Stays coherent even at τ = 1.5
      </text>
    </svg>
  );
}

function WatermarkingGreenRedSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kirchenbauer statistical watermarking partitions vocabulary via hash of previous token into green and red lists and boosts green logits by delta"
    >
      <defs>
        <marker id="wmArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="12" width="792" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="11" fontWeight="700" fill="var(--ok)">
        Kirchenbauer et al. (2023) Statistical Text Watermarking (Zero-Model-Change Verification)
      </text>

      {/* Step 1: Previous token hash */}
      <rect x="32" y="58" width="170" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="117" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        1. Seed PRF
      </text>
      <text x="117" y="99" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        seed = H(secret, y_{'{t-1}'})
      </text>
      <text x="117" y="115" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Determines random split
      </text>
      <line x1="202" y1="92" x2="238" y2="92" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wmArr)" />

      {/* Step 2: Green/Red Partition */}
      <rect x="240" y="58" width="194" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="337" y="78" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        2. Partition Vocab V
      </text>
      <rect x="252" y="88" width="82" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="293" y="105" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Green (γ|V|)
      </text>
      <rect x="340" y="88" width="82" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="381" y="105" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Red (1−γ)|V|
      </text>
      <line x1="434" y1="92" x2="470" y2="92" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wmArr)" />

      {/* Step 3: Bias logits */}
      <rect x="472" y="58" width="154" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="549" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        3. Soft Bias +δ
      </text>
      <text x="549" y="99" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        z_v += δ if v ∈ G
      </text>
      <text x="549" y="115" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Low-entropy facts stay safe!
      </text>
      <line x1="626" y1="92" x2="660" y2="92" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wmArr)" />

      {/* Step 4: Detect */}
      <rect x="662" y="58" width="128" height="68" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="726" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        4. z-Test Detect
      </text>
      <text x="726" y="99" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        z = (|G|−γT)/σ
      </text>
      <text x="726" y="115" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        No LM needed to verify!
      </text>

      <text x="410" y="162" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Human text lands near γ = 25% or 50% green tokens (z ≈ 0); watermarked text hits 70%–90% green (z &gt; 4, p &lt; 3×10⁻⁵).
      </text>
    </svg>
  );
}

export const stochasticSamplingAndWatermarkingTopic: Topic = {
  id: 'stochastic-sampling-and-watermarking',
  number: '7.2',
  title: 'Temperature, Top-k, Top-p, Min-p, Mirostat & Watermarking',
  summary:
    'Controlling randomness with Temperature, Top-k, Nucleus (Top-p), Min-p, Typical, Mirostat, and Contrastive Decoding, plus statistical Green/Red list text watermarking.',
  status: 'ready',
  sections: [
    {
      id: 'temperature-topk-topp-minp',
      number: '7.2.1',
      title: 'Temperature, Top-k, Nucleus (Top-p) & Min-p Truncation',
      depth: 'mechanism',
      summary:
        'How temperature scales entropy, why fixed Top-k breaks across peaked vs. flat steps, and how Nucleus Top-p and relative Min-p prune the unreliable probability tail.',
      terms: [
        'Temperature',
        'Top-k Sampling',
        'Nucleus Sampling (Top-p)',
        'Min-p Sampling',
        'Tail Truncation',
      ],
      slides: [
        {
          id: 'truncation-methods-diagram',
          title: 'Shaping & Truncating the Next-Token Distribution',
          subtitle: 'Temperature adjusts confidence; truncation removes the long tail of absurd tokens.',
          tag: 'Mechanism',
          takeaway:
            'Temperature divides logits (z/τ) before softmax; Top-p adapts candidate count to cumulative mass while Min-p scales the cutoff relative to the top token p_max.',
          visual: <TruncationMethodsSvg />,
          notes: (
            <>
              <p>
                Raw softmax assigns small nonzero probabilities to tens of thousands of off-topic tokens in{' '}
                <MathFormula tex="|V|" />. Individually each has <MathFormula tex="10^{-5}" /> probability, yet summed
                across 100,000 tail tokens they can account for 10%–20% of draws—eventually injecting gibberish!
              </p>
              <ul>
                <li>
                  <strong>Temperature (<MathFormula tex="\tau" />):</strong> Scales logits before softmax:{' '}
                  <MathFormula tex="P_\tau(v) \propto \exp(z_v / \tau)" />. As <MathFormula tex="\tau \to 0" />, mass
                  collapses onto the single argmax (greedy); <MathFormula tex="\tau > 1" /> flattens peaks toward
                  uniform, boosting creativity and risk.
                </li>
                <li>
                  <strong>Top-<MathFormula tex="k" />:</strong> Keeps only the top <MathFormula tex="k" /> tokens. Fails
                  when entropy fluctuates: on <em>&ldquo;The capital of France is ___&rdquo;</em> (<MathFormula tex="k=40" />{' '}
                  admits 39 wrong words), while on <em>&ldquo;Once upon a time there was a ___&rdquo;</em> (<MathFormula tex="k=40" />{' '}
                  chops off hundreds of great nouns).
                </li>
                <li>
                  <strong>Nucleus (Top-<MathFormula tex="p" />):</strong> Sorts descending and keeps the smallest prefix
                  whose cumulative probability reaches <MathFormula tex="p" /> (e.g. 0.90). Shrinks to 1 token on factual
                  prompts and expands on open prompts—though at high <MathFormula tex="\tau" />, the 90% nucleus can
                  still include absurd 0.1% tokens!
                </li>
                <li>
                  <strong>Min-<MathFormula tex="p" /> (Nguyen et al., 2024):</strong> Sets a dynamic floor{' '}
                  <MathFormula tex="p_{\text{thresh}} = p_{\text{base}} \cdot p_{\max}" /> (e.g.{' '}
                  <MathFormula tex="0.05 \times p_{\max}" />). If the top token has <MathFormula tex="p_{\max} = 0.80" />,
                  only alternatives with <MathFormula tex="p_v \ge 0.04" /> survive; if <MathFormula tex="p_{\max} = 0.10" />,
                  alternatives down to <MathFormula tex="0.005" /> survive. Coherent even at{' '}
                  <MathFormula tex="\tau = 1.5" />!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'sampling-worked-example',
          title: 'Worked Example: Top-k vs. Top-p vs. Min-p on the Same Logits',
          subtitle: 'Hand-computing temperature scaling and truncation cutoffs on a 5-token vocabulary.',
          tag: 'Worked Math',
          visual: (
            <Derivation
              title="Comparing Filters on Toy Distribution p = [0.70, 0.18, 0.07, 0.03, 0.02]"
              steps={[
                {
                  label: 'Top-k with k = 3',
                  tex: 'S_{\\text{top-}k} = \\{v_1 (0.70),\\; v_2 (0.18),\\; v_3 (0.07)\\}, \\quad \\text{sum} = 0.95',
                  note: 'Always keeps 3 tokens regardless of whether v_2 is 0.18 or 0.001.',
                },
                {
                  label: 'Nucleus Top-p with p = 0.85',
                  tex: 'p_1 = 0.70 < 0.85,\\quad p_1 + p_2 = 0.88 \\ge 0.85 \\implies S_{\\text{top-}p} = \\{v_1, v_2\\}',
                  note: 'Stops as soon as cumulative sum crosses 0.85, dropping v_3, v_4, v_5 and renormalizing [0.795, 0.205].',
                },
                {
                  label: 'Min-p with p_base = 0.10',
                  tex: 'p_{\\max} = 0.70 \\implies \\text{cutoff} = 0.10 \\times 0.70 = 0.070 \\implies S_{\\text{min-}p} = \\{v_1 (0.70),\\; v_2 (0.18),\\; v_3 (0.07)\\}',
                  note: 'v_3 = 0.07 meets the threshold 0.070 (kept!), while v_4 = 0.03 and v_5 = 0.02 are 10x weaker than the leader and dropped.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Note an implementation detail in PyTorch / vLLM: <strong>Temperature</strong> should always be applied{' '}
              <em>before</em> truncation (or equivalently, truncation operates on temperature-scaled probabilities), and
              applying <strong>Min-p</strong> before <strong>Top-p</strong> prevents a flattened high-temperature tail
              from polluting the nucleus!
            </p>
          ),
        },
      ],
    },
    {
      id: 'typical-mirostat-contrastive-watermarking',
      number: '7.2.2',
      title: 'Typical, Mirostat, Contrastive Decoding & Watermarking',
      depth: 'sota',
      summary:
        'Information-theoretic samplers (Typical & Mirostat), expert-vs-amateur Contrastive Decoding, and Kirchenbauer statistical text watermarking.',
      terms: [
        'Typical Sampling',
        'Mirostat',
        'Contrastive Decoding',
        'Text Watermarking',
        'Green/Red List',
      ],
      slides: [
        {
          id: 'advanced-samplers-cards',
          title: 'Beyond Probability Rank: Typical, Mirostat & Contrastive Decoding',
          subtitle: 'Three specialized decoding rules targeting entropy stability and reasoning sharpness.',
          tag: 'Advanced Samplers',
          fragments: 3,
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Typical Sampling (Meister 2023)
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.4rem' }}>
                    Ranks tokens by how close their information content <MathFormula tex="-\log P(v)" /> is to the
                    conditional entropy <MathFormula tex="H(Y_t \mid Y_{<t})" />:
                  </p>
                  <MathFormula tex="\text{score}(v) = \big| -\log P(v) - H(Y_t) \big|" display />
                  <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', margin: 0 }}>
                    Keeps tokens carrying the expected ~human information rate, rejecting both dull clichés and wild outliers.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Mirostat (Basu et al., 2021)
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.4rem' }}>
                    A feedback control loop holding observed token surprise <MathFormula tex="-\log_2 P(\hat{y}_t)" />{' '}
                    near a target cross-entropy <MathFormula tex="\tau^*" />:
                  </p>
                  <MathFormula tex="\mu_{t+1} = \mu_t - \eta \big(-\log_2 P(\hat{y}_t) - \tau^*\big)" display />
                  <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', margin: 0 }}>
                    Dynamically tightens or widens truncation per step so long text neither loops nor drifts into chaos.
                  </p>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Contrastive Decoding (Li 2023)
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.4rem' }}>
                    Subtracts an amateur small LM&rsquo;s log-probs from a large expert LM (on an adaptive plausibility
                    filter <MathFormula tex="V_{\text{head}}" />):
                  </p>
                  <MathFormula tex="\log P_{\text{exp}}(v) - \alpha \log P_{\text{ama}}(v)" display />
                  <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', margin: 0 }}>
                    Cancels generic fluency/repetition traps shared by the amateur model, boosting factual/reasoning precision.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how these three samplers attack complementary problems: <strong>Typical Sampling</strong>{' '}
                operationalizes Uniform Information Density (humans rarely emit ultra-predictable or ultra-surprising
                tokens); <strong>Mirostat</strong> stabilizes long-form perplexity across thousands of generated tokens
                via proportional control; and <strong>Contrastive Decoding</strong> (also extended to <em>DoLa</em>{' '}
                across early vs. final layers of a single model) amplifies reasoning tokens where the expert diverges
                most from shallow priors.
              </p>
            </>
          ),
        },
        {
          id: 'statistical-watermarking-diagram',
          title: 'Statistical Text Watermarking (Kirchenbauer Green/Red List)',
          subtitle: 'Embedding a cryptographically keyed statistical signature during decoding—detectable without the model.',
          tag: 'Watermarking',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <WatermarkingGreenRedSvg />
              <Derivation
                title="One-Proportion z-Test Verification (Kirchenbauer et al., 2023)"
                steps={[
                  {
                    label: 'Null hypothesis H₀ (unwatermarked human or other model text)',
                    tex: '\\mathbb{E}[|G|] = \\gamma T, \\qquad \\text{Var}(|G|) = T\\gamma(1 - \\gamma)',
                    note: 'Without knowledge of the secret PRF hash H(secret, y_{t-1}), every token falls in Green with chance γ (e.g. 0.5).',
                  },
                  {
                    label: 'Worked detection on T = 100 tokens with γ = 0.5 and 72 Green hits',
                    tex: 'z = \\frac{|G| - \\gamma T}{\\sqrt{T \\gamma (1 - \\gamma)}} = \\frac{72 - 50}{\\sqrt{100 \\cdot 0.5 \\cdot 0.5}} = \\frac{22}{5} = 4.40',
                    note: 'At z = 4.40, the false-positive p-value is ~5.4 × 10⁻⁶ (under 1 in 180,000)!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Why add a <strong>soft bias</strong> <MathFormula tex="+\delta" /> (e.g. <MathFormula tex="\delta = 2.0" />)
                only to Green-list logits instead of banning Red tokens outright? Look at low-entropy factual prompts:
                if the previous token is <code>&ldquo;Barack&rdquo;</code>, the logit for <code>&ldquo;Obama&rdquo;</code>{' '}
                might be +12.0 above every alternative. Even if <code>&ldquo;Obama&rdquo;</code> lands in the Red list,
                a +2.0 boost on Green tokens cannot override a +12.0 gap—preserving factual accuracy!
              </p>
              <Callout kind="pitfall" title="Watermarking Limits: Low Entropy & Paraphrase Attacks">
                1) <strong>Low-entropy text</strong> (code syntax, short answers, deterministic facts) carries almost zero
                watermark signal because the model has no high-entropy choices for <MathFormula tex="\delta" /> to nudge.
                2) <strong>Paraphrasing or translation</strong> replaces tokens and alters <MathFormula tex="y_{t-1}" />{' '}
                hashes—requiring multi-token sliding windows or semantic/SynthID-style tournament schemes for stronger
                robustness.
              </Callout>
            </>
          ),
        },
        {
          id: 'sampling-watermark-check',
          title: 'Quick Check: Min-p & Watermarking Behavior',
          subtitle: 'Predicting how logit bias and relative thresholds behave across entropy regimes.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You enable a Kirchenbauer watermark (γ = 0.25, δ = 2.0) on a coding assistant that writes short 15-line Python boilerplate functions. Why is the detector's z-score frequently below threshold even though the watermark is turned on?"
              options={[
                {
                  id: 'a',
                  label: 'Min-p removes all Green-list tokens before the watermark bias can apply',
                  detail: 'Watermark bias is added to logits before sampling truncation.',
                },
                {
                  id: 'b',
                  label: 'Setting γ = 0.25 forces the model to repeat tokens like Greedy Search',
                  detail: 'γ only sets the random fraction of vocabulary in the green partition.',
                },
                {
                  id: 'c',
                  label: 'The z-test requires access to the original LLM weights and prompt to compute',
                  detail: 'Kirchenbauer detection only needs the secret hash key and the tokenizer, not the LLM.',
                },
                {
                  id: 'd',
                  label: 'Python boilerplate is short and low-entropy: forced syntax tokens dominate logits by far more than δ = 2.0, leaving too few high-entropy steps for statistical power',
                  detail: 'Both low T (small √T) and low conditional entropy limit green-token surplus.',
                },
              ]}
              correctId="d"
              explanation="Soft watermarking only shifts choices when multiple tokens have comparable logits (high entropy). Deterministic boilerplate code has sharp logit gaps > 2.0 and short length T, yielding few shifted tokens and low statistical z-score."
            />
          ),
          notes: (
            <p>
              Watermark detectability scales with <MathFormula tex="\sqrt{T}" /> and average token entropy—short or
              formulaic outputs are fundamentally hard to watermark unobtrusively.
            </p>
          ),
        },
      ],
    },
  ],
};
