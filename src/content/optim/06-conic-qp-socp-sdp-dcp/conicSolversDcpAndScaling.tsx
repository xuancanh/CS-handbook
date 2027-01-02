import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { ConicDcpSdpLab } from './labs/ConicDcpSdpLab';

const NT_IPM_CODE = `def conic_ipm_step(x, s, y, tau, kappa, A, b, c, cone):
    # 1. Nesterov-Todd (NT) symmetric scaling point W: W*s = W^{-1}*x = v
    W = nesterov_todd_scaling(x, s, cone)
    v = scale_primal(W, x)  # scaled primal/dual share identical v!

    # 2. Predictor (affine) direction solves sparse KKT with NT block H = W^T W
    #    [ 0   A^T   c ] [dx]   [-r_dual]
    #    [ A    0   -b ] [dy] = [-r_prim]   (plus NT complementarity H*dx + ds = -x*s)
    dx_a, dy_a, ds_a, dtau_a, dkappa_a = solve_hsd_kkt(A, b, c, W, x, s, tau, kappa, mu=0.0)

    # 3. Mehrotra centering sigma in (0, 1] from affine step size alpha_a
    alpha_a = max_cone_step(x, s, dx_a, ds_a, cone)
    sigma = ((1.0 - alpha_a) ** 3)  # adaptive centering toward central path

    # 4. Corrector direction keeps iterates symmetric inside int(K) x int(K*)
    mu_target = sigma * (dot(x, s) + tau * kappa) / (cone.degree + 1)
    return solve_hsd_corrector(A, b, c, W, x, s, tau, kappa, mu_target, dx_a, ds_a)`;

function DcpMiniTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Small Disciplined Convex Programming expression trees showing why norm2([x, 1]) passes while sqrt(x^2 + 1) and log(x^2 + 1) are rejected despite being convex or non-DCP"
    >
      {/* Tree 1: INVALID sqrt(x^2 + 1) */}
      <rect x="14" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="142" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        ✗ sqrt(x² + 1) — Rejected!
      </text>
      <rect x="74" y="48" width="136" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="142" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        sqrt (CONCAVE ↑)
      </text>
      <line x1="142" y1="82" x2="142" y2="100" stroke="var(--border-strong)" strokeWidth="1.6" />
      <rect x="66" y="100" width="152" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="142" y="121" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        x² + 1 (CONVEX)
      </text>
      <text x="142" y="156" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Concave outer needs concave inner!
      </text>
      <text x="142" y="176" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        DCP Rule: UNKNOWN
      </text>

      {/* Tree 2: VALID norm2([x, 1]) */}
      <rect x="282" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        ✓ norm2([x, 1]) — Valid SOCP!
      </text>
      <rect x="338" y="48" width="144" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="410" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        norm2 (CONVEX)
      </text>
      <line x1="410" y1="82" x2="410" y2="100" stroke="var(--border-strong)" strokeWidth="1.6" />
      <rect x="334" y="100" width="152" height="34" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="410" y="121" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        [x, 1] (AFFINE)
      </text>
      <text x="410" y="156" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Same math √(x²+1), clean atom!
      </text>
      <text x="410" y="176" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Lowers to (t, x, 1) ∈ 𝒬³
      </text>

      {/* Tree 3: INVALID log(x^2 + 1) */}
      <rect x="550" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="678" y="32" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        ✗ log(x² + 1) — Not Convex!
      </text>
      <rect x="614" y="48" width="128" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="678" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        log (CONCAVE ↑)
      </text>
      <line x1="678" y1="82" x2="678" y2="100" stroke="var(--border-strong)" strokeWidth="1.6" />
      <rect x="602" y="100" width="152" height="34" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="678" y="121" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        x² + 1 (CONVEX)
      </text>
      <text x="678" y="156" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Bends down at |x| &gt; 1 (S-shaped!)
      </text>
      <text x="678" y="176" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Genuinely Non-Convex
      </text>
    </svg>
  );
}

function DcpPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Disciplined Convex Programming compiler pipeline from high-level CVXPY expression AST through curvature verification and epigraph lowering into conic solver matrices"
    >
      <defs>
        <marker id="dcp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="176" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="102" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">1. User Problem AST</text>
      <text x="102" y="64" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">min norm2(A@x - b)</text>
      <text x="102" y="82" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">+ 0.5*lambda_max(F(x))</text>
      <text x="102" y="106" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">High-level CVXPY atoms</text>
      <text x="102" y="122" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">tagged with curvature &amp;</text>
      <text x="102" y="138" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">argument monotonicity</text>
      <text x="102" y="170" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">Parse Tree</text>

      <line x1="190" y1="101" x2="218" y2="101" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dcp-arr)" />

      <rect x="220" y="14" width="184" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="312" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">2. DCP Rule Verifier</text>
      <text x="312" y="64" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">norm2(affine) → CONVEX</text>
      <text x="312" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">lambda_max(aff) → CONVEX</text>
      <text x="312" y="104" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">sqrt(convex) → REJECT!</text>
      <text x="312" y="132" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">Zero Hessian sampling;</text>
      <text x="312" y="148" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">algebraic certificate</text>
      <text x="312" y="170" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">DCPError or Pass</text>

      <line x1="404" y1="101" x2="432" y2="101" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dcp-arr)" />

      <rect x="434" y="14" width="182" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="525" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">3. Epigraph Lowering</text>
      <text x="525" y="64" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">min t₁ + 0.5 t₂</text>
      <text x="525" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--teal)">(t₁, A@x - b) ∈ Qⁿ⁺¹</text>
      <text x="525" y="100" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--purple)">t₂I - F(x) ∈ S₊ᵐ</text>
      <text x="525" y="132" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">Replaces each nonlinear</text>
      <text x="525" y="148" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">atom with graph-impl</text>
      <text x="525" y="170" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">Sparse (A, b, c, K)</text>

      <line x1="616" y1="101" x2="644" y2="101" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dcp-arr)" />

      <rect x="646" y="14" width="160" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="726" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">4. Conic Backend</text>
      <text x="726" y="66" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Clarabel (IPM)</text>
      <text x="726" y="82" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">10⁻⁸ high precision</text>
      <text x="726" y="108" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">COSMO (ADMM)</text>
      <text x="726" y="124" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">Chordal sparse SDP</text>
      <text x="726" y="152" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">Primal + Dual (x*, y*)</text>
      <text x="726" y="170" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">or Infeasibility Ray</text>
    </svg>
  );
}

