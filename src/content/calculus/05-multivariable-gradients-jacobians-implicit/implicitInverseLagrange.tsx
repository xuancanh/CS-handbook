import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { GradientJacobianLagrangeLab } from './labs/GradientJacobianLagrangeLab';

function ImplicitFoldSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Implicit Function Theorem on the circle x^2 + y^2 = 1 comparing a regular point with horizontal neighborhood y=g(x) versus a fold point at (1,0) where partial F/partial y equals zero"
    >
      <rect x="16" y="14" width="380" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="38" fontSize="11" fontWeight="700" fill="var(--text)">Implicit Curve: F(x, y) = x² + y² − 1 = 0</text>
      <line x1="86" y1="120" x2="326" y2="120" stroke="var(--border-strong)" strokeWidth="1" />
      <line x1="206" y1="48" x2="206" y2="194" stroke="var(--border-strong)" strokeWidth="1" />
      <circle cx="206" cy="120" r="64" fill="none" stroke="var(--accent)" strokeWidth="2.2" />

      {/* Regular point */}
      <rect x="218" y="48" width="54" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="4 2" />
      <circle cx="244" cy="68" r="4.5" fill="var(--ok)" />
      <text x="278" y="64" fontSize="9.2" fontWeight="700" fill="var(--ok)">Regular point</text>
      <text x="278" y="77" fontSize="8.6" fill="var(--text-muted)">∂F/∂y = 2y ≠ 0</text>

      {/* Fold point */}
      <rect x="256" y="102" width="32" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 2" />
      <circle cx="270" cy="120" r="4.5" fill="var(--danger)" />
      <line x1="270" y1="86" x2="270" y2="154" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" />
      <text x="294" y="118" fontSize="9.2" fontWeight="700" fill="var(--danger)">Fold (1, 0)</text>
      <text x="294" y="131" fontSize="8.6" fill="var(--text-muted)">∂F/∂y = 0 (vertical!)</text>

      {/* Right summary panel */}
      <rect x="414" y="14" width="390" height="192" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="432" y="40" fontSize="11" fontWeight="700" fill="var(--accent)">Why Invertibility of J_y F Matters</text>
      <text x="432" y="66" fontSize="9.6" fill="var(--text-secondary)">1. At (0.6, 0.8), inside the green box the circle</text>
      <text x="432" y="81" fontSize="9.6" fill="var(--text-secondary)">   passes the vertical line test → unique y = √(1−x²).</text>
      <text x="432" y="108" fontSize="9.6" fill="var(--text-secondary)">2. At fold (1, 0), ∂F/∂y = 0: tangent is vertical,</text>
      <text x="432" y="123" fontSize="9.6" fill="var(--text-secondary)">   two y-values collide for x &lt; 1, and none exist for x &gt; 1.</text>
      <text x="432" y="150" fontSize="9.6" fill="var(--text-secondary)">3. Even at (1, 0), ∂F/∂x = 2 ≠ 0, so flipping roles</text>
      <text x="432" y="165" fontSize="9.6" fill="var(--text-secondary)">   gives a smooth local function x = √(1−y²)!</text>
      <text x="432" y="190" fontSize="9.2" fontWeight="700" fill="var(--accent)">Formula: dy/dx = −(∂F/∂x) / (∂F/∂y)</text>
    </svg>
  );
}

function LagrangeGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lagrange multiplier geometry comparing a crossing point where a tangent step improves the objective versus a tangent optimal point where grad f is parallel to grad g"
    >
      <defs>
        <marker id="lg-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lg-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: crossing point */}
      <rect x="14" y="12" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="32" y="36" fontSize="11" fontWeight="700" fill="var(--danger)">NOT Optimal: Contours Cross Constraint</text>
      <path d="M 62 170 Q 190 50 350 96" fill="none" stroke="var(--purple)" strokeWidth="2.4" strokeDasharray="6 3" />
      <ellipse cx="198" cy="146" rx="115" ry="52" fill="none" stroke="var(--accent)" strokeWidth="1.3" opacity="0.55" />
      <ellipse cx="198" cy="146" rx="76" ry="34" fill="none" stroke="var(--accent)" strokeWidth="1.4" opacity="0.8" />
      <circle cx="148" cy="116" r="5" fill="var(--danger)" />
      <line x1="148" y1="116" x2="112" y2="78" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#lg-g)" />
      <line x1="148" y1="116" x2="180" y2="148" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#lg-f)" />
      <text x="90" y="76" fontSize="9.2" fontWeight="700" fill="var(--purple)">∇g</text>
      <text x="186" y="150" fontSize="9.2" fontWeight="700" fill="var(--accent)">∇f</text>
      <text x="208" y="196" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        ∇f has a tangential component → sliding along g=c improves f!
      </text>

      {/* Right: tangent optimum */}
      <rect x="418" y="12" width="388" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="436" y="36" fontSize="11" fontWeight="700" fill="var(--ok)">Optimal: Contours Just Kiss (∇f ∥ ∇g)</text>
      <path d="M 466 94 Q 612 128 756 76" fill="none" stroke="var(--purple)" strokeWidth="2.4" strokeDasharray="6 3" />
      <ellipse cx="612" cy="146" rx="108" ry="42" fill="none" stroke="var(--accent)" strokeWidth="1.3" opacity="0.5" />
      <ellipse cx="612" cy="146" rx="68" ry="39" fill="none" stroke="var(--accent)" strokeWidth="1.7" />
      <circle cx="612" cy="107" r="5.5" fill="var(--ok)" />
      <line x1="612" y1="107" x2="612" y2="62" stroke="var(--purple)" strokeWidth="2.1" markerEnd="url(#lg-g)" />
      <line x1="612" y1="107" x2="612" y2="148" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#lg-f)" />
      <text x="622" y="68" fontSize="9.2" fontWeight="700" fill="var(--purple)">∇g</text>
      <text x="622" y="144" fontSize="9.2" fontWeight="700" fill="var(--accent)">∇f = λ∇g</text>
      <text x="612" y="196" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Zero tangential slope → no legal move along g=c improves f.
      </text>
    </svg>
  );
}

