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
import { TensorEinsumDecompLab } from './labs/TensorEinsumDecompLab';

function CpVsTuckerVsTtSvg() {
  return (
    <svg
      viewBox="0 0 820 224"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of CP rank-1 sum, Tucker core plus orthonormal bases, and Tensor Train 1D core chain architectures and parameter scaling"
    >
      {/* Panel 1: CP Decomposition */}
      <rect x="12" y="10" width="252" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="138" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        1. CP (CANDECOMP / PARAFAC)
      </text>
      <text x="138" y="47" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sum of R rank-1 outer products
      </text>

      {/* Rank-1 visual */}
      <rect x="34" y="64" width="208" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="138" y="88" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        𝒳 ≈ ∑ (r=1..R) a_r ∘ b_r ∘ c_r
      </text>
      <text x="138" y="108" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        Diagonal Core (only i=j=k)
      </text>
      <text x="138" y="124" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unique under Kruskal condition!
      </text>

      <rect x="28" y="148" width="220" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="138" y="168" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Params: O(d · n · R)
      </text>
      <text x="138" y="186" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Risk: Non-closed set (CP swamp)
      </text>

      {/* Panel 2: Tucker / HOSVD */}
      <rect x="284" y="10" width="252" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        2. Tucker / HOSVD
      </text>
      <text x="410" y="47" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Dense Core 𝒢 ×₁ U⁽¹⁾ ×₂ U⁽²⁾ ×₃ U⁽³⁾
      </text>

      <rect x="306" y="64" width="208" height="72" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      {/* Core cube + 3 factor legs */}
      <rect x="388" y="80" width="44" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="410" y="102" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        𝒢
      </text>
      <line x1="388" y1="98" x2="352" y2="98" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="334" y="101" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">U⁽¹⁾</text>
      <line x1="432" y1="98" x2="468" y2="98" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="486" y="101" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">U⁽³⁾</text>
      <line x1="410" y1="116" x2="410" y2="128" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="434" y="128" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">U⁽²⁾</text>

      <rect x="300" y="148" width="220" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="168" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Params: O(d · n · R + Rᵈ)
      </text>
      <text x="410" y="186" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Closed &amp; √d quasi-opt, but Rᵈ!
      </text>

      {/* Panel 3: Tensor Train / MPS */}
      <rect x="556" y="10" width="252" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="682" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        3. Tensor Train (TT / MPS)
      </text>
      <text x="682" y="47" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1D Chain of 3D Cores (r_k-1 × n × r_k)
      </text>

      <rect x="578" y="64" width="208" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      {/* 4 linked MPS cores */}
      {[0, 1, 2, 3].map((k) => {
        const cx = 608 + k * 48;
        return (
          <g key={k}>
            <circle cx={cx} cy="92" r="13" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
            <text x={cx} y="95" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              G_{k + 1}
            </text>
            <line x1={cx} y1="105" x2={cx} y2="122" stroke="var(--text-muted)" strokeWidth="1.5" />
            {k < 3 && <line x1={cx + 13} y1="92" x2={cx + 35} y2="92" stroke="var(--ok)" strokeWidth="2" />}
          </g>
        );
      })}
      <text x="682" y="131" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        r₀ = 1 — r₁ — r₂ — r₃ — r₄ = 1
      </text>

      <rect x="572" y="148" width="220" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="682" y="168" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Params: O(d · n · r²) [NO Rᵈ!]
      </text>
      <text x="682" y="186" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Closed + TT-SVD ≤ √(d−1) · Err_best
      </text>
    </svg>
  );
}