function MiniChordal4x4Svg() {
  const cell = 30;
  const gx = 54;
  const gy = 68;
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tiny 4-by-4 banded sparse matrix splitting into two overlapping 3-by-3 positive semidefinite blocks C1={1,2,3} and C2={2,3,4} sharing submatrix {2,3}"
    >
      {/* Left: 4x4 sparse matrix */}
      <rect x="14" y="10" width="248" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="138" y="32" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        1. Sparse 4×4 Matrix X
      </text>
      <text x="138" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Corners (1,4) and (4,1) are unused (?)
      </text>
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 4 }, (_, c) => {
          const isMissing = (r === 0 && c === 3) || (r === 3 && c === 0);
          const isOverlap = r >= 1 && r <= 2 && c >= 1 && c <= 2;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={gx + c * cell + 22}
                y={gy + r * cell - 4}
                width={cell - 3}
                height={cell - 3}
                rx="4"
                fill={isMissing ? 'var(--bg-subtle)' : isOverlap ? 'var(--purple-soft)' : 'var(--accent-soft)'}
                stroke={isMissing ? 'var(--border)' : isOverlap ? 'var(--purple)' : 'var(--accent)'}
                strokeWidth="1.2"
              />
              {isMissing && (
                <text
                  x={gx + c * cell + 35.5}
                  y={gy + r * cell + 14}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  ?
                </text>
              )}
            </g>
          );
        })
      )}

      {/* Middle: Split into two 3x3 cliques */}
      <rect x="278" y="10" width="276" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="416" y="32" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        2. Two Tiny 3×3 Cliques
      </text>
      <text x="416" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Require each block ≽ 0 + agree on overlap
      </text>
      <rect x="304" y="66" width="104" height="90" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="356" y="96" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        C₁ = {`{1,2,3}`}
      </text>
      <text x="356" y="114" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        3×3 PSD block
      </text>
      <text x="356" y="138" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        shares {`{2,3}`}
      </text>

      <rect x="424" y="66" width="104" height="90" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="476" y="96" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        C₂ = {`{2,3,4}`}
      </text>
      <text x="476" y="114" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        3×3 PSD block
      </text>
      <text x="476" y="138" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        shares {`{2,3}`}
      </text>

      <text x="416" y="178" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        Consensus: C₁[2:3] = C₂[2:3]
      </text>

      {/* Right: Payoff */}
      <rect x="570" y="10" width="236" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="688" y="32" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        3. Exact Theorem Payoff
      </text>
      <text x="688" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Zero accuracy lost on chordal graphs
      </text>
      <text x="688" y="88" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--text)">
        Exists valid entry (?)
      </text>
      <text x="688" y="106" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--text)">
        making full X ≽ 0
      </text>
      <text x="688" y="128" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⟺  C₁ ≽ 0 AND C₂ ≽ 0
      </text>
      <text x="688" y="164" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Same trick shrinks n=1,000
      </text>
      <text x="688" y="178" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        into 998 tiny 3×3 blocks!
      </text>
    </svg>
  );
}

function ChordalCliffSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of dense O(n^6) SDP Schur complement matrix factorization versus chordal clique decomposition into small overlapping PSD blocks"
    >
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Dense SDP Interior-Point Wall: O(n⁶) FLOPs
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        n×n matrix X has m = n(n+1)/2 vars → dense Schur H ∈ ℝᵐˣᵐ
      </text>
      <rect x="52" y="64" width="102" height="102" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="103" y="112" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Dense H</text>
      <text x="103" y="128" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">m × m</text>
      <text x="180" y="88" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">n = 100  → 10¹² ops</text>
      <text x="180" y="112" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">n = 500  → 10¹⁶ ops</text>
      <text x="180" y="136" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">n = 1000 → ~2 TB RAM!</text>
      <text x="180" y="160" fontSize="8.4" fill="var(--text-muted)">Cholesky O(m³) = O(n⁶)</text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Chordal Sparsity Decomposition (COSMO)
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Maximal cliques C_k of size w ≪ n linked by overlap consensus
      </text>
      <rect x="454" y="66" width="42" height="42" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="480" y="92" width="42" height="42" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <rect x="506" y="118" width="42" height="42" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="475" y="84" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">C₁</text>
      <text x="501" y="110" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">C₂</text>
      <text x="527" y="136" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">C₃</text>
      <text x="572" y="88" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">w = 3 clique width</text>
      <text x="572" y="112" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">O(n) tiny 3×3 eigensolves</text>
      <text x="572" y="136" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">Cached QDLDL KKT solve</text>
      <text x="572" y="160" fontSize="8.4" fill="var(--text-muted)">Scales to n = 10,000+ SDPs</text>
    </svg>
  );
}

