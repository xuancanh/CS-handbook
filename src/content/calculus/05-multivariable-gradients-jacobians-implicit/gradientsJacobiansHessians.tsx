import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function MultivarPrimerSvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Vocabulary primer mapping multivariable calculus objects from scalar functions in R^n to partial derivatives, directional derivatives, gradient vectors, and total differentiability"
    >
      <rect x="14" y="14" width="186" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="38" fontSize="11.5" fontWeight="700" fill="var(--accent)">1. Partial ∂f/∂xᵢ</text>
      <text x="28" y="60" fontSize="9.8" fill="var(--text-secondary)">Freeze all coordinates</text>
      <text x="28" y="75" fontSize="9.8" fill="var(--text-secondary)">except xᵢ and take a</text>
      <text x="28" y="90" fontSize="9.8" fill="var(--text-secondary)">1D slope along axis eᵢ.</text>
      <rect x="28" y="108" width="158" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="107" y="128" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">lim (f(a+heᵢ)−f(a))/h</text>
      <text x="107" y="143" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">axis-aligned only</text>
      <text x="28" y="180" fontSize="9.1" fill="var(--danger)" fontWeight="600">Blind to diagonals!</text>
      <text x="28" y="196" fontSize="8.9" fill="var(--text-muted)">Can exist even if f breaks</text>

      <rect x="216" y="14" width="186" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="230" y="38" fontSize="11.5" fontWeight="700" fill="var(--teal)">2. Directional D_u f</text>
      <text x="230" y="60" fontSize="9.8" fill="var(--text-secondary)">Rate of change along</text>
      <text x="230" y="75" fontSize="9.8" fill="var(--text-secondary)">ANY unit direction</text>
      <text x="230" y="90" fontSize="9.8" fill="var(--text-secondary)">vector u (‖u‖ = 1).</text>
      <rect x="230" y="108" width="158" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="309" y="128" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">lim (f(a+hu)−f(a))/h</text>
      <text x="309" y="143" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">any compass heading</text>
      <text x="230" y="180" fontSize="9.1" fill="var(--teal)" fontWeight="600">Still not enough alone!</text>
      <text x="230" y="196" fontSize="8.9" fill="var(--text-muted)">Rays can stay smooth yet</text>

      <rect x="418" y="14" width="186" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="432" y="38" fontSize="11.5" fontWeight="700" fill="var(--purple)">3. Gradient ∇f(a)</text>
      <text x="432" y="60" fontSize="9.8" fill="var(--text-secondary)">Column vector collecting</text>
      <text x="432" y="75" fontSize="9.8" fill="var(--text-secondary)">all n partial derivatives</text>
      <text x="432" y="90" fontSize="9.8" fill="var(--text-secondary)">at point a ∈ ℝⁿ.</text>
      <rect x="432" y="108" width="158" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="511" y="128" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">(∂f/∂x₁, …, ∂f/∂xₙ)ᵀ</text>
      <text x="511" y="143" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">points steepest uphill</text>
      <text x="432" y="180" fontSize="9.1" fill="var(--purple)" fontWeight="600">⊥ to level set f = c</text>
      <text x="432" y="196" fontSize="8.9" fill="var(--text-muted)">when f is differentiable</text>

      <rect x="620" y="14" width="186" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="634" y="38" fontSize="11.5" fontWeight="700" fill="var(--ok)">4. Total Diff (Fréchet)</text>
      <text x="634" y="60" fontSize="9.8" fill="var(--text-secondary)">A single flat tangent</text>
      <text x="634" y="75" fontSize="9.8" fill="var(--text-secondary)">hyperplane hugs f(a+h)</text>
      <text x="634" y="90" fontSize="9.8" fill="var(--text-secondary)">from ALL directions.</text>
      <rect x="634" y="108" width="158" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="713" y="128" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">error / ‖h‖ → 0</text>
      <text x="713" y="143" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">linear map L(h) = ∇f·h</text>
      <text x="634" y="180" fontSize="9.1" fill="var(--ok)" fontWeight="600">Gold standard!</text>
      <text x="634" y="196" fontSize="8.9" fill="var(--text-muted)">Implies continuity + D_u f</text>
    </svg>
  );
}

function TangentVsRidgeSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a smooth differentiable tangent plane and a non-differentiable sharp cross ridge where partial derivatives exist only along axes"
    >
      {/* Left panel: Smooth tangent plane */}
      <rect x="14" y="12" width="388" height="200" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="32" y="36" fontSize="11.5" fontWeight="700" fill="var(--ok)">Differentiable Surface (Smooth Bowl)</text>
      <path d="M 56 168 Q 208 42 360 168" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      <polygon points="118,128 298,84 268,148 88,192" fill="var(--ok)" fillOpacity="0.16" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="5 3" />
      <circle cx="208" cy="105" r="5" fill="var(--ok)" />
      <line x1="208" y1="105" x2="278" y2="90" stroke="var(--accent)" strokeWidth="2" />
      <line x1="208" y1="105" x2="176" y2="145" stroke="var(--purple)" strokeWidth="2" />
      <text x="285" y="92" fontSize="9.5" fontWeight="600" fill="var(--accent)">∂f/∂x</text>
      <text x="142" y="156" fontSize="9.5" fontWeight="600" fill="var(--purple)">∂f/∂y</text>
      <text x="208" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Every approach angle lands on the SAME flat plane: D_u f = ∇f · u
      </text>

      {/* Right panel: Broken ridge */}
      <rect x="418" y="12" width="388" height="200" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="436" y="36" fontSize="11.5" fontWeight="700" fill="var(--danger)">Pathological Ridge: xy / (x² + y²) at (0, 0)</text>
      {/* Flat x-axis and y-axis */}
      <line x1="470" y1="138" x2="754" y2="138" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="612" y1="68" x2="612" y2="178" stroke="var(--ok)" strokeWidth="2.2" />
      {/* Elevated diagonal y = x */}
      <line x1="510" y1="104" x2="714" y2="104" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="6 3" />
      <line x1="612" y1="138" x2="612" y2="104" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="612" cy="138" r="5" fill="var(--text)" />
      <circle cx="612" cy="104" r="4.5" fill="var(--danger)" />
      <text x="720" y="106" fontSize="9.3" fontWeight="600" fill="var(--danger)">y = x: f = +½</text>
      <text x="720" y="142" fontSize="9.3" fontWeight="600" fill="var(--ok)">axes: f = 0</text>
      <text x="612" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Partials ∂f/∂x = ∂f/∂y = 0 exist, yet limit at (0,0) DOES NOT EXIST!
      </text>
    </svg>
  );
}

function JacobianGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Local linear approximation of a vector map F from R^2 to R^2 showing a unit square mapped to a sheared parallelogram by Jacobian J_F"
    >
      <defs>
        <marker id="jac-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Input space */}
      <rect x="16" y="18" width="212" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="40" fontSize="11" fontWeight="700" fill="var(--text)">Input Space ℝⁿ</text>
      <rect x="68" y="88" width="76" height="76" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="68" cy="164" r="4" fill="var(--accent)" />
      <text x="58" y="178" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <text x="106" y="179" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">dx₁</text>
      <text x="48" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">dx₂</text>
      <text x="122" y="64" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Tiny square dx</text>

      {/* Arrow */}
      <line x1="238" y1="110" x2="310" y2="110" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#jac-arr)" />
      <text x="274" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">F(x)</text>
      <text x="274" y="128" textAnchor="middle" fontSize="9" fill="var(--text-muted)">local map J_F</text>

      {/* Output space */}
      <rect x="320" y="18" width="222" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="334" y="40" fontSize="11" fontWeight="700" fill="var(--text)">Output Space ℝᵐ</text>
      <polygon points="366,158 468,142 504,76 402,92" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="366" cy="158" r="4" fill="var(--ok)" />
      <text x="352" y="174" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">F(a)</text>
      <text x="424" y="166" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--accent)">∂F/∂x₁ dx₁</text>
      <text x="354" y="114" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">∂F/∂x₂</text>
      <text x="436" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Area × |det J|</text>

      {/* Chain rule box */}
      <rect x="558" y="18" width="246" height="184" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="574" y="42" fontSize="11" fontWeight="700" fill="var(--purple)">Chain Rule = Matrix Product</text>
      <text x="574" y="68" fontSize="9.6" fill="var(--text-secondary)">Compose G(F(x)):</text>
      <rect x="574" y="80" width="214" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="681" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">J_(G∘F)(a) = J_G(F(a)) · J_F(a)</text>
      <text x="574" y="148" fontSize="9.3" fill="var(--text-secondary)">Columns of J_F = pushed-forward</text>
      <text x="574" y="163" fontSize="9.3" fill="var(--text-secondary)">basis vectors (JVP direction).</text>
      <text x="574" y="182" fontSize="9.3" fill="var(--text-secondary)">Rows of J_F = component gradients.</text>
    </svg>
  );
}

