import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function ConeAnalogySvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Everyday intuition for conic optimization: intersecting a flat budget plane with a flashlight-shaped convex cone yields one unified solver geometry for LP, SOCP, and SDP"
    >
      {/* Left: What is a cone? */}
      <rect x="14" y="10" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. What Is a Cone? (Flashlight Beam)
      </text>
      <text x="28" y="48" fontSize="9.1" fill="var(--text-muted)">
        If x is inside, any positive scale αx is inside
      </text>
      <polygon points="88,162 222,76 238,148" fill="var(--accent-soft)" stroke="none" />
      <line x1="88" y1="162" x2="222" y2="76" stroke="var(--accent)" strokeWidth="2.2" />
      <line x1="88" y1="162" x2="238" y2="148" stroke="var(--accent)" strokeWidth="2.2" />
      <circle cx="88" cy="162" r="4" fill="var(--text)" />
      <circle cx="148" cy="134" r="4" fill="var(--teal)" />
      <circle cx="204" cy="108" r="4" fill="var(--ok)" />
      <line x1="88" y1="162" x2="210" y2="105" stroke="var(--teal)" strokeWidth="1.4" strokeDasharray="3 3" />
      <text x="88" y="178" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 (origin)
      </text>
      <text x="148" y="124" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        x
      </text>
      <text x="204" y="99" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1.8x
      </text>
      <text x="142" y="192" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Convex cone: αx + βy ∈ K (α, β ≥ 0)
      </text>

      {/* Middle: Slice with flat budget Ax = b */}
      <rect x="282" y="10" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="296" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Slice with Flat Plane (Ax = b)
      </text>
      <text x="296" y="48" fontSize="9.1" fill="var(--text-muted)">
        Constraints = cone ∩ flat rules (Ax = b)
      </text>
      <polygon points="410,162 346,80 474,80" fill="var(--teal-soft)" stroke="none" />
      <ellipse cx="410" cy="80" rx="64" ry="12" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="410" y1="162" x2="346" y2="80" stroke="var(--teal)" strokeWidth="2.1" />
      <line x1="410" y1="162" x2="474" y2="80" stroke="var(--teal)" strokeWidth="2.1" />
      {/* Tilted slice line */}
      <line x1="334" y1="130" x2="486" y2="104" stroke="var(--warn)" strokeWidth="2.4" />
      <ellipse cx="410" cy="117" rx="34" ry="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <circle cx="386" cy="121" r="4.5" fill="var(--ok)" />
      <text x="386" y="142" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x* (best cᵀx)
      </text>
      <text x="410" y="192" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        One linear objective over sliced cone
      </text>

      {/* Right: One engine, three jobs */}
      <rect x="550" y="10" width="256" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="564" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. One Solver Engine, Three Jobs
      </text>
      <text x="564" y="48" fontSize="9.1" fill="var(--text-muted)">
        Swap only the cone K; keep the engine
      </text>
      <rect x="566" y="64" width="224" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="678" y="84" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--accent)">
        LP (ℝ₊ⁿ): Schedules &amp; Routing
      </text>
      <rect x="566" y="106" width="224" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.2" />
      <text x="678" y="126" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--teal)">
        SOCP (𝒬ⁿ): Drone Thrust &amp; Risk
      </text>
      <rect x="566" y="148" width="224" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.2" />
      <text x="678" y="168" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--purple)">
        SDP (𝕊₊ⁿ): Graph Cuts &amp; Control
      </text>
    </svg>
  );
}

function SelfDualConesSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three symmetric self-dual convex cones: non-negative orthant for LP, second-order Lorentz cone for QP and SOCP, and positive semidefinite cone spectrahedron for SDP"
    >
      {/* 1. Nonnegative Orthant R_+^n */}
      <rect x="14" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Non-Negative Orthant ℝ₊ⁿ (LP)
      </text>
      <text x="28" y="48" fontSize="9.2" fill="var(--text-muted)">
        Polyhedral facets; flat boundary edges
      </text>
      <polygon points="84,162 222,162 222,74 84,74" fill="var(--accent-soft)" stroke="none" />
      <line x1="56" y1="162" x2="236" y2="162" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="84" y1="62" x2="84" y2="178" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="84" y1="162" x2="226" y2="162" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="84" y1="162" x2="84" y2="70" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="154" y="122" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        xᵢ ≥ 0
      </text>
      <text x="140" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-dual: (ℝ₊ⁿ)* = ℝ₊ⁿ
      </text>

      {/* 2. Lorentz / Second-Order Cone Q^n */}
      <rect x="284" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="298" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        2. Lorentz Cone 𝒬ⁿ (QP / SOCP)
      </text>
      <text x="298" y="48" fontSize="9.2" fill="var(--text-muted)">
        Smooth circular cross-section (ice-cream cone)
      </text>
      <polygon points="410,164 344,78 476,78" fill="var(--teal-soft)" stroke="none" />
      <ellipse cx="410" cy="78" rx="66" ry="14" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <line x1="410" y1="164" x2="344" y2="78" stroke="var(--teal)" strokeWidth="2.2" />
      <line x1="410" y1="164" x2="476" y2="78" stroke="var(--teal)" strokeWidth="2.2" />
      <line x1="410" y1="62" x2="410" y2="172" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 3" />
      <text x="410" y="128" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        ‖x₁:ₙ₋₁‖₂ ≤ t
      </text>
      <text x="410" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-dual: (𝒬ⁿ)* = 𝒬ⁿ
      </text>

      {/* 3. PSD Cone S_+^2 */}
      <rect x="554" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="568" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. PSD Cone 𝕊₊² Spectrahedron (SDP)
      </text>
      <text x="568" y="48" fontSize="9.2" fill="var(--text-muted)">
        Curved algebraic surface det(X) = xz − y² ≥ 0
      </text>
      <path d="M 620 76 Q 680 184 740 76 Z" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2.2" />
      <ellipse cx="680" cy="76" rx="60" ry="12" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <circle cx="680" cy="130" r="3.5" fill="var(--purple)" />
      <text x="680" y="114" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        X ≽ 0 (rank ≤ 2)
      </text>
      <text x="680" y="191" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-dual under ⟨A,B⟩ = tr(AB)
      </text>
    </svg>
  );
}

function SpectrahedronVsPolytopeSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a flat-faceted LP polytope versus a smooth curved parabolic spectrahedron defined by a 2x2 Linear Matrix Inequality"
    >
      {/* Left: Polytope */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Polytope (LP): Finite Linear Inequalities
      </text>
      <text x="30" y="48" fontSize="9.3" fill="var(--text-muted)">
        Finitely many extreme vertices; piecewise-flat hyperplanes
      </text>
      <polygon points="102,158 144,76 266,76 314,132 230,166" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
      <circle cx="144" cy="76" r="4.5" fill="var(--ok)" />
      <circle cx="266" cy="76" r="4.5" fill="var(--accent)" />
      <circle cx="314" cy="132" r="4.5" fill="var(--accent)" />
      <text x="144" y="67" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Simplex jumps corner-to-corner
      </text>
      <text x="207" y="184" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        LP ⊂ SOCP ⊂ SDP (strict hierarchy)
      </text>

      {/* Right: Spectrahedron */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Spectrahedron (SDP): F₀ + x₁F₁ + x₂F₂ ≽ 0
      </text>
      <text x="436" y="48" fontSize="9.3" fill="var(--text-muted)">
        Curved algebraic boundary (infinitely many extreme points)
      </text>
      <line x1="464" y1="158" x2="764" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="614" y1="62" x2="614" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      <path d="M 524 78 Q 614 238 704 78 Z" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2.4" />
      <line x1="510" y1="78" x2="718" y2="78" stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="614" y="122" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        x₂ ≥ x₁² (det ≥ 0)
      </text>
      <text x="614" y="184" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [[1, x₁], [x₁, x₂]] ≽ 0 ⇔ Schur complement x₂ − x₁² ≥ 0
      </text>
    </svg>
  );
}

function TriangleMaxCutLiftSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of discrete binary MAX-CUT on a 3-node triangle graph achieving 2 cut edges versus lifting the nodes onto a unit circle at 120 degrees for an SDP bound of 2.25"
    >
      {/* Left: Discrete triangle cut */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Discrete MAX-CUT on Triangle K₃ (Hard: xᵢ ∈ {`{±1}`})
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        Two nodes must share a team → at most 2 of 3 edges cut
      </text>
      {/* Edges */}
      <line x1="207" y1="74" x2="128" y2="152" stroke="var(--ok)" strokeWidth="2.6" />
      <line x1="207" y1="74" x2="286" y2="152" stroke="var(--ok)" strokeWidth="2.6" />
      <line x1="128" y1="152" x2="286" y2="152" stroke="var(--danger)" strokeWidth="2.0" strokeDasharray="5 4" />
      {/* Nodes */}
      <circle cx="207" cy="74" r="14" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="207" y="78" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">+1</text>
      <circle cx="128" cy="152" r="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="128" y="156" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">−1</text>
      <circle cx="286" cy="152" r="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="286" y="156" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">−1</text>
      <text x="207" y="182" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2 green edges cut, 1 red edge un-cut → OPT = 2
      </text>

      {/* Right: Lifted unit circle 120° */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. SDP Relaxation: Lift Scalars → Unit Vectors (120° apart)
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Vectors v₁, v₂, v₃ ∈ S¹ spread out symmetrically in 2D
      </text>
      <circle cx="613" cy="116" r="52" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="3 3" />
      {/* 120 deg vectors: -90, 30, 150 */}
      <line x1="613" y1="116" x2="613" y2="64" stroke="var(--purple)" strokeWidth="2.4" />
      <line x1="613" y1="116" x2="658" y2="142" stroke="var(--purple)" strokeWidth="2.4" />
      <line x1="613" y1="116" x2="568" y2="142" stroke="var(--purple)" strokeWidth="2.4" />
      <circle cx="613" cy="64" r="5" fill="var(--purple)" />
      <circle cx="658" cy="142" r="5" fill="var(--purple)" />
      <circle cx="568" cy="142" r="5" fill="var(--purple)" />
      <text x="626" y="64" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">v₁</text>
      <text x="668" y="148" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">v₂</text>
      <text x="556" y="148" textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">v₃</text>
      <text x="640" y="96" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--teal)">120°</text>
      <text x="613" y="182" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        cos(120°) = −0.5 → SDP = 3 × 0.75 = 2.25 ≥ OPT
      </text>
    </svg>
  );
}

function GwHyperplaneRoundingSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Goemans-Williamson MAX-CUT geometric hyperplane rounding on the unit sphere showing angle theta between vectors vi and vj separated with probability theta over pi"
    >
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        A. Unit-Sphere Lifting &amp; Random Hyperplane r⊥
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        Vectors vᵢ, vⱼ ∈ Sⁿ⁻¹ separated iff r falls in the wedge of angle θᵢⱼ
      </text>
      <circle cx="207" cy="118" r="56" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="207" y1="118" x2="255" y2="90" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="207" y1="118" x2="152" y2="100" stroke="var(--warn)" strokeWidth="2.4" />
      <circle cx="255" cy="90" r="4.5" fill="var(--accent)" />
      <circle cx="152" cy="100" r="4.5" fill="var(--warn)" />
      <text x="264" y="88" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">vᵢ (+1)</text>
      <text x="144" y="96" textAnchor="end" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">vⱼ (−1)</text>
      <line x1="200" y1="54" x2="214" y2="182" stroke="var(--ok)" strokeWidth="2.4" strokeDasharray="5 3" />
      <text x="220" y="176" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">r⊥ cut</text>
      <text x="207" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">θᵢⱼ</text>

      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Worst-Case Ratio α_GW = min (θ/π) / ½(1 − cos θ)
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Expected cut per edge ≥ 0.87856 × SDP contribution ∀ θ ∈ [0, π]
      </text>
      <line x1="454" y1="158" x2="774" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="454" y1="68" x2="454" y2="164" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="454" y1="114" x2="774" y2="114" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <path d="M 464 78 Q 570 130 650 114 Q 716 100 764 78" fill="none" stroke="var(--ok)" strokeWidth="2.5" />
      <circle cx="642" cy="114" r="5" fill="var(--warn)" />
      <text x="642" y="138" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Minimum ≈ 0.87856 at θ ≈ 133.6°
      </text>
      <text x="462" y="76" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">1.00</text>
      <text x="760" y="174" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">θ = π</text>
    </svg>
  );
}

