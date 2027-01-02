import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function InnerProductGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometric interpretation of inner product, angle cosine, orthogonal right triangle Pythagorean theorem, and Cauchy-Schwarz projection bound"
    >
      <defs>
        <marker id="ip-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ip-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ip-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="ip-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Panel 1: Acute vs Obtuse Angle */}
      <rect x="14" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="140" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Dot Product &amp; Angle Sign
      </text>
      <circle cx="96" cy="126" r="3.8" fill="var(--text)" />
      <line x1="96" y1="126" x2="210" y2="126" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#ip-arr-acc)" />
      <text x="216" y="130" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">x</text>
      <line x1="96" y1="126" x2="176" y2="66" stroke="var(--teal)" strokeWidth="2.4" markerEnd="url(#ip-arr-teal)" />
      <text x="182" y="68" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">y</text>
      <line x1="96" y1="126" x2="46" y2="76" stroke="var(--warn)" strokeWidth="2.1" strokeDasharray="4 2" markerEnd="url(#ip-arr-warn)" />
      <text x="34" y="72" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">z</text>
      <path d="M 124 126 A 28 28 0 0 0 118 109" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" />
      <text x="132" y="116" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">θ</text>
      <text x="140" y="160" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        xᵀy &gt; 0 (θ &lt; 90°, aligned)
      </text>
      <text x="140" y="178" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        xᵀz &lt; 0 (θ &gt; 90°, opposed)
      </text>

      {/* Panel 2: Orthogonality & Pythagoras */}
      <rect x="284" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. Orthogonality (xᵀy = 0)
      </text>
      <line x1="334" y1="138" x2="468" y2="138" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#ip-arr-acc)" />
      <text x="401" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">x</text>
      <line x1="334" y1="138" x2="334" y2="62" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#ip-arr-ok)" />
      <text x="320" y="100" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">y</text>
      <line x1="334" y1="62" x2="468" y2="138" stroke="var(--purple)" strokeWidth="2.1" strokeDasharray="4 2" />
      <text x="424" y="92" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">x − y</text>
      {/* Right-angle square */}
      <polyline points="334,124 348,124 348,138" fill="none" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="176" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ||x + y||₂² = ||x||₂² + ||y||₂²
      </text>

      {/* Panel 3: Cauchy-Schwarz Bound */}
      <rect x="554" y="10" width="252" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="680" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        3. Cauchy–Schwarz &amp; Cosine
      </text>
      <rect x="572" y="54" width="216" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="680" y="73" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        |xᵀy| ≤ ||x||₂ · ||y||₂
      </text>
      <text x="680" y="89" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Equality iff y = c·x (collinear)
      </text>

      <rect x="572" y="110" width="216" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="680" y="129" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        cos θ = (xᵀy) / (||x||₂ ||y||₂)
      </text>
      <text x="680" y="145" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |cos θ| ≤ 1 defines angle!
      </text>

      <text x="680" y="178" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Drives Triangle Ineq. &amp; attention
      </text>
    </svg>
  );
}

function OrthogonalComplementsSplitSvg() {
  return (
    <svg
      viewBox="0 0 820 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Orthogonal complement splits of domain R^n into Row Space perpendicular to Nullspace and codomain R^m into Column Space perpendicular to Left Nullspace"
    >
      <defs>
        <marker id="oc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="oc-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Domain R^n */}
      <rect x="14" y="10" width="336" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="182" y="32" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Domain ℝⁿ = C(Aᵀ) ⊕⊥ N(A)
      </text>

      {/* Orthogonal planes illustration */}
      <polygon points="50,152 190,152 224,116 84,116" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="228" y="128" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Row Space C(Aᵀ)
      </text>
      <line x1="132" y1="134" x2="132" y2="56" stroke="var(--purple)" strokeWidth="2.4" />
      <text x="142" y="68" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Nullspace N(A)
      </text>
      <polyline points="132,122 144,122 144,134" fill="none" stroke="var(--text)" strokeWidth="1.4" />

      {/* Vector x = x_row + x_null */}
      <circle cx="132" cy="134" r="3.5" fill="var(--text)" />
      <line x1="132" y1="134" x2="196" y2="134" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#oc-arr-ok)" />
      <text x="172" y="147" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">x_row</text>
      <line x1="132" y1="134" x2="196" y2="74" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#oc-arr-acc)" />
      <text x="204" y="78" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x = x_row + x_null
      </text>
      <line x1="196" y1="134" x2="196" y2="78" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="3 2" />

      <rect x="28" y="170" width="308" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="182" y="190" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ||x||₂² = ||x_row||₂² + ||x_null||₂²
      </text>
      <text x="182" y="207" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        x_row is the unique minimum-norm solution to Ax = b
      </text>

      {/* Arrow A */}
      <line x1="356" y1="108" x2="464" y2="108" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#oc-arr-ok)" />
      <rect x="358" y="76" width="104" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="91" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ax = Ax_row
      </text>
      <text x="410" y="126" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ax_null = 0
      </text>

      {/* Right: Codomain R^m */}
      <rect x="470" y="10" width="336" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="638" y="32" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Codomain ℝᵐ = C(A) ⊕⊥ N(Aᵀ)
      </text>

      <polygon points="504,152 644,152 678,116 538,116" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="682" y="128" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Col Space C(A)
      </text>
      <line x1="586" y1="134" x2="586" y2="56" stroke="var(--warn)" strokeWidth="2.4" />
      <text x="596" y="68" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Left Null N(Aᵀ)
      </text>
      <polyline points="586,122 598,122 598,134" fill="none" stroke="var(--text)" strokeWidth="1.4" />

      <circle cx="586" cy="134" r="3.5" fill="var(--text)" />
      <line x1="586" y1="134" x2="646" y2="134" stroke="var(--accent)" strokeWidth="2.3" markerEnd="url(#oc-arr-acc)" />
      <text x="622" y="147" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">p = A x̂</text>
      <line x1="586" y1="134" x2="646" y2="74" stroke="var(--text)" strokeWidth="2.2" />
      <text x="654" y="78" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        b = p + e
      </text>
      <line x1="646" y1="134" x2="646" y2="78" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x="654" y="106" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        e ∈ N(Aᵀ)
      </text>

      <rect x="484" y="170" width="308" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="638" y="190" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dim V + dim V⊥ = dim ambient space
      </text>
      <text x="638" y="207" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        (V⊥)⊥ = V; p ∈ C(A) and e = b − p ∈ N(Aᵀ)
      </text>
    </svg>
  );
}

function ProjectionGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometric diagram of orthogonal projection p = Pb onto subspace C(A) with perpendicular residual error e = b - p in Left Nullspace N(A^T)"
    >
      <defs>
        <marker id="prj-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="prj-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="prj-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: 3D-like Subspace Projection */}
      <rect x="14" y="10" width="440" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Orthogonal Projection P : ℝᵐ → C(A)
      </text>
      <text x="30" y="48" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Closest point p = A x̂ ∈ C(A) to target b satisfies Aᵀ(b − A x̂) = 0
      </text>

      {/* Subspace Plane C(A) */}
      <polygon points="54,186 350,186 418,128 122,128" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="356" y="152" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Subspace C(A)
      </text>

      {/* Origin (142, 162) */}
      <circle cx="142" cy="162" r="4" fill="var(--text)" />
      <text x="130" y="176" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0</text>

      {/* b vector */}
      <line x1="142" y1="162" x2="294" y2="70" stroke="var(--accent)" strokeWidth="2.6" markerEnd="url(#prj-arr-acc)" />
      <text x="302" y="74" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b</text>

      {/* p = Pb vector */}
      <line x1="142" y1="162" x2="294" y2="162" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#prj-arr-ok)" />
      <text x="218" y="177" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        p = P b = A x̂
      </text>

      {/* e = b - p vector */}
      <line x1="294" y1="162" x2="294" y2="76" stroke="var(--warn)" strokeWidth="2.3" strokeDasharray="4 2" markerEnd="url(#prj-arr-warn)" />
      <text x="306" y="114" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        e = (I − P) b
      </text>
      <text x="306" y="128" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        e ∈ N(Aᵀ)
      </text>

      {/* Right angle mark */}
      <polyline points="280,162 280,148 294,148" fill="none" stroke="var(--warn)" strokeWidth="1.6" />

      {/* Right: Algebraic Formula Box */}
      <rect x="470" y="10" width="336" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="486" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        From 1D Line to k-D Subspace
      </text>

      <rect x="486" y="46" width="304" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="498" y="65" fontSize="10" fontWeight="700" fill="var(--accent)">
        1D Projection onto Span &#123;a&#125; (Rank 1):
      </text>
      <text x="498" y="84" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        p = [(aᵀb) / (aᵀa)] a = P b
      </text>
      <text x="498" y="102" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P = (a aᵀ) / (aᵀa)   (outer product!)
      </text>

      <rect x="486" y="126" width="304" height="76" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="498" y="145" fontSize="10" fontWeight="700" fill="var(--ok)">
        General Subspace C(A) (Full Col Rank):
      </text>
      <text x="498" y="164" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        AᵀA x̂ = Aᵀb  ⇒  x̂ = (AᵀA)⁻¹ Aᵀb
      </text>
      <text x="498" y="184" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P = A (AᵀA)⁻¹ Aᵀ   (if A=Q: P = QQᵀ)
      </text>
    </svg>
  );
}

