import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { JacobianFlowStokesLab } from './labs/JacobianFlowStokesLab';

function VectorOpsSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Visual glyphs for divergence (source vs sink), curl (local swirl), tangential line integral (work), and normal surface integral (flux)"
    >
      <defs>
        <marker id="vo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="vo-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Panel 1: Divergence */}
      <rect x="14" y="14" width="186" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="38" fontSize="11" fontWeight="700" fill="var(--accent)">Divergence ∇·F (scalar)</text>
      <circle cx="107" cy="108" r="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="116" y1="108" x2="152" y2="108" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#vo-arr)" />
      <line x1="98" y1="108" x2="62" y2="108" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#vo-arr)" />
      <line x1="107" y1="99" x2="107" y2="63" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#vo-arr)" />
      <line x1="107" y1="117" x2="107" y2="153" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#vo-arr)" />
      <text x="107" y="178" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">∂P/∂x + ∂Q/∂y + ∂R/∂z</text>
      <text x="107" y="192" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Outward spread (source &gt; 0)</text>

      {/* Panel 2: Curl */}
      <rect x="216" y="14" width="186" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="230" y="38" fontSize="11" fontWeight="700" fill="var(--purple)">Curl ∇×F (vector)</text>
      <circle cx="309" cy="108" r="38" fill="none" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="6 4" />
      <line x1="347" y1="108" x2="347" y2="76" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#vo-p)" />
      <line x1="271" y1="108" x2="271" y2="140" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#vo-p)" />
      <circle cx="309" cy="108" r="4" fill="var(--purple)" />
      <text x="309" y="178" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">2D: ∂Q/∂x − ∂P/∂y</text>
      <text x="309" y="192" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Local paddlewheel spin</text>

      {/* Panel 3: Line Integral (Work) */}
      <rect x="418" y="14" width="186" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="432" y="38" fontSize="11" fontWeight="700" fill="var(--ok)">Work ∫_C F·dr</text>
      <path d="M 448 138 Q 511 62 574 132" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="504" y1="98" x2="544" y2="86" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#vo-arr)" />
      <text x="511" y="156" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Tangential push F·T ds</text>
      <text x="511" y="178" textAnchor="middle" fontSize="8.8" fill="var(--ok)" fontWeight="600">Path-independent if</text>
      <text x="511" y="192" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">F = ∇φ (conservative)</text>

      {/* Panel 4: Surface Flux */}
      <rect x="620" y="14" width="186" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="634" y="38" fontSize="11" fontWeight="700" fill="var(--teal)">Flux ∬_S F·n dS</text>
      <polygon points="658,128 730,90 778,120 706,158" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="718" y1="124" x2="718" y2="68" stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="718,62 713,72 723,72" fill="var(--teal)" />
      <text x="728" y="76" fontSize="9.3" fontWeight="700" fill="var(--teal)">n</text>
      <line x1="686" y1="138" x2="742" y2="74" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vo-arr)" />
      <text x="713" y="178" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Normal crossing F·n</text>
      <text x="713" y="192" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Flow rate per unit time</text>
    </svg>
  );
}

function BigThreeTheoremsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Unified triptych of Green's theorem, Stokes' theorem, and Gauss Divergence theorem as instances of generalized Stokes theorem"
    >
      {/* Green */}
      <rect x="14" y="16" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="40" fontSize="11.5" fontWeight="700" fill="var(--accent)">1. Green (2D Region R)</text>
      <circle cx="140" cy="100" r="36" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="140" y="104" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">curl₂D</text>
      <text x="140" y="158" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">∮_∂R F·dr = ∬_R (Q_x − P_y) dA</text>
      <text x="140" y="178" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Loop circulation = sum of interior</text>
      <text x="140" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">micro-vortices (interior cancels!)</text>

      {/* Stokes */}
      <rect x="284" y="16" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="300" y="40" fontSize="11.5" fontWeight="700" fill="var(--purple)">2. Stokes (3D Cap S)</text>
      <path d="M 366 112 Q 410 52 454 112" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <ellipse cx="410" cy="112" rx="44" ry="12" fill="none" stroke="var(--purple)" strokeWidth="2.2" />
      <text x="410" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">∇×F</text>
      <text x="410" y="158" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">∮_∂S F·dr = ∬_S (∇×F)·n dS</text>
      <text x="410" y="178" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Right-hand rule ties rim orientation</text>
      <text x="410" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">to surface normal n (Faraday/Ampère)</text>

      {/* Gauss */}
      <rect x="554" y="16" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="570" y="40" fontSize="11.5" fontWeight="700" fill="var(--ok)">3. Gauss Divergence (3D Ω)</text>
      <circle cx="680" cy="100" r="36" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.2" />
      <ellipse cx="680" cy="100" rx="36" ry="12" fill="none" stroke="var(--ok)" strokeWidth="1" strokeDasharray="3 2" />
      <text x="680" y="104" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">∇·F</text>
      <text x="680" y="158" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">∯_∂Ω F·n dS = ∭_Ω (∇·F) dV</text>
      <text x="680" y="178" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Closed-shell outward flux = total</text>
      <text x="680" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">source strength created inside Ω</text>
    </svg>
  );
}

