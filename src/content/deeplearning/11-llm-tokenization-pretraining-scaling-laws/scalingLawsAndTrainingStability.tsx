import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { ScalingLawsPretrainingLab } from './labs/ScalingLawsPretrainingLab';

function KaplanVsChinchillaSvg() {
  return (
    <svg
      viewBox="0 0 820 196"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="How a 100x compute increase is split between parameters and tokens under Kaplan versus Chinchilla scaling"
    >
      <rect x="14" y="10" width="396" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        A. Kaplan et al. 2020: N ∝ C^0.73, D ∝ C^0.27
      </text>
      <text x="28" y="50" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Give the run 100× more compute:
      </text>
      <rect x="28" y="62" width="240" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <rect x="28" y="62" width="240" height="20" rx="4" fill="var(--warn)" opacity="0.75" />
      <text x="280" y="76" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        N × 28.8
      </text>
      <rect x="28" y="90" width="29" height="20" rx="4" fill="var(--warn)" opacity="0.45" />
      <text x="70" y="104" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        D × 3.5 (100^0.27)
      </text>
      <text x="28" y="134" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        → “grow the model, barely grow data”
      </text>
      <text x="28" y="152" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        GPT-3 175B on 300B tokens ≈ 1.7 tok/param
      </text>
      <text x="28" y="170" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Gopher 280B on 300B tokens ≈ 1.1 tok/param
      </text>

      <rect x="424" y="10" width="382" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="438" y="31" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. Hoffmann et al. 2022: N ∝ C^0.5, D ∝ C^0.5
      </text>
      <text x="438" y="50" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Give the run 100× more compute:
      </text>
      <rect x="438" y="62" width="84" height="20" rx="4" fill="var(--ok)" opacity="0.75" />
      <text x="534" y="76" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        N × 10
      </text>
      <rect x="438" y="90" width="84" height="20" rx="4" fill="var(--ok)" opacity="0.45" />
      <text x="534" y="104" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        D × 10
      </text>
      <text x="438" y="134" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        → “scale parameters and tokens equally”
      </text>
      <text x="438" y="152" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Chinchilla 70B on 1.4T tokens = 20 tok/param
      </text>
      <text x="438" y="170" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        same compute as Gopher, lower loss everywhere
      </text>
    </svg>
  );
}

