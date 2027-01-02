import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { AttentionPositionalLab } from './labs/AttentionPositionalLab';

function PositionalTaxonomySvg() {
  const rows = [
    {
      name: 'Sinusoidal (2017)',
      where: 'Added to X₀',
      rel: 'Approx (mixed via W_Q, W_K)',
      extrap: 'Poor (>L_train)',
      color: 'var(--text-muted)',
    },
    {
      name: 'T5 Bias (2020)',
      where: 'Logit bucket b(i−j)',
      rel: 'Exact (logarithmic buckets)',
      extrap: 'Clamped bucket',
      color: 'var(--warn)',
    },
    {
      name: 'ALiBi (2022)',
      where: 'Logit −m_h·(i−j)',
      rel: 'Exact (linear decay)',
      extrap: 'Strong (recency bias)',
      color: 'var(--teal)',
    },
    {
      name: 'RoPE (2021/2024)',
      where: 'Rotate Q, K in ℂ^(d/2)',
      rel: 'Exact: R_mᵀ R_n = R_(n−m)',
      extrap: 'Needs NTK / YaRN',
      color: 'var(--ok)',
    },
    {
      name: 'NoPE (2023)',
      where: 'None (causal mask)',
      rel: 'Implicit via causal count',
      extrap: 'Strong OOD length',
      color: 'var(--purple)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of five positional encoding geometries: Sinusoidal, T5 bias, ALiBi, RoPE, and NoPE"
    >
      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Breaking Permutation Equivariance: Five Positional Geometry Families
      </text>

      {/* Header row */}
      <rect x="26" y="42" width="768" height="22" rx="4" fill="var(--bg-subtle)" />
      <text x="38" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Method</text>
      <text x="210" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Injection Point</text>
      <text x="412" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Relative Shift Property</text>
      <text x="646" y="56" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Extrapolation</text>

      {rows.map((r, idx) => {
        const y = 70 + idx * 24;
        return (
          <g key={r.name}>
            <line x1="26" y1={y + 18} x2="794" y2={y + 18} stroke="var(--border)" strokeWidth="0.8" />
            <circle cx="34" cy={y + 9} r="3.5" fill={r.color} />
            <text x="45" y={y + 12} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.name}
            </text>
            <text x="210" y={y + 12} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.where}
            </text>
            <text x="412" y={y + 12} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.rel}
            </text>
            <text x="646" y={y + 12} fontSize="7.7" fontFamily="var(--font-mono)" fill={r.color}>
              {r.extrap}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function RopeAndMoeGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Left: 4D RoPE worked numerical rotation at m=3, n=1; Right: YaRN frequency band partition"
    >
      {/* Left: Worked 4D RoPE Trace */}
      <rect x="14" y="10" width="406" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        A. Hand-Traceable 4D RoPE (θ₀ = 1.0, θ₁ = 0.1, Δ = 3−1 = 2)
      </text>

      <rect x="28" y="44" width="378" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="61" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Unrotated q = k = [1, 0 | 1, 0]ᵀ at m=3, n=1
      </text>
      <text x="40" y="78" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pair 0 (fast): θ₀=1.0 rad/tok · Pair 1 (slow): θ₁=0.1 rad/tok
      </text>

      <rect x="28" y="96" width="182" height="78" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="40" y="114" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Pair 0: Δθ₀ = 2.0 rad
      </text>
      <text x="40" y="132" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        q: 3.0 rad · k: 1.0 rad
      </text>
      <text x="40" y="150" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        cos(2.0) = −0.416
      </text>
      <text x="40" y="166" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Local syntax clock
      </text>

      <rect x="224" y="96" width="182" height="78" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="236" y="114" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Pair 1: Δθ₁ = 0.2 rad
      </text>
      <text x="236" y="132" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        q: 0.3 rad · k: 0.1 rad
      </text>
      <text x="236" y="150" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        cos(0.2) = +0.980
      </text>
      <text x="236" y="166" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sum = +0.564 (shift-invariant!)
      </text>

      {/* Right: YaRN NTK-by-parts */}
      <rect x="434" y="10" width="372" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="450" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. YaRN Wavelength Partition (Context Extension)
      </text>

      <rect x="450" y="46" width="340" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="464" y="61" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        High-Freq Band (λ_i ≪ L_train): KEEP UNSCALED
      </text>
      <text x="464" y="75" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Already completes many cycles in L_train; preserves local resolution
      </text>

      <rect x="450" y="90" width="340" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="464" y="105" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Mid-Freq Band: SMOOTH RAMP BLEND (NTK-by-parts)
      </text>
      <text x="464" y="119" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Linearly blends θ_i and θ_i / s across intermediate wavelengths
      </text>

      <rect x="450" y="134" width="340" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="464" y="149" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Low-Freq Band (λ_i &gt; L_train): SCALE BY 1/s + √(1/t)
      </text>
      <text x="464" y="164" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Prevents unseen phase wraparound; √(1/t) restores logit entropy
      </text>
    </svg>
  );
}

export const positionalGeometryMoeExpressivityTopic: Topic = {
  id: 'dl-06-positional-moe-expressivity',
  number: '6.2',
  title: 'Positional Geometry, Sparse MoE & Formal Expressivity',
  summary:
    'Sinusoidal, T5 bias, ALiBi, complex Rotary Position Embeddings (RoPE & YaRN), NoPE causal symmetry, Sparse MoE load-balancing vs. DeepSeek-V3 auxiliary-loss-free bias, TC^0/RASP-L formal expressivity, and AttentionPositionalLab.',
  status: 'ready',
  sections: [
    {
      id: 'dl-06-positional-geometry-rope',
      number: '6.2.1',
      title: 'Positional Geometry: Sinusoidal, T5 Bias, ALiBi, RoPE & NoPE',
      depth: 'mechanism',
      summary:
        'Why self-attention is permutation-equivariant without positional signals, the complex-plane derivation of RoPE, NTK/YaRN context extrapolation, ALiBi recency slopes, and NoPE causal implicit encoding.',
      prerequisites: ['Section 6.1.1 (Scaled dot-product attention)'],
      terms: [
        'Permutation Equivariance',
        'Rotary Position Embedding (RoPE)',
        'YaRN',
        'NTK-Aware Scaling',
        'ALiBi',
        'NoPE',
      ],
      slides: [
        {
          id: 'permutation-equivariance-and-pe-taxonomy',
          title: 'Permutation Equivariance & Five Ways to Inject Order',
          subtitle: 'Stage 1 · Why unmasked self-attention is a set operator and how modern LLMs break symmetry',
          tag: 'Concept · Symmetry Breaking',
          fragments: 1,
          takeaway:
            'Pure self-attention satisfies Attn(PX) = P·Attn(X) for every permutation matrix P; positional encodings break this symmetry either at the input (Sinusoidal), inside Q/K geometry (RoPE), inside logits (T5/ALiBi), or via causal masking (NoPE).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PositionalTaxonomySvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Set-Operator Proof: Permutation Equivariance of Unmasked Attention
                  </div>
                  <MathFormula
                    tex="\mathrm{softmax}\!\left(\frac{(PX W_Q)(PX W_K)^\top}{\sqrt{d_h}}\right) (PX W_V) = P\,\mathrm{softmax}\!\left(\frac{Q K^\top}{\sqrt{d_h}}\right) P^\top P V = P \cdot \mathrm{Attn}(X)"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.3rem', lineHeight: 1.45 }}>
                    <strong>Key terms:</strong> A <em>permutation matrix</em> <MathFormula tex="P" /> (orthogonal: <MathFormula tex="P^\top P = I" />) reorders sequence rows. <strong>Permutation equivariance</strong> means shuffling input tokens simply shuffles output rows identically—pure attention has zero sense of order.{' '}
                    <strong>Sinusoidal PE</strong> (Positional Encoding): <MathFormula tex="\mathrm{PE}(m, 2i) = \sin(m/10000^{2i/d}),\; \mathrm{PE}(m, 2i{+}1) = \cos(m/10000^{2i/d})" />.{' '}
                    <strong>ALiBi</strong> = Attention with Linear Biases; <strong>RoPE</strong> = Rotary Position Embeddings; <strong>NoPE</strong> = No Positional Encoding.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Without positional information, unmasked self-attention treats a sentence like an unordered bag of
                words. Follow the proof equation at the bottom: multiplying input matrix <MathFormula tex="X" /> by any
                row-shuffling matrix <MathFormula tex="P" /> cancels cleanly in the middle (<MathFormula tex="P^\top P = I" />)
                and pops out on the left, proving <MathFormula tex="\mathrm{Attn}(PX) = P\cdot\mathrm{Attn}(X)" />.
              </p>
              <p>
                Now scan the five rows of the taxonomy table from top to bottom. Original <strong>Sinusoidal PE</strong>{' '}
                adds fixed waves to <MathFormula tex="X_0" />, which creates noisy content-position cross-terms{' '}
                <MathFormula tex="E_i W_Q W_K^\top P_j^\top" />. <strong>T5 Relative Bias</strong> and{' '}
                <strong>ALiBi</strong> bypass embeddings entirely by adding distance offsets directly to attention
                logits, while <strong>RoPE</strong> rotates queries and keys cleanly in 2D pairs and{' '}
                <strong>NoPE</strong> lets the lower-triangular causal mask break symmetry implicitly.
              </p>
            </>
          ),
          references: [
            {
              label: 'Exploring the Limits of Transfer Learning (T5 Relative Bias)',
              authors: 'Raffel et al.',
              venue: 'JMLR',
              year: 2020,
            },
          ],
        },
        {
          id: 'rope-complex-rotation-derivation',
          title: 'Rotary Position Embeddings (RoPE): Complex-Plane Derivation',
          subtitle: 'Stage 2 · Proof that rotating 2D query/key pairs yields exact relative inner products',
          tag: 'Foundations · RoPE Proof',
          fragments: 1,
          takeaway:
            'RoPE pairs adjacent head coordinates into d_h/2 complex numbers and rotates each plane by m·θ_i; orthogonality R_m^T R_n = R_{n−m} preserves vector norms while making q_m^T k_n strictly a function of relative offset (m − n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Exact Complex-Plane Derivation of RoPE (Su et al., 2021/2024)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Pair Head Dimensions into Complex Subspaces',
                    tex: '\\mathbf{q}_m^{(i)} = q_{m, 2i} + \\mathrm{i}\\, q_{m, 2i+1} \\in \\mathbb{C}, \\qquad \\theta_i = \\theta_{\\text{base}}^{-2i/d_h} \\;\\; (0 \\le i < d_h/2)',
                    note: 'Each d_h-dimensional head vector is treated as d_h/2 independent 2D vectors rotating at geometric frequencies θ_i.',
                  },
                  {
                    label: '2. Apply Position-Dependent Complex Phase Rotation',
                    tex: 'f_q(\\mathbf{x}_m, m)_i = \\mathbf{q}_m^{(i)} e^{\\mathrm{i} m \\theta_i}, \\qquad f_k(\\mathbf{x}_n, n)_i = \\mathbf{k}_n^{(i)} e^{\\mathrm{i} n \\theta_i}',
                    note: 'Equivalently, in real coordinates each pair multiplies by the 2×2 rotation matrix [[cos(mθ_i), -sin(mθ_i)], [sin(mθ_i), cos(mθ_i)]].',
                  },
                  {
                    label: '3. Compute Real Inner Product via Complex Conjugate',
                    tex: '\\langle f_q(\\mathbf{x}_m, m), f_k(\\mathbf{x}_n, n) \\rangle = \\sum_{i=0}^{d_h/2 - 1} \\mathrm{Re}\\!\\left[ \\left(\\mathbf{q}_m^{(i)} e^{\\mathrm{i} m \\theta_i}\\right) \\left(\\mathbf{k}_n^{(i)} e^{\\mathrm{i} n \\theta_i}\\right)^* \\right]',
                    note: 'Conjugating exp(i·n·θ_i) flips the phase sign to exp(-i·n·θ_i), combining both phases into exp(i·(m - n)·θ_i).',
                  },
                  {
                    label: '4. Exact Relative Position Invariance',
                    tex: '= \\sum_{i=0}^{d_h/2 - 1} \\mathrm{Re}\\!\\left[ \\mathbf{q}_m^{(i)} (\\mathbf{k}_n^{(i)})^* e^{\\mathrm{i}(m - n)\\theta_i} \\right] = \\mathbf{q}_m^\\top R_{\\Theta, n - m} \\mathbf{k}_n',
                    note: 'Absolute positions m and n disappear completely—the dot product depends ONLY on content q_m, k_n and relative offset (m − n)!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why RoPE Beats Additive PE on KV Caching">
                  Because RoPE transforms keys strictly as <MathFormula tex="R_{\Theta, n} k_n" /> at write time, each
                  cached key vector carries its absolute rotation once and requires zero position-dependent bias tables
                  or re-computation when new tokens arrive.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is the full complex-plane derivation behind the <MathFormula tex="2\times 2" /> rotation matrix{' '}
                <MathFormula tex="R_m" /> we previewed in Section 6.1.2. Walk step by step: in <strong>Step 1</strong>,
                every pair of adjacent coordinates inside a <MathFormula tex="d_h" />-dimensional head vector is viewed
                as a single complex number spinning at a geometric angular speed <MathFormula tex="\theta_i" /> (fast
                pairs capture adjacent syntax; slow pairs track document-level context).
              </p>
              <p>
                In <strong>Step 2</strong>, token <MathFormula tex="m" /> multiplies its query pair by{' '}
                <MathFormula tex="e^{\mathrm{i}m\theta_i}" /> and token <MathFormula tex="n" /> multiplies its key pair
                by <MathFormula tex="e^{\mathrm{i}n\theta_i}" />. In <strong>Steps 3–4</strong>, taking the real inner
                product conjugates the key phase to <MathFormula tex="e^{-\mathrm{i}n\theta_i}" />, so absolute indices
                merge into <MathFormula tex="e^{\mathrm{i}(m-n)\theta_i}" />. Because rotation is orthogonal, vector
                norms stay untouched—making RoPE plug cleanly after QK-Norm!
              </p>
            </>
          ),
          references: [
            {
              label: 'RoFormer: Enhanced Transformer with Rotary Position Embedding',
              authors: 'Su et al.',
              venue: 'Neurocomputing (arXiv:2104.09864)',
              year: 2024,
            },
          ],
        },
        {
          id: 'rope-worked-example-and-yarn-extrapolation',
          title: 'Worked 4D RoPE Trace & Long-Context Extrapolation (NTK / YaRN)',
          subtitle: 'Stage 3/4 · Hand calculation at Δ = 2, phase wraparound failure > L_train, and YaRN band scaling',
          tag: 'Internals · Context Extension',
          fragments: 1,
          takeaway:
            'When inference exceeds training length L_train, low-frequency RoPE planes (wavelength λ_i > L_train) enter unseen phase quadrants; increasing θ_base (NTK) and band-wise YaRN scaling prevent OOD attention collapse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RopeAndMoeGeometrySvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    YaRN Temperature &amp; NTK-by-Parts Frequency Scaling (Peng et al., ICLR 2024)
                  </div>
                  <MathFormula
                    tex="\theta'_i = (1 - \gamma(r_i)) \frac{\theta_i}{s} + \gamma(r_i)\theta_i, \qquad \sqrt{\frac{1}{t}} \approx 0.1 \ln(s) + 1 \;\; \text{(entropy-preserving attention temp)}"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.3rem', lineHeight: 1.4 }}>
                    <strong>Notation:</strong> wavelength <MathFormula tex="\lambda_i = 2\pi / \theta_i" /> (tokens per full rotation) · extension ratio <MathFormula tex="s = L_{\text{target}} / L_{\text{train}}" /> · ramp weight <MathFormula tex="\gamma(r_i) \in [0, 1]" /> blending unscaled vs. scaled bands · <strong>NTK</strong> = Neural Tangent Kernel-aware base scaling (raising <MathFormula tex="\theta_{\text{base}}" />).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Check the concrete numbers in <strong>Panel A</strong>: with unrotated{' '}
                <MathFormula tex="q = k = [1, 0 \mid 1, 0]^\top" /> placed at positions <MathFormula tex="m=3, n=1" />{' '}
                (<MathFormula tex="\Delta = 2" />), the fast pair (<MathFormula tex="\theta_0 = 1.0" />) rotates by{' '}
                <MathFormula tex="2.0" /> rad and contributes <MathFormula tex="\cos(2.0) = -0.416" />, while the slow
                pair (<MathFormula tex="\theta_1 = 0.1" />) rotates by <MathFormula tex="0.2" /> rad and contributes{' '}
                <MathFormula tex="\cos(0.2) = +0.980" />. Shift both tokens forward by +100 and the sum stays{' '}
                <MathFormula tex="+0.564" />!
              </p>
              <p>
                Now look at <strong>Panel B</strong> to see why models break past <MathFormula tex="L_{\text{train}}" />.
                At <MathFormula tex="\theta_{\text{base}} = 10{,}000" />, slow wavelengths exceed 4K training length, so
                at 16K–128K those pairs rotate into unseen quadrants and alias distances. <strong>YaRN</strong> fixes this
                by leaving fast local bands untouched (green), smoothly blending mid-bands (amber), dividing slow bands
                by <MathFormula tex="s" /> (purple), and scaling attention temperature by <MathFormula tex="\sqrt{1/t}" />{' '}
                to preserve sharp softmax entropy.
              </p>
            </>
          ),
          references: [
            {
              label: 'YaRN: Efficient Context Window Extension of Large Language Models',
              authors: 'Peng et al.',
              venue: 'ICLR',
              year: 2024,
            },
          ],
        },
        {
          id: 'alibi-vs-nope-causal-symmetry',
          title: 'ALiBi Linear Recency Biases vs. NoPE Causal Implicit Encoding',
          subtitle: 'Stage 4/5 · Why causal masking breaks equivariance without PE and hybrid NoPE + RoPE designs',
          tag: 'SOTA · Length Generalization',
          fragments: 1,
          takeaway:
            'ALiBi enforces hard head-specific recency slopes −m_h(i − j), while NoPE relies on the lower-triangular causal mask alone to break permutation symmetry and learn relative counters with strong length generalization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    ALiBi (Press et al., ICLR 2022)
                  </div>
                  <MathFormula
                    tex="z_{i,j}^{(h)} = \frac{q_i^{(h)\top} k_j^{(h)}}{\sqrt{d_h}} - m_h (i - j), \quad m_h = 2^{-8h/H}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    No vectors rotated or added: head <MathFormula tex="h" /> pays a linear distance penalty{' '}
                    <MathFormula tex="-m_h(i-j)" />. Fast slopes (<MathFormula tex="m_1 = 0.5" />) specialize on local
                    syntax; gentle slopes (<MathFormula tex="m_H = 2^{-8}" />) attend far back. Extrapolates smoothly,
                    though hard recency limits long-range needle retrieval compared to tuned RoPE.
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    NoPE: No Positional Encoding (Kazemnejad et al., 2023)
                  </div>
                  <MathFormula
                    tex="\mathrm{Var}\!\left(\frac{1}{t}\sum_{j=1}^t v_j\right) = \frac{\sigma_v^2}{t} \;\implies\; \|\mathbf{y}_t\|_2 \propto \frac{1}{\sqrt{t}}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    With a causal mask, token <MathFormula tex="t" /> attends to <MathFormula tex="t" /> keys while token{' '}
                    <MathFormula tex="1" /> sees only <MathFormula tex="1" /> key—breaking permutation symmetry! Layer 1
                    uniform attention yields variance <MathFormula tex="\propto 1/t" />, letting Layer 2 recover
                    positions without <em>out-of-distribution</em> (OOD) phase angles.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 Frontier Pattern: Hybrid RoPE + NoPE & Sliding-Window Layers">
                  Recent architectures (e.g., Cohere Command A, Llama 4 iRoPE—<em>interleaved RoPE/NoPE</em>—and SmolLM3 hybrid schedules) interleave{' '}
                  <strong>local RoPE / sliding-window layers</strong> (sharp relative syntax) with{' '}
                  <strong>global NoPE layers</strong> (no phase aliasing at 1M+ tokens), achieving both strong local
                  precision and superior long-context retrieval.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two side-by-side panels as alternative ways to extrapolate beyond{' '}
                <MathFormula tex="L_{\text{train}}" /> without phase wraparound. In the <strong>left panel</strong>,{' '}
                <strong>ALiBi</strong> avoids rotating vectors altogether and subtracts a fixed linear distance penalty{' '}
                <MathFormula tex="-m_h(i-j)" /> directly from logits: steep slopes like <MathFormula tex="m_1 = 0.5" />{' '}
                stay hyper-local, while gentle slopes like <MathFormula tex="m_H = 2^{-8}" /> read far back. That
                smoothly extrapolates, though hard recency decay hurts long-range needle lookup.
              </p>
              <p>
                In the <strong>right panel</strong>, <strong>NoPE</strong> removes positional encodings completely!
                Because causal masking exposes token 1 to 1 key and token <MathFormula tex="t" /> to{' '}
                <MathFormula tex="t" /> keys, the variance of an averaged Layer-1 vector shrinks as{' '}
                <MathFormula tex="1/t" />, letting Layer 2 reconstruct positions implicitly—explaining why Kazemnejad et
                al. (2023) found NoPE beat RoPE and ALiBi on algorithmic length generalization.
              </p>
            </>
          ),
          references: [
            {
              label: 'Train Short, Test Long: Attention with Linear Biases (ALiBi)',
              authors: 'Press, Smith, & Lewis',
              venue: 'ICLR',
              year: 2022,
            },
            {
              label: 'The Impact of Positional Encoding on Length Generalization in Transformers (NoPE)',
              authors: 'Kazemnejad et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-positional-geometry-rope',
          title: 'Diagnostic Check: RoPE Invariance & YaRN Extrapolation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'RoPE guarantees exact relative inner products via R_m^T R_n = R_{n−m}, while YaRN preserves high-frequency local bands and scales low-frequency wavelengths beyond L_train.',
          visual: (
            <CheckQuestion
              scenario="A 7B model trained at L_train = 4,096 with RoPE base θ_base = 10,000 shows perplexity exploding from 5.4 to 84.0 as soon as evaluation context reaches 16,384 tokens."
              prompt="Why does perplexity collapse at 16K, and why does YaRN outperform naive uniform linear position interpolation?"
              options={[
                {
                  id: 'a',
                  label: 'RoPE loses orthogonality beyond 4,096 tokens, inflating ||q_m|| by m/4096; uniform linear interpolation restores unit key/query norms',
                  detail: 'R_m is orthogonal at EVERY position m (even m = 10^9), so vector norms never grow under RoPE.',
                },
                {
                  id: 'b',
                  label: 'Causal attention masks saturate past L_train = 4,096, so YaRN replaces rotary phases with bidirectional ALiBi linear recency slopes at 16K',
                  detail: 'Causal masking works at any sequence length T, and YaRN modifies RoPE frequencies rather than switching to ALiBi.',
                },
                {
                  id: 'c',
                  label: 'Slow planes (λ_i > 4,096) enter unseen phase quadrants at 16K; YaRN keeps high-frequency local bands unscaled while scaling slow bands + temp',
                  detail: 'Correct: naive uniform interpolation compresses high-frequency planes (blurring adjacent token distinction), whereas YaRN partitions frequency bands by wavelength and rescales attention temperature.',
                },
                {
                  id: 'd',
                  label: 'RoPE dot products depend on absolute sum (m + n) rather than (m − n), causing attention logits to grow linearly beyond L_train = 4,096 tokens',
                  detail: 'RoPE dot products depend strictly on relative offset (m − n) via R_m^T R_n = R_{n−m}.',
                },
              ]}
              correctId="c"
              explanation="Because RoPE is unitary, norms never explode—instead, frequency planes whose wavelength λ_i exceeds L_train = 4,096 rotate into angular quadrants never seen during pre-training. Uniformly dividing all positions by s = 4 damages high-frequency planes that encode fine-grained local syntax (Δ = 1, 2). YaRN leaves high-frequency bands untouched, interpolates low-frequency bands, and scales attention temperature by √(1/t) to maintain sharp softmax entropy."
            />
          ),
          notes: (
            <>
              <p>
                In practice, combining YaRN or high <MathFormula tex="\theta_{\text{base}}" /> (500K–1M) during a short
                long-context continued-pretraining stage (e.g., 10B–50B tokens at 32K–128K) yields rock-solid needle
                retrieval across the full window.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-06-moe-routing-formal-expressivity',
      number: '6.2.2',
      title: 'Sparse MoE Routing, Formal Expressivity (RASP-L, TC⁰) & Production Lab',
      depth: 'sota',
      summary:
        'Sparse Top-k Mixture-of-Experts routing collapse and Switch aux loss vs. DeepSeek-V3 auxiliary-loss-free balancing, TC^0 circuit complexity bounds & RASP-L length generalization, Staff/Principal architecture synthesis, and interactive AttentionPositionalLab.',
      prerequisites: ['Sections 6.1.1–6.2.1', 'Chapter 1 (SwiGLU FFN scaling)'],
      terms: [
        'Sparse Mixture-of-Experts (MoE)',
        'Auxiliary Load-Balancing Loss',
        'Auxiliary-Loss-Free Balancing',
        'Router z-Loss',
        'TC^0 Circuit Bound',
        'RASP-L',
      ],
      slides: [
        {
          id: 'sparse-moe-routing-and-aux-loss',
          title: 'Sparse MoE Routing Collapse & Classical Auxiliary Load-Balancing Loss',
          subtitle: 'Stage 2/3 · Top-k gating mechanics, positive-feedback routing collapse, and Switch/Mixtral losses',
          tag: 'Mechanism · Sparse MoE',
          fragments: 1,
          takeaway:
            'Sparse MoE decouples total parameters from per-token FLOPs via Top-k FFN routing, but naive Top-k collapses onto 1–2 experts unless stabilized by Switch auxiliary loss L_aux and router z-loss.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Sparse Top-k MoE Gating & Switch Auxiliary Balance Loss"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Router Affinity Scores & Top-k Sparse Dispatch',
                    tex: '\\mathbf{s}_t = W_g \\mathbf{h}_t \\in \\mathbb{R}^N, \\qquad g_{i,t} = \\begin{cases} \\mathrm{Softmax}_i(\\mathbf{s}_t) & i \\in \\mathrm{TopK}(\\mathbf{s}_t, K) \\\\ 0 & \\text{otherwise} \\end{cases}',
                    note: 'Mixtral 8×7B uses N=8, K=2; each token activates only K/N = 25% of FFN experts.',
                  },
                  {
                    label: '2. Sparse FFN Residual Output',
                    tex: '\\mathbf{y}_t = \\mathbf{h}_t + \\sum_{i=1}^N g_{i,t}\\, \\mathrm{FFN}_i(\\mathbf{h}_t)',
                    note: 'Because g_{i,t} = 0 outside TopK, only K expert SwiGLU networks execute per token.',
                  },
                  {
                    label: '3. Why Unconstrained Routing Collapses ("Rich-Get-Richer")',
                    tex: '\\text{Selected expert } i^* \\text{ gets } \\nabla E_{i^*} \\neq 0 \\implies \\text{lower loss} \\implies s_{i^*, t} \\uparrow \\implies \\text{other experts starve}',
                    note: 'Whichever 1–2 experts happen to perform slightly better at step 100 receive more tokens, train faster, and capture ~95% of all tokens.',
                  },
                  {
                    label: '4. Switch Aux Loss & Router z-Loss (Fedus et al., 2022)',
                    tex: '\\mathcal{L}_{\\text{aux}} = \\alpha N \\sum_{i=1}^N f_i P_i, \\qquad \\mathcal{L}_z = \\frac{\\lambda_z}{T} \\sum_{t=1}^T \\left(\\log \\sum_{i=1}^N e^{s_{t,i}}\\right)^2',
                    note: 'f_i = fraction of tokens routed to i (non-diff), P_i = mean router probability (diff). Minimizing Σ f_i P_i pushes both toward 1/N, while L_z caps router logit drift.',
                  },
                ]}
              />
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)', lineHeight: 1.45 }}>
                <strong>Key terms:</strong> <strong>Sparse MoE</strong> (<em>Mixture-of-Experts</em>) replaces one dense <strong>FFN</strong> (<em>Feed-Forward Network</em>) with <MathFormula tex="N" /> parallel experts · <strong>Top-K router</strong> (<MathFormula tex="W_g" />) activates only the highest-scoring <MathFormula tex="K" /> experts per token · <MathFormula tex="f_i" /> = routed token fraction · <MathFormula tex="P_i" /> = mean router probability.
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Fundamental Trade-Off of Auxiliary Load-Balancing Loss">
                  Notice <MathFormula tex="\alpha" /> creates a tug-of-war: if <MathFormula tex="\alpha" /> is too small,
                  experts collapse and cause hardware stragglers/token dropping; if <MathFormula tex="\alpha" /> is too
                  large, <MathFormula tex="\nabla \mathcal{L}_{\text{aux}}" /> forces tokens into mismatched experts and
                  visibly hurts language-modeling perplexity!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four steps of Sparse MoE routing above. In <strong>Step 1</strong>, a lightweight
                linear router scores all <MathFormula tex="N" /> experts for token <MathFormula tex="\mathbf{h}_t" />{' '}
                and keeps only the <code>TopK</code> entries (e.g., Mixtral runs 2 of 8 experts per token).{' '}
                <strong>Step 2</strong> executes only those <MathFormula tex="K" /> SwiGLU FFNs, decoupling total model
                knowledge from per-token FLOPs.
              </p>
              <p>
                <strong>Step 3</strong> explains why naive MoE collapses: whichever 1–2 experts happen to score lower
                loss early receive more tokens, get more gradient updates, improve faster, and starve the remaining
                experts. <strong>Step 4</strong> introduces Switch auxiliary loss{' '}
                <MathFormula tex="\mathcal{L}_{\text{aux}} = \alpha N \sum_i f_i P_i" /> (whose uniform minimum at{' '}
                <MathFormula tex="f_i = P_i = 1/N" /> evaluates to <MathFormula tex="\alpha" /> by Cauchy–Schwarz) plus
                router z-loss <MathFormula tex="\mathcal{L}_z" /> to prevent logit overflow. The pitfall callout flags
                the catch: pushing <MathFormula tex="\alpha" /> hard fights the language-modeling objective!
              </p>
            </>
          ),
          references: [
            {
              label: 'Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity',
              authors: 'Fedus, Zoph, & Shazeer',
              venue: 'JMLR',
              year: 2022,
            },
            {
              label: 'Mixtral of Experts',
              authors: 'Jiang et al.',
              venue: 'arXiv:2401.04088',
              year: 2024,
            },
          ],
        },
        {
          id: 'deepseek-aux-free-and-fine-grained-moe',
          title: 'Auxiliary-Loss-Free Balancing & Fine-Grained Shared Experts (2024–2026)',
          subtitle: 'Stage 5 · DeepSeekMoE / DeepSeek-V3 bias-based load control outside gradient descent',
          tag: 'SOTA · DeepSeek-V3 MoE',
          fragments: 1,
          takeaway:
            'DeepSeek-V3 decouples load balancing from cross-entropy optimization by adding a dynamic bias b_i ONLY to Top-k selection (s_{i,t} + b_i), updating b_i via load-error sign outside backprop while keeping gating weights pure.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Fine-Grained + Shared Experts (Dai et al., 2024)
                  </div>
                  <MathFormula
                    tex="\mathbf{y}_t = \mathbf{h}_t + \sum_{j=1}^{K_s} \mathrm{FFN}_j^{(\text{shared})}(\mathbf{h}_t) + \sum_{i=1}^{N_r} g_{i,t} \mathrm{FFN}_i^{(\text{routed})}(\mathbf{h}_t)"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Splitting <MathFormula tex="N=8" /> coarse experts into <MathFormula tex="N_r = 256" /> smaller
                    experts (<MathFormula tex="K_r = 8" /> active) multiplies combinatorial specialization by{' '}
                    <MathFormula tex="\binom{256}{8} \gg \binom{8}{2}" />, while <MathFormula tex="K_s = 1" /> always-on
                    shared expert captures common grammar/knowledge without redundancy.
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Auxiliary-Loss-Free Bias Update (Wang et al., 2024)
                  </div>
                  <MathFormula
                    tex="\text{Select: } \mathrm{TopK}_i(s_{i,t} + b_i), \qquad \text{Gate: } g_{i,t} = \frac{s'_{i,t}}{\sum_{j \in \text{TopK}} s'_{j,t}}"
                    display
                  />
                  <MathFormula
                    tex="b_i \leftarrow b_i + \gamma \cdot \mathrm{sign}(\bar{c}_{\text{target}} - c_i) \quad (\text{NO gradient on } b_i!)"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.45 }}>
                    Overloaded experts get <MathFormula tex="b_i" /> nudged down (<MathFormula tex="-\gamma" />);
                    underloaded experts get <MathFormula tex="b_i" /> nudged up (<MathFormula tex="+\gamma" />). Crucially,
                    the gating multiplier <MathFormula tex="g_{i,t}" /> uses unperturbed sigmoid/softmax affinities{' '}
                    <MathFormula tex="s_{i,t}" />, zeroing out gradient interference!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="Sequence-Level Balance Guard & Node-Limited Routing">
                  <strong>Shared experts</strong> are always-active FFNs handling common syntax/knowledge across every token; <strong>auxiliary-loss-free balancing</strong> updates selection biases <MathFormula tex="b_i" /> outside backprop so LM gradients stay pure. DeepSeek-V3 retains only a tiny sequence-wise balance term (<MathFormula tex="\alpha = 10^{-4}" />) to prevent per-sequence collapse inside individual documents, and uses sigmoid affinities <MathFormula tex="\sigma(W_g h_t)" /> rather than softmax so multi-expert scores stay decoupled.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two side-by-side upgrades that powered DeepSeek-V3 (671B total / 37B active parameters). In
                the <strong>left panel</strong>, instead of a few giant experts, fine-grained MoE splits capacity into{' '}
                <MathFormula tex="N_r = 256" /> smaller routed experts (<MathFormula tex="K_r = 8" /> active),
                multiplying the number of possible specialist combinations dramatically. Meanwhile, the always-on{' '}
                <strong>shared expert</strong> (<MathFormula tex="K_s = 1" />) absorbs ubiquitous grammar and world
                facts so routed experts don’t waste capacity duplicating them.
              </p>
              <p>
                In the <strong>right panel</strong>, watch the clean separation between <em>which</em> experts run and{' '}
                <em>how strongly</em> they contribute. The dynamic bias <MathFormula tex="b_i" /> enters <strong>only</strong>{' '}
                inside <code>TopK(s + b)</code> and is nudged down (<MathFormula tex="-\gamma" />) whenever expert{' '}
                <MathFormula tex="i" /> is overloaded—with zero gradient flowing into <MathFormula tex="b_i" />! The
                actual gating weight <MathFormula tex="g_{i,t}" /> reads the unperturbed affinity{' '}
                <MathFormula tex="s_{i,t}" />, eliminating the <MathFormula tex="\mathcal{L}_{\text{aux}}" /> loss
                penalty.
              </p>
            </>
          ),
          references: [
            {
              label: 'DeepSeekMoE: Towards Ultimate Expert Specialization',
              authors: 'Dai et al.',
              venue: 'ACL',
              year: 2024,
            },
            {
              label: 'Auxiliary-Loss-Free Load Balancing Strategy for Mixture-of-Experts',
              authors: 'Wang et al.',
              venue: 'arXiv:2408.15664',
              year: 2024,
            },
          ],
        },
        {
          id: 'formal-expressivity-tc0-and-raspl',
          title: 'Formal Expressivity Bounds: Uniform TC⁰ Circuits & RASP-L',
          subtitle: 'Stage 2/4 · Why constant-depth Transformers cannot solve NC¹ tasks in 1 pass, and how CoT & RASP-L explain it',
          tag: 'Foundations · Complexity Bounds',
          fragments: 1,
          takeaway:
            'Constant-depth log-precision Transformers reside in uniform TC^0 (parallelizable in O(1) threshold depth, unable to solve Parity or Boolean Formula Eval in one pass); Chain-of-Thought breaks TC^0 via O(T) serial tokens, while RASP-L predicts algorithmic length generalization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Theorem: Log-Precision Transformers ⊆ Uniform TC⁰
                  </div>
                  <MathFormula
                    tex="\mathsf{AC}^0 \subsetneq \mathsf{TC}^0 \subseteq \mathsf{NC}^1 \subseteq \mathsf{L} \subseteq \mathsf{P}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    <strong>Merrill &amp; Sabharwal (2023):</strong> Any Transformer with fixed depth <MathFormula tex="L" />{' '}
                    and <MathFormula tex="O(\log n)" /> precision floats can be simulated by a constant-depth polynomial-size
                    majority-gate threshold circuit (<MathFormula tex="\mathsf{TC}^0" />). Assuming{' '}
                    <MathFormula tex="\mathsf{TC}^0 \neq \mathsf{NC}^1" />, a single forward pass <em>cannot</em> solve
                    unbounded-length graph reachability, arbitrary boolean formula evaluation, or state-tracking
                    permutations (<MathFormula tex="S_5" />)!
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Breakthrough: Chain-of-Thought &amp; RASP-L Generalization
                  </div>
                  <MathFormula
                    tex="\text{Transformer} + O(T(n))\text{ CoT tokens} \;\Longrightarrow\; \mathsf{TIME}(T(n)) \text{ / }\mathsf{P}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    <strong>Merrill &amp; Sabharwal (ICLR 2024):</strong> Emitting <MathFormula tex="T" /> intermediate
                    Chain-of-Thought tokens restores serial state transitions, breaking out of{' '}
                    <MathFormula tex="\mathsf{TC}^0" />! Meanwhile, <strong>RASP-L</strong> (Zhou et al., ICLR 2024,
                    extending Weiss et al. 2021) shows Transformers length-generalize on tasks (like reverse/addition) iff
                    a short length-invariant RASP program exists.
                  </p>
                </div>
              </div>

              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)', lineHeight: 1.45 }}>
                <strong>Complexity &amp; formal-language glossary:</strong>{' '}
                <MathFormula tex="\mathsf{AC}^0" /> = constant-depth AND/OR circuits ·{' '}
                <strong>uniform <MathFormula tex="\mathsf{TC}^0" /></strong> = constant-depth polynomial-size majority/threshold circuits (<em>uniform</em>: constructible in log space) ·{' '}
                <MathFormula tex="\mathsf{NC}^1" /> = <MathFormula tex="O(\log n)" />-depth fan-in-2 circuits ·{' '}
                <MathFormula tex="\mathsf{L}, \mathsf{P}" /> = log-space / polynomial time ·{' '}
                <strong>RASP-L</strong> = <em>Restricted Access Sequence Processing Language</em> (length-generalizable subset mapping programs to attention + MLP layers).
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Depth vs. Parallelism Trade-Off (Why Test-Time Compute Works)">
                  A fixed-depth Transformer trades <em>sequential depth</em> for <MathFormula tex="O(1)" /> parallel
                  pre-training throughput. For hard multi-hop reasoning (state machines, backtracking, formal verification),
                  you must either increase physical layer depth or allocate sequential <strong>Chain-of-Thought tokens</strong>{' '}
                  (Chapter 12)—explaining test-time scaling mathematically from circuit complexity!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the complexity hierarchy in the <strong>left panel</strong>—it answers a famous practical
                puzzle: why can a huge Transformer write fluent code yet fail to evaluate a deeply nested boolean
                formula or compute parity of a long bitstring in a single forward pass? Because with fixed layer depth{' '}
                <MathFormula tex="L" /> and <MathFormula tex="O(\log n)" /> floating-point precision, every layer acts
                like a constant-depth majority/threshold gate inside uniform <MathFormula tex="\mathsf{TC}^0" />, which
                sits strictly below <MathFormula tex="\mathsf{NC}^1" /> (assuming the standard separation conjecture).
              </p>
              <p>
                The <strong>right panel</strong> shows the escape hatch proved by Merrill &amp; Sabharwal (2024): every
                intermediate <strong>Chain-of-Thought (CoT)</strong> token feeds the previous state back into the next
                pass, turning static depth <MathFormula tex="L" /> into serial depth <MathFormula tex="O(L\cdot T)" />{' '}
                (Chapter 12)! Meanwhile, <strong>RASP-L</strong> gives a concrete programming lens for predicting which
                algorithmic tasks generalize to longer unseen inputs.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Parallelism Tradeoff: Limitations of Log-Precision Transformers',
              authors: 'Merrill & Sabharwal',
              venue: 'TACL',
              year: 2023,
            },
            {
              label: 'The Expressive Power of Transformers with Chain of Thought',
              authors: 'Merrill & Sabharwal',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: 'What Algorithms can Transformers Learn? A Study in Length Generalization (RASP-L)',
              authors: 'Zhou et al.',
              venue: 'ICLR',
              year: 2024,
            },
          ],
        },
        {
          id: 'staff-architecture-decision-and-forensics',
          title: 'Staff/Principal Production Synthesis: Architecture Selection & Loss Forensics',
          subtitle: 'Stage 6 · Choosing attention, positional geometry & MoE routing for frontier vs. edge budgets',
          tag: 'Production · Design Matrix',
          fragments: 1,
          takeaway:
            'Frontier long-context LLMs pair Pre-LN RMSNorm + QK-Norm + high-base/YaRN RoPE (or hybrid NoPE) + GQA/MLA + fine-grained aux-free MoE, while diagnosing loss spikes via logit norms, attention entropy, and expert load variance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Production Transformer Architecture & Stability Forensics Flow"
                actors={[
                  { id: 'norm', label: 'Norm & QK', sublabel: 'Pre-LN + QK-Norm' },
                  { id: 'pos', label: 'Positional', sublabel: 'RoPE / YaRN / NoPE' },
                  { id: 'kv', label: 'KV Design', sublabel: 'GQA vs. MLA' },
                  { id: 'ffn', label: 'FFN / MoE', sublabel: 'SwiGLU / Aux-Free' },
                ]}
                steps={[
                  {
                    from: 'norm',
                    to: 'pos',
                    label: '1. Bound Q, K Norms Before Rotation',
                    detail: 'Apply Pre-LN RMSNorm on residual stream and per-head QK-Norm before RoPE so spectral norm drift cannot collapse softmax entropy.',
                    cost: 'O(B·T·d)',
                  },
                  {
                    from: 'pos',
                    to: 'kv',
                    label: '2. Inject High-Base / Decoupled RoPE',
                    detail: 'Use θ_base ≥ 500k (or YaRN band scaling) for 128K+ context; if using MLA, keep RoPE isolated in the shared 64D decoupled k_t^R channel.',
                    cost: 'Norm=1.0',
                  },
                  {
                    from: 'kv',
                    to: 'ffn',
                    label: '3. Compress KV State (GQA-8 or MLA)',
                    detail: 'For standard dense 7B–70B models, GQA-8 cuts KV cache 8× cleanly; for frontier long-context serving, MLA shrinks cache 28.4× via c_t^{KV} absorption.',
                    cost: '576 elems',
                  },
                  {
                    from: 'ffn',
                    to: 'norm',
                    label: '4. Route Fine-Grained MoE Without Grad Pollution',
                    detail: 'Use fine-grained routed + shared SwiGLU experts with DeepSeek-V3 bias b_i updated outside backprop; monitor max/mean expert load < 1.25×.',
                    kind: 'return',
                    cost: 'Aux-Free',
                  },
                ]}
              />
              <Fragment index={1}>
                <MetricChart
                  title="Representative Modern Transformer Compute vs. Parameter Profiles (Active Params / Token)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Llama-3 8B Dense',
                      sublabel: 'GQA-8 · RoPE θ=500k · SwiGLU',
                      value: 8,
                      displayValue: '8B active / 8B total',
                      tone: 'accent',
                    },
                    {
                      label: 'Mixtral 8×7B MoE',
                      sublabel: 'GQA-8 · Top-2 of 8 · Switch Aux Loss',
                      value: 12.9,
                      displayValue: '12.9B active / 46.7B total',
                      tone: 'warn',
                    },
                    {
                      label: 'DeepSeek-V3 MoE',
                      sublabel: 'MLA (576 KV) · Top-8 of 256 + 1 Shared · Aux-Free',
                      value: 37,
                      displayValue: '37B active / 671B total',
                      tone: 'ok',
                    },
                    {
                      label: 'Llama-3 70B Dense',
                      sublabel: 'GQA-8 · RoPE θ=500k · SwiGLU',
                      value: 70,
                      displayValue: '70B active / 70B total',
                      tone: 'purple',
                    },
                  ]}
                  footnote="Notice DeepSeek-V3 activates ~half the FLOPs per token of a 70B dense model while wielding 671B total capacity and a 3.56× smaller KV cache than GQA-8."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the four hops of the <code>SequenceDiagram</code> from left to right as a practical architecture
                checklist. Start at <strong>Norm &amp; QK</strong>: Pre-LN RMSNorm plus per-head QK-Norm stabilizes
                gradients and stops spectral norm drift before any dot product occurs. Step 2 moves to{' '}
                <strong>Positional</strong>, pairing high-base/YaRN RoPE (or hybrid NoPE) with MLA’s isolated 64-D
                rotary channel when applicable. Step 3 selects <strong>KV Design</strong> (GQA-8 for simple dense
                serving, MLA when long-context memory dominates). Step 4 picks <strong>FFN / MoE</strong>, using
                fine-grained routed + shared experts with auxiliary-loss-free bias <MathFormula tex="b_i" />.
              </p>
              <p>
                Check the log-scale <code>MetricChart</code> below: DeepSeek-V3 activates only 37B parameters per token
                (roughly half of Llama-3 70B Dense) while carrying 671B total capacity and a{' '}
                <MathFormula tex="3.56\times" /> smaller KV cache than GQA-8.
              </p>
            </>
          ),
        },
        {
          id: 'interactive-attention-positional-lab',
          title: 'Interactive Simulator: Attention Scaling, RoPE, MLA & MoE Balancing',
          subtitle: 'Stage 6 · Predict → Observe → Explain across all four core Transformer mechanisms',
          tag: 'Lab · Interactive Simulation',
          fragments: 0,
          takeaway:
            'Interactively toggling 1/√d_k & QK-Norm, RoPE θ_base & Δ, MHA/GQA/MLA cache footprint, and aux-free MoE bias turns abstract formulas into directly verifiable numerical behavior.',
          visual: <AttentionPositionalLab />,
          notes: (
            <>
              <p>
                Lock in a prediction at Step 1 before clicking through each of the four presets—comparing your intuition
                directly against the live SVG numbers makes every formula in Chapter 6 click:
              </p>
              <ol>
                <li>
                  <strong>1/√d_k &amp; Entropy Collapse:</strong> Toggle off <MathFormula tex="1/\sqrt{d_k}" /> at{' '}
                  <MathFormula tex="d_k = 128" /> or <MathFormula tex="256" /> to watch Shannon entropy collapse near
                  0 and max Jacobian drop toward <MathFormula tex="0.000" />; re-enable scaling and QK-Norm to restore
                  healthy routing.
                </li>
                <li>
                  <strong>RoPE Geometry &amp; Extrapolation:</strong> Sweep pair index <MathFormula tex="i" /> and
                  distance <MathFormula tex="\Delta = m - n" />, then raise <MathFormula tex="\theta_{\text{base}}" />{' '}
                  from 10k to 500k to observe slower phase aliasing on long spans.
                </li>
                <li>
                  <strong>MHA vs. GQA vs. DeepSeek MLA:</strong> Push context <MathFormula tex="T" /> up to 128K and
                  compare <MathFormula tex="16{,}384" /> (MHA) vs. <MathFormula tex="2{,}048" /> (GQA-8) vs.{' '}
                  <MathFormula tex="576" /> (MLA) elements per token per layer.
                </li>
                <li>
                  <strong>MoE Collapse vs. Aux-Free Bias:</strong> Skew Expert 0 affinity to 2.2 and compare unbalanced
                  collapse against Switch <MathFormula tex="\mathcal{L}_{\text{aux}}" /> and DeepSeek-V3 bias{' '}
                  <MathFormula tex="b_i" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-moe-and-expressivity',
          title: 'Diagnostic Check: Aux-Free MoE Balancing & TC⁰ Expressivity Bounds',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'DeepSeek-V3 balances experts via non-differentiable selection biases b_i without polluting LM gradients, while Chain-of-Thought tokens overcome the constant-depth TC^0 expressivity ceiling.',
          visual: (
            <CheckQuestion
              scenario="A team observes two issues in their 128-expert Top-4 MoE Transformer (fixed depth L = 32): (1) raising Switch auxiliary loss α = 0.05 eliminates expert overload but degrades validation perplexity by 0.18 nats; (2) the model solves 4-step logic puzzles in 1 forward pass, yet fails completely on evaluating arbitrary 40-operator nested boolean formulas without intermediate tokens."
              prompt="Which pair of diagnoses accurately explains both observations?"
              options={[
                {
                  id: 'a',
                  label: '(1) High α = 0.05 causes expert collapse via gradient clipping; (2) Nested boolean formulas sit in AC⁰, so wider d_model solves them in 1 pass',
                  detail: 'Higher α forces uniformity (prevents collapse) at the cost of LM loss conflict, and boolean formula evaluation is NC^1-complete—outside TC^0 (and AC^0) for fixed depth L.',
                },
                {
                  id: 'b',
                  label: '(1) Switch aux loss should be applied only during greedy decoding; (2) Swapping SwiGLU for ReLU lifts fixed-depth Transformers from TC⁰ to PSPACE',
                  detail: 'Load-balancing loss is a training regularizer (not applied at inference), and activation function choice does not escape uniform TC^0 for fixed depth L.',
                },
                {
                  id: 'c',
                  label: '(1) Switching GQA to MQA eliminates MoE routing imbalance; (2) RASP-L proves fixed-depth Transformers evaluate arbitrary NC¹ circuits without CoT',
                  detail: 'Attention KV sharing does not balance FFN expert routing, and Merrill & Sabharwal proved log-precision fixed-depth Transformers sit inside TC^0.',
                },
                {
                  id: 'd',
                  label: '(1) Switch α = 0.05 conflicts with LM loss — use DeepSeek aux-free bias b_i; (2) Fixed-depth Transformers sit in TC⁰ (below NC¹), so add CoT tokens',
                  detail: 'Correct: aux-free bias b_i balances Top-k selection without LM gradient interference, and O(T) Chain-of-Thought tokens break the constant-depth TC^0 circuit barrier.',
                },
              ]}
              correctId="d"
              explanation="(1) Large Switch auxiliary loss coefficients α force the router to optimize load uniformity against language-modeling accuracy; DeepSeek-V3 solves this by adjusting a non-differentiable bias b_i exclusively inside TopK(s_{i,t} + b_i) while computing gating weights from pure affinities s_{i,t}. (2) By Merrill & Sabharwal (2023, 2024), fixed-depth log-precision Transformers are bounded by uniform TC^0 and cannot solve NC^1-complete boolean formula evaluation in a single forward pass unless granted sequential Chain-of-Thought tokens."
            />
          ),
          notes: (
            <>
              <p>
                This concludes Chapter 6: you now hold the complete mathematical, geometric, memory-compression, sparse
                routing, and circuit-complexity toolkit for Transformer architectures—connecting State Space Models
                (Ch 5) to Pre-Training Scaling Laws (Ch 11), Test-Time Compute (Ch 12), and Mechanistic Interpretability
                (Ch 14), while Chapter 7 next turns to Graph Neural Networks and Geometric Deep Learning.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