const JACOBIAN_CODE = `import numpy as np

def central_jacobian(F, x, eps=1e-6):
    """Numerical Jacobian J_ij = dF_i / dx_j via O(eps^2) central differences."""
    x = np.asarray(x, dtype=float)
    f0 = np.asarray(F(x), dtype=float)
    m, n = f0.size, x.size
    J = np.zeros((m, n))
    for j in range(n):
        step = np.zeros(n)
        step[j] = eps
        J[:, j] = (np.asarray(F(x + step)) - np.asarray(F(x - step))) / (2.0 * eps)
    return J

def polar_to_cart(p):
    r, theta = p
    return np.array([r * np.cos(theta), r * np.sin(theta)])

p0 = np.array([2.0, np.pi / 3.0])
J_num = central_jacobian(polar_to_cart, p0)
J_exact = np.array([
    [np.cos(p0[1]), -p0[0] * np.sin(p0[1])],
    [np.sin(p0[1]),  p0[0] * np.cos(p0[1])],
])
print("Max |J_num - J_exact|:", np.max(np.abs(J_num - J_exact)))
print("det(J) =", np.linalg.det(J_num), "expected r =", p0[0])

# Verify Clairaut symmetry H_xy == H_yx for f(x, y) = exp(x * y) + sin(x^2 + y)
def f(z):
    x, y = z
    return np.exp(x * y) + np.sin(x * x + y)

def grad_f(z, eps=1e-6):
    return central_jacobian(lambda u: np.array([f(u)]), z, eps)[0]

z0 = np.array([0.7, 1.1])
H = central_jacobian(grad_f, z0, eps=1e-5)
print("Clairaut asymmetry |H[0,1] - H[1,0]|:", abs(H[0, 1] - H[1, 0]))`;