export const innerProductsProjectionsTopic: Topic = {
  id: 'inner-products-and-projections',
  number: '3.1',
  title: 'Inner Products, Orthogonal Complements & Projection Matrices',
  summary:
    'Euclidean inner products, Cauchy–Schwarz, orthogonal complements across the Four Fundamental Subspaces, orthonormal bases QᵀQ = I, and orthogonal projection matrices P = A(AᵀA)⁻¹Aᵀ.',
  status: 'ready',
  sections: [
    {
      id: 'orthogonal-subspaces-complements',
      number: '3.1.1',
      title: 'Inner Products, Angles & Orthogonal Subspaces',
      depth: 'concept',
      summary:
        'Connect algebraic dot products to Euclidean length, angles, Cauchy–Schwarz, orthogonal complements V⊥ across the Four Fundamental Subspaces, and length-preserving orthonormal bases.',
      prerequisites: ['Chapter 2 (linalg-01-spaces: Four Fundamental Subspaces, Rank–Nullity, PA = LU)'],
      terms: [
        'Inner Product',
        'Euclidean (L₂) Norm',
        'Cauchy–Schwarz Inequality',
        'Orthogonal Complement',
        'Orthonormal Matrix',
      ],
      slides: [
        {
          id: 'inner-products-norms-angles',
          title: 'Inner Products, Euclidean (L₂) Norms & Orthogonal Vectors',
          subtitle: 'Turning vector coordinates into lengths, angles, and right-triangle energy conservation',
          tag: 'Concept · Inner Product Geometry',
          fragments: 2,
          takeaway:
            'The Euclidean inner product xᵀy induces norm ||x||₂ = √(xᵀx), angle cos θ = xᵀy / (||x||₂||y||₂), and Pythagoras ||x + y||₂² = ||x||₂² + ||y||₂² iff x ⊥ y.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <InnerProductGeometrySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Inner Product &amp; Cauchy–Schwarz Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\mathbb{R}^n" />, <MathFormula tex="x^T y = \sum_{i=1}^n x_i y_i" /> and{' '}
                      <MathFormula tex="\|x\|_2 = \sqrt{x^T x}" />. Since{' '}
                      <MathFormula tex="\|x - t y\|_2^2 \ge 0" /> for every scalar <MathFormula tex="t" />, its
                      discriminant forces <MathFormula tex="|x^T y| \le \|x\|_2 \|y\|_2" />, defining{' '}
                      <MathFormula tex="\cos\theta \in [-1, 1]" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Orthogonality = Zero Cross-Term
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Expanding <MathFormula tex="\|x + y\|_2^2 = \|x\|_2^2 + 2 x^T y + \|y\|_2^2" /> shows
                      orthogonal vectors (<MathFormula tex="x^T y = 0" />, written <MathFormula tex="x \perp y" />)
                      decouple total squared energy cleanly with zero cross-term interference.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div
                className="panel-box"
                style={{
                  background: 'var(--bg-subtle)',
                  padding: '0.55rem 0.85rem',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Quick Worked Example (2D):</strong> Let{' '}
                <MathFormula tex="x = [3, 4]^T" /> and <MathFormula tex="y = [4, -3]^T" />. Lengths:{' '}
                <MathFormula tex="\|x\|_2 = \|y\|_2 = \sqrt{3^2+4^2} = 5" />. Dot product:{' '}
                <MathFormula tex="x^T y = 12 - 12 = 0" /> (<MathFormula tex="\cos\theta = 0 \Rightarrow 90^\circ" />
                , perpendicular). Pythagoras check:{' '}
                <MathFormula tex="\|x+y\|_2^2 = \|[7,1]^T\|_2^2 = 50 = 25 + 25" />.
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the inner-product geometry diagram above with a quick hand-traceable{' '}
                <MathFormula tex="2\text{D}" /> example: take <MathFormula tex="x = [3, 4]^T" /> and{' '}
                <MathFormula tex="y = [4, -3]^T" />.
              </p>
              <ul>
                <li>
                  <strong>Lengths &amp; Dot Product:</strong>{' '}
                  <MathFormula tex="\|x\|_2 = \sqrt{3^2 + 4^2} = 5" />,{' '}
                  <MathFormula tex="\|y\|_2 = \sqrt{4^2 + (-3)^2} = 5" />, and{' '}
                  <MathFormula tex="x^T y = 3(4) + 4(-3) = 12 - 12 = 0" />—so <MathFormula tex="\cos\theta = 0" />{' '}
                  (<MathFormula tex="\theta = 90^\circ" />, perpendicular!). Check Pythagoras:{' '}
                  <MathFormula tex="\|x+y\|_2^2 = \|[7, 1]^T\|_2^2 = 50 = 25 + 25 = \|x\|_2^2 + \|y\|_2^2" /> ✓.
                </li>
                <li>
                  <strong>Linear Independence Shortcut:</strong> Any set of nonzero pairwise orthogonal vectors (
                  <MathFormula tex="v_i^T v_j = 0" /> for <MathFormula tex="i \neq j" />) is automatically linearly
                  independent! Why? Dotting <MathFormula tex="\sum c_j v_j = 0" /> with <MathFormula tex="v_i" /> yields{' '}
                  <MathFormula tex="c_i (v_i^T v_i) = 0 \implies c_i = 0" />.
                </li>
                <li>
                  <strong>Transformer Cosine &amp; Attention Bridge:</strong> Query–key dot products{' '}
                  <MathFormula tex="q^T k / \sqrt{d_k}" /> and embedding cosine similarities directly measure inner
                  products; dividing by <MathFormula tex="\sqrt{d_k}" /> keeps variance <MathFormula tex="\mathcal{O}(1)" />{' '}
                  when <MathFormula tex="q, k" /> have unit-variance coordinates.
                </li>
              </ul>
              <Callout kind="invariant" title="Weighted &amp; Matrix Inner Products">
                Any symmetric positive definite matrix <MathFormula tex="M \succ 0" /> defines a valid inner product{' '}
                <MathFormula tex="\langle x, y\rangle_M = x^T M y" /> (weighted least squares and Mahalanobis distance
                in statistics).
              </Callout>
            </>
          ),
          terms: ['Inner Product', 'Euclidean (L₂) Norm', 'Cauchy–Schwarz Inequality'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Ch. 4: Orthogonality)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
            {
              label: 'Linear Algebra Done Right (4th ed., Ch. 6: Inner Product Spaces)',
              authors: 'Axler, S.',
              venue: 'Springer Undergraduate Texts in Mathematics',
              year: 2024,
            },
          ],
        },
        {
          id: 'orthogonal-complements-four-subspaces',
          title: 'Orthogonal Complements in the Four Fundamental Subspaces',
          subtitle: 'Proving C(Aᵀ) ⊥ N(A) in ℝⁿ and C(A) ⊥ N(Aᵀ) in ℝᵐ — splitting every vector uniquely',
          tag: 'Concept · Fundamental Theorem',
          fragments: 3,
          takeaway:
            'Every vector x ∈ ℝⁿ splits uniquely into x = x_row + x_null with x_row ∈ C(Aᵀ) ⊥ x_null ∈ N(A), and A maps C(Aᵀ) bijectively onto C(A) ⊥ N(Aᵀ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <OrthogonalComplementsSplitSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Domain Split: C(Aᵀ) ⊥ N(A)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="Ax = 0" /> literally states that every row <MathFormula tex="r_i^T" /> of{' '}
                      <MathFormula tex="A" /> satisfies <MathFormula tex="r_i^T x = 0" />. Hence{' '}
                      <MathFormula tex="x \in \mathcal{N}(A)" /> iff <MathFormula tex="x \perp \mathcal{C}(A^T)" />,
                      so <MathFormula tex="\mathcal{N}(A) = \mathcal{C}(A^T)^\perp" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. Codomain Split: C(A) ⊥ N(Aᵀ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Replacing <MathFormula tex="A" /> by <MathFormula tex="A^T" /> gives{' '}
                      <MathFormula tex="\mathcal{N}(A^T) = \mathcal{C}(A)^\perp" />. For any{' '}
                      <MathFormula tex="y \in \mathcal{N}(A^T)" /> and <MathFormula tex="Ax \in \mathcal{C}(A)" />,{' '}
                      <MathFormula tex="y^T(Ax) = (A^T y)^T x = 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Minimum-Norm Solution
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="Ax = b" /> has infinitely many solutions{' '}
                      <MathFormula tex="x_{\text{row}} + x_{\text{null}}" />, Pythagoras gives{' '}
                      <MathFormula tex="\|x\|_2^2 = \|x_{\text{row}}\|_2^2 + \|x_{\text{null}}\|_2^2" />: choosing{' '}
                      <MathFormula tex="x_{\text{null}} = 0" /> yields the unique shortest solution!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the upgrade from Chapter 2: Rank–Nullity told us the <em>dimensions</em> satisfy{' '}
                <MathFormula tex="r + (n - r) = n" /> and <MathFormula tex="r + (m - r) = m" />. Orthogonality tells us
                the two subspaces in each pair are not merely disjoint at <MathFormula tex="\{0\}" />—they meet at{' '}
                <strong>90°</strong> as exact <strong>orthogonal complements</strong>:
              </p>
              <ul>
                <li>
                  <strong>Double Complement Law:</strong> For any finite-dimensional subspace <MathFormula tex="V \subseteq \mathbb{R}^n" />,{' '}
                  <MathFormula tex="(V^\perp)^\perp = V" /> and <MathFormula tex="\dim V + \dim V^\perp = n" />. Thus{' '}
                  <MathFormula tex="\mathcal{C}(A) = \mathcal{N}(A^T)^\perp" /> gives an alternative solvability test:{' '}
                  <MathFormula tex="b \in \mathcal{C}(A) \iff y^T b = 0\;\forall y \in \mathcal{N}(A^T)" /> (Fredholm
                  Alternative!).
                </li>
                <li>
                  <strong>Gradient Descent &amp; Minimum-Norm Bias:</strong> Initializing Gradient Descent at{' '}
                  <MathFormula tex="x_0 = 0" /> on an underdetermined linear model{' '}
                  <MathFormula tex="\min \|Ax - b\|_2^2" /> keeps every iterate <MathFormula tex="x_t" /> inside{' '}
                  <MathFormula tex="\mathcal{C}(A^T)" /> (because <MathFormula tex="\nabla_x = 2A^T(Ax - b) \in \mathcal{C}(A^T)" />),
                  converging directly to the minimum-norm <MathFormula tex="x_{\text{row}}" />!
                </li>
              </ul>
            </>
          ),
          terms: ['Orthogonal Complement', 'Fredholm Alternative'],
          references: [
            {
              label: 'The Fundamental Theorem of Linear Algebra',
              authors: 'Strang, G.',
              venue: 'The American Mathematical Monthly, 100(9), pp. 848–855',
              year: 1993,
            },
            {
              label: 'Introduction to Linear Algebra (6th ed., Sec. 4.1: Orthogonality of the Four Subspaces)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'orthonormal-bases-orthogonal-matrices',
          title: 'Orthonormal Bases (QᵀQ = I) & Orthogonal Matrices in O(n)',
          subtitle: 'Why orthonormal columns turn basis inversion into a simple transpose and guarantee condition number 1',
          tag: 'Concept · Energy Preservation',
          fragments: 2,
          takeaway:
            'A matrix Q ∈ ℝ^{m×n} with orthonormal columns satisfies QᵀQ = Iₙ, preserves Euclidean lengths (||Qx||₂ = ||x||₂) and angles, and recovers coordinates instantly via c = Qᵀx.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Why Orthonormal Matrix Q Preserves Energy, Angles & Coordinates"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Orthonormal Column Condition (QᵀQ = Iₙ)',
                    tex: '(Q^T Q)_{ij} = q_i^T q_j = \\delta_{ij} = \\begin{cases} 1 & i = j \\\\ 0 & i \\neq j \\end{cases} \\implies Q^T Q = I_n',
                    note: 'Works for tall matrices Q ∈ ℝ^{m×n} (m ≥ n): Qᵀ is a left inverse of Q.',
                  },
                  {
                    label: 'Isometry: Length & Inner-Product Preservation',
                    tex: '\\langle Qx, Qy \\rangle = (Qx)^T (Qy) = x^T (Q^T Q) y = x^T y \\implies \\|Qx\\|_2 = \\|x\\|_2',
                    note: 'Multiplying by Q neither stretches nor shrinks any vector—so κ₂(Q) = 1!',
                  },
                  {
                    label: 'Instant Coordinate Expansion (Parseval)',
                    tex: 'x = \\sum_{i=1}^n c_i q_i = Q c \\implies Q^T x = (Q^T Q) c = c \\implies c_i = q_i^T x',
                    note: 'No Gaussian elimination! Each coordinate is just one dot product qᵢᵀx.',
                  },
                  {
                    label: 'Square Case: Orthogonal Group O(n) (m = n)',
                    tex: 'Q \\in \\mathbb{R}^{n\\times n} \\implies Q^T Q = Q Q^T = I_n \\implies Q^{-1} = Q^T, \\; \\det(Q) = \\pm 1',
                    note: 'Rigid rotations (det = +1) and reflections (det = -1) preserve geometry and floating-point precision.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Tall Q (m &gt; n): QᵀQ = Iₙ vs. QQᵀ ≠ Iₘ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Careful! When <MathFormula tex="m &gt; n" />, <MathFormula tex="Q^T Q = I_n" /> holds, but{' '}
                      <MathFormula tex="Q Q^T" /> has rank <MathFormula tex="n &lt; m" /> so it <em>cannot</em> equal{' '}
                      <MathFormula tex="I_m" />. Instead, <MathFormula tex="Q Q^T" /> is the{' '}
                      <strong>orthogonal projector</strong> onto <MathFormula tex="\mathcal{C}(Q)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Numerical Algorithms Love Q
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Unlike Gaussian elimination multipliers in <MathFormula tex="L" /> (which can amplify rounding
                      errors if pivots are tiny), multiplying by an orthogonal matrix <MathFormula tex="Q" /> never
                      amplifies Euclidean norm error: <MathFormula tex="\|Q \delta\|_2 = \|\delta\|_2" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the derivation above slowly—it explains why orthonormal columns are the gold standard of
                both geometry and numerical computing. First, notice the slight naming quirk: vectors{' '}
                <MathFormula tex="q_1, \dots, q_n" /> with unit length (<MathFormula tex="\|q_i\|_2 = 1" />) and{' '}
                <MathFormula tex="q_i^T q_j = 0" /> are called <strong>orthonormal</strong>, while a <em>square</em>{' '}
                matrix <MathFormula tex="Q \in \mathbb{R}^{n\times n}" /> with orthonormal columns is called an{' '}
                <strong>orthogonal matrix</strong> (forming the Orthogonal Group <MathFormula tex="O(n)" />, or{' '}
                <MathFormula tex="SO(n)" /> for pure rotations with <MathFormula tex="\det Q = +1" />).
              </p>
              <p>
                As a tiny check, take the <MathFormula tex="45^\circ" /> basis{' '}
                <MathFormula tex="Q = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 &amp; 1 \\ 1 &amp; -1 \end{bmatrix}" />:
                the vector <MathFormula tex="x = [3, 1]^T" /> has coordinates{' '}
                <MathFormula tex="c = Q^T x = \frac{1}{\sqrt{2}}[4, 2]^T" />, and squared length is preserved exactly:{' '}
                <MathFormula tex="\|c\|_2^2 = \frac{16 + 4}{2} = 10 = 3^2 + 1^2 = \|x\|_2^2" />. No inverse, no
                elimination, and zero rounding amplification!
              </p>
              <Callout kind="pitfall" title="Do Not Confuse Tall QᵀQ = Iₙ with Square QQᵀ = Iₘ">
                Always check dimensions before simplifying <MathFormula tex="Q Q^T" /> to <MathFormula tex="I" />. Only
                when <MathFormula tex="Q" /> is square (<MathFormula tex="m = n" />) is <MathFormula tex="Q^T" /> a
                two-sided inverse!
              </Callout>
            </>
          ),
          terms: ['Orthonormal Matrix', 'Orthogonal Group O(n)'],
          references: [
            {
              label: 'Matrix Computations (4th ed., Ch. 2.5: Orthogonal Matrices)',
              authors: 'Golub, G. H., & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'check-orthogonal-complements-min-norm',
          title: 'Diagnostic Check: Orthogonal Complements & Minimum-Norm Solutions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'In Ax = b, shifting a solution by any z ∈ N(A) leaves Ax unchanged while strictly increasing ||x||₂² by ||z||₂² whenever x ∈ C(Aᵀ).',
          visual: (
            <CheckQuestion
              scenario="A 2 × 4 matrix A has Row Space C(Aᵀ) spanned by orthonormal vectors q₁ = [1/2, 1/2, 1/2, 1/2]ᵀ and q₂ = [1/2, −1/2, 1/2, −1/2]ᵀ. Vector x₀ = 4 q₁ + 2 q₂ satisfies Ax₀ = b, and z = [1, 0, −1, 0]ᵀ satisfies Az = 0."
              prompt="What is dim N(A), and what is the Euclidean norm ||x₀ + 3z||₂?"
              options={[
                {
                  id: 'a',
                  label: 'dim N(A) = 2, and ||x₀ + 3z||₂ = √(20 + 18) = √38',
                  detail: 'Since x₀ ∈ C(Aᵀ) and z ∈ N(A), x₀ᵀz = 0, so ||x₀||₂² = 4² + 2² = 20 and ||3z||₂² = 9·2 = 18.',
                },
                {
                  id: 'b',
                  label: 'dim N(A) = 2, and ||x₀ + 3z||₂ = √20 = 2√5',
                  detail: 'Adding a nullspace vector does not change Ax, so it preserves the vector norm.',
                },
                {
                  id: 'c',
                  label: 'dim N(A) = 1, and ||x₀ + 3z||₂ = 4 + 2 + 3√2',
                  detail: 'Nullity is m − r = 1 and norms add linearly across subspaces.',
                },
                {
                  id: 'd',
                  label: 'dim N(A) = 2, and ||x₀ + 3z||₂ = √(20 − 18) = √2',
                  detail: 'The nullspace component cancels part of x₀ to make a shorter solution.',
                },
              ]}
              correctId="a"
              explanation="Because C(Aᵀ) has dimension r = 2 inside ℝ⁴, its orthogonal complement N(A) has dimension 4 − 2 = 2. Since q₁, q₂ are orthonormal, ||x₀||₂² = 4² + 2² = 20. Because x₀ ∈ C(Aᵀ) and 3z ∈ N(A) are orthogonal (check: q₁ᵀz = 0, q₂ᵀz = 0), Pythagoras applies: ||x₀ + 3z||₂² = ||x₀||₂² + ||3z||₂² = 20 + 9(1² + 1²) = 38. Every nonzero nullspace shift strictly lengthens x₀!"
            />
          ),
          notes: (
            <>
              <p>
                Walk through the numbers in <strong>Option A</strong> to see why Pythagoras proves minimum-norm
                uniqueness immediately:
              </p>
              <ul>
                <li>
                  <strong>Dimensions:</strong> <MathFormula tex="\mathcal{C}(A^T)" /> has dimension 2 inside{' '}
                  <MathFormula tex="\mathbb{R}^4" />, so <MathFormula tex="\dim \mathcal{N}(A) = 4 - 2 = 2" />{' '}
                  (eliminating Option C).
                </li>
                <li>
                  <strong>Check Orthogonality:</strong> Compute <MathFormula tex="q_1^T z = \frac{1}{2}(1 + 0 - 1 + 0) = 0" />{' '}
                  and <MathFormula tex="q_2^T z = \frac{1}{2}(1 + 0 - 1 + 0) = 0" />! So{' '}
                  <MathFormula tex="x_0 \perp 3z" />, meaning the cross-term vanishes and{' '}
                  <MathFormula tex="\|x_0 + 3z\|_2^2 = \|x_0\|_2^2 + \|3z\|_2^2 = (4^2 + 2^2) + 9(1^2 + 1^2) = 20 + 18 = 38" />.
                </li>
                <li>
                  <strong>Why B and D fail:</strong> Every nonzero nullspace shift <MathFormula tex="x_{\text{null}}" />{' '}
                  <em>strictly increases</em> squared length—it can never leave it unchanged (B) or cancel part of{' '}
                  <MathFormula tex="x_0" /> (D).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'projection-matrices-normal-geometry',
      number: '3.1.2',
      title: 'Orthogonal Projection Matrices & Subspace Decomposition',
      depth: 'mechanism',
      summary:
        'Derive P = A(AᵀA)⁻¹Aᵀ from orthogonality of the error e = b − A x̂, prove P² = P and Pᵀ = P invariants, simplify P = QQᵀ for orthonormal bases, and contrast oblique projectors.',
      prerequisites: ['Section 3.1.1 (Orthogonal Complements & Orthonormal Bases)'],
      terms: [
        'Projection Matrix',
        'Idempotent Matrix',
        'Normal Equations',
        'Oblique Projector',
      ],
      slides: [
        {
          id: 'projection-onto-subspace-derivation',
          title: 'Projecting onto a Line & General Subspace: P = A(AᵀA)⁻¹Aᵀ',
          subtitle: 'Choosing x̂ so the residual vector e = b − Ax̂ meets C(A) at an exact 90° angle',
          tag: 'Mechanism · Projection Operator',
          fragments: 3,
          takeaway:
            'For full-column-rank A ∈ ℝ^{m×n}, enforcing Aᵀ(b − Ax̂) = 0 yields x̂ = (AᵀA)⁻¹Aᵀb and orthogonal projection p = Pb where P = A(AᵀA)⁻¹Aᵀ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ProjectionGeometrySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Rank-1 Line Projector
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Projecting <MathFormula tex="b" /> onto <MathFormula tex="\operatorname{Span}(a)" /> solves{' '}
                      <MathFormula tex="a^T(b - \hat{x}a) = 0 \implies \hat{x} = \frac{a^T b}{a^T a}" />. Rewriting{' '}
                      <MathFormula tex="p = a \hat{x} = \left(\frac{a a^T}{a^T a}\right) b" /> isolates the{' '}
                      <strong>outer-product</strong> projector <MathFormula tex="P" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why AᵀA Is Invertible
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="A \in \mathbb{R}^{m\times n}" /> has linearly independent columns (
                      <MathFormula tex="\mathcal{N}(A) = \{0\}" />), then{' '}
                      <MathFormula tex="A^T A x = 0 \implies x^T A^T A x = \|Ax\|_2^2 = 0 \implies Ax = 0 \implies x = 0" />.
                      Thus <MathFormula tex="A^T A" /> is symmetric positive definite and invertible!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Residual Projector I − P
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Since <MathFormula tex="b = Pb + (I - P)b" /> and <MathFormula tex="A^T e = 0" />,{' '}
                      <MathFormula tex="I - P" /> is the orthogonal projector onto{' '}
                      <MathFormula tex="\mathcal{C}(A)^\perp = \mathcal{N}(A^T)" />, with{' '}
                      <MathFormula tex="(Pb)^T (I - P)b = 0" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Picture the diagram above as dropping a straight-down shadow from <MathFormula tex="b" /> onto the green
                plane <MathFormula tex="\mathcal{C}(A)" />. The shadow lands at <MathFormula tex="p = A\hat{x}" />, and
                the vertical plumb-line connecting <MathFormula tex="p" /> back up to <MathFormula tex="b" /> is the
                residual error <MathFormula tex="e = b - p = (I - P)b" />. Making that plumb-line meet the plane at{' '}
                <MathFormula tex="90^\circ" /> (<MathFormula tex="A^T e = 0" />) guarantees <MathFormula tex="p" /> is
                the <em>unique closest point</em> to <MathFormula tex="b" />!
              </p>
              <p>
                Notice why <MathFormula tex="(A^T A)^{-1}" /> cannot be distributed as{' '}
                <MathFormula tex="A^{-1} (A^T)^{-1}" />: when <MathFormula tex="A" /> is rectangular (
                <MathFormula tex="m &gt; n" />), neither <MathFormula tex="A" /> nor <MathFormula tex="A^T" /> is square,
                so only the square <MathFormula tex="n \times n" /> Gram matrix <MathFormula tex="A^T A" /> has an
                inverse. (Test the 1D case with <MathFormula tex="a = [1, 1]^T" /> and <MathFormula tex="b = [2, 0]^T" />:
                <MathFormula tex="\hat{x} = \frac{2}{2} = 1" />, shadow <MathFormula tex="p = [1, 1]^T" />, error{' '}
                <MathFormula tex="e = [1, -1]^T" />, and indeed <MathFormula tex="a^T e = 1 - 1 = 0" />!)
              </p>
              <Callout kind="invariant" title="Never Invert AᵀA Explicitly in Code">
                The formula <MathFormula tex="P = A(A^T A)^{-1} A^T" /> is an algebraic blueprint, not an instruction
                to call <code>inv(A.T @ A)</code>. Section 3.2 replaces <MathFormula tex="(A^T A)^{-1}" /> with{' '}
                <MathFormula tex="A = QR" />, turning <MathFormula tex="P" /> into <MathFormula tex="Q Q^T" />!
              </Callout>
            </>
          ),
          terms: ['Projection Matrix', 'Normal Equations'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Sec. 4.2: Projections)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
            {
              label: 'Numerical Linear Algebra (Lecture 6: Projectors)',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'projection-algebraic-invariants',
          title: 'Algebraic Invariants of P: Symmetry (Pᵀ = P), Idempotence (P² = P) & QQᵀ',
          subtitle: 'Recognizing orthogonal projectors instantly from their spectrum {0, 1}, trace = rank, and orthonormal collapse',
          tag: 'Mechanism · Operator Anatomy',
          fragments: 2,
          takeaway:
            'A square matrix P is an orthogonal projector iff P² = P and Pᵀ = P; its eigenvalues are {0, 1}, its rank equals tr(P), and an orthonormal basis Q collapses P to QQᵀ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Comparing Four Projector Types on ℝᵐ (Rank r = dim C(A))"
                columns={['Property', 'Value / Formula', 'Geometric Meaning']}
                steps={[
                  {
                    label: 'General P = A(AᵀA)⁻¹Aᵀ',
                    summary: 'Symmetric (Pᵀ = P) and idempotent (P² = P): projecting twice changes nothing.',
                    status: 'ok',
                    state: {
                      Symmetry: 'Pᵀ = (A(AᵀA)⁻¹Aᵀ)ᵀ = P',
                      Idempotence: 'P² = A(AᵀA)⁻¹(AᵀA)(AᵀA)⁻¹Aᵀ = P',
                      Spectrum_and_Trace: 'λ ∈ {0, 1}; tr(P) = rank(P) = n',
                      Operator_Norm: '||P||₂ = 1 (non-expansive if n ≥ 1)',
                    },
                  },
                  {
                    label: 'Orthonormal P = QQᵀ',
                    summary: 'When columns of A are orthonormal (A = Q), AᵀA = Iₙ disappears completely!',
                    status: 'ok',
                    state: {
                      Symmetry: 'Pᵀ = (QQᵀ)ᵀ = QQᵀ = P',
                      Idempotence: 'P² = Q(QᵀQ)Qᵀ = Q Iₙ Qᵀ = QQᵀ',
                      Spectrum_and_Trace: 'tr(QQᵀ) = tr(QᵀQ) = tr(Iₙ) = n',
                      Operator_Norm: '||QQᵀ||₂ = 1; ∑ᵢ₌₁ⁿ qᵢ qᵢᵀ (sum of rank-1)',
                    },
                  },
                  {
                    label: 'Complement I − P',
                    summary: 'Projects every b onto the orthogonal complement N(Aᵀ) = C(A)⊥.',
                    status: 'normal',
                    state: {
                      Symmetry: '(I − P)ᵀ = I − Pᵀ = I − P',
                      Idempotence: '(I − P)² = I − 2P + P² = I − P',
                      Spectrum_and_Trace: 'tr(I − P) = m − n = dim N(Aᵀ)',
                      Operator_Norm: 'P(I − P) = P − P² = 0 (orthogonal ranges)',
                    },
                  },
                  {
                    label: 'Oblique P = U(VᵀU)⁻¹Vᵀ',
                    summary: 'Projects onto C(U) along C(V)⊥ when U ≠ V: idempotent (P² = P) but NOT symmetric!',
                    status: 'fault',
                    state: {
                      Symmetry: 'Pᵀ ≠ P (non-orthogonal residual!)',
                      Idempotence: 'P² = U(VᵀU)⁻¹(VᵀU)(VᵀU)⁻¹Vᵀ = P',
                      Spectrum_and_Trace: 'λ ∈ {0, 1}; tr(P) = rank(P)',
                      Operator_Norm: '||P||₂ = 1 / sin θ > 1 (amplifies error!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Orthogonal Projectors Never Amplify Norm
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By Pythagoras, <MathFormula tex="\|b\|_2^2 = \|Pb\|_2^2 + \|(I-P)b\|_2^2" />, forcing{' '}
                      <MathFormula tex="\|Pb\|_2 \le \|b\|_2" /> (<MathFormula tex="\|P\|_2 = 1" /> for any{' '}
                      <MathFormula tex="P \neq 0" />). Orthogonal projection is always the <em>closest</em> point in{' '}
                      <MathFormula tex="\mathcal{C}(A)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Oblique Projectors Amplify Error
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="P^2 = P" /> but <MathFormula tex="P^T \neq P" />, <MathFormula tex="P" />{' '}
                      slides parallel to a skewed angle <MathFormula tex="\theta" /> onto <MathFormula tex="\mathcal{C}(U)" />,
                      stretching norms by <MathFormula tex="1/\sin\theta \gg 1" /> when subspaces are nearly parallel!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all four rows of the table above and notice how each algebraic property has an immediate
                geometric meaning. Try checking them on the tiny rank-1 projector onto the line{' '}
                <MathFormula tex="a = [1, 1]^T" />:{' '}
                <MathFormula tex="P = \frac{a a^T}{a^T a} = \frac{1}{2}\begin{bmatrix} 1 &amp; 1 \\ 1 &amp; 1 \end{bmatrix}" />.
                Clearly <MathFormula tex="P^T = P" />, squaring gives <MathFormula tex="P^2 = P" /> (projecting a
                shadow a second time moves nothing!), and <MathFormula tex="\operatorname{tr}(P) = \frac{1}{2} + \frac{1}{2} = 1 = \operatorname{rank}(P)" />.
              </p>
              <ul>
                <li>
                  <strong>Trace = Rank (General Proof):</strong> By cyclic trace invariance,{' '}
                  <MathFormula tex="\operatorname{tr}(A(A^T A)^{-1} A^T) = \operatorname{tr}((A^T A)^{-1} A^T A) = \operatorname{tr}(I_n) = n" />.
                  This holds for ANY full-column-rank <MathFormula tex="A \in \mathbb{R}^{m\times n}" />!
                </li>
                <li>
                  <strong>Characterization Theorem:</strong> If <MathFormula tex="P^2 = P" /> and{' '}
                  <MathFormula tex="P^T = P" />, then for any <MathFormula tex="b" />,{' '}
                  <MathFormula tex="(Pb)^T (b - Pb) = b^T P^T (I - P) b = b^T (P - P^2) b = 0" />, proving{' '}
                  <MathFormula tex="P b \perp (I - P) b" />. Contrast that with Row 4 (oblique projectors): dropping
                  symmetry lets a projector stretch norms by <MathFormula tex="1/\sin\theta \gg 1" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Idempotent Matrix', 'Oblique Projector'],
          references: [
            {
              label: 'Numerical Linear Algebra (Lecture 6: Projectors)',
              authors: 'Trefethen, L. N., & Bau, D.',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'projection-rank-deficient-and-householder-preview',
          title: 'Edge Cases: Rank-Deficient Columns & Reflectors I − 2P',
          subtitle: 'What breaks when A has dependent columns, and how flipping the error sign turns projector P into unitary reflector H = I − 2P',
          tag: 'Mechanism · Edge Cases',
          fragments: 2,
          takeaway:
            'When columns of A are linearly dependent, AᵀA is singular and P must be built from an orthonormal basis Q of C(A); meanwhile, H = I − 2P mirrors vectors across C(A)⊥ with H² = I.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. Rank-Deficient A: Drop Redundant Columns First!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    If <MathFormula tex="\operatorname{rank}(A) = r &lt; n" />, then{' '}
                    <MathFormula tex="\mathcal{N}(A^T A) = \mathcal{N}(A) \neq \{0\}" />, so{' '}
                    <MathFormula tex="(A^T A)^{-1}" /> <strong>does not exist</strong>! However, the geometric
                    orthogonal projection onto <MathFormula tex="\mathcal{C}(A)" /> still exists and is unique: keep any
                    rank-<MathFormula tex="r" /> orthonormal basis <MathFormula tex="Q \in \mathbb{R}^{m\times r}" /> of{' '}
                    <MathFormula tex="\mathcal{C}(A)" /> (for example via Gram–Schmidt on <MathFormula tex="A" />’s{' '}
                    <MathFormula tex="r" /> independent pivot columns or column-pivoted QR, Topic 3.2), and set{' '}
                    <MathFormula tex="P = Q Q^T" />.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Projector P vs. Householder Reflector H = I − 2uuᵀ
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Subtracting <MathFormula tex="P = u u^T" /> (<MathFormula tex="\|u\|_2 = 1" />) once removes the{' '}
                    <MathFormula tex="u" />-component: <MathFormula tex="(I - u u^T)x \perp u" />. Subtracting it{' '}
                    <strong>twice</strong> (<MathFormula tex="H = I - 2 u u^T" />) reverses the{' '}
                    <MathFormula tex="u" />-component, giving a mirror reflection:{' '}
                    <MathFormula tex="H^T H = (I - 2uu^T)^2 = I - 4uu^T + 4u(u^T u)u^T = I" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the two cards above side by side: the left card handles what happens when columns of{' '}
                <MathFormula tex="A" /> repeat or depend on one another (drop redundant columns to form an orthonormal
                basis <MathFormula tex="Q" />, then set <MathFormula tex="P = QQ^T" />), and the right card shows how
                doubling the subtraction transforms a flat projector into a rigid mirror:
              </p>
              <ul>
                <li>
                  <MathFormula tex="P = u u^T" /> crushes the <MathFormula tex="u" />-direction to zero (eigenvalue{' '}
                  <MathFormula tex="0" /> along the orthogonal subspace, <MathFormula tex="1" /> along <MathFormula tex="u" />
                  —a singular rank-1 matrix).
                </li>
                <li>
                  <MathFormula tex="H = I - 2 u u^T" /> flips the <MathFormula tex="u" />-direction to{' '}
                  <MathFormula tex="-u" /> (eigenvalue <MathFormula tex="-1" /> along <MathFormula tex="u" />,{' '}
                  <MathFormula tex="+1" /> on <MathFormula tex="u^\perp" />—a full-rank orthogonal matrix with{' '}
                  <MathFormula tex="\det H = -1" /> and <MathFormula tex="\kappa_2(H) = 1" />!). Quick 2D check: with{' '}
                  <MathFormula tex="u = [1, 0]^T" />, <MathFormula tex="H = \operatorname{diag}(-1, 1)" /> mirrors
                  every point <MathFormula tex="[x_1, x_2]^T \mapsto [-x_1, x_2]^T" /> across the vertical axis with
                  identical length.
                </li>
              </ul>
              <Callout kind="production" title="Why Topic 3.2 Uses Reflections Instead of Projections">
                Projecting irreversibly destroys information along <MathFormula tex="u" /> (rank drops), whereas
                reflecting preserves all length and invertibility—making <MathFormula tex="H = I - 2 u u^T" /> the
                workhorse of LAPACK QR factorization.
              </Callout>
            </>
          ),
          terms: ['Householder Reflector', 'Rank-Deficient Projection'],
          references: [
            {
              label: 'Matrix Computations (4th ed., Ch. 5.1: Householder and Givens Transformations)',
              authors: 'Golub, G. H., & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'check-projection-matrix-properties',
          title: 'Diagnostic Check: Orthonormal Projector QQᵀ & Residual Geometry',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'For orthonormal Q ∈ ℝ^{4×2}, P = QQᵀ is a symmetric rank-2 projector with trace 2, eigenvalues {1, 1, 0, 0}, and (I − P)b orthogonal to Pb.',
          visual: (
            <CheckQuestion
              scenario="Let Q ∈ ℝ^{4×2} have orthonormal columns (QᵀQ = I₂), and define P = Q Qᵀ and E = I₄ − P."
              prompt="Which statement about P and E is TRUE for any target vector b ∈ ℝ⁴?"
              options={[
                {
                  id: 'a',
                  label: 'P = I₄ because QᵀQ = I₂, so Eb = 0 for all b ∈ ℝ⁴',
                  detail: 'Left-inverse QᵀQ = I implies right-inverse QQᵀ = I.',
                },
                {
                  id: 'b',
                  label: 'P has rank 2 and trace 4, while (Pb)ᵀ(Eb) = ||b||₂²',
                  detail: 'Trace sums the 4 diagonal entries of I₄ and Pb aligns with Eb.',
                },
                {
                  id: 'c',
                  label: 'rank(P) = tr(P) = 2, P² = P = Pᵀ, and (Pb)ᵀ(Eb) = 0 with ||Pb||₂² + ||Eb||₂² = ||b||₂²',
                  detail: 'P projects orthogonally onto the 2D subspace C(Q), while E projects onto the 2D complement N(Qᵀ).',
                },
                {
                  id: 'd',
                  label: 'P is invertible with eigenvalues {1, 1, −1, −1} and det(P) = 1',
                  detail: 'Projecting twice flips signs back, making P an orthogonal reflection.',
                },
              ]}
              correctId="c"
              explanation="Since Q ∈ ℝ^{4×2} has orthonormal columns, P = QQᵀ is symmetric (Pᵀ = P) and idempotent (P² = Q(QᵀQ)Qᵀ = QQᵀ = P), with tr(P) = tr(QᵀQ) = tr(I₂) = 2 = rank(P). Its eigenvalues are {1, 1, 0, 0}, so P is singular (not I₄ and not a reflection I − 2QQᵀ). Finally, (Pb)ᵀ(Eb) = bᵀPᵀ(I − P)b = bᵀ(P − P²)b = 0, so Pythagoras holds: ||Pb||₂² + ||Eb||₂² = ||b||₂²."
            />
          ),
          notes: (
            <>
              <p>
                Keep the exact matrix shapes straight—this single check eliminates almost every projection bug:
              </p>
              <ul>
                <li>
                  <strong>Why Option A is false:</strong> <MathFormula tex="Q^T Q" /> is{' '}
                  <MathFormula tex="(2\times 4)(4\times 2) = I_2" />, whereas <MathFormula tex="P = Q Q^T" /> is{' '}
                  <MathFormula tex="4 \times 4" /> with rank at most 2—it can never equal <MathFormula tex="I_4" />!
                </li>
                <li>
                  <strong>Why Option B is false:</strong> By cyclic trace,{' '}
                  <MathFormula tex="\operatorname{tr}(QQ^T) = \operatorname{tr}(Q^T Q) = \operatorname{tr}(I_2) = 2" />,
                  not 4!
                </li>
                <li>
                  <strong>Why Option D is false:</strong> Option D describes a <em>Householder reflection</em>{' '}
                  <MathFormula tex="I - 2QQ^T" /> (eigenvalues <MathFormula tex="\{-1, -1, +1, +1\}" />,{' '}
                  <MathFormula tex="\det = +1" />), which bounces vectors across a plane instead of flattening them onto
                  it like <MathFormula tex="P = QQ^T" /> (eigenvalues <MathFormula tex="\{1, 1, 0, 0\}" />).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
