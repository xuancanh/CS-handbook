import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { GnnMessagePassingLab } from './labs/GnnMessagePassingLab';

function CurvatureMotifsSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Edge curvature regimes: negative tree/bridge bottleneck causing over-squashing, zero flat grid, and positive dense clique causing over-smoothing"
    >
      {[
        {
          title: 'Negative Curvature (Ric < 0)',
          sub: 'Over-Squashing Bottleneck',
          x: 12,
          color: 'var(--danger)',
          soft: 'var(--danger-soft)',
          border: 'var(--danger-border)',
          badge: 'Dumbbell bridge: Ric = −1.00',
          desc: 'Exp. neighborhood squeezes through 1 edge',
          kind: 'neg',
        },
        {
          title: 'Zero Curvature (Ric = 0)',
          sub: 'Flat Euclidean Grid (ℤ²)',
          x: 282,
          color: 'var(--warn)',
          soft: 'var(--warn-soft)',
          border: 'var(--warn-border)',
          badge: '4-cycle lattice: Ric = 0.00',
          desc: 'Polynomial receptive field growth O(L²)',
          kind: 'zero',
        },
        {
          title: 'Positive Curvature (Ric > 0)',
          sub: 'Over-Smoothing Clique (K₄)',
          x: 552,
          color: 'var(--ok)',
          soft: 'var(--ok-soft)',
          border: 'var(--ok-border)',
          badge: 'Shared triangles: Ric = +1.33',
          desc: 'Fast mixing collapses all features to mean',
          kind: 'pos',
        },
      ].map((m) => (
        <g key={m.kind}>
          <rect x={m.x} y="10" width="256" height="178" rx="10" fill="var(--bg-elevated)" stroke={m.color} strokeWidth="1.5" />
          <text x={m.x + 128} y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={m.color}>
            {m.title}
          </text>
          <text x={m.x + 128} y="44" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {m.sub}
          </text>

          {m.kind === 'neg' && (
            <>
              <line x1={m.x + 56} y1="68" x2={m.x + 88} y2="94" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={m.x + 56} y1="120" x2={m.x + 88} y2="94" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={m.x + 88} y1="94" x2={m.x + 168} y2="94" stroke="var(--danger)" strokeWidth="3.2" />
              <line x1={m.x + 168} y1="94" x2={m.x + 200} y2="68" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={m.x + 168} y1="94" x2={m.x + 200} y2="120" stroke="var(--border-strong)" strokeWidth="1.8" />
              {[
                [56, 68], [56, 120], [88, 94], [168, 94], [200, 68], [200, 120],
              ].map(([dx, dy], i) => (
                <circle key={`neg-${i}`} cx={m.x + dx} cy={dy} r="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
              ))}
            </>
          )}

          {m.kind === 'zero' && (
            <>
              <line x1={m.x + 88} y1="68" x2={m.x + 168} y2="68" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={m.x + 88} y1="120" x2={m.x + 168} y2="120" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={m.x + 88} y1="68" x2={m.x + 88} y2="120" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={m.x + 168} y1="68" x2={m.x + 168} y2="120" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={m.x + 88} y1="94" x2={m.x + 168} y2="94" stroke="var(--warn)" strokeWidth="2.8" />
              {[
                [88, 68], [168, 68], [88, 94], [168, 94], [88, 120], [168, 120],
              ].map(([dx, dy], i) => (
                <circle key={`z-${i}`} cx={m.x + dx} cy={dy} r="6.5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
              ))}
            </>
          )}

          {m.kind === 'pos' && (
            <>
              <line x1={m.x + 92} y1="66" x2={m.x + 164} y2="66" stroke="var(--ok)" strokeWidth="1.6" />
              <line x1={m.x + 92} y1="122" x2={m.x + 164} y2="122" stroke="var(--ok)" strokeWidth="1.6" />
              <line x1={m.x + 92} y1="66" x2={m.x + 92} y2="122" stroke="var(--ok)" strokeWidth="1.6" />
              <line x1={m.x + 164} y1="66" x2={m.x + 164} y2="122" stroke="var(--ok)" strokeWidth="1.6" />
              <line x1={m.x + 92} y1="66" x2={m.x + 164} y2="122" stroke="var(--ok)" strokeWidth="2.4" />
              <line x1={m.x + 164} y1="66" x2={m.x + 92} y2="122" stroke="var(--ok)" strokeWidth="1.6" />
              {[
                [92, 66], [164, 66], [92, 122], [164, 122],
              ].map(([dx, dy], i) => (
                <circle key={`pos-${i}`} cx={m.x + dx} cy={dy} r="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
              ))}
            </>
          )}

          <rect x={m.x + 16} y="138" width="224" height="22" rx="5" fill={m.soft} stroke={m.border} />
          <text x={m.x + 128} y="152" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill={m.color}>
            {m.badge}
          </text>
          <text x={m.x + 128} y="176" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {m.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function WlCounterexampleSvg() {
  const c6: Array<[number, number]> = [
    [140, 52], [202, 86], [202, 146], [140, 174], [78, 146], [78, 86],
  ];
  const c3a: Array<[number, number]> = [
    [606, 66], [568, 144], [644, 144],
  ];
  const c3b: Array<[number, number]> = [
    [736, 66], [698, 144], [774, 144],
  ];

  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="1-WL failure comparing non-isomorphic 6-cycle C6 and two disjoint triangles C3 union C3"
    >
      <rect x="14" y="10" width="268" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="148" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Graph G₁: 6-Cycle (C₆)
      </text>
      {c6.map(([x, y], i) => {
        const [nx, ny] = c6[(i + 1) % 6];
        return <line key={`e6-${i}`} x1={x} y1={y} x2={nx} y2={ny} stroke="var(--border-strong)" strokeWidth="2.2" />;
      })}
      {c6.map(([x, y], i) => (
        <g key={`n6-${i}`}>
          <circle cx={x} cy={y} r="13" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x={x} y={y + 3} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">cₖ</text>
        </g>
      ))}
      <text x="148" y="186" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Connected · 0 triangles · every deg = 2
      </text>

      {/* Center verdict */}
      <rect x="298" y="42" width="224" height="118" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="410" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        1-WL &amp; GIN Result: EQUAL
      </text>
      <text x="410" y="92" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Unrolled Computation Tree:
      </text>
      <text x="410" y="110" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Infinite 2-regular binary tree
      </text>
      <text x="410" y="128" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Every node sees (cₖ, {'{{'}cₖ, cₖ{'}}' })
      </text>
      <text x="410" y="146" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ∀k: Hist(G₁) ≡ Hist(G₂)
      </text>

      {/* Right: 2xC3 */}
      <rect x="538" y="10" width="268" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="672" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Graph G₂: Two Triangles (C₃ ⊔ C₃)
      </text>
      {c3a.map(([x, y], i) => {
        const [nx, ny] = c3a[(i + 1) % 3];
        return <line key={`e3a-${i}`} x1={x} y1={y} x2={nx} y2={ny} stroke="var(--border-strong)" strokeWidth="2.2" />;
      })}
      {c3b.map(([x, y], i) => {
        const [nx, ny] = c3b[(i + 1) % 3];
        return <line key={`e3b-${i}`} x1={x} y1={y} x2={nx} y2={ny} stroke="var(--border-strong)" strokeWidth="2.2" />;
      })}
      {c3a.map(([x, y], i) => (
        <g key={`n3a-${i}`}>
          <circle cx={x} cy={y} r="13" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
          <text x={x} y={y + 3} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">cₖ</text>
        </g>
      ))}
      {c3b.map(([x, y], i) => (
        <g key={`n3b-${i}`}>
          <circle cx={x} cy={y} r="13" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
          <text x={x} y={y + 3} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">cₖ</text>
        </g>
      ))}
      <text x="672" y="186" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Disconnected · 2 triangles · every deg = 2
      </text>
    </svg>
  );
}

function ChiralityMirrorSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Mirror reflection comparing E(3) reflection invariance vs SE(3) chiral sensitivity on L and D enantiomers"
    >
      <rect x="14" y="10" width="376" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="202" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        L-Enantiomer (Right-Handed Frame)
      </text>
      <line x1="168" y1="112" x2="168" y2="56" stroke="var(--text-muted)" strokeWidth="2.4" />
      <line x1="168" y1="112" x2="232" y2="128" stroke="var(--teal)" strokeWidth="2.6" />
      <line x1="168" y1="112" x2="112" y2="136" stroke="var(--ok)" strokeWidth="2.6" />
      <line x1="168" y1="112" x2="152" y2="148" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="4 2" />
      <circle cx="168" cy="112" r="13" fill="var(--accent)" />
      <text x="168" y="115" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">C</text>
      <circle cx="168" cy="56" r="10" fill="var(--bg-subtle)" stroke="var(--text-muted)" strokeWidth="1.5" />
      <text x="168" y="59" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">H</text>
      <circle cx="232" cy="128" r="11" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="232" y="131" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">F</text>
      <circle cx="112" cy="136" r="11" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="112" y="139" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Cl</text>
      <circle cx="152" cy="148" r="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="152" y="151" textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Br</text>
      <text x="202" y="176" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        det([v_F, v_Cl, v_Br]) &gt; 0   ·   det(R) = +1
      </text>

      {/* Mirror plane */}
      <line x1="410" y1="18" x2="410" y2="180" stroke="var(--danger)" strokeWidth="2" strokeDasharray="6 4" />
      <rect x="380" y="88" width="60" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="410" y="102" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Mirror P
      </text>

      {/* Right D-enantiomer */}
      <rect x="430" y="10" width="376" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="618" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        D-Enantiomer (Mirror Image, Cannot Superpose)
      </text>
      <line x1="652" y1="112" x2="652" y2="56" stroke="var(--text-muted)" strokeWidth="2.4" />
      <line x1="652" y1="112" x2="588" y2="128" stroke="var(--teal)" strokeWidth="2.6" />
      <line x1="652" y1="112" x2="708" y2="136" stroke="var(--ok)" strokeWidth="2.6" />
      <line x1="652" y1="112" x2="668" y2="148" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="4 2" />
      <circle cx="652" cy="112" r="13" fill="var(--purple)" />
      <text x="652" y="115" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">C</text>
      <circle cx="652" cy="56" r="10" fill="var(--bg-subtle)" stroke="var(--text-muted)" strokeWidth="1.5" />
      <text x="652" y="59" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">H</text>
      <circle cx="588" cy="128" r="11" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="588" y="131" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">F</text>
      <circle cx="708" cy="136" r="11" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="708" y="139" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Cl</text>
      <circle cx="668" cy="148" r="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="668" y="151" textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Br</text>
      <text x="618" y="176" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        det([v_F, v_Cl, v_Br]) &lt; 0   ·   det(P) = −1
      </text>
    </svg>
  );
}

function SphericalHarmonicsSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Irreducible representations (irreps) l=0 scalar, l=1 vector, l=2 quadrupole tensor, and Clebsch-Gordan coupling in NequIP"
    >
      {[
        {
          title: 'ℓ = 0 (Scalar, dim 1)',
          sub: 'Charge, energy E, mass',
          x: 12,
          color: 'var(--teal)',
          wigner: 'D⁽⁰⁾(R) = 1',
          kind: 'l0',
        },
        {
          title: 'ℓ = 1 (Vector, dim 3)',
          sub: 'Force F, dipole μ, r̂_ij',
          x: 204,
          color: 'var(--accent)',
          wigner: 'D⁽¹⁾(R) = R (3×3)',
          kind: 'l1',
        },
        {
          title: 'ℓ = 2 (Tensor, dim 5)',
          sub: 'Quadrupole, stress, orbitals',
          x: 396,
          color: 'var(--purple)',
          wigner: 'D⁽²⁾(R) (5×5 Wigner)',
          kind: 'l2',
        },
      ].map((ir) => (
        <g key={ir.kind}>
          <rect x={ir.x} y="12" width="180" height="178" rx="10" fill="var(--bg-elevated)" stroke={ir.color} strokeWidth="1.4" />
          <text x={ir.x + 90} y="32" textAnchor="middle" fontSize="9.1" fontWeight="700" fill={ir.color}>
            {ir.title}
          </text>
          {ir.kind === 'l0' && (
            <circle cx={ir.x + 90} cy="92" r="28" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
          )}
          {ir.kind === 'l1' && (
            <>
              <ellipse cx={ir.x + 90} cy="72" rx="14" ry="20" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
              <ellipse cx={ir.x + 90} cy="112" rx="14" ry="20" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
              <text x={ir.x + 90} y="75" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">+</text>
              <text x={ir.x + 90} y="115" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">−</text>
            </>
          )}
          {ir.kind === 'l2' && (
            <>
              <ellipse cx={ir.x + 68} cy="74" rx="12" ry="18" transform={`rotate(-45 ${ir.x + 68} 74)`} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
              <ellipse cx={ir.x + 112} cy="110" rx="12" ry="18" transform={`rotate(-45 ${ir.x + 112} 110)`} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
              <ellipse cx={ir.x + 112} cy="74" rx="12" ry="18" transform={`rotate(45 ${ir.x + 112} 74)`} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
              <ellipse cx={ir.x + 68} cy="110" rx="12" ry="18" transform={`rotate(45 ${ir.x + 68} 110)`} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
            </>
          )}
          <rect x={ir.x + 16} y="138" width="148" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={ir.x + 90} y="151" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill={ir.color}>
            {ir.wigner}
          </text>
          <text x={ir.x + 90} y="176" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {ir.sub}
          </text>
        </g>
      ))}

      {/* Right: Clebsch-Gordan Coupling */}
      <rect x="588" y="12" width="220" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="698" y="32" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Clebsch–Gordan Tensor Product
      </text>
      <rect x="602" y="48" width="192" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="698" y="66" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h_j⁽ℓ₁⁾ ⊗ Y⁽ℓ₂⁾(r̂_ij)
      </text>
      <text x="698" y="82" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        → ⊕ ℓ₃ ∈ [|ℓ₁−ℓ₂|, ℓ₁+ℓ₂]
      </text>

      <rect x="602" y="102" width="192" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="614" y="118" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        1o ⊗ 1o → 0e ⊕ 1e ⊕ 2e
      </text>
      <text x="614" y="132" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (dot) (cross!) (quadrupole)
      </text>
      <text x="614" y="144" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Parity: p₃ = p₁ · p₂
      </text>

      <text x="698" y="175" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e = even (+1) · o = odd (−1)
      </text>
    </svg>
  );
}

