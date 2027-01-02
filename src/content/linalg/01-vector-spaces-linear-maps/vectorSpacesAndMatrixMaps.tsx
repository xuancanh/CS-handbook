import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function SubspaceClosureSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a valid linear subspace passing through the origin versus non-subspaces that miss the origin or fail vector addition closure"
    >
      {/* Left: Valid Subspace */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="30" y="33" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        A. Valid Subspace: Line (Span &#123;u&#125;)
      </text>
      <text x="30" y="49" fontSize="10" fill="var(--text-muted)">
        Contains 0, closed under scaling c·u and addition u + v
      </text>

      {/* Axes */}
      <line x1="46" y1="136" x2="372" y2="136" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="176" y1="64" x2="176" y2="188" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Subspace line through origin (176, 136) */}
      <line x1="66" y1="178" x2="342" y2="72" stroke="var(--ok)" strokeWidth="2.8" />
      <circle cx="176" cy="136" r="4.5" fill="var(--ok)" />
      <text x="166" y="152" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0
      </text>
      <circle cx="246" cy="109" r="4.5" fill="var(--accent)" />
      <text x="248" y="99" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        u
      </text>
      <circle cx="316" cy="82" r="4.5" fill="var(--teal)" />
      <text x="318" y="74" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2u
      </text>

      <rect x="30" y="166" width="354" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="185" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ∀ α, β ∈ ℝ, ∀ u, v ∈ S : αu + βv ∈ S ✓
      </text>

      {/* Right: Non-Subspaces */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--danger)">
        B. Two Classic Non-Subspaces (Closure Fails!)
      </text>
      <text x="436" y="49" fontSize="10" fill="var(--text-muted)">
        Shifted affine lines miss 0; unions of axes fail addition
      </text>

      {/* Left mini-plot: affine shift */}
      <line x1="444" y1="138" x2="594" y2="138" stroke="var(--border-strong)" strokeWidth="1.1" />
      <line x1="482" y1="68" x2="482" y2="156" stroke="var(--border-strong)" strokeWidth="1.1" />
      <circle cx="482" cy="138" r="3.5" fill="var(--text-muted)" />
      <line x1="454" y1="74" x2="578" y2="150" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="5 3" />
      <text x="536" y="88" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        x₁ + x₂ = 1
      </text>
      <text x="519" y="166" textAnchor="middle" fontSize="9.2" fill="var(--danger)">
        0 ∉ S (affine!)
      </text>

      {/* Right mini-plot: union of axes */}
      <line x1="628" y1="138" x2="782" y2="138" stroke="var(--warn)" strokeWidth="2.6" />
      <line x1="670" y1="68" x2="670" y2="156" stroke="var(--warn)" strokeWidth="2.6" />
      <circle cx="722" cy="138" r="4" fill="var(--accent)" />
      <text x="722" y="151" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        e₁
      </text>
      <circle cx="670" cy="90" r="4" fill="var(--accent)" />
      <text x="656" y="93" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        e₂
      </text>
      <circle cx="722" cy="90" r="4.5" fill="var(--danger)" />
      <line x1="722" y1="138" x2="722" y2="96" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="670" y1="90" x2="716" y2="90" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="748" y="86" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        e₁+e₂ ∉ S
      </text>

      <rect x="436" y="172" width="354" height="24" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="613" y="188" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Missing 0 or escaping under u + v disqualifies a set ✗
      </text>
    </svg>
  );
}

function SpanBasisSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of linearly dependent spanning set, under-spanning set, and exact minimal basis in two dimensions"
    >
      <defs>
        <marker id="bas-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bas-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="bas-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Panel 1: Too few vectors (does not span R^2) */}
      <rect x="14" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="140" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        1. Independent, Incomplete (1 vec)
      </text>
      <line x1="42" y1="146" x2="236" y2="70" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="98" cy="124" r="3.8" fill="var(--text)" />
      <line x1="98" y1="124" x2="176" y2="93" stroke="var(--warn)" strokeWidth="2.5" markerEnd="url(#bas-arr-warn)" />
      <text x="142" y="88" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">v₁</text>
      <circle cx="192" cy="136" r="4.5" fill="var(--danger)" />
      <text x="192" y="152" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        b ∉ Span&#123;v₁&#125;
      </text>
      <text x="140" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Fails to span ℝ² (dim = 1 &lt; 2)
      </text>

      {/* Panel 2: Too many vectors (dependent) */}
      <rect x="284" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. Spans ℝ², Redundant (3 vecs)
      </text>
      <circle cx="348" cy="134" r="3.8" fill="var(--text)" />
      <line x1="348" y1="134" x2="438" y2="134" stroke="var(--accent)" strokeWidth="2.3" markerEnd="url(#bas-arr-acc)" />
      <text x="444" y="138" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">v₁</text>
      <line x1="348" y1="134" x2="368" y2="66" stroke="var(--accent)" strokeWidth="2.3" markerEnd="url(#bas-arr-acc)" />
      <text x="372" y="68" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">v₂</text>
      <line x1="348" y1="134" x2="454" y2="76" stroke="var(--purple)" strokeWidth="2.2" strokeDasharray="4 2" />
      <text x="458" y="79" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">v₃</text>
      <text x="410" y="160" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        v₃ = v₁ + v₂ ⇒ ∞ representations
      </text>
      <text x="410" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Linearly dependent (n = 3 &gt; 2)
      </text>

      {/* Panel 3: Exact Basis */}
      <rect x="554" y="10" width="252" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="680" y="32" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        3. Exact Basis (Independent + Spans)
      </text>
      <polygon points="616,138 704,138 730,78 642,78" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <circle cx="616" cy="138" r="3.8" fill="var(--text)" />
      <line x1="616" y1="138" x2="700" y2="138" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#bas-arr-ok)" />
      <text x="706" y="142" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">v₁</text>
      <line x1="616" y1="138" x2="640" y2="82" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#bas-arr-ok)" />
      <text x="644" y="74" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">v₂</text>
      <circle cx="728" cy="80" r="4.5" fill="var(--accent)" />
      <text x="738" y="84" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b</text>
      <text x="680" y="162" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unique (c₁, c₂): b = c₁v₁ + c₂v₂
      </text>
      <text x="680" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Minimal spanning = maximal indep.
      </text>
    </svg>
  );
}