export const conicGeometryAndSdpRelaxationsTopic: Topic = {
  id: 'conic-geometry-and-sdp-relaxations',
  number: '5.1',
  title: 'Conic Normal Form, Duality, QP/SOCP & Semidefinite Relaxations',
  summary:
    'Unifying Linear Programming (LP), Quadratic Programming (QP), Second-Order Cone Programming (SOCP), and Semidefinite Programming (SDP) under conic normal form Ax = b, x ∈ K; self-dual cones and Conic Slater duality; hand-traceable 2×2 PSD and SOC worked examples; robust LP and portfolio volatility SOCPs; spectrahedra vs. polytopes; and Goemans–Williamson 0.878 MAX-CUT, Nuclear-Norm Matrix Completion, Lyapunov LMIs, and LipSDP.',
  status: 'ready',
  sections: [
    {
      id: 'conic-normal-form-duality-qp-socp',
      number: '5.1.1',
      title: 'Conic Normal Form, Self-Dual Cones & QP/SOCP Reformulations',
      depth: 'concept',
      summary:
        'Starting from a plain-English cone intuition and vocabulary primer, unifying LP, QP, SOCP, and SDP under linear objectives over self-dual cones, practicing 2×2 PSD and SOC checks by hand, deriving conic strong duality via Slater’s condition, reformulating robust uncertainty and portfolio variance into SOCPs, and contrasting spectrahedra against polytopes.',
      prerequisites: ['optim-01-convexity', 'optim-02-lp-ilp', 'optim-03-kkt-sgd'],
      terms: [
        'Conic Normal Form',
        'Self-Dual Cone',
        'Second-Order Cone Programming (SOCP)',
        'Semidefinite Programming (SDP)',
        'Spectrahedron',
        'Schur Complement',
        'Frobenius Inner Product',
      ],
      slides: [
        {
          id: 'conic-everyday-motivation-vocab',
          title: 'Why Cones? One Solver Engine for Schedules, Drones & Graphs',
          subtitle: 'Start here: a plain-English flashlight-beam picture and vocabulary primer before any formulas',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'A convex cone is like a flashlight beam from the origin: intersecting it with flat rules (Ax = b) and minimizing one straight slope (cᵀx) lets a single solver handle LP, QP, SOCP, and SDP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ConeAnalogySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Plain-English Geometry Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>Cone (<MathFormula tex="\mathcal{K}" />):</strong> a shape anchored at zero where scaling
                        any member by a positive number keeps it inside (like a flashlight beam).
                      </li>
                      <li>
                        <strong>Self-dual cone (<MathFormula tex="\mathcal{K}^* = \mathcal{K}" />):</strong> every
                        vector forming an acute or right angle (<MathFormula tex="\ge 0" />) with the whole cone is
                        already inside the <em>same</em> cone.
                      </li>
                      <li>
                        <strong>SOC / ice-cream cone (<MathFormula tex="\mathcal{Q}^n" />):</strong> pairs{' '}
                        <MathFormula tex="(t, u)" /> whose radius satisfies <MathFormula tex="\|u\|_2 \le t" />—perfect
                        for drone thrust caps and portfolio risk!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Plain-English Matrix &amp; SDP Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>PSD matrix (<MathFormula tex="\mathbb{S}_+^n" />, <MathFormula tex="X \succeq 0" />):</strong>{' '}
                        a symmetric matrix whose &ldquo;energy&rdquo; <MathFormula tex="v^T X v \ge 0" /> for every
                        vector <MathFormula tex="v" /> (equivalently, all eigenvalues <MathFormula tex="\ge 0" />).
                      </li>
                      <li>
                        <strong>Spectrahedron:</strong> the smooth, curved feasible shape carved out by keeping a matrix
                        linear combination inside <MathFormula tex="\mathbb{S}_+^n" />.
                      </li>
                      <li>
                        <strong>Frobenius inner product (<MathFormula tex="\langle A, B \rangle = \mathrm{tr}(AB)" />):</strong>{' '}
                        just the ordinary dot product between two symmetric matrices (multiply matching slots, add up).
                      </li>
                      <li>
                        <strong>Schur complement:</strong> a block-matrix rewrite trick turning curved fractions like{' '}
                        <MathFormula tex="C - B^T A^{-1} B \succeq 0" /> into one flat matrix inequality!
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
                Suppose you lead an optimization team asked to solve three completely different problems: scheduling
                delivery trucks (a <strong>Linear Program</strong>), capping a delivery drone&rsquo;s total thrust{' '}
                <MathFormula tex="\sqrt{f_x^2 + f_y^2} \le f_{\max}" /> (a <strong>Second-Order Cone Program</strong>),
                and partitioning a social network or certifying robot stability (a <strong>Semidefinite Program</strong>).
                Writing and maintaining three separate high-reliability solvers would be a nightmare.
              </p>
              <p>
                <strong>How to read the three panels above:</strong> Panel 1 shows the core idea of a{' '}
                <strong>cone</strong>: picture a flashlight beam starting at the origin <MathFormula tex="0" />. If a
                point <MathFormula tex="x" /> is lit up by the beam, then <MathFormula tex="1.8x" /> (and any positive
                multiple or nonnegative blend <MathFormula tex="\alpha x + \beta y" />) is also lit up. (Quick
                reminder: a <em>convex set</em> contains the straight line segment between any two of its points—so a
                convex cone has no dents or gaps!) Panel 2 slices that beam with a flat plane of equality rules{' '}
                <MathFormula tex="Ax = b" />, leaving a tidy convex slice where one lowest corner{' '}
                <MathFormula tex="x^*" /> minimizes a straight linear score <MathFormula tex="c^T x" />. Panel 3 shows
                the engineering payoff: keep the exact same solver engine and simply swap which cone{' '}
                <MathFormula tex="\mathcal{K}" /> you plug in!
              </p>
              <p>
                Skim both vocabulary boxes on canvas before advancing. You do not need to memorize them now—every term
                will immediately be exercised with tiny 2×2 numbers in the next two slides. (Quick matrix reminder: a
                symmetric matrix <MathFormula tex="X = X^T" /> has real <em>eigenvalues</em> <MathFormula tex="\lambda_i" />{' '}
                that measure how much it stretches space along perpendicular axes; <MathFormula tex="X \succeq 0" />{' '}
                simply means no axis flips negative!)
              </p>
            </>
          ),
        },
        {
          id: 'conic-normal-form-unification',
          title: 'The Universal Conic Normal Form: LP, QP, SOCP & SDP',
          subtitle:
            'Every standard convex program compiles to minimizing a linear objective over an affine subspace intersected with a Cartesian product of symmetric cones',
          tag: 'Basics · Conic Unification',
          fragments: 2,
          takeaway:
            'Linear objectives cᵀx over Ax = b and x ∈ K unify LP (ℝ₊ⁿ), QP/SOCP (Lorentz cone 𝒬ⁿ), and SDP (PSD cone 𝕊₊ⁿ) inside one solver interface.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SelfDualConesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Standard Primal Conic Normal Form
                    </div>
                    <MathFormula
                      tex="\min_{x} \; \langle c, x \rangle \quad \text{s.t.} \quad A x = b, \quad x \in \mathcal{K} = \mathcal{K}_1 \times \dots \times \mathcal{K}_r"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every nonlinearity moves out of the objective and into cone membership{' '}
                      <MathFormula tex="x \in \mathcal{K}" />! For example, minimizing{' '}
                      <MathFormula tex="\frac{1}{2}\|Qx\|_2^2" /> becomes linear <MathFormula tex="\min t" /> with a
                      rotated second-order cone <MathFormula tex="2t \cdot 1 \ge \|Qx\|_2^2" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Hand-Traceable 2D/3D Cone Checks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>LP:</strong> <MathFormula tex="x = (2, 5) \in \mathbb{R}_+^2" /> (both entries{' '}
                      <MathFormula tex="\ge 0" />).
                      <br />• <strong>SOCP:</strong> <MathFormula tex="(5, 3, 4) \in \mathcal{Q}^3" /> because{' '}
                      <MathFormula tex="\sqrt{3^2 + 4^2} = 5 \le 5" /> (right on the cone&rsquo;s boundary!).
                      <br />• <strong>SDP:</strong>{' '}
                      <MathFormula tex="\begin{bmatrix} 4 & 2 \\ 2 & 2 \end{bmatrix} \in \mathbb{S}_+^2" /> because{' '}
                      <MathFormula tex="4 > 0" />, <MathFormula tex="2 > 0" />, and{' '}
                      <MathFormula tex="\det = 8 - 4 = 4 \ge 0" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the three cones above:</strong> Panel 1 is the familiar first quadrant{' '}
                <MathFormula tex="\mathbb{R}_+^2" /> used in Linear Programming—its walls are flat edges meeting at a
                sharp corner. Panel 2 is the 3D Lorentz &ldquo;ice-cream cone&rdquo; <MathFormula tex="\mathcal{Q}^3" />
                : as you climb higher along the vertical axis <MathFormula tex="t" />, the allowed horizontal circle{' '}
                <MathFormula tex="\|u\|_2 \le t" /> widens smoothly. Panel 3 draws a slice of the 2×2 PSD cone{' '}
                <MathFormula tex="\mathbb{S}_+^2" />: a symmetric matrix{' '}
                <MathFormula tex="\begin{bmatrix} x & y \\ y & z \end{bmatrix}" /> has 3 numbers{' '}
                <MathFormula tex="(x, y, z)" />, and requiring <MathFormula tex="x \ge 0, z \ge 0, xz - y^2 \ge 0" />{' '}
                carves a curved algebraic horn!
              </p>
              <p>
                Modern solvers (<code>Clarabel</code>, <code>SCS</code>, <code>Mosek</code>) love{' '}
                <strong>Conic Normal Form</strong> because the objective <MathFormula tex="c^T x" /> and equality{' '}
                <MathFormula tex="Ax = b" /> are completely linear. All curved geometry is quarantined inside{' '}
                <MathFormula tex="x \in \mathcal{K}" />, and Cartesian products{' '}
                <MathFormula tex="\mathbb{R}_+^{n_1} \times \mathcal{Q}^{n_2} \times \mathbb{S}_+^{n_3}" /> mix
                freely in one problem! You can test membership in all three cones with basic high-school arithmetic in
                Box 2: notice the classic 3-4-5 right triangle sits directly on the skin of{' '}
                <MathFormula tex="\mathcal{Q}^3" />.
              </p>
              <p>
                And notice the clever objective trick in Box 1: if your problem says &ldquo;minimize{' '}
                <MathFormula tex="\frac{1}{2}\|Qx\|_2^2" />,&rdquo; introduce one helper number <MathFormula tex="t" />{' '}
                (called an <em>epigraph variable</em>), minimize the linear score <MathFormula tex="t" />, and require{' '}
                <MathFormula tex="t \ge \frac{1}{2}\|Qx\|_2^2" />. Every nonlinear objective becomes a linear slope
                pushing against a curved cone floor!
              </p>
            </>
          ),
          references: [
            {
              label: 'Convex Optimization (Chapter 4: Convex Optimization Problems)',
              authors: 'Boyd, S. & Vandenberghe, L.',
              venue: 'Cambridge University Press',
              year: 2004,
            },
          ],
        },
        {
          id: 'worked-2x2-psd-and-soc-examples',
          title: 'Worked Hand Traces: 2×2 PSD Test & Turning Portfolio Risk into a Cone',
          subtitle: 'Check cone membership by hand with tiny numbers before touching abstract theorems',
          tag: 'Worked Trace · First Numbers',
          fragments: 2,
          takeaway:
            'A 2×2 symmetric matrix [[a, b], [b, c]] is PSD iff a ≥ 0, c ≥ 0, and ac ≥ b²; a Euclidean risk cap √((0.2x₁)² + (0.3x₂)²) ≤ 0.25 drops straight into the 3D Lorentz cone 𝒬³.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    1. Hand Trace: 2×2 PSD Check (ac ≥ b²)
                  </div>
                  <MathFormula
                    tex="\begin{bmatrix} a & b \\ b & c \end{bmatrix} \succeq 0 \;\Longleftrightarrow\; a \ge 0,\; c \ge 0,\; ac - b^2 \ge 0"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <div>
                      <strong style={{ color: 'var(--ok)' }}>Pass:</strong>{' '}
                      <MathFormula tex="M_1 = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}" /> → diagonal entries{' '}
                      <MathFormula tex="2, 2 \ge 0" />, determinant <MathFormula tex="2(2) - 1^2 = 3 \ge 0" />.
                      Eigenvalues are <MathFormula tex="\lambda = 3, 1" /> (both <MathFormula tex="\ge 0" />)!
                    </div>
                    <div>
                      <strong style={{ color: 'var(--danger)' }}>Fail:</strong>{' '}
                      <MathFormula tex="M_2 = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}" /> → diagonal entries look
                      positive (<MathFormula tex="1, 1 \ge 0" />), <em>but</em> determinant is{' '}
                      <MathFormula tex="1(1) - 2^2 = -3 &lt; 0" />! Check vector <MathFormula tex="v = (1, -1)" />:{' '}
                      <MathFormula tex="v^T M_2 v = 1 - 4 + 1 = -2 &lt; 0" />. Not PSD!
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Watch out: positive diagonal entries alone do NOT guarantee PSD—large off-diagonal coupling{' '}
                      <MathFormula tex="b" /> can tip an eigenvalue negative!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    2. Hand Trace: Markowitz Risk Cap → 𝒬³
                  </div>
                  <MathFormula
                    tex="\|Ax + b\|_2 \le c^T x + d \;\Longleftrightarrow\; \big(c^T x + d,\; Ax + b\big) \in \mathcal{Q}^{m+1}"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <div>
                      <strong>Setup:</strong> 2 uncorrelated stocks with volatilities <MathFormula tex="0.20" /> and{' '}
                      <MathFormula tex="0.30" />. Risk budget ceiling: <MathFormula tex="\sigma_{\max} = 0.25" />.
                    </div>
                    <div>
                      <strong>SOC form:</strong>{' '}
                      <MathFormula tex="\sqrt{(0.2x_1)^2 + (0.3x_2)^2} \le 0.25 \iff (0.25,\, 0.2x_1,\, 0.3x_2) \in \mathcal{Q}^3" />.
                    </div>
                    <div>
                      <strong style={{ color: 'var(--ok)' }}>Safe split</strong> <MathFormula tex="(0.5, 0.5)" />:{' '}
                      <MathFormula tex="\sqrt{0.10^2 + 0.15^2} = \sqrt{0.0325} \approx 0.180 \le 0.25" /> (strictly inside!).
                    </div>
                    <div>
                      <strong style={{ color: 'var(--warn)' }}>Boundary</strong> <MathFormula tex="(1.0, 0.5)" />:{' '}
                      <MathFormula tex="\sqrt{0.20^2 + 0.15^2} = \sqrt{0.0625} = 0.250 \le 0.25" /> (exact skin!).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify both tiny examples by hand—they build instant intuition you will reuse for the rest of the
                chapter. In Box 1, why does a 2×2 matrix test boil down to <MathFormula tex="ac \ge b^2" />? Because for
                any vector <MathFormula tex="v = (v_1, v_2)" />, the quadratic &ldquo;energy&rdquo;{' '}
                <MathFormula tex="v^T M v = a v_1^2 + 2b v_1 v_2 + c v_2^2" /> stays nonnegative if and only if the
                parabola in <MathFormula tex="v_1 / v_2" /> never dips below zero—which is literally the quadratic
                discriminant <MathFormula tex="(2b)^2 - 4ac \le 0" />, or <MathFormula tex="ac \ge b^2" />!
              </p>
              <p>
                Look at the trap in <MathFormula tex="M_2 = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}" />: beginners
                often glance at the positive diagonal entries <MathFormula tex="(1, 1)" /> and assume the matrix is
                safe. Plugging in <MathFormula tex="v = (1, -1)" /> immediately catches the hidden negative energy:{' '}
                <MathFormula tex="1(1)^2 + 2(2)(1)(-1) + 1(-1)^2 = 1 - 4 + 1 = -2" />. (Indeed, the eigenvalues of{' '}
                <MathFormula tex="M_2" /> are <MathFormula tex="1 + 2 = 3" /> and <MathFormula tex="1 - 2 = -1" />.)
              </p>
              <p>
                Now inspect Box 2: notice how cleanly the standard Markowitz portfolio risk constraint drops into the
                exact Lorentz cone template <MathFormula tex="(c^T x + d,\, Ax + b) \in \mathcal{Q}^3" /> with{' '}
                <MathFormula tex="c = 0, d = 0.25, b = 0, A = \mathrm{diag}(0.2, 0.3)" />. If the user holds{' '}
                <MathFormula tex="x = (0.5, 0.5)" />, diversification keeps total risk at <MathFormula tex="0.180" />{' '}
                (far below the <MathFormula tex="0.25" /> ceiling). Notice that <MathFormula tex="(0.5, 0.5)" /> is{' '}
                <em>strictly inside</em> the cone—a property called <strong>Slater interiority</strong>, which is
                precisely what unlocks strong duality on the next slide!
              </p>
            </>
          ),
        },
        {
          id: 'self-dual-cones-and-conic-slater-duality',
          title: 'Self-Dual Cones & Conic Slater Strong Duality',
          subtitle:
            'Generalizing LP duality from nonnegative orthants to arbitrary proper cones and proving zero duality gap under strict conic interiority',
          tag: 'Formal Theory · Conic Duality',
          fragments: 1,
          takeaway:
            'ℝ₊ⁿ, 𝒬ⁿ, and 𝕊₊ⁿ are all self-dual (K* = K); under Conic Slater’s condition (∃ strictly interior x ∈ int(K) with Ax = b), strong duality p* = d* holds cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Deriving the Conic Dual & Self-Duality of ℝ₊ⁿ, 𝒬ⁿ, and 𝕊₊ⁿ"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define the Dual Cone K* via nonnegative inner products',
                    tex: '\\mathcal{K}^* = \\big\\{ s : \\langle s, x \\rangle \\ge 0 \\;\\; \\forall x \\in \\mathcal{K} \\big\\}',
                    note: 'Dual multipliers s must form an acute or right angle with every primal cone element so ⟨s, x⟩ ≥ 0 always lower-bounds zero.',
                  },
                  {
                    label: 'Verify Self-Duality (K* = K) for all three symmetric cones',
                    tex: '\\text{LP: } (\\mathbb{R}_+^n)^* = \\mathbb{R}_+^n, \\quad \\text{SOCP: } (\\mathcal{Q}^n)^* = \\mathcal{Q}^n, \\quad \\text{SDP: } (\\mathbb{S}_+^n)^* = \\mathbb{S}_+^n',
                    note: 'For SDP, ⟨S, X⟩ = tr(SX) = ∑ λᵢ(S) vᵢᵀ X vᵢ ≥ 0 ∀ X ≽ 0 holds if and only if every eigenvalue λᵢ(S) ≥ 0 (S ≽ 0)!',
                  },
                  {
                    label: 'Conic Lagrangian → Dual Problem & Complementary Slackness',
                    tex: '\\max_{y, s} \\; b^T y \\quad \\text{s.t.} \\quad A^T y + s = c, \\quad s \\in \\mathcal{K}^*, \\qquad \\langle x^*, s^* \\rangle = 0',
                    note: 'For SDP, tr(X* S*) = 0 with X*, S* ≽ 0 forces X* S* = 0 (simultaneous orthogonal eigenvectors!).',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Conic Slater’s Theorem (When Does Strong Duality p* = d* Hold?)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Unlike flat polyhedral LPs (where feasibility alone guarantees <MathFormula tex="p^* = d^*" />),
                    curved SOCPs and SDPs can exhibit a <strong>nonzero duality gap</strong> or unattained optima if
                    feasible sets merely graze the cone boundary! If there exists a strictly interior feasible point{' '}
                    <MathFormula tex="\tilde{x} \in \mathrm{int}(\mathcal{K})" /> (e.g., <MathFormula tex="X \succ 0" />{' '}
                    with <MathFormula tex="\mathcal{A}(X) = b" />), then <MathFormula tex="p^* = d^*" /> and the dual
                    optimum is attained.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Quick reminder from Chapters 3–4 (KKT &amp; Slater):</strong> In Lagrangian duality, we attach
                price multipliers to constraints to get a dual lower bound <MathFormula tex="d^* \le p^*" />. The gap{' '}
                <MathFormula tex="p^* - d^* = 0" /> (<em>strong duality</em>) tells us our certificate matches the true
                optimum with zero slack, and <em>complementary slackness</em> means primal and dual stay orthogonal:{' '}
                <MathFormula tex="\langle x^*, s^* \rangle = 0" />.
              </p>
              <p>
                Step through the three derivation lines slowly. In Step 1, ask: &ldquo;Which vectors{' '}
                <MathFormula tex="s" /> never point backward against anything in my cone{' '}
                <MathFormula tex="\mathcal{K}" />?&rdquo; Think of the dual cone <MathFormula tex="\mathcal{K}^*" /> as
                all vectors forming a <MathFormula tex="\le 90^\circ" /> angle with every vector in{' '}
                <MathFormula tex="\mathcal{K}" />. Remarkably, the three superstars—<MathFormula tex="\mathbb{R}_+^n" />,{' '}
                <MathFormula tex="\mathcal{Q}^n" /> (the exact <MathFormula tex="45^\circ" /> ice-cream cone!), and{' '}
                <MathFormula tex="\mathbb{S}_+^n" />—are all <strong>self-dual</strong>: their dual cone is an exact
                twin of themselves! (Verify on a <MathFormula tex="45^\circ" /> flashlight beam: tilt any ray inside
                the beam, and the farthest other ray is <MathFormula tex="90^\circ" /> away, so every dot product stays{' '}
                <MathFormula tex="\ge 0" />.)
              </p>
              <Callout kind="pitfall" title="Concrete 3×3 SDP Counterexample Without Slater">
                Minimize <MathFormula tex="X_{11}" /> over <MathFormula tex="X \in \mathbb{S}_+^3" /> subject to{' '}
                <MathFormula tex="X_{22} = 0" /> and <MathFormula tex="X_{11} + 2X_{23} = 1" />. Because{' '}
                <MathFormula tex="X \succeq 0" /> and <MathFormula tex="X_{22} = 0" /> force the entire 2nd row and
                column to zero, <MathFormula tex="X_{23} = 0" /> so <MathFormula tex="p^* = 1" />. Yet the dual
                requires <MathFormula tex="S = \begin{bmatrix} 1-y_2 & 0 & 0 \\ 0 & -y_1 & -y_2 \\ 0 & -y_2 & 0 \end{bmatrix} \succeq 0" />,
                which forces <MathFormula tex="y_2 = 0" /> and gives <MathFormula tex="d^* = 0" />! A nonzero gap{' '}
                <MathFormula tex="p^* - d^* = 1" /> appears whenever strict interiority (<MathFormula tex="X \succ 0" />) fails.
              </Callout>
            </>
          ),
        },
        {
          id: 'qp-socp-robust-and-portfolio',
          title: 'Canonical QP & SOCP Reformulations: Robust LP & Portfolio Volatility',
          subtitle:
            'Turning ellipsoidal parameter uncertainty and covariance risk ceilings into exact Second-Order Cone constraints',
          tag: 'Mechanism · QP & SOCP Modeling',
          fragments: 2,
          takeaway:
            'Worst-case linear constraints over an ellipsoid uᵀu ≤ 1 simplify identically to a deterministic SOCP constraint aᵢᵀx + ‖Pᵢᵀx‖₂ ≤ bᵢ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                  Exact Deterministic Equivalent of Ellipsoidal Robust LP
                </div>
                <MathFormula
                  tex="\max_{\|u\|_2 \le 1} \; (a_i + P_i u)^T x \le b_i \quad \Longleftrightarrow \quad a_i^T x + \|P_i^T x\|_2 \le b_i \quad \Longleftrightarrow \quad \big(b_i - a_i^T x,\, P_i^T x\big) \in \mathcal{Q}^{k+1}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  By Cauchy–Schwarz, the adversarial worst-case perturbation aligns <MathFormula tex="u" /> parallel to{' '}
                  <MathFormula tex="P_i^T x" />, replacing an infinite family of constraints{' '}
                  <MathFormula tex="\forall \|u\|_2 \le 1" /> with a single smooth SOC!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Markowitz Portfolio &amp; Robust Return SOCP
                    </div>
                    <MathFormula
                      tex="\max_{w \in \Delta_n} \; \hat{\mu}^T w - \kappa \|\Sigma_{\mu}^{1/2} w\|_2 \quad \text{s.t.} \quad \|\Sigma^{1/2} w\|_2 \le \sigma_{\max}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Factoring covariance <MathFormula tex="\Sigma = L L^T" /> puts portfolio volatility{' '}
                      <MathFormula tex="\sqrt{w^T \Sigma w} = \|L^T w\|_2 \le \sigma_{\max}" /> and mean-estimation error
                      balls directly into Lorentz cones—solving in milliseconds for <MathFormula tex="n = 5{,}000" />{' '}
                      assets.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. QP → Rotated Second-Order Cone
                    </div>
                    <MathFormula
                      tex="\frac{1}{2}\|Q x\|_2^2 \le t \quad \Longleftrightarrow \quad \left\|\begin{bmatrix} Q x \\ (t - 1/2) \end{bmatrix}\right\|_2 \le t + \frac{1}{2}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every convex Quadratic Program (QP) embeds into SOCP via the algebraic identity{' '}
                      <MathFormula tex="2t = (t + \tfrac{1}{2})^2 - (t - \tfrac{1}{2})^2" />, though modern QP-native
                      solvers (<code>Clarabel</code>) keep <MathFormula tex="\frac{1}{2}x^T P x" /> directly in KKT to
                      skip slack overhead!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why are plain LPs dangerously brittle in real factories, power grids, and trading desks? Because simplex
                always jams your solution onto sharp corner vertices where multiple budgets hit 100.00% capacity with
                zero spare room. Even <MathFormula tex="1\%" /> measurement noise in the constraint coefficients{' '}
                <MathFormula tex="a_i" /> pushes that nominal corner outside the real-world feasible region!
              </p>
              <p>
                <strong>How Cauchy–Schwarz turns infinitely many checks into one cone:</strong> We want{' '}
                <MathFormula tex="(a_i + P_i u)^T x \le b_i" /> to hold against the <em>single worst</em> noise vector{' '}
                <MathFormula tex="u" /> on the unit ball <MathFormula tex="\|u\|_2 \le 1" />. (Quick reminder: the{' '}
                <em>Cauchy–Schwarz inequality</em> says <MathFormula tex="u^T v \le \|u\|_2 \|v\|_2" />, hitting exact
                equality when <MathFormula tex="u" /> points in the exact direction of <MathFormula tex="v" />.) Setting{' '}
                <MathFormula tex="v = P_i^T x" />, the worst-case noise adds exactly{' '}
                <MathFormula tex="+\|P_i^T x\|_2" />—an automatic safety cushion proportional to how exposed{' '}
                <MathFormula tex="x" /> is!
              </p>
              <p>
                In Box 1, apply that exact same trick to a stock portfolio with estimated return{' '}
                <MathFormula tex="\hat{\mu}" /> and Cholesky factor <MathFormula tex="L" /> of covariance{' '}
                <MathFormula tex="\Sigma = L L^T" /> (just like a matrix square root). In Box 2, verify the QP-to-SOCP
                rewrite by squaring both sides: <MathFormula tex="\|Qx\|_2^2 + (t - \frac{1}{2})^2 \le (t + \frac{1}{2})^2" />.
                Expand the squares and the <MathFormula tex="t^2" /> and <MathFormula tex="\frac{1}{4}" /> terms cancel,
                leaving <MathFormula tex="\|Qx\|_2^2 \le 2t" />, or <MathFormula tex="\frac{1}{2}\|Qx\|_2^2 \le t" />!
                (In Section 5.2.2 you&rsquo;ll see how <code>Clarabel</code> avoids even this extra slack variable.)
              </p>
            </>
          ),
          references: [
            {
              label: 'Robust Solutions of Uncertain Linear Programs',
              authors: 'Ben-Tal, A. & Nemirovski, A.',
              venue: 'Operations Research Letters, 25(1)',
              year: 1999,
            },
          ],
        },
        {
          id: 'spectrahedra-vs-polytopes-sdp',
          title: 'Spectrahedra vs. Polytopes: Geometry of Semidefinite Programming',
          subtitle:
            'How Linear Matrix Inequalities (LMIs) carve smooth, curved convex bodies strictly richer than any polyhedral LP or SOCP',
          tag: 'Formal Theory · Spectrahedra',
          fragments: 2,
          takeaway:
            'A spectrahedron {x : F₀ + ∑ xᵢ Fᵢ ≽ 0} has curved algebraic faces defined by det = 0 and generalizes both polytopes and Lorentz cones via Schur complements.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SpectrahedronVsPolytopeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      1. Schur Complement LMI Equivalence
                    </div>
                    <MathFormula
                      tex="\begin{bmatrix} A & B \\ B^T & C \end{bmatrix} \succeq 0 \;\; (A \succ 0) \quad \Longleftrightarrow \quad C - B^T A^{-1} B \succeq 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Setting <MathFormula tex="A = t I" />, <MathFormula tex="B = x" />, <MathFormula tex="C = t" />{' '}
                      shows <MathFormula tex="t - \frac{1}{t}\|x\|_2^2 \ge 0 \iff \|x\|_2 \le t" />: every Lorentz cone{' '}
                      <MathFormula tex="\mathcal{Q}^n" /> is an arrow-shaped <MathFormula tex="(n+1) \times (n+1)" /> LMI!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Why SDP Strictly Exceeds LP/SOCP
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      While any 2D conic section (parabola, ellipse) is SOCP-representable, eigenvalue constraints like{' '}
                      <MathFormula tex="\lambda_{\max}(F(x)) \le t \iff tI - F(x) \succeq 0" /> couple all eigenvalues
                      globally—requiring <MathFormula tex="\mathbb{S}_+^n" /> rather than scalar norms.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the comparison above:</strong> Panel A shows an LP polytope—its walls are flat
                planes meeting at finitely many sharp corners, which is why the Simplex algorithm simply walks from one
                corner to the next. Panel B shows a 2D <strong>spectrahedron</strong> defined by the tiny 2×2 matrix
                inequality <MathFormula tex="\begin{bmatrix} 1 & x_1 \\ x_1 & x_2 \end{bmatrix} \succeq 0" /> clipped
                below <MathFormula tex="x_2 \le 1" />. Using our 2×2 rule (<MathFormula tex="ac \ge b^2" />), that matrix
                inequality simplifies straight to the parabola <MathFormula tex="x_2 \ge x_1^2" />! Every point along
                that curved bottom edge is an extreme point—infinitely many corners.
              </p>
              <p>
                Box 1 introduces the Swiss-army knife of SDP modeling: the <strong>Schur complement</strong>. Think of
                it as &ldquo;completing the square for block matrices.&rdquo; Whenever you see an awkward inverse like{' '}
                <MathFormula tex="B^T A^{-1} B" /> inside a constraint, lift it into one block matrix{' '}
                <MathFormula tex="\begin{bmatrix} A & B \\ B^T & C \end{bmatrix} \succeq 0" /> and the inverse
                vanishes! Try plugging in <MathFormula tex="A = 1, B = x_1, C = x_2" />: you instantly recover Panel
                B&rsquo;s exact parabola!
              </p>
              <p>
                That gives us the strict expressiveness ladder:{' '}
                <MathFormula tex="\text{LP} \subsetneq \text{QP} \subsetneq \text{SOCP} \subsetneq \text{SDP}" />.
                Any diagonal LMI is an LP; any arrow-head LMI is an SOCP; and general coupled symmetric matrix
                inequalities unlock eigenvalue caps, combinatorial graph relaxations, and polynomial stability proofs.
              </p>
            </>
          ),
        },
        {
          id: 'check-conic-normal-form',
          title: 'Diagnostic Check: Conic Duality, Robust SOCP & Spectrahedra',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Ellipsoidal LP uncertainty turns into a deterministic Lorentz cone constraint aᵀx + ‖Pᵀx‖₂ ≤ b, while SDP spectrahedra strictly generalize polytopes under self-dual trace duality.',
          visual: (
            <CheckQuestion
              scenario="A Staff risk engineer models a linear capacity constraint (a + Pu)ᵀx ≤ b under ellipsoidal estimation uncertainty ‖u‖₂ ≤ 1, where a ∈ ℝⁿ and P ∈ ℝⁿˣᵏ."
              prompt="How does this semi-infinite constraint convert into an exact finite convex program, and which cone certifies zero duality gap under strict feasibility?"
              options={[
                {
                  id: 'a',
                  label: 'It remains NP-hard unless approximated by sampling 10,000 random vectors u and solving a large LP',
                  detail: 'Sampling misses worst-case ellipsoid corners unless exponentially many samples are drawn in high dimension.',
                },
                {
                  id: 'b',
                  label: 'It simplifies identically to aᵀx + ‖Pᵀx‖₂ ≤ b via Cauchy–Schwarz, placing (b − aᵀx, Pᵀx) in the self-dual Lorentz cone 𝒬^{k+1}',
                  detail: 'Max over ‖u‖₂ ≤ 1 of uᵀ(Pᵀx) is ‖Pᵀx‖₂; Slater interiority gives exact conic strong duality.',
                },
                {
                  id: 'c',
                  label: 'It converts to a linear constraint aᵀx + ‖Pᵀx‖₁ ≤ b over the nonnegative orthant ℝ₊ⁿ',
                  detail: 'The ℓ₁ norm corresponds to an ℓ_∞ box uncertainty set ‖u‖_∞ ≤ 1, not a Euclidean ball ‖u‖₂ ≤ 1.',
                },
                {
                  id: 'd',
                  label: 'It requires dropping rank(X) = 1 from an n × n SDP matrix variable X ≽ 0',
                  detail: 'Linear uncertainty over a Euclidean ball is an exact SOCP—no SDP matrix lifting or relaxation gap is involved.',
                },
              ]}
              correctId="b"
              explanation="For any vector v = Pᵀx, max_{‖u‖₂ ≤ 1} uᵀv = ‖v‖₂ = ‖Pᵀx‖₂. Thus (a + Pu)ᵀx ≤ b for all ‖u‖₂ ≤ 1 holds if and only if (b − aᵀx, Pᵀx) belongs to the self-dual Lorentz cone 𝒬^{k+1}."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of why (b) wins—and why every distractor fails:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why (b) is exact:</strong> Rewriting <MathFormula tex="(a + Pu)^T x \le b" /> gives{' '}
                  <MathFormula tex="a^T x + u^T (P^T x) \le b" />. By Cauchy–Schwarz, the largest value{' '}
                  <MathFormula tex="u^T v" /> can reach over the unit ball <MathFormula tex="\|u\|_2 \le 1" /> is
                  literally <MathFormula tex="\|v\|_2 = \|P^T x\|_2" />—putting{' '}
                  <MathFormula tex="(b - a^T x, P^T x) \in \mathcal{Q}^{k+1}" />.
                </li>
                <li>
                  <strong>Why (a) fails:</strong> Random sampling only guards the sampled directions, leaving huge
                  blind spots in high dimensions; we never need sampling when a closed-form exact dual norm exists!
                </li>
                <li>
                  <strong>Why (c) fails:</strong> Match the uncertainty shape to its <em>dual norm</em>: a Euclidean{' '}
                  <MathFormula tex="\ell_2" /> ball yields an <MathFormula tex="\ell_2" /> SOCP, whereas an{' '}
                  <MathFormula tex="\ell_\infty" /> box (<MathFormula tex="|u_j| \le 1" />) yields an{' '}
                  <MathFormula tex="\ell_1" /> LP. Swapping them protects the wrong set!
                </li>
                <li>
                  <strong>Why (d) fails:</strong> Matrix lifting and dropping <MathFormula tex="\mathrm{rank}(X) = 1" />{' '}
                  only arise for <em>non-convex quadratic</em> constraints or discrete variables—a linear inequality
                  over an <MathFormula tex="\ell_2" /> ball is already an exact SOCP with zero relaxation gap.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'sdp-relaxations-and-control-applications',
      number: '5.1.2',
      title: 'SDP Relaxations: Goemans–Williamson MAX-CUT, Matrix Completion & LMIs',
      depth: 'mechanism',
      summary:
        'Starting from a 3-node triangle MAX-CUT picture and hand-traceable SDP bound, lifting non-convex quadratic and rank problems into tractable Semidefinite Programs: Goemans–Williamson 0.878 MAX-CUT relaxation and hyperplane rounding, Nuclear-Norm Matrix Completion via Schur complements, and Staff applications to Control Lyapunov stability and LipSDP neural robustness verification.',
      prerequisites: ['conic-normal-form-duality-qp-socp'],
      terms: [
        'SDP Relaxation',
        'Goemans–Williamson (GW) Relaxation',
        'Nuclear Norm',
        'Linear Matrix Inequality (LMI)',
        'Lyapunov Stability',
        'LipSDP',
      ],
      slides: [
        {
          id: 'sdp-relaxation-onramp-vocab',
          title: 'SDP Relaxations: Trading Hard Yes/No Choices for Smooth Angles',
          subtitle: 'Start here: a 3-node triangle intuition and plain-English vocabulary for lifting, nuclear norms, and LMIs',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'When discrete choices (±1 teams, matrix rank) resist direct optimization, lift scalars into unit vectors (X = xxᵀ), drop the hard rank-1 rule to solve an SDP, then round back.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TriangleMaxCutLiftSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Relaxation &amp; Low-Rank Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>SDP relaxation:</strong> replace a hard non-convex constraint (like{' '}
                        <MathFormula tex="x_i \in \{\pm 1\}" /> or <MathFormula tex="\mathrm{rank}(X)=1" />) with a
                        larger, smooth PSD cone so a solver finishes fast with a provable bound.
                      </li>
                      <li>
                        <strong>Gram matrix (<MathFormula tex="X = xx^T" />):</strong> a table storing every pairwise
                        dot product <MathFormula tex="v_i^T v_j" /> of vectors—always symmetric and PSD!
                      </li>
                      <li>
                        <strong>Nuclear norm (<MathFormula tex="\|M\|_* = \sum \sigma_k(M)" />):</strong> the sum of a
                        matrix&rsquo;s singular values—acts like an <MathFormula tex="\ell_1" /> sparsity penalty that
                        gently squeezes extra rank down to zero.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Safety &amp; Control Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>LMI (Linear Matrix Inequality):</strong> a constraint{' '}
                        <MathFormula tex="F_0 + \sum x_i F_i \succeq 0" /> whose entries depend only linearly on your
                        decision variables—always convex!
                      </li>
                      <li>
                        <strong>Lyapunov stability:</strong> proving a robot or plane settles down by finding a
                        quadratic &ldquo;energy bowl&rdquo; <MathFormula tex="V(x) = x^T P x" /> whose energy strictly
                        shrinks at every instant (<MathFormula tex="\dot{V} &lt; 0" />).
                      </li>
                      <li>
                        <strong>LipSDP:</strong> using an SDP to certify a tight upper bound <MathFormula tex="L" /> on
                        how much a neural network&rsquo;s output can jump when an attacker nudges the input.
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
                Suppose you want to split guests into two rooms so the maximum number of rival pairs end up in different
                rooms (<strong>MAX-CUT</strong>). With 3 guests you can check by hand; with 300 guests there are{' '}
                <MathFormula tex="2^{300}" /> splits—far more than atoms in the observable universe!
              </p>
              <p>
                <strong>How to read the two panels above:</strong> Panel A shows the discrete problem on a tiny 3-node
                triangle <MathFormula tex="K_3" />. Because every node must pick strictly <MathFormula tex="+1" /> or{' '}
                <MathFormula tex="-1" /> (like sitting at the North or South pole of a 1D line), two nodes are forced
                onto the same team—leaving 1 uncut dashed red edge and a best cut of <strong>2 edges</strong>. Panel B
                shows the genius SDP trick: <em>stop forcing nodes onto a 1D line!</em> Let them float anywhere on a 2D
                unit circle (or <MathFormula tex="n" />D sphere). Now all three rivals can push each other symmetrically{' '}
                <MathFormula tex="120^\circ" /> apart, yielding a smooth upper bound of <MathFormula tex="2.25" />!
              </p>
              <p>
                This section showcases both superpowers of SDP: (1) <em>relaxing</em> impossible discrete/low-rank
                problems into fast bounds with guaranteed rounding (MAX-CUT &amp; Matrix Completion), and (2){' '}
                <em>certifying</em> safety across infinitely many continuous states in one shot (Lyapunov LMIs &amp;
                LipSDP).
              </p>
            </>
          ),
        },
        {
          id: 'worked-triangle-maxcut-sdp',
          title: 'Worked Hand Trace: 3-Node Triangle K₃ MAX-CUT (Brute Force vs. SDP)',
          subtitle: 'Verify every single matrix entry, eigenvalue, and bound ratio with pencil-and-paper arithmetic',
          tag: 'Worked Trace · K₃ MAX-CUT',
          fragments: 2,
          takeaway:
            'On triangle K₃, brute force finds OPT = 2; the SDP places 3 unit vectors at 120° giving Xᵢⱼ = −0.5, eigenvalues (1.5, 1.5, 0) ≥ 0, and bound SDP* = 2.25 (ratio 2/2.25 = 0.889 ≥ 0.8786).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    1. Exact Brute Force on Triangle K₃
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Every edge <MathFormula tex="(i,j)" /> scores <MathFormula tex="1" /> if{' '}
                    <MathFormula tex="x_i \ne x_j" />, else <MathFormula tex="0" />. Flipping all signs gives the same
                    cut, so there are only 4 unique assignments:
                  </p>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                        <th style={{ padding: '0.28rem 0.4rem' }}>(x₁, x₂, x₃)</th>
                        <th style={{ padding: '0.28rem 0.4rem' }}>Edges Cut</th>
                        <th style={{ padding: '0.28rem 0.4rem' }}>Cut Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.28rem 0.4rem' }}>(+1, +1, +1)</td>
                        <td style={{ padding: '0.28rem 0.4rem' }}>None</td>
                        <td className="mono" style={{ padding: '0.28rem 0.4rem' }}>0</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.28rem 0.4rem' }}>(+1, +1, −1)</td>
                        <td style={{ padding: '0.28rem 0.4rem' }}>(1,3), (2,3)</td>
                        <td className="mono" style={{ padding: '0.28rem 0.4rem', fontWeight: 700, color: 'var(--ok)' }}>2 (OPT)</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.28rem 0.4rem' }}>(+1, −1, +1)</td>
                        <td style={{ padding: '0.28rem 0.4rem' }}>(1,2), (2,3)</td>
                        <td className="mono" style={{ padding: '0.28rem 0.4rem', fontWeight: 700, color: 'var(--ok)' }}>2 (OPT)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ padding: '0.28rem 0.4rem' }}>(−1, +1, +1)</td>
                        <td style={{ padding: '0.28rem 0.4rem' }}>(1,2), (1,3)</td>
                        <td className="mono" style={{ padding: '0.28rem 0.4rem', fontWeight: 700, color: 'var(--ok)' }}>2 (OPT)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    2. Hand-Check the SDP Matrix X*
                  </div>
                  <MathFormula
                    tex="X^* = \begin{bmatrix} 1 & -\tfrac{1}{2} & -\tfrac{1}{2} \\ -\tfrac{1}{2} & 1 & -\tfrac{1}{2} \\ -\tfrac{1}{2} & -\tfrac{1}{2} & 1 \end{bmatrix}"
                    display
                  />
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <div>
                      <strong>Unit diagonal?</strong> Yes: <MathFormula tex="X_{11} = X_{22} = X_{33} = 1" />.
                    </div>
                    <div>
                      <strong>Is <MathFormula tex="X^* \succeq 0" />?</strong> Check <MathFormula tex="(1,1,1)" />:{' '}
                      <MathFormula tex="X^*(1,1,1)^T = (0,0,0)^T" /> (<MathFormula tex="\lambda_1 = 0" />). Any
                      orthogonal vector (e.g. <MathFormula tex="(1,-1,0)" />) multiplies to <MathFormula tex="1.5v" />{' '}
                      (<MathFormula tex="\lambda_2 = \lambda_3 = 1.5 \ge 0" />)!
                    </div>
                    <div>
                      <strong>SDP objective:</strong>{' '}
                      <MathFormula tex="3 \times \tfrac{1}{2}\big(1 - (-\tfrac{1}{2})\big) = 3 \times 0.75 = 2.25" />!
                    </div>
                    <div style={{ color: 'var(--ok)', fontWeight: 600 }}>
                      Gap check: OPT / SDP* = 2 / 2.25 = 0.8889 ≥ 0.87856!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause and enjoy how transparent this 3×3 matrix is! Every entry of <MathFormula tex="X^*" /> comes
                straight from the 120° picture on the previous slide: each diagonal entry is{' '}
                <MathFormula tex="v_i^T v_i = 1" />, and each off-diagonal entry is{' '}
                <MathFormula tex="v_i^T v_j = \cos(120^\circ) = -\tfrac{1}{2}" />.
              </p>
              <p>
                Check the edge score formula <MathFormula tex="\tfrac{1}{2}(1 - X_{ij})" />: when two nodes sit on the{' '}
                <em>same</em> team (<MathFormula tex="X_{ij} = +1" />), it evaluates to <MathFormula tex="0" />. When
                they sit on <em>opposite</em> teams (<MathFormula tex="X_{ij} = -1" />), it evaluates to{' '}
                <MathFormula tex="1" />. With <MathFormula tex="X_{ij} = -\tfrac{1}{2}" />, each edge earns a fractional
                score of <MathFormula tex="0.75" />—impossible for real binary teams, which is why{' '}
                <MathFormula tex="2.25" /> is strictly larger than the true discrete answer <MathFormula tex="2" />!
              </p>
              <p>
                Notice also the <strong>rank</strong> of <MathFormula tex="X^*" />: because it has two nonzero
                eigenvalues (<MathFormula tex="1.5, 1.5, 0" />), its rank is <MathFormula tex="2" /> (matching the 2D
                circle), <em>not</em> <MathFormula tex="1" />. That is why after solving the SDP, we still need a smart
                rounding step to drop the vectors back down to <MathFormula tex="\{\pm 1\}" />—which is Goemans and
                Williamson&rsquo;s celebrated theorem on the next slide!
              </p>
            </>
          ),
        },
        {
          id: 'goemans-williamson-maxcut',
          title: 'Lifting NP-Hard Quadratics: Goemans–Williamson 0.878 MAX-CUT',
          subtitle:
            'Relaxing discrete binary cuts xᵢ ∈ {±1} to unit-sphere Gram matrices X ≽ 0 and rounding via random hyperplanes',
          tag: 'Mechanism · SDP Relaxation',
          fragments: 1,
          takeaway:
            'Dropping rank(X) = 1 turns NP-hard MAX-CUT into a polynomial-time SDP; random hyperplane rounding achieves at least α_GW ≈ 0.87856 of the true optimum.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <GwHyperplaneRoundingSvg />
              <Derivation
                title="Goemans–Williamson (1995) Lifting & Rounding Proof"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Formulate MAX-CUT as non-convex binary quadratic program',
                    tex: '\\max_{x \\in \\{\\pm 1\\}^n} \\; \\frac{1}{2}\\sum_{\\{i,j\\}\\in E} w_{ij}(1 - x_i x_j) \\quad \\Longleftrightarrow \\quad X = x x^T \\;\\; (X_{ii} = 1,\\; X \\succeq 0,\\; \\mathrm{rank}(X) = 1)',
                    note: 'The objective is linear in X = xxᵀ (each undirected edge contributes ½ wᵢⱼ(1 − xᵢxⱼ)); non-convexity lives solely in rank(X) = 1.',
                  },
                  {
                    label: 'Drop rank(X) = 1 → Solve SDP for Gram vectors vᵢ ∈ Sⁿ⁻¹',
                    tex: '\\max_{X \\succeq 0} \\; \\frac{1}{2}\\sum_{\\{i,j\\}\\in E} w_{ij}(1 - X_{ij}) \\quad \\text{s.t.} \\quad X_{ii} = 1 \\quad \\big(X_{ij} = v_i^T v_j = \\cos\\theta_{ij}\\big)',
                    note: 'By Cholesky factorization of X* ≽ 0, every vertex i gets a unit vector vᵢ on the n-sphere.',
                  },
                  {
                    label: 'Round via random hyperplane r ~ N(0, I): xᵢ = sgn(vᵢᵀ r)',
                    tex: '\\mathbb{E}[\\mathrm{Cut}] = \\sum_{\\{i,j\\}\\in E} w_{ij}\\frac{\\theta_{ij}}{\\pi} \\ge \\underbrace{\\left(\\min_{\\theta \\in [0,\\pi]} \\frac{2\\theta/\\pi}{1 - \\cos\\theta}\\right)}_{\\alpha_{\\mathrm{GW}} \\approx 0.87856} \\cdot \\mathrm{SDP}^* \\ge 0.87856 \\cdot \\mathrm{OPT}',
                    note: 'Under the Unique Games Conjecture (Khot et al.), no polynomial-time algorithm can beat 0.87856 in the worst case!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Sanity Check on C₅ (5-Cycle): True Cut = 4 vs. SDP = 4.5225
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    On the 5-cycle, placing <MathFormula tex="v_k" /> at <MathFormula tex="144^\circ" /> spacing yields{' '}
                    <MathFormula tex="\cos(144^\circ) = -0.8090" />, giving{' '}
                    <MathFormula tex="\mathrm{SDP}^* = 5 \times \tfrac{1}{2}(1 - (-0.8090)) = 5 \times 0.9045 = 4.5225" />.
                    Random hyperplane rounding cuts <MathFormula tex="4" /> edges (
                    <MathFormula tex="4 / 4.5225 = 0.8845 \ge 0.8786" />).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the two panels above:</strong> In Panel A, we slice the unit sphere with a random
                flat plane passing through the origin (perpendicular to a random Gaussian vector{' '}
                <MathFormula tex="r" />). Every vector on one side gets <MathFormula tex="+1" />; every vector on the
                other side gets <MathFormula tex="-1" />. Because <MathFormula tex="r" /> points equally in every
                direction, the chance the plane wedges between <MathFormula tex="v_i" /> and <MathFormula tex="v_j" />{' '}
                is simply their angle fraction <MathFormula tex="\theta_{ij} / \pi" />! (On our 120° triangle, that is{' '}
                <MathFormula tex="120^\circ / 180^\circ = 2/3" /> per edge, so expected cut ={' '}
                <MathFormula tex="3 \times 2/3 = 2.00" />—exact optimality in expectation!)
              </p>
              <p>
                Now look at Panel B: for every single angle <MathFormula tex="\theta \in [0, \pi]" />, compare the
                expected rounding score <MathFormula tex="\theta/\pi" /> against what the SDP paid itself{' '}
                <MathFormula tex="\tfrac{1}{2}(1 - \cos\theta)" />. At <MathFormula tex="\theta = \pi" /> (opposite
                poles) the ratio is a perfect <MathFormula tex="1.00" />. The single stingiest angle in the entire
                universe is <MathFormula tex="\theta \approx 133.6^\circ" />, where the curve bottoms out at{' '}
                <MathFormula tex="\alpha_{\mathrm{GW}} \approx 0.87856" />!
              </p>
              <p>
                This <strong>lift-and-project</strong> recipe (<MathFormula tex="x x^T \to X \succeq 0" />) is the
                single most versatile trick in combinatorial and non-convex quadratic optimization—powering MIMO
                wireless detection, phase retrieval (PhaseLift), optimal power flow (AC-OPF), and community detection!
              </p>
            </>
          ),
          references: [
            {
              label: 'Improved Approximation Algorithms for Maximum Cut and Satisfiability Problems Using Semidefinite Programming',
              authors: 'Goemans, M. X. & Williamson, D. P.',
              venue: 'Journal of the ACM, 42(6)',
              year: 1995,
            },
          ],
        },
        {
          id: 'nuclear-norm-matrix-completion-sdp',
          title: 'Low-Rank Recovery: Nuclear-Norm Matrix Completion via SDP',
          subtitle:
            'Replacing NP-hard rank minimization with its tightest convex envelope—the nuclear norm—and its exact Schur-complement SDP',
          tag: 'Mechanism · Matrix Completion',
          fragments: 2,
          takeaway:
            'The nuclear norm ‖M‖_* = ∑ σ_k(M) is the convex envelope of rank(M) on the spectral ball and compiles to an exact trace-minimization SDP via Schur complements.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  From NP-Hard Matrix Rank to Exact SDP Trace Minimization
                </div>
                <MathFormula
                  tex="\min_{M} \; \|M\|_* = \sum_{k} \sigma_k(M) \quad \text{s.t.} \quad M_{ij} = Y_{ij} \;\; \forall (i,j)\in\Omega"
                  display
                />
                <MathFormula
                  tex="\Longleftrightarrow \quad \min_{M, W_1, W_2} \; \frac{1}{2}\big(\mathrm{tr}(W_1) + \mathrm{tr}(W_2)\big) \quad \text{s.t.} \quad \begin{bmatrix} W_1 & M \\ M^T & W_2 \end{bmatrix} \succeq 0, \quad M_\Omega = Y_\Omega"
                  display
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. Why Nuclear Norm = ℓ₁ on Singular Values
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Just as <MathFormula tex="\|x\|_1 = \sum |x_i|" /> induces vector sparsity in Lasso, the{' '}
                      <strong>nuclear norm</strong> <MathFormula tex="\|M\|_* = \sum \sigma_k(M)" /> applies{' '}
                      <MathFormula tex="\ell_1" /> shrinkage to the singular values—pinning small singular values to
                      exact zero to recover a low-rank matrix! Tiny check: for{' '}
                      <MathFormula tex="\begin{bmatrix} 1 & 2 \\ 2 & ? \end{bmatrix}" />, choosing{' '}
                      <MathFormula tex="M_{22} = 4" /> gives rank 1 (<MathFormula tex="\sigma = (5, 0)" />)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Candès–Recht Incoherence Recovery Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When the true <MathFormula tex="n \times n" /> rank-<MathFormula tex="r" /> matrix spreads energy
                      smoothly across rows and columns (<em>incoherence</em>—not just one spiky entry), observing only{' '}
                      <MathFormula tex="|\Omega| = O(r n \log^2 n)" /> random entries guarantees{' '}
                      <strong>exact recovery</strong> with high probability!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Quick reminder on Singular Values (SVD):</strong> Every rectangular matrix{' '}
                <MathFormula tex="M" /> factors into <MathFormula tex="U \Sigma V^T" />, where the nonnegative diagonal
                entries <MathFormula tex="\sigma_k(M)" /> of <MathFormula tex="\Sigma" /> measure how strongly{' '}
                <MathFormula tex="M" /> stretches space along independent patterns (e.g., movie genres in a Netflix
                ratings matrix). The <em>rank</em> of <MathFormula tex="M" /> is literally the count of nonzero{' '}
                <MathFormula tex="\sigma_k" />—discontinuous and NP-hard to minimize directly!
              </p>
              <p>
                Look at the tiny 2×2 puzzle in Box 1: you see 3 entries of a matrix,{' '}
                <MathFormula tex="\begin{bmatrix} 1 & 2 \\ 2 & ? \end{bmatrix}" />. Setting the missing corner to{' '}
                <MathFormula tex="4" /> makes the second row twice the first, achieving exact rank 1 (singular values{' '}
                <MathFormula tex="(5, 0)" />, nuclear norm <MathFormula tex="5" />). Interestingly, with only 3 of 4
                entries observed, pure nuclear-norm minimization chooses <MathFormula tex="M_{22} = 0" /> instead
                (singular values <MathFormula tex="(2.56, 1.56)" />, smaller sum <MathFormula tex="4.12 &lt; 5" />)!
                That crisp counterexample shows why Box 2&rsquo;s Candès–Recht sample threshold{' '}
                <MathFormula tex="|\Omega| = O(r n \log^2 n)" /> matters: once enough incoherent entries are observed,
                minimum nuclear norm is provably forced to match the exact rank-<MathFormula tex="r" /> truth!
              </p>
              <p>
                Why does the block matrix <MathFormula tex="\begin{bmatrix} W_1 & M \\ M^T & W_2 \end{bmatrix} \succeq 0" />{' '}
                equal <MathFormula tex="\|M\|_*" />? By the Schur complement,{' '}
                <MathFormula tex="W_1 \succeq M W_2^\dagger M^T" /> implies{' '}
                <MathFormula tex="\frac{1}{2}(\mathrm{tr}(W_1) + \mathrm{tr}(W_2)) \ge \mathrm{tr}((M^T M)^{1/2}) = \|M\|_*" />,
                hitting exact equality at <MathFormula tex="W_1 = (MM^T)^{1/2}, W_2 = (M^T M)^{1/2}" />. For giant
                recommender tables (<MathFormula tex="n = 10^5" />), Chapter 6 replaces dense SDPs with lightweight
                rank-1 Frank–Wolfe steps!
              </p>
            </>
          ),
          references: [
            {
              label: 'Exact Matrix Completion via Convex Optimization',
              authors: 'Candès, E. J. & Recht, B.',
              venue: 'Foundations of Computational Mathematics, 9(6)',
              year: 2009,
            },
          ],
        },
        {
          id: 'staff-app-lyapunov-lmi-and-lipsdp',
          title: 'Staff Applications: Control Lyapunov LMIs & LipSDP Neural Verification',
          subtitle:
            'Certifying closed-loop robotics stability and adversarial neural Lipschitz bounds via Linear Matrix Inequalities (LMIs)',
          tag: 'Staff App · Control & AI Safety',
          fragments: 2,
          takeaway:
            'Both continuous-time LTI stability (AᵀP + PA ≺ 0) and tight neural network Lipschitz bounds (LipSDP) reduce non-convex verification queries to single-shot SDPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. Control Lyapunov LMI (AᵀP + PA ≺ 0)
                    </div>
                    <MathFormula
                      tex="\dot{x} = A x, \quad V(x) = x^T P x > 0 \implies \dot{V}(x) = x^T(A^T P + P A) x < 0"
                      display
                    />
                    <MathFormula
                      tex="\text{Find } P \in \mathbb{S}^n \quad \text{s.t.} \quad P \succeq I, \qquad A^T P + P A \preceq -\epsilon I"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of simulating infinitely many initial states <MathFormula tex="x(0)" />, solving one{' '}
                      <strong>Linear Matrix Inequality (LMI)</strong> for <MathFormula tex="P" /> proves global
                      exponential stability for flight controllers, power grids, and robot manipulators!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. LipSDP: Exact Neural Lipschitz Certificates
                    </div>
                    <MathFormula
                      tex="\alpha \le \frac{\phi(y) - \phi(x)}{y - x} \le \beta \;\implies\; \begin{bmatrix} x-y \\ \phi(x)-\phi(y) \end{bmatrix}^T Q(\Lambda) \begin{bmatrix} x-y \\ \phi(x)-\phi(y) \end{bmatrix} \ge 0"
                      display
                    />
                    <MathFormula
                      tex="\min_{\Lambda \ge 0,\, L^2} \; L^2 \quad \text{s.t.} \quad M(W, \Lambda, L^2) \preceq 0"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Naive layer-wise product bounds <MathFormula tex="\prod \|W_\ell\|_2" /> explode exponentially with
                      depth; <strong>LipSDP</strong> couples adjacent layers via diagonal multipliers{' '}
                      <MathFormula tex="\Lambda \ge 0" /> in an SDP to certify tight adversarial robustness radii!
                    </p>
                  </div>
                </Fragment>
              </div>
              <StateTrace
                title="Production Verification Comparison: Simulation vs. LMI Certificate"
                columns={['Method', 'Guarantee Scope', 'Failure Mode']}
                steps={[
                  {
                    label: 'Monte Carlo Rollouts / PGD Attack',
                    summary: 'Tests finitely many trajectories or adversarial restarts.',
                    status: 'fault',
                    state: {
                      Coverage: 'Sampled points only',
                      'False Safe Rate': 'Misses rare edge-case perturbations',
                    },
                  },
                  {
                    label: 'Naive Spectral Product ∏‖Wₗ‖₂',
                    summary: 'Multiplies per-layer operator norms independently.',
                    status: 'ok',
                    state: {
                      Coverage: 'Global sound upper bound',
                      Tightness: 'Overestimates by 10×–1000× on deep nets',
                    },
                  },
                  {
                    label: 'Lyapunov LMI / LipSDP Certificate',
                    summary: 'Solves convex SDP over quadratic/multiplier matrices P or Λ.',
                    status: 'ok',
                    state: {
                      Coverage: 'Global mathematical proof ∀ x ∈ ℝⁿ',
                      Tightness: 'Captures sign cancellations across layers',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to picture Box 1 (Lyapunov):</strong> Think of a marble rolling inside a smooth bowl. The
                marble&rsquo;s energy is <MathFormula tex="V(x) = x^T P x &gt; 0" /> (guaranteed positive everywhere
                except the bottom <MathFormula tex="x = 0" /> because <MathFormula tex="P \succeq I" />). If the rate of
                change <MathFormula tex="\dot{V}(x) = x^T(A^T P + PA)x &lt; 0" /> holds for <em>every</em> nonzero state,
                the marble must lose energy continuously and spiral straight to rest—no simulation required! Notice{' '}
                <MathFormula tex="A" /> is fixed, so <MathFormula tex="A^T P + PA" /> is purely <em>linear</em> in the
                unknown matrix <MathFormula tex="P" />!
              </p>
              <p>
                <strong>How to picture Box 2 (LipSDP):</strong> Quick reminder: a function <MathFormula tex="f" /> is{' '}
                <em><MathFormula tex="L" />-Lipschitz</em> if <MathFormula tex="\|f(x) - f(y)\|_2 \le L \|x - y\|_2" />
                —meaning nudging the input by 1 inch moves the output by at most <MathFormula tex="L" /> inches. For a
                ReLU neuron, its slope between any two points lies between <MathFormula tex="\alpha = 0" /> and{' '}
                <MathFormula tex="\beta = 1" />. Encoding that slope bound as a quadratic matrix inequality lets{' '}
                <strong>LipSDP</strong> prove a tight global sensitivity cap <MathFormula tex="L" /> across all inputs
                at once, avoiding the wild overestimates of multiplying separate layer norms!
              </p>
              <Callout kind="production" title="From Lyapunov Analysis to Controller Synthesis">
                A classic LMI trick: if you want to design a feedback gain <MathFormula tex="u = Kx" /> so{' '}
                <MathFormula tex="(A + BK)^T P + P(A + BK) \prec 0" />, the product <MathFormula tex="PK" /> is
                bilinear (non-convex!). Multiplying left and right by <MathFormula tex="Q = P^{-1}" /> and substituting{' '}
                <MathFormula tex="Y = KQ" /> turns it back into an exact convex LMI:{' '}
                <MathFormula tex="Q A^T + A Q + Y^T B^T + B Y \prec 0" />!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Efficient and Accurate Estimation of Lipschitz Constants for Deep Neural Networks (LipSDP)',
              authors: 'Fazlyab, M., Robey, A., Hassani, H., Morari, M., & Pappas, G. J.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 32)',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-sdp-relaxations-lmi',
          title: 'Diagnostic Check: SDP Relaxations, Matrix Completion & LMIs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Dropping rank-1 constraints yields tractable SDP relaxations (with 0.878 GW rounding on MAX-CUT), while Schur complements express nuclear-norm and Lyapunov/LipSDP bounds as LMIs.',
          visual: (
            <CheckQuestion
              scenario="A Staff robotics and ML safety engineer needs a certified global Lipschitz bound L for a 5-layer ReLU controller network and an exponential stability proof for the linearized plant ẋ = Ax."
              prompt="Why are Linear Matrix Inequalities (LMIs) and Semidefinite Programming (SDP) the canonical mathematical tools for both certifications?"
              options={[
                {
                  id: 'a',
                  label: 'LMIs enumerate every vertex of the neural network polytope using the Simplex method',
                  detail: 'A 5-layer ReLU network has exponentially many linear regions; Simplex cannot enumerate them, whereas SDP couples layers via quadratic sector constraints.',
                },
                {
                  id: 'b',
                  label: 'LMIs guarantee that rounding any PSD matrix always yields an exact rank-1 solution with zero relaxation gap',
                  detail: 'SDP relaxations (like GW MAX-CUT) do not generally produce rank-1 matrices; they yield provable upper/lower bounds and rounding ratios.',
                },
                {
                  id: 'c',
                  label: 'Both stability (P ≽ I, AᵀP + PA ≼ −εI) and LipSDP sector multipliers (Λ ≥ 0, M(W,Λ,L²) ≼ 0) are convex affine matrix inequalities over 𝕊₊ⁿ, certifying global bounds without sampling',
                  detail: 'Convexity over 𝕊₊ⁿ lets an SDP solver return a global mathematical certificate valid for every x ∈ ℝⁿ simultaneously.',
                },
                {
                  id: 'd',
                  label: 'Because AᵀP + PA ≺ 0 is non-convex in P, requiring stochastic perturbed SGD to escape saddle points',
                  detail: 'With A fixed, AᵀP + PA is purely linear in the symmetric matrix variable P, so the LMI is convex.',
                },
              ]}
              correctId="c"
              explanation="For fixed system matrix A (or weights W), AᵀP + PA ≼ −εI and the LipSDP matrix inequality M(W, Λ, L²) ≼ 0 are Linear Matrix Inequalities—convex constraints in the PSD cone 𝕊₊ⁿ whose solutions serve as global algebraic proofs."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of why (c) wins—and why every distractor fails:</strong>
              </p>
              <ul>
                <li>
                  <strong>Why (c) is right:</strong> With the plant <MathFormula tex="A" /> and network weights{' '}
                  <MathFormula tex="W" /> held fixed, both matrix expressions are purely <em>linear</em> in the unknown
                  certificate matrices (<MathFormula tex="P" /> and <MathFormula tex="\Lambda, L^2" />). A convex SDP
                  solver therefore certifies a global proof valid for every <MathFormula tex="x \in \mathbb{R}^n" />!
                </li>
                <li>
                  <strong>Why (a) fails:</strong> Each ReLU neuron splits space in two, creating exponentially many
                  piecewise-linear regions—Simplex vertex enumeration cannot touch even a tiny 5-layer network.
                </li>
                <li>
                  <strong>Why (b) fails:</strong> As we proved by hand on triangle <MathFormula tex="K_3" /> (rank-2{' '}
                  <MathFormula tex="X^*" />, <MathFormula tex="2.25 &gt; 2" />), SDP solutions are <em>not</em> always
                  rank-1 and often carry a relaxation gap; here, Lyapunov and LipSDP don&rsquo;t need rank-1 rounding at
                  all—the feasible PSD certificate itself is the proof!
                </li>
                <li>
                  <strong>Why (d) fails:</strong> <MathFormula tex="A^T P + PA" /> is linear in <MathFormula tex="P" />,
                  so the feasible set is convex—zero saddle points, zero stochastic SGD needed!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