export const tensorDecompositionsAndProductionTopic: Topic = {
  id: 'tensor-decompositions-and-production',
  number: '7.2',
  title: 'CP, Tucker / HOSVD, Tensor Train (MPS) & SOTA Contraction Engines',
  summary:
    'Decompose higher-order tensors with CP Alternating Least Squares (ALS) via Khatri–Rao MTTKRP, Tucker/HOSVD with its √N quasi-optimality bound, and Tensor Train (TT / MPS) in O(d n r²) avoiding the curse of dimensionality; then explore 2024–2026 cotengra hypergraph planners, LLM/MoE tensor compression, quantum MPS simulation, and TensorEinsumDecompLab.',
  status: 'ready',
  sections: [
    {
      id: 'cp-als-and-tucker-hosvd',
      number: '7.2.1',
      title: 'CP (CANDECOMP/PARAFAC) via ALS & Tucker Decomposition / HOSVD',
      depth: 'mechanism',
      summary:
        'Solve CP subproblems with Khatri–Rao Matricized Tensor Times Khatri–Rao Product (MTTKRP) and Hadamard Gram collapse; construct orthogonal Tucker approximations via one-pass HOSVD / ST-HOSVD and verify the √N Frobenius error bound.',
      prerequisites: [
        'Section 7.1.1 (Khatri–Rao & Mode-n Unfolding)',
        'Section 7.1.2 (n-Mode Products & Multilinear Rank)',
      ],
      terms: [
        'CP Decomposition (CANDECOMP/PARAFAC)',
        'Alternating Least Squares (ALS)',
        'MTTKRP',
        'Tucker Decomposition',
        'Higher-Order SVD (HOSVD)',
        'ST-HOSVD / HOOI',
      ],
      slides: [
        {
          id: 'cp-als-mttkrp',
          title: 'CP Decomposition via Alternating Least Squares (ALS) & MTTKRP',
          subtitle: 'Stage 3 — Turning a Non-Convex N-Way Fit into Exact Linear Least Squares',
          tag: 'Mechanism · Section 7.2.1',
          fragments: 2,
          takeaway:
            'Fixing N−1 factor matrices turns CP into a linear least-squares update A⁽ⁿ⁾ ← (X_(n) V⁽ⁿ⁾) [(A⁽¹⁾ᵀA⁽¹⁾) * …]⁺, where MTTKRP X_(n) V⁽ⁿ⁾ dominates runtime.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CpVsTuckerVsTtSvg />
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Shape &amp; Rank Legend:</strong> For a 3-way tensor{' '}
                  <MathFormula tex="\mathcal{X} \in \mathbb{R}^{I_1 \times I_2 \times I_3}" />, CP stores 3 factor
                  matrices <MathFormula tex="A \in \mathbb{R}^{I_1 \times R}" />,{' '}
                  <MathFormula tex="B \in \mathbb{R}^{I_2 \times R}" />,{' '}
                  <MathFormula tex="C \in \mathbb{R}^{I_3 \times R}" /> whose columns <MathFormula tex="a_r, b_r, c_r" />{' '}
                  form <MathFormula tex="R" /> rank-1 blocks: <MathFormula tex="(a_r \circ b_r \circ c_r)_{ijk} = a_{ir} b_{jr} c_{kr}" />.
                  (E.g. a <MathFormula tex="2\times 2\times 2" /> rank-1 tensor stores just <MathFormula tex="2+2+2=6" />{' '}
                  numbers instead of 8!)
                </div>
              </div>

              <Fragment index={1}>
                <Derivation
                  title="CP-ALS Update via Khatri–Rao Matricization (3rd-Order Case)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Mode-1 Unfolded CP Objective (Fix B, C; Solve for A)',
                      tex: '\\min_{A \\in \\mathbb{R}^{I_1 \\times R}} \\left\\| X_{(1)} - A\\,(C \\odot B)^T \\right\\|_F^2',
                      note: 'Multilinear in (A, B, C), yet strictly convex linear least squares in A once B and C are frozen!',
                    },
                    {
                      label: 'Normal Equations via Khatri–Rao Gram Collapse',
                      tex: 'A_{\\text{new}} = \\underbrace{\\left(X_{(1)} (C \\odot B)\\right)}_{\\text{MTTKRP } \\in \\mathbb{R}^{I_1 \\times R}} \\, \\underbrace{\\left((C^T C) * (B^T B)\\right)^{\\dagger}}_{\\text{Tiny } R \\times R \\text{ inverse!}}',
                      note: 'Never form C ⊙ B ∈ ℝ^{(I₂I₃)×R} for the Gram matrix — multiply tiny R×R Gram factors elementwise!',
                    },
                    {
                      label: 'Column Normalization & Residual Cycling',
                      tex: '\\lambda_r \\leftarrow \\|a_r\\|_2, \\quad a_r \\leftarrow a_r / \\lambda_r, \\qquad \\text{cycle } A \\to B \\to C',
                      note: 'Rescaling columns prevents float overflow/underflow along flat scaling symmetries, though De Silva–Lim swamps can still cause paired opposing columns to blow up.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Kruskal Uniqueness & the MTTKRP Memory Bottleneck">
                  Unlike 2D SVD (which is only unique up to orthogonal rotation), CP is{' '}
                  <strong>essentially unique</strong> (up to permutation and column scaling) under Kruskal’s condition{' '}
                  <MathFormula tex="k_A + k_B + k_C \ge 2R + 2" />! The computational bottleneck is{' '}
                  <strong>MTTKRP</strong> (<MathFormula tex="X_{(n)} V^{(n)}" />), which sparse/streaming CP engines
                  fuse without ever materializing <MathFormula tex="V^{(n)} = C \odot B" /> in HBM.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three architecture panels in the diagram from left to right before stepping through the
                CP-ALS derivation:
              </p>
              <ul>
                <li>
                  <strong>CP (Panel 1) vs. Tucker (Panel 2):</strong> CP restricts interactions to a strictly{' '}
                  <em>diagonal</em> core (only matching indices <MathFormula tex="a_r, b_r, c_r" /> multiply), keeping
                  parameter count linear in order <MathFormula tex="d" />. Under Kruskal’s <MathFormula tex="k" />-rank
                  condition, the rank-1 components are <em>essentially unique</em>—making CP a favorite for
                  interpretable latent factors in neuroscience, chemometrics, and recommender systems.
                </li>
                <li>
                  <strong>How to read the Derivation:</strong> Freezing <MathFormula tex="B" /> and <MathFormula tex="C" />{' '}
                  turns a hard non-convex problem into ordinary linear least squares for <MathFormula tex="A" />. The
                  normal equations split into two pieces: the tiny <MathFormula tex="R \times R" /> Hadamard Gram inverse
                  (cheap!) and the <strong>MTTKRP</strong> <MathFormula tex="X_{(1)}(C \odot B)" /> (the runtime
                  bottleneck).
                </li>
                <li>
                  <strong>Production Caveat ("Swamps"):</strong> Near collinear factors or De Silva–Lim boundaries,
                  plain ALS zig-zags slowly; damped Gauss–Newton / Levenberg–Marquardt escapes swamps dramatically
                  faster.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Three-way arrays: rank and uniqueness of trilinear decompositions',
              authors: 'Kruskal, J. B.',
              venue: 'Linear Algebra and its Applications, 18(2):95–138',
              year: 1977,
            },
          ],
        },
        {
          id: 'tucker-hosvd-bound',
          title: 'Tucker Decomposition, Higher-Order SVD (HOSVD) & the √N Quasi-Optimality Bound',
          subtitle: 'Stage 2/3 — Deterministic One-Pass Orthonormal Compression',
          tag: 'Mechanism · Section 7.2.1',
          fragments: 1,
          takeaway:
            'HOSVD computes top-R_n left singular vectors of each mode unfolding X_(n) and projects the core 𝒢 = 𝒳 ×₁ U⁽¹⁾ᵀ … ×_N U⁽ᴺ⁾ᵀ, guaranteeing error ≤ √N · ‖𝒳 − 𝒳*‖_F.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.75rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Tucker Notation &amp; Shapes:</strong> Original tensor{' '}
                  <MathFormula tex="\mathcal{X} \in \mathbb{R}^{I_1 \times \dots \times I_N}" /> compresses into a
                  smaller dense core <MathFormula tex="\mathcal{G} \in \mathbb{R}^{R_1 \times \dots \times R_N}" /> plus
                  orthonormal factor matrices <MathFormula tex="U^{(n)} \in \mathbb{R}^{I_n \times R_n}" /> (with{' '}
                  <MathFormula tex="R_n \le I_n" />). The <MathFormula tex="\sigma_i^{(n)}" /> are the singular values of
                  unfolding <MathFormula tex="X_{(n)}" />.
                </div>
              </div>
              <Derivation
                title="De Lathauwer–De Moor–Vandewalle (2000) HOSVD Error Theorem"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Compute Mode-n SVD & Truncate to Rank R_n',
                    tex: 'X_{(n)} = U^{(n)} \\Sigma^{(n)} {V^{(n)}}^T \\implies U_{\\le R_n}^{(n)} \\in \\mathbb{R}^{I_n \\times R_n}, \\quad P_n := U_{\\le R_n}^{(n)} {U_{\\le R_n}^{(n)}}^T',
                    note: 'Each P_n is an orthogonal projector along mode n whose discarded tail energy is ∑_{i>R_n} (σ_i^{(n)})².',
                  },
                  {
                    label: 'Project Core Tensor & Reconstruct HOSVD Approximation',
                    tex: '\\mathcal{G} = \\mathcal{X} \\times_1 {U_{\\le R_1}^{(1)}}^T \\dots \\times_N {U_{\\le R_N}^{(N)}}^T, \\qquad \\hat{\\mathcal{X}}_{\\text{HOSVD}} = \\mathcal{X} \\times_1 P_1 \\dots \\times_N P_N',
                    note: 'By orthogonal invariance, ‖𝒳 − 𝒳̂‖_F² = ‖𝒳‖_F² − ‖𝒢‖_F² (Pythagoras in tensor Frobenius space!).',
                  },
                  {
                    label: 'Telescoping Orthogonal Projections Yield Tail Sum Bound',
                    tex: '\\|\\mathcal{X} - \\hat{\\mathcal{X}}_{\\text{HOSVD}}\\|_F^2 \\le \\sum_{n=1}^N \\|\\mathcal{X} - \\mathcal{X} \\times_n P_n\\|_F^2 = \\sum_{n=1}^N \\sum_{i > R_n} \\left(\\sigma_i^{(n)}\\right)^2',
                    note: 'Because P_k are contractions (‖P_k‖₂ = 1), telescoping mode-by-mode errors never amplify!',
                  },
                  {
                    label: 'Quasi-Optimality Relative to Best Multilinear-(R₁,…,R_N) Tensor 𝒳*',
                    tex: '\\|\\mathcal{X} - \\hat{\\mathcal{X}}_{\\text{HOSVD}}\\|_F \\le \\sqrt{N}\\, \\|\\mathcal{X} - \\mathcal{X}^*_{\\text{best}}\\|_F',
                    note: 'Each mode tail is ≤ ‖𝒳 − 𝒳*‖_F by Eckart–Young on X_(n), so summing N modes gives at most √N× optimal error in ONE pass!',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      ST-HOSVD (Vannieuwenhoven et al. 2012)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Instead of running all <MathFormula tex="N" /> SVDs on the giant original tensor{' '}
                      <MathFormula tex="\mathcal{X}" />, <strong>Sequentially Truncated HOSVD</strong> shrinks mode 1
                      immediately (<MathFormula tex="I_1 \to R_1" />) before unfolding mode 2! Each subsequent SVD shrinks
                      exponentially while keeping the exact same <MathFormula tex="\sqrt{N}" /> error bound.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      HOOI (Higher-Order Orthogonal Iteration)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Initializes with ST-HOSVD, then alternates maximizing{' '}
                      <MathFormula tex="\|\mathcal{X} \times_1 {U^{(1)}}^T \dots \times_N {U^{(N)}}^T\|_F^2" /> by
                      taking the top-<MathFormula tex="R_n" /> left singular vectors of the mode-<MathFormula tex="n" />{' '}
                      projected tensor <MathFormula tex="\mathcal{Y}_{(-n)}" /> until convergence.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four steps of the HOSVD proof—it is one of the cleanest arguments in all of numerical
                multilinear algebra:
              </p>
              <ul>
                <li>
                  <strong>Generalizing 2D SVD:</strong> When <MathFormula tex="N = 2" />,{' '}
                  <MathFormula tex="X = U \Sigma V^T" /> has a <em>diagonal</em> core <MathFormula tex="G = \Sigma" />.
                  For <MathFormula tex="N \ge 3" />, the core <MathFormula tex="\mathcal{G}" /> is no longer diagonal;
                  instead it is <em>all-orthogonal</em> (every pair of slices along the same mode is orthogonal), and
                  orthogonal invariance gives Pythagoras: <MathFormula tex="\|\mathcal{X} - \hat{\mathcal{X}}\|_F^2 = \|\mathcal{X}\|_F^2 - \|\mathcal{G}\|_F^2" />.
                </li>
                <li>
                  <strong>Why <MathFormula tex="\sqrt{N}" /> appears:</strong> Each orthogonal projector{' '}
                  <MathFormula tex="P_n" /> satisfies <MathFormula tex="\|P_n\|_2 = 1" />, so telescoping mode-by-mode
                  truncations never amplify prior errors. Each mode’s discarded tail energy is bounded by the true
                  optimal error, so summing <MathFormula tex="N" /> modes yields at most <MathFormula tex="\sqrt{N}" />{' '}
                  times optimal in <em>one deterministic pass</em>.
                </li>
                <li>
                  <strong>ST-HOSVD vs. HOOI:</strong> Always use ST-HOSVD in practice to shrink modes immediately
                  before the next SVD; run a few HOOI sweeps afterward only if you need the last few percent of accuracy.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Multilinear Singular Value Decomposition',
              authors: 'De Lathauwer, L., De Moor, B., & Vandewalle, J.',
              venue: 'SIAM Journal on Matrix Analysis and Applications (SIMAX), 21(4):1253–1278',
              year: 2000,
            },
            {
              label: 'A New Truncation Strategy for the Higher-Order Singular Value Decomposition (ST-HOSVD)',
              authors: 'Vannieuwenhoven, N., Vandebril, R., & Meerbergen, K.',
              venue: 'SIAM Journal on Scientific Computing, 34(2):A1027–A1052',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-cp-vs-tucker-hosvd',
          title: 'Diagnostic Check: CP-ALS MTTKRP vs. Tucker HOSVD Quasi-Optimality',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'ST-HOSVD shrinks tensor dimensions sequentially across modes while retaining the √N quasi-optimality bound relative to best multilinear rank-(R₁,…,R_N) approximation.',
          visual: (
            <CheckQuestion
              scenario="You compress a 4D convolutional kernel tensor 𝒲 ∈ ℝ^{256 × 256 × 3 × 3} using HOSVD / ST-HOSVD to multilinear rank (32, 32, 3, 3)."
              prompt="Which statement accurately captures ST-HOSVD and the HOSVD error guarantee?"
              options={[
                {
                  id: 'a',
                  label: 'HOSVD guarantees exact global optimality ‖𝒲 − 𝒲̂‖_F = ‖𝒲 − 𝒲*‖_F without running HOOI',
                  detail: 'In general N ≥ 3, one-pass HOSVD is within √N = 2× of optimal, not always strictly equal.',
                },
                {
                  id: 'b',
                  label: 'ST-HOSVD reduces mode-2 SVD cost by projecting mode 1 first (256→32) and guarantees ‖𝒲 − 𝒲̂‖_F ≤ √4 · ‖𝒲 − 𝒲*‖_F = 2 · ‖𝒲 − 𝒲*‖_F',
                  detail: 'Sequential projection shrinks remaining unfoldings immediately while preserving the √N=2 quasi-optimality bound.',
                },
                {
                  id: 'c',
                  label: 'ST-HOSVD replaces the core tensor 𝒢 with a diagonal vector like CP-ALS',
                  detail: 'Tucker cores remain dense 4D arrays of shape 32×32×3×3 (all-orthogonal, not diagonal).',
                },
                {
                  id: 'd',
                  label: 'Mode-1 unfolding W_(1) ∈ ℝ^{256×2304} cannot be truncated by SVD unless 𝒲 is symmetric',
                  detail: 'SVD works on any rectangular real or complex matrix without symmetry.',
                },
              ]}
              correctId="b"
              explanation="In 4D, N = 4, so the De Lathauwer et al. / Vannieuwenhoven et al. quasi-optimality theorem guarantees ‖𝒲 − 𝒲̂‖_F ≤ √4 · ‖𝒲 − 𝒲*‖_F = 2 ‖𝒲 − 𝒲*‖_F! Moreover, ST-HOSVD projects mode 1 first (shrinking 256×256×3×3 → 32×256×3×3) so mode 2’s SVD runs on a 256×288 matrix instead of 256×2304 (an 8× speedup before modes 3–4 even start)."
            />
          ),
          notes: (
            <>
              <p>
                Check every option against the 4D Tucker / ST-HOSVD mechanics:
              </p>
              <ul>
                <li>
                  <strong>Option B (correct):</strong> With <MathFormula tex="N = 4" /> modes, HOSVD / ST-HOSVD
                  guarantees error at most <MathFormula tex="\sqrt{4} = 2\times" /> the intractable global optimum.
                  Projecting mode 1 first shrinks the tensor from <MathFormula tex="256\times 256\times 3\times 3" />{' '}
                  to <MathFormula tex="32\times 256\times 3\times 3" />, cutting mode 2’s SVD columns by 8× (from{' '}
                  <MathFormula tex="2304" /> down to <MathFormula tex="288" />)!
                </li>
                <li>
                  <strong>Why A, C, D fail:</strong> Only in 2D (<MathFormula tex="N=2" />, Eckart–Young) is one-pass
                  SVD globally optimal (A); Tucker cores remain dense <MathFormula tex="32\times 32\times 3\times 3" />{' '}
                  arrays, not diagonal vectors (C); and SVD works on <em>every</em> rectangular matrix without symmetry (D).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'tensor-train-mps-curse',
      number: '7.2.2',
      title: 'Tensor Train (TT / MPS): Beating the Curse of Dimensionality & Bond Cliffs',
      depth: 'internals',
      summary:
        'Eliminate Tucker’s exponential O(R^d) core via Oseledets’ Tensor Train / Matrix Product States in O(d n r²) storage, derive the TT-SVD sequential algorithm and √(d−1) error bound, and diagnose bond-dimension entanglement truncation cliffs.',
      prerequisites: [
        'Section 7.2.1 (Tucker / HOSVD & Core Size)',
        'Chapter 6 (Thin SVD & Singular Value Decay)',
      ],
      terms: [
        'Tensor Train (TT)',
        'Matrix Product State (MPS)',
        'TT-SVD Algorithm',
        'Bond Dimension (TT-Rank)',
        'Schmidt Rank / Entanglement Cliff',
      ],
      slides: [
        {
          id: 'tensor-train-avoiding-curse',
          title: 'Why Tucker Still Breaks at High Order d — And How Tensor Train Scales as O(d n r²)',
          subtitle: 'Stage 2/3 — Factoring the Exponential Core into a 1D Matrix Product Chain',
          tag: 'Internals · Section 7.2.2',
          fragments: 2,
          takeaway:
            'Tucker stores a d-dimensional core of size R^d (exponential in d!), whereas Tensor Train (MPS) chains 3D cores of size r_{k-1} × n_k × r_k to compress n^d entries into O(d n r²) parameters.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Oseledets (2011) Tensor Train / Matrix Product State Representation
                </div>
                <MathFormula
                  tex="\mathcal{X}(i_1, i_2, \dots, i_d) = \sum_{\alpha_1=1}^{r_1} \dots \sum_{\alpha_{d-1}=1}^{r_{d-1}} G_1(1, i_1, \alpha_1)\, G_2(\alpha_1, i_2, \alpha_2) \cdots G_d(\alpha_{d-1}, i_d, 1) = \mathbf{G}_1[i_1] \, \mathbf{G}_2[i_2] \cdots \mathbf{G}_d[i_d]"
                  display
                />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Each physical index <MathFormula tex="i_k \in \{1, \dots, n_k\}" /> selects an{' '}
                  <MathFormula tex="r_{k-1} \times r_k" /> slice matrix <MathFormula tex="\mathbf{G}_k[i_k]" />, with
                  boundary ranks <MathFormula tex="r_0 = r_d = 1" /> so the chain product evaluates to a scalar!
                </div>
                <div style={{ marginTop: '0.45rem', background: 'var(--bg-subtle)', padding: '0.4rem 0.6rem', borderRadius: '6px', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong>Tiny Worked Evaluation (<MathFormula tex="d=3, n=2, r=2" />):</strong> Given slices{' '}
                  <MathFormula tex="\mathbf{G}_1[0] = \begin{bmatrix}1 &amp; 2\end{bmatrix}" /> (<MathFormula tex="1\times 2" />),{' '}
                  <MathFormula tex="\mathbf{G}_2[1] = \begin{bmatrix}3 &amp; 0\\ 1 &amp; 2\end{bmatrix}" /> (<MathFormula tex="2\times 2" />), and{' '}
                  <MathFormula tex="\mathbf{G}_3[0] = \begin{bmatrix}2\\ 1\end{bmatrix}" /> (<MathFormula tex="2\times 1" />):{' '}
                  <MathFormula tex="\mathcal{X}(0,1,0) = \begin{bmatrix}1 &amp; 2\end{bmatrix}\begin{bmatrix}3 &amp; 0\\ 1 &amp; 2\end{bmatrix}\begin{bmatrix}2\\ 1\end{bmatrix} = \begin{bmatrix}5 &amp; 4\end{bmatrix}\begin{bmatrix}2\\ 1\end{bmatrix} = 14" />!
                </div>
              </div>

              <Fragment index={1}>
                <MetricChart
                  title="Parameter Explosion Comparison at d = 20 Modes, n = 4 States/Mode (4²⁰ ≈ 1.1 × 10¹² Total Entries)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Dense Tensor (4²⁰ entries)',
                      sublabel: 'FP32 memory: 4.4 Terabytes',
                      value: 1099511627776,
                      displayValue: '1.10 × 10¹² params (4.4 TB)',
                      tone: 'danger',
                    },
                    {
                      label: 'Tucker with Tiny Rank R = 4 (4²⁰ core!)',
                      sublabel: 'Core R^d still explodes exponentially!',
                      value: 1099511628096,
                      displayValue: '1.10 × 10¹² params (Fails!)',
                      tone: 'danger',
                    },
                    {
                      label: 'Tensor Train / MPS (r = 16)',
                      sublabel: '2·4·16 + 18·4·16² = 18,560 floats',
                      value: 18560,
                      displayValue: '18,560 params (74 KB!)',
                      tone: 'ok',
                    },
                    {
                      label: 'CP Decomposition (R = 64)',
                      sublabel: 'd·n·R = 20·4·64 = 5,120 floats (no SVD stability)',
                      value: 5120,
                      displayValue: '5,120 params (ill-posed)',
                      tone: 'accent',
                    },
                  ]}
                  footnote="At d = 20 (a 20-qubit quantum state or 20-feature tabular/polynomial grid), Tucker’s R^d core is useless—while TT(r=16) fits inside L1/L2 CPU cache!"
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Curse of Dimensionality Cured — Linear in Order d">
                  For uniform mode size <MathFormula tex="n" /> and bond dimension <MathFormula tex="r" />, TT stores{' '}
                  <MathFormula tex="2nr + (d - 2)nr^2 = O(d n r^2)" /> parameters, supports exact inner products{' '}
                  <MathFormula tex="\langle \mathcal{X}, \mathcal{Y} \rangle" /> in <MathFormula tex="O(d n r^3)" />{' '}
                  FLOPs without decompressing, and forms a <strong>closed</strong> algebraic manifold (best rank-
                  <MathFormula tex="(r_1, \dots, r_{d-1})" /> TT approximation ALWAYS exists!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the tiny <MathFormula tex="d = 3" /> worked evaluation first: indexing into{' '}
                <MathFormula tex="(i_1, i_2, i_3)" /> simply picks one row vector, one square transfer matrix, and one
                column vector, multiplying <MathFormula tex="(1\times r_1)(r_1\times r_2)(r_2\times 1) \to \text{scalar}" />.
                That matrix-chain picture explains why two different fields independently invented it:
              </p>
              <ul>
                <li>
                  <strong>Two names, one math:</strong> Numerical linear algebra calls it{' '}
                  <strong>Tensor Train (TT)</strong> (Oseledets, 2011), while condensed-matter and quantum physics call
                  it a <strong>Matrix Product State (MPS)</strong> (White’s DMRG, 1992).
                </li>
                <li>
                  <strong>Reading the chart (Fragment 1):</strong> At <MathFormula tex="d = 20, n = 4" />, even a tiny
                  Tucker rank <MathFormula tex="R = 4" /> leaves a <MathFormula tex="4^{20}" /> core—zero compression!
                  Tensor Train cuts storage from 4.4 TB down to 74 KB because each core only connects to its two
                  immediate neighbors along the 1D chain.
                </li>
                <li>
                  <strong>Bonus — TT-Matrix (MPO):</strong> Splitting each weight matrix’s input and output dims into
                  paired axes <MathFormula tex="(m_k, n_k)" /> upgrades 3D cores into 4D{' '}
                  <strong>Matrix Product Operators (MPOs)</strong> for compressing giant neural linear layers.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Tensor-Train Decomposition',
              authors: 'Oseledets, I. V.',
              venue: 'SIAM Journal on Scientific Computing, 33(5):2295–2317',
              year: 2011,
            },
          ],
        },
        {
          id: 'tt-svd-and-entanglement-cliff',
          title: 'TT-SVD Algorithm, TT-Rank Bounds & Bond-Dimension Entanglement Cliffs',
          subtitle: 'Stage 3/4 — Sequential Schmidt Cuts & Area-Law vs. Volume-Law Breakdown',
          tag: 'Internals · Section 7.2.2',
          fragments: 1,
          takeaway:
            'TT-SVD runs d−1 sequential SVDs across prefix/suffix bipartitions with global error ≤ √(∑ ε_k²), but capping bond dimension r below a cut’s Schmidt rank triggers an abrupt entanglement cliff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.75rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Tucker Notation &amp; Shapes:</strong> Original tensor{' '}
                  <MathFormula tex="\mathcal{X} \in \mathbb{R}^{I_1 \times \dots \times I_N}" /> compresses into a
                  smaller dense core <MathFormula tex="\mathcal{G} \in \mathbb{R}^{R_1 \times \dots \times R_N}" /> plus
                  orthonormal factor matrices <MathFormula tex="U^{(n)} \in \mathbb{R}^{I_n \times R_n}" /> (with{' '}
                  <MathFormula tex="R_n \le I_n" />). The <MathFormula tex="\sigma_i^{(n)}" /> are the singular values of
                  unfolding <MathFormula tex="X_{(n)}" />.
                </div>
              </div>
              <Derivation
                title="Sequential TT-SVD Algorithm & Exact Global Error Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Bipartition Unfolding Matrix at Cut k',
                    tex: 'X_{\\langle k \\rangle} \\in \\mathbb{R}^{(n_1 \\cdots n_k) \\times (n_{k+1} \\cdots n_d)}, \\qquad r_k^{\\text{exact}} = \\text{rank}(X_{\\langle k \\rangle}) \\text{ (Schmidt rank!)}',
                    note: 'The minimal exact TT-rank r_k equals the matrix rank across cut (1…k | k+1…d) — identical to quantum Schmidt rank!',
                  },
                  {
                    label: 'Step-1 Reshape & Truncated SVD',
                    tex: 'C_1 := \\text{reshape}(\\mathcal{X}, [n_1,\\, n_2 \\cdots n_d]) \\approx U_1 \\Sigma_1 V_1^T, \\quad G_1 = \\text{reshape}(U_1, [1, n_1, r_1])',
                    note: 'Discard singular values with squared tail ≤ ε₁²; pass compressed remainder C_2 = Σ₁ V₁ᵀ (shape r₁ × n₂…n_d) onward.',
                  },
                  {
                    label: 'Inductive Step k = 2 … d − 1',
                    tex: 'C_k \\leftarrow \\text{reshape}(C_k, [r_{k-1} n_k,\\; n_{k+1} \\cdots n_d]) \\approx U_k \\Sigma_k V_k^T, \\quad G_k = \\text{reshape}(U_k, [r_{k-1}, n_k, r_k])',
                    note: 'Because U_k has orthonormal columns, every core G_1…G_{d-1} is automatically left-orthogonal!',
                  },
                  {
                    label: 'Exact Oseledets Global Approximation Bound',
                    tex: '\\|\\mathcal{X} - \\hat{\\mathcal{X}}_{\\text{TT-SVD}}\\|_F \\le \\sqrt{\\sum_{k=1}^{d-1} \\epsilon_k^2} \\le \\sqrt{d - 1}\\, \\|\\mathcal{X} - \\mathcal{X}^*_{\\text{TT}}\\|_F',
                    note: 'Setting per-cut tolerance ε_k = (δ / √(d−1)) ‖𝒳‖_F guarantees total relative Frobenius error ≤ δ!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="Algorithmic Cliff: Bond-Dimension Entanglement Truncation">
                  When modes <MathFormula tex="(1\dots k)" /> and <MathFormula tex="(k+1\dots d)" /> share strong
                  long-range correlations (volume-law entanglement, e.g. scrambling permutations or deep random quantum
                  circuits), singular values of <MathFormula tex="X_{\langle k \rangle}" /> stay nearly flat at{' '}
                  <MathFormula tex="1/\sqrt{2^k}" /> instead of decaying exponentially. Capping bond dimension{' '}
                  <MathFormula tex="r_k" /> below this flat plateau drops massive Frobenius energy instantaneously—an{' '}
                  <strong>entanglement truncation cliff</strong> where fidelity collapses!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the TT-SVD derivation as a zip-like left-to-right sweep peeling off one physical mode at a time:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Bipartition Rank = TT-Rank):</strong> Cut the chain between modes{' '}
                  <MathFormula tex="k" /> and <MathFormula tex="k+1" />. The minimum exact bond dimension{' '}
                  <MathFormula tex="r_k" /> is literally the 2D matrix rank of <MathFormula tex="X_{\langle k \rangle}" />
                  —identical to the <em>Schmidt rank</em> in quantum physics.
                </li>
                <li>
                  <strong>Steps 2–3 (Core Peeling):</strong> Each truncated SVD folds the orthonormal{' '}
                  <MathFormula tex="U_k" /> into core <MathFormula tex="G_k" /> and passes the much smaller remainder{' '}
                  <MathFormula tex="\Sigma_k V_k^T" /> rightward. By Step <MathFormula tex="d - 1" />, all{' '}
                  <MathFormula tex="d - 1" /> truncation errors combine via Pythagoras inside{' '}
                  <MathFormula tex="\sqrt{\sum \epsilon_k^2}" />.
                </li>
                <li>
                  <strong>Why Mode Ordering Matters (Entanglement Cliff):</strong> Unlike Tucker, TT only connects
                  adjacent modes along a 1D line. If mode 1 and mode <MathFormula tex="d" /> are strongly correlated,
                  their rank must be carried across <em>every</em> intermediate bond—and capping{' '}
                  <MathFormula tex="r_k" /> below a flat singular-value plateau drops massive energy immediately!
                  Permuting correlated modes together can cut <MathFormula tex="r" /> by 10×.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-tt-mps-entanglement',
          title: 'Diagnostic Check: Tensor Train Scaling, TT-SVD Bound & Bond Cliffs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'TT-rank r_k equals the SVD rank of the bipartition matrix X_<k>, giving O(d n r²) storage and √(d−1) quasi-optimality—but flat Schmidt spectra cause truncation cliffs.',
          visual: (
            <CheckQuestion
              scenario="Consider a 10-mode tensor 𝒳 ∈ ℝ^{4¹⁰} (1,048,576 entries) representing a correlated state where the middle bipartition X_<5> ∈ ℝ^{1024 × 1024} has 64 equal singular values σ₁ = … = σ₆₄ = 1/8 (and all other σ = 0)."
              prompt="Compare Tucker (R=8) vs. Tensor Train (TT-SVD) at bond dimension r = 64 vs. r = 16 on 𝒳:"
              options={[
                {
                  id: 'a',
                  label: 'Tucker (R=8) stores only 10·4·8 = 320 floats and compresses 𝒳 with zero error',
                  detail: 'Forgets Tucker’s 8¹⁰ = 1.07 billion core tensor and ignores Schmidt rank 64 > 8.',
                },
                {
                  id: 'b',
                  label: 'TT-SVD at r = 16 loses only (16/64)² = 6.25% energy because left-orthogonal cores absorb the tail',
                  detail: 'Dropping 48 of 64 equal singular values loses 48/64 = 75% of squared norm (√0.75 ≈ 86.6% error!).',
                },
                {
                  id: 'c',
                  label: 'Tucker (R=8) explodes to 8¹⁰ ≈ 1.07×10⁹ core params; TT(r=64) represents 𝒳 exactly in O(10·4·64²) params, whereas capping r=16 hits an entanglement cliff of √(48/64) ≈ 86.6% relative error',
                  detail: 'TT avoids R^d blowup, captures exact rank r_5 = 64 cleanly, and loses √(48/64) Frobenius norm when cut to r=16.',
                },
                {
                  id: 'd',
                  label: 'Permuting the modes cannot ever change any TT bond dimension r_k',
                  detail: 'Mode ordering strongly affects bipartition Schmidt ranks r_k across cuts.',
                },
              ]}
              correctId="c"
              explanation="At d = 10, Tucker with R = 8 requires an 8¹⁰ ≈ 1.07 billion-entry core (larger than the dense tensor!). Tensor Train avoids R^d completely with O(d n r²) storage. Across the middle cut X_<5>, there are 64 equal singular values of 1/8 (total squared norm 64 × 1/64 = 1). At r = 64, TT-SVD is 100% exact; cutting bond dimension to r = 16 discards 48/64 = 75% of squared energy, causing a catastrophic √0.75 ≈ 86.6% relative Frobenius error cliff!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the quantum information interpretation explains this: a maximally entangled
                bipartition of <MathFormula tex="m" /> qubits has a flat Schmidt spectrum (entropy{' '}
                <MathFormula tex="S = m \log 2" />), forcing MPS bond dimension <MathFormula tex="r = 2^m" />. Area-law
                1D states keep <MathFormula tex="S = O(1)" />, so <MathFormula tex="r = O(1)" /> works effortlessly!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-cotengra-llm-quantum-lab',
      number: '7.2.3',
      title: '2024–2026 SOTA: Hypergraph Planners, LLM/MoE Tensor Compression, Quantum MPS & Lab',
      depth: 'sota',
      summary:
        'Master 2024–2026 hypergraph contraction engines (opt_einsum, cotengra, cuTensorNet) with index slicing for GPU VRAM limits, tensor-compressed LLMs/MoEs (Tucker/TT/MPO & LoRA-XS), Tensor-Network quantum simulation, and TensorEinsumDecompLab.',
      prerequisites: [
        'Section 7.1.3 (Einsum Paths & Treewidth)',
        'Section 7.2.2 (Tensor Train / MPS & Bond Cliffs)',
      ],
      terms: [
        'cotengra',
        'Index Slicing',
        'MPO / Tensorized LoRA',
        'cuTensorNet',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'sota-cotengra-llm-quantum',
          title: '2024–2026 SOTA: cotengra Hypergraph Slicing, Tensor-Compressed LLMs/MoEs & Quantum MPS',
          subtitle: 'Stage 5 — Production Tensor Network Compilers & Foundation-Model Compression',
          tag: 'SOTA · Section 7.2.3',
          fragments: 1,
          takeaway:
            'Modern engines (cotengra, opt_einsum, cuTensorNet) pair KaHyPar hypergraph partitioning with index slicing to fit exponential networks in fixed GPU VRAM, while Tucker/TT/MPO compress LLM weights, KV caches, and MoE experts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="2024–2026 SOTA Tensor Network & Compression Systems"
                columns={['System / Paradigm', 'Core Tensor Mechanism', 'Production Impact & Limit']}
                steps={[
                  {
                    label: 'opt_einsum / cotengra',
                    summary:
                      'Gray & Kourtis (2021) cotengra combines KaHyPar hypergraph treewidth partitioning with dynamic index slicing to enforce strict peak-VRAM budgets on GPUs.',
                    status: 'ok',
                    state: {
                      'Graph Objective': 'Minimize ∑ FLOPs subject to max_tensor ≤ VRAM_cap',
                      'Key Trick': 'Index slicing: loop over k sliced indices in parallel streams',
                      'Backend Targets': 'PyTorch, JAX, cuQuantum / cuTensorNet (Tensor Cores)',
                      'Limitation': 'Planning time (1–60s); amortize once for fixed tensor shapes',
                    },
                  },
                  {
                    label: 'Tensor-Compressed LLMs & MoEs',
                    summary:
                      '2024–2026 compression moves beyond 2D per-matrix LoRA to 3D/4D cross-layer & cross-expert Tucker/TT factorization (e.g., LoRA-XS, MPO/TT-Linear, Tucker-MoE).',
                    status: 'normal',
                    state: {
                      'Cross-Expert Tucker': 'Stack E MoE experts into 3D 𝒲 ∈ ℝ^{E×d_out×d_in}; share U_out, U_in',
                      'LoRA-XS / Core Adapt': 'Freeze SVD/Tucker U, V; train only tiny r×r core R (0.1% params)',
                      'TT / MPO Linear': 'Factor d×d weights into O(k · n² · r²) cores for edge/mobile NPU',
                      'Limitation': 'Accuracy degrades if TT bond r cuts below layer intrinsic rank',
                    },
                  },
                  {
                    label: 'Quantum Circuit MPS / PEPS',
                    summary:
                      'Simulate 50–100+ qubit shallow circuits (e.g. Sycamore / Willow-scale verification) using MPS truncation + sliced cotengra paths on H100/B200 clusters.',
                    status: 'ok',
                    state: {
                      'MPS Regime': '1D / low-depth circuits: O(N_qubits · r³) exact/near-exact',
                      '2D Sliced TN': 'Contract full tensor net via cotengra + cuTensorNet slicing',
                      'SOTA Benchmark': '100+ qubits at shallow depth; beats statevector 2¹⁰⁰ RAM wall',
                      'Hard Wall': 'Deep random 2D circuits saturate volume-law entanglement (r ~ 2^{N/2})',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <CodeWalkthrough
                  title="Slicing Peak Memory & Compressing an MoE Expert Bank via Tucker/SVD"
                  filename="sota_tensor_llm_cotengra.py"
                  language="python"
                  code={`import torch
import cotengra as ctg

# 1. Hypergraph contraction planner with strict GPU VRAM cap (index slicing)
opt = ctg.HyperOptimizer(
    methods=["kahypar", "greedy"],
    max_repeats=64,
    minimize="flops",
    slicing_reconf_opts={"target_size": 2**26},  # cap intermediates <= 2^26 elems
)
# tree = opt.search(inputs, output, size_dict)
# y = tree.contract(arrays, backend="torch")

# 2. Cross-Expert Tucker-Style Compression for MoE Bank W_bank: (E, d_out, d_in)
def compress_moe_experts_tucker_like(W_bank: torch.Tensor, r_out: int, r_in: int):
    E, d_out, d_in = W_bank.shape
    # Mode-2 & Mode-3 unfoldings build shared orthonormal expert bases U_out, U_in
    U_out, _, _ = torch.linalg.svd(W_bank.permute(1, 0, 2).reshape(d_out, -1), full_matrices=False)
    U_in, _, _ = torch.linalg.svd(W_bank.permute(2, 0, 1).reshape(d_in, -1), full_matrices=False)
    U_out, U_in = U_out[:, :r_out], U_in[:, :r_in]
    # Tiny per-expert core tensor G_bank: (E, r_out, r_in) instead of (E, d_out, d_in)!
    G_bank = torch.einsum("eoi,or,is->ers", W_bank, U_out, U_in)
    return G_bank, U_out, U_in`}
                  steps={[
                    {
                      title: 'Configure cotengra HyperOptimizer with Memory Slicing',
                      lines: [4, 5, 6, 7, 8, 9, 10],
                      tag: 'cotengra',
                      explanation:
                        'slicing_reconf_opts caps the largest intermediate tensor at 2²⁶ elements (~256 MB FP32). If the optimal tree exceeds that cap, cotengra slices hyperedges and loops/distributes over them automatically.',
                    },
                    {
                      title: 'Extract Shared Orthonormal Bases Across E MoE Experts',
                      lines: [14, 15, 16, 17, 18],
                      tag: 'Cross-Expert HOSVD',
                      explanation:
                        'Instead of compressing each expert matrix independently, unfolding W_bank ∈ ℝ^{E×d_out×d_in} along modes 2 and 3 extracts shared bases U_out, U_in across all E experts!',
                    },
                    {
                      title: 'Project Tiny Per-Expert Core Tensor G_bank',
                      lines: [19, 20, 21],
                      tag: 'Tucker Core',
                      explanation:
                        'Each expert now stores only an r_out × r_in core G_e instead of d_out × d_in dense weights—cutting MoE expert memory 4–16× while computing W_e x = U_out (G_e (U_inᵀ x)) via optimal einsum order!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the three rows of the comparison table above to see how every idea from Chapter 7 powers
                2024–2026 production systems:
              </p>
              <ul>
                <li>
                  <strong>Row 1 (<code>cotengra</code> &amp; Index Slicing):</strong> When a contraction tree’s peak
                  intermediate tensor exceeds GPU VRAM, slicing a single index <MathFormula tex="s" /> of size 16 splits
                  one OOM 500 GB contraction into 16 independent 31 GB contractions. They stream cleanly across H100/B200
                  ranks with zero inter-GPU communication during the sliced loop!
                </li>
                <li>
                  <strong>Row 2 (Cross-Expert MoE Tucker):</strong> Look at the code walkthrough (Fragment 1): stacking{' '}
                  <MathFormula tex="E" /> experts into a 3D tensor lets us extract shared orthonormal bases{' '}
                  <code>U_out, U_in</code> across experts, shrinking each expert to a tiny{' '}
                  <MathFormula tex="r_{\text{out}} \times r_{\text{in}}" /> core matrix <code>G_e</code>.
                </li>
                <li>
                  <strong>Row 3 (Quantum MPS / PEPS):</strong> Shallow circuits obey area-law entanglement so bond
                  dimension <MathFormula tex="r" /> stays small; deep random 2D circuits hit volume-law saturation where
                  even sliced tensor networks grow exponentially.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Hyper-optimized tensor network contraction (cotengra)',
              authors: 'Gray, J., & Kourtis, S.',
              venue: 'Quantum, 5:410',
              year: 2021,
            },
            {
              label: 'LoRA-XS: Low-Rank Adaptation with Extremely Small Number of Parameters',
              authors: 'Bałazy, K., Banaei, M., Aberer, K., & Tabor, J.',
              venue: 'arXiv:2405.17604',
              year: 2024,
            },
          ],
        },
        {
          id: 'tensor-einsum-decomp-lab',
          title: 'Interactive Lab: Einsum Contraction Paths, De Silva–Lim, HOSVD & Tensor Train',
          subtitle: 'Stage 6 — Hands-On Predict–Observe–Explain (POE) Laboratory',
          tag: 'Interactive Lab · Section 7.2.3',
          fragments: 0,
          takeaway:
            'Verify associativity FLOP/SRAM cliffs in einsum, CP-ALS norm explosion at border-rank boundaries, HOSVD √N quasi-optimality, and TT/MPS bond-dimension entanglement cliffs.',
          visual: <TensorEinsumDecompLab />,
          notes: (
            <>
              <p>
                Work through all four presets at Step 0 (<strong>Inspect &amp; Predict</strong> →{' '}
                <strong>Observe</strong> → <strong>Witness &amp; Verdict</strong>):
              </p>
              <ol>
                <li>
                  <strong>Einsum Path Cliff:</strong> Watch <code>(QKᵀ)V</code> allocate 268 MB vs.{' '}
                  <code>Q(KᵀV)</code> fitting in 16.4 KB SRAM with a 128× FLOP collapse.
                </li>
                <li>
                  <strong>CP Degeneracy:</strong> Observe unconstrained CP-ALS norms exploding while Tucker’s Stiefel
                  orthonormal bases stay locked at <MathFormula tex="\|U^{(n)}\|_2 = 1" />.
                </li>
                <li>
                  <strong>HOSVD / Tucker:</strong> Confirm <MathFormula tex="64^3 \to 8^3" /> core compression (128×)
                  inside the exact <MathFormula tex="\sqrt{3}" /> error bound.
                </li>
                <li>
                  <strong>TT / MPS Cliff:</strong> Compare <MathFormula tex="4^8 = 65{,}536" /> Tucker core blowup vs.
                  352-float TT chain, and see the 38.5% error cliff when bond dimension <MathFormula tex="r" /> drops
                  below Schmidt rank 4.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Contraction Tree',
            'De Silva–Lim Degeneracy',
            'ST-HOSVD',
            'Tensor Train (TT / MPS)',
          ],
        },
        {
          id: 'check-sota-tensor-synthesis',
          title: 'Diagnostic Check: Hypergraph Slicing, Tensor-Compressed LLMs & Quantum MPS',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.3',
          fragments: 0,
          takeaway:
            'Hypergraph index slicing controls peak GPU VRAM, cross-expert Tucker shares orthonormal bases across MoE weights, and MPS simulates 100+ shallow qubits until volume-law entanglement saturates.',
          visual: (
            <CheckQuestion
              scenario="You are architecting two workloads: (1) compressing a 64-expert Mixture-of-Experts (MoE) FFN bank W ∈ ℝ^{64 × 4096 × 4096} for inference, and (2) contracting a 60-qubit tensor network on 8× H100 GPUs whose optimal tree has a single 400 GB intermediate tensor."
              prompt="Which engineering strategy solves both workloads cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'Stack experts into 3D W_bank and compress via cross-expert Tucker (shared U_out, U_in + tiny 64×r×r cores); use cotengra index slicing to split the 400 GB intermediate across independent GPU streams',
                  detail: 'Cross-expert bases exploit shared FFN subspaces while index slicing trades modest extra FLOPs to fit peak VRAM without accuracy loss.',
                },
                {
                  id: 'b',
                  label: 'Use Tucker on the 60-qubit state (rank R=4) since R⁶⁰ fits in FP16 HBM, and run unconstrained CP-ALS without regularization on W_bank',
                  detail: '4⁶⁰ ≈ 1.3×10³⁶ is vastly larger than universe-scale RAM, and unconstrained CP-ALS suffers rank swamps.',
                },
                {
                  id: 'c',
                  label: 'Contract the 60-qubit network left-to-right without slicing because associativity guarantees equal intermediate sizes',
                  detail: 'Associativity preserves output values, NOT intermediate tensor sizes or peak VRAM.',
                },
                {
                  id: 'd',
                  label: 'Replace MPS with dense statevector simulation because 2⁶⁰ floats fit on a single 80 GB H100',
                  detail: '2⁶⁰ complex64 amplitudes require 9.2 exabytes of memory!',
                },
              ]}
              correctId="a"
              explanation="Stacking 64 MoE experts into a 3D tensor W_bank ∈ ℝ^{64 × 4096 × 4096} lets Tucker/HOSVD extract shared input/output subspaces U_in, U_out while each expert keeps only a compact r×r core (cutting VRAM dramatically). For the 60-qubit tensor network, a 400 GB intermediate OOMs an 80 GB H100—so cotengra index slicing fixes a few indices and distributes/streams the smaller sub-contractions across GPUs with zero approximation error!"
            />
          ),
          notes: (
            <>
              <p>
                Use this final synthesis question to sanity-check every major decision boundary from Chapter 7:
              </p>
              <ul>
                <li>
                  <strong>Why Option A wins both workloads:</strong> Stacking 64 MoE experts turns 64 separate 2D
                  matrices into a 3D bank where Tucker shares <code>U_out, U_in</code> across experts while keeping
                  expert-specific behavior in compact <code>r×r</code> cores. For the 60-qubit network,{' '}
                  <code>cotengra</code> index slicing eliminates the 400 GB intermediate OOM with <em>zero</em>{' '}
                  truncation error—only modest extra compute across independent GPU streams.
                </li>
                <li>
                  <strong>Why B, C, D collapse:</strong> Tucker’s <MathFormula tex="4^{60}" /> core (B) and a dense{' '}
                  <MathFormula tex="2^{60}" /> statevector (D) both exceed planetary-scale RAM, while ignoring
                  contraction order (C) mistakes mathematical associativity for memory invariance.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