export const pathologiesExpressivityAndEquivarianceTopic: Topic = {
  id: 'dl-07-pathologies-expressivity-equivariance',
  number: '7.2',
  title: 'GNN Pathologies, 1-WL Expressivity & E(3)/SE(3) Equivariant Networks',
  summary:
    'Over-smoothing exponential Dirichlet collapse (Oono & Suzuki), over-squashing & Balanced Forman / Ollivier–Ricci curvature rewiring (SDRF, FoSR, BORF), 1-WL color refinement & GIN injectivity (Xu et al.), E(3)/SE(3) equivariant 3D architectures (EGNN, NequIP, MACE, EquiformerV2, eSEN, UMA, AlphaFold 3), and capstone interactive GnnMessagePassingLab.',
  status: 'ready',
  sections: [
    {
      id: 'dl-07-oversmoothing-oversquashing',
      number: '7.2.1',
      title: 'Over-Smoothing, Over-Squashing & Curvature-Based Rewiring',
      depth: 'internals',
      summary:
        'Why deep GNNs collapse exponentially (Dirichlet energy proof), separating positive-curvature over-smoothing from negative-curvature over-squashing, and SDRF/FoSR/BORF curvature rewiring.',
      prerequisites: ['Section 7.1.2 (GCN Normalized Laplacian)'],
      terms: [
        'Over-Smoothing',
        'Dirichlet Energy',
        'Over-Squashing',
        'Ollivier–Ricci Curvature',
        'Balanced Forman Curvature',
        'SDRF',
        'FoSR',
        'BORF',
      ],
      slides: [
        {
          id: 'oversmoothing-dirichlet-energy-collapse',
          title: 'Over-Smoothing: Exponential Collapse of Dirichlet Energy',
          subtitle: 'Why stacking 16+ vanilla GCN layers erases node identity (Oono & Suzuki, ICLR 2020)',
          tag: 'Stage 2 · Proof',
          fragments: 1,
          takeaway:
            'Repeated normalized-Laplacian propagation converges exponentially to the rank-1 subspace ker(L̃) spanned by √d̃ — driving node contrast to 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Exponential Over-Smoothing Rate (Oono & Suzuki, ICLR 2020)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Dirichlet Energy (Sharpness Across Edges)',
                    tex: '\\mathcal{E}(H) = \\frac{1}{2} \\sum_{(u,v) \\in E} \\left\\| \\frac{h_u}{\\sqrt{\\tilde{d}_u}} - \\frac{h_v}{\\sqrt{\\tilde{d}_v}} \\right\\|_2^2 = \\mathrm{tr}\\!\\left(H^\\top \\tilde{\\mathcal{L}} H\\right)',
                    note: 'Measures feature variation between connected nodes. E(H) = 0 iff every node in a connected component collapses to the same degree-scaled vector.',
                  },
                  {
                    label: '2. Stationary Subspace of Ã = D̃⁻¹/²ÂD̃⁻¹/²',
                    tex: '\\tilde{A} v_0 = 1 \\cdot v_0, \\qquad v_0 = \\frac{\\tilde{d}^{1/2}}{\\|\\tilde{d}^{1/2}\\|_2}, \\qquad \\lambda := \\max_{i \\ge 1} |\\lambda_i(\\tilde{A})| < 1',
                    note: 'On any connected non-bipartite graph, the spectral gap (1 − λ) is strictly positive (guaranteed by self-loops eliminating −1 eigenvalues!).',
                  },
                  {
                    label: '3. Contraction Across L Layers with Weights W⁽ˡ⁾',
                    tex: 'd_{\\mathcal{M}}(H^{(L)}) \\le (s \\cdot \\lambda)^L \\, d_{\\mathcal{M}}(H^{(0)}), \\qquad s = \\sup_l \\|W^{(l)}\\|_2',
                    note: 'Distance to the invariant subspace M = ker(L̃) decays exponentially whenever spectral norm s < 1/λ — wiping out classification boundaries!',
                  },
                  {
                    label: '4. Practical Fixes (Break the Contraction)',
                    tex: '\\text{GCNII: } H^{(l+1)} = \\sigma\\!\\left(((1-\\alpha)\\tilde{A}H^{(l)} + \\alpha H^{(0)})((1-\\beta_l)I + \\beta_l W^{(l)})\\right)',
                    note: 'Initial residuals (α > 0), identity mapping (β_l = λ/l), PairNorm rescaling, or Jumping Knowledge (concat all layers) keep E(H) bounded away from 0.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Distinguish Over-Smoothing from Vanishing Gradients">
                  Even with perfect LayerNorm and residual scales from Chapter 2, <em>pure</em> message averaging destroys distinct signals between connected nodes because the graph operator itself is a contraction onto <code>span(√d̃)</code>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Li, Han, and Wu (AAAI 2018) first observed that GCN is Laplacian smoothing, and Oono &amp; Suzuki (ICLR 2020) proved the formal exponential convergence bound for nonlinear multi-layer GCNs (with ReLU, which cannot increase distance to the non-negative invariant subspace M).
              </p>
              <p>
                Remember the intuition: heat diffusion on a metal rod equilibrates temperature across the whole bar. Running 32 layers of GCN turns distinct class labels into identical lukewarm gray.
              </p>
            </div>
          ),
          references: [
            { label: 'Deeper Insights into Graph Convolutional Networks for Semi-Supervised Learning', authors: 'Li, Han, Wu', venue: 'AAAI', year: 2018 },
            { label: 'Graph Neural Networks Exponentially Lose Expressive Power for Node Classification', authors: 'Oono, Suzuki', venue: 'ICLR', year: 2020 },
          ],
        },
        {
          id: 'oversquashing-jacobian-and-ricci-curvature',
          title: 'Over-Squashing & Curvature: Why Negative Curvature Chokes Information',
          subtitle: 'Dumbbell bottlenecks, Jacobian sensitivity & Balanced Forman curvature (ICLR 2022)',
          tag: 'Stage 4 · Deep Pathology',
          fragments: 2,
          takeaway:
            'Over-smoothing happens inside overly dense positive-curvature cliques; over-squashing happens across narrow negative-curvature bridges where O(d^r) messages squeeze into one fixed vector.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CurvatureMotifsSvg />
              <Fragment index={1}>
                <div className="panel-grid-2">
                  <div className="panel-box">
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--danger)' }}>
                      Jacobian Bottleneck Bound (Topping et al., ICLR 2022)
                    </div>
                    <MathFormula tex="\left\|\frac{\partial h_i^{(r+1)}}{\partial x_s^{(0)}}\right\| \le (\alpha \beta)^{r+1} \left(\hat{A}^{r+1}\right)_{is}" display />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Strongly negative <strong>Balanced Forman / Ollivier–Ricci curvature</strong> forces <code>(Âʳ⁺¹)_is → 0</code>: distant node <code>s</code> becomes exponentially invisible to node <code>i</code>!
                    </div>
                  </div>
                  <div className="panel-box">
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Balanced Forman Curvature (Simple Unweighted Edge)
                    </div>
                    <MathFormula tex="\mathrm{Ric}(i,j) = \frac{2}{d_i} + \frac{2}{d_j} - 2 + \frac{2|\sharp_\Delta|}{\max} + \frac{|\sharp_\Delta|}{\min} + \frac{|\sharp_\Box^i| + |\sharp_\Box^j|}{\gamma_{\max}\max}" display />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Same sign geometry as Ollivier–Ricci <code>κ = 1 − W₁(μ_i, μ_j)</code>: <code>&lt; 0</code> bottleneck, <code>0</code> flat grid, <code>&gt; 0</code> clique.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Alon & Yahav (ICLR 2021) — Tree-NeighborsMatch">
                  On a binary tree of depth <code>r</code>, a single leaf-root path must compress <strong>2ʳ</strong> leaf labels into a constant-width vector <code>h ∈ ℝᵈ</code>. No amount of ReLU/residual depth prevents this — you must either widen <code>d</code>, rewire the bottleneck, or use global attention!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Students frequently confuse over-smoothing and over-squashing. Keep them crystal clear:
                <strong>Over-smoothing</strong> = representations across neighboring nodes become too <em>similar</em> (high-frequency loss inside positively curved cliques, Ric &gt; 0).
                <strong>Over-squashing</strong> = information from <em>distant</em> nodes fails to reach a target node (exponentially crushed Jacobian sensitivity across negatively curved bridge edges, Ric &lt; 0).
              </p>
              <p>
                Notice how a single dumbbell bridge (3, 4) joining two K₄ cliques has d₃ = d₄ = 4 and zero triangles/squares, giving Ric(3, 4) = 2/4 + 2/4 − 2 = −1.00 — textbook negative curvature!
              </p>
            </div>
          ),
          references: [
            { label: 'On the Bottleneck of Graph Neural Networks and its Practical Implications', authors: 'Alon, Yahav', venue: 'ICLR', year: 2021 },
            { label: 'Understanding Over-Squashing and Bottlenecks on Graphs via Curvature', authors: 'Topping, Di Giovanni, Chamberlain, Dong, Bronstein', venue: 'ICLR', year: 2022 },
          ],
        },
        {
          id: 'mitigating-both-residuals-and-rewiring',
          title: 'Graph Rewiring Frontier: SDRF, FoSR & BORF',
          subtitle: 'Surgically changing topology to fight BOTH over-squashing and over-smoothing',
          tag: 'Stage 5 · Rewiring Methods',
          fragments: 1,
          takeaway:
            'Adding shortcut edges across negatively curved bottlenecks reduces over-squashing, while pruning overly positive clique edges counters over-smoothing (BORF, ICML 2023).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Balanced Forman Curvature Ric(i, j) Shift Across Graph Motifs (Higher = Easier Mixing)"
                defaultScale="linear"
                items={[
                  { label: 'Dumbbell K₄–K₄ bridge', sublabel: 'Severe bottleneck (d=4, 0 △/□)', value: 0.2, displayValue: 'Ric = −1.00 (critical)', tone: 'danger' },
                  { label: 'Bridge + 1 SDRF shortcut', sublabel: 'Adds triangle (0–3–4)', value: 1.0, displayValue: 'Ric = −0.45 (+0.55 jump)', tone: 'warn' },
                  { label: 'Infinite 2D grid ℤ²', sublabel: 'Flat Euclidean lattice', value: 1.6, displayValue: 'Ric = 0.00 (neutral)', tone: 'teal' },
                  { label: 'Complete clique K₄ edge', sublabel: 'd=3, 2 shared triangles', value: 3.1, displayValue: 'Ric = +1.33 (smoothing risk)', tone: 'ok' },
                ]}
                footnote="Bars offset visually onto positive track to show relative curvature progression from −1.00 (hyperbolic bottleneck) through 0.00 (flat) to +1.33 (spherical clique)."
              />
              <Fragment index={1}>
                <div className="panel-grid-3">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--accent)' }}>SDRF (ICLR 2022)</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      <em>Stochastic Discrete Ricci Flow:</em> finds most negatively curved edge <code>(i,j)</code>, adds 1 triangle/4-cycle shortcut across its neighborhood, optionally deletes most positive edge.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--teal)' }}>FoSR (ICLR 2023)</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      <em>First-Order Spectral Rewiring:</em> adds edges that maximize the graph’s spectral gap <code>λ₂</code> (Cheeger expansion) via fast first-order power iteration, plus relational layers.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--purple)' }}>BORF (ICML 2023)</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      <em>Batch Ollivier–Ricci Flow:</em> simultaneously adds shortcuts around the most negative <code>κ &lt; 0</code> edges AND removes redundant most positive <code>κ &gt; 0</code> edges in batches.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the unified insight of Nguyen et al. (ICML 2023, BORF): too few bridges causes over-squashing (negative Ollivier–Ricci curvature), while adding edges blindly worsens over-smoothing (creating overly positive curvature cliques). Careful rewiring — either curvature-driven (SDRF, BORF) or spectral-gap-driven (FoSR) — preserves original node topology while opening highways across choke points.
              </p>
            </div>
          ),
          references: [
            { label: 'FoSR: First-order spectral rewiring for addressing oversquashing in GNNs', authors: 'Karhadkar, Banerjee, Montúfar', venue: 'ICLR', year: 2023 },
            { label: 'Revisiting Over-smoothing and Over-squashing Using Ollivier-Ricci Curvature', authors: 'Nguyen, Nong, Nguyen, Ho, Osher, Nguyen', venue: 'ICML', year: 2023 },
          ],
        },
        {
          id: 'check-oversmoothing-vs-oversquashing',
          title: 'Retrieval Check: Diagnosing Over-Smoothing vs. Over-Squashing',
          subtitle: 'Distinguish curvature sign, Jacobian flow, and correct mitigation',
          tag: 'Check 7.2.1',
          visual: (
            <CheckQuestion
              scenario="A 6-layer GNN trained on long-range peptide graphs fails to pass a signal from atom 0 to atom 14 across a single carbon-carbon bridge connecting two rings, even though nodes inside each ring still have distinct embeddings."
              prompt="Which pathology dominates here, what is its curvature signature, and which fix directly targets it?"
              options={[
                { id: 'a', label: 'Over-squashing across a negatively curved bridge (Ric < 0); fix via rewiring (SDRF/FoSR/BORF) or global attention.' },
                { id: 'b', label: 'Over-smoothing inside a positively curved clique (Ric > 0); fix by raising PairNorm scale and shrinking hidden width.' },
                { id: 'c', label: 'Self-loop eigenvalue explosion (λ > 1); fix by removing every self-loop and pruning the inter-ring bridge edge.' },
                { id: 'd', label: 'Softmax attention entropy collapse from large logits; fix exclusively with 1/√d_k scaling and zero residual weight.' },
              ]}
              correctId="a"
              explanation="Distinct intra-ring embeddings rule out global over-smoothing! Failing to transmit signals across a narrow inter-ring bridge is classic over-squashing at a negatively curved edge (Ric < 0). Rewiring (SDRF/FoSR/BORF) or adding a global attention branch (GraphGPS/Exphormer) restores Jacobian sensitivity across the cut."
            />
          ),
          notes: (
            <p>
              Always inspect <em>both</em> intra-cluster variance (Dirichlet energy — drops in over-smoothing) and cross-bridge Jacobian sensitivity (drops in over-squashing) before blindly adding PairNorm or deleting layers.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dl-07-wl-expressivity-gin',
      number: '7.2.2',
      title: '1-Weisfeiler–Lehman (1-WL) Expressivity Ceiling & GIN',
      depth: 'internals',
      summary:
        'Hand-traceable C₆ vs. C₃⊔C₃ 1-WL color refinement failure, Xu et al. (2019) theorem bounding all MPNNs by 1-WL, Graph Isomorphism Network (GIN) injectivity & multiset trace, and higher-order / subgraph / CW extensions beyond 1-WL.',
      prerequisites: ['Section 7.1.1 (DeepSets)', 'Section 7.1.2 (MPNNs)'],
      terms: [
        '1-Weisfeiler–Lehman (1-WL)',
        'Color Refinement',
        'GIN',
        'Multiset Injectivity',
        'k-WL',
        'CW Network',
        'Subgraph GNN',
      ],
      slides: [
        {
          id: 'one-wl-color-refinement-intuition',
          title: 'The 1-WL Color Refinement Test: C₆ vs. Two Triangles (C₃ ⊔ C₃)',
          subtitle: 'Two completely different graphs that look identical to every standard MPNN',
          tag: 'Stage 1 · Counterexample',
          fragments: 1,
          takeaway:
            '1-WL iteratively hashes each node’s color with the multiset of its neighbors’ colors — so any two regular graphs of equal degree collapse to the exact same color histogram forever.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <WlCounterexampleSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Chemistry Models Care About C₆ vs. 2×C₃">
                  A 6-membered benzene/cyclohexane ring behaves completely differently from two strained 3-membered cyclopropane rings — yet a pure MPNN with identical atom types cannot tell them apart, nor count rings of length 3, 4, or 5!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                The 1-Weisfeiler–Lehman (1-WL) graph isomorphism heuristic starts by assigning every vertex a label (e.g., atom type, or uniform <code>c₀</code> if unlabeled). At each round <code>k</code>, it updates <code>c_v^(k) = HASH(c_v^(k-1), {'{{'}c_u^(k-1) : u ∈ N(v){'}}'})</code>. If the resulting color histograms of G₁ and G₂ differ, G₁ and G₂ are guaranteed non-isomorphic.
              </p>
              <p>
                The converse fails: <code>C₆</code> (connected, zero triangles) and <code>C₃ ⊔ C₃</code> (disconnected, two triangles) are both 2-regular — every node has degree 2, so every node generates the exact same infinite rooted computation tree!
              </p>
            </div>
          ),
        },
        {
          id: 'xu-2019-mpnn-bounded-by-1wl',
          title: 'Xu et al. (ICLR 2019): MPNN Expressivity Is Upper-Bounded by 1-WL',
          subtitle: 'Exact conditions for an MPNN to match the full power of 1-WL color refinement',
          tag: 'Stage 2 · Theorem & Proof',
          fragments: 1,
          takeaway:
            'No standard MPNN can distinguish graphs that 1-WL conflates — and an MPNN reaches the 1-WL ceiling if and only if AGG, COMBINE, and READOUT are injective over multisets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Characterization of MPNN Expressivity (Xu et al., ICLR 2019; Morris et al., AAAI 2019)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Upper Bound (Any MPNN ⪯ 1-WL)',
                    tex: 'c_u^{(k)} = c_v^{(k)} \\implies h_u^{(k)} = h_v^{(k)} \\quad \\forall\\text{ MPNN } (\\mathrm{AGG}, \\mathrm{COMBINE})',
                    note: 'Proven by induction on depth k: if 1-WL assigns equal colors, then the neighbor-color multisets are equal, so any deterministic permutation-invariant MPNN emits identical vectors.',
                  },
                  {
                    label: '2. Injectivity Lemma (Countable Multiset Space)',
                    tex: '\\exists\\, f: \\mathcal{X} \\to \\mathbb{R}^d \\text{ such that } h(X) = \\sum_{x \\in X} f(x) \\text{ is unique per multiset } X',
                    note: 'Direct echo of DeepSets (Section 7.1.1)! Summing f(x) encodes multiplicities without loss; MEAN and MAX violate this lemma.',
                  },
                  {
                    label: '3. Combining Center Node + Neighbor Sum',
                    tex: 'h_v^{(k)} = \\varphi^{(k)}\\!\\left((1 + \\epsilon^{(k)})\\, f(h_v^{(k-1)}) + \\sum_{u \\in \\mathcal{N}(v)} f(h_u^{(k-1)})\\right)',
                    note: 'An irrational ε guarantees that the self-node term (1 + ε)f(h_v) never collides with any integer multiple of neighbor features.',
                  },
                  {
                    label: '4. Universal Approximation Collapse into GIN',
                    tex: 'h_v^{(k)} = \\mathrm{MLP}^{(k)}\\!\\left((1 + \\epsilon^{(k)})\\, h_v^{(k-1)} + \\sum_{u \\in \\mathcal{N}(v)} h_u^{(k-1)}\\right)',
                    note: 'Folding f into the previous layer’s MLP yields the Graph Isomorphism Network (GIN) — provably matching 1-WL on all finite graphs!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why a 1-Layer Linear Map After SUM Fails">
                  Replacing <code>MLP⁽ᵏ⁾</code> in GIN with a single linear layer + ReLU (like vanilla GCN or SGC) is <strong>not</strong> a universal approximator for injective multiset composition <code>φ</code>. Use at least a 2-layer MLP with BatchNorm/LayerNorm!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the unifying thread connecting Chapters 1 and 7: GIN relies on Chapter 1’s Universal Approximation Theorem to represent the injective multiset hash φ(·) with a 2-layer MLP. Removing the MLP or swapping SUM for MEAN/MAX drops the model strictly <em>below</em> 1-WL!
              </p>
              <p>
                Interestingly, in practice a learnable <code>ε</code> initialized to 0 (or fixed <code>ε = 0</code>) often matches irrational <code>ε</code> empirically, because learned continuous hidden embeddings break accidental integer collisions almost surely.
              </p>
            </div>
          ),
          references: [
            { label: 'How Powerful are Graph Neural Networks?', authors: 'Xu, Hu, Leskovec, Jegelka', venue: 'ICLR', year: 2019 },
            { label: 'Weisfeiler and Leman Go Neural: Higher-Order Graph Neural Networks', authors: 'Morris et al.', venue: 'AAAI', year: 2019 },
          ],
        },
        {
          id: 'gin-architecture-and-aggregator-failures',
          title: 'Multiset Trace: Why SUM Beats MEAN and MAX Under 1-WL',
          subtitle: 'Exact numeric comparison of GIN, GCN/SAGE-mean, and Max-Pool on structural neighborhoods',
          tag: 'Stage 3 · Trace',
          fragments: 1,
          takeaway:
            'In node neighborhoods, SUM captures exact structure (degree + counts), MEAN captures only distributions, and MAX captures only unique feature types.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Exact Aggregator Output Comparison (Blue B = [1, 0], Red R = [0, 1])"
                columns={['Neighborhood Case', 'GIN (SUM) vs. MEAN vs. MAX', 'Expressivity Verdict']}
                steps={[
                  {
                    label: 'Identical Proportions',
                    summary: 'Node u sees {B, B, R, R} (4 neighbors); Node v sees {B, R} (2 neighbors).',
                    status: 'fault',
                    state: {
                      'GIN (SUM)': 'u → [2, 2]   vs.   v → [1, 1]   (SEPARATED)',
                      'MEAN (GCN/SAGE)': 'u → [0.5, 0.5]   vs.   v → [0.5, 0.5]   (COLLISION)',
                      'MAX (Pool)': 'u → [1, 1]   vs.   v → [1, 1]   (COLLISION)',
                      'Expressivity': 'Only SUM distinguishes degree-scaled copies',
                    },
                  },
                  {
                    label: 'Extra Duplicate Neighbor',
                    summary: 'Node u sees {B, B, R} (3 neighbors); Node v sees {B, R} (2 neighbors).',
                    status: 'normal',
                    state: {
                      'GIN (SUM)': 'u → [2, 1]   vs.   v → [1, 1]   (SEPARATED)',
                      'MEAN (GCN/SAGE)': 'u → [0.67, 0.33]   vs.   v → [0.50, 0.50]   (SEPARATED)',
                      'MAX (Pool)': 'u → [1, 1]   vs.   v → [1, 1]   (COLLISION)',
                      'Expressivity': 'MAX sees only distinct types (support set)',
                    },
                  },
                  {
                    label: 'When MEAN Still Wins',
                    summary: 'Statistical node classification on noisy degree-skewed citation graphs where exact degree correlates with spam/sampling artifacts.',
                    status: 'ok',
                    state: {
                      'GIN (SUM) risk': 'Degree 5,000 hub explodes activation norm 500× vs. deg 10',
                      'MEAN benefit': 'Bounded feature scale — robust to missing-edge noise',
                      'PNA (Hybrid)': 'Concatenate [SUM, MEAN, MAX, STD] scaled by degree log(d)!',
                      'Production rule': 'Molecular/counting: GIN/GINE · Noisy social: SAGE-mean/PNA',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Handling Edge Attributes: GINE (Hu et al., 2020)">
                  Standard GIN ignores edge features (single vs. double vs. aromatic bonds!). In chemistry, always use <strong>GINE</strong>: <code>h_v ← MLP((1+ε)h_v + Σ ReLU(h_u + e_uv))</code>, preserving 1-WL injectivity while encoding bond types.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Real engineering requires nuance: GIN is <em>more expressive</em> on structural isomorphism tests, which is why molecular property tasks love GIN/GINE. Yet on noisy social graphs with extreme power-law degree variance (1 to 50,000), unnormalized SUM causes massive variance spikes across nodes — so GraphSAGE-mean or PNA (Principal Neighbourhood Aggregation, concatenating multiple aggregators + degree scalers) often generalizes better!
              </p>
            </div>
          ),
        },
        {
          id: 'breaking-the-1wl-barrier',
          title: 'Breaking the 1-WL Ceiling: k-WL, CW Networks & Subgraph GNNs',
          subtitle: 'Trading O(Nᵏ) memory complexity for cycle counting and topological power',
          tag: 'Stage 4–5 · Beyond 1-WL',
          fragments: 1,
          takeaway:
            'Moving past 1-WL costs compute: k-WL explodes as O(Nᵏ), whereas CW Networks (lifting rings as 2-cells) and RWSE/Subgraph GNNs buy triangle/ring counting at practical cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--danger)' }}>
                    1. Higher-Order k-WL / PPGN (O(Nᵏ) Wall)
                  </div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.48 }}>
                    Instead of coloring nodes <code>v</code>, color <strong>k-tuples</strong> <code>(v₁,…,vₖ)</code>! Even 3-WL (<code>2-FWL</code> matrix multiply) separates <code>C₆</code> from <code>2×C₃</code> — but requires <strong>O(N²)</strong> memory and <strong>O(N³)</strong> FLOPs per layer, intractable past ~200 nodes.
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ok)' }}>
                    2. CW / Simplicial Networks (Bodnar et al., ICML 2021)
                  </div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.48 }}>
                    Lift the graph to a <strong>Cell Complex</strong>: 0-cells = atoms, 1-cells = bonds, <strong>2-cells = induced rings/cycles</strong>! Message passing across ring boundaries natively distinguishes benzene (6-ring) from two cyclopropanes (3-rings) strictly above 1-WL.
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>
                    3. Subgraph GNNs (Delete/Mark Root Node)
                  </div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.48 }}>
                    Run a 1-WL GNN on the bag of N rooted/node-deleted subgraphs <code>{'{G \\ {v} : v ∈ V}'}</code>. Deleting one vertex turns <code>C₆</code> into a path <code>P₅</code>, while <code>2×C₃</code> becomes <code>P₂ ⊔ C₃</code> — instantly separated! Cost: <code>O(N·|E|)</code>.
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--purple)' }}>
                    4. Structural Encodings (RWSE / Cycle Counts)
                  </div>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.48 }}>
                    In production, the cheapest break of 1-WL is appending precomputed <strong>RWSE</strong> (<code>(D⁻¹A)^k_ii</code>) or explicit ring-size features to node inputs before GINE or GraphGPS — adding almost zero inference overhead!
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Random Node IDs Break Exact Generalization">
                  Appending unique random integer IDs technically exceeds 1-WL — <strong>but destroys permutation invariance</strong> and causes catastrophic overfitting on unseen test graphs! Prefer deterministic equivariant features (RWSE, cycle counts, or 2-cell lifting).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize that deletion trick for Subgraph GNNs — it is pure elegance: delete 1 vertex from <code>C₆</code> and you get a single 5-node path; delete 1 vertex from <code>C₃ ⊔ C₃</code> and you get a 2-node edge plus an intact triangle. A 1-WL GNN distinguishes those two immediately!
              </p>
              <p>
                Also note: Bodnar et al. (ICML 2021) formalized Cellular Weisfeiler–Lehman (CWL) — proving CW Networks are strictly more expressive than 1-WL (and 2-WL in many molecular classes) while keeping message passing sparse over rings.
              </p>
            </div>
          ),
          references: [
            { label: 'Weisfeiler and Lehman Go Topological: Message Passing Simplicial Networks', authors: 'Bodnar et al.', venue: 'ICML', year: 2021 },
          ],
        },
        {
          id: 'check-1wl-gin-injectivity',
          title: 'Retrieval Check: 1-WL Ceiling & GIN',
          subtitle: 'Confirm why C₆ ≡ 2×C₃ under 1-WL and which aggregator reaches 1-WL',
          tag: 'Check 7.2.2',
          visual: (
            <CheckQuestion
              scenario="A molecular GNN uses GINE (edge-aware GIN) without RWSE or ring features to classify unlabeled 2-regular hydrocarbon skeletons."
              prompt="Which pair of statements is mathematically guaranteed by Xu et al. (ICLR 2019)?"
              options={[
                { id: 'a', label: 'GINE reliably separates C₆ from C₃ ⊔ C₃ once depth L ≥ 6, because six message hops traverse each cycle completely.' },
                { id: 'b', label: 'GINE reaches 1-WL power via injective SUM + MLP, yet outputs identical embeddings for C₆ and C₃ ⊔ C₃ at all depths.' },
                { id: 'c', label: 'Replacing SUM with MAX strictly surpasses the 1-WL bound because MAX discards duplicate neighbor feature counts.' },
                { id: 'd', label: 'Appending random unique integer node IDs breaks 1-WL ties while preserving exact equivariance on unseen test graphs.' },
              ]}
              correctId="b"
              explanation="Every node in both C₆ and C₃ ⊔ C₃ has degree 2 and sees the exact same neighbor-color multiset forever, so even an infinitely deep, infinitely wide GIN outputs identical representations on both graphs. Within 1-WL, SUM + MLP is strictly more expressive than MAX (which collapses multisets to support sets)."
            />
          ),
          notes: (
            <p>
              To separate C₆ from C₃ ⊔ C₃ cleanly without breaking permutation equivariance, inject RWSE (<code>T³_ii</code> = 0 vs. 0.25), lift 2-cells (CW Networks), or run node-deleted Subgraph GNNs.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dl-07-e3-se3-equivariant-3d',
      number: '7.2.3',
      title: 'E(3)/SE(3)-Equivariant Networks, Spherical Harmonics & Production Forensics',
      depth: 'sota',
      summary:
        'Chirality and E(3) vs. SE(3), EGNN scalarization proof (Satorras et al. 2021), NequIP irreducible representations & Clebsch–Gordan spherical harmonics (Nature Comm. 2022), 2022–2025 frontier (MACE, EquiformerV2, eSEN, OMat24, UMA, AlphaFold 3), Staff/Principal forensics, and the capstone interactive GnnMessagePassingLab.',
      prerequisites: ['Section 7.1.1 (Group Equivariance)', '3D Linear Algebra (SO(3), Orthogonal Matrices)'],
      terms: [
        'E(3) vs. SE(3)',
        'Chirality',
        'EGNN',
        'Spherical Harmonics',
        'Wigner-D Matrix',
        'Clebsch–Gordan Tensor Product',
        'Conservative Forces',
        'NequIP',
        'MACE',
        'EquiformerV2',
        'eSEN',
        'UMA',
        'AlphaFold 3',
      ],
      slides: [
        {
          id: 'why-3d-geometry-needs-e3-se3',
          title: '3D Molecular Geometry: E(3) vs. SE(3) & Chirality',
          subtitle: 'Why mirror reflections matter for drugs, amino acids, and biochemical docking',
          tag: 'Stage 1 · Intuition',
          fragments: 1,
          takeaway:
            'E(3) includes reflections (det = ±1), making L- and D-enantiomers look identical; SE(3) contains proper rotations + translations only (det = +1), preserving chirality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ChiralityMirrorSvg />
              <Fragment index={1}>
                <div className="panel-grid-2">
                  <div className="panel-box">
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Euclidean Group E(3) = T(3) ⋊ O(3)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Translations + proper rotations (<code>det R = +1</code>) + <strong>mirror reflections</strong> (<code>det P = −1</code>). Exact symmetry of isolated quantum-mechanical vacuum energy (parity-conserving physics!).
                    </div>
                  </div>
                  <div className="panel-box">
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--purple)' }}>
                      Special Euclidean Group SE(3) = T(3) ⋊ SO(3)
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Translations + proper rotations only (<code>det R = +1</code>). <strong>Required for biology/pharma:</strong> proteins consist of L-amino acids; mirror-image drugs can be inert or toxic (e.g., thalidomide enantiomers).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every pairwise distance <code>||x_i − x_j||</code> stays unchanged under translation, rotation, <em>and</em> reflection. That means any pure distance-based GNN (like SchNet or standard EGNN) is <strong>E(3)-invariant</strong> — it physically cannot tell an L-amino acid from its D-mirror image!
              </p>
              <p>
                To sense handedness (SE(3)), a model must incorporate orientation-odd quantities: a scalar triple product <code>det([v₁, v₂, v₃]) = v₁ · (v₂ × v₃)</code> or odd-parity spherical harmonics (<code>p = −1</code>) coupled via Clebsch–Gordan products.
              </p>
            </div>
          ),
        },
        {
          id: 'egnn-scalarization-equivariance-proof',
          title: 'EGNN: Simple Exact E(n) Equivariance Without Spherical Harmonics',
          subtitle: 'Scalarized distance messages + displacement coordinate updates (Satorras et al., ICML 2021)',
          tag: 'Stage 2 · Proof',
          fragments: 1,
          takeaway:
            'EGNN achieves exact E(n)-equivariance using only pairwise squared distances and radial coordinate updates — fast and simple, yet blind to chirality and higher-order body angles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Exact E(n)-Equivariance Proof for EGNN (Satorras et al., ICML 2021)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Invariant Edge Message (Uses Only Squared Distance)',
                    tex: 'm_{ij} = \\phi_e\\!\\left(h_i^{(l)},\\, h_j^{(l)},\\, \\|x_i^{(l)} - x_j^{(l)}\\|_2^2,\\, a_{ij}\\right)',
                    note: 'For any Q ∈ O(n) (rotation or reflection) and t ∈ ℝⁿ: ||(Qx_i + t) − (Qx_j + t)||² = ||Q(x_i − x_j)||² = ||x_i − x_j||².',
                  },
                  {
                    label: '2. Equivariant Coordinate Update',
                    tex: 'x_i^{(l+1)} = x_i^{(l)} + C \\sum_{j \\ne i} \\left(x_i^{(l)} - x_j^{(l)}\\right) \\phi_x(m_{ij})',
                    note: 'Because φ_x(m_ij) ∈ ℝ is a strictly invariant scalar, scaling the displacement vector preserves direction covariantly!',
                  },
                  {
                    label: '3. Verify Transformation Under x ↦ Qx + t',
                    tex: '(Qx_i + t) + C\\sum_{j\\ne i} Q(x_i - x_j)\\phi_x(m_{ij}) = Q\\!\\left(x_i + C\\sum_{j\\ne i}(x_i - x_j)\\phi_x(m_{ij})\\right) + t = Q x_i^{(l+1)} + t',
                    note: 'Translation t cancels in (x_i − x_j) and passes through x_i linearly; orthogonal matrix Q factors cleanly outside the sum. QED!',
                  },
                  {
                    label: '4. Node Feature Update',
                    tex: 'm_i = \\sum_{j \\ne i} m_{ij}, \\qquad h_i^{(l+1)} = \\phi_h\\!\\left(h_i^{(l)},\\, m_i\\right)',
                    note: 'Node embeddings h_i stay strictly E(n)-invariant while x_i tracks 3D equivariant coordinates — O(|E|·d) cost, zero Wigner-D matrices!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Two Geometric Blind Spots of Vanilla EGNN">
                  (1) <strong>Planar/Symmetric deadlock:</strong> if all atoms start coplanar in the xy-plane, every displacement lies in xy — EGNN can never push an atom out of plane along z! (2) <strong>Chiral blindness:</strong> invariant distances cannot distinguish mirror images (<code>det Q = −1</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                EGNN is the cleanest "first equivariant baseline" to implement in ~40 lines of PyTorch: it generalizes effortlessly to arbitrary dimension n, avoids expensive Clebsch–Gordan products, and powers popular 3D molecular diffusion models. Remember its geometric limit though: predicting non-zero force components orthogonal to a planar arrangement or separating enantiomers requires moving beyond pairwise distances.
              </p>
            </div>
          ),
          references: [
            { label: 'E(n) Equivariant Graph Neural Networks', authors: 'Satorras, Hoogeboom, Welling', venue: 'ICML', year: 2021 },
          ],
        },
        {
          id: 'nequip-irreps-spherical-harmonics-clebsch-gordan',
          title: 'NequIP & e3nn: Irreps, Spherical Harmonics & Clebsch–Gordan Convolutions',
          subtitle: 'Propagating full geometric tensors (ℓ = 0, 1, 2, …) with exact E(3) parity (Nature Comm. 2022)',
          tag: 'Stage 3 · Tensor Fields',
          fragments: 1,
          takeaway:
            'NequIP encodes directional bond angles in spherical harmonics Y⁽ˡ⁾(r̂_ij) and couples them via Clebsch–Gordan products — hitting 1000× better data efficiency on quantum potentials.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SphericalHarmonicsSvg />
              <Fragment index={1}>
                <div className="panel-grid-2">
                  <div className="panel-box">
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Equivariant Convolution (NequIP / TFN)
                    </div>
                    <MathFormula tex="\mathcal{L}_{i, c, m_3}^{(\ell_3)} = \frac{1}{\sqrt{Z}} \sum_{j \in \mathcal{N}(i)} \sum_{m_1, m_2} C_{m_1 m_2 m_3}^{\ell_1 \ell_2 \ell_3}\, R_c(\|r_{ij}\|)\, Y_{m_2}^{(\ell_2)}(\hat{r}_{ij})\, h_{j, c, m_1}^{(\ell_1)}" display />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Learned radial MLP <code>R(r)</code> carries scalar distance dependence; fixed Clebsch–Gordan constants <code>C</code> guarantee exact rotation/parity equivariance.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--ok)' }}>
                      Conservative Forces (Autograd Energy Head)
                    </div>
                    <MathFormula tex="\hat{E} = \sum_{i=1}^N h_i^{(0e)}, \qquad \hat{F}_i = -\nabla_{r_i} \hat{E}" display />
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Predicting total scalar energy <code>E</code> (ℓ=0, even parity) and taking <code>−∇E</code> guarantees <strong>exact energy conservation</strong> (zero curl: ∇×F = 0) and exact <code>O(3)</code>-equivariant forces automatically!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                By Peter–Weyl / representation theory of SO(3), every finite-dimensional linear rotation representation decomposes into irreducible blocks (<strong>irreps</strong>) indexed by angular frequency ℓ = 0, 1, 2, … of dimension (2ℓ + 1), transforming under Wigner-D matrices <code>D⁽ˡ⁾(R)</code>. Adding inversion parity <code>p ∈ {'{e (+1), o (-1)}'}</code> handles full O(3) (e.g., polar vectors like force are <code>1o</code>; axial vectors like angular momentum / cross product <code>v₁ × v₂</code> are <code>1e</code>!).
              </p>
              <p>
                Notice why NequIP (Batzner et al., <em>Nature Communications</em> 2022) stunned computational chemistry: by passing directional tensors instead of throwing away angles at every hop, it matched previous invariant MLIP accuracy using up to <strong>1,000× fewer DFT quantum-chemistry labels</strong>!
              </p>
            </div>
          ),
          references: [
            { label: 'E(3)-equivariant graph neural networks for data-efficient and accurate interatomic potentials', authors: 'Batzner et al.', venue: 'Nature Communications 13:2453', year: 2022 },
          ],
        },
        {
          id: 'frontier-2024-2026-mlips-and-alphafold3',
          title: '2022–2025 Frontier: MACE, EquiformerV2, eSEN, UMA & AlphaFold 3',
          subtitle: 'Higher-body-order tensors, SO(2) speedups, universal potentials & the equivariance relaxation trend',
          tag: 'Stage 5 · 2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'While materials foundation models push smooth conservative equivariance (MACE → EquiformerV2 → eSEN → UMA), biomolecular generation (AlphaFold 3) trades strict equivariance for data-augmented diffusion speed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Evolution of 3D Geometric & Atomistic Foundation Architectures (2022–2025)"
                columns={['Model (Venue, Year)', 'Key Architectural Breakthrough', 'Scale / Design Trade-Off']}
                steps={[
                  {
                    label: 'MACE (NeurIPS 2022)',
                    summary: 'Higher-order equivariant MPNN computing ν-body atomic cluster expansion (ACE) correlations inside just 2 layers.',
                    status: 'ok',
                    state: {
                      'Core innovation': 'Symmetric tensor products over aggregated edge basis A_i',
                      'Depth efficiency': '2 layers capture 4-body/5-body angles (vs. 5–6 in NequIP)',
                      'Strength': 'Fast, accurate, conservative forces for molecular dynamics',
                    },
                  },
                  {
                    label: 'EquiformerV2 (ICLR 2024)',
                    summary: 'Replaces O(L⁶) general SO(3) Clebsch–Gordan convolutions with O(L³) SO(2) edge-frame convolutions + equivariant attention.',
                    status: 'ok',
                    state: {
                      'Core innovation': 'Align edge r_ij to z-axis → Wigner-D rotates, SO(2) couples cheaply',
                      'Max degree L_max': 'Scales cleanly to L_max = 6 high-frequency angular resolution',
                      'Caveat': 'Direct force head maximizes speed; non-conservative drift if used in MD!',
                    },
                  },
                  {
                    label: 'eSEN & OMat24 (2024–2025)',
                    summary: 'Meta FAIR (ICML 2025): enforces smooth conservative potential energy surfaces E(r) with F = −∇E; trained on OMat24 (2024).',
                    status: 'ok',
                    state: {
                      'Key finding': 'Static force MAE lies — MD energy conservation predicts phonon/thermal accuracy!',
                      'eSEN design': 'Smooth activation + conservative energy head + equivariant backbone',
                      'UMA (NeurIPS 2025)': 'Mixture of Linear Experts (MoLE): 1.4B total / ~50M active on 500M 3D structures',
                    },
                  },
                  {
                    label: 'AlphaFold 3 (Nature 2024)',
                    summary: 'DeepMind/Isomorphic: replaces AF2’s strictly SE(3)-equivariant Invariant Point Attention with non-equivariant all-atom Diffusion Transformer!',
                    status: 'normal',
                    state: {
                      'Design shift': 'Random global rotation/translation augmentation instead of hard equivariance',
                      'Why relax symmetry?': 'Massive speed, simpler DNA/RNA/ligand unified token graph, zero IPA bottleneck',
                      'Takeaway': 'Strict equivariance dominates low-data physics/MD; scale + augmentation competes in bio-gen!',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="The Deep 2025 Architectural Debate: Hard Symmetry vs. Augmentation">
                  <strong>Use hard E(3)/SE(3) equivariance</strong> when exact conservation laws (<code>F = −∇E</code>, phonon Hessians, energy conservation over 10⁶ MD steps) or scarce DFT labels dominate (<code>eSEN</code>, <code>UMA</code>, <code>MACE</code>). <strong>Consider relaxed diffusion + augmentation</strong> when unified multimodal tokens and massive structural data dominate (<code>AlphaFold 3</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Verify every milestone here: MACE (Batatia et al., NeurIPS 2022) brings ACE many-body physics into 2 layers; EquiformerV2 (Liao et al., ICLR 2024) unlocks L_max = 6 by rotating into the edge-aligned frame where SO(3) reduces to sparse SO(2) multiplication; eSEN (Fu et al., ICML 2025) proves empirically that evaluating MD energy conservation fixes the disconnect between static test MAE and real materials properties; UMA (Wood et al., NeurIPS 2025) scales to half a billion structures using Mixture of Linear Experts (MoLE) — 1.4B total parameters with only ~50M active per structure!
              </p>
              <p>
                Contrast that with AlphaFold 3 (Abramson et al., <em>Nature</em> 2024), which intentionally dropped hard SE(3) equivariance in its diffusion module in favor of a simple Pairformer + Diffusion Transformer trained with random SO(3) augmentations.
              </p>
            </div>
          ),
          references: [
            { label: 'MACE: Higher Order Equivariant Message Passing Neural Networks', authors: 'Batatia, Kovács, Simm, Ortner, Csányi', venue: 'NeurIPS', year: 2022 },
            { label: 'EquiformerV2: Improved Equivariant Transformer for Scaling to Higher Degree Representations', authors: 'Liao, Wood, Das, Smidt', venue: 'ICLR', year: 2024 },
            { label: 'eSEN: Learning Smooth and Expressive Interatomic Potentials for Physical Property Prediction', authors: 'Fu, Wood, Barroso-Luque, Levine, Gao, Dzamba, Zitnick', venue: 'ICML', year: 2025 },
            { label: 'UMA: A Family of Universal Models for Atoms', authors: 'Wood, Dzamba, Fu, et al. (Meta FAIR)', venue: 'NeurIPS', year: 2025 },
            { label: 'Accurate structure prediction of biomolecular interactions with AlphaFold 3', authors: 'Abramson et al.', venue: 'Nature 630:493–500', year: 2024 },
          ],
        },
        {
          id: 'staff-production-architecture-and-loss-forensics',
          title: 'Staff/Principal Architecture Selection & Loss Forensics Playbook',
          subtitle: 'End-to-end decision workflow and the top 5 silent GNN/3D production bugs',
          tag: 'Stage 6 · Production Forensics',
          fragments: 1,
          takeaway:
            'Most catastrophic GNN failures stem from domain-mismatch bugs (homophily vs. heterophily, non-conservative forces, ||r_ij||=0 NaNs, LapPE sign bugs) — not optimizer tuning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="Principal Architect Decision Flow: Selecting the Right Geometric Backbone"
                actors={[
                  { id: 'task', label: '1. Domain & Target', sublabel: 'Data geometry' },
                  { id: 'topo', label: '2. Graph Regime', sublabel: 'Scale / range' },
                  { id: 'sym', label: '3. Symmetry / PE', sublabel: 'Invariance' },
                  { id: 'arch', label: '4. Backbone', sublabel: 'Prod choice' },
                ]}
                steps={[
                  {
                    from: 'task',
                    to: 'topo',
                    label: 'Large Social / Fraud (10M+ edges)',
                    cost: 'Heterophilous',
                    detail: 'Edges mix fraudsters and benign users; full-batch OOMs. Avoid vanilla GCN smoothing — separate self/neighbor channels.',
                  },
                  {
                    from: 'topo',
                    to: 'arch',
                    label: 'Inductive Fanout Sampling',
                    cost: 'O(S₁·S₂·d)',
                    detail: 'Deploy GraphSAGE (separate W_self / W_msg) or GATv2 with fixed fanout (e.g., [25, 10]) and degree-clamped scatter_add_.',
                  },
                  {
                    from: 'task',
                    to: 'sym',
                    label: '2D Molecular / Long-Range Graph',
                    cost: 'Ring counting',
                    detail: '1-WL misses ring sizes and 6-hop bottlenecks choke gradients. Add bond attributes (GINE) + sign-invariant RWSE.',
                  },
                  {
                    from: 'sym',
                    to: 'arch',
                    label: 'Hybrid Global + Local',
                    cost: 'O(N+E) sparse',
                    detail: 'Deploy GraphGPS (small N < 200) or Exphormer / Graph-Mamba (large N > 5K) combining exact 1-hop GINE + global mixing.',
                  },
                  {
                    from: 'task',
                    to: 'arch',
                    label: '3D MD Potential / Chiral Bio',
                    cost: 'F = −∇E',
                    kind: 'return',
                    detail: 'For MD/DFT physics use conservative eSEN / MACE / UMA (energy conservation test!). For fast chiral bio-gen consider AF3-style diffusion + SO(3) augmentation.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--danger)' }}>
                      Silent Forensic Red Flags (Check First!)
                    </div>
                    <ul style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0', paddingLeft: '1.05rem', lineHeight: 1.45 }}>
                      <li><strong>MD temperature blows up:</strong> direct non-conservative force head (∇×F ≠ 0) injects phantom energy! Switch to <code>F = −∇E</code>.</li>
                      <li><strong>Sudden NaN grad at step 200:</strong> differentiating <code>√(||r_ij||² + 0)</code> at overlapping coords → add <code>eps=1e-8</code> inside <code>sqrt</code>.</li>
                      <li><strong>Validation lags train wildly:</strong> missing random sign-flip augmentation on <code>LapPE</code> eigenvectors.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ok)' }}>
                      Essential Eval Diagnostics Beyond Loss
                    </div>
                    <ul style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0', paddingLeft: '1.05rem', lineHeight: 1.45 }}>
                      <li><strong>Dirichlet energy E(H⁽ˡ⁾)/E(H⁽⁰⁾):</strong> if &lt; 5% at final layer, you are over-smoothing (add α residual / shrink L).</li>
                      <li><strong>Rotation/reflection unit test:</strong> assert <code>||f(Rx) − Rf(x)|| &lt; 1e-5</code> in CI in FP64 (avoid TF32 false errors!).</li>
                      <li><strong>NVE MD energy drift:</strong> run 1,000 microcanonical steps — flat total energy beats static force MAE every time (eSEN, 2025).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize that CI unit test tip: always check equivariance error in <strong>FP64</strong> (<code>double</code>) rather than BF16/TF32, because rounding drift in BF16 (~1e-2) masks real symmetry bugs (e.g., forgetting to center coordinates or accidentally injecting raw x-coordinates into a radial MLP).
              </p>
              <p>
                And for any 3D potential deployed in molecular dynamics, static MAE on held-out frames is necessary but nowhere near sufficient: track energy drift in constant-energy (NVE) rollouts!
              </p>
            </div>
          ),
        },
        {
          id: 'interactive-gnn-message-passing-lab',
          title: 'Interactive Lab: Over-Smoothing, Curvature Rewiring, 1-WL & E(3)/SE(3)',
          subtitle: 'Live simulator running exact normalized adjacency, Balanced Forman curvature, 1-WL & 3D transforms',
          tag: 'Stage 6 · Interactive Lab',
          visual: <GnnMessagePassingLab />,
          notes: (
            <div>
              <p>
                Use all four presets hands-on:
              </p>
              <ol>
                <li><strong>Over-Smoothing:</strong> Drag Depth L from 0 → 16 at α = 0 and watch Dirichlet energy plunge toward 0; toggle α = 0.15 or PairNorm to rescue community contrast.</li>
                <li><strong>Over-Squashing:</strong> Add +1 and +2 SDRF/BORF cross-bridge shortcuts on the 8-node dumbbell and watch exact <code>Ric(3,4)</code> rise and cross-bridge Jacobian <code>(Ãᴸ)₇,₀</code> surge!</li>
                <li><strong>1-WL &amp; GIN:</strong> Step k = 0 → 3 on C₆ vs. 2×C₃ (perpetually indistinguishable!), then switch to Multiset mode comparing SUM, MEAN, and MAX.</li>
                <li><strong>E(3)/SE(3):</strong> Rotate, translate, and toggle Mirror Reflection P on the chiral tetrahedron to compare raw MLP drift, EGNN mirror-blindness, and SE(3) pseudoscalar handedness sensitivity.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'check-e3-se3-equivariance',
          title: 'Retrieval Check: E(3)/SE(3), Conservative Forces & 2025 Frontier',
          subtitle: 'Verify chirality, NVE energy conservation, and AlphaFold 3 vs. eSEN trade-offs',
          tag: 'Check 7.2.3',
          visual: (
            <CheckQuestion
              scenario="A team trains an EGNN with a direct force-prediction head on molecular dynamics trajectories of chiral L- vs. D-drug enantiomers."
              prompt="Which two bugs will surface in production evaluation, and how do you fix them?"
              options={[
                { id: 'a', label: 'Exponential neighbor explosion OOM (fix via GraphSAGE fanout) and LapPE eigenvector sign flips (fix via SignNet).' },
                { id: 'b', label: '1-WL collision on 3-node triangles (fix via MAX readout) and static neighbor attention ranking (fix via original GAT).' },
                { id: 'c', label: 'L/D enantiomer mirror-blindness and non-conservative MD energy drift (fix via SE(3)/chiral terms and F = −∇E).' },
                { id: 'd', label: 'Exponential over-smoothing across atoms caused by using SO(3) spherical harmonics instead of 2D grid convolutions.' },
              ]}
              correctId="c"
              explanation="Pairwise squared distances ||x_i − x_j||² are strictly reflection-invariant (E(3)), so vanilla EGNN cannot distinguish L- from D-enantiomers (requires SE(3)-only pseudoscalars / odd-parity irreps). Likewise, a direct vector force head need not be curl-free (∇×F ≠ 0), injecting or draining energy in NVE MD simulations — deriving conservative forces F = −∇_r E (as in NequIP/MACE/eSEN) fixes energy drift identically."
            />
          ),
          notes: (
            <p>
              Great synthesis closing Chapter 7: from Klein’s symmetry blueprint and DeepSets through MPNNs, Graph Transformers, over-smoothing/over-squashing curvature, 1-WL/GIN, and finally exact E(3)/SE(3) quantum &amp; biomolecular architectures!
            </p>
          ),
        },
      ],
    },
  ],
};