export const vectorFieldsAndIntegralTheoremsTopic: Topic = {
  id: 'calc-06-vector-fields-theorems',
  number: '6.2',
  title: 'Line & Surface Integrals, Green, Stokes & Gauss Theorems',
  summary:
    'Vector fields, divergence, curl, conservative potentials, punctured-plane pitfalls, and the grand unification of Green, Stokes, and Gauss Divergence Theorems for physics, CFD, and PBR rendering.',
  status: 'ready',
  sections: [
    {
      id: 'calc-06-s3-line-surface-conservative',
      number: '6.2.1',
      title: 'Line Integrals, Surface Integrals & Conservative Fields',
      depth: 'internals',
      summary:
        'Measure work along curves and flux across surfaces, detect conservative gradient fields, and spot the punctured-plane topology trap.',
      terms: [
        'Line integral (work)',
        'Surface integral (flux)',
        'Divergence ∇·F',
        'Curl ∇×F',
        'Conservative field',
        'Simply connected domain',
      ],
      slides: [
        {
          id: 'calc-06-s3-vocab',
          title: 'Work, Flux, Divergence & Curl (Vocabulary Primer)',
          subtitle: 'Four core operations turn vector fields F(x, y, z) into physical conservation laws.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Every integral theorem in physics compares an interior derivative (divergence or curl) to a boundary integral (flux or work).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <VectorOpsSvg />
              <Fragment index={1}>
                <MathFormula
                  display
                  tex="\nabla \cdot F = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}, \qquad \nabla \times F = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ \partial_x & \partial_y & \partial_z \\ P & Q & R \end{vmatrix}"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <MathFormula tex="F(x, y, z) = (P, Q, R)" /> as a flowing river or force field.
                <strong>Divergence</strong> <MathFormula tex="\nabla \cdot F" /> asks: if you put a tiny permeable balloon at a point, is net water springing out (<MathFormula tex=">0" />), draining in (<MathFormula tex="<0" />), or incompressible (<MathFormula tex="=0" />)?
              </p>
              <p>
                <strong>Curl</strong> <MathFormula tex="\nabla \times F" /> drops a tiny paddlewheel into the flow and records the axis and speed at which it spins. Zero curl means irrotational flow.
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s3-worked',
          title: 'Worked Example: Conservative vs. Non-Conservative Loop',
          subtitle: 'Integrate two similar-looking vector fields around the unit circle C(t) = (cos t, sin t).',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'A field is conservative iff ∮_C F·dr = 0 for every closed loop C — equivalently F = ∇φ for a scalar potential φ.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>A. F₁(x, y) = (y, x) = ∇(xy)</div>
                <p style={{ fontSize: '0.8rem', margin: '0 0 0.25rem' }}>
                  Parameterize <MathFormula tex="r(t) = (\cos t, \sin t),\; r'(t) = (-\sin t, \cos t)" />:
                </p>
                <MathFormula display tex="F_1(r(t)) \cdot r'(t) = -\sin^2 t + \cos^2 t = \cos(2t)" />
                <MathFormula display tex="\oint_C F_1 \cdot dr = \int_0^{2\pi} \cos(2t)\,dt = 0" />
                <p style={{ fontSize: '0.79rem', margin: 0, color: 'var(--text-secondary)' }}>
                  Exact potential <MathFormula tex="\phi = xy" /> ⇒ <MathFormula tex="\int_A^B F_1\cdot dr = \phi(B) - \phi(A)" />!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>B. F₂(x, y) = (−y, x) (Vortex)</div>
                <p style={{ fontSize: '0.8rem', margin: '0 0 0.25rem' }}>
                  Same unit circle parameterization:
                </p>
                <MathFormula display tex="F_2(r(t)) \cdot r'(t) = (-\sin t)(-\sin t) + (\cos t)(\cos t) = 1" />
                <MathFormula display tex="\oint_C F_2 \cdot dr = \int_0^{2\pi} 1\,dt = 2\pi \neq 0" />
                <Fragment index={1}>
                  <p style={{ fontSize: '0.79rem', margin: 0, color: 'var(--danger)', fontWeight: 600 }}>
                    No scalar potential φ exists! Curl = 1 − (−1) = 2 ≠ 0.
                  </p>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look how a single minus sign flips everything! <MathFormula tex="F_1 = (y, x)" /> has <MathFormula tex="\partial Q/\partial x - \partial P/\partial y = 1 - 1 = 0" /> and integrates to <MathFormula tex="0" /> around every loop — just like gravity or electrostatics, where work depends only on start and end heights <MathFormula tex="\phi(B) - \phi(A)" />.
              </p>
              <p>
                Meanwhile <MathFormula tex="F_2 = (-y, x)" /> pushes tangent to the circle the whole way around, doing <MathFormula tex="2\pi" /> units of work every lap — impossible for a conservative force (otherwise you could build a perpetual motion machine!).
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s3-pbr-pitfall',
          title: 'Punctured-Plane Trap, PBR Hemisphere Integrals & Check',
          subtitle: 'Why ∇×F = 0 is NOT enough when your domain has a hole, and how PBR integrates light.',
          tag: 'Internals & Check',
          fragments: 1,
          takeaway: 'Curl = 0 implies conservative ONLY on simply connected domains (no holes that a loop can snag on!).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Callout kind="pitfall" title="The Punctured Vortex Trap">
                  On <MathFormula tex="\mathbb{R}^2 \setminus \{(0,0)\}" />, the field{' '}
                  <MathFormula tex="F = \left(\frac{-y}{x^2+y^2}, \frac{x}{x^2+y^2}\right)" /> satisfies <MathFormula tex="\partial Q/\partial x - \partial P/\partial y \equiv 0" /> everywhere it is defined — yet around the unit circle, <MathFormula tex="\oint F\cdot dr = 2\pi \neq 0" />! (It is locally <MathFormula tex="\nabla\theta" />, which jumps by <MathFormula tex="2\pi" /> after one full turn.)
                </Callout>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">PBR Rendering Hemisphere Integral</div>
                  <p style={{ fontSize: '0.81rem', margin: 0 }}>
                    Physically Based Rendering computes outgoing light via the hemisphere integral{' '}
                    <MathFormula tex="\int_\Omega f_r(\omega_i,\omega_o)\,L_i(\omega_i)\,\cos\theta\,d\omega" />, where solid angle{' '}
                    <MathFormula tex="d\omega = \sin\theta\,d\theta\,d\phi" /> is the exact unit-sphere Jacobian!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A smooth 2D vector field F(x, y) satisfies ∂Q/∂x = ∂P/∂y everywhere on its domain D. Which extra condition guarantees F is conservative (F = ∇φ on all of D)?"
                  options={[
                    { id: 'a', label: 'The divergence ∂P/∂x + ∂Q/∂y must also equal 0.' },
                    { id: 'b', label: 'D must be simply connected (every closed loop can shrink continuously to a point inside D).' },
                    { id: 'c', label: 'F must be bounded as ‖(x, y)‖ → ∞.' },
                    { id: 'd', label: 'F must equal (0, 0) at the origin.' },
                  ]}
                  correctId="b"
                  explanation="On a simply connected domain (no holes), zero curl guarantees path independence by Green’s theorem, so F = ∇φ exists globally. On a punctured domain like ℝ²\{(0,0)}, loops around the hole can yield nonzero circulation (like the 2π vortex!)."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Wait — notice how cleanly PBR graphics connects to Chapter 6: the famous cosine-weighted Lambertian factor <MathFormula tex="\cos\theta\,d\omega = \cos\theta\sin\theta\,d\theta\,d\phi" /> gives irradiance <MathFormula tex="\int_0^{2\pi}\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta\,d\phi = \pi" />, which is why Lambertian BRDFs divide albedo by <MathFormula tex="\pi" /> to conserve energy!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'calc-06-s4-green-stokes-gauss',
      number: '6.2.2',
      title: 'Green, Stokes & Gauss Divergence Theorems + Lab',
      depth: 'sota',
      summary:
        'Unify the Big Three integral theorems of vector calculus, verify Gauss and Green by hand, experiment live in JacobianFlowStokesLab, and see modern CFD/Helmholtz–Hodge applications.',
      terms: [
        'Green’s theorem',
        'Stokes’ theorem',
        'Gauss Divergence theorem',
        'Generalized Stokes theorem',
        'Helmholtz–Hodge decomposition',
        'Finite-volume conservation',
      ],
      slides: [
        {
          id: 'calc-06-s4-triptych',
          title: 'One Master Pattern: Green, Stokes & Gauss',
          subtitle: 'Every theorem equates an integral of a derivative inside Ω to an integral on the boundary ∂Ω.',
          tag: 'Unified Concept',
          fragments: 1,
          takeaway: 'The 1D Fundamental Theorem ∫_a^b f′ dx = f(b) − f(a) generalizes to ∫_Ω dω = ∫_{∂Ω} ω in every dimension!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BigThreeTheoremsSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Internal Boundaries Cancel">
                  Tile a region into millions of tiny cells: every shared interior wall is traversed <em>once forward</em> and <em>once backward</em> by neighboring cells, so internal flows cancel identically — leaving only the outermost boundary <MathFormula tex="\partial\Omega" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause and stare at the symmetry across the three cards. Even the 1D Fundamental Theorem of Calculus <MathFormula tex="\int_a^b f'(x)\,dx = f(b) - f(a)" /> fits the exact same mold: integrate a derivative inside the interval <MathFormula tex="[a, b]" />, get function values at the boundary <MathFormula tex="\{a, b\}" />!
              </p>
              <p>
                <strong>Green</strong> lives in the 2D plane (curl ↔ loop). <strong>Stokes</strong> lifts Green onto any curved 3D cap (normal curl flux ↔ rim loop). <strong>Gauss</strong> steps up to 3D volumes (divergence ↔ closed-shell flux).
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s4-worked',
          title: 'Worked Example: Verify Gauss on a Sphere & Green Area',
          subtitle: 'Compute both sides independently to see boundary and volume integrals match identically.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'Choosing x dy − y dx turns area of any polygon into a fast O(V) shoelace boundary sum!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Gauss Divergence Theorem for F(x, y, z) = (x, y, z) on Unit Ball B"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Left side — Surface flux ∯_S F·n dS on unit sphere r = 1',
                    tex: '\\mathbf{n} = (x, y, z), \\quad F \\cdot \\mathbf{n} = x^2 + y^2 + z^2 = 1',
                    note: 'On the unit sphere, the outward normal n points radially — equal to the position vector itself!',
                  },
                  {
                    label: 'Integrate constant 1 over sphere surface area',
                    tex: '\\oiint_S F \\cdot \\mathbf{n}\\,dS = \\oiint_S 1\\,dS = \\text{Area}(S) = 4\\pi',
                    note: 'Zero messy spherical trigonometry required when you notice F·n = 1.',
                  },
                  {
                    label: 'Right side — Volume divergence ∭_B (∇·F) dV',
                    tex: '\\nabla \\cdot F = 1 + 1 + 1 = 3 \\implies \\iiint_B 3\\,dV = 3 \\cdot \\tfrac{4}{3}\\pi = 4\\pi \\;\\checkmark',
                    note: 'Exact match: 4π = 4π!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Bonus — Green’s Shoelace Area Formula</div>
                  <p style={{ fontSize: '0.82rem', margin: 0 }}>
                    Pick <MathFormula tex="P = -y/2,\; Q = x/2" /> so <MathFormula tex="\partial Q/\partial x - \partial P/\partial y = \frac{1}{2} - (-\frac{1}{2}) = 1" />.
                    Then <MathFormula tex="\text{Area}(R) = \iint_R 1\,dA = \frac{1}{2}\oint_{\partial R} (x\,dy - y\,dx)" /> — the exact algorithm behind polygon area computation in CAD and GIS!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Gauss&apos;s theorem saves enormous labor: if a surface is nasty (like a faceted mesh or bumpy blob), computing divergence inside the volume can be trivial — or vice versa, measuring total source inside a black-box star just by integrating flux across a clean enclosing sphere!
              </p>
            </>
          ),
        },
        {
          id: 'calc-06-s4-lab',
          title: 'Interactive Lab: Jacobian Warping & Green’s Theorem',
          subtitle: 'Inspect |det J| for Polar/Shear/Coupling maps and catch the punctured vortex mismatch live.',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway: 'Enclosing a hole breaks Green’s equality — boundary reads 2π while interior curl stays 0.',
          visual: <JacobianFlowStokesLab />,
          notes: (
            <>
              <p>Explore both tabs of the lab:</p>
              <ol>
                <li>In <strong>Change of Variables |det J|</strong>, switch to <em>Area-Preserving Shear</em> and drag <em>k</em> from 0 to 1.5: watch the parallelogram tilt dramatically while <code>|det J|</code> stays pinned at exactly <strong>1.000</strong>!</li>
                <li>Switch to <strong>Green&apos;s Theorem</strong> and select <em>Punctured Vortex</em>. With center <code>x = 0</code>, the boundary integral reads <code>≈ 6.283 (2π)</code> while the curl integral reads <code>0.000</code>! Now slide <code>x</code> past the loop radius so the red hole escapes outside — equality snaps back immediately!</li>
              </ol>
            </>
          ),
        },
        {
          id: 'calc-06-s4-sota',
          title: 'Fluid/Physics Sims, Helmholtz–Hodge & Check',
          subtitle: 'How incompressible solvers, electromagnetics, and Continuous Normalizing Flows rely on divergence & curl.',
          tag: 'SOTA & Check',
          fragments: 1,
          takeaway: 'Incompressible fluids satisfy ∇·v = 0; Maxwell’s equations are literal PDE forms of Stokes and Gauss!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Finite-Volume CFD &amp; Pressure Projection</div>
                  <p style={{ fontSize: '0.81rem', margin: 0 }}>
                    Gauss&apos;s theorem guarantees <strong>exact mass/momentum conservation</strong> in discrete cells: updating cell averages via shared face fluxes prevents artificial mass loss.
                    <strong>Helmholtz–Hodge decomposition</strong> splits any velocity field into divergence-free (swirl) + curl-free (gradient) parts to keep fluids incompressible (<MathFormula tex="\nabla\cdot v = 0" />).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2024–2026 Divergence-Free Neural Fields</div>
                  <p style={{ fontSize: '0.81rem', margin: 0 }}>
                    Physics-informed fluid &amp; plasma models predict a vector potential <MathFormula tex="A_\theta" /> and take <MathFormula tex="v = \nabla \times A_\theta" /> so <MathFormula tex="\nabla\cdot(\nabla\times A_\theta) \equiv 0" /> is guaranteed <em>by construction</em> — zero penalty tuning needed!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A closed oriented surface S encloses a 3D region Ω containing an incompressible fluid with velocity field v satisfying ∇·v = 0 everywhere inside Ω. What is the net outward volumetric flux ∯_S v·n dS?"
                  options={[
                    { id: 'a', label: 'Equal to the surface area of S.' },
                    { id: 'b', label: 'Equal to the volume of Ω.' },
                    { id: 'c', label: 'Depends on the shape of S (positive for spheres, negative for cubes).' },
                    { id: 'd', label: 'Exactly 0 by Gauss’s Divergence Theorem.' },
                  ]}
                  correctId="d"
                  explanation="By Gauss’s Divergence Theorem, ∯_S v·n dS = ∭_Ω (∇·v) dV = ∭_Ω 0 dV = 0. Whatever volume of incompressible fluid enters Ω must simultaneously leave Ω."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two golden vector-calculus identities appear everywhere in physics and computer graphics: <MathFormula tex="\nabla \times (\nabla \phi) \equiv 0" /> (gradients never swirl) and <MathFormula tex="\nabla \cdot (\nabla \times A) \equiv 0" /> (curls never create net sources). Parameterizing a neural velocity or magnetic field as a curl enforces conservation laws exactly.
              </p>
              <p>
                Next up: Chapter 7 turns derivatives into differential equations over time — ODEs, matrix exponentials, Lyapunov stability, and energy-preserving symplectic integrators!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