function FourViewsMatmulSvg() {
  const panels = [
    {
      x: 14,
      y: 10,
      stroke: 'var(--accent)',
      fill: 'var(--accent-soft)',
      title: '1. Entry Dot Product (Row · Column)',
      formula: 'Cᵢⱼ = (row i of A) · (col j of B) = ∑ₖ Aᵢₖ Bₖⱼ',
      note: 'Scalar inner product per output cell; hides subspace structure',
    },
    {
      x: 416,
      y: 10,
      stroke: 'var(--ok)',
      fill: 'var(--ok-soft)',
      title: '2. Column View (Columns of A Combined)',
      formula: 'col j of AB = A bⱼ = ∑ₖ Bₖⱼ aₖ  ∈ C(A)',
      note: 'Output columns lie inside Column Space C(A) — core of Ax = b',
    },
    {
      x: 14,
      y: 118,
      stroke: 'var(--teal)',
      fill: 'var(--teal-soft)',
      title: '3. Row View (Rows of B Combined)',
      formula: 'row i of AB = aᵢᵀ B = ∑ₖ Aᵢₖ bₖᵀ  ∈ C(Bᵀ)',
      note: 'Output rows lie in Row Space of B; Gaussian elimination row-ops act on left',
    },
    {
      x: 416,
      y: 118,
      stroke: 'var(--purple)',
      fill: 'var(--purple-soft)',
      title: '4. Outer-Product Sum (Columns × Rows)',
      formula: 'AB = ∑ₖ₌₁ᵖ (col k of A)(row k of B) = ∑ₖ aₖ bₖᵀ',
      note: 'Sum of p rank-1 matrices! Drives BLAS GEMM & Low-Rank Adaptation (LoRA)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 224"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four algebraic and geometric decompositions of matrix multiplication AB: dot product, column combination, row combination, and sum of rank-1 outer products"
    >
      {panels.map((p) => (
        <g key={p.title}>
          <rect
            x={p.x}
            y={p.y}
            width="390"
            height="96"
            rx="10"
            fill="var(--bg-elevated)"
            stroke={p.stroke}
            strokeWidth="1.7"
          />
          <text x={p.x + 16} y={p.y + 24} fontSize="11.5" fontWeight="700" fill={p.stroke}>
            {p.title}
          </text>
          <rect
            x={p.x + 14}
            y={p.y + 34}
            width="362"
            height="28"
            rx="6"
            fill={p.fill}
            stroke="var(--border)"
          />
          <text
            x={p.x + 195}
            y={p.y + 52}
            textAnchor="middle"
            fontSize="10.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {p.formula}
          </text>
          <text x={p.x + 16} y={p.y + 80} fontSize="9.6" fill="var(--text-secondary)">
            {p.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const vectorSpacesAndMatrixMapsTopic: Topic = {
  id: 'vector-spaces-and-matrix-maps',
  number: '2.1',
  title: 'Vector Spaces, Basis & Matrix Multiplication Views',
  summary:
    'Formal vector space closure, linear independence, minimal bases and dimension invariance, plus decomposing matrix multiplication into column combinations and rank-1 outer products.',
  status: 'ready',
  sections: [
    {
      id: 'vector-spaces-basis-dimension',
      number: '2.1.1',
      title: 'Vector Spaces, Subspaces, Span & Basis',
      depth: 'concept',
      summary:
        'Verify subspace closure under linear combinations, separate span from linear independence, prove every basis of a space has equal dimension, and connect coordinates to linear maps.',
      prerequisites: ['Chapter 1 (linalg-05-gaussian-det): Linear systems Ax = b, RREF, and elimination basics'],
      terms: [
        'Vector Space',
        'Subspace',
        'Linear Combination',
        'Span',
        'Linear Independence',
        'Basis',
        'Dimension',
      ],
      slides: [
        {
          id: 'vector-spaces-and-subspace-closure',
          title: 'Vector Spaces & Subspaces: Closure Under Linear Combinations',
          subtitle: 'Why flat subspaces must pass through zero and stay closed under scaling and addition',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'A nonempty subset S of a vector space V is a subspace if and only if αu + βv ∈ S for all scalars α, β and vectors u, v ∈ S (forcing 0 ∈ S).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SubspaceClosureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. The Two-Rule Subspace Test
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>vector space</strong> <MathFormula tex="V" /> over <MathFormula tex="\mathbb{R}" /> is a
                      set of vectors obeying the 8 usual rules of addition and scaling. A <strong>subspace</strong>{' '}
                      <MathFormula tex="S \subseteq V" /> is a flat slice that stays <em>closed</em> (never leaves{' '}
                      <MathFormula tex="S" />) under <MathFormula tex="u + v \in S" /> and{' '}
                      <MathFormula tex="\alpha u \in S" />—which also forces <MathFormula tex="0 \in S" /> (set{' '}
                      <MathFormula tex="\alpha = 0" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      2. Beyond ℝⁿ: Functions &amp; Matrices
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Vectors need not be column arrays: degree-<MathFormula tex="\le d" /> polynomials{' '}
                      <MathFormula tex="\mathcal{P}_d" />, symmetric matrices{' '}
                      <MathFormula tex="\mathbb{S}^n = \{A : A^T = A\}" />, and solutions to homogeneous differential
                      equations <MathFormula tex="y'' + y = 0" /> are all genuine vector subspaces!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the two panels above before memorizing the axioms: Panel A draws a single line through the
                origin <MathFormula tex="(0,0)" />—pick <MathFormula tex="u = [2, 1]^T" /> and{' '}
                <MathFormula tex="2u = [4, 2]^T" />; any sum or scaling (<MathFormula tex="3u - u = [4, 2]^T" />)
                stays glued to that exact line. Panel B shows two sets that <em>fail</em>: the shifted line{' '}
                <MathFormula tex="x_1 + x_2 = 1" /> misses the origin (<MathFormula tex="0 + 0 \neq 1" />), and the
                union of axes contains <MathFormula tex="e_1 = [1, 0]^T" /> and <MathFormula tex="e_2 = [0, 1]^T" />{' '}
                yet loses their sum <MathFormula tex="e_1 + e_2 = [1, 1]^T" />!
              </p>
              <p>
                In systems and Machine Learning (ML), recognizing a <strong>linear subspace</strong> versus an{' '}
                <strong>affine set</strong> immediately tells us which algebraic tools apply:
              </p>
              <ul>
                <li>
                  <strong>Homogeneous constraints (<MathFormula tex="Ax = 0" />):</strong> Always define a subspace
                  (the nullspace / kernel <MathFormula tex="\mathcal{N}(A) = \ker(A)" />). If{' '}
                  <MathFormula tex="Ax_1 = 0" /> and <MathFormula tex="Ax_2 = 0" />, then{' '}
                  <MathFormula tex="A(\alpha x_1 + \beta x_2) = 0" />.
                </li>
                <li>
                  <strong>Inhomogeneous constraints (<MathFormula tex="Ax = b" />, <MathFormula tex="b \neq 0" />):</strong>{' '}
                  Define a shifted <em>affine</em> set, never a subspace, because <MathFormula tex="A(0) = 0 \neq b" />.
                </li>
                <li>
                  <strong>Low-rank matrices (<MathFormula tex="\operatorname{rank}(M) \le r" />):</strong>{' '}
                  <em>Not</em> a subspace for <MathFormula tex="r &lt; \min(m, n)" />! Two rank-1 matrices{' '}
                  <MathFormula tex="e_1 e_1^T" /> and <MathFormula tex="e_2 e_2^T" /> sum to a rank-2 matrix.
                </li>
              </ul>
              <Callout kind="invariant" title="Fast Sanity Check: Always Test 0 First">
                Before checking addition or scaling on a candidate set <MathFormula tex="S" />, plug in the zero
                vector. If <MathFormula tex="0 \notin S" /> (for instance, probability vectors with{' '}
                <MathFormula tex="\sum_i p_i = 1" />), <MathFormula tex="S" /> cannot be a subspace.
              </Callout>
            </>
          ),
          terms: ['Vector Space', 'Subspace', 'Linear Combination'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Ch. 3: Vector Spaces and Subspaces)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
            {
              label: 'Linear Algebra Done Right (4th ed., Ch. 1: Vector Spaces)',
              authors: 'Axler, S.',
              venue: 'Springer Undergraduate Texts in Mathematics',
              year: 2024,
            },
          ],
        },
        {
          id: 'span-linear-independence-basis',
          title: 'Span, Linear Independence & Basis: Minimal Coordinate Systems',
          subtitle: 'Stripping redundant vectors until every element in the subspace has one unique coordinate tuple',
          tag: 'Concept · Coordinates',
          fragments: 3,
          takeaway:
            'A basis of V is a linearly independent spanning set—equivalently, a coordinate frame in which every vector x ∈ V has one unique expansion x = c₁v₁ + … + cₙvₙ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SpanBasisSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Span (Reachability)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\operatorname{Span}(v_1, \dots, v_k) = \{\sum_{i=1}^k c_i v_i : c_i \in \mathbb{R}\}" />{' '}
                      is the smallest subspace containing all <MathFormula tex="v_i" />. Adding a redundant vector
                      never shrinks or grows the span.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Linear Independence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Vectors <MathFormula tex="v_1, \dots, v_k" /> are linearly independent iff{' '}
                      <MathFormula tex="\sum c_i v_i = 0 \implies c_1 = \dots = c_k = 0" />. No vector sits in the
                      span of the others.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Basis = Unique Coordinates
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="b = \sum c_i v_i = \sum d_i v_i" />, subtracting gives{' '}
                      <MathFormula tex="\sum (c_i - d_i) v_i = 0" />. Independence forces{' '}
                      <MathFormula tex="c_i = d_i" />—yielding an exact isomorphism{' '}
                      <MathFormula tex="V \cong \mathbb{R}^n" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the dual characterization of a basis in an <MathFormula tex="n" />-dimensional space{' '}
                <MathFormula tex="V" />:
              </p>
              <ul>
                <li>
                  <strong>Minimal spanning set:</strong> Removing any single vector drops the span below{' '}
                  <MathFormula tex="V" />.
                </li>
                <li>
                  <strong>Maximal linearly independent set:</strong> Adding any vector from <MathFormula tex="V" />{' '}
                  creates a linear dependency.
                </li>
                <li>
                  <strong>Counting shortcut:</strong> Once you know <MathFormula tex="\dim(V) = n" />, any{' '}
                  <em>n</em> linearly independent vectors automatically span <MathFormula tex="V" />, and any{' '}
                  <em>n</em> spanning vectors are automatically linearly independent!
                </li>
              </ul>
              <Callout kind="pitfall" title="Standard Basis Is Only One Choice Among Infinitely Many">
                The columns of <MathFormula tex="I_n" /> form the standard basis, but non-orthogonal bases (like wavelets
                or spline controls) and eigenbases (Chapter 4) represent the exact same space <MathFormula tex="V" />{' '}
                with different coordinate tuples <MathFormula tex="c = B^{-1}x" />.
              </Callout>
            </>
          ),
          terms: ['Span', 'Linear Independence', 'Basis'],
          references: [
            {
              label: 'Linear Algebra Done Right (4th ed., Ch. 2: Finite-Dimensional Vector Spaces)',
              authors: 'Axler, S.',
              venue: 'Springer',
              year: 2024,
            },
          ],
        },
        {
          id: 'basis-dimension-invariance-derivation',
          title: 'Worked Derivation: Why Every Basis Has the Same Size (Dimension)',
          subtitle: 'Proving dimension invariance from first principles via homogeneous linear systems',
          tag: 'Concept · Proof',
          fragments: 0,
          takeaway:
            'Every basis of a finite-dimensional vector space V has the exact same number of vectors, making dim(V) a well-defined invariant of V.',
          visual: (
            <Derivation
              title="Dimension Invariance: Suppose V Has Basis U = {u₁,…,uₘ} and Basis W = {w₁,…,wₙ}"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Express the second basis in coordinates of the first',
                  tex: 'w_j = \\sum_{i=1}^m c_{ij} u_i \\quad (j = 1, \\dots, n) \\iff W = U C,\\; C \\in \\mathbb{R}^{m \\times n}',
                  note: 'Since U spans V, every vector wⱼ in W is a linear combination of u₁,…,uₘ with unique matrix C.',
                },
                {
                  label: 'Assume for contradiction that n > m (more columns than rows)',
                  tex: 'n > m \\implies C x = 0 \\text{ has a nonzero solution } x \\neq 0 \\in \\mathbb{R}^n',
                  note: 'By elimination (at most m pivots across m equations), at least n − m ≥ 1 variables are free, so C has a nontrivial nullspace vector x ≠ 0.',
                },
                {
                  label: 'Map Cx = 0 back into the vector space V',
                  tex: '\\sum_{j=1}^n x_j w_j = W x = (U C) x = U (C x) = U \\cdot 0 = 0',
                  note: 'Because x ≠ 0, we produced a nontrivial linear combination of w₁,…,wₙ equal to zero—contradicting independence of W!',
                },
                {
                  label: 'Apply symmetry to conclude m = n = dim(V)',
                  tex: 'n \\le m \\text{ and (swapping } U \\leftrightarrow W \\text{) } m \\le n \\implies m = n = \\dim(V)',
                  note: 'Every basis of V contains the exact same count of vectors. Dimension belongs to the space, never to a particular coordinate choice.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step proof above—it is the classic <strong>Steinitz Exchange Lemma</strong> written
                in matrix language so you can see the exact engine behind why “dimension” is well-defined:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (<MathFormula tex="W = U C" />):</strong> Because <MathFormula tex="U" /> spans{' '}
                  <MathFormula tex="V" />, every vector <MathFormula tex="w_j" /> in the second basis can be written as
                  a weighted sum of <MathFormula tex="u_1, \dots, u_m" />. Stacking those weight columns builds an{' '}
                  <MathFormula tex="m \times n" /> matrix <MathFormula tex="C" />.
                </li>
                <li>
                  <strong>Step 2 (Wide matrix trap):</strong> If <MathFormula tex="n &gt; m" />, then{' '}
                  <MathFormula tex="C x = 0" /> has more unknowns (<MathFormula tex="n" />) than equations (
                  <MathFormula tex="m" />). Gaussian elimination yields at most <MathFormula tex="m" /> pivots,
                  guaranteeing at least <MathFormula tex="n - m \ge 1" /> free variables—and therefore a nonzero vector{' '}
                  <MathFormula tex="x \neq 0" /> with <MathFormula tex="Cx = 0" />.
                </li>
                <li>
                  <strong>Step 3 (Contradiction):</strong> Plugging that <MathFormula tex="x" /> back into{' '}
                  <MathFormula tex="W" /> gives <MathFormula tex="Wx = (UC)x = U(Cx) = 0" />, a nontrivial combination
                  of <MathFormula tex="w_1, \dots, w_n" /> summing to zero—impossible since <MathFormula tex="W" /> is a
                  linearly independent basis! Hence <MathFormula tex="n \le m" />.
                </li>
                <li>
                  <strong>Step 4 (Symmetry):</strong> Swapping the roles of <MathFormula tex="U" /> and{' '}
                  <MathFormula tex="W" /> proves <MathFormula tex="m \le n" />, so <MathFormula tex="m = n" />.
                </li>
              </ol>
              <p>
                Bonus insight: once we know <MathFormula tex="m = n" />, that square matrix <MathFormula tex="C" /> in{' '}
                <MathFormula tex="W = UC" /> is actually the invertible <strong>change-of-basis matrix</strong> that
                translates coordinates from basis <MathFormula tex="W" /> into basis <MathFormula tex="U" />:{' '}
                <MathFormula tex="[v]_U = C [v]_W" />.
              </p>
            </>
          ),
          terms: ['Dimension', 'Basis'],
          references: [
            {
              label: 'Introduction to Linear Algebra (6th ed., Section 3.4: Dimension)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
            {
              label: 'Linear Algebra (2nd ed., Ch. 2)',
              authors: 'Hoffman, K. & Kunze, R.',
              venue: 'Prentice-Hall',
              year: 1971,
            },
          ],
        },
        {
          id: 'check-subspaces-and-basis',
          title: 'Diagnostic Check: Subspace Axioms, Dimension & Basis Redundancy',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          fragments: 0,
          takeaway:
            'A linear homogeneous constraint aᵀx = 0 cuts one dimension from ℝⁿ, whereas inhomogeneous shifts or nonlinear constraints fail subspace closure.',
          visual: (
            <CheckQuestion
              scenario="Consider four subsets of ℝ³: (I) S₁ = {x ∈ ℝ³ : x₁ − 2x₂ + 3x₃ = 0}, (II) S₂ = {x ∈ ℝ³ : x₁ − 2x₂ + 3x₃ = 1}, (III) S₃ = {x ∈ ℝ³ : x₁x₂ = 0}, and (IV) S₄ = Span{[1, 0, 1]ᵀ, [0, 1, 1]ᵀ, [1, 1, 2]ᵀ}."
              prompt="Which statement accurately identifies the valid subspaces and their dimensions?"
              options={[
                {
                  id: 'a',
                  label: 'S₁, S₂, and S₄ are subspaces; dim(S₁) = 2 and dim(S₄) = 3',
                  detail: 'Hyperplanes always form subspaces and 3 vectors in ℝ³ span all of ℝ³.',
                },
                {
                  id: 'b',
                  label: 'Only S₁ and S₄ are subspaces, and both have dimension 2',
                  detail: 'S₂ misses 0, S₃ fails addition closure, and [1,1,2]ᵀ = [1,0,1]ᵀ + [0,1,1]ᵀ.',
                },
                {
                  id: 'c',
                  label: 'S₁ and S₃ are subspaces of dimension 2; S₄ has dimension 3',
                  detail: 'S₃ is the union of two coordinate planes so closure holds across planes.',
                },
                {
                  id: 'd',
                  label: 'Only S₄ is a subspace because S₁ is defined implicitly by an equation',
                  detail: 'Implicit equations define affine constraints rather than linear spans.',
                },
              ]}
              correctId="b"
              explanation="S₁ = {x : [1, −2, 3]x = 0} is a homogeneous plane through the origin (2 free variables ⇒ dim = 2). S₂ misses [0, 0, 0]ᵀ because 0 ≠ 1, so it is affine, not a subspace. S₃ = {x₁ = 0} ∪ {x₂ = 0} contains u = [1, 0, 0]ᵀ and v = [0, 1, 0]ᵀ, yet u + v = [1, 1, 0]ᵀ has x₁x₂ = 1 ≠ 0, failing closure under addition! Finally, S₄ is always a subspace, and since [1, 1, 2]ᵀ = [1, 0, 1]ᵀ + [0, 1, 1]ᵀ, its third generator is redundant, leaving dimension 2."
            />
          ),
          notes: (
            <>
              <p>
                Evaluate each of the four candidate sets systematically using the two-rule subspace test:
              </p>
              <ul>
                <li>
                  <strong><MathFormula tex="S_1" /> (valid, dim 2):</strong> Homogeneous equation{' '}
                  <MathFormula tex="[1, -2, 3]x = 0" /> passes through <MathFormula tex="(0,0,0)" /> and leaves 2 free
                  variables (<MathFormula tex="x_2, x_3" />), so it is a 2D plane through the origin.
                </li>
                <li>
                  <strong><MathFormula tex="S_2" /> (fails):</strong> Setting <MathFormula tex="x = 0" /> gives{' '}
                  <MathFormula tex="0 = 1" />—a shifted affine plane, never a subspace.
                </li>
                <li>
                  <strong><MathFormula tex="S_3" /> (fails):</strong> The <em>union</em> of two planes ({' '}
                  <MathFormula tex="x_1 = 0 \text{ or } x_2 = 0" />) contains <MathFormula tex="[1,0,0]^T" /> and{' '}
                  <MathFormula tex="[0,1,0]^T" />, yet their sum <MathFormula tex="[1,1,0]^T" /> has{' '}
                  <MathFormula tex="x_1 x_2 = 1 \neq 0" />! (By contrast, the <em>intersection</em> of subspaces is
                  always a subspace.)
                </li>
                <li>
                  <strong><MathFormula tex="S_4" /> (valid, dim 2):</strong> Any <MathFormula tex="\operatorname{Span}" />{' '}
                  is a subspace, and since the third vector equals the sum of the first two, only 2 are linearly
                  independent.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'matrix-multiplication-views',
      number: '2.1.2',
      title: 'Matrix Multiplication: Column, Row & Outer-Product Composition',
      depth: 'mechanism',
      summary:
        'Decompose matrix multiplication AB into four complementary views—especially column combinations and rank-1 outer-product sums—and bridge outer-product blocking to BLAS GEMM and low-rank ML layers.',
      prerequisites: ['Section 2.1.1 (Span, Basis, Linear Combinations)'],
      terms: [
        'Linear Map',
        'Column Combination View',
        'Outer Product',
        'Rank-1 Matrix',
        'Rank Submultiplicativity',
        'Basic Linear Algebra Subprograms (BLAS)',
        'General Matrix Multiply (GEMM)',
      ],
      slides: [
        {
          id: 'four-views-matrix-multiply',
          title: 'Four Views of Matrix Multiplication: Dot, Column, Row & Outer-Product',
          subtitle: 'Basic Linear Algebra Subprograms (BLAS) General Matrix Multiply (GEMM) and subspace geometry share the exact same algebraic identity',
          tag: 'Mechanism · Matrix Composition',
          fragments: 3,
          takeaway:
            'Every matrix product AB equals ∑ₖ aₖ bₖᵀ—a sum of rank-1 outer products—while each column of AB is a linear combination of the columns of A.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FourViewsMatmulSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Column View: Ax Lives in C(A)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Computing <MathFormula tex="Ax = x_1 a_1 + \dots + x_n a_n" /> mixes the columns of{' '}
                      <MathFormula tex="A" /> weighted by entries of <MathFormula tex="x" />. Immediately,{' '}
                      <MathFormula tex="Ax = b" /> has a solution iff <MathFormula tex="b" /> lies in the span of{' '}
                      <MathFormula tex="A" />’s columns!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Row View: Left Multiplication
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Multiplying on the <em>left</em> by <MathFormula tex="E" /> forms linear combinations of the{' '}
                      <strong>rows</strong> of <MathFormula tex="A" />—which is why row operations in Gaussian
                      elimination act as left-multiplied matrices <MathFormula tex="E A" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Outer-Product Sum: Rank-1 Layers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="A \in \mathbb{R}^{m \times p}" /> and{' '}
                      <MathFormula tex="B \in \mathbb{R}^{p \times n}" />,{' '}
                      <MathFormula tex="AB = \sum_{k=1}^p a_{\cdot, k} b_{k, \cdot}^T" />. Each term{' '}
                      <MathFormula tex="u v^T" /> has rank <MathFormula tex="\le 1" /> because every column is a scalar
                      multiple of <MathFormula tex="u" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every matrix <MathFormula tex="A \in \mathbb{R}^{m \times n}" /> defines a{' '}
                <strong>linear map</strong> <MathFormula tex="T(x) = Ax" /> satisfying{' '}
                <MathFormula tex="T(\alpha x + \beta y) = \alpha T(x) + \beta T(y)" />: column <MathFormula tex="j" />{' '}
                of <MathFormula tex="A" /> is literally the image <MathFormula tex="T(e_j)" /> of the{' '}
                <MathFormula tex="j" />-th standard basis vector!
              </p>
              <p>
                Once you internalize the four views of <MathFormula tex="AB" />, dozens of theorems become transparent:
              </p>
              <ul>
                <li>
                  <strong>Associativity <MathFormula tex="(AB)C = A(BC)" />:</strong> Composition of linear maps is
                  associative—and numerically, parenthesizing <MathFormula tex="A(BC)" /> vs.{' '}
                  <MathFormula tex="(AB)C" /> can change cost by <MathFormula tex="1000\times" /> (for example,{' '}
                  <MathFormula tex="(u v^T) x = u (v^T x)" /> takes <MathFormula tex="O(n)" /> instead of{' '}
                  <MathFormula tex="O(n^2)" />)!
                </li>
                <li>
                  <strong>Column–Row Factorization <MathFormula tex="A = C R" />:</strong> Every rank-<MathFormula tex="r" />{' '}
                  matrix factors into <MathFormula tex="r" /> independent columns <MathFormula tex="C \in \mathbb{R}^{m \times r}" />{' '}
                  times <MathFormula tex="r" /> independent rows <MathFormula tex="R \in \mathbb{R}^{r \times n}" />,
                  expressing <MathFormula tex="A" /> as a sum of <MathFormula tex="r" /> rank-1 outer products.
                </li>
              </ul>
            </>
          ),
          terms: ['Linear Map', 'Column Combination View', 'Outer Product', 'Rank-1 Matrix'],
          references: [
            {
              label: 'Linear Algebra and Learning from Data (Section I.1: Four Ways to Multiply Matrices)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2019,
            },
            {
              label: 'Matrix Computations (4th ed., Section 1.1: Matrix Multiplication)',
              authors: 'Golub, G. H. & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'outer-product-rank-trace',
          title: 'Outer-Product Composition & Rank Submultiplicativity',
          subtitle: 'Tracing how p rank-1 outer products assemble AB — and why rank(AB) ≤ min(rank(A), rank(B))',
          tag: 'Mechanism · Worked Trace',
          fragments: 0,
          takeaway:
            'Summing p outer products produces a matrix whose column space lies in C(A) and row space lies in C(Bᵀ), capping rank(AB) ≤ min(rank(A), rank(B)).',
          visual: (
            <StateTrace
              title="Worked Outer-Product Trace: A (3×2) · B (2×2) = a₁b₁ᵀ + a₂b₂ᵀ"
              columns={['Matrix / Subspace', 'Current Value', 'Step Transition']}
              steps={[
                {
                  label: 'Inputs A and B',
                  summary:
                    'A has columns a₁ = [1, 0, 1]ᵀ and a₂ = [2, 1, 3]ᵀ (rank 2). B has rows b₁ᵀ = [2, −1] and b₂ᵀ = [1, 4] (rank 2).',
                  state: {
                    'col 1 of A (a₁)': '[1, 0, 1]ᵀ',
                    'col 2 of A (a₂)': '[2, 1, 3]ᵀ',
                    'row 1 of B (b₁ᵀ)': '[2, -1]',
                    'row 2 of B (b₂ᵀ)': '[1, 4]',
                    'Accumulated AB': '[[0,0], [0,0], [0,0]]',
                    'Current Rank': '0',
                  },
                },
                {
                  label: 'Layer k=1: a₁ b₁ᵀ',
                  summary:
                    'First rank-1 outer product scales a₁ by [2, −1]: every column is a multiple of a₁, so rank(a₁b₁ᵀ) = 1.',
                  state: {
                    'col 1 of A (a₁)': '[1, 0, 1]ᵀ',
                    'col 2 of A (a₂)': '[2, 1, 3]ᵀ',
                    'row 1 of B (b₁ᵀ)': '[2, -1]',
                    'row 2 of B (b₂ᵀ)': '[1, 4]',
                    'Accumulated AB': '[[2,-1], [0,0], [2,-1]]',
                    'Current Rank': '1 (col 2 = -0.5·col 1)',
                  },
                },
                {
                  label: 'Layer k=2: + a₂ b₂ᵀ',
                  status: 'ok',
                  summary:
                    'Second rank-1 outer product a₂b₂ᵀ = [[2,8],[1,4],[3,12]] adds to layer 1, yielding exact AB with rank 2 ≤ min(2, 2).',
                  state: {
                    'col 1 of A (a₁)': '[1, 0, 1]ᵀ',
                    'col 2 of A (a₂)': '[2, 1, 3]ᵀ',
                    'row 1 of B (b₁ᵀ)': '[2, -1]',
                    'row 2 of B (b₂ᵀ)': '[1, 4]',
                    'Accumulated AB': '[[4,7], [1,4], [5,11]]',
                    'Current Rank': '2 (cols 1,2 independent)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>rank can never increase under multiplication</strong>:
              </p>
              <MathFormula
                tex="\operatorname{rank}(AB) \le \min\big(\operatorname{rank}(A),\; \operatorname{rank}(B)\big)."
                display
              />
              <ol>
                <li>
                  <strong>Column inclusion (<MathFormula tex="\mathcal{C}(AB) \subseteq \mathcal{C}(A)" />):</strong>{' '}
                  Every column <MathFormula tex="j" /> of <MathFormula tex="AB" /> is{' '}
                  <MathFormula tex="A b_{\cdot, j}" />, a linear combination of columns of <MathFormula tex="A" />. Thus{' '}
                  <MathFormula tex="\dim \mathcal{C}(AB) \le \dim \mathcal{C}(A) = \operatorname{rank}(A)" />.
                </li>
                <li>
                  <strong>Row inclusion (<MathFormula tex="\mathcal{C}((AB)^T) \subseteq \mathcal{C}(B^T)" />):</strong>{' '}
                  Every row <MathFormula tex="i" /> of <MathFormula tex="AB" /> is{' '}
                  <MathFormula tex="a_{i,\cdot}^T B" />, a linear combination of rows of <MathFormula tex="B" />. Thus{' '}
                  <MathFormula tex="\operatorname{rank}(AB) \le \operatorname{rank}(B)" />.
                </li>
              </ol>
              <Callout kind="invariant" title="Equality When Multiplying by Invertible Matrices">
                If <MathFormula tex="P" /> and <MathFormula tex="Q" /> are square invertible matrices, then{' '}
                <MathFormula tex="\operatorname{rank}(PAQ) = \operatorname{rank}(A)" />: multiplying by an invertible
                matrix applies a bijective change of coordinates and never collapses dimension.
              </Callout>
            </>
          ),
          terms: ['Rank Submultiplicativity', 'Outer Product'],
          references: [
            {
              label: 'Matrix Analysis (2nd ed., Section 0.4: Rank)',
              authors: 'Horn, R. A. & Johnson, C. R.',
              venue: 'Cambridge University Press',
              year: 2012,
            },
          ],
        },
        {
          id: 'blas-gemm-outer-product-bridge',
          title: 'Systems & Machine Learning (ML) Bridge: BLAS GEMM & Low-Rank Bottlenecks',
          subtitle: 'How Basic Linear Algebra Subprograms (BLAS) General Matrix Multiply (GEMM) uses outer-product register blocking—and how bottlenecks compress layers',
          tag: 'Mechanism · Production Bridge',
          fragments: 0,
          takeaway:
            'Tiled BLAS GEMM keeps a m_r×n_r register tile pinned while streaming rank-1 outer products across k, turning O(n³) memory traffic into O(n³/√M) cache-resident arithmetic.',
          visual: (
            <CodeWalkthrough
              title="Dot-Product Loops vs. Outer-Product Register Tiling & Low-Rank UVᵀ"
              filename="matmul_views.py"
              language="python"
              code={`# 1. Naive Dot-Product View: O(M*N*K) inner-loop reductions, poor cache reuse
for i in range(M):
    for j in range(N):
        for k in range(K):
            C[i, j] += A[i, k] * B[k, j]  # streams B with stride N!

# 2. Outer-Product Micro-Kernel View (BLAS GEMM inner loop over k):
# Keep mr x nr tile of C in Single Instruction, Multiple Data (SIMD) registers:
for k in range(K):
    # One rank-1 outer product update into registers:
    C_tile += A_panel[:, k:k+1] @ B_panel[k:k+1, :]  # mr*nr multiply-adds!

# 3. Low-Rank Bottleneck (M x r) @ (r x N) when r << min(M, N):
# Memory & Floating-Point Operations (FLOPs) drop from M*N to r*(M + N)!
W_approx = U @ V   # U: (4096, 16), V: (16, 4096) -> 99.2% fewer params!`}
              steps={[
                {
                  title: '1. Why Naive Dot-Product Loops Stall Memory Bandwidth',
                  lines: [2, 3, 4, 5],
                  tag: 'Cache Misses',
                  explanation:
                    'Computing C[i, j] via inner dot products strides vertically down column j of B in row-major memory, evicting cache lines before reuse and bottlenecking on Dynamic Random-Access Memory (DRAM) latency.',
                },
                {
                  title: '2. Outer-Product Accumulation in BLAS GEMM',
                  lines: [8, 9, 10, 11],
                  tag: 'Register Reuse',
                  explanation:
                    'In GotoBLAS / BLAS-like Library Instantiation Software (BLIS) / CUDA Basic Linear Algebra Subprograms (cuBLAS) GEMM, an mr × nr block of C stays pinned inside Central Processing Unit (CPU) SIMD (or Graphics Processing Unit, GPU, Tensor Core) registers across the k-loop. Each rank-1 outer product loads mr + nr scalars and performs mr · nr fused multiply-adds—maximizing arithmetic intensity!',
                },
                {
                  title: '3. Low-Rank Outer-Product Bottleneck in Deep Learning',
                  lines: [13, 14, 15],
                  tag: 'ML Compression',
                  explanation:
                    'Replacing a dense 4096 × 4096 weight matrix (16.78M parameters) with a rank-16 product U @ V shrinks storage and matvec FLOPs to 16 × (4096 + 4096) = 131K parameters—exact outer-product rank constraint!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how the exact same outer-product decomposition governs both <strong>hardware kernel speed</strong>{' '}
                and <strong>model capacity</strong>:
              </p>
              <ul>
                <li>
                  <strong>GotoBLAS / BLIS <MathFormula tex="m_r \times n_r" /> micro-kernel:</strong> Packing{' '}
                  <MathFormula tex="A" /> and <MathFormula tex="B" /> into contiguous L1/L2 cache panels lets the CPU
                  execute Single Instruction, Multiple Data (SIMD) vector broadcasts on{' '}
                  <MathFormula tex="A_{\text{panel}}[:, k]" /> and <MathFormula tex="B_{\text{panel}}[k, :]" /> with
                  zero strided misses.
                </li>
                <li>
                  <strong>Transformer Attention Projections:</strong> In Multi-Head Attention,{' '}
                  <MathFormula tex="Q K^T" /> computes pairwise inner products while each head’s{' '}
                  <MathFormula tex="W_V W_O" /> projection operates through a rank-<MathFormula tex="d_{\text{head}}" />{' '}
                  outer-product bottleneck (a foundation for latent compression in Chapter 6).
                </li>
              </ul>
              <Callout kind="production" title="Associativity Trick: Never Materialize U @ V During Inference">
                To compute <MathFormula tex="(U V) x" /> for a vector <MathFormula tex="x \in \mathbb{R}^N" />, always
                associate as <MathFormula tex="U (V x)" />! Materializing <MathFormula tex="U V" /> first takes{' '}
                <MathFormula tex="O(r M N)" /> Floating-Point Operations (FLOPs), whereas{' '}
                <MathFormula tex="U (V x)" /> takes only <MathFormula tex="O(r(M + N))" />.
              </Callout>
            </>
          ),
          terms: [
            'Basic Linear Algebra Subprograms (BLAS)',
            'General Matrix Multiply (GEMM)',
            'Outer Product',
          ],
          references: [
            {
              label: 'Anatomy of High-Performance Matrix Multiplication',
              authors: 'Goto, K. & van de Geijn, R. A.',
              venue: 'ACM Transactions on Mathematical Software (TOMS), 34(3), Article 12',
              year: 2008,
            },
          ],
        },
        {
          id: 'check-matrix-multiplication-views',
          title: 'Diagnostic Check: Outer-Product Rank & Column Space Inclusion',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          fragments: 0,
          takeaway:
            'Factoring M = A B with inner dimension r expresses M as a sum of r rank-1 outer products, bounding rank(M) ≤ r and forcing C(M) ⊆ C(A).',
          visual: (
            <CheckQuestion
              scenario="A neural network layer builds a linear operator M = A B where A ∈ ℝ^{512×8} has rank 6 and B ∈ ℝ^{8×512} has rank 8."
              prompt="What is the tightest guaranteed upper bound on rank(M), and where must every column of M live?"
              options={[
                {
                  id: 'a',
                  label: 'rank(M) ≤ 6, and every column of M lies inside C(A)',
                  detail: 'Each column of AB is A times a column of B, bounded by min(rank(A), rank(B)) = 6.',
                },
                {
                  id: 'b',
                  label: 'rank(M) ≤ 8, and every column of M lies inside C(B)',
                  detail: 'Inner dimension 8 sets the rank bound and B controls the output column space.',
                },
                {
                  id: 'c',
                  label: 'rank(M) ≤ 512, because M is a 512×512 square matrix',
                  detail: 'Square matrix multiplication can recover full dimension 512 from rank-8 factors.',
                },
                {
                  id: 'd',
                  label: 'rank(M) = 14, since outer products add ranks: rank(A) + rank(B)',
                  detail: 'Ranks add across matrix multiplication just as vector dimensions add.',
                },
              ]}
              correctId="a"
              explanation="Every column j of M = AB equals A · (col j of B), which is a linear combination of the columns of A—so C(M) ⊆ C(A) and dim C(M) ≤ dim C(A) = rank(A) = 6! Even though the inner dimension is 8 (giving 8 outer-product terms), A only contributes 6 independent column directions, so rank(AB) ≤ min(rank(A), rank(B)) = min(6, 8) = 6."
            />
          ),
          notes: (
            <>
              <p>
                Check the direction of subspace inclusion carefully with a tiny concrete test—let{' '}
                <MathFormula tex="A \in \mathbb{R}^{2\times 1}" /> and <MathFormula tex="B \in \mathbb{R}^{1\times 2}" />:
                every column of <MathFormula tex="AB" /> is just a scalar multiple of the single column of{' '}
                <MathFormula tex="A" />, so columns come from the <em>left</em> factor!
              </p>
              <ul>
                <li>
                  <strong>Option A (correct):</strong> <MathFormula tex="\mathcal{C}(AB) \subseteq \mathcal{C}(A)" />{' '}
                  bounds <MathFormula tex="\operatorname{rank}(AB) \le \min(\operatorname{rank}(A), \operatorname{rank}(B)) = \min(6, 8) = 6" />.
                </li>
                <li>
                  <strong>Option B (reversed):</strong> Rows (not columns!) come from the right factor:{' '}
                  <MathFormula tex="\mathcal{C}((AB)^T) \subseteq \mathcal{C}(B^T)" />.
                </li>
                <li>
                  <strong>Options C &amp; D (wrong):</strong> Multiplying through a rank-6 bottleneck cannot restore
                  rank 512, and Option D confuses the <em>sum</em> bound{' '}
                  <MathFormula tex="\operatorname{rank}(A + B) \le \operatorname{rank}(A) + \operatorname{rank}(B)" />{' '}
                  with the <em>product</em> bound <MathFormula tex="\operatorname{rank}(AB) \le \min(\operatorname{rank}(A), \operatorname{rank}(B))" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
