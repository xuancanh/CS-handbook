import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

/* ------------------------------------------------------------------ */
/* SVG: Induction head hand trace                                      */
/* ------------------------------------------------------------------ */
function InductionCircuitSvg() {
  const tokens = [
    { t: 'Harry', role: 'A', c: 'var(--accent)' },
    { t: 'Potter', role: 'B', c: 'var(--ok)' },
    { t: 'went', role: '', c: 'var(--text-muted)' },
    { t: 'to', role: '', c: 'var(--text-muted)' },
    { t: 'Harry', role: 'A', c: 'var(--accent)' },
    { t: '???', role: '→B', c: 'var(--purple)' },
  ];
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-layer induction circuit: a previous-token head writes the preceding token into each position, then an induction head at the second Harry attends to Potter and copies it"
    >
      <rect x="14" y="10" width="792" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        The Induction Circuit: [A][B] … [A] → predict [B] (Olsson et al., 2022)
      </text>

      {tokens.map((tk, i) => {
        const x = 40 + i * 126;
        return (
          <g key={`${tk.t}-${i}`}>
            <rect x={x} y="44" width="108" height="34" rx="6" fill="var(--bg-subtle)" stroke={tk.c} strokeWidth="1.3" />
            <text x={x + 14} y="60" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill={tk.c}>
              t={i + 1}: {tk.t}
            </text>
            <text x={x + 14} y="72" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {tk.role ? `role ${tk.role}` : 'filler'}
            </text>
          </g>
        );
      })}

      {/* Layer 1 previous-token head */}
      <rect x="40" y="94" width="360" height="50" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="54" y="112" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Layer 1 · previous-token head: A[t, t−1] ≈ 1
      </text>
      <text x="54" y="128" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        writes W_OV¹·x(t−1) into residual of t: at t=2 stores
      </text>
      <text x="54" y="139" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        "my predecessor was Harry" next to Potter
      </text>

      {/* Layer 2 induction head */}
      <rect x="420" y="94" width="370" height="50" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="434" y="112" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Layer 2 · induction head at t=5 (query = Harry)
      </text>
      <text x="434" y="128" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        K-composition: key(j) reads "predecessor(j)"
      </text>
      <text x="434" y="139" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        match at j=2 (Potter) → OV copies "Potter"
      </text>

      {/* Scores row */}
      <rect x="40" y="156" width="750" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="54" y="174" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Layer-2 scores at t=5 over j=1..4 (prefix match = 4.0, else 0): [0, 4.0, 0, 0]
      </text>
      <text x="54" y="190" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        softmax → [0.017, 0.948, 0.017, 0.017] · logit("Potter") boosted by 0.948 × copy gain
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG: RoPE wavelength hand trace                                     */
/* ------------------------------------------------------------------ */
function WavelengthTableSvg() {
  const rows = [
    { i: 0, theta: '1.0000', lambda: '6.28', cycles: '326.0', status: 'full cycles · local syntax', c: 'var(--ok)' },
    { i: 1, theta: '0.1000', lambda: '62.8', cycles: '32.6', status: 'full cycles · phrase range', c: 'var(--ok)' },
    { i: 2, theta: '0.0100', lambda: '628', cycles: '3.26', status: 'few cycles · paragraph', c: 'var(--warn)' },
    { i: 3, theta: '0.0010', lambda: '6,283', cycles: '0.33', status: 'INCOMPLETE · OOD past 2048', c: 'var(--danger)' },
  ];
  return (
    <svg
      viewBox="0 0 820 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traceable RoPE wavelengths for d_h = 8 and base 10000 with training length 2048"
    >
      <rect x="14" y="10" width="792" height="166" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Toy RoPE: d_h = 8 (4 rotary pairs), θ_base = 10,000, L_train = 2,048
      </text>
      <rect x="26" y="42" width="768" height="22" rx="4" fill="var(--bg-subtle)" />
      <text x="40" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">pair i</text>
      <text x="120" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">θᵢ = b^(−2i/d)</text>
      <text x="260" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">λᵢ = 2π/θᵢ (tokens)</text>
      <text x="430" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">cycles in L_train</text>
      <text x="586" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">regime</text>
      {rows.map((r, idx) => {
        const y = 70 + idx * 24;
        return (
          <g key={r.i}>
            <line x1="26" y1={y + 18} x2="794" y2={y + 18} stroke="var(--border)" strokeWidth="0.8" />
            <circle cx="34" cy={y + 9} r="3.5" fill={r.c} />
            <text x="48" y={y + 12} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">{r.i}</text>
            <text x="120" y={y + 12} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.theta}</text>
            <text x="260" y={y + 12} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.lambda}</text>
            <text x="430" y={y + 12} fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.cycles}</text>
            <text x="586" y={y + 12} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={r.c}>{r.status}</text>
          </g>
        );
      })}
      <text x="30" y="168" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pair 3 only ever saw angles in [0, 2.05] rad during training; at position 8,192 it would rotate to 8.19 rad — never seen.
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG: YaRN band partition                                            */
/* ------------------------------------------------------------------ */
function YarnBandsSvg() {
  return (
    <svg
      viewBox="0 0 820 168"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="YaRN NTK-by-parts: high-frequency pairs untouched, low-frequency pairs interpolated by 1/s, linear ramp in between"
    >
      <rect x="14" y="10" width="792" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        YaRN NTK-by-parts: r_i = L_train / λ_i decides each pair's treatment (α = 1, β = 32)
      </text>
      <rect x="30" y="44" width="244" height="100" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="44" y="63" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">r_i &gt; β = 32 (high freq)</text>
      <text x="44" y="81" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">γ = 1 → θ′ᵢ = θᵢ</text>
      <text x="44" y="97" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">≥ 32 full cycles in L_train</text>
      <text x="44" y="113" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">all phases already seen</text>
      <text x="44" y="131" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">keeps local token order sharp</text>

      <rect x="288" y="44" width="244" height="100" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="302" y="63" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">α ≤ r_i ≤ β (mid freq)</text>
      <text x="302" y="81" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">γ = (r_i − α)/(β − α)</text>
      <text x="302" y="97" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">θ′ = (1−γ)·θ/s + γ·θ</text>
      <text x="302" y="113" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">linear ramp between both</text>
      <text x="302" y="131" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">avoids a hard frequency seam</text>

      <rect x="546" y="44" width="244" height="100" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="560" y="63" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">r_i &lt; α = 1 (low freq)</text>
      <text x="560" y="81" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">γ = 0 → θ′ᵢ = θᵢ / s</text>
      <text x="560" y="97" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">&lt; 1 cycle in L_train</text>
      <text x="560" y="113" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">interpolate: stay in range</text>
      <text x="560" y="131" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">+ logits × 1/t (temperature)</text>
    </svg>
  );
}

const YARN_CODE = `import math
import torch

def yarn_inv_freq(d_head=128, base=10000.0, L_train=4096, s=16.0,
                  alpha=1.0, beta=32.0):
    i = torch.arange(0, d_head, 2, dtype=torch.float64)   # [d/2]
    theta = base ** (-i / d_head)                          # original freqs
    lam = 2 * math.pi / theta                              # wavelengths
    r = L_train / lam                                      # cycles in L_train
    gamma = ((r - alpha) / (beta - alpha)).clamp(0.0, 1.0) # NTK-by-parts ramp
    theta_new = (1 - gamma) * theta / s + gamma * theta    # interp / keep
    return theta_new                                       # keep float64

def yarn_attention_scale(s=16.0):
    mscale = 0.1 * math.log(s) + 1.0                       # mscale = sqrt(1/t)
    return mscale                                          # applied to q AND k

def apply_rope(x, pos, inv_freq, s=16.0, mscale=None):     # x: [B,H,T,d]
    ang = pos[:, None].double() * inv_freq[None, :]        # [T, d/2] float64
    cos, sin = ang.cos().to(x.dtype), ang.sin().to(x.dtype)
    x1, x2 = x[..., 0::2], x[..., 1::2]
    out = torch.stack([x1 * cos - x2 * sin, x1 * sin + x2 * cos], dim=-1)
    scale = yarn_attention_scale(s) if mscale is None else mscale
    return out.flatten(-2) * scale                         # temperature fold-in`;