export const conicSolversDcpAndScalingTopic: Topic = {
  id: 'conic-solvers-dcp-and-scaling',
  number: '5.2',
  title: 'Interior-Point Paths, DCP Rules, Scaling Cliffs & 2024–2026 Solvers',
  summary:
    'Inside modern conic solvers starting from plain-English intuition and tiny expression-tree examples: Homogeneous Self-Dual (HSD) embedding and primal/dual infeasibility rays, Nesterov–Todd symmetric interior-point scaling, Disciplined Convex Programming (DCP) verification and lowering in CVXPY, the O(n^6) dense SDP scaling cliff and chordal clique decomposition, 2024–2026 SOTA solvers Clarabel and COSMO, plus ConicDcpSdpLab.',
  status: 'ready',
  sections: [
    {
      id: 'hsd-embedding-nesterov-todd-dcp',
      number: '5.2.1',
      title: 'HSD Embedding, Nesterov–Todd IPM & Disciplined Convex Programming',
      depth: 'internals',
      summary:
        'Opening with a plain-English vocabulary primer and tiny DCP expression trees (valid norm2([x,1]) vs. invalid sqrt(x²+1) and non-convex log(x²+1)), then examining how HSD embedding returns exact Farkas infeasibility certificates, how Nesterov–Todd scaling preserves matrix symmetry along SDP central paths, and how DCP lowers high-level models into conic normal form.',
      prerequisites: ['conic-normal-form-duality-qp-socp', 'sdp-relaxations-and-control-applications'],
      terms: [
        'Homogeneous Self-Dual (HSD) Embedding',
        'Infeasibility Certificate',
        'Nesterov–Todd (NT) Scaling',
        'Disciplined Convex Programming (DCP)',
      ],
      slides: [
        {
          id: 'solver-internals-onramp-vocab',
          title: 'Inside a Conic Solver: Expression Trees & Vocabulary Primer',
          subtitle: 'Start here: why CVXPY reads formulas like a type-checker before the solver walks safely down the center of a cone',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Two layers power modern tools: a parse-time convexity type-checker (DCP) compiles human formulas into cones, and a self-dual interior-point engine (HSD + NT) solves or certifies infeasibility cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DcpMiniTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Front-End Compiler Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>DCP (Disciplined Convex Programming):</strong> a strict set of grammar rules (curvature +
                        up/down monotonicity) that <em>proves</em> your formula is convex at parse time.
                      </li>
                      <li>
                        <strong>Atom:</strong> a built-in building block (<code>norm2</code>, <code>exp</code>,{' '}
                        <code>lambda_max</code>) whose exact cone recipe the compiler already knows.
                      </li>
                      <li>
                        <strong>Epigraph lowering:</strong> replacing nonlinear terms like{' '}
                        <code>norm2(u)</code> with a linear variable <MathFormula tex="t" /> plus a cone rule{' '}
                        <MathFormula tex="\|u\|_2 \le t" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Back-End Solver Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>HSD (Homogeneous Self-Dual):</strong> a clever wrapper around your problem that gives a
                        free starting point and returns either the optimum <em>or</em> a mathematical proof that no
                        solution exists.
                      </li>
                      <li>
                        <strong>Log-barrier:</strong> a gentle repelling fence (like <MathFormula tex="-\ln x" />) that
                        shoots to <MathFormula tex="+\infty" /> at the cone wall, guiding iterates down the center!
                      </li>
                      <li>
                        <strong>Nesterov–Todd scaling:</strong> a matrix &ldquo;rescaling lens&rdquo; that keeps Newton
                        steps symmetric when primal <MathFormula tex="X" /> and dual <MathFormula tex="S" /> matrices do
                        not commute.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before diving into solver equations, look at the three tiny expression trees at the top. A normal math
                library checks whether your code runs; <strong>CVXPY</strong> acts like a <em>type-checker for
                convexity</em>. Every leaf variable <MathFormula tex="x" /> starts tagged <code>AFFINE</code>. As we
                climb toward the root, each atom checks its child&rsquo;s tag!
              </p>
              <p>
                <strong>How to read the three trees:</strong> Left (<MathFormula tex="\sqrt{x^2 + 1}" />): even though
                that hyperbola is actually convex, the outer atom <code>sqrt</code> is <em>concave</em> and increasing,
                and the rulebook rejects <code>concave(convex)</code> as <code>UNKNOWN</code>. Middle (
                <code>norm2([x, 1])</code>): exact same mathematical curve, but rewritten with the convex atom{' '}
                <code>norm2</code> on an affine pair—passes immediately and compiles to <MathFormula tex="\mathcal{Q}^3" />!
                Right (<MathFormula tex="\ln(x^2 + 1)" />): looks almost identical to the left tree, <em>except</em>{' '}
                it is genuinely non-convex (check at <MathFormula tex="x = 2" />: second derivative flips negative!).
                That is why DCP stays conservative—it refuses to guess!
              </p>
              <p>
                Keep both vocabulary boxes handy as we step behind the curtain into the HSD embedding, Nesterov–Todd
                interior-point steps, and full DCP compiler pipeline.
              </p>
            </>
          ),
        },
        {
          id: 'hsd-embedding-and-certificates',
          title: 'Homogeneous Self-Dual (HSD) Embedding & Infeasibility Certificates',
          subtitle:
            'How conic solvers handle infeasible or unbounded inputs cleanly without diverging—returning exact Farkas certificates',
          tag: 'Internals · HSD Embedding',
          fragments: 1,
          takeaway:
            'HSD embedding adds scalar variables τ, κ ≥ 0 to guarantee a trivial strictly interior start; converging to τ > 0 yields an optimum, while τ = 0, κ > 0 outputs a mathematical infeasibility proof.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Ye–Todd–Mizuno Homogeneous Self-Dual System (τ, κ ≥ 0)
                </div>
                <MathFormula
                  tex="\begin{bmatrix} 0 & A^T & -c \\ -A & 0 & b \\ c^T & -b^T & 0 \end{bmatrix} \begin{bmatrix} x \\ y \\ \tau \end{bmatrix} - \begin{bmatrix} s \\ 0 \\ \kappa \end{bmatrix} = 0, \qquad (x, s) \in \mathcal{K} \times \mathcal{K}^*, \quad \tau \kappa = 0"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Because the skew-symmetric matrix is self-dual,{' '}
                  <MathFormula tex="(x_0, y_0, \tau_0, s_0, \kappa_0) = (e, 0, 1, e, 1)" /> is <strong>always</strong>{' '}
                  strictly feasible regardless of whether the user&rsquo;s problem is feasible!
                </p>
              </div>
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Decoding the HSD Termination Ray (x*, y*, s*, τ*, κ*)"
                  columns={['HSD Regime', 'Scaling & Ray', 'Solver Certificate']}
                  steps={[
                    {
                      label: 'Case 1: τ* > 0, κ* = 0 (Optimal)',
                      summary: 'Divide primal/dual iterates by τ* to recover exact KKT solution.',
                      status: 'ok',
                      state: {
                        Primal: 'x*/τ* satisfies Ax = b, x ∈ K',
                        Dual: '(y*/τ*, s*/τ*) gives cᵀx* = bᵀy*',
                      },
                    },
                    {
                      label: 'Case 2: τ* = 0, κ* > 0 with bᵀy* > 0 (Primal Infeasible)',
                      summary: 'Dual ray y* proves no x ∈ K can satisfy Ax = b.',
                      status: 'fault',
                      state: {
                        Condition: 'Aᵀy* = −s* ∈ −K* with bᵀy* > 0',
                        Proof: '0 ≤ ⟨s*, x⟩ = −y*ᵀAx = −bᵀy* < 0 (Contradiction!)',
                      },
                    },
                    {
                      label: 'Case 3: τ* = 0, κ* > 0 with cᵀx* < 0 (Dual Infeasible)',
                      summary: 'Primal recession ray x* proves objective is unbounded below.',
                      status: 'fault',
                      state: {
                        Condition: 'Ax* = 0, x* ∈ K, cᵀx* < 0',
                        Proof: 'Stepping x + α x* remains feasible with cᵀ(x + αx*) → −∞',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to understand those extra scalars <MathFormula tex="\tau, \kappa" />:</strong> Old-school
                solvers needed a clunky two-phase hack (Phase I: spend time just searching for one feasible point; Phase
                II: optimize). <strong>HSD embedding</strong> replaces both phases with one clean trick: multiply the
                right-hand side <MathFormula tex="b" /> and objective <MathFormula tex="c" /> by a knob{' '}
                <MathFormula tex="\tau \ge 0" />, and track a partner complementarity scalar{' '}
                <MathFormula tex="\kappa \ge 0" /> so <MathFormula tex="\tau \kappa = 0" /> at finish. Setting{' '}
                <MathFormula tex="e" /> to the center of the cone (all 1s for LP, identity matrix{' '}
                <MathFormula tex="I" /> for SDP) gives an instant interior start every single time!
              </p>
              <p>
                <strong>Concrete contradiction example (Case 2 — Farkas&rsquo; Lemma):</strong> Quick reminder: a{' '}
                <em>Farkas infeasibility certificate</em> is a separating hyperplane proving two sets can never touch.
                Suppose a user submits <MathFormula tex="x_1 + x_2 \le 1" /> and <MathFormula tex="x_1 + x_2 \ge 2" />.
                Rewrite them as <MathFormula tex="-x_1 - x_2 \ge -1" /> and <MathFormula tex="x_1 + x_2 \ge 2" />, and
                add them together: you get <MathFormula tex="0 \ge 1" />—instant mathematical impossibility! In HSD
                terms, those multiplier weights <MathFormula tex="(1, 1)" /> are literally the dual ray{' '}
                <MathFormula tex="y^*" /> returned by <code>Clarabel</code> when <MathFormula tex="\tau^* = 0, \kappa^* &gt; 0" />.
                Instead of crashing or wandering to <MathFormula tex="10^{18}" />, the solver hands you a short,
                machine-checkable proof of why the constraints contradict!
              </p>
            </>
          ),
          references: [
            {
              label: 'An O(√n L)-Iteration Homogeneous and Self-Dual Linear Programming Algorithm',
              authors: 'Ye, Y., Todd, M. J., & Mizuno, S.',
              venue: 'Mathematics of Operations Research, 19(1)',
              year: 1994,
            },
          ],
        },
        {
          id: 'nesterov-todd-symmetric-ipm',
          title: 'Nesterov–Todd Symmetric Primal-Dual Paths & Log-Det Barriers',
          subtitle:
            'Why symmetric cones admit a unique geometric-mean scaling W that keeps Newton steps symmetric and quadratically centered',
          tag: 'Internals · Symmetric IPM',
          fragments: 1,
          takeaway:
            'Log-barriers (−∑ln xᵢ, −ln(t²−‖x‖²), −ln det X) define self-concordant central paths; Nesterov–Todd scaling W symmetrizes X and S into a common point v so Newton directions stay inside 𝕊ⁿ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Symmetric Conic Interior-Point Predictor–Corrector Step"
                filename="conic_nt_ipm.py"
                language="python"
                code={NT_IPM_CODE}
                steps={[
                  {
                    title: '1. Nesterov–Todd (NT) symmetric scaling point W',
                    lines: [1, 2, 3],
                    tag: 'Geometric Mean',
                    explanation:
                      'For LP, W = diag(√(x/s)). For SDP, X and S generally do not commute (XS ≠ SX), so NT computes the unique PSD metric matrix W satisfying W S W = X (the matrix geometric mean), mapping both X and S to the same scaled v = W^{1/2} S W^{1/2}!',
                  },
                  {
                    title: '2. Sparse KKT solve + Mehrotra predictor–corrector',
                    lines: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
                    tag: 'O(√ν log 1/ε)',
                    explanation:
                      'Unlike pure steepest-descent methods, solving the NT-symmetrized KKT system with Mehrotra centering achieves O(√ν log(1/ε)) iterations (typically 15–35 total Newton solves for 10⁻⁸ accuracy), where barrier degree ν = n for ℝ₊ⁿ or 𝕊₊ⁿ and ν = 2 per Lorentz cone 𝒬!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    Logarithmic Barriers &amp; Conic Barrier Degrees ν
                  </div>
                  <MathFormula
                    tex="\Phi_{\mathbb{R}_+^n}(x) = -\sum_{i=1}^n \ln x_i \;\;(\nu=n), \quad \Phi_{\mathcal{Q}^n}(t, u) = -\ln(t^2 - \|u\|_2^2) \;\;(\nu=2), \quad \Phi_{\mathbb{S}_+^n}(X) = -\ln\det X \;\;(\nu=n)"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Remarkably, a single <MathFormula tex="10{,}000" />-dimensional Lorentz cone{' '}
                    <MathFormula tex="\mathcal{Q}^{10000}" /> has barrier degree <MathFormula tex="\nu = 2" />—no worse
                    in iteration count than a 2D circle!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Quick reminder on log-barriers (Chapter 3):</strong> An interior-point solver never walks on the
                cone boundary; instead it adds a smooth electric fence <MathFormula tex="\mu \Phi(x)" /> that grows to{' '}
                <MathFormula tex="+\infty" /> whenever you get close to the wall (since{' '}
                <MathFormula tex="-\ln(0^+) = +\infty" />). By smoothly shrinking the dial <MathFormula tex="\mu \to 0" />,
                the solver glides down a curved highway called the <em>central path</em> straight to the exact corner{' '}
                <MathFormula tex="x^*" />!
              </p>
              <p>
                <strong>Why does SDP need Nesterov–Todd scaling?</strong> For ordinary LP numbers, complementary
                slackness <MathFormula tex="x_i s_i = \mu" /> is symmetric because scalar multiplication commutes (
                <MathFormula tex="x_i s_i = s_i x_i" />). For SDP matrices, <MathFormula tex="XS \ne SX" /> in general!
                That means naive linearization produces a non-symmetric matrix Newton step that pops right out of the
                space of symmetric matrices <MathFormula tex="\mathbb{S}^n" />! The <strong>Nesterov–Todd matrix</strong>{' '}
                <MathFormula tex="W" /> acts like the exact geometric mean between <MathFormula tex="X" /> and{' '}
                <MathFormula tex="S^{-1}" />, transforming both into the exact same symmetric matrix{' '}
                <MathFormula tex="v" /> so every Newton step stays crisp and symmetric.
              </p>
              <p>
                And look at the jaw-dropping barrier degree comparison in the bottom box: the worst-case iteration
                count scales as <MathFormula tex="O(\sqrt{\nu} \log(1/\epsilon))" />. A single{' '}
                <MathFormula tex="10{,}000" />-dimensional Lorentz cone still has <MathFormula tex="\nu = 2" /> (just
                two boundary terms: <MathFormula tex="t - \|u\|" /> and <MathFormula tex="t + \|u\|" />), whereas an{' '}
                <MathFormula tex="n \times n" /> SDP cone carries <MathFormula tex="\nu = n" /> (one eigenvalue barrier
                per axis) <em>and</em> <MathFormula tex="O(n^2)" /> variables!
              </p>
            </>
          ),
          references: [
            {
              label: 'Primal-Dual Interior-Point Methods for Self-Scaled Cones',
              authors: 'Nesterov, Y. E. & Todd, M. J.',
              venue: 'SIAM Journal on Optimization, 8(2)',
              year: 1998,
            },
          ],
        },
        {
          id: 'disciplined-convex-programming-dcp',
          title: 'Disciplined Convex Programming (DCP) Rulebook & Canonicalization',
          subtitle:
            'How CVXPY algebraically proves convexity at compile time and lowers high-level expressions into sparse conic normal form',
          tag: 'Core Mechanism · DCP Compiler',
          fragments: 2,
          takeaway:
            'DCP tags every atom with curvature and monotonicity; h(g(x)) is DCP-convex iff h is convex and each non-affine gᵢ matches h’s monotonic sign, enabling lossless conic lowering.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DcpPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. The DCP Composition Theorem
                    </div>
                    <MathFormula
                      tex="h\big(g_1(x), \dots, g_k(x)\big) \text{ is convex if } h \text{ convex AND } \forall i: \begin{cases} g_i \text{ convex} & \text{if } h \uparrow_i \\ g_i \text{ concave} & \text{if } h \downarrow_i \\ g_i \text{ affine} & \text{otherwise} \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <code>exp(square(x))</code>: <strong>PASS</strong> (<code>exp</code> convex ↑ of convex).
                      <br />• <code>-log(1 - square(x))</code>: <strong>PASS</strong> (<code>-log</code> convex ↓ of
                      concave!).
                      <br />• <code>sqrt(square(x) + 1)</code>: <strong>FAIL</strong> (<code>sqrt</code> concave ↑ of
                      convex → rewrite as <code>norm2([x, 1])</code>!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Automatic Epigraph Conic Lowering
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <code>abs(u) &lt;= t</code> → LP pair <MathFormula tex="-t \le u \le t" />
                      <br />• <code>quad_over_lin(x, y) &lt;= t</code> → Rotated SOC{' '}
                      <MathFormula tex="\|[2x;\, y - t]\|_2 \le y + t" />
                      <br />• <code>lambda_max(F(x)) &lt;= t</code> → SDP{' '}
                      <MathFormula tex="tI - F(x) \in \mathbb{S}_+^n" />
                      <br />• <code>log_sum_exp(x) &lt;= t</code> → Exponential cone sum{' '}
                      <MathFormula tex="\sum u_i \le 1" />
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the 4-stage pipeline diagram:</strong> Stage 1 parses your Python code into an
                expression tree (AST). Stage 2 runs the bottom-up DCP composition theorem from Box 1—no numerical
                sampling, zero floating-point guessing! Stage 3 substitutes every nonlinear atom with its standard
                conic &ldquo;graph implementation&rdquo; from Box 2, producing sparse matrices{' '}
                <MathFormula tex="(A, b, c, \mathcal{K})" />. Stage 4 hands those exact matrices to{' '}
                <code>Clarabel</code> or <code>COSMO</code>!
              </p>
              <p>
                <strong>Intuition for the composition rule:</strong> Think of <MathFormula tex="h" /> as a U-shaped
                bowl pointing up (convex). If the right wall slopes <em>uphill</em> (<MathFormula tex="h \uparrow" />),
                pushing the input upward with a convex inner curve <MathFormula tex="g" /> bends the result upward even
                more—staying a bowl! Conversely, if the outer bowl slopes <em>downhill</em> (
                <MathFormula tex="h \downarrow" />, like <code>-log</code>), feeding it an upside-down cap (concave{' '}
                <MathFormula tex="g" />) bends it back upward!
              </p>
              <Callout kind="invariant" title="DCP Is Sufficient, Not Necessary">
                Every expression passing DCP is <strong>guaranteed globally convex</strong>, so you can trust the
                global optimum unconditionally. Occasionally a mathematically convex expression written carelessly
                (like raw <MathFormula tex="\sqrt{x^2 + 1}" /> or raw <MathFormula tex="\ln(\sum e^{x_i})" /> without
                the <code>log_sum_exp</code> atom) is rejected until rewritten using canonical library atoms!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'CVXPY: A Python-Embedded Modeling Language for Convex Optimization',
              authors: 'Diamond, S. & Boyd, S.',
              venue: 'Journal of Machine Learning Research (JMLR), 17(83)',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-hsd-dcp',
          title: 'Diagnostic Check: HSD Certificates, NT Scaling & DCP Rules',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'DCP enforces curvature + monotonicity per atom to guarantee convexity at parse time, while HSD embedding terminates with τ > 0 (optimal) or τ = 0, κ > 0 (Farkas certificate).',
          visual: (
            <CheckQuestion
              scenario="An engineer models an epigraph constraint in CVXPY and compiles it to Clarabel. First, they write sqrt(quad_form(x, P) + 1) <= t (with P ≻ 0), triggering a DCPError; after fixing it to a DCP-compliant expression, Clarabel finishes with τ* = 0, κ* > 0, and bᵀy* > 0."
              prompt="Which diagnosis explains BOTH the compile-time DCPError and the solver's runtime certificate?"
              options={[
                {
                  id: 'a',
                  label: 'sqrt(convex) violates DCP (concave outer atom requires concave arg; fix via norm2([Lᵀx, 1]) <= t), and τ*=0, κ*>0, bᵀy*>0 certifies primal infeasibility',
                  detail: 'sqrt is concave & nondecreasing, so wrapping convex quad_form breaks DCP; HSD’s dual ray y* proves no feasible x exists.',
                },
                {
                  id: 'b',
                  label: 'quad_form(x, P) is non-convex when P ≻ 0, and τ*=0, κ*>0 means Clarabel reached the optimal primal solution x*',
                  detail: 'P ≻ 0 makes quad_form convex (not non-convex), and optimal solutions correspond to τ* > 0, κ* = 0.',
                },
                {
                  id: 'c',
                  label: 'CVXPY rejected the expression because Nesterov–Todd scaling cannot handle SOCP cones, and bᵀy* > 0 proves dual unboundedness',
                  detail: 'Nesterov–Todd handles LP, SOCP, and SDP seamlessly, and bᵀy* > 0 with Aᵀy* ∈ −K* proves primal infeasibility.',
                },
                {
                  id: 'd',
                  label: 'DCP failed because P ≻ 0 must be decomposed into chordal cliques before parsing',
                  detail: 'Chordal decomposition is a solver-level SDP scaling optimization, unrelated to CVXPY’s AST curvature rules.',
                },
              ]}
              correctId="a"
              explanation="Because sqrt(·) is concave and nondecreasing, DCP forbids sqrt(convex) even when √(xᵀPx + 1) is mathematically convex; writing norm2([Lᵀx, 1]) <= t uses a convex atom on an affine argument. At solve time, HSD termination at τ* = 0, κ* > 0 with bᵀy* > 0 certifies primal infeasibility."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of why (a) wins—and why every distractor fails:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why (a) is right:</strong> With <MathFormula tex="P = LL^T \succ 0" />,{' '}
                  <MathFormula tex="\sqrt{x^T P x + 1} = \|(L^T x, 1)\|_2" />. Rewriting with the convex{' '}
                  <code>norm2</code> atom on an affine vector passes DCP immediately; then{' '}
                  <MathFormula tex="\tau^* = 0, \kappa^* &gt; 0, b^T y^* &gt; 0" /> is the textbook HSD proof that the
                  primal problem has zero feasible points!
                </li>
                <li>
                  <strong>Why (b) fails:</strong> Both halves are flipped! <MathFormula tex="P \succ 0" /> makes{' '}
                  <MathFormula tex="x^T P x" /> strictly convex (a clean upward bowl), and optimality requires{' '}
                  <MathFormula tex="\tau^* &gt; 0, \kappa^* = 0" /> so we can divide by <MathFormula tex="\tau^*" />.
                </li>
                <li>
                  <strong>Why (c) fails:</strong> Nesterov–Todd scaling handles LP, SOCP, and SDP symmetrically, and a
                  dual ray with <MathFormula tex="A^T y^* = -s^* \in -\mathcal{K}^*" /> and{' '}
                  <MathFormula tex="b^T y^* &gt; 0" /> proves <em>primal infeasibility</em> (no primal{' '}
                  <MathFormula tex="x" /> exists), not dual unboundedness of a feasible primal problem.
                </li>
                <li>
                  <strong>Why (d) fails:</strong> Chordal clique decomposition is a sparse SDP solver optimization
                  that runs much later inside engines like <code>COSMO</code>—it has nothing to do with DCP&rsquo;s
                  parse-time AST curvature check.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'sdp-scaling-cliffs-sota-and-lab',
      number: '5.2.2',
      title: 'SDP Scaling Cliffs, Chordal Sparsity, 2024–2026 Solvers & Interactive Lab',
      depth: 'sota',
      summary:
        'Opening with a tiny 4×4 chordal block-splitting example and plain-English scaling vocabulary, then breaking the O(n^6) dense SDP scaling cliff via chordal clique decomposition, surveying 2024–2026 SOTA conic solvers Clarabel (Rust IPM) and COSMO (chordal ADMM) inside CVXPY, and exploring the interactive Step-0 POE ConicDcpSdpLab.',
      prerequisites: ['hsd-embedding-nesterov-todd-dcp'],
      terms: [
        'Dense SDP Scaling Cliff',
        'Chordal Sparsity Decomposition',
        'Clarabel',
        'COSMO',
        'CVXPY',
      ],
      slides: [
        {
          id: 'chordal-onramp-vocab',
          title: 'Why Big SDPs Crash Laptops: A Tiny 4×4 Chordal Rescue',
          subtitle: 'Start here: how ignoring empty entries causes a memory wall—and splitting into tiny overlapping blocks saves the day',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'If a sparse SDP matrix only touches nearby neighbors (like a power grid or layered net), splitting one giant PSD cone into small overlapping clique cones preserves exactness while slashing memory by orders of magnitude.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MiniChordal4x4Svg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Sparsity &amp; Decomposition Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>Dense SDP cliff (<MathFormula tex="O(n^6)" />):</strong> an{' '}
                        <MathFormula tex="n \times n" /> matrix has <MathFormula tex="m \approx n^2/2" /> unknowns; a
                        dense solver factors an <MathFormula tex="m \times m" /> matrix costing{' '}
                        <MathFormula tex="O(m^3) = O(n^6)" /> time!
                      </li>
                      <li>
                        <strong>Maximal clique:</strong> a tightest group of nodes where every pair is linked by an
                        active constraint (in Panel 1: <MathFormula tex="\{1,2,3\}" /> and{' '}
                        <MathFormula tex="\{2,3,4\}" />).
                      </li>
                      <li>
                        <strong>Chordal graph:</strong> a sparse graph with no &ldquo;long empty loops&rdquo; (every
                        cycle of length <MathFormula tex="\ge 4" /> has a shortcut chord)—where clique splitting is
                        100% mathematically exact!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Modern Solver Ecosystem Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>ADMM (consensus splitting):</strong> an iterative loop that projects each tiny clique
                        block separately and gently nudges their overlapping purple entries{' '}
                        <MathFormula tex="\{2,3\}" /> to agree!
                      </li>
                      <li>
                        <strong>Clarabel:</strong> the fast, memory-safe Rust interior-point solver (CVXPY default)
                        built for high precision (<MathFormula tex="10^{-8}" />).
                      </li>
                      <li>
                        <strong>COSMO:</strong> a conic ADMM solver with automatic chordal splitting that sails past
                        dense SDP memory limits on huge sparse graphs.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine solving an electrical power-grid optimization across 4,000 cities. Each city only connects by
                wire to 2 or 3 neighbors—almost all of the <MathFormula tex="4{,}000 \times 4{,}000" /> matrix entries
                are completely absent from your equations! Yet a naive dense SDP solver pretends every city talks to
                every other city and immediately asks your laptop for terabytes of RAM.
              </p>
              <p>
                <strong>How to read the tiny 4×4 rescue above:</strong> Panel 1 shows a 4×4 matrix where the corners{' '}
                <code>(1,4)</code> and <code>(4,1)</code> are never mentioned by any constraint—marked <code>?</code>.
                Instead of solving one 4×4 PSD block, Panel 2 cuts it into two overlapping 3×3 blocks:{' '}
                <MathFormula tex="C_1 = \{1,2,3\}" /> and <MathFormula tex="C_2 = \{2,3,4\}" />. Both blocks share the
                purple 2×2 center <MathFormula tex="\{2,3\}" />, so we add a tiny consensus equality requiring those two
                copies to match. By the celebrated matrix-completion theorem (Panel 3), as long as the graph is{' '}
                <strong>chordal</strong>, you never even need to know the missing <code>?</code> entries—they are
                guaranteed to exist!
              </p>
              <p>
                Notice how cleanly this works at scale: a banded <MathFormula tex="1{,}000 \times 1{,}000" /> matrix of
                width 3 becomes 998 tiny 3×3 blocks instead of one monstrous million-variable system!
              </p>
            </>
          ),
        },
        {
          id: 'dense-sdp-scaling-cliff-chordal',
          title: 'The O(n⁶) Dense SDP Cliff & Chordal Sparsity Decomposition',
          subtitle:
            'Why dense interior-point SDPs hit a memory and FLOP brick wall past n ≈ 500—and how chordal graph decomposition recovers near-linear scaling',
          tag: 'Scaling Cliff · Chordal Sparsity',
          fragments: 1,
          takeaway:
            'A dense n×n PSD cone creates m = O(n²) dual variables and an O(n⁶) Schur Cholesky step; chordal decomposition splits sparse SDPs into small maximal cliques of size w ≪ n.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ChordalCliffSvg />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Per-Iteration Compute Comparison for Banded/Sparse SDP (Clique Width w = 3)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Dense IPM Schur at n = 1,000',
                      sublabel: 'm ≈ 5×10⁵ → Schur H needs ~2 TB RAM (float64) and O(n⁶) ≈ 10¹⁷ FLOPs',
                      value: 100000000000,
                      displayValue: '~10¹¹× slower (OOM)',
                      tone: 'danger',
                    },
                    {
                      label: 'Dense IPM Schur at n = 150',
                      sublabel: 'm ≈ 11,325 → ~1 GB Schur H and ~10¹² FLOPs/iter',
                      value: 1000000,
                      displayValue: '~10⁶× vs. chordal',
                      tone: 'warn',
                    },
                    {
                      label: 'Chordal ADMM (COSMO) at n = 1,000',
                      sublabel: '998 overlapping 3×3 clique eigensolves + cached sparse QDLDL',
                      value: 1,
                      displayValue: '1× baseline (ms/iter)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="By Grone–Johnson–Sá–Wolkowicz (1984) & Agler’s theorems, a sparse symmetric matrix completes to X ≽ 0 iff every maximal clique submatrix X_{C_k} ≽ 0!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Check the back-of-the-envelope memory math yourself:</strong> An{' '}
                <MathFormula tex="n \times n" /> symmetric matrix has <MathFormula tex="m = n(n+1)/2" /> unique entries.
              </p>
              <ul>
                <li>
                  At <MathFormula tex="n = 100" />: <MathFormula tex="m = 5{,}050" /> variables → dense Schur matrix{' '}
                  <MathFormula tex="H \in \mathbb{R}^{m \times m}" /> holds <MathFormula tex="2.55 \times 10^7" />{' '}
                  floats (<MathFormula tex="\approx 200" /> MB). Totally fine on a laptop!
                </li>
                <li>
                  At <MathFormula tex="n = 150" />: <MathFormula tex="m = 11{,}325" /> →{' '}
                  <MathFormula tex="1.28 \times 10^8" /> floats (<MathFormula tex="\approx 1" /> GB). Getting sluggish!
                </li>
                <li>
                  At <MathFormula tex="n = 1{,}000" />: <MathFormula tex="m = 500{,}500" /> →{' '}
                  <MathFormula tex="2.5 \times 10^{11}" /> floats (<MathFormula tex="\approx 2" /> TB in float64,{' '}
                  <MathFormula tex="\sim 1" /> TB packed symmetric!). Instant Out-Of-Memory!
                </li>
              </ul>
              <p>
                And compute explodes even faster: Cholesky factorization of an <MathFormula tex="m \times m" /> dense
                matrix costs <MathFormula tex="\frac{1}{3}m^3 = O(n^6)" /> FLOPs per single Newton iteration! Exploiting
                chordal clique width <MathFormula tex="w = 3" /> (Panel B &amp; bottom chart) turns that impossible
                wall into 998 tiny 3×3 eigendecompositions—over <strong>eleven orders of magnitude</strong> less work.
                That is why optimal power flow across real continental grids and layered LipSDP neural verification both
                rely heavily on chordal sparsity!
              </p>
            </>
          ),
          references: [
            {
              label: 'Chordal Graphs and Semidefinite Optimization',
              authors: 'Vandenberghe, L. & Andersen, M. S.',
              venue: 'Foundations and Trends in Optimization, 1(4)',
              year: 2015,
            },
          ],
        },
        {
          id: 'sota-2024-2026-clarabel-cosmo-cvxpy',
          title: '2024–2026 SOTA Conic Ecosystem: Clarabel, COSMO & CVXPY',
          subtitle:
            'Choosing between high-precision Rust conic interior-point (Clarabel) and chordal ADMM splitting (COSMO) inside CVXPY 1.5+',
          tag: '2024–2026 SOTA · Conic Engines',
          fragments: 2,
          takeaway:
            'Clarabel (Rust IPM) uses a direct QP+cone HSD formulation for 10⁻⁸ accuracy without epigraph bloat, while COSMO combines ADMM with automatic chordal decomposition for massive sparse SDPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Clarabel (Rust Conic IPM · CVXPY Default)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Written in memory-safe <strong>Rust</strong> (Oxford Control Group, 2024), <code>Clarabel</code>{' '}
                      solves LP, QP, SOCP, SDP, Exponential, and Power cones to <MathFormula tex="10^{-8}" /> precision.
                      Its key architectural win: it embeds quadratic objectives{' '}
                      <MathFormula tex="\frac{1}{2}x^T P x" /> <em>directly</em> inside the HSD KKT matrix rather than
                      lifting QPs into extra SOCP epigraph variables—cutting KKT size and runtime dramatically!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. COSMO (Chordal ADMM) &amp; Solver Selection Matrix
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>COSMO</strong> pairs Alternating Direction Method of Multipliers (ADMM) +{' '}
                      <code>QDLDL</code> KKT caching with <strong>automatic chordal clique merging</strong>, letting
                      sparse SDPs scale past dense IPM limits at <MathFormula tex="10^{-3}\text{–}10^{-5}" /> tolerance.
                      In <code>CVXPY 1.5+</code>, <code>Clarabel</code> is default for LP/QP/SOCP/moderate SDP; switch
                      to <code>COSMO</code> or <code>SCS</code> when dense SDP memory explodes!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--border-strong)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--text)', textTransform: 'none' }}>
                  2024–2026 Production Conic Solver Decision Table
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                        <th style={{ padding: '0.35rem 0.5rem' }}>Engine</th>
                        <th style={{ padding: '0.35rem 0.5rem' }}>Algorithm</th>
                        <th style={{ padding: '0.35rem 0.5rem' }}>Cone Support &amp; Edge</th>
                        <th style={{ padding: '0.35rem 0.5rem' }}>Best Fit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700, color: 'var(--ok)' }}>Clarabel</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>Direct-QP HSD IPM (Rust)</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>LP/QP/SOCP/SDP/Exp/Pow; zero QP epigraph bloat</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>10⁻⁸–10⁻⁹ precision; SOCPs, QPs, small/med SDPs</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700, color: 'var(--teal)' }}>COSMO</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>Chordal ADMM + QDLDL</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>LP/QP/SOCP/SDP; auto clique decomposition</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>Large sparse SDPs (OPF, LipSDP) at 10⁻⁴ tol</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700, color: 'var(--purple)' }}>SCS</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>HSD Douglas–Rachford / ADMM</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>All standard cones + indirect CG / GPU linear solve</td>
                        <td style={{ padding: '0.35rem 0.5rem' }}>Ultra-large dense-free conic approximations</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Practical mental model for choosing a solver in 2024–2026:</strong> Ask two questions: (1)
                &ldquo;Do I need 8+ digits of certified precision?&rdquo; and (2) &ldquo;Does a single dense PSD cone
                exceed <MathFormula tex="n \approx 150\text{–}300" />?&rdquo;
              </p>
              <p>
                For LP, QP, SOCP, and small-to-medium SDPs, <strong>Clarabel</strong> is the modern open-source default:
                written in Rust, it keeps <MathFormula tex="\frac{1}{2}x^T P x" /> directly in the KKT matrix so QPs
                don&rsquo;t suffer extra slack bloat, and converges in ~15–35 Newton steps to{' '}
                <MathFormula tex="10^{-8}" /> precision. (Note: quick reminder on <strong>ADMM</strong>, the engine
                inside <strong>COSMO</strong> and <strong>SCS</strong>: ADMM alternates between solving a fast linear
                equality step—factorized just <em>once</em> and cached with <code>QDLDL</code>!—and projecting onto
                simple cones in parallel. You trade 8-digit precision for linear-algebra speed at{' '}
                <MathFormula tex="10^{-3}\text{–}10^{-5}" /> tolerance.)
              </p>
              <Callout kind="production" title="Precision vs. Scale Trade-Off">
                Verify a safety-critical Lyapunov LMI (<MathFormula tex="A^T P + PA \preceq -\epsilon I" />) or
                portfolio margin at <MathFormula tex="10^{-8}" /> with <strong>Clarabel</strong> (IPM). When a{' '}
                <MathFormula tex="3{,}000 \times 3{,}000" /> sparse graph SDP pushes dense IPM into Out-Of-Memory,
                switch to <strong>COSMO</strong> with chordal decomposition—bridging straight into Chapter 6&rsquo;s
                Operator Splitting and ADMM!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Clarabel: An Interior-Point Solver for Conic Programs with Quadratic Objectives',
              authors: 'Goulart, P. J. & Chen, Y.',
              venue: 'arXiv / Oxford Control Group (Clarabel 0.7–0.9)',
              year: 2024,
            },
            {
              label: 'COSMO: A Conic Operator Splitting Method for Convex Conic Problems',
              authors: 'Garstka, M., Cannon, M., & Goulart, P.',
              venue: 'Journal of Optimization Theory and Applications, 190',
              year: 2021,
            },
          ],
        },
        {
          id: 'conic-dcp-sdp-interactive-lab',
          title: 'Interactive Lab: Robust SOCP, GW MAX-CUT, DCP & Chordal SDP',
          subtitle:
            'Predict–Observe–Explain (POE) across ellipsoidal SOCP safety buffers, 0.878 MAX-CUT rounding, DCP AST checking, and chordal clique scaling',
          tag: 'Interactive Lab · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Experience how conic geometry unifies robust safety margins, combinatorial SDP relaxations, algebraic DCP compilation, and chordal sparsity decomposition.',
          visual: <ConicDcpSdpLab />,
          notes: (
            <>
              <p>
                Walk through all four presets using Step-0 <strong>Predict–Observe–Explain (POE)</strong>—make a quick
                guess before clicking Next so the visual surprises stick:
              </p>
              <ol>
                <li>
                  <strong>Robust LP → SOCP:</strong> Contrast brittle nominal corner <MathFormula tex="(3, 1)" /> (which
                  blows past the budget by <MathFormula tex="+1.58" /> under noise) against the curved Lorentz cone
                  boundary guarding every perturbation in <MathFormula tex="\|u\|_2 \le 1" />.
                </li>
                <li>
                  <strong>GW MAX-CUT SDP:</strong> Watch the 5-cycle embed symmetrically at{' '}
                  <MathFormula tex="144^\circ" /> spacing (<MathFormula tex="\mathrm{SDP}^* = 4.5225" />) and round via
                  the purple hyperplane <MathFormula tex="r^\perp" /> to slice 4 green edges.
                </li>
                <li>
                  <strong>DCP Verification:</strong> Compare the rejected <code>sqrt(sum_squares(x) + 1)</code> tree
                  side-by-side with the valid <code>norm2([x, 1])</code> tree compiling straight into{' '}
                  <MathFormula tex="\mathcal{Q}^{n+2}" />.
                </li>
                <li>
                  <strong>Chordal SDP Cliff:</strong> Watch the banded 6×6 sparsity pattern split into 4 tiny
                  overlapping 3×3 clique blocks—turning a ~1–2 TB dense Schur matrix at <MathFormula tex="n = 1{,}000" />{' '}
                  into milliseconds per ADMM iteration!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sdp-scaling-and-solvers',
          title: 'Diagnostic Check: SDP Scaling Cliffs, Clarabel & COSMO',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Dense IPM SDPs scale as O(n⁶) FLOPs and O(n⁴) RAM; chordal ADMM (COSMO) breaks this cliff on sparse graphs, while Clarabel excels at 10⁻⁸ high-precision conic IPM solves.',
          visual: (
            <CheckQuestion
              scenario="A Principal optimization engineer is solving two different SDPs via CVXPY: Problem A is a dense 60×60 control Lyapunov LMI requiring 10⁻⁸ accuracy; Problem B is a 4,000-node power-grid optimal power flow SDP with banded/tree graph sparsity of clique width w = 5 that crashes dense IPMs with Out-Of-Memory."
              prompt="Which solver pairing matches the exact scaling and precision geometry of Problem A and Problem B?"
              options={[
                {
                  id: 'a',
                  label: 'Use Simplex on both problems because SDPs are polyhedral after epigraph lowering',
                  detail: 'SDPs define curved spectrahedra, never polytopes, so Simplex cannot solve general LMIs.',
                },
                {
                  id: 'b',
                  label: 'Use Clarabel on Problem B (dense 4,000×4,000 Schur) and COSMO on Problem A to avoid 10⁻⁸ precision',
                  detail: 'Dense 4,000×4,000 IPM forms an O(n²) ≈ 8×10⁶ variable Schur matrix (terabytes of RAM!), while Clarabel gives exact 10⁻⁸ accuracy on Problem A.',
                },
                {
                  id: 'c',
                  label: 'Rewrite both SDPs as unconstrained non-convex quadratics and solve with Perturbed SGD',
                  detail: 'Perturbed SGD does not enforce hard LMI positive semidefiniteness certificates X ≽ 0 cleanly.',
                },
                {
                  id: 'd',
                  label: 'Use Clarabel (conic IPM) for Problem A’s 60×60 10⁻⁸ LMI, and COSMO (ADMM + chordal clique decomposition) for Problem B’s sparse 4,000-node SDP',
                  detail: 'Clarabel converges in ~25 NT Newton steps on n=60; COSMO decomposes the 4,000×4,000 sparse PSD cone into tiny width-5 cliques.',
                },
              ]}
              correctId="d"
              explanation="Dense IPMs (Clarabel) hit O(n⁴) memory and O(n⁶) FLOPs on large SDPs, making n=4,000 impossible densely—while excelling at 10⁻⁸ accuracy for n=60. COSMO exploits chordal sparsity (width w=5 cliques) via ADMM + cached QDLDL to solve massive sparse SDPs cleanly."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of why (d) wins—and why every distractor fails:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why (d) is right:</strong> At <MathFormula tex="n = 60" />,{' '}
                  <MathFormula tex="m = 60(61)/2 = 1{,}830" />—a dense Schur matrix takes only ~26 MB, so{' '}
                  <code>Clarabel</code> hits <MathFormula tex="10^{-8}" /> precision in milliseconds! At{' '}
                  <MathFormula tex="n = 4{,}000" />, dense Schur explodes past hundreds of terabytes, so{' '}
                  <code>COSMO</code>&rsquo;s chordal clique splitting (width <MathFormula tex="w = 5" />) is the right
                  tool!
                </li>
                <li>
                  <strong>Why (a) fails:</strong> Simplex only walks flat polyhedral corners; general LMIs carve
                  curved spectrahedra with infinitely many extreme points.
                </li>
                <li>
                  <strong>Why (b) fails:</strong> It swaps both engines backward—sending the huge sparse graph into the
                  dense O(n⁴)-RAM wall while giving the safety-critical Lyapunov certificate the lower-precision solver!
                </li>
                <li>
                  <strong>Why (c) fails:</strong> Unconstrained SGD drops hard <MathFormula tex="X \succeq 0" />{' '}
                  guarantees—unacceptable when you need a mathematically valid stability or grid-safety certificate!
                </li>
              </ul>
              <p>
                That also tees up <strong>Chapter 6</strong> smoothly: <code>COSMO</code> shatters the{' '}
                <MathFormula tex="O(n^6)" /> SDP wall precisely by using <strong>ADMM operator splitting</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