export const gradientsJacobiansHessiansTopic: Topic = {
  id: 'calc-05-gradients-jacobians-hessians',
  number: '5.1',
  title: 'Directional Derivatives, Jacobians & Hessians',
  summary:
    'Why partial derivatives alone fail in R^n, Fréchet total differentiability, the gradient as steepest ascent, Jacobian matrices as local linear maps, the multivariable chain rule, Clairaut symmetry, and Hessian curvature classification.',
  status: 'ready',
  sections: [
    {
      id: 'calc-05-s1-directional-total-diff',
      number: '5.1.1',
      title: 'Directional Derivatives vs. Total Differentiability',
      depth: 'concept',
      summary:
        'Move cleanly from 1D slopes to R^n: define partial derivatives, directional derivatives, gradients, and total (Fréchet) differentiability with zero gaps.',
      terms: [
        'Partial derivative',
        'Directional derivative',
        'Gradient vector',
        'Fréchet differentiability',
        'Tangent hyperplane',
        'Cauchy–Schwarz inequality',
      ],
      slides: [
        {
          id: 'calc-05-s1-vocab',
          title: 'Why 1D Slopes Break in ℝⁿ (Vocabulary Primer)',
          subtitle: 'In multiple dimensions, infinitely many paths approach a point — axis slopes alone can lie.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Total (Fréchet) differentiability requires one flat linear map to fit from every direction simultaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MultivarPrimerSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Motivating Question">
                  In 1D calculus, a function with a derivative at <MathFormula tex="a" /> is automatically continuous and has a unique tangent line. In{' '}
                  <MathFormula tex="\mathbb{R}^2" />, can both <MathFormula tex="\partial f/\partial x" /> and <MathFormula tex="\partial f/\partial y" /> equal{' '}
                  <MathFormula tex="0" /> at the origin while <MathFormula tex="f" /> jumps violently along the diagonal <MathFormula tex="y = x" />?{' '}
                  <strong>Yes!</strong> That is why multivariable calculus distinguishes <em>partials</em> from <em>total differentiability</em>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to multivariable calculus! In one dimension, you can only approach a point <MathFormula tex="a" /> from the left or the right.
                In <MathFormula tex="\mathbb{R}^n" /> (an <MathFormula tex="n" />-dimensional space of real vectors <MathFormula tex="(x_1, \dots, x_n)" />),
                you can approach <MathFormula tex="a" /> along lines, diagonals, parabolas, or spirals.
              </p>
              <p>
                Read the four cards on the canvas from left to right: a <strong>partial derivative</strong> freezes every variable except one;
                a <strong>directional derivative</strong> measures slope along any unit vector <MathFormula tex="u" /> (length <MathFormula tex="\|u\|=1" />);
                the <strong>gradient</strong> <MathFormula tex="\nabla f(a)" /> packs all partials into one vector; and{' '}
                <strong>total (Fréchet) differentiability</strong> guarantees that one flat hyperplane matches the surface in every direction at once.
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s1-geometry',
          title: 'Smooth Tangent Plane vs. Pathological Ridge',
          subtitle: 'Visualizing why axis-aligned derivatives miss diagonal jumps.',
          tag: 'Geometric Intuition',
          fragments: 1,
          takeaway: 'Continuity of all partial derivatives (C¹) is sufficient to guarantee total differentiability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TangentVsRidgeSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">When Tangent Planes Work (C¹)</div>
                    <p style={{ fontSize: '0.84rem', margin: 0 }}>
                      If all partials <MathFormula tex="\partial f/\partial x_i" /> exist and are <strong>continuous</strong> near <MathFormula tex="a" />,
                      then <MathFormula tex="f" /> is guaranteed totally differentiable at <MathFormula tex="a" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Partials Fail on Ridges</div>
                    <p style={{ fontSize: '0.84rem', margin: 0 }}>
                      Even if <em>every</em> directional derivative exists along straight rays (e.g., a parabolic seam), the surface can still fail to be flat — you need uniform error{' '}
                      <MathFormula tex="o(\|h\|)" /> over all <MathFormula tex="h \to 0" />.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the green panel on the left: the smooth bowl rests snugly against a single dashed tangent plane at the point.
                Moving a tiny step <MathFormula tex="h = (\Delta x, \Delta y)" /> changes height by approximately{' '}
                <MathFormula tex="\frac{\partial f}{\partial x}\Delta x + \frac{\partial f}{\partial y}\Delta y" />, and the gap between curved surface and flat plane shrinks faster than <MathFormula tex="\|h\|" />.
              </p>
              <p>
                Now contrast that with the red panel on the right: <MathFormula tex="f(x, y) = \frac{xy}{x^2 + y^2}" /> with <MathFormula tex="f(0,0) = 0" />.
                Along the <MathFormula tex="x" />-axis (<MathFormula tex="y = 0" />), <MathFormula tex="f" /> is identically <MathFormula tex="0" />.
                Along the <MathFormula tex="y" />-axis (<MathFormula tex="x = 0" />), <MathFormula tex="f" /> is also identically <MathFormula tex="0" />.
                Yet along the diagonal <MathFormula tex="y = x" />, <MathFormula tex="f(x, x) = x^2/(2x^2) = \frac{1}{2}" /> everywhere — even infinitesimally close to <MathFormula tex="(0,0)" />!
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s1-worked',
          title: 'Worked Example: Directional Slope & Path Test by Hand',
          subtitle: 'Compute ∇f, D_u f along a 3-4-5 vector, and disprove a limit using y = mx.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway: 'Two paths giving different limits immediately prove a multivariable limit does not exist.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Example A: f(x, y) = x²y + 3y at (1, 2)</div>
                <MathFormula
                  display
                  tex="\frac{\partial f}{\partial x} = 2xy = 2(1)(2) = 4, \quad \frac{\partial f}{\partial y} = x^2 + 3 = 1 + 3 = 4"
                />
                <MathFormula display tex="\nabla f(1, 2) = \begin{bmatrix} 4 \\ 4 \end{bmatrix}" />
                <Fragment index={1}>
                  <p style={{ fontSize: '0.83rem', margin: '0.45rem 0 0.25rem' }}>
                    Along unit direction <MathFormula tex="u = \left(\tfrac{3}{5}, \tfrac{4}{5}\right)" /> (check:{' '}
                    <MathFormula tex="(3/5)^2 + (4/5)^2 = 1" />):
                  </p>
                  <MathFormula
                    display
                    tex="D_u f(1,2) = \nabla f \cdot u = 4\cdot\tfrac{3}{5} + 4\cdot\tfrac{4}{5} = \tfrac{28}{5} = 5.6"
                  />
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                    Steepest ascent direction is <MathFormula tex="\frac{\nabla f}{\|\nabla f\|} = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)" /> with max slope{' '}
                    <MathFormula tex="\|\nabla f\| = 4\sqrt{2} \approx 5.657" />. Notice <MathFormula tex="5.6 < 5.657" />!
                  </p>
                </Fragment>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Example B: Testing xy / (x² + y²) at (0, 0)</div>
                <p style={{ fontSize: '0.83rem', margin: '0 0 0.35rem' }}>
                  Approach along line <MathFormula tex="y = mx" /> with <MathFormula tex="x \to 0" />:
                </p>
                <MathFormula
                  display
                  tex="f(x, mx) = \frac{x(mx)}{x^2 + m^2 x^2} = \frac{m}{1 + m^2}"
                />
                <Fragment index={2}>
                  <p style={{ fontSize: '0.83rem', margin: '0.45rem 0 0.25rem' }}>
                    Plug in two slopes <MathFormula tex="m = 0" /> and <MathFormula tex="m = 1" />:
                  </p>
                  <MathFormula
                    display
                    tex="m = 0 \Rightarrow 0, \qquad m = 1 \Rightarrow \tfrac{1}{2} \neq 0"
                  />
                  <Callout kind="pitfall" title="Limit Does Not Exist">
                    Because <MathFormula tex="0 \neq \tfrac{1}{2}" />, the function is discontinuous at <MathFormula tex="(0,0)" /> and therefore NOT differentiable there — even though both axis partials equal <MathFormula tex="0" />.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Example A, always check that <MathFormula tex="u" /> is normalized to length 1 before computing <MathFormula tex="\nabla f \cdot u" />.
                Forgetting to divide by <MathFormula tex="\|v\|" /> is the single most common exam and interview mistake — it scales your slope by the length of the vector!
              </p>
              <p>
                In Example B, substituting <MathFormula tex="y = mx" /> cancels <MathFormula tex="x^2" /> cleanly and leaves a value that depends on the slope <MathFormula tex="m" />.
                Note the asymmetry: showing two paths disagree <em>disproves</em> a limit, whereas matching along every straight line is still not enough to prove a limit (you also must bound parabolic paths or switch to polar coordinates <MathFormula tex="r \to 0" />).
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s1-formal',
          title: 'Formal Fréchet Definition, Cauchy–Schwarz & Check',
          subtitle: 'Why the gradient points orthogonally to level sets and maximally uphill.',
          tag: 'Theorem & Check',
          fragments: 1,
          takeaway: 'D_u f(a) = ‖∇f(a)‖ cos θ is maximized at θ = 0 (gradient), minimized at θ = π, and zero at θ = π/2 (level curve).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Definition: Total (Fréchet) Differentiability at a ∈ ℝⁿ</div>
                <MathFormula
                  display
                  tex="\lim_{h \to 0} \frac{\left| f(a + h) - f(a) - \nabla f(a)^{\mathsf{T}} h \right|}{\|h\|} = 0"
                />
                <p style={{ fontSize: '0.82rem', margin: '0.2rem 0 0', color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="h \in \mathbb{R}^n" /> is the displacement vector, <MathFormula tex="\|h\| = \sqrt{\sum h_i^2}" /> is Euclidean norm, and{' '}
                  <MathFormula tex="\nabla f(a)^{\mathsf{T}} h" /> is the best linear approximation. Setting <MathFormula tex="h = t u" /> (<MathFormula tex="\|u\|=1" />) yields{' '}
                  <MathFormula tex="D_u f(a) = \nabla f(a) \cdot u = \|\nabla f(a)\|\cos\theta" /> (where <MathFormula tex="\theta" /> is the angle between <MathFormula tex="\nabla f(a)" /> and <MathFormula tex="u" />).
                </p>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A smooth temperature field T(x, y) has ∇T(2, 1) = (6, −8) °C/m. Which statement is guaranteed true?"
                  options={[
                    { id: 'a', label: 'Moving along vector v = (3, 4) increases T at rate 6·3 − 8·4 = −14 °C/m.' },
                    { id: 'b', label: 'The maximum rate of temperature increase is 10 °C/m, and walking along (4, 3) keeps T locally constant.' },
                    { id: 'c', label: 'Both partial derivatives could still fail to match the tangent plane.' },
                    { id: 'd', label: 'The minimum rate of temperature change is 0 °C/m.' },
                  ]}
                  correctId="b"
                  explanation="‖∇T‖ = √(6² + (−8)²) = 10 °C/m is the maximum directional derivative (steepest ascent). For unit direction u, D_u T = ∇T·u; checking (6, −8)·(4, 3) = 24 − 24 = 0 confirms (4, 3) is tangent to the isotherm (level curve). Option A forgot to normalize v = (3, 4) by its length 5!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the angle formula <MathFormula tex="D_u f = \|\nabla f\| \cos\theta" /> (directly from Cauchy–Schwarz, <MathFormula tex="|\nabla f \cdot u| \le \|\nabla f\|\|u\|" />) explains three geometric facts simultaneously:
                at <MathFormula tex="\theta = 0" />, you climb fastest; at <MathFormula tex="\theta = \pi" />, you descend fastest (gradient descent!); and at <MathFormula tex="\theta = \pi/2" />, your height stays constant, which means <MathFormula tex="\nabla f" /> is always <strong>perpendicular</strong> to the level set <MathFormula tex="f(x) = c" />.
              </p>
              <p>
                This perpendicularity fact will be the exact geometric key to Lagrange multipliers in Section 5.4!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'calc-05-s2-jacobians-hessians',
      number: '5.1.2',
      title: 'Jacobians, Multivariable Chain Rule & Hessians',
      depth: 'mechanism',
      summary:
        'Generalize the gradient to vector-valued maps F: R^n → R^m, compose derivatives via matrix multiplication, verify Clairaut symmetry, and classify critical points via the Hessian.',
      terms: [
        'Jacobian matrix',
        'Multivariable chain rule',
        'Pushforward / JVP',
        'Hessian matrix',
        'Clairaut–Schwarz theorem',
        'Leading principal minors',
      ],
      slides: [
        {
          id: 'calc-05-s2-vocab',
          title: 'From Scalar Gradients to Jacobian Matrices (Primer)',
          subtitle: 'When outputs are vectors F(x) ∈ ℝᵐ, the derivative becomes an m × n matrix J_F.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Every entry J_ij = ∂F_i/∂x_j measures how output component i responds to input component j.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <JacobianGeometrySvg />
              <Fragment index={1}>
                <MathFormula
                  display
                  tex="J_F(x) = \begin{bmatrix} \frac{\partial F_1}{\partial x_1} & \cdots & \frac{\partial F_1}{\partial x_n} \\ \vdots & \ddots & \vdots \\ \frac{\partial F_m}{\partial x_1} & \cdots & \frac{\partial F_m}{\partial x_n} \end{bmatrix} \in \mathbb{R}^{m \times n}, \qquad F(a + h) \approx F(a) + J_F(a)\,h"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a robot arm joint-angle vector <MathFormula tex="(\theta_1, \theta_2)" /> maps to a 2D hand position <MathFormula tex="(x, y) = F(\theta_1, \theta_2)" />.
                Each output coordinate has its own gradient row; stacking those <MathFormula tex="m" /> rows together produces the{' '}
                <MathFormula tex="m \times n" /> <strong>Jacobian matrix</strong> <MathFormula tex="J_F(a)" />.
              </p>
              <p>
                Geometrically, zooming infinitely close to <MathFormula tex="a" />, every smooth nonlinear map behaves like a linear matrix multiply <MathFormula tex="h \mapsto J_F(a) h" />:
                tiny squares warp into parallelograms whose area scales by <MathFormula tex="|\det J_F(a)|" /> (for square maps <MathFormula tex="m = n" />).
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s2-worked',
          title: 'Worked Example: Polar Jacobian & Chain Rule by Hand',
          subtitle: 'Differentiate F(r, θ) = (r cos θ, r sin θ) and compose with f(x, y) = x² + y².',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'Multivariable chain rule replaces scalar multiplication of slopes with matrix multiplication of Jacobians.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Chaining f(x, y) = x² + y² with Polar Map (x, y) = F(r, θ)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Compute Jacobian of polar map F(r, θ)',
                    tex: 'J_F(r,\\theta) = \\begin{bmatrix} \\partial x/\\partial r & \\partial x/\\partial \\theta \\\\ \\partial y/\\partial r & \\partial y/\\partial \\theta \\end{bmatrix} = \\begin{bmatrix} \\cos\\theta & -r\\sin\\theta \\\\ \\sin\\theta & r\\cos\\theta \\end{bmatrix}',
                    note: 'Check determinant: det(J_F) = r cos²θ − (−r sin²θ) = r(cos²θ + sin²θ) = r!',
                  },
                  {
                    label: 'Compute Jacobian (row gradient) of scalar f(x, y) = x² + y²',
                    tex: 'J_f(x, y) = \\begin{bmatrix} 2x & 2y \\end{bmatrix} = \\begin{bmatrix} 2r\\cos\\theta & 2r\\sin\\theta \\end{bmatrix}',
                    note: 'Evaluate J_f at the mapped output (x, y) = (r cos θ, r sin θ).',
                  },
                  {
                    label: 'Multiply Jacobians: J_(f∘F) = J_f(F(r, θ)) · J_F(r, θ)',
                    tex: '\\begin{bmatrix} 2r\\cos\\theta & 2r\\sin\\theta \\end{bmatrix} \\begin{bmatrix} \\cos\\theta & -r\\sin\\theta \\\\ \\sin\\theta & r\\cos\\theta \\end{bmatrix} = \\begin{bmatrix} 2r & 0 \\end{bmatrix}',
                    note: 'Left entry: 2r(cos²θ+sin²θ) = 2r. Right entry: −2r²cosθsinθ + 2r²sinθcosθ = 0!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Sanity Check">
                  Directly substituting gives <MathFormula tex="f(F(r, \theta)) = r^2" />, whose partials are indeed{' '}
                  <MathFormula tex="\partial(r^2)/\partial r = 2r" /> and <MathFormula tex="\partial(r^2)/\partial\theta = 0" />.
                  Matrix multiplication automatically tracks every intermediate dependency path and sums them!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the derivation card! Notice why the numerator layout (<MathFormula tex="J_F \in \mathbb{R}^{m \times n}" />) makes the chain rule effortless to remember:
                if <MathFormula tex="F: \mathbb{R}^n \to \mathbb{R}^m" /> and <MathFormula tex="G: \mathbb{R}^m \to \mathbb{R}^k" />, then
                <MathFormula tex="J_G" /> is <MathFormula tex="k \times m" /> and <MathFormula tex="J_F" /> is <MathFormula tex="m \times n" />, so the inner dimensions <MathFormula tex="m" /> cancel seamlessly.
              </p>
              <p>
                Every row of <MathFormula tex="J_{G\circ F}" /> is computed by summing over all intermediate variables — the exact mathematical generalization of the single-variable chain rule, and the backbone of backpropagation in Chapter 8.
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s2-hessian',
          title: 'Clairaut Symmetry & the Hessian Matrix in ℝⁿ',
          subtitle: 'Second-order Taylor approximation and classifying minima, maxima, and saddles.',
          tag: 'Second-Order Theory',
          fragments: 1,
          takeaway: 'For C² functions, mixed partials commute (H_ij = H_ji), making the Hessian symmetric.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Second-Order Taylor Expansion & Symmetric Hessian H_f</div>
                <MathFormula
                  display
                  tex="f(a + h) = f(a) + \nabla f(a)^{\mathsf{T}} h + \tfrac{1}{2}\, h^{\mathsf{T}} H_f(a)\, h + o(\|h\|^2), \qquad (H_f)_{ij} = \frac{\partial^2 f}{\partial x_i \,\partial x_j}"
                />
                <p style={{ fontSize: '0.82rem', margin: '0.25rem 0 0', color: 'var(--text-secondary)' }}>
                  <strong>Clairaut–Schwarz Theorem:</strong> If the mixed second partial derivatives <MathFormula tex="f_{xy}" /> and <MathFormula tex="f_{yx}" /> are both continuous on an open disk around <MathFormula tex="a" />, then <MathFormula tex="f_{xy}(a) = f_{yx}(a)" />. Hence <MathFormula tex="H_f = H_f^{\mathsf{T}}" /> is symmetric (real eigenvalues!).
                </p>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Local Minimum</div>
                    <p style={{ fontSize: '0.8rem', margin: 0 }}>
                      <MathFormula tex="\nabla f(a)=0" /> and <MathFormula tex="H_f \succ 0" /> (all eigenvalues <MathFormula tex="> 0" />). In 2D:{' '}
                      <MathFormula tex="f_{xx} > 0, \det H > 0" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Local Maximum</div>
                    <p style={{ fontSize: '0.8rem', margin: 0 }}>
                      <MathFormula tex="\nabla f(a)=0" /> and <MathFormula tex="H_f \prec 0" /> (all eigenvalues <MathFormula tex="< 0" />). In 2D:{' '}
                      <MathFormula tex="f_{xx} < 0, \det H > 0" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Saddle Point</div>
                    <p style={{ fontSize: '0.8rem', margin: 0 }}>
                      <MathFormula tex="\nabla f(a)=0" /> and <MathFormula tex="H_f" /> indefinite (mixed signs). In 2D:{' '}
                      <MathFormula tex="\det H = f_{xx}f_{yy} - f_{xy}^2 < 0" />.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Once <MathFormula tex="\nabla f(a) = 0" />, the linear term vanishes and the quadratic form <MathFormula tex="\frac{1}{2} h^{\mathsf{T}} H_f(a) h" /> dictates whether the surface curves up in every direction (bowl = minimum), down in every direction (cap = maximum), or up in some directions and down in others (Pringles chip = saddle).
              </p>
              <p>
                If <MathFormula tex="\det H = 0" /> (or an eigenvalue is <MathFormula tex="0" />), the second derivative test is <strong>inconclusive</strong> — think of <MathFormula tex="x^4 + y^4" /> (minimum) vs. <MathFormula tex="x^3 + y^3" /> (saddle), both having <MathFormula tex="H(0,0) = 0" />.
                For full spectral eigenvalue factorization details, cross-reference the Linear Algebra handbook (<code>linalg</code>).
              </p>
            </>
          ),
        },
        {
          id: 'calc-05-s2-code-check',
          title: 'Verifying Jacobians & Clairaut Symmetry in Python',
          subtitle: 'Central finite differences check analytical Jacobians and Hessian symmetry to ~1e-10.',
          tag: 'Code & Check',
          fragments: 1,
          takeaway: 'Central differences have O(ε²) truncation error — always gradient-check analytical Jacobians in tests.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Central-Difference Jacobian & Clairaut Check"
                filename="jacobian_check.py"
                language="python"
                code={JACOBIAN_CODE}
                steps={[
                  {
                    title: 'Central difference per column j',
                    lines: [8, 12],
                    explanation: 'Perturbing coordinate j by +eps and -eps cancels the O(eps) error term, leaving O(eps²) truncation error until floating-point cancellation dominates near eps ≈ 1e-6.',
                  },
                  {
                    title: 'Compare polar Jacobian & det(J) = r',
                    lines: [18, 25],
                    explanation: 'At r = 2, θ = π/3, the numerical Jacobian matches the analytical matrix to ~1e-10, and det(J) equals r = 2.0 exactly.',
                  },
                  {
                    title: 'Check Clairaut mixed-partial symmetry',
                    lines: [31, 37],
                    explanation: 'Taking the Jacobian of grad_f produces the Hessian matrix H. For any C² function, |H[0,1] − H[1,0]| vanishes up to floating-point noise.',
                  },
                ]}
              />
              <Fragment index={1}>
                <CheckQuestion
                  prompt="Consider f(x, y) = x³ − 3xy² + 3x at a stationary point where f_xx = 6, f_yy = −6, f_xy = 0. How is this point classified?"
                  options={[
                    { id: 'a', label: 'Local minimum because f_xx = 6 > 0.' },
                    { id: 'b', label: 'Local maximum because f_yy = −6 < 0.' },
                    { id: 'c', label: 'Saddle point because det(H) = (6)(−6) − 0² = −36 < 0.' },
                    { id: 'd', label: 'Inconclusive because f_xy = 0.' },
                  ]}
                  correctId="c"
                  explanation="The determinant det(H) = f_xx·f_yy − f_xy² = −36 is strictly negative, so H has opposite-signed eigenvalues (+6 and −6): the surface curves upward along x and downward along y, making it a saddle point."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the classic engineering trick in <code>central_jacobian</code>: choosing <MathFormula tex="\varepsilon \approx 10^{-6}" /> in IEEE-754 float64 balances truncation error <MathFormula tex="O(\varepsilon^2) \approx 10^{-12}" /> against roundoff error <MathFormula tex="O(\varepsilon_{\text{mach}}/\varepsilon) \approx 10^{-10}" />.
                For the Hessian, taking a difference of differences uses a slightly larger step <MathFormula tex="10^{-5}" /> so roundoff doesn't swamp the signal.
              </p>
              <p>
                In the check question, never look at <MathFormula tex="f_{xx} > 0" /> alone — always check <MathFormula tex="\det H" /> as well!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