export const implicitInverseLagrangeTopic: Topic = {
  id: 'calc-05-implicit-inverse-lagrange',
  number: '5.2',
  title: 'Implicit & Inverse Function Theorems & Lagrange Geometry',
  summary:
    'When equations cannot be solved symbolically for y = g(x), local invertibility via Jacobian determinants, implicit differentiation of equilibrium layers, and geometric intuition for Lagrange multipliers and shadow prices.',
  status: 'ready',
  sections: [
    {
      id: 'calc-05-s3-implicit-inverse',
      number: '5.2.1',
      title: 'Inverse & Implicit Function Theorems',
      depth: 'internals',
      summary:
        'Master exact conditions for inverting F: R^n → R^n locally and differentiating implicitly defined equilibrium functions without solving them in closed form.',
      terms: [
        'Implicit Function Theorem',
        'Inverse Function Theorem',
        'Diffeomorphism',
        'Regular value',
        'Fold singularity',
        'Implicit differentiation',
      ],
      slides: [
        {
          id: 'calc-05-s3-vocab',
          title: 'Solving Equations You Cannot Rearrange (Primer)',
          subtitle: 'When algebra fails to isolate y = g(x), calculus still tells you when g exists and computes its exact Jacobian.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Local solvability reduces to checking whether a square Jacobian matrix is invertible (det J ≠ 0).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Why We Need These Theorems</div>
                <p style={{ fontSize: '0.83rem', margin: 0 }}>
                  Equations like <MathFormula tex="y^5 + y - x = 0" />, Kepler&apos;s orbital equation{' '}
                  <MathFormula tex="M = E - e\sin E" />, or fixed points <MathFormula tex="z^* = f_\theta(z^*, x)" /> have{' '}
                  <strong>no elementary formula</strong> for <MathFormula tex="y(x)" /> or <MathFormula tex="z^*(x)" /> — yet we still need sensitivities <MathFormula tex="\partial y/\partial x" /> for Newton steps and backprop!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Key Vocabulary</div>
                <ul style={{ fontSize: '0.82rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                  <li><strong>Level set:</strong> solutions <MathFormula tex="F(x, y) = 0" />.</li>
                  <li><strong>Diffeomorphism:</strong> smooth bijection with smooth inverse.</li>
                  <li><strong>Regular point:</strong> Jacobian <MathFormula tex="J_y F" /> is invertible (<MathFormula tex="\det \neq 0" />).</li>
                  <li><strong>Fold point:</strong> <MathFormula tex="\det J_y F = 0" /> where branches collide.</li>
                </ul>
              </div>
              <Fragment index={1} style={{ gridColumn: '1 / -1' }}>
                <Callout kind="invariant" title="Unifying Idea">
                  Linear algebra tells us an affine system <MathFormula tex="Ax + By = c" /> can be solved for <MathFormula tex="y = -B^{-1}Ax + B^{-1}c" /> iff <MathFormula tex="B" /> is invertible.
                  The Implicit Function Theorem says: for a <MathFormula tex="C^1" /> nonlinear system <MathFormula tex="F(x,y)=0" />, check the local tangent matrix <MathFormula tex="B = D_y F(a, b)" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of the Inverse and Implicit Function Theorems as the <strong>nonlinear version of solving a linear system</strong>.
                Whenever you linearize <MathFormula tex="F(x, y) = 0" /> near a known solution <MathFormula tex="(a, b)" />, you get{' '}
                <MathFormula tex="D_x F(a, b)\,\Delta x + D_y F(a, b)\,\Delta y \approx 0" />.
              </p>
              <p>
                If the square matrix <MathFormula tex="D_y F(a, b)" /> is invertible, you can isolate <MathFormula tex="\Delta y" /> — and remarkably, that linear solvability carries over to the true curved solution <MathFormula tex="y = g(x)" /> in a small neighborhood around <MathFormula tex="(a, b)" />.
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s3-geometry',
          title: 'Regular Point vs. Fold Singularity on a Circle',
          subtitle: 'Seeing ∂F/∂y = 0 as a vertical tangent where the vertical line test breaks.',
          tag: 'Geometric Intuition',
          fragments: 0,
          takeaway: 'When ∂F/∂y = 0, you cannot express y as a function of x — though you may still swap variables and express x = h(y).',
          visual: <ImplicitFoldSvg />,
          notes: (
            <>
              <p>
                Look at the unit circle <MathFormula tex="F(x, y) = x^2 + y^2 - 1 = 0" />.
                At the green regular point <MathFormula tex="(0.6, 0.8)" />, <MathFormula tex="\partial F/\partial y = 2y = 1.6 \neq 0" />.
                Inside a tiny dashed box around that point, the curve behaves cleanly like a single-valued function <MathFormula tex="y = \sqrt{1 - x^2}" /> with slope <MathFormula tex="-x/y = -0.75" />.
              </p>
              <p>
                Now slide clockwise down to the red point <MathFormula tex="(1, 0)" />. Here <MathFormula tex="\partial F/\partial y = 0" />, the tangent line goes vertical, and any box centered on <MathFormula tex="(1, 0)" /> captures both the upper and lower semicircles.
                The theorem refuses to promise a function <MathFormula tex="y = g(x)" /> there — and rightly so!
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s3-worked',
          title: 'Worked Example: Implicit Slope & Local Inverse Jacobian',
          subtitle: 'Compute dy/dx on a circle and invert a 2D coordinate transform by hand.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'The Jacobian of the inverse map is the matrix inverse of the forward Jacobian: J_(F⁻¹)(b) = [J_F(a)]⁻¹.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">A. Circle x² + y² − 25 = 0 at (3, 4)</div>
                <MathFormula display tex="\frac{\partial F}{\partial x} = 2x = 6, \qquad \frac{\partial F}{\partial y} = 2y = 8 \neq 0" />
                <MathFormula display tex="\frac{dy}{dx} = -\frac{\partial F/\partial x}{\partial F/\partial y} = -\frac{6}{8} = -\frac{3}{4}" />
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                  Linear estimate near <MathFormula tex="x = 3.08" />: <MathFormula tex="y \approx 4 - 0.75(0.08) = 3.94" /> (exact{' '}
                  <MathFormula tex="\sqrt{25 - 3.08^2} \approx 3.9387" />!).
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">B. Inverse Map of u = x + y, v = x − y</div>
                <MathFormula
                  display
                  tex="J_F = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \quad \det J_F = -2 \neq 0"
                />
                <Fragment index={1}>
                  <MathFormula
                    display
                    tex="J_{F^{-1}} = (J_F)^{-1} = \frac{1}{-2}\begin{bmatrix} -1 & -1 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\ \tfrac{1}{2} & -\tfrac{1}{2} \end{bmatrix}"
                  />
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                    Matches exact inverse <MathFormula tex="x = \frac{u+v}{2}, y = \frac{u-v}{2}" />!
                  </p>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Part A shows how implicit differentiation predicts <MathFormula tex="y(3.08) \approx 3.94" /> immediately without taking a square root — matching exact arithmetic to three decimal places.
              </p>
              <p>
                Part B highlights a subtle warning about the <strong>Inverse Function Theorem</strong>: <MathFormula tex="\det J_F \neq 0" /> guarantees only a <em>local</em> inverse.
                For example, polar coordinates <MathFormula tex="(r, \theta) \mapsto (r\cos\theta, r\sin\theta)" /> have <MathFormula tex="\det J = r > 0" /> everywhere away from the origin, yet the map is NOT globally one-to-one because <MathFormula tex="\theta" /> and <MathFormula tex="\theta + 2\pi" /> land on the same point!
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s3-formal',
          title: 'Formal Statement & Deep Equilibrium Backpropagation',
          subtitle: 'Differentiating through fixed-point solvers in O(1) solver memory.',
          tag: 'Theorem & Derivation',
          fragments: 1,
          takeaway: 'Implicit differentiation differentiates the equilibrium equation F(x, y*(x)) = 0 directly — zero unrolling needed!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Implicit Function Theorem Formula & DEQ Adjoint Trick"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Assume C¹ map F: ℝⁿ × ℝᵐ → ℝᵐ with F(a, b) = 0 and det(D_y F(a, b)) ≠ 0',
                    tex: '\\exists\\, U \\ni a,\\; g: U \\to \\mathbb{R}^m \\text{ unique } C^1 \\text{ s.t. } F(x, g(x)) \\equiv 0',
                    note: 'The guaranteed existence proof uses the Banach contraction mapping theorem (fixed-point iteration).',
                  },
                  {
                    label: 'Differentiate the identity F(x, g(x)) = 0 via chain rule',
                    tex: 'D_x F(x, g(x)) + D_y F(x, g(x))\\, Dg(x) = 0',
                    note: 'Valid on the entire neighborhood U because both F and g are C¹.',
                  },
                  {
                    label: 'Solve the linear system for Dg(x)',
                    tex: 'Dg(x) = -\\big[D_y F(x, g(x))\\big]^{-1} D_x F(x, g(x))',
                    note: 'For scalar loss L(y*), backprop solves one transposed system [D_y F]ᵀ v = ∇_y L — no need to unroll 100 Newton iterations!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Connection to Deep Equilibrium Models (DEQ)">
                  If a layer runs a root-finder to convergence <MathFormula tex="z^* = f_\theta(z^*, x)" />, define <MathFormula tex="F(\theta, z) = z - f_\theta(z, x) = 0" />.
                  Its Jacobian is <MathFormula tex="D_z F = I - J_{f_\theta}" />. Computing <MathFormula tex="\partial L/\partial\theta" /> uses only the converged state <MathFormula tex="z^*" />, giving <strong>constant O(1) memory</strong> independent of how many forward iterations were taken.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step 3 is one of the highest-leverage formulas in applied mathematics, robotics, economics (comparative statics), and modern machine learning.
                Instead of differentiating through every step of a root-finder or optimization loop, you only need the final converged solution <MathFormula tex="y^*" /> and a single linear solve with <MathFormula tex="D_y F" />.
              </p>
              <p>
                Wait — what happens if <MathFormula tex="D_y F" /> is nearly singular? Let&apos;s inspect that failure mode next.
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s3-triage',
          title: 'Staff Production Triage: Near-Singular Jacobians & Check',
          subtitle: 'Spotting fold singularities and condition-number blow-ups in IK, physics, and DEQs.',
          tag: 'Production Triage',
          fragments: 1,
          takeaway: 'When σ_min(D_y F) → 0, implicit gradients explode as 1/σ_min — damp with Levenberg–Marquardt regularization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="pitfall" title="Production Failure Mode: Singularities & Exploding Implicit Gradients">
                <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.15rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                  <li><strong>Symptom:</strong> NaN gradients in a differentiable simulator, Deep Equilibrium layer, or robot inverse-kinematics (IK) solver right when an arm stretches straight (elbow singularity).</li>
                  <li><strong>Root Cause:</strong> <MathFormula tex="\sigma_{\min}(D_y F) \to 0" />, so <MathFormula tex="\|(D_y F)^{-1}\| = 1/\sigma_{\min} \to \infty" />. Small forward solver tolerance errors get amplified into gigantic wrong gradients!</li>
                  <li><strong>Mitigation:</strong> Check residual <MathFormula tex="\|F(x, y^*)\|" /> before differentiating, monitor smallest singular value / Jacobian norm, and apply damped pseudoinverse <MathFormula tex="(J^{\mathsf{T}} J + \lambda I)^{-1} J^{\mathsf{T}}" /> near singularities.</li>
                </ul>
              </Callout>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="For F(x, y) = x³ + y³ − 3xy = 0 (the Folium of Descartes), at which point does the Implicit Function Theorem fail to guarantee a local function y = g(x)?"
                  options={[
                    { id: 'a', label: 'At (3/2, 3/2) because x = y.' },
                    { id: 'b', label: 'At (1, 1) because F(1, 1) = −1.' },
                    { id: 'c', label: 'Nowhere — polynomials are always globally invertible.' },
                    { id: 'd', label: 'At (0, 0), because ∂F/∂y = 3y² − 3x vanishes at (0, 0) (self-intersection node).' },
                  ]}
                  correctId="d"
                  explanation="At (0, 0), F(0,0) = 0 and ∂F/∂y = 3(0)² − 3(0) = 0. Indeed the curve crosses itself with both a horizontal and vertical branch at the origin, so no single-valued y = g(x) exists there. (At (3/2, 3/2), ∂F/∂y = 27/4 − 9/2 = 9/4 ≠ 0, so it is a completely regular point!)"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a production pipeline uses implicit differentiation, always ask two questions: (1) Did the forward solver actually converge to <MathFormula tex="F(x, y^*) \approx 0" />?
                If you stop early, your backward linear system evaluates the Jacobian at the wrong point! (2) How close is <MathFormula tex="D_y F" /> to singular?
              </p>
              <p>
                Notice also the subtle detail in Option A vs. Option D: at <MathFormula tex="(3/2, 3/2)" />, <MathFormula tex="\partial F/\partial y \neq 0" /> (though <MathFormula tex="\partial F/\partial x = 0" />, which means a horizontal tangent — fine for <MathFormula tex="y = g(x)" />, bad only for <MathFormula tex="x = h(y)" />!).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'calc-05-s4-lagrange-lab',
      number: '5.2.2',
      title: 'Lagrange Multipliers Geometry & Interactive Lab',
      depth: 'sota',
      summary:
        'Understand equality-constrained extrema geometrically via contour tangency ∇f = λ∇g, interpret λ as sensitivity (shadow price), explore live in the interactive lab, and connect to 2024–2026 implicit neural SDFs.',
      terms: [
        'Lagrange multiplier',
        'Level-set tangency',
        'Shadow price (envelope theorem)',
        'LICQ regularity condition',
        'Eikonal constraint',
        'Manifold optimization',
      ],
      slides: [
        {
          id: 'calc-05-s4-vocab',
          title: 'Constrained Optimization Geometry (Vocabulary Primer)',
          subtitle: 'You cannot just set ∇f = 0 when you are forced to stay on a surface g(x) = c.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'At a constrained optimum on g(x) = c, no legal tangent move can change f — meaning ∇f must point purely along ∇g.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">The Problem & Symbols</div>
                <MathFormula
                  display
                  tex="\min_{x \in \mathbb{R}^n} \; f(x) \quad \text{subject to} \quad g(x) = c"
                />
                <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="f" /> is the scalar <strong>objective</strong>, <MathFormula tex="g(x) = c" /> is the{' '}
                  <strong>equality constraint</strong>, and the <strong>Lagrangian</strong> is{' '}
                  <MathFormula tex="\mathcal{L}(x, \lambda) = f(x) - \lambda(g(x) - c)" />.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Plain-English Key Terms</div>
                <ul style={{ fontSize: '0.81rem', margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                  <li><strong>Regularity (LICQ):</strong> constraint gradients <MathFormula tex="\nabla g_i(x^*)" /> are linearly independent (e.g., <MathFormula tex="\nabla g \neq 0" />).</li>
                  <li><strong>Lagrange multiplier <MathFormula tex="\lambda" />:</strong> proportionality constant in <MathFormula tex="\nabla f = \lambda \nabla g" />.</li>
                  <li><strong>Shadow price:</strong> <MathFormula tex="\lambda = df^*/dc" /> measures how fast the optimal value shifts when you relax <MathFormula tex="c" />.</li>
                </ul>
              </div>
              <Fragment index={1} style={{ gridColumn: '1 / -1' }}>
                <Callout kind="invariant" title="Sibling Boundary Note">
                  Here in <strong>Calculus</strong> we focus on the smooth geometric theorem <MathFormula tex="\nabla f = \lambda \nabla g" /> on manifolds.
                  Inequality constraints, complementary slackness, dual ascent, and convex KKT solvers live in the <strong>Optimization</strong> handbook (<code>optim</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you are hiking along a fenced trail <MathFormula tex="g(x, y) = c" /> trying to reach the highest elevation <MathFormula tex="f(x, y)" />.
                The peak of the mountain probably lies off the trail, so <MathFormula tex="\nabla f \neq 0" /> at your best legal spot!
              </p>
              <p>
                Instead, you stop walking when the trail becomes flat with respect to elevation — meaning every contour line of height <MathFormula tex="f" /> just <em>kisses</em> (is tangent to) the trail <MathFormula tex="g = c" />.
                Because both gradients are perpendicular to their own curves, tangency forces <MathFormula tex="\nabla f" /> and <MathFormula tex="\nabla g" /> to point along the exact same line: <MathFormula tex="\nabla f = \lambda \nabla g" />!
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s4-geometry',
          title: 'Crossing vs. Tangency on Level Sets',
          subtitle: 'If ∇f and ∇g are not parallel, you can always slide along the constraint to do better.',
          tag: 'Geometric Intuition',
          fragments: 0,
          takeaway: 'Necessity condition: ∇f(x*) ∈ span{∇g₁(x*), …, ∇g_k(x*)} whenever the constraint gradients are independent.',
          visual: <LagrangeGeometrySvg />,
          notes: (
            <>
              <p>
                Compare the left and right panels carefully. On the left, the blue contour ellipse slices straight across the dashed purple constraint curve.
                If you take a tiny step <MathFormula tex="v" /> tangent to the constraint (<MathFormula tex="\nabla g \cdot v = 0" />), the dot product <MathFormula tex="\nabla f \cdot v" /> is nonzero — so moving along <MathFormula tex="+v" /> raises <MathFormula tex="f" /> and moving along <MathFormula tex="-v" /> lowers <MathFormula tex="f" />. Therefore a crossing point can <em>never</em> be a local extremum!
              </p>
              <p>
                On the right, <MathFormula tex="\nabla f" /> is parallel to <MathFormula tex="\nabla g" />, so <MathFormula tex="\nabla f \cdot v = 0" /> for every tangent vector <MathFormula tex="v" />.
                Setting <MathFormula tex="\nabla_{x,\lambda} \mathcal{L}(x, \lambda) = 0" /> encodes both <MathFormula tex="\nabla f = \lambda \nabla g" /> and feasibility <MathFormula tex="g(x) = c" /> in one compact system.
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s4-worked',
          title: 'Worked Example: Maximize xy Subject to x + 2y = 12',
          subtitle: 'Solve by hand and verify the shadow-price meaning λ = df*/dc.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'Always verify the shadow price λ ≈ Δf*/Δc — it turns abstract multipliers into tangible marginal values.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Lagrange System for f(x, y) = xy, g(x, y) = x + 2y = 12"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Write ∇f = λ∇g and constraint',
                    tex: 'y = \\lambda, \\qquad x = 2\\lambda, \\qquad x + 2y = 12',
                    note: 'Since ∇f = (y, x) and ∇g = (1, 2) ≠ (0, 0), LICQ holds everywhere.',
                  },
                  {
                    label: 'Substitute x and y into the constraint',
                    tex: '2\\lambda + 2(\\lambda) = 12 \\implies 4\\lambda = 12 \\implies \\lambda = 3',
                    note: 'Therefore x* = 6, y* = 3, and optimal value f*(12) = 6 × 3 = 18.',
                  },
                  {
                    label: 'Verify the Envelope / Shadow Price Theorem',
                    tex: 'f^*(c) = \\frac{c^2}{8} \\implies \\frac{df^*}{dc}\\Big|_{c=12} = \\frac{2(12)}{8} = 3 = \\lambda!',
                    note: 'Increasing the budget c from 12 to 12.1 raises optimal xy from 18.00 to ≈ 18.30 (+0.30 ≈ λ · 0.1).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Watch for ∇g = 0!">
                  Lagrange multipliers can <em>miss</em> an optimum if <MathFormula tex="\nabla g(x^*) = 0" /> (for example minimizing <MathFormula tex="x" /> on the cusp <MathFormula tex="y^2 = x^3" /> gives optimum <MathFormula tex="(0,0)" /> where <MathFormula tex="\nabla g = (0,0)" /> while <MathFormula tex="\nabla f = (1,0)" />!). Always check singular constraint points separately.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how fast that was: three lines of algebra gave both the optimal point <MathFormula tex="(6, 3)" /> and the exact marginal value <MathFormula tex="\lambda = 3" /> of loosening the budget by one unit.
              </p>
              <p>
                Also remember: <MathFormula tex="\nabla f = \lambda \nabla g" /> is only a <strong>necessary</strong> condition for stationary points — it catches maxima, minima, and constrained saddles alike. You must still compare values or check curvature on the tangent subspace to confirm whether a candidate is a min or a max.
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s4-lab',
          title: 'Interactive Lab: Drag the Probe to Hit ∇f ∥ ∇g',
          subtitle: 'Explore directional derivatives, Hessian curvature, and Lagrange tangency live.',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway: 'Everywhere on the circle constraint, D_u f along the tangent vanishes precisely when angle(∇f, ∇g) = 0°.',
          visual: <GradientJacobianLagrangeLab />,
          notes: (
            <>
              <p>
                Try dragging the probe point around the contour plot! Notice three live invariants simultaneously:
              </p>
              <ol>
                <li>Switch the constraint off and drag the green direction slider <MathFormula tex="\theta" /> until <MathFormula tex="D_u f" /> peaks — you will see the green arrow align exactly with the blue gradient <MathFormula tex="\nabla f" />.</li>
                <li>Turn the circle constraint back on and drag along the dashed purple circle: watch the angle between <MathFormula tex="\nabla f" /> and <MathFormula tex="\nabla g" /> drop to <strong>0°</strong> at the exact constrained extrema (or click <em>Snap to ∇f ∥ ∇g</em>).</li>
                <li>Switch to the <strong>Hyperbolic Saddle</strong> surface and inspect the Hessian card: opposite-signed eigenvalues (<MathFormula tex="\lambda_1 = +2, \lambda_2 = -2" />) immediately signal a saddle at the origin!</li>
              </ol>
            </>
          ),
        },
        {
          id: 'calc-05-s4-sota',
          title: '2024–2026 SOTA: Neural Implicit SDFs, Eikonal & Check',
          subtitle: 'How gradients, Jacobians, and constraints drive modern 3D geometry and physics-informed ML.',
          tag: 'SOTA & Check',
          fragments: 1,
          takeaway: 'For a valid Signed Distance Function f(x), the eikonal constraint ‖∇f(x)‖ = 1 makes ∇f the exact unit surface normal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Neural SDFs &amp; 3D Reconstruction</div>
                  <p style={{ fontSize: '0.82rem', margin: 0 }}>
                    Implicit neural fields represent 3D shapes as zero level sets <MathFormula tex="\{x \in \mathbb{R}^3 : f_\theta(x) = 0\}" />.
                    Adding an <strong>eikonal penalty</strong> <MathFormula tex="(\|\nabla_x f_\theta(x)\| - 1)^2" /> enforces distance metric behavior and guarantees smooth outward normals <MathFormula tex="n = \nabla_x f_\theta" />.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Riemannian &amp; Equivariant Constraints</div>
                  <p style={{ fontSize: '0.82rem', margin: 0 }}>
                    Training parameters on spheres, Stiefel manifolds, or <MathFormula tex="\mathrm{SO}(3)" /> rotations projects Euclidean gradients onto the tangent space perpendicular to <MathFormula tex="\nabla g" /> — a direct geometric descendant of Lagrange multipliers!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="You maximize f(x, y) subject to g(x, y) = 10 and find an optimum with Lagrange multiplier λ = 4.5 (using ∇f = λ∇g). Approximately how much does the maximum value f* increase if the constraint changes to g(x, y) = 10.2?"
                  options={[
                    { id: 'a', label: 'About +0.90 (since Δf* ≈ λ · Δc = 4.5 × 0.2).' },
                    { id: 'b', label: 'About +4.50 regardless of Δc.' },
                    { id: 'c', label: 'About +0.20 (multiplier does not affect f*).' },
                    { id: 'd', label: 'About +22.5 (dividing Δc by λ).' },
                  ]}
                  correctId="a"
                  explanation="By the Envelope Theorem (shadow price interpretation), df*/dc = λ evaluated at the optimum. Therefore Δf* ≈ λ·Δc = 4.5 × 0.2 = 0.90."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything in Chapter 5 converges in modern 3D vision and scientific AI: zero level sets define shapes, gradients give surface normals, Hessians measure surface curvature (mean &amp; Gaussian curvature!), implicit differentiation backprops through equilibrium constraints, and Lagrange geometry governs constrained updates on manifolds.
              </p>
              <p>
                Next, in Chapter 6, we reverse differentiation and integrate over curved regions, coordinate transforms, and 3D fields!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