function LossSpikeAnatomySvg() {
  const cols = [
    {
      title: 'Attention-Logit Growth',
      color: 'var(--danger)',
      border: 'var(--danger-border)',
      lines: ['‖W_Q‖, ‖W_K‖ grow', 'max qᵀk/√d → 10²+', 'softmax one-hot', 'entropy → 0, grads die'],
      fix: 'Fix: QK-Norm / QK-Clip',
    },
    {
      title: 'Output-Logit Divergence',
      color: 'var(--warn)',
      border: 'var(--warn-border)',
      lines: ['softmax shift-invariant', 'log Z drifts freely', 'bf16 loses precision', 'at |z| ≫ 1'],
      fix: 'Fix: z-loss / soft-cap',
    },
    {
      title: 'Optimizer-State Shock',
      color: 'var(--purple)',
      border: 'var(--purple-border)',
      lines: ['rare-gradient params', 'v̂ ≈ 0 (stale)', 'g/√(v̂+ε) explodes', 'update RMS spikes'],
      fix: 'Fix: lower β₂, clip, ε',
    },
    {
      title: 'Bad Data Batch',
      color: 'var(--teal)',
      border: 'var(--teal-border)',
      lines: ['repeated / binary junk', 'extreme-loss tokens', 'large coherent grad', 'single-step jump'],
      fix: 'Fix: rewind + skip',
    },
  ];
  return (
    <svg
      viewBox="0 0 820 196"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four root-cause families of loss spikes in large-scale pre-training"
    >
      <rect x="14" y="10" width="792" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Loss-Spike Forensics: Four Root-Cause Families and Their Signatures
      </text>
      {cols.map((c, idx) => {
        const x = 28 + idx * 194;
        return (
          <g key={c.title}>
            <rect x={x} y="44" width="182" height="130" rx="8" fill="var(--bg-subtle)" stroke={c.border} strokeWidth="1.3" />
            <text x={x + 12} y="62" fontSize="8.2" fontWeight="700" fill={c.color}>
              {c.title}
            </text>
            {c.lines.map((ln, li) => (
              <text key={ln} x={x + 12} y={82 + li * 16} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {ln}
              </text>
            ))}
            <text x={x + 12} y="162" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill={c.color}>
              {c.fix}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const WSD_CODE = `import math

def wsd_lr(step, peak, total, warmup=2000, decay_frac=0.2,
           min_ratio=0.0, shape="1-sqrt"):
    if step < warmup:                         # 1. linear warmup
        return peak * (step + 1) / warmup
    decay_start = int(total * (1 - decay_frac))
    if step < decay_start:                    # 2. stable: hold peak LR
        return peak
    p = (step - decay_start) / max(1, total - decay_start)
    if shape == "linear":                     # 3. decay (cooldown)
        f = 1 - p
    elif shape == "cosine":
        f = 0.5 * (1 + math.cos(math.pi * p))
    else:                                     # "1-sqrt" cooldown shape
        f = 1 - math.sqrt(p)
    return peak * (min_ratio + (1 - min_ratio) * f)

# 4. Branching: ONE stable run, MANY cooldowns -> full scaling curve
def branch_cooldowns(stable_run, budgets_tokens, tokens_per_step):
    for D in budgets_tokens:
        ckpt = stable_run.checkpoint_at(tokens=0.8 * D)
        steps = int(0.2 * D / tokens_per_step)
        yield ckpt.finetune(lr_fn=lambda s: wsd_lr(s, peak=ckpt.lr, total=steps,
                                                   warmup=0, decay_frac=1.0))
`;

export const scalingLawsAndTrainingStabilityTopic: Topic = {
  id: 'dl-11-scaling-laws-stability',
  number: '11.2',
  title: 'Scaling Laws, Learning-Rate Schedules & Training Stability',
  summary:
    'Kaplan vs. Chinchilla compute-optimal scaling with the full Lagrangian derivation of L(N, D) = E + A/N^α + B/D^β, inference-optimal over-training (Llama 3, Qwen3), warmup–cosine vs. Warmup–Stable–Decay schedules and the river-valley picture, and loss-spike forensics with z-loss, QK-Norm and logit-drift diagnostics, plus ScalingLawsPretrainingLab.',
  status: 'ready',
  sections: [
    {
      id: 'dl-11-kaplan-chinchilla-scaling',
      number: '11.2.1',
      title: 'Compute-Optimal Scaling: Kaplan vs. Chinchilla & Inference-Optimal Over-Training',
      depth: 'mechanism',
      summary:
        'Power-law intuition and the 6ND FLOP rule, Kaplan’s parameter-heavy allocation, the Chinchilla parametric law and its closed-form compute-optimal frontier, why the two disagreed, and why production models now over-train far past 20 tokens per parameter.',
      prerequisites: ['Chapter 3 (optimization & μP)', 'Section 11.1 (tokens as the unit of data)'],
      terms: [
        'Scaling Law',
        '6ND FLOP Approximation',
        'Compute-Optimal (Chinchilla) Scaling',
        'IsoFLOP Profile',
        'Irreducible Loss E',
        'Inference-Optimal Over-Training',
      ],
      slides: [
        {
          id: 'power-laws-and-6nd',
          title: 'Power Laws & the 6ND Rule: Counting Training FLOPs by Hand',
          subtitle: 'Stage 1 · Why loss falls as a straight line on log–log axes and how a budget C is spent',
          tag: 'Concept · Scaling Intuition',
          fragments: 1,
          takeaway:
            'Training a dense transformer with N parameters on D tokens costs C ≈ 6ND FLOPs (2N forward + 4N backward per token). Loss falls as a power law in N and D, so the central question is how to split a fixed C between them.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Where 6ND Comes From
                  </div>
                  <MathFormula
                    tex="\underbrace{2N}_{\text{fwd}} + \underbrace{4N}_{\text{bwd}} = 6N \;\text{FLOPs/tok}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Hand check: Chinchilla, N = 70B, D = 1.4T → C = 6 × 7×10¹⁰ × 1.4×10¹² = 5.88×10²³ FLOPs. Gopher,
                    N = 280B, D = 300B → 5.04×10²³. Nearly the same budget, spent very differently. (Attention’s
                    sequence-length term, ≈ 6·n_layer·T·d per token, is ignored when d ≫ T/6.)
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Single-Variable Power Laws (Kaplan et al., 2020)
                  </div>
                  <MathFormula
                    tex="\begin{aligned} L(N) &= (N_c/N)^{\alpha_N},\; \alpha_N \approx 0.076 \\ L(D) &= (D_c/D)^{\alpha_D},\; \alpha_D \approx 0.095 \end{aligned}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    A power law is a straight line on log–log axes: log L = α (log N_c − log N). With α_N = 0.076,
                    doubling N multiplies loss by 2^−0.076 ≈ 0.949 — a 5.1% reduction, every doubling, over many orders
                    of magnitude.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <KaplanVsChinchillaSvg />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Kaplan et al. trained models up to ~1.5B parameters and concluded that, for a 100× budget increase,
                most of it should go into parameters (100^0.73 ≈ 28.8×) and little into data (100^0.27 ≈ 3.5×). This
                shaped GPT-3 (175B, 300B tokens) and Gopher (280B, 300B tokens). Two years later, Hoffmann et al. found
                the exponents are closer to 0.5/0.5 — implying those models were badly under-trained.
              </p>
              <p>
                Zero undefined terms: <em>FLOP</em> = floating-point operation; <em>compute-optimal</em> = lowest loss for
                a fixed training-FLOP budget; <em>tokens per parameter</em> = D/N.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling Laws for Neural Language Models',
              authors: 'Kaplan et al.',
              venue: 'arXiv:2001.08361',
              year: 2020,
            },
          ],
        },
        {
          id: 'chinchilla-lagrangian-derivation',
          title: 'The Chinchilla Law: Closed-Form Compute-Optimal Frontier',
          subtitle: 'Stage 2 · Minimizing L(N, D) = E + A/N^α + B/D^β subject to C = 6ND',
          tag: 'Foundations · Chinchilla Derivation',
          fragments: 1,
          takeaway:
            'Substituting D = C/(6N) and setting dL/dN = 0 gives αA/N^α = βB/D^β: at the optimum, the marginal loss reductions from parameters and data balance, yielding N_opt ∝ C^{β/(α+β)} and D_opt ∝ C^{α/(α+β)}.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Compute-Optimal Allocation (Hoffmann et al., NeurIPS 2022)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Parametric loss: irreducible + capacity + data terms',
                    tex: 'L(N, D) = E + \\frac{A}{N^{\\alpha}} + \\frac{B}{D^{\\beta}}, \\qquad \\hat{E} = 1.69,\\; \\hat{A} = 406.4,\\; \\hat{B} = 410.7,\\; \\hat{\\alpha} = 0.34,\\; \\hat{\\beta} = 0.28',
                    note: 'E is the entropy of natural text (unbeatable); A/N^α is the finite-capacity penalty; B/D^β is the finite-data (optimization) penalty.',
                  },
                  {
                    label: '2. Eliminate D using the budget constraint',
                    tex: 'D = \\frac{C}{6N} \\;\\Longrightarrow\\; L(N) = E + A N^{-\\alpha} + B \\left(\\frac{C}{6}\\right)^{-\\beta} N^{\\beta}',
                    note: 'At fixed C, larger N directly shrinks D. This 1-D curve is the IsoFLOP profile.',
                  },
                  {
                    label: '3. First-order optimality condition',
                    tex: '\\frac{dL}{dN} = -\\alpha A N^{-\\alpha - 1} + \\beta B \\left(\\frac{C}{6}\\right)^{-\\beta} N^{\\beta - 1} = 0 \\;\\Longleftrightarrow\\; \\frac{\\alpha A}{N^{\\alpha}} = \\frac{\\beta B}{D^{\\beta}}',
                    note: 'Second derivative is positive, so this is the unique minimum of a convex-in-log-N curve.',
                  },
                  {
                    label: '4. Closed-form frontier',
                    tex: 'N_{\\text{opt}}(C) = G \\left(\\frac{C}{6}\\right)^{a}, \\quad D_{\\text{opt}}(C) = G^{-1} \\left(\\frac{C}{6}\\right)^{b}, \\quad G = \\left(\\frac{\\alpha A}{\\beta B}\\right)^{\\frac{1}{\\alpha + \\beta}}, \\quad a = \\frac{\\beta}{\\alpha + \\beta},\\; b = \\frac{\\alpha}{\\alpha + \\beta}',
                    note: 'With the fitted values, a ≈ 0.45, b ≈ 0.55; the IsoFLOP and envelope methods gave a ≈ 0.50 and 0.49 — hence N ∝ C^0.5, D ∝ C^0.5 and ~20 tokens/param.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Hand Trace: Chinchilla vs. Gopher at ≈ 5–6 × 10²³ FLOPs
                  </div>
                  <MathFormula
                    tex="L_{\text{Gopher}} = 1.69 + \frac{406.4}{(2.8\times10^{11})^{0.34}} + \frac{410.7}{(3\times10^{11})^{0.28}} = 1.69 + 0.052 + 0.251 = 1.993"
                    display
                  />
                  <MathFormula
                    tex="L_{\text{Chinchilla}} = 1.69 + \frac{406.4}{(7\times10^{10})^{0.34}} + \frac{410.7}{(1.4\times10^{12})^{0.28}} = 1.69 + 0.083 + 0.163 = 1.937"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Gopher’s data term (0.251) dwarfs its capacity term (0.052): it is data-starved. Chinchilla
                    rebalances the two terms and wins by 0.056 nats with a 4× smaller (cheaper-to-serve) model.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify step 3 numerically for Chinchilla: αA/N^α = 0.34 × 0.083 = 0.0284 and βB/D^β = 0.28 × 0.163 =
                0.0457. They are not equal, meaning under this particular fit Chinchilla itself sits slightly on the
                small-data side of the optimum — a known quirk of the Approach-3 fit, which predicts more tokens per
                parameter than Approaches 1 and 2. That fit’s reliability was later questioned (next slide).
              </p>
            </>
          ),
          references: [
            {
              label: 'Training Compute-Optimal Large Language Models (Chinchilla)',
              authors: 'Hoffmann et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
          ],
        },
        {
          id: 'why-kaplan-and-chinchilla-disagree',
          title: 'Why Kaplan and Chinchilla Disagreed — and How to Fit Your Own Law',
          subtitle: 'Stage 3/4 · Three estimation methods, schedule mismatch, embedding-parameter accounting & refits',
          tag: 'Mechanism · Methodology Pitfalls',
          fragments: 1,
          takeaway:
            'The Kaplan–Chinchilla gap is largely methodological: Kaplan used a learning-rate schedule not matched to each run’s length, counted only non-embedding parameters at small scale, and under-tuned small models; corrected analyses (Porian et al., NeurIPS 2024; Besiroglu et al., 2024) recover Chinchilla-like ≈0.5 exponents.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Approach 1: Training-Curve Envelope
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>
                    Train many sizes over several token budgets; at each FLOP count take the lowest loss across runs and
                    fit N_opt ∝ C^a. Result: a ≈ 0.50.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Approach 2: IsoFLOP Profiles
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>
                    For 9 fixed budgets, sweep N (with D = C/6N), fit a parabola in log N, take its minimum, regress
                    the minima. Result: a ≈ 0.49. The most robust method in practice.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Approach 3: Parametric Fit
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>
                    Fit E, A, B, α, β by Huber loss on log-loss. Result: a ≈ 0.46. Besiroglu et al. (2024) refit the
                    reconstructed data and obtained β/(α+β) ≈ 0.51, consistent with Approaches 1–2.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Schedule-Length Trap (Why Kaplan Under-Valued Data)">
                  If every run uses a cosine schedule sized for the <em>longest</em> run, a short run is evaluated while its
                  learning rate is still high — before the annealing drop. Short (low-D) runs look artificially bad, so
                  the fit concludes data is less valuable than it is. Always anneal each run to completion (or use WSD
                  branches, Section 11.2.2) before reading off its loss. Porian et al. further identified last-layer
                  FLOP accounting, warmup length and scale-dependent AdamW tuning as sources of the discrepancy.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pearce &amp; Song (2024) reach a compatible conclusion from another angle: counting only non-embedding
                parameters at small scale biases the exponent upward toward Kaplan’s 0.73, because embedding parameters
                are a large fraction of small models.
              </p>
              <p>
                Practical recipe for your own law: (1) fix architecture, tokenizer and data mixture; (2) run 5–9 IsoFLOP
                budgets spanning at least 2 orders of magnitude, each with ≥ 5 model sizes; (3) tune learning rate per
                scale (or use μP from Chapter 3); (4) fully anneal each run; (5) fit parabolas, then extrapolate at most
                ~1–2 orders of magnitude and validate with one larger run.
              </p>
            </>
          ),
          references: [
            {
              label: 'Resolving Discrepancies in Compute-Optimal Scaling of Language Models',
              authors: 'Porian et al.',
              venue: 'NeurIPS',
              year: 2024,
            },
            {
              label: 'Chinchilla Scaling: A replication attempt',
              authors: 'Besiroglu, Erdil, Barnett & You',
              venue: 'arXiv:2404.10102',
              year: 2024,
            },
            {
              label: 'Reconciling Kaplan and Chinchilla Scaling Laws',
              authors: 'Pearce & Song',
              venue: 'arXiv',
              year: 2024,
            },
          ],
        },
        {
          id: 'inference-optimal-overtraining',
          title: 'Beyond Chinchilla: Inference-Optimal Over-Training (Llama 3, Qwen3)',
          subtitle: 'Stage 5/6 · Minimizing training + lifetime serving FLOPs at a target quality',
          tag: 'SOTA · Over-Training Economics',
          fragments: 1,
          takeaway:
            'Chinchilla minimizes training FLOPs only. Once a model serves trillions of tokens, total cost 6ND + 2N·D_inf favors a smaller model trained far longer — Llama 3 8B saw 15T tokens (~1,875 tokens/param) at a loss penalty of only ~0.02 nats under the Chinchilla fit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Inference-Aware Objective (Sardana et al., ICML 2024)
                  </div>
                  <MathFormula
                    tex="\min_{N, D}\; 6ND + 2N D_{\text{inf}} \quad \text{s.t.} \quad L(N, D) = \ell^*"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Solving the constraint for D gives D_req(N) = (B / (ℓ* − E − A N^−α))^(1/β). As D_inf grows, the
                    optimum slides to smaller N and much larger D/N; the training loss target is still met.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Hand Trace at C = 7.2 × 10²³ (Llama 3 8B budget)
                  </div>
                  <p className="mono" style={{ fontSize: '0.78rem', margin: '0.2rem 0', lineHeight: 1.6 }}>
                    Llama 3 8B: N = 8B, D = 15T → C = 7.2e23
                    <br />
                    L = 1.69 + 0.175 + 0.084 = 1.949
                    <br />
                    20 tok/param at same C: N ≈ 77B, D ≈ 1.55T
                    <br />
                    L = 1.69 + 0.081 + 0.159 = 1.929
                  </p>
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    +0.020 nats buys a ~9.7× cheaper model per served token and a fraction of the memory footprint.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <MetricChart
                  title="Tokens per Parameter in Practice (D / N, log scale)"
                  defaultScale="log"
                  items={[
                    { label: 'Gopher 280B', sublabel: '300B tokens (2021)', value: 1.07, displayValue: '≈1.1', tone: 'danger' },
                    { label: 'Chinchilla 70B', sublabel: '1.4T tokens (2022)', value: 20, displayValue: '20', tone: 'ok' },
                    { label: 'Llama 3 405B', sublabel: '15.6T tokens (2024)', value: 38.5, displayValue: '≈39', tone: 'teal' },
                    { label: 'Llama 2 7B', sublabel: '2T tokens (2023)', value: 286, displayValue: '≈286', tone: 'accent' },
                    { label: 'Llama 3 8B', sublabel: '15T tokens (2024)', value: 1875, displayValue: '≈1,875', tone: 'warn' },
                    { label: 'Qwen3 0.6B', sublabel: '~36T-token pre-training corpus (2025)', value: 60000, displayValue: '≈60,000', tone: 'purple' },
                  ]}
                  footnote="Flagship models stay near compute-optimal (Llama 3's own IsoFLOP fit predicted ~402B params on ~16.55T tokens at 3.8e25 FLOPs), while small, heavily-served models are over-trained by 1–3 orders of magnitude."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Llama 3 reported that its 8B and 70B models kept improving log-linearly even at 15T tokens — far past
                Chinchilla-optimal — confirming that over-training has diminishing but non-zero returns. Qwen3 (Yang et
                al., 2025) pushed the corpus to ~36T tokens across 119 languages and dialects.
              </p>
              <p>
                Caveats Staff engineers should raise: (1) the parametric fit was estimated near 20 tok/param, so
                extrapolating to 1,000+ tok/param is outside its support; (2) data repetition limits apply once unique
                high-quality tokens run out (Section 11.1.3); (3) heavily over-trained models can be harder to quantize
                because their weights carry more information per parameter.
              </p>
            </>
          ),
          references: [
            {
              label: 'Beyond Chinchilla-Optimal: Accounting for Inference in Language Model Scaling Laws',
              authors: 'Sardana, Portes, Doubov & Frankle',
              venue: 'ICML',
              year: 2024,
            },
            {
              label: 'The Llama 3 Herd of Models',
              authors: 'Grattafiori et al. (Llama Team, Meta)',
              venue: 'arXiv:2407.21783',
              year: 2024,
            },
            {
              label: 'Qwen3 Technical Report',
              authors: 'Yang et al. (Qwen Team)',
              venue: 'arXiv:2505.09388',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-scaling-laws',
          title: 'Diagnostic Check: Allocating a New Compute Budget',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.2.1',
          fragments: 0,
          takeaway:
            'Under Chinchilla scaling, multiplying compute by k multiplies both N and D by √k; inference demand then justifies deliberately shrinking N and growing D.',
          visual: (
            <CheckQuestion
              scenario="Your last compute-optimal run used C₀ = 1.2 × 10²³ FLOPs for a 32B model on 640B tokens (20 tok/param). Leadership grants 16× more compute and says the model will be served at very high volume for two years."
              prompt="What is the Chinchilla-optimal allocation at 16 C₀, and how should inference demand modify it?"
              options={[
                {
                  id: 'a',
                  label: 'N = 512B, D = 640B: allocate all 16× extra compute to parameters while keeping token count fixed (Kaplan-style)',
                  detail: 'This keeps D fixed and yields ~1.25 tok/param — the Gopher-style under-training Chinchilla corrected.',
                },
                {
                  id: 'b',
                  label: 'N = 32B, D = 10.24T: hold model width fixed and train 16× longer, which is the exact Chinchilla-optimal point',
                  detail: 'Close to what inference demand suggests, but it is not the compute-optimal point (320 tok/param).',
                },
                {
                  id: 'c',
                  label: 'Chinchilla-optimal is N = 128B, D = 2.56T (×4 each); heavy serving then shifts optimum to smaller N, more D',
                  detail: 'Correct: N ∝ C^0.5 and D ∝ C^0.5, then the inference term 2N·D_inf pulls the optimum to smaller N (e.g., 30–70B trained on proportionally more tokens).',
                },
                {
                  id: 'd',
                  label: 'N = 128B, D = 640B: scale parameters by √16 = 4 while leaving D unchanged, as data scaling saturates early',
                  detail: 'This violates C = 6ND (it spends only 4× compute) and ignores the data term B/D^β.',
                },
              ]}
              correctId="c"
              explanation="With N ∝ C^0.5 and D ∝ C^0.5, a 16× budget scales both by 4: 128B parameters on 2.56T tokens (6 × 1.28e11 × 2.56e12 ≈ 1.97e24 = 16 × 1.23e23 ✓). Because lifetime inference costs 2N FLOPs per served token, the total-cost optimum lies at a smaller N trained on more tokens — the Llama 3 8B / Qwen3 playbook — accepting a small training-loss penalty."
            />
          ),
          notes: (
            <>
              <p>
                Try the Chinchilla IsoFLOP and Inference-Optimal presets in the lab at the end of this chapter to watch
                these allocations move as you change C and lifetime inference tokens.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-11-lr-schedules-wsd',
      number: '11.2.2',
      title: 'Learning-Rate Schedules: Warmup, Cosine & Warmup–Stable–Decay (WSD)',
      depth: 'internals',
      summary:
        'Why warmup is needed, cosine decay with hand-traced values, the WSD schedule and its checkpoint-branching superpower, the 1−sqrt cooldown, and the river-valley / LR-area theory explaining why annealing produces a sudden loss drop.',
      prerequisites: ['Chapter 3 (AdamW, Muon & μP learning-rate transfer)', 'Section 11.2.1'],
      terms: [
        'Learning-Rate Warmup',
        'Cosine Decay',
        'Warmup–Stable–Decay (WSD)',
        'Cooldown',
        'River-Valley Landscape',
        'Learning-Rate Area',
      ],
      slides: [
        {
          id: 'warmup-and-cosine',
          title: 'Warmup + Cosine Decay: The Classical Pre-Training Schedule',
          subtitle: 'Stage 1/2 · Formulas, hand-computed values, and why the total length must be known up front',
          tag: 'Foundations · Cosine Schedule',
          fragments: 1,
          takeaway:
            'Linear warmup protects early training while Adam’s second-moment estimates and the loss curvature settle; cosine decay then anneals η from η_max to η_min over a horizon T that must be fixed in advance — the schedule’s central limitation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Warmup–Cosine Schedule
                </div>
                <MathFormula
                  tex="\eta(t) = \begin{cases} \eta_{\max} \dfrac{t}{T_w} & t < T_w \\[6pt] \eta_{\min} + \tfrac{1}{2}(\eta_{\max} - \eta_{\min})\left(1 + \cos\!\left(\pi \dfrac{t - T_w}{T - T_w}\right)\right) & T_w \le t \le T \end{cases}"
                  display
                />
                <p className="mono" style={{ fontSize: '0.78rem', margin: '0.3rem 0 0 0', lineHeight: 1.6 }}>
                  η_max = 3e−4, η_min = 3e−5, T_w = 2,000, T = 100,000:
                  <br />
                  t = 1,000 → 1.50e−4 · t = 51,000 (50%) → 3e−5 + 1.35e−4 × (1 + 0) = 1.65e−4
                  <br />
                  t = 75,500 (75%) → 3e−5 + 1.35e−4 × (1 − 0.707) = 6.95e−5 · t = T → 3.0e−5
                </p>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Warmup? Two Complementary Mechanisms">
                  (1) At step 0, Adam’s second-moment estimate v̂ is built from very few gradients, so per-coordinate step
                  sizes are noisy and can be huge. (2) Early in training the loss landscape is sharp; Kalra &amp; Barkeshli
                  (NeurIPS 2024) show warmup lets the network move to flatter regions that tolerate a larger peak η. The
                  practical effect: warmup widens the range of stable peak learning rates.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The fixed-horizon problem: if you decide mid-run to train for 2T instead of 1T tokens, a cosine schedule
                cannot be extended cleanly — the learning rate has already decayed. Comparing token budgets therefore
                requires separate full runs, which is precisely the cost that made Kaplan-style scaling studies
                error-prone (Section 11.2.1).
              </p>
            </>
          ),
          references: [
            {
              label: 'SGDR: Stochastic Gradient Descent with Warm Restarts (cosine annealing)',
              authors: 'Loshchilov & Hutter',
              venue: 'ICLR',
              year: 2017,
            },
            {
              label: 'Why Warmup the Learning Rate? Underlying Mechanisms and Improvements',
              authors: 'Kalra & Barkeshli',
              venue: 'NeurIPS',
              year: 2024,
            },
          ],
        },
        {
          id: 'wsd-schedule-and-branching',
          title: 'Warmup–Stable–Decay (WSD): Constant LR + Short Cooldown',
          subtitle: 'Stage 3 · Implementation, cooldown shapes, and one-run scaling-law sweeps',
          tag: 'Internals · WSD Scheduler',
          fragments: 0,
          takeaway:
            'WSD holds the peak learning rate for most of training and decays only in a final 10–20% cooldown; because the stable phase is horizon-free, one run can be branched into many cooldowns, producing a full loss-vs-tokens curve and enabling continued pre-training.',
          visual: (
            <CodeWalkthrough
              title="WSD Scheduler with Cooldown Branching"
              filename="wsd_schedule.py"
              language="python"
              code={WSD_CODE}
              steps={[
                {
                  title: 'Warmup',
                  lines: [5, 6],
                  explanation:
                    'Identical to cosine: linear ramp over a few thousand steps to protect Adam’s early second-moment estimates.',
                  tag: 'W',
                },
                {
                  title: 'Stable phase',
                  lines: [7, 8, 9],
                  explanation:
                    'Hold η = η_max. The model makes fast progress along low-curvature directions, but the loss looks high because of large oscillations across sharp directions.',
                  tag: 'S',
                },
                {
                  title: 'Decay (cooldown) shapes',
                  lines: [10, 11, 12, 13, 14, 15, 16, 17],
                  explanation:
                    'Hägele et al. (NeurIPS 2024) found a ~20% cooldown matches cosine’s final loss and that the 1 − sqrt shape tends to beat linear. MiniCPM (Hu et al., 2024) popularized WSD with an exponential-style decay.',
                  tag: 'D',
                },
                {
                  title: 'Branching for scaling laws',
                  lines: [19, 20, 21, 22, 23, 24, 25],
                  explanation:
                    'Take stable-phase checkpoints at 80% of each target budget and run a short cooldown from each. Every budget gets a properly annealed loss without separate full runs.',
                  tag: 'Branch',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                DeepSeek LLM (2024) used a related multi-step schedule: after warmup, the LR drops to 31.6% of peak at
                80% of training tokens and to 10% at 90%, explicitly so that the first stage could be reused when
                extending training. The cooldown phase is also where production teams up-weight their highest-quality
                data (annealing / mid-training, Section 11.1.3), getting a double benefit from the same few percent of
                tokens.
              </p>
            </>
          ),
          references: [
            {
              label: 'MiniCPM: Unveiling the Potential of Small Language Models with Scalable Training Strategies',
              authors: 'Hu et al.',
              venue: 'arXiv:2404.06395',
              year: 2024,
            },
            {
              label: 'Scaling Laws and Compute-Optimal Training Beyond Fixed Training Durations',
              authors: 'Hägele et al.',
              venue: 'NeurIPS',
              year: 2024,
            },
            {
              label: 'DeepSeek LLM: Scaling Open-Source Language Models with Longtermism',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2401.02954',
              year: 2024,
            },
          ],
        },
        {
          id: 'river-valley-and-lr-area',
          title: 'Why the Loss Drops at Cooldown: River Valleys & LR-Area Scaling Laws',
          subtitle: 'Stage 4/5 · A quadratic toy proof plus 2024–2025 schedule-aware loss predictors',
          tag: 'Theory · Annealing Dynamics',
          fragments: 1,
          takeaway:
            'High LR makes progress along the flat “river” direction while bouncing across the sharp “valley walls”; the bounce contributes an excess loss ∝ η. Decaying η removes that excess — the sudden cooldown drop — without undoing river progress, which depends on the cumulative LR area.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Excess Loss Proportional to the Learning Rate (Noisy Quadratic Toy Model)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Sharp direction: quadratic with noisy gradients',
                    tex: 'L(x) = \\tfrac{h}{2} x^2, \\qquad x_{t+1} = x_t - \\eta (h x_t + \\xi_t), \\quad \\mathbb{E}[\\xi_t^2] = \\sigma^2',
                    note: 'h = curvature of the valley wall; ξ = minibatch gradient noise.',
                  },
                  {
                    label: '2. Stationary variance of the iterate',
                    tex: '\\mathbb{E}[x^2] = (1 - \\eta h)^2 \\mathbb{E}[x^2] + \\eta^2 \\sigma^2 \\;\\Longrightarrow\\; \\mathbb{E}[x^2] = \\frac{\\eta \\sigma^2}{h (2 - \\eta h)}',
                    note: 'Stable only if ηh < 2 (the edge-of-stability bound from Chapter 3).',
                  },
                  {
                    label: '3. Excess loss scales linearly with η',
                    tex: '\\mathbb{E}[L] = \\frac{h}{2}\\mathbb{E}[x^2] = \\frac{\\eta \\sigma^2}{2(2 - \\eta h)} \\approx \\frac{\\eta \\sigma^2}{4} \\quad (\\eta h \\ll 1)',
                    note: 'Halving η halves the excess — the noise floor that the cooldown removes.',
                  },
                  {
                    label: '4. Flat direction: progress tracks the LR area',
                    tex: 'L(t) \\approx L_0 + A\\, S_1(t)^{-\\alpha} - C\\, S_2(t), \\qquad S_1(t) = \\sum_{\\tau \\le t} \\eta_\\tau',
                    note: 'Tissue et al. (2024): S₁ (forward area) drives river progress; S₂ (annealing area) captures the cooldown drop. Fit once, predict loss for any schedule.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="River-Valley Landscape (Wen et al., ICLR 2025)">
                  Wen et al. formalize the picture: pre-training loss landscapes resemble a deep valley with a river at the
                  bottom. The stable phase moves quickly downstream while oscillating between the hillsides; the decay
                  phase settles onto the river. This explains why WSD’s stable-phase loss looks worse than cosine’s yet
                  ends equal or better after cooldown.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Hand check of step 3: with σ² = 0.4 and η = 3e−3, excess ≈ 3e−3 × 0.4 / 4 = 3e−4; dropping η to 3e−4
                cuts it to 3e−5. In real LLMs the noise is high-dimensional, so the excess is summed over many sharp
                directions and is visible as a 0.05–0.2 nat drop at cooldown.
              </p>
              <p>
                This theory also explains a production observation: comparing two runs mid-training is misleading if
                their learning rates differ, because the one with lower current η enjoys a smaller noise floor. Always
                compare annealed checkpoints.
              </p>
            </>
          ),
          references: [
            {
              label: 'Understanding Warmup-Stable-Decay Learning Rates: A River Valley Loss Landscape Perspective',
              authors: 'Wen et al.',
              venue: 'ICLR',
              year: 2025,
            },
            {
              label: 'Scaling Law with Learning Rate Annealing',
              authors: 'Tissue et al.',
              venue: 'arXiv:2408.11029',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-lr-schedules',
          title: 'Diagnostic Check: Reading WSD Loss Curves',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.2.2',
          fragments: 0,
          takeaway:
            'Mid-run comparisons across schedules are confounded by the LR-proportional noise floor; compare only after cooldown, and use WSD branches to get many annealed points from one run.',
          visual: (
            <CheckQuestion
              scenario="At 60% of training, a WSD run (still at peak LR 3e−4) shows loss 2.31, while an otherwise identical cosine run (now at LR ≈ 1.2e−4) shows 2.24. A manager proposes killing the WSD run as clearly worse."
              prompt="What is the correct interpretation and action?"
              options={[
                {
                  id: 'a',
                  label: 'WSD is strictly worse; a constant peak LR traps iterates in higher-loss basins than cosine decay at any budget',
                  detail: 'Empirically, a ~20% WSD cooldown matches or beats cosine at the same budget.',
                },
                {
                  id: 'b',
                  label: 'The 0.07-nat gap proves early divergence under sustained peak LR; rewind immediately to an earlier checkpoint',
                  detail: 'A stable 0.07-nat gap without spikes is the expected noise floor, not divergence.',
                },
                {
                  id: 'c',
                  label: 'Switch the main WSD trajectory onto cosine decay now to recover the 0.07 nats without wasting remaining steps',
                  detail: 'Unnecessary — the WSD cooldown will remove the excess, and switching wastes the horizon-free property.',
                },
                {
                  id: 'd',
                  label: 'The gap reflects the LR-proportional noise floor (∝ η); branch a short cooldown to compare annealed loss',
                  detail: 'Correct: a 10–20% branch cooldown from the current WSD checkpoint gives an apples-to-apples annealed comparison at low cost.',
                },
              ]}
              correctId="d"
              explanation="Under the noisy-quadratic picture, excess loss scales with the current learning rate; the WSD run is at 2.5× the cosine run's LR, so its loss is inflated by noise rather than lack of progress. Its cumulative LR area S₁ is actually larger, so after cooldown it typically matches or beats cosine. A ~10–20% branch cooldown from the current checkpoint resolves the question empirically."
            />
          ),
          notes: (
            <>
              <p>
                Next we look at the failure mode that high, sustained learning rates make more likely: loss spikes and
                divergence.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-11-loss-spike-forensics',
      number: '11.2.3',
      title: 'Training Stability: Loss-Spike Forensics, z-Loss, QK-Norm & Logit Drift',
      depth: 'sota',
      summary:
        'The four root-cause families of loss spikes, exact derivations of z-loss gradients and QK-Norm logit bounds, 2024–2026 stability stacks (OLMo 2, Gemma 2 soft-capping, Qwen3 QK-Norm, Kimi K2 MuonClip), an incident-response playbook, and the interactive ScalingLawsPretrainingLab.',
      prerequisites: ['Chapter 6 (attention, QK-Norm, MoE router z-loss)', 'Section 11.2.2'],
      terms: [
        'Loss Spike',
        'Attention Logit Growth',
        'Output Logit Divergence',
        'z-Loss',
        'QK-Norm',
        'Logit Soft-Capping',
        'QK-Clip',
      ],
      slides: [
        {
          id: 'loss-spike-anatomy',
          title: 'Anatomy of a Loss Spike: Four Root-Cause Families',
          subtitle: 'Stage 2/4 · Attention-logit growth, output-logit drift, optimizer-state shock & bad batches',
          tag: 'Forensics · Root Causes',
          fragments: 1,
          takeaway:
            'Most large-run spikes trace to unbounded logit growth (inside attention or at the output softmax), Adam updates blowing up on parameters whose second-moment estimates went stale, or pathological data; each leaves a distinct telemetry signature.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LossSpikeAnatomySvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Attention Entropy Collapse: Why Logit Growth Kills Gradients
                  </div>
                  <MathFormula
                    tex="z_{ij} = \frac{q_i^\top k_j}{\sqrt{d_h}}, \quad a_{ij} = \mathrm{softmax}_j(z_{ij}), \quad \frac{\partial a_{ij}}{\partial z_{ij}} = a_{ij}(1 - a_{ij}) \xrightarrow{\;a_{ij} \to 1\;} 0"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Dehghani et al. (ViT-22B, ICML 2023) observed attention logits growing without bound and producing
                    near one-hot attention; Zhai et al. (ICML 2023) linked spikes to attention entropy collapse.
                    Wortsman et al. (ICLR 2024) reproduced both attention-logit growth and output-logit divergence in
                    small models simply by raising the learning rate, making instabilities cheap to study.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The optimizer-state mechanism (Molybog et al., 2023): for parameters that receive near-zero gradients for
                a long stretch (e.g., embeddings of rare tokens, some deep-layer directions), Adam’s v̂ decays toward ε.
                When a sizeable gradient then arrives, the update g/√(v̂ + ε) is enormous and correlated across
                coordinates, kicking the model out of its basin. Lower β₂ (e.g., 0.95 instead of 0.999), gradient
                clipping and a sane ε reduce this.
              </p>
              <p>
                Signatures to log per layer, every step: max attention logit, output log Z, gradient norm, update RMS
                per parameter group, and the data shard IDs of each batch — so that any spike can be attributed.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling Vision Transformers to 22 Billion Parameters',
              authors: 'Dehghani et al.',
              venue: 'ICML',
              year: 2023,
            },
            {
              label: 'Stabilizing Transformer Training by Preventing Attention Entropy Collapse',
              authors: 'Zhai et al.',
              venue: 'ICML',
              year: 2023,
            },
            {
              label: 'Small-scale proxies for large-scale Transformer training instabilities',
              authors: 'Wortsman et al.',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: 'A Theory on Adam Instability in Large-Scale Machine Learning',
              authors: 'Molybog et al.',
              venue: 'arXiv:2304.09871',
              year: 2023,
            },
          ],
        },
        {
          id: 'z-loss-and-qk-norm-derivation',
          title: 'z-Loss & QK-Norm: Exact Gradients and Logit Bounds',
          subtitle: 'Stage 3 · Pinning the log-partition function and bounding q·k by construction',
          tag: 'Mechanism · Stabilizers',
          fragments: 1,
          takeaway:
            'z-loss adds λ·(log Z)² to cross-entropy, producing a gradient 2λ·log Z·softmax(z) that pulls the free shift of the logits back toward log Z = 0; QK-Norm normalizes q and k before the dot product so |q̂ᵀk̂|/√d_h ≤ √d_h·g² regardless of weight growth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="z-Loss (PaLM) and QK-Norm Bounds"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Softmax is shift-invariant, so log Z can drift',
                    tex: '\\mathrm{softmax}(z + c\\mathbf{1}) = \\mathrm{softmax}(z), \\qquad \\log Z = \\log \\sum_{v=1}^{V} e^{z_v}',
                    note: 'Cross-entropy is blind to the common shift c, so nothing stops all logits drifting to large magnitudes where bf16 precision degrades.',
                  },
                  {
                    label: '2. Add z-loss and differentiate',
                    tex: '\\mathcal{L} = \\mathcal{L}_{\\text{CE}} + \\lambda_z (\\log Z)^2, \\qquad \\frac{\\partial}{\\partial z_v} \\lambda_z (\\log Z)^2 = 2 \\lambda_z \\log Z \\cdot \\mathrm{softmax}(z)_v',
                    note: 'PaLM used λ_z = 10⁻⁴. The gradient points along softmax(z), i.e., it lowers the dominant logits whenever log Z > 0.',
                  },
                  {
                    label: '3. Hand trace: logits z = [12, 10, 9]',
                    tex: '\\log Z = 12 + \\log(1 + e^{-2} + e^{-3}) = 12.170, \\quad \\lambda_z (\\log Z)^2 = 0.0148, \\quad \\partial / \\partial z_1 = 2 \\cdot 10^{-4} \\cdot 12.17 \\cdot 0.844 = 2.05 \\cdot 10^{-3}',
                    note: 'Small in absolute value, but it acts every step on every token, steadily centering the logits.',
                  },
                  {
                    label: '4. QK-Norm bounds attention logits by construction',
                    tex: '\\hat{q} = g_q \\odot \\frac{q}{\\mathrm{RMS}(q)},\\; \\hat{k} = g_k \\odot \\frac{k}{\\mathrm{RMS}(k)} \\;\\Longrightarrow\\; \\frac{|\\hat{q}^\\top \\hat{k}|}{\\sqrt{d_h}} \\le \\frac{\\|\\hat{q}\\|\\,\\|\\hat{k}\\|}{\\sqrt{d_h}} = \\sqrt{d_h}\\, \\|g\\|_\\infty^2',
                    note: 'For d_h = 128 and unit gains the bound is √128 ≈ 11.3 — growth of W_Q, W_K can no longer inflate logits; only slowly-learned gains can.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Bounded Logits Are the Common Thread">
                  z-loss, QK-Norm, Gemma-style soft-capping <MathFormula tex="z \mapsto c\,\tanh(z / c)" /> and QK-Clip all
                  enforce the same invariant: logits entering a softmax stay in a numerically safe range. Choose QK-Norm
                  for attention, z-loss (or soft-capping) for the output head and MoE routers (Chapter 6).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify step 3: e^−2 = 0.1353, e^−3 = 0.0498, so log(1.1851) = 0.1698 and log Z = 12.170; (12.17)² =
                148.1, times 10⁻⁴ = 0.0148. softmax(z)₁ = 1/1.1851 = 0.844.
              </p>
              <p>
                QK-Norm composes with RoPE when the normalization is applied before rotation (rotation preserves norms,
                Chapter 6). It also allows higher stable learning rates, which compounds with WSD’s long stable phase.
              </p>
            </>
          ),
          references: [
            {
              label: 'PaLM: Scaling Language Modeling with Pathways',
              authors: 'Chowdhery et al.',
              venue: 'JMLR',
              year: 2023,
            },
            {
              label: 'Query-Key Normalization for Transformers',
              authors: 'Henry et al.',
              venue: 'Findings of EMNLP',
              year: 2020,
            },
          ],
        },
        {
          id: 'stability-stacks-2024-2026',
          title: 'Modern Stability Stacks (2024–2026): OLMo 2, Gemma 2, Qwen3 & Kimi K2 MuonClip',
          subtitle: 'Stage 5 · What frontier open-weight runs actually turn on to train 15T+ tokens without divergence',
          tag: 'SOTA · Stability Recipes',
          fragments: 1,
          takeaway:
            'Recent open reports converge on the same toolkit — RMSNorm with reordered or extra norms, QK-Norm, z-loss, careful init and weight-decay exclusions, logit soft-caps — and Muon-trained models add QK-Clip, rescaling W_Q and W_K whenever a head’s max logit exceeds a threshold.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    OLMo 2 (AI2, 2024)
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>
                    Diagnosed spikes in OLMo 1-era runs and switched to RMSNorm with the norm applied to sub-layer
                    outputs, QK-Norm, z-loss, no weight decay on embeddings and a simpler initialization — reporting
                    markedly smoother loss and gradient-norm curves.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Gemma 2 (2024) & Qwen3 (2025)
                  </div>
                  <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>
                    Gemma 2 soft-caps attention logits (c = 50) and final logits (c = 30) via c·tanh(z/c). Qwen3 replaced
                    the QKV bias of Qwen2 with QK-Norm in attention to stabilize training across its dense and MoE
                    family.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    QK-Clip in MuonClip (Kimi K2, Moonshot AI, 2025)
                  </div>
                  <MathFormula
                    tex="S^{h}_{\max} = \max_{i,j} \frac{q_i^{h\top} k_j^{h}}{\sqrt{d_h}}, \qquad \text{if } S^{h}_{\max} > \tau:\; W_Q^{h} \leftarrow W_Q^{h} \sqrt{\tfrac{\tau}{S^{h}_{\max}}},\;\; W_K^{h} \leftarrow W_K^{h} \sqrt{\tfrac{\tau}{S^{h}_{\max}}}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Muon (Chapter 3) updates are larger and more uniform across directions than AdamW’s, which made
                    attention-logit explosions more likely at trillion-parameter MoE scale. QK-Clip rescales only the
                    offending heads after the optimizer step (τ = 100 in the report), leaving the forward pass unchanged;
                    Kimi K2 reported pre-training on 15.5T tokens with no loss spikes.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why not just use QK-Norm with Muon? Architectures using Multi-head Latent Attention (Chapter 6) never
                materialize full per-head keys at inference, so a post-hoc weight rescale that preserves the inference
                graph is attractive. Moonlight (Liu et al., 2025) earlier showed Muon scales to LLM pre-training when
                combined with weight decay and per-parameter update-RMS matching.
              </p>
            </>
          ),
          references: [
            {
              label: '2 OLMo 2 Furious',
              authors: 'OLMo Team (Walsh et al.)',
              venue: 'arXiv:2501.00656',
              year: 2024,
            },
            {
              label: 'Gemma 2: Improving Open Language Models at a Practical Size',
              authors: 'Gemma Team',
              venue: 'arXiv:2408.00118',
              year: 2024,
            },
            {
              label: 'Kimi K2: Open Agentic Intelligence',
              authors: 'Kimi Team (Moonshot AI)',
              venue: 'arXiv:2507.20534',
              year: 2025,
            },
            {
              label: 'Muon is Scalable for LLM Training (Moonlight)',
              authors: 'Liu et al.',
              venue: 'arXiv:2502.16982',
              year: 2025,
            },
          ],
        },
        {
          id: 'spike-incident-playbook',
          title: 'Staff/Principal Playbook: Triage of a Live Loss Spike',
          subtitle: 'Stage 6 · Detect → attribute → rewind/skip → patch → verify on a multi-week run',
          tag: 'Production · Incident Response',
          fragments: 0,
          takeaway:
            'Treat spikes as incidents: detect via loss and grad-norm z-scores, attribute using per-layer logit and update telemetry plus batch replay, rewind ~100 steps before onset and skip the offending batches, then patch the root cause (QK-Norm/z-loss/LR) rather than hoping it does not recur.',
          visual: (
            <StateTrace
              title="Incident Timeline: 70B Dense Run, Step 412,000"
              columns={['Signal', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Detect',
                  summary: 'Loss jumps from 1.92 to 2.61 within 40 steps; gradient-norm z-score = 9.3. Automatic alert pauses checkpoint pruning.',
                  status: 'fault',
                  state: { loss: '2.61', grad_norm: '4.8 (baseline 0.35)', max_attn_logit_L71: '118' },
                },
                {
                  label: 'Attribute',
                  summary: 'Max attention logit in layers 68–75 rose steadily for ~3K steps before onset; output log Z flat; replaying the same batches from the pre-spike checkpoint reproduces the spike only at the current LR — a model-state issue, not a bad batch.',
                  status: 'normal',
                  state: { loss: '2.61', diagnosis: 'attention-logit growth', data_fault: 'no' },
                },
                {
                  label: 'Rewind & skip',
                  summary: 'Following the PaLM recipe, restart from the checkpoint ~100 steps before onset and skip ~200–500 batches to change the data ordering around the instability.',
                  status: 'normal',
                  state: { resume_step: '411,900', batches_skipped: '300', lr: '1.5e-4' },
                },
                {
                  label: 'Patch',
                  summary: 'Because the root cause is logit growth, enabling QK-Norm mid-run is risky; instead apply QK-Clip-style head rescaling and a 20% LR reduction, and add QK-Norm to the next run’s architecture.',
                  status: 'normal',
                  state: { qk_clip_tau: '100', lr: '1.2e-4', max_attn_logit_L71: '64' },
                },
                {
                  label: 'Verify',
                  summary: 'Over the next 20K steps, loss rejoins the pre-spike trend (1.90), max logits plateau below τ, and downstream evals at the next checkpoint match the pre-incident trajectory.',
                  status: 'ok',
                  state: { loss: '1.90', grad_norm: '0.33', max_attn_logit_L71: '71 (plateau)' },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                PaLM reported ~20 loss spikes during training of its 540B model despite gradient clipping; restarting
                about 100 steps before each spike and skipping roughly 200–500 batches eliminated them, suggesting
                spikes arose from specific data batches interacting with a particular model state rather than from bad
                data alone.
              </p>
              <p>
                Telemetry is the prerequisite. If you cannot answer “which layer’s max logit moved first?” and “which
                shard was in the batch?”, every spike becomes a multi-day investigation on a cluster costing thousands of
                dollars per hour.
              </p>
            </>
          ),
          references: [
            {
              label: 'PaLM: Scaling Language Modeling with Pathways',
              authors: 'Chowdhery et al.',
              venue: 'JMLR',
              year: 2023,
            },
          ],
        },
        {
          id: 'interactive-scaling-laws-pretraining-lab',
          title: 'Interactive Simulator: BPE, Chinchilla IsoFLOPs, Over-Training & Loss Spikes',
          subtitle: 'Stage 6 · Predict → Observe → Explain across the whole pre-training pipeline',
          tag: 'Lab · Interactive Simulation',
          fragments: 0,
          takeaway:
            'Running real BPE merges, exact Chinchilla frontiers, inference-aware cost minimization and a toy WSD stability model turns this chapter’s formulas into numbers you can verify by hand.',
          visual: <ScalingLawsPretrainingLab />,
          notes: (
            <>
              <p>Use the four presets to verify every mechanism in Chapter 11:</p>
              <ol>
                <li>
                  <strong>BPE Merges &amp; UTF-8 Fertility:</strong> step the merge slider from 0 to 4 and confirm 79 → 70 →
                  61 → 54 → 47 tokens; compare 1.00 bytes per code point for English with 3.00 for Thai.
                </li>
                <li>
                  <strong>Chinchilla IsoFLOP:</strong> at <MathFormula tex="C \approx 6 \times 10^{23}" />, slide tokens/param
                  from 1 to 20 to 2,000 and read the loss penalty; switch fits to see the exponent move from 0.45 to 0.51.
                </li>
                <li>
                  <strong>Inference-Optimal Over-Training:</strong> raise lifetime inference tokens past{' '}
                  <MathFormula tex="10^{12}" /> and watch the cost-optimal model shrink while tokens/param explodes.
                </li>
                <li>
                  <strong>WSD &amp; Loss Spikes:</strong> with WSD at peak η = 4e−3, compare QK-Norm/z-loss OFF vs. ON; then
                  compare WSD and cosine final losses with mitigations enabled.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-loss-spike-forensics',
          title: 'Diagnostic Check: Attributing a Spike from Telemetry',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 11.2.3',
          fragments: 0,
          takeaway:
            'Rising output log Z with flat attention logits points to output-logit divergence (fix: z-loss / soft-cap); rising attention logits point to QK growth (fix: QK-Norm / QK-Clip).',
          visual: (
            <CheckQuestion
              scenario="A 13B run in bf16 with WSD (peak 3e−4) shows intermittent spikes after 600K steps. Telemetry: per-layer max attention logits are flat at ≈ 9 (QK-Norm is enabled); the output head's mean log Z has climbed steadily from 3 to 41; gradient norm spikes coincide with log Z peaks; replaying suspect batches does not reproduce spikes from earlier checkpoints."
              prompt="What is the most likely root cause and the targeted fix?"
              options={[
                {
                  id: 'a',
                  label: 'Attention-logit explosion in deep layers; enable stronger QK-Norm or lower QK-Clip threshold τ to cap head logits',
                  detail: 'QK-Norm is already on and attention logits are flat at ≈ 9 — this mechanism is ruled out.',
                },
                {
                  id: 'b',
                  label: 'Corrupted data shards interacting with AdamW momentum; blacklist the offending batch shards and replay from step 0',
                  detail: 'Replays from earlier checkpoints do not reproduce the spike, so data alone is not the cause.',
                },
                {
                  id: 'c',
                  label: 'Output-logit drift where rising log Z loses bf16 precision; add z-loss or soft-capping and rewind pre-spike',
                  detail: 'Correct: softmax shift-invariance lets log Z drift unconstrained; adding z-loss (λ ≈ 1e−4) or final-logit soft-capping pins log Z and fixes the root cause.',
                },
                {
                  id: 'd',
                  label: 'The WSD stable phase exceeded its safe LR-area horizon; switch the run to cosine decay with identical loss terms',
                  detail: 'Schedule changes may slow the drift, but they do not remove the unconstrained log Z degree of freedom.',
                },
              ]}
              correctId="c"
              explanation="Cross-entropy cannot see a common shift of all output logits, so nothing prevents log Z from drifting. At log Z ≈ 41, bf16's 7-bit explicit mantissa (8-bit significand including the implicit leading 1) represents logits with a spacing of 32 · 2⁻⁷ = 0.25 between 32 and 64, causing noisy softmax probabilities and gradient spikes. z-loss adds 2λ·log Z·softmax(z) to the gradient, pulling log Z back toward 0; final-logit soft-capping bounds the logits directly."
            />
          ),
          notes: (
            <>
              <p>
                This concludes Chapter 11. We now have the complete pre-training science toolkit: what to tokenize and
                train on (11.1), how to size models and token budgets, how to schedule the learning rate, and how to keep
                the run stable (11.2). Later chapters build on this foundation with post-training, alignment and
                test-time reasoning.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