export const iclInductionLongContextTopic: Topic = {
  id: 'dl-12-icl-induction-long-context',
  number: '12.1',
  title: 'In-Context Learning, Induction Heads & Long-Context Extrapolation',
  summary:
    'Induction-head circuits, in-context learning as implicit Bayesian posterior inference and as meta-gradient descent, RoPE wavelength physics (Position Interpolation, NTK-aware, YaRN temperature), StreamingLLM attention sinks, and the Lost-in-the-Middle / context-rot limits exposed by RULER, BABILong and NoLiMa.',
  status: 'ready',
  sections: [
    /* ============================================================== */
    /* 12.1.1 Induction heads & ICL theory                              */
    /* ============================================================== */
    {
      id: 'dl-12-induction-heads-icl',
      number: '12.1.1',
      title: 'Induction Heads & In-Context Learning: Bayesian Posterior and Meta-Gradient Views',
      depth: 'mechanism',
      summary:
        'How a two-layer attention circuit implements [A][B]…[A]→[B] copying, why ICL looks like Bayesian inference over latent concepts, how one linear-attention layer equals one gradient-descent step, and where these idealized theories break.',
      prerequisites: ['Section 6.1.1 (Scaled dot-product attention)', 'Section 11 (Pre-training objective & scaling)'],
      terms: [
        'In-Context Learning (ICL)',
        'Induction Head',
        'Previous-Token Head',
        'K-Composition',
        'Implicit Bayesian Inference',
        'Meta-Gradient Descent',
        'Many-Shot ICL',
      ],
      slides: [
        {
          id: 'icl-induction-hand-trace',
          title: 'What Is In-Context Learning? A Hand-Traceable Induction Head',
          subtitle: 'Stage 1 · Learning from the prompt with zero weight updates',
          tag: 'Concept · Induction Circuit',
          fragments: 1,
          takeaway:
            'In-context learning (ICL) means the model improves its prediction from examples inside the prompt with frozen weights; the simplest mechanism is a two-head induction circuit that finds the previous occurrence of the current token and copies what followed it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <InductionCircuitSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Definition: In-Context Learning (Brown et al., 2020)
                  </div>
                  <MathFormula
                    tex="\hat{y}_q = \arg\max_y \; p_\theta\big(y \mid \underbrace{x_1, y_1, \ldots, x_k, y_k}_{\text{prompt demonstrations } S_k}, x_q\big), \qquad \nabla_\theta \text{ never computed}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    The parameters <MathFormula tex="\theta" /> are frozen. All &quot;learning&quot; happens in the
                    forward pass, through the activations that attention builds over the <MathFormula tex="k" />{' '}
                    demonstrations. In the two-layer induction head above, the{' '}
                    <strong>OV circuit</strong> (<MathFormula tex="W_V W_O" />) writes what content to copy and the{' '}
                    <strong>QK circuit</strong> (<MathFormula tex="W_Q W_K^\top" />) decides where to look; with
                    prefix-match score 4.0 against three zero-score distractors, softmax puts{' '}
                    <MathFormula tex="e^4/(e^4+3) = 0.948" /> of its mass on &quot;Potter&quot;.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the trace by hand. Layer 1 contains a <em>previous-token head</em>: its attention pattern is
                the sub-diagonal, so position <MathFormula tex="t" /> receives a copy of token{' '}
                <MathFormula tex="t-1" />. After layer 1, the residual stream at position 2 holds both
                &quot;I am Potter&quot; and &quot;my predecessor was Harry&quot;.
              </p>
              <p>
                At position 5 the current token is Harry again. The layer-2 head builds its query from &quot;Harry&quot;
                and its keys from the <em>predecessor</em> features that layer 1 wrote. The only key that matches is at
                position 2, so the head attends there and its OV circuit copies &quot;Potter&quot; into the output
                logits. This is the circuit that Olsson et al. (2022) argue drives most of the in-context learning seen
                in small attention-only models.
              </p>
            </>
          ),
          references: [
            {
              label: 'In-context Learning and Induction Heads',
              authors: 'Olsson et al.',
              venue: 'Transformer Circuits Thread',
              year: 2022,
            },
            {
              label: 'Language Models are Few-Shot Learners',
              authors: 'Brown et al.',
              venue: 'NeurIPS',
              year: 2020,
            },
          ],
        },
        {
          id: 'induction-circuit-tensor-shapes',
          title: 'Induction Circuit Internals: QK/OV Circuits, K-Composition & the Phase Change',
          subtitle: 'Stage 3 · Tensor shapes and the exact bilinear form that implements prefix matching',
          tag: 'Internals · Circuits',
          fragments: 1,
          takeaway:
            'Each head factorizes into a QK circuit W_Q W_Kᵀ (where to look) and an OV circuit W_V W_O (what to write); an induction head uses K-composition, so its keys read the output of a previous-token head, and it forms abruptly during a phase change that coincides with a bump in the training loss curve.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Two-Layer Induction Circuit (Elhage et al., 2021; Olsson et al., 2022)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Residual Stream & Head Factorization',
                    tex: 'X \\in \\mathbb{R}^{T \\times d}, \\quad W^h_{QK} = W^h_Q W^{h\\top}_K \\in \\mathbb{R}^{d \\times d}, \\quad W^h_{OV} = W^h_V W^h_O \\in \\mathbb{R}^{d \\times d}',
                    note: 'Every head reads from and writes into the shared d-dimensional residual stream. Both circuits have rank at most d_h (for example d_h = 128 with d = 4096).',
                  },
                  {
                    label: '2. Layer 1: Previous-Token Head',
                    tex: 'A^{(1)}_{t,j} \\approx \\mathbb{1}[j = t-1] \\;\\Rightarrow\\; x^{(1)}_t = x_t + W^{(1)}_{OV} x_{t-1}',
                    note: 'Positional information (RoPE or learned) lets the QK circuit select offset −1. Position t now carries a linear encoding of its predecessor.',
                  },
                  {
                    label: '3. Layer 2: K-Composition Score',
                    tex: 's_{t,j} = x_t^\\top W^{(2)}_{QK} \\big(x_j + W^{(1)}_{OV} x_{j-1}\\big) \\;\\approx\\; x_t^\\top \\underbrace{W^{(2)}_{QK} W^{(1)}_{OV}}_{\\approx\\, c\\, I \\text{ on token subspace}} x_{j-1}',
                    note: 'The key side reads the output of head 1. If the composed matrix acts like a scaled identity, the score is high exactly when x_{j−1} = x_t, which is a prefix match.',
                  },
                  {
                    label: '4. Copying via a Positive-Eigenvalue OV Circuit',
                    tex: '\\Delta \\text{logits}_t = W_U\\, W^{(2)}_{OV} \\sum_j A^{(2)}_{t,j} x_j, \\qquad W_U W^{(2)}_{OV} W_E \\text{ has mostly positive eigenvalues}',
                    note: 'A copying head raises the logit of whatever token it attends to. Olsson et al. measure this with the eigenvalue spectrum of the full OV circuit.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="The Phase Change: Induction Heads Form Abruptly">
                  In Olsson et al. (2022), induction heads appear in a narrow window early in training. At the same time
                  the in-context-learning score (loss on token 500 minus loss on token 50) drops sharply and a small bump
                  shows up in the training loss. Attention-only models with only one layer never develop the circuit,
                  because K-composition needs two layers.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The shapes are the practical part. With batch <MathFormula tex="B" />, length <MathFormula tex="T" /> and{' '}
                <MathFormula tex="H" /> heads, the layer-2 score tensor is{' '}
                <MathFormula tex="[B, H, T, T]" />. Prefix matching costs the same <MathFormula tex="O(T^2 d_h)" /> as any
                other attention pattern. Nothing algorithmic is added; the weights simply learn to compose.
              </p>
              <p>
                Elhage et al. (2021) separate three kinds of composition: Q-composition (queries read earlier heads),
                K-composition (keys read earlier heads) and V-composition (values read earlier heads). Induction heads
                are the standard example of K-composition, and the reason the circuit needs at least two layers.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Mathematical Framework for Transformer Circuits',
              authors: 'Elhage et al.',
              venue: 'Transformer Circuits Thread',
              year: 2021,
            },
            {
              label: 'In-context Learning and Induction Heads',
              authors: 'Olsson et al.',
              venue: 'Transformer Circuits Thread',
              year: 2022,
            },
          ],
        },
        {
          id: 'icl-implicit-bayesian-inference',
          title: 'ICL as Implicit Bayesian Inference over Latent Concepts',
          subtitle: 'Stage 2 · Posterior concentration from prompt evidence (Xie et al., ICLR 2022)',
          tag: 'Foundations · Bayesian View',
          fragments: 1,
          takeaway:
            'If pretraining documents are generated from latent concepts θ, then predicting the next token forces the model to marginalize over θ; the demonstrations act as evidence that concentrates the posterior p(θ | S_k) on the prompt concept, with log-odds growing linearly in k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Posterior Concentration Derivation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Pretraining Implies Marginalization over Concepts',
                    tex: 'p(y \\mid S_k, x_q) = \\int_\\Theta p(y \\mid x_q, \\theta)\\, p(\\theta \\mid S_k, x_q)\\, d\\theta',
                    note: 'A model that minimizes next-token loss on a mixture of latent-concept documents must approximate this Bayes-optimal predictive distribution.',
                  },
                  {
                    label: '2. Bayes Rule over Demonstrations',
                    tex: 'p(\\theta \\mid S_k) \\propto p(\\theta) \\prod_{i=1}^{k} p(x_i, y_i \\mid \\theta)',
                    note: 'Under an exchangeable / i.i.d. demonstration approximation the evidence factorizes. Xie et al. treat the boundaries between demonstrations as low-probability transitions of an HMM (Hidden Markov Model).',
                  },
                  {
                    label: '3. Log-Odds Grow Linearly in k',
                    tex: '\\log \\frac{p(\\theta^* \\mid S_k)}{p(\\theta \\mid S_k)} = \\log \\frac{p(\\theta^*)}{p(\\theta)} + \\sum_{i=1}^{k} \\log \\frac{p(x_i,y_i \\mid \\theta^*)}{p(x_i,y_i \\mid \\theta)} \\approx \\log \\frac{p(\\theta^*)}{p(\\theta)} + k\\, \\mathrm{KL}_{\\theta^*\\|\\theta}',
                    note: 'By the law of large numbers the sum grows at rate KL(p_θ* ‖ p_θ) — the Kullback–Leibler divergence, i.e., expected log-likelihood ratio per demonstration — so the posterior concentrates exponentially fast on θ*.',
                  },
                  {
                    label: '4. Hand Trace: Two Concepts',
                    tex: 'p(\\theta^*) = 0.5,\\; \\frac{p(d \\mid \\theta^*)}{p(d \\mid \\theta)} = 4 \\;\\Rightarrow\\; p(\\theta^* \\mid S_3) = \\frac{4^3}{4^3 + 1} = \\frac{64}{65} = 0.985',
                    note: 'Three demonstrations, each four times likelier under the true concept, already give 98.5% posterior mass. A rarer concept with prior 0.05 needs about two more demonstrations.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="What the Bayesian View Predicts and Where It Is Strained">
                  It predicts that ICL improves with more demonstrations and with concepts that were frequent in
                  pretraining, and that the format of the prompt matters because it carries evidence too. It is strained
                  by Min et al. (EMNLP 2022): on many classification tasks, randomizing the demonstration labels costs
                  surprisingly little accuracy. That suggests the input distribution, label space and format provide
                  most of the evidence, more than the input–label mapping does.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Use the lab&apos;s first preset next to this slide. In its toy model each clean demonstration multiplies
                the odds by 4 and each random-label demonstration multiplies them by 0.8, so the slope per demonstration
                is <MathFormula tex="(1-\varepsilon)\ln 4 + \varepsilon \ln 0.8" />. At{' '}
                <MathFormula tex="\varepsilon = 0.3" /> that is 0.903 nats per demonstration, still positive, so the
                posterior still concentrates.
              </p>
              <p>
                Xie et al. made this precise with a mixture-of-HMMs pretraining distribution (the GINC synthetic
                dataset). They showed ICL can emerge even though the prompt distribution, with its unnatural
                transitions between demonstrations, does not match the pretraining distribution.
              </p>
            </>
          ),
          references: [
            {
              label: 'An Explanation of In-context Learning as Implicit Bayesian Inference',
              authors: 'Xie, Raghunathan, Liang & Ma',
              venue: 'ICLR',
              year: 2022,
            },
            {
              label: 'Rethinking the Role of Demonstrations: What Makes In-Context Learning Work?',
              authors: 'Min et al.',
              venue: 'EMNLP',
              year: 2022,
            },
          ],
        },
        {
          id: 'icl-meta-gradient-descent',
          title: 'ICL as Meta-Gradient Descent: One Linear-Attention Layer = One GD Step',
          subtitle: 'Stage 2/3 · Exact construction for in-context linear regression',
          tag: 'Foundations · Mesa-Optimization',
          fragments: 1,
          takeaway:
            'For in-context linear regression, the prediction after one gradient-descent step from W₀ = 0 is exactly a linear-attention readout Σᵢ yᵢ(xᵢᵀx_q) with keys xᵢ, values yᵢ and query x_q; trained Transformers on this task match GD- or least-squares-like predictors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Linear Self-Attention Implements a Gradient Step (von Oswald et al., ICML 2023)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. In-Context Regression Loss',
                    tex: '\\mathcal{L}(W) = \\frac{1}{2k} \\sum_{i=1}^{k} \\| W x_i - y_i \\|_2^2, \\qquad x_i \\in \\mathbb{R}^{d_x},\\; y_i \\in \\mathbb{R}^{d_y}',
                    note: 'The prompt contains k (x_i, y_i) pairs drawn from an unknown linear map W*. Meta-gradient descent (mesa-optimization) means the frozen forward pass simulates optimizing this loss internally, without outer-loop backprop.',
                  },
                  {
                    label: '2. One GD Step from W₀ = 0',
                    tex: '\\Delta W = -\\eta \\nabla_W \\mathcal{L}(0) = \\frac{\\eta}{k} \\sum_{i=1}^{k} y_i x_i^\\top',
                    note: 'At W = 0 the residuals are just −y_i, so the gradient is a sum of outer products.',
                  },
                  {
                    label: '3. Prediction on the Query',
                    tex: '\\hat{y}_q = \\Delta W x_q = \\frac{\\eta}{k} \\sum_{i=1}^{k} y_i \\,(x_i^\\top x_q)',
                    note: 'This is a kernel-weighted sum of training targets with the linear kernel x_iᵀx_q.',
                  },
                  {
                    label: '4. Match to Linear Attention',
                    tex: '\\mathrm{LinAttn}(q) = \\sum_{i} v_i\\,(k_i^\\top q), \\quad k_i = x_i,\\; v_i = \\tfrac{\\eta}{k} y_i,\\; q = x_q \\;\\Longrightarrow\\; \\mathrm{LinAttn}(x_q) = \\hat{y}_q',
                    note: 'Linear attention drops the softmax normalization, leaving a weighted sum of values by dot-product similarity. Setting W_K = W_Q = I on the x-subspace and W_V = (η/k)·I on the y-subspace reproduces the GD prediction exactly. Stacking L layers gives L steps (with preconditioning variants).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Scope Limits: Constructions vs. What Real LLMs Do">
                  Garg et al. (NeurIPS 2022) and Akyürek et al. (ICLR 2023) show trained Transformers match least-squares,
                  ridge or GD-like predictors on synthetic function classes, and Dai et al. (Findings of ACL 2023) argue
                  that GPT-style attention behaves like meta-optimization. Shen et al. (ICML 2024) push back: in
                  pretrained LLMs on natural tasks, ICL and real gradient-descent fine-tuning behave measurably
                  differently. The equivalence is exact for linear attention on regression, but in production LLMs it is
                  a hypothesis.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps in order. Step 1 sets up an MSE objective on the{' '}
                <MathFormula tex="k" /> in-context examples; Step 2 evaluates one gradient-descent step at{' '}
                <MathFormula tex="W = 0" />, turning the update into a sum of outer products; Step 3 multiplies that
                update by the query <MathFormula tex="x_q" /> to reveal a linear-kernel average over targets; and Step 4
                matches that sum term-for-term to unnormalized linear attention with keys{' '}
                <MathFormula tex="x_i" />, scaled values <MathFormula tex="(\eta/k)y_i" />, and query{' '}
                <MathFormula tex="x_q" />.
              </p>
              <p>
                Let&apos;s verify with tiny numbers: take <MathFormula tex="d_x = d_y = 1" />, demonstrations{' '}
                <MathFormula tex="(1, 2), (2, 4)" /> from <MathFormula tex="W^* = 2" />, and{' '}
                <MathFormula tex="\eta = 0.4" />. Then{' '}
                <MathFormula tex="\Delta W = \tfrac{0.4}{2}(2\cdot 1 + 4\cdot 2) = 2.0" />, so query{' '}
                <MathFormula tex="x_q = 3" /> yields <MathFormula tex="\hat y_q = 6" /> — matching linear attention{' '}
                <MathFormula tex="0.2\,(2\cdot 3 + 4\cdot 6) = 6" /> identically. As the Research note cautions,
                this exact equivalence holds for linear attention on regression; in pretrained softmax LLMs it is a
                useful guiding hypothesis, complementary to the Bayesian posterior view from the previous slide.
              </p>
            </>
          ),
          references: [
            {
              label: 'Transformers Learn In-Context by Gradient Descent',
              authors: 'von Oswald et al.',
              venue: 'ICML',
              year: 2023,
            },
            {
              label: 'What Learning Algorithm is In-Context Learning? Investigations with Linear Models',
              authors: 'Akyürek et al.',
              venue: 'ICLR',
              year: 2023,
            },
            {
              label: 'What Can Transformers Learn In-Context? A Case Study of Simple Function Classes',
              authors: 'Garg et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
            {
              label: 'Why Can GPT Learn In-Context? Language Models Secretly Perform Gradient Descent as Meta-Optimizers',
              authors: 'Dai et al.',
              venue: 'Findings of ACL',
              year: 2023,
            },
            {
              label: 'Do Pretrained Transformers Learn In-Context by Gradient Descent?',
              authors: 'Shen, Mishra & Khashabi',
              venue: 'ICML',
              year: 2024,
            },
          ],
        },
        {
          id: 'icl-pathologies-many-shot',
          title: 'ICL Pathologies & Frontier: Data Burstiness, Transience & Many-Shot Prompting',
          subtitle: 'Stage 4/5 · When ICL emerges, when it fades, and how it scales to thousands of shots',
          tag: 'Advanced · Generalization',
          fragments: 1,
          takeaway:
            'ICL emerges only under particular data statistics (bursty, long-tailed classes), can fade with longer training as in-weights learning takes over, and on long-context models keeps improving into the hundreds or thousands of shots, which also opens a many-shot jailbreak attack surface.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Emergence Needs Bursty Data (Chan et al., NeurIPS 2022)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    ICL emerges when training sequences are <strong>bursty</strong> (the same rare class appears several
                    times in one context) and classes follow a long-tailed Zipfian distribution. With uniform i.i.d.
                    data, models default to <em>in-weights</em> memorization instead.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    ICL Can Be Transient (Singh et al., NeurIPS 2023)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    In controlled settings, ICL appears and then <strong>disappears</strong> with continued training as
                    in-weights solutions win, even though training loss keeps falling. L2 regularization can make ICL
                    more persistent. Lesson: use ICL probes as checkpoint-selection metrics, not only loss.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Many-Shot ICL (Agarwal et al., NeurIPS 2024)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    With long-context models, going from a few shots to hundreds or thousands keeps improving many
                    tasks and can override pretraining biases. &quot;Reinforced ICL&quot; uses model-generated
                    rationales, filtered for correctness, as the demonstrations.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Many-Shot Jailbreaking (Anil et al., NeurIPS 2024)
                  </div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    The same scaling works against safety: hundreds of faux dialogues showing harmful compliance raise
                    attack success, following a power law in the number of shots. Long context turns ICL into an
                    alignment surface.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Forensics: Diagnosing Weak ICL in a New Checkpoint">
                  If few-shot accuracy is flat in <MathFormula tex="k" />, check three things before blaming the
                  architecture: (1) whether induction heads exist, using prefix-matching scores on repeated random
                  token sequences; (2) whether the data mixture lost burstiness, for example after aggressive
                  deduplication or document shuffling at packing time; (3) whether ICL peaked at an earlier checkpoint
                  and has since faded.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                There is a structural tension here. In-weights learning (memorizing facts in parameters) and in-context
                learning (reading them from the prompt) compete for the same capacity and gradient signal. The data
                distribution decides which one wins, and the winner can change over training.
              </p>
              <p>
                For production, many-shot ICL is a real alternative to fine-tuning when you have a long-context model
                and a few hundred labelled examples, and prefix KV caching makes the repeated prompt cheap. The cost is
                that its behavior is less predictable than a fine-tuned head, and it widens the jailbreak surface.
              </p>
            </>
          ),
          references: [
            {
              label: 'Data Distributional Properties Drive Emergent In-Context Learning in Transformers',
              authors: 'Chan et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
            {
              label: 'The Transient Nature of Emergent In-Context Learning in Transformers',
              authors: 'Singh et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
            {
              label: 'Many-Shot In-Context Learning',
              authors: 'Agarwal et al.',
              venue: 'NeurIPS',
              year: 2024,
            },
            {
              label: 'Many-shot Jailbreaking',
              authors: 'Anil et al.',
              venue: 'NeurIPS',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-icl-theory',
          title: 'Diagnostic Check: Induction Circuits & ICL Theories',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.1.1',
          fragments: 0,
          takeaway:
            'Induction heads need two layers (K-composition); ICL is well modeled as Bayesian evidence accumulation and, for linear regression, as gradient descent in the forward pass.',
          visual: (
            <CheckQuestion
              scenario="A team trains two attention-only models on the same corpus: a 1-layer model and a 2-layer model. On repeated random-token sequences, the 2-layer model's loss on the second repeat drops near zero while the 1-layer model's stays at chance. Separately, their 7B LLM keeps improving as demonstrations increase from 4 to 64, even when 20% of the demonstration labels are randomized."
              prompt="Which explanation best accounts for both observations?"
              options={[
                {
                  id: 'a',
                  label: '1-layer attention lacks positional encoding to locate copies; label-noisy ICL works because LLMs ignore prompt labels',
                  detail: 'Positional encoding is not the bottleneck, and accuracy rising with k shows the demonstrations are being used.',
                },
                {
                  id: 'b',
                  label: 'Induction needs 2-layer K-composition; Bayesian posterior log-odds still scale linearly in k under 20% label noise',
                  detail: 'Correct: one layer cannot compose a previous-token feature into the keys (previous-token head → induction head), and partially noisy evidence still concentrates the posterior with a smaller positive slope.',
                },
                {
                  id: 'c',
                  label: 'The 2-layer model memorized random tokens during training; ICL scaling with k shows backprop updates in the forward pass',
                  detail: 'Random sequences are fresh at evaluation, so memorization cannot explain it, and no weight gradients are computed at inference.',
                },
                {
                  id: 'd',
                  label: '1-layer softmax temperature is too low to copy cleanly; 20% label noise acts as dropout that sharpens ICL accuracy',
                  detail: 'Temperature does not create the missing composition, and label noise reduces the evidence per demonstration rather than helping.',
                },
              ]}
              correctId="b"
              explanation="Copying a token that followed an earlier occurrence of the current token requires keys that encode 'my predecessor was X', which only a previous layer's output can supply (K-composition). For the LLM, each clean demonstration adds positive log-likelihood-ratio evidence; with ε = 0.2 noise the expected slope (1−ε)·KL_clean + ε·(noisy term) usually stays positive, so accuracy keeps rising with k, only more slowly."
            />
          ),
          notes: (
            <>
              <p>
                Next we move from <em>what</em> the model can learn in context to <em>how far</em> that context can
                reach: the positional geometry that limits long-context extrapolation.
              </p>
            </>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* 12.1.2 RoPE long-context physics                                 */
    /* ============================================================== */
    {
      id: 'dl-12-rope-long-context-physics',
      number: '12.1.2',
      title: 'Long-Context RoPE Physics: Position Interpolation, NTK-aware, YaRN & Attention Sinks',
      depth: 'internals',
      summary:
        'RoPE wavelengths and why low frequencies break past L_train, the Position Interpolation and NTK-aware base-scaling derivations, YaRN NTK-by-parts with entropy-restoring attention temperature, production RoPE scaling (LongRoPE, Llama 3.1), and StreamingLLM attention sinks.',
      prerequisites: ['Section 6.2.1 (RoPE complex-plane derivation)', 'Section 12.1.1'],
      terms: [
        'Rotary Wavelength',
        'Position Interpolation (PI)',
        'NTK-aware Scaling',
        'YaRN',
        'Attention Temperature',
        'Attention Sink',
        'StreamingLLM',
      ],
      slides: [
        {
          id: 'rope-wavelength-hand-trace',
          title: 'RoPE Wavelengths by Hand: Which Pairs Break Beyond L_train?',
          subtitle: 'Stage 1 · Four rotary pairs, four regimes',
          tag: 'Concept · Wavelength Physics',
          fragments: 1,
          takeaway:
            'Each rotary pair i turns at θᵢ = b^(−2i/d) radians per token and has wavelength λᵢ = 2π/θᵢ; pairs with λᵢ < L_train have seen every phase during training, while pairs with λᵢ > L_train meet new rotation angles past L_train, which causes the long-context collapse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <WavelengthTableSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    The Critical Dimension Where λᵢ = L_train
                  </div>
                  <MathFormula
                    tex="\lambda_i = 2\pi\, b^{2i/d} = L_{\text{train}} \;\Longleftrightarrow\; i_{\text{crit}} = \frac{d}{2}\,\frac{\ln(L_{\text{train}}/2\pi)}{\ln b}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    <strong>RoPE</strong> (Rotary Position Embedding) rotates each 2D pair <MathFormula tex="i" /> of
                    query and key features by angle <MathFormula tex="m \cdot \theta_i" /> at token position{' '}
                    <MathFormula tex="m" />. For <MathFormula tex="d_h = 128,\; b = 10^4,\; L_{\text{train}} = 4096" />:{' '}
                    <MathFormula tex="i_{\text{crit}} = 64 \cdot \ln(651.9)/\ln(10^4) = 45.0" />. So pairs 46–63 (18
                    of 64) never complete a full rotation in training and become{' '}
                    <strong>out-of-distribution (OOD)</strong> — seeing unseen angles — past{' '}
                    <MathFormula tex="L_{\text{train}}" />.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                RoPE is a bank of 64 clocks per head running at geometrically spaced speeds. Fast clocks (small{' '}
                <MathFormula tex="i" />) encode fine local order and wrap around many times inside the training window,
                so the model has seen every angle they can produce. Slow clocks encode coarse distance. If the slowest
                clock only moved 0.33 of a revolution during training, positions beyond{' '}
                <MathFormula tex="L_{\text{train}}" /> push it into angles the attention weights have never seen, and
                the QK logits become arbitrary.
              </p>
              <p>
                This is why raising <MathFormula tex="\theta_{\text{base}}" /> before pretraining (Llama 3 uses
                500,000) and rescaling frequencies after pretraining are the two levers for long context.
              </p>
            </>
          ),
          references: [
            {
              label: 'RoFormer: Enhanced Transformer with Rotary Position Embedding',
              authors: 'Su et al.',
              venue: 'Neurocomputing',
              year: 2024,
            },
            {
              label: 'YaRN: Efficient Context Window Extension of Large Language Models',
              authors: 'Peng, Quesnelle, Fan & Shippole',
              venue: 'ICLR',
              year: 2024,
            },
          ],
        },
        {
          id: 'pi-and-ntk-derivation',
          title: 'Position Interpolation vs. NTK-aware Base Scaling',
          subtitle: 'Stage 2 · Two closed-form remappings and the failure mode of each',
          tag: 'Foundations · Frequency Remapping',
          fragments: 1,
          takeaway:
            'Position Interpolation divides every position by s so all angles stay in the trained range but blurs high-frequency local resolution; NTK-aware scaling raises the base to b·s^(d/(d−2)), which leaves the fastest pair untouched and interpolates the slowest by exactly 1/s, at the cost of partially extrapolating the middle pairs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="From Extrapolation to Interpolation to NTK-aware"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Position Interpolation (Chen et al., 2023)',
                    tex: 'f_{\\text{PI}}(x, m) = f_{\\text{RoPE}}\\!\\left(x, \\frac{m}{s}\\right) \\;\\Longleftrightarrow\\; \\theta^{\\text{PI}}_i = \\frac{\\theta_i}{s}, \\qquad s = \\frac{L_{\\text{target}}}{L_{\\text{train}}}',
                    note: 'Max angle seen at L_target is (s·L_train)·θ_i/s = L_train·θ_i, identical to training. Chen et al. extend LLaMA to 32K with about 1,000 fine-tuning steps and prove an interpolation error bound far tighter than the extrapolation bound.',
                  },
                  {
                    label: '2. Cost of PI: Neighbor Resolution',
                    tex: '\\Delta\\phi_{\\text{adjacent}} = \\theta_0 / s = 1/s \\text{ rad} \\quad (s = 16 \\Rightarrow 0.0625 \\text{ rad} = 3.6^\\circ)',
                    note: 'Adjacent tokens used to differ by 1 rad (57°) on the fastest pair; after PI with s = 16 they differ by only 3.6°. Local word order becomes harder to resolve, and short-context perplexity regresses.',
                  },
                  {
                    label: '3. NTK-aware: Change the Base Instead',
                    tex: "b' = b \\cdot s^{d/(d-2)} \\;\\Rightarrow\\; \\theta'_i = b'^{-2i/d} = \\theta_i \\cdot s^{-2i/(d-2)}",
                    note: 'Inspired by Neural Tangent Kernel arguments that high-frequency features are hard to learn. Proposed by "bloc97" (2023) and adopted widely for training-free extension.',
                  },
                  {
                    label: '4. Boundary Behavior',
                    tex: "i = 0: \\; \\theta'_0 = \\theta_0 \\;(\\text{no change}); \\qquad i = \\tfrac{d}{2}-1: \\; \\theta'_{d/2-1} = \\theta_{d/2-1} \\cdot s^{-1} \\;(\\text{exact PI})",
                    note: 'The exponent d/(d−2) is chosen so that the slowest pair is interpolated by exactly 1/s. Every pair in between gets a fractional scale s^(−2i/(d−2)).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="NTK-aware Is Not OOD-Free">
                  For <MathFormula tex="d = 128,\; s = 16" />, pair 46 (wavelength just above 4K) is scaled by only{' '}
                  <MathFormula tex="16^{-92/126} = 0.13" />. At 64K it therefore sweeps{' '}
                  <MathFormula tex="16 \times 0.13 = 2.1\times" /> the phase range it saw in training, which is still
                  extrapolation. This is why NTK-aware works best for small <MathFormula tex="s" /> without fine-tuning,
                  and why &quot;Dynamic NTK&quot; (recomputing <MathFormula tex="s" /> from the current length) and
                  NTK-by-parts were developed.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the derivation comparing two ways of spreading interpolation across the rotary pairs. In
                Step 1, Position Interpolation (PI) divides every frequency uniformly by{' '}
                <MathFormula tex="s = L_{\text{target}} / L_{\text{train}}" />, which guarantees that even the slowest
                pair stays inside its trained angle range. The price shows up in Step 2: on the fastest pair (
                <MathFormula tex="i = 0" />), adjacent tokens that used to sit 1 rad (<MathFormula tex="57^\circ" />)
                apart get squeezed down to <MathFormula tex="3.6^\circ" /> at <MathFormula tex="s = 16" />, blurring
                local word order.
              </p>
              <p>
                Steps 3 and 4 show NTK-aware base scaling fixing the two endpoints: pair 0 stays completely unchanged
                and the slowest pair gets exact <MathFormula tex="1/s" /> interpolation. Yet as the callout highlights,
                the geometric curve leaves mid-low pairs like pair 46 rotating <MathFormula tex="2.1\times" /> past their
                trained range. Neither rule checks each pair&apos;s wavelength against{' '}
                <MathFormula tex="L_{\text{train}}" />—that is the exact gap YaRN closes next.
              </p>
            </>
          ),
          references: [
            {
              label: 'Extending Context Window of Large Language Models via Positional Interpolation',
              authors: 'Chen, Wong, Chen & Tian',
              venue: 'arXiv:2306.15595',
              year: 2023,
            },
            {
              label: 'NTK-Aware Scaled RoPE allows LLaMA models to have extended (8k+) context size without any fine-tuning',
              authors: 'bloc97',
              venue: 'r/LocalLLaMA community post',
              year: 2023,
            },
          ],
        },
        {
          id: 'yarn-ntk-by-parts-temperature',
          title: 'YaRN: NTK-by-parts Frequency Ramp + Attention Temperature',
          subtitle: 'Stage 3 · Treat each wavelength band on its own terms, then fix softmax entropy',
          tag: 'Internals · YaRN',
          fragments: 2,
          takeaway:
            'YaRN leaves pairs with more than β = 32 cycles in L_train untouched, interpolates pairs with less than α = 1 cycle by 1/s, ramps linearly in between, and multiplies logits by 1/t with √(1/t) = 0.1·ln s + 1 so attention entropy stays near its trained value over s× more keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <YarnBandsSvg />
              <Fragment index={1}>
                <Derivation
                  title="YaRN (Yet another RoPE extensioN) Frequency Map and mscale Temperature (Peng et al., ICLR 2024)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Cycles per Training Window',
                      tex: 'r_i = \\frac{L_{\\text{train}}}{\\lambda_i}, \\qquad \\gamma(r) = \\begin{cases} 0 & r < \\alpha \\\\ 1 & r > \\beta \\\\ \\frac{r-\\alpha}{\\beta-\\alpha} & \\text{otherwise} \\end{cases}',
                      note: 'For Llama-family models the paper uses α = 1, β = 32.',
                    },
                    {
                      label: '2. NTK-by-parts Frequency',
                      tex: "\\theta'_i = \\big(1 - \\gamma(r_i)\\big)\\frac{\\theta_i}{s} + \\gamma(r_i)\\,\\theta_i",
                      note: 'High-frequency pairs keep full local resolution; low-frequency pairs never leave the trained angular range.',
                    },
                    {
                      label: '3. Attention Temperature (mscale)',
                      tex: '\\mathrm{softmax}\\!\\left(\\frac{q_m^\\top k_n}{t\\sqrt{d_h}}\\right), \\qquad \\mathrm{mscale} = \\sqrt{1/t} = 0.1 \\ln s + 1',
                      note: 'Fitted empirically on LLaMA. Implemented by scaling both q and k by mscale = √(1/t), so it is free at inference and compatible with fused attention kernels.',
                    },
                    {
                      label: '4. Hand Trace at s = 16 (4K → 64K)',
                      tex: '\\mathrm{mscale} = \\sqrt{1/t} = 0.1 \\cdot 2.773 + 1 = 1.277, \\qquad 1/t = 1.631',
                      note: 'Logits are sharpened by 1.63× to offset the entropy growth from spreading the same attention over 16× more keys.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Why Temperature Is Needed: Entropy Grows with ln n">
                  Spread over <MathFormula tex="n" /> roughly comparable keys, softmax entropy grows like{' '}
                  <MathFormula tex="\ln n" />. Going from 4K to 64K adds <MathFormula tex="\ln 16 = 2.77" /> nats of
                  potential entropy and flattens attention. Sharpening logits by 1/t brings the distribution back
                  toward the trained regime. In the YaRN paper this lets about 400 fine-tuning steps (around 0.1% of
                  the original pretraining tokens) extend LLaMA 2 to 64K–128K.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three bands in the diagram from left to right. Every rotary pair is classified by{' '}
                <MathFormula tex="r_i = L_{\text{train}} / \lambda_i" />, the number of full revolutions it completed
                during pretraining. Pairs with more than <MathFormula tex="\beta = 32" /> cycles (green) have seen every
                phase densely, so YaRN leaves <MathFormula tex="\theta_i" /> untouched and preserves sharp local syntax.
                Pairs with fewer than <MathFormula tex="\alpha = 1" /> cycle (purple) are divided by{' '}
                <MathFormula tex="s" /> so they stay in range, while the amber band ramps linearly so there is no
                abrupt seam.
              </p>
              <p>
                The step people most often omit is the entropy temperature, known as <code>mscale</code> in HuggingFace
                and vLLM configs. At <MathFormula tex="s = 16" />, multiplying both <MathFormula tex="q" /> and{' '}
                <MathFormula tex="k" /> by <MathFormula tex="1.277" /> sharpens logits by{' '}
                <MathFormula tex="1.631\times" /> to offset the extra <MathFormula tex="\ln 16 = 2.77" /> nats of
                entropy. Open models like DeepSeek-V3 and Qwen2.5 ship this exact YaRN recipe for 128K context.
              </p>
            </>
          ),
          references: [
            {
              label: 'YaRN: Efficient Context Window Extension of Large Language Models',
              authors: 'Peng, Quesnelle, Fan & Shippole',
              venue: 'ICLR',
              year: 2024,
            },
          ],
        },
        {
          id: 'yarn-implementation-and-production-scaling',
          title: 'YaRN in Code & Production RoPE Scaling (LongRoPE, Llama 3.1)',
          subtitle: 'Stage 3/6 · Twenty lines of PyTorch and the configuration knobs that ship',
          tag: 'Implementation · Context Extension',
          fragments: 0,
          takeaway:
            'Context extension is a precomputed change to inv_freq plus a scalar on q and k; production systems differ mainly in how they choose per-band factors: a hand-set ramp (YaRN, Llama 3.1) or an evolutionary search over per-dimension rescales (LongRoPE).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="YaRN Inverse Frequencies + Temperature in PyTorch"
                filename="yarn_rope.py"
                language="python"
                code={YARN_CODE}
                steps={[
                  {
                    title: 'Original frequencies and wavelengths',
                    lines: [4, 5, 6, 7, 8, 9],
                    explanation:
                      'theta has shape [d/2]; r counts how many full rotations each pair completes in L_train. This one number decides each pair’s treatment.',
                    tag: 'Shapes',
                  },
                  {
                    title: 'NTK-by-parts ramp',
                    lines: [10, 11, 12],
                    explanation:
                      'gamma = 1 keeps the original frequency (r > β), gamma = 0 interpolates by 1/s (r < α), and values in between blend linearly. Return theta_new in float64 so angle multiplication does not lose precision.',
                    tag: 'YaRN',
                  },
                  {
                    title: 'Attention temperature (mscale)',
                    lines: [14, 15, 16],
                    explanation:
                      'mscale = sqrt(1/t) = 0.1·ln s + 1 multiplies both q and k, so logits scale by 1/t with no change to the attention kernel. With s = 16 the factor is 1.277.',
                    tag: 'Entropy',
                  },
                  {
                    title: 'Apply rotation and fold in mscale',
                    lines: [18, 19, 20, 21, 22, 23, 24],
                    explanation:
                      'Interleaved-pair convention. Pass s (or an explicit mscale override) rather than hardcoding s = 16. Computing angles in float64 before cos/sin and casting back to x.dtype avoids precision loss past 2^24 positions.',
                    tag: 'Numerics',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Llama 3.1 RoPE Scaling (2024)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Base 500,000, original window 8,192, factor 8, low_freq_factor 1, high_freq_factor 4. Wavelengths
                    shorter than 8192/4 are kept, wavelengths longer than 8192/1 are divided by 8, and a smooth blend
                    covers the band in between. This is a YaRN-style band rule without the temperature term, reaching
                    128K.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>LongRoPE (Ding et al., ICML 2024)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Searches for <em>non-uniform</em> per-dimension rescale factors (and a number of initial positions
                    left unscaled) using evolutionary search. It uses progressive extension (256K, then 2048K tokens)
                    and readjusts to recover short-context quality.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice two subtle engineering details in <code>yarn_rope.py</code>. First,{' '}
                <code>yarn_inv_freq</code> keeps <code>theta_new</code> in <code>float64</code> instead of casting to{' '}
                <code>float32</code> before returning—if you cast early, multiplying by <code>pos.double()</code> in{' '}
                <code>apply_rope</code> still inherits rounded frequencies. Second, <code>apply_rope</code> takes{' '}
                <code>s</code> and an optional <code>mscale</code> explicitly, so the temperature always matches your
                target extension factor instead of silently hardcoding 16.
              </p>
              <p>
                Compare the two production cards below the code: Llama 3.1 uses a hand-tuned band rule (no temperature
                term), while LongRoPE searches per-dimension factors evolutionarily. Finally, watch the KV cache: keys
                already store the rotation active when written, so switching dynamic scaling mid-request leaves stale
                frequencies unless you fix scaling per request or recompute the cache.
              </p>
            </>
          ),
          references: [
            {
              label: 'LongRoPE: Extending LLM Context Window Beyond 2 Million Tokens',
              authors: 'Ding et al.',
              venue: 'ICML',
              year: 2024,
            },
            {
              label: 'The Llama 3 Herd of Models',
              authors: 'Llama Team, AI @ Meta',
              venue: 'arXiv:2407.21783',
              year: 2024,
            },
          ],
        },
        {
          id: 'attention-sinks-streamingllm',
          title: 'Attention Sinks & StreamingLLM: Why the First Tokens Must Stay',
          subtitle: 'Stage 4 · Softmax must sum to 1, so heads park surplus mass on a sink',
          tag: 'Advanced · Streaming Stability',
          fragments: 1,
          takeaway:
            'Because softmax weights must sum to 1, heads with nothing useful to attend to dump mass onto the first tokens (attention sinks); evicting them in window attention redistributes that mass onto content tokens and breaks perplexity, while keeping 4 sink tokens plus a rolling window stays stable over millions of tokens.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    The Sink Constraint
                  </div>
                  <MathFormula
                    tex="\sum_{j \le t} a_{t,j} = 1 \;\Rightarrow\; \text{a no-op head must put its mass somewhere: } a_{t,1} \to 1,\; \|v_1\| \approx 0"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    The first token is visible to every query under causal masking, so it becomes the global
                    &quot;dump&quot;. Sun et al. (COLM 2024) connect sinks to <strong>massive activations</strong>: a
                    few residual dimensions with values thousands of times larger than typical, concentrated on such
                    tokens.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    StreamingLLM (Xiao et al., ICLR 2024)
                  </div>
                  <MathFormula
                    tex="\text{KV} = \underbrace{\{1,2,3,4\}}_{\text{sinks}} \cup \underbrace{\{t-w+1, \ldots, t\}}_{\text{rolling window}}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    The Key-Value (KV) cache stores past keys and values so decoding avoids recomputing them.
                    Window-only attention collapses as soon as the initial tokens are evicted. Keeping 4 sink tokens
                    gives stable perplexity up to 4M tokens, with up to 22.2× speedup over sliding-window
                    recomputation. Positions are assigned <em>within the cache</em>, not from original text indices.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="2024–2025: Sinks by Design">
                  Xiao et al. show that pretraining with one dedicated learnable sink token removes the need for
                  several. Gu et al. (ICLR 2025) find that sinks emerge broadly once models are trained enough, and
                  that they are tied to softmax normalization: replacing it with unnormalized sigmoid attention can
                  suppress them. OpenAI&apos;s gpt-oss models (2025) include a learned per-head sink logit in the
                  softmax denominator. All of these give heads an explicit way to abstain.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A worked number for the lab&apos;s third preset: if a head puts 0.45 of its mass on the sink and 0.35 on
                the recent window, evicting the sink forces the window share to 1.0 after renormalization, a 2.86×
                inflation on content tokens the head never meant to read. That distribution shift spreads through every
                later layer.
              </p>
              <p>
                StreamingLLM does <em>not</em> extend the effective memory. Evicted middle tokens are gone. It
                guarantees stable generation over unbounded streams, not retrieval over them. Do not confuse it with
                long-context recall.
              </p>
            </>
          ),
          references: [
            {
              label: 'Efficient Streaming Language Models with Attention Sinks',
              authors: 'Xiao et al.',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: 'Massive Activations in Large Language Models',
              authors: 'Sun, Chen, Kolter & Liu',
              venue: 'COLM',
              year: 2024,
            },
            {
              label: 'When Attention Sink Emerges in Language Models: An Empirical View',
              authors: 'Gu et al.',
              venue: 'ICLR',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-rope-extension',
          title: 'Diagnostic Check: Choosing a Context-Extension Recipe',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.1.2',
          fragments: 0,
          takeaway:
            'Match the failure to the frequency band: OOD low frequencies → interpolate; blurred local order → keep high frequencies; flat attention at long length → temperature; streaming collapse → keep sinks.',
          visual: (
            <CheckQuestion
              scenario="A 4K-trained RoPE model (d_h = 128, base 10,000) is extended to 64K. Run A (Position Interpolation, s = 16): no perplexity explosion at 64K, but code-completion accuracy on 2K-token prompts drops by 6 points. Run B (YaRN frequency ramp only, no temperature): short-prompt quality is preserved, but 64K perplexity sits noticeably above Run C, which is identical to B plus temperature."
              prompt="What explains the A-vs-B short-context gap and the B-vs-C long-context gap?"
              options={[
                {
                  id: 'a',
                  label: 'PI overflows high-frequency RoPE angles on short prompts; YaRN temperature lowers attention entropy only at 2K',
                  detail: 'PI never overflows any phase (it divides all angles by s), and the temperature targets long-context entropy.',
                },
                {
                  id: 'b',
                  label: 'Run A needs a larger RoPE base to prevent aliasing; temperature rescaling acts identically to raising θ_base',
                  detail: 'Temperature rescales logits and has no effect on rotation frequencies; base scaling is a different mechanism.',
                },
                {
                  id: 'c',
                  label: 'PI blurs high-frequency local order (÷16); without √(1/t) = 1.277, 64K attention stays over-flat (high entropy)',
                  detail: 'Correct: PI shrinks adjacent-token separation (1 rad → 0.0625 rad), whereas YaRN keeps pairs with r > 32 untouched and restores entropy via √(1/t) = 0.1·ln 16 + 1 = 1.277.',
                },
                {
                  id: 'd',
                  label: 'Both gaps stem from evicted attention-sink tokens; keeping 4 sink tokens restores 2K accuracy and 64K perplexity',
                  detail: 'Nothing is evicted here (full KV cache); sinks matter for windowed streaming, not frequency rescaling.',
                },
              ]}
              correctId="c"
              explanation="Uniform interpolation compresses every pair, including the fastest ones that encode local word order, so short-context tasks regress. YaRN's ramp leaves those pairs alone. Separately, attention entropy grows with ln n; YaRN's temperature 1/t = 1.631 at s = 16 re-sharpens the logits, closing the remaining long-context perplexity gap."
            />
          ),
          notes: (
            <>
              <p>
                With positional extension in place, the next question is whether the model actually <em>uses</em> the
                extra context. Usually it uses less than you would hope.
              </p>
            </>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* 12.1.3 Lost in the middle & context rot                          */
    /* ============================================================== */
    {
      id: 'dl-12-lost-middle-context-rot',
      number: '12.1.3',
      title: 'Lost-in-the-Middle, Context Rot & Effective-Context Benchmarks (RULER, BABILong, NoLiMa)',
      depth: 'sota',
      summary:
        'The U-shaped positional accuracy curve, an attention-dilution derivation showing why the retrieval margin must grow like log n, the gap between claimed and effective context in RULER, BABILong and NoLiMa, 2025 context-rot findings, and a production long-context evaluation workflow.',
      prerequisites: ['Section 12.1.2'],
      terms: [
        'Lost in the Middle',
        'Context Rot',
        'Effective Context Length',
        'RULER',
        'BABILong',
        'NoLiMa',
        'Attention Dilution',
      ],
      slides: [
        {
          id: 'lost-in-the-middle-u-curve',
          title: 'Lost in the Middle: The U-Shaped Positional Accuracy Curve',
          subtitle: 'Stage 1 · Same document, different position, very different accuracy',
          tag: 'Concept · Positional Bias',
          fragments: 1,
          takeaway:
            'When the relevant document sits at the start (primacy) or end (recency) of a long prompt, accuracy is high; in the middle it can fall below the closed-book baseline (Liu et al., TACL 2024), so a context that fits in the window is not necessarily used.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Illustrative multi-document QA accuracy vs. position of the gold document (20 documents)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Position 1 (start)', sublabel: 'primacy', value: 75, displayValue: '≈ 75%', tone: 'ok' },
                  { label: 'Position 5', sublabel: 'early-middle', value: 62, displayValue: '≈ 62%', tone: 'warn' },
                  { label: 'Position 10', sublabel: 'middle', value: 54, displayValue: '≈ 54%', tone: 'danger' },
                  { label: 'Position 15', sublabel: 'late-middle', value: 57, displayValue: '≈ 57%', tone: 'warn' },
                  { label: 'Position 20 (end)', sublabel: 'recency', value: 64, displayValue: '≈ 64%', tone: 'accent' },
                  { label: 'Closed-book', sublabel: 'no documents', value: 56, displayValue: '≈ 56%', tone: 'purple' },
                ]}
                footnote="Values approximate the shape Liu et al. report for GPT-3.5-Turbo on 20-document NaturalQuestions QA; read the trend, not exact points."
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="A Hand-Traceable Mental Model: Attention Dilution">
                  <strong>Attention dilution</strong> happens when many distractor tokens compete for the fixed sum-to-1
                  softmax probability mass. Suppose 20 documents compete and the gold document&apos;s logit exceeds each
                  distractor&apos;s by margin <MathFormula tex="\Delta" />. Its attention share is{' '}
                  <MathFormula tex="e^\Delta / (e^\Delta + 19)" />. With <MathFormula tex="\Delta = 3" /> that gives
                  0.51; at 200 documents it gives 0.092. Position biases (recency from RoPE decay, primacy from sinks
                  and instruction proximity) shift <MathFormula tex="\Delta" /> by ±1, creating the U-shape.
                  (<em>Closed-book</em> means answering from weights alone with no documents provided.)
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the bar chart from top to bottom. With the exact same gold document placed inside 20 candidates,
                accuracy starts strong at Position 1 (roughly 75%, <em>primacy</em>), sags into the valley at Position
                10 (around 54%—actually <em>worse</em> than the 56% closed-book baseline with no documents at all!),
                and recovers at Position 20 (around 64%, <em>recency</em>).
              </p>
              <p>
                The logit-margin model in the callout explains why this happens so easily: a small ±1 positional shift
                in <MathFormula tex="\Delta" /> moves huge chunks of softmax mass when dozens of distractors compete.
                In production, place critical instructions and top-ranked evidence at the very <em>end</em> of the
                prompt (closest to generation), and keep retrieval top-k focused rather than stuffing in 100 chunks.
              </p>
            </>
          ),
          references: [
            {
              label: 'Lost in the Middle: How Language Models Use Long Contexts',
              authors: 'Liu et al.',
              venue: 'TACL',
              year: 2024,
            },
          ],
        },
        {
          id: 'attention-dilution-derivation',
          title: 'Attention Dilution: Why the Retrieval Margin Must Grow like log n',
          subtitle: 'Stage 2/4 · A softmax signal-to-noise bound and multi-hop compounding',
          tag: 'Foundations · Dilution Bound',
          fragments: 1,
          takeaway:
            'Keeping a fixed attention share on one needle among n distractors requires a logit margin Δ ≥ ln(n−1) + const, so with fixed-norm queries and keys retrieval must degrade as n grows; h-hop reasoning then multiplies per-hop success, giving a(n)^h.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Softmax Dilution and Multi-Hop Compounding"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Needle Attention Share',
                    tex: 'a_\\star = \\frac{e^{z_\\star}}{e^{z_\\star} + \\sum_{j=1}^{n-1} e^{z_j}} = \\frac{1}{1 + (n-1)\\, e^{-\\Delta}} \\quad (z_j = z_\\star - \\Delta)',
                    note: 'Assume n−1 distractors share a common logit gap Δ to the needle.',
                  },
                  {
                    label: '2. Required Margin for Share ≥ 1 − δ',
                    tex: 'a_\\star \\ge 1 - \\delta \\;\\Longleftrightarrow\\; \\Delta \\ge \\ln(n-1) + \\ln\\frac{1-\\delta}{\\delta}',
                    note: 'The margin must grow logarithmically with context length. With bounded ‖q‖‖k‖/√d_h (for example under QK-Norm), Δ is capped, so a_⋆ → 0 eventually.',
                  },
                  {
                    label: '3. Scalable-Softmax Fix (2025)',
                    tex: 'a_{t,j} = \\frac{n^{s\\, z_j}}{\\sum_{i} n^{s\\, z_i}} = \\mathrm{softmax}\\big((s \\ln n)\\, z\\big)_j',
                    note: 'Nakanishi (2025) multiplies logits by s·ln n, which cancels the ln(n−1) term. YaRN’s temperature is the same idea applied once at a fixed target length.',
                  },
                  {
                    label: '4. Multi-Hop Compounding',
                    tex: 'P(\\text{h-hop success}) \\approx \\prod_{k=1}^{h} a^{(k)}(n, p_k) \\;\\approx\\; a(n)^h, \\qquad 0.9^4 = 0.656',
                    note: 'Variable tracking or BABILong chains need every hop to land. Per-hop degradation that looks mild becomes severe after multiplication.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Effective Context Is a Property of the Task, Not the Window">
                  A model can be 99% on single-needle retrieval at 128K and still near chance on 4-hop tracing at 128K.
                  The window says what fits; the dilution bound plus compounding says what is used. Always state
                  effective context relative to a task and a threshold.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four steps from signal-to-noise to multi-hop collapse. Step 1 writes the needle&apos;s
                attention share <MathFormula tex="a_\star" /> against <MathFormula tex="n-1" /> distractors trailing by
                margin <MathFormula tex="\Delta" />. Rearranging in Step 2 gives a sharp logarithmic floor: keeping
                90% of the mass (<MathFormula tex="\delta = 0.1" />) takes{' '}
                <MathFormula tex="\Delta \ge \ln 999 + \ln 9 = 9.1" /> nats among 1,000 tokens, rising to{' '}
                <MathFormula tex="14.0" /> nats at 128K.
              </p>
              <p>
                Bounded query/key norms cannot stretch <MathFormula tex="\Delta" /> forever, so attention inevitably
                flattens unless logits scale with <MathFormula tex="\ln n" /> (Scalable-Softmax, Step 3—the dynamic
                version of YaRN&apos;s temperature). Step 4 then compounds that mild per-hop dip:{' '}
                <MathFormula tex="0.9^4 = 0.656" /> means four hops turn &quot;nearly solved&quot; into a third of
                queries failing.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scalable-Softmax Is Superior for Attention',
              authors: 'Nakanishi',
              venue: 'arXiv:2501.19399',
              year: 2025,
            },
            {
              label: 'BABILong: Testing the Limits of LLMs with Long Context Reasoning-in-a-Haystack',
              authors: 'Kuratov et al.',
              venue: 'NeurIPS (Datasets & Benchmarks)',
              year: 2024,
            },
          ],
        },
        {
          id: 'ruler-babilong-nolima-context-rot',
          title: 'Benchmarks of Effective Context: RULER, BABILong, NoLiMa & Context Rot',
          subtitle: 'Stage 5 · 2024–2025 evidence that claimed windows exceed usable windows',
          tag: 'SOTA · Long-Context Evaluation',
          fragments: 1,
          takeaway:
            'RULER shows only about half of models claiming 32K+ context stay above a fixed quality threshold at 32K; BABILong finds models use only 10–20% of their context for reasoning; NoLiMa shows that removing literal lexical overlap collapses retrieval at long length; and 2025 context-rot studies find degradation with input length even on simple tasks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>RULER (Hsieh et al., COLM 2024)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    13 synthetic tasks in four categories: retrieval (multi-key and multi-value needles), multi-hop
                    tracing (variable tracking), aggregation (common and frequent words) and QA. Effective length is
                    the longest length scoring above the Llama-2-7B 4K baseline. Despite near-perfect vanilla
                    needle-in-a-haystack scores, many models fall short of their claimed lengths.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>BABILong (Kuratov et al., NeurIPS 2024)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Hides bAbI (synthetic multi-fact QA) reasoning facts—multi-fact chains, counting, induction—inside
                    PG-19 long public-domain book text at arbitrary lengths. LLMs effectively use about 10–20% of their
                    context, and performance drops as reasoning complexity rises. Fine-tuned recurrent-memory models
                    scale to far longer inputs.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>NoLiMa (Modarressi et al., ICML 2025)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Needle and question share <strong>minimal lexical overlap</strong>, so the model needs a latent
                    association hop (for example a landmark implies a city) rather than string matching. Most models
                    hold up at short lengths but degrade sharply by 32K: attention can no longer rely on surface
                    matches.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Context Rot (Hong et al., Chroma, 2025)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Evaluates 18 frontier models while holding task difficulty fixed and growing input length.
                    Performance degrades non-uniformly with length. Semantically similar distractors and lower
                    needle–question similarity make it worse, and even haystack structure (coherent vs. shuffled
                    text) changes results.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Why Vanilla Needle-in-a-Haystack (NIAH) Saturated">
                  The original <strong>NIAH</strong> test plants a sentence that lexically matches the question inside
                  unrelated filler. Induction-style copy heads solve it with one large-margin match, the easy case of
                  the dilution bound. Harder benchmarks add semantic distractors, multiple hops, aggregation over many
                  positions, or remove lexical overlap, which pushes the needed margin beyond what attention reliably
                  produces.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the four cards to see a single pattern: every benchmark strips away a different shortcut
                that made vanilla Needle-in-a-Haystack look solved. <strong>RULER</strong> replaces a single literal
                needle with multi-key lookups, variable tracking, and aggregation, exposing models that fall short of
                their advertised 32K+ windows. <strong>BABILong</strong> embeds multi-step bAbI logic inside real PG-19
                novels, leaving most LLMs able to use only 10–20% of their window.
              </p>
              <p>
                <strong>NoLiMa</strong> removes lexical overlap altogether—without shared keywords, attention loses
                its high-margin copy shortcut and collapses by 32K. Finally, <strong>Context Rot</strong> holds task
                difficulty fixed and watches accuracy decay as distracting context grows. Treat a model card&apos;s
                context length as what <em>fits</em>, never as what the model reliably <em>uses</em>.
              </p>
            </>
          ),
          references: [
            {
              label: "RULER: What's the Real Context Size of Your Long-Context Language Models?",
              authors: 'Hsieh et al.',
              venue: 'COLM',
              year: 2024,
            },
            {
              label: 'BABILong: Testing the Limits of LLMs with Long Context Reasoning-in-a-Haystack',
              authors: 'Kuratov et al.',
              venue: 'NeurIPS (Datasets & Benchmarks)',
              year: 2024,
            },
            {
              label: 'NoLiMa: Long-Context Evaluation Beyond Literal Matching',
              authors: 'Modarressi et al.',
              venue: 'ICML',
              year: 2025,
            },
            {
              label: 'Context Rot: How Increasing Input Tokens Impacts LLM Performance',
              authors: 'Hong, Troynikov & Huber',
              venue: 'Chroma Technical Report',
              year: 2025,
            },
          ],
        },
        {
          id: 'production-long-context-diagnostics',
          title: 'Staff/Principal Workflow: Long-Context Evaluation & Failure Forensics',
          subtitle: 'Stage 6 · From claimed window to certified effective context',
          tag: 'Production · Eval Diagnostics',
          fragments: 1,
          takeaway:
            'Certify effective context per task: sweep length × depth × hops, separate positional failures (RoPE OOD, missing temperature) from attention-dilution failures (U-curve, multi-hop collapse), and fix the right layer: positional scaling, retrieval and prompt layout, or a memory architecture.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Long-Context Certification Pipeline"
                actors={[
                  { id: 'ppl', label: 'Perplexity Sweep', sublabel: 'PG-19 / code' },
                  { id: 'grid', label: 'Depth × Length', sublabel: 'NIAH / RULER' },
                  { id: 'hop', label: 'Multi-Hop', sublabel: 'BABILong / VT (var track)' },
                  { id: 'fix', label: 'Remediation', sublabel: 'scale / layout' },
                ]}
                steps={[
                  {
                    from: 'ppl',
                    to: 'grid',
                    label: '1. Rule Out Positional OOD',
                    detail: 'Plot per-position loss up to 2× the target length. A cliff right after L_train means unseen RoPE phases: apply YaRN/PI and confirm the temperature is set. A slow rise means dilution, not OOD.',
                    cost: 'O(L) eval',
                  },
                  {
                    from: 'grid',
                    to: 'hop',
                    label: '2. Map the U-Curve',
                    detail: 'Run an 11 depths × 6 lengths retrieval grid with semantic (non-literal) needles. Record the effective length where accuracy falls below the threshold.',
                    cost: '66 cells',
                  },
                  {
                    from: 'hop',
                    to: 'fix',
                    label: '3. Measure Compounding',
                    detail: 'Compare 1-, 2- and 4-hop accuracy at the same length. If 4-hop ≈ (1-hop)^4, failures are independent per hop; worse than that suggests distractor interference.',
                    cost: 'a(n)^h',
                  },
                  {
                    from: 'fix',
                    to: 'ppl',
                    label: '4. Remediate & Re-certify',
                    detail: 'Options: put the query and key evidence at the end; reduce retrieval top-k; long-context continued pretraining with synthetic multi-hop data; hybrid recurrent-memory architectures (see the frontier-architectures chapter).',
                    kind: 'return',
                    cost: 'loop',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Retrieval-Augmented Generation (RAG) vs. Long Context Is Not Either/Or">
                  Use long context for reasoning that needs many pieces together, such as cross-file code or contract
                  comparison. Use retrieval to keep the prompt short and the needles near the end. A well-tuned top-8
                  retriever feeding a 16K prompt often beats pasting 500K tokens, on both cost and accuracy.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four-step diagnostic loop from left to right whenever a long-context model underperforms in
                production. Step 1 plots per-position perplexity up to twice your target length: a sudden cliff right
                after <MathFormula tex="L_{\text{train}}" /> points directly to unseen RoPE phases (missing scaling or
                missing <code>mscale</code> temperature), while a smooth upward drift rules out positional OOD.
              </p>
              <p>
                Steps 2 and 3 then separate two remaining failure classes. Mapping the 11×6 depth-by-length grid with
                paraphrased needles exposes the lost-in-the-middle U-curve, and comparing 1-, 2-, and 4-hop accuracy
                checks whether errors multiply independently as <MathFormula tex="a(n)^h" />. Step 4 chooses the right
                fix—move key evidence to the end, tighten retrieval top-k with RAG, or let the model emit serial
                intermediate steps, which leads directly into Topic 12.2.
              </p>
            </>
          ),
          references: [
            {
              label: 'Lost in the Middle: How Language Models Use Long Contexts',
              authors: 'Liu et al.',
              venue: 'TACL',
              year: 2024,
            },
            {
              label: "RULER: What's the Real Context Size of Your Long-Context Language Models?",
              authors: 'Hsieh et al.',
              venue: 'COLM',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-context-rot',
          title: 'Diagnostic Check: Lost-in-the-Middle vs. Positional OOD',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.1.3',
          fragments: 0,
          takeaway:
            'Gradual, depth-dependent and hop-compounding degradation is attention dilution, not RoPE OOD; the margin requirement Δ ≥ ln(n−1) + const explains it.',
          visual: (
            <CheckQuestion
              scenario="A 128K-context model scores 99% on literal needle-in-a-haystack at every depth. On your internal task, where the question paraphrases the needle and needs 3 hops, accuracy is 81% at 8K, 52% at 64K and 31% at 128K, and it is lowest when the evidence sits at 40–60% depth. Per-position perplexity on long documents rises smoothly with no cliff."
              prompt="What is the most accurate diagnosis?"
              options={[
                {
                  id: 'a',
                  label: 'Attention dilution + lost-in-the-middle compounded over 3 hops; literal NIAH hides it via big margins',
                  detail: 'Correct: the smooth perplexity curve rules out positional OOD, the depth dip is the U-curve, and per-hop decay compounds as a(n)^3.',
                },
                {
                  id: 'b',
                  label: 'RoPE low-frequency phases went out of distribution past 8K; switch from PI back to plain extrapolation',
                  detail: 'Positional OOD would show a perplexity cliff past the trained length, and plain extrapolation makes OOD worse.',
                },
                {
                  id: 'c',
                  label: 'Attention sinks were evicted mid-document; enable StreamingLLM with 4 sink tokens to restore 128K recall',
                  detail: 'Nothing is evicted with a full cache, and StreamingLLM drops middle tokens, which would make recall worse.',
                },
                {
                  id: 'd',
                  label: 'Model capacity is saturated; any 128K literal NIAH score above 90% guarantees >90% multi-hop retrieval',
                  detail: 'Benchmark saturation on literal NIAH says little about paraphrased multi-hop retrieval, as RULER and NoLiMa show.',
                },
              ]}
              correctId="a"
              explanation="Literal NIAH is the easy case: lexical overlap gives the needle a large logit margin. Paraphrased needles have small margins, and the required margin grows like ln n, so per-hop accuracy decays with length and is lowest mid-context. Three hops multiply the decay (for example 0.68³ ≈ 0.31). Smooth perplexity confirms the positional encoding is healthy."
            />
          ),
          notes: (
            <>
              <p>
                Multi-hop collapse is ultimately a question about <em>serial</em> computation. Topic 12.2 explains why a
                fixed-depth Transformer needs chain-of-thought tokens to perform it, and how test-time compute scales
                that budget.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
