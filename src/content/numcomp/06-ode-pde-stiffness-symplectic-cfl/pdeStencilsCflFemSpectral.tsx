import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function CflConeSvg() {
  return (
    <svg
      viewBox="0 0 740 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of CFL satisfied vs CFL violated domain of dependence triangles in space-time"
    >
      {/* Left: Valid CFL */}
      <rect x="22" y="16" width="335" height="188" rx="10" fill="var(--ok-soft)" opacity="0.3" stroke="var(--ok-border)" />
      <text x="190" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        CFL Satisfied: ν = c·Δt / Δx ≤ 1
      </text>
      {/* Numerical stencil triangle */}
      <polygon points="190,74 100,164 280,164" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      {/* True characteristic line inside triangle */}
      <line x1="145" y1="164" x2="190" y2="74" stroke="var(--ok)" strokeWidth="3" />
      <circle cx="190" cy="74" r="5" fill="var(--accent)" />
      <circle cx="100" cy="164" r="4.5" fill="var(--text)" />
      <circle cx="190" cy="164" r="4.5" fill="var(--text)" />
      <circle cx="280" cy="164" r="4.5" fill="var(--text)" />
      <text x="100" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">i−1</text>
      <text x="190" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">i</text>
      <text x="280" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">i+1</text>
      <text x="190" y="196" textAnchor="middle" fontSize="10" fill="var(--ok)">
        Wave travels ≤ 1 grid cell per Δt (physical info is INSIDE stencil)
      </text>

      {/* Right: Violated CFL */}
      <rect x="383" y="16" width="335" height="188" rx="10" fill="var(--danger-soft)" opacity="0.3" stroke="var(--danger-border)" />
      <text x="550" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        CFL Violated: ν = c·Δt / Δx &gt; 1
      </text>
      <polygon points="550,74 495,164 605,164" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      {/* True characteristic line OUTSIDE stencil! */}
      <line x1="422" y1="164" x2="550" y2="74" stroke="var(--danger)" strokeWidth="3" strokeDasharray="6 3" />
      <circle cx="550" cy="74" r="5" fill="var(--accent)" />
      <circle cx="495" cy="164" r="4.5" fill="var(--text)" />
      <circle cx="550" cy="164" r="4.5" fill="var(--text)" />
      <circle cx="605" cy="164" r="4.5" fill="var(--text)" />
      <circle cx="422" cy="164" r="5.5" fill="var(--danger)" />
      <text x="422" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">true origin!</text>
      <text x="550" y="196" textAnchor="middle" fontSize="10" fill="var(--danger)">
        Wave jumps PAST stencil → causal impossibility → blowup!
      </text>
    </svg>
  );
}

export const pdeStencilsCflFemSpectralTopic: Topic = {
  id: 'pde-stencils-cfl-fem-spectral',
  number: '6.3',
  title: 'PDE Stencils, CFL Stability, FEM & Spectral Intuition',
  summary:
    'Finite-difference stencils for heat and wave PDEs, von Neumann stability and the CFL causality condition, plus a crisp comparison of Finite Differences, Finite Elements (FEM), and Spectral methods.',
  status: 'ready',
  sections: [
    {
      id: 'pde-cfl-stencils',
      number: '6.3.1',
      title: 'Finite-Difference Stencils & the CFL Condition',
      depth: 'mechanism',
      summary:
        'Why explicit PDE grids blow up when Δt outruns Δx (or Δx²), derived via causality cones and von Neumann Fourier modes.',
      terms: ['PDE stencil', 'FTCS', 'Upwind scheme', 'CFL condition', 'von Neumann stability', 'Numerical diffusion', 'FEM', 'Spectral method'],
      slides: [
        {
          id: 'cfl-primer',
          title: 'The CFL Condition: Information Cannot Outrun the Grid',
          subtitle: 'Courant–Friedrichs–Lewy causality intuition before any algebra',
          tag: 'Primer',
          takeaway: 'The physical domain of dependence MUST sit inside the stencil’s numerical domain of dependence—otherwise explicit stepping explodes.',
          visual: <CflConeSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Suppose a wave travels right at speed <MathFormula tex="c" />. After time <MathFormula tex="\Delta t" />, the value at grid node <MathFormula tex="i" /> physically originated at distance <MathFormula tex="c\Delta t" /> to the left.
              </p>
              <p>
                If your finite-difference stencil only looks at neighbors <MathFormula tex="i-1, i, i+1" /> (distance <MathFormula tex="\Delta x" />), then whenever <MathFormula tex="c\Delta t > \Delta x" /> (Courant number <MathFormula tex="\nu > 1" />), the stencil literally <em>never reads</em> the point where the wave came from! No algorithm can invent missing causal information—high-frequency sawtooth errors amplify exponentially.
              </p>
            </div>
          ),
        },
        {
          id: 'pde-heat-vs-wave',
          title: 'Von Neumann Stability: Wave (Δt ∝ Δx) vs. Heat (Δt ∝ Δx²)',
          subtitle: 'Why doubling grid resolution hurts explicit heat solvers 4× harder than wave solvers',
          tag: 'Derivation',
          takeaway: 'Explicit heat diffusion requires Δt ≤ Δx²/(2D): refining Δx by 10× forces 100× smaller timesteps (1,000× total work in 1D)!',
          visual: (
            <Derivation
              title="Amplification Factor G(k) of Sawtooth Mode (−1)ⁱ"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Insert Fourier mode uᵢⁿ = Gⁿ e^{ikxᵢ} into 1D Heat FTCS',
                  tex: 'u_i^{n+1} = u_i^n + r(u_{i-1}^n - 2u_i^n + u_{i+1}^n), \\qquad r = \\frac{D\\Delta t}{\\Delta x^2}',
                  note: 'Here D > 0 is thermal diffusivity, Δx is grid spacing, Δt is timestep.',
                },
                {
                  label: 'Solve for amplification factor G(k)',
                  tex: 'G(k) = 1 - 4r\\sin^2\\!\\left(\\frac{k\\Delta x}{2}\\right)',
                  note: 'Worst-case mode is the Nyquist grid checkerboard kΔx = π where sin² = 1 → G = 1 − 4r.',
                },
                {
                  label: 'Enforce non-amplification |G(k)| ≤ 1',
                  tex: '|1 - 4r| \\le 1 \\implies r = \\frac{D\\Delta t}{\\Delta x^2} \\le \\frac{1}{2}',
                  note: 'In d dimensions on uniform grid: r ≤ 1/(2d). Implicit Crank–Nicolson removes this ceiling completely!',
                },
                {
                  label: 'Contrast 1D Upwind Advection (uₜ + c uₓ = 0)',
                  tex: 'u_i^{n+1} = u_i^n - \\nu(u_i^n - u_{i-1}^n) \\implies |G|^2 = 1 - 4\\nu(1-\\nu)\\sin^2\\!\\left(\\tfrac{k\\Delta x}{2}\\right) \\le 1 \\iff 0 \\le \\nu \\le 1',
                  note: 'First-order upwind is stable for ν ≤ 1 but adds numerical diffusion (smears sharp fronts). Lax–Wendroff cuts smearing at the cost of dispersion ripples!',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Memorize the parabolic scaling catastrophe: if you run an explicit 3D heat/diffusion solver and halve <MathFormula tex="\Delta x" /> for better accuracy, you multiply cells by <MathFormula tex="2^3 = 8" /> AND timesteps by <MathFormula tex="2^2 = 4" />—a <strong>32× jump in runtime</strong>! That is why production diffusion/CFD codes switch to implicit time stepping (Crank–Nicolson / BDF) paired with sparse Krylov or AMG solvers (Chapter 7).
              </p>
              <Callout kind="invariant" title="Lax Equivalence Theorem">
                For a well-posed linear PDE, a finite-difference scheme <strong>converges</strong> to the true solution as <MathFormula tex="\Delta x, \Delta t \to 0" /> if and only if it is <strong>consistent</strong> (truncation error → 0) AND <strong>stable</strong> (<MathFormula tex="|G| \le 1" />).
              </Callout>
            </div>
          ),
        },
        {
          id: 'fd-fem-spectral',
          title: 'Choosing the Spatial Discretization: FD vs. FEM vs. Spectral',
          subtitle: 'High-level intuition comparing algebraic stencils, unstructured meshes, and global bases',
          tag: 'Comparison',
          fragments: 1,
          takeaway: 'Use FD for simple boxes, FEM for complex CAD geometries & conservation laws, and Spectral for smooth periodic domains needing 14 digits fast.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Family</th>
                      <th>Core Idea</th>
                      <th>Matrix Structure</th>
                      <th>Convergence</th>
                      <th>Where It Wins</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Finite Difference (FDM)</strong></td>
                      <td>Replace derivatives with neighbor differences on a regular grid</td>
                      <td>Very sparse banded</td>
                      <td>Algebraic <MathFormula tex="O(\Delta x^p)" /></td>
                      <td>Seismic, weather grids, quick GPU stencils</td>
                    </tr>
                    <tr>
                      <td><strong>Finite Element (FEM)</strong></td>
                      <td>Multiply by test fn <MathFormula tex="v" />, integrate by parts (weak form) on mesh triangles/tets</td>
                      <td>Sparse SPD (unstructured)</td>
                      <td>Algebraic <MathFormula tex="O(h^p)" /> (hp-FEM faster)</td>
                      <td>Aircraft wings, stress/thermal CAD, electromagnetics</td>
                    </tr>
                    <tr>
                      <td><strong>Spectral Methods</strong></td>
                      <td>Expand solution globally in Fourier or Chebyshev polynomials</td>
                      <td>Dense (or FFT matrix-free!)</td>
                      <td><strong>Exponential</strong> <MathFormula tex="O(e^{-cN})" /></td>
                      <td>Smooth turbulence (DNS), climate spheres, quantum PDEs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ textAlign: 'center' }}>
                  <div className="panel-box-title">FEM Weak Form in One Line (Poisson −Δu = f)</div>
                  <MathFormula display tex="\int_\Omega \nabla u \cdot \nabla v\,dx = \int_\Omega f\,v\,dx \quad \forall v \in H_0^1(\Omega) \;\implies\; K\mathbf{u} = \mathbf{b}" />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Integrating by parts lowers derivatives from 2nd order to 1st order—letting simple piecewise-linear hat functions solve it!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how FEM feeds straight into Chapter 7: assembling the stiffness matrix <MathFormula tex="K" /> on a million-element 3D mesh yields a huge, sparse symmetric positive definite (SPD) linear system <MathFormula tex="K\mathbf{u} = \mathbf{b}" />—the exact workload built for nested-dissection direct solvers, Preconditioned Conjugate Gradient (CG), and Algebraic Multigrid (AMG)!
              </p>
              <p>
                Spectral methods shine on smooth solutions (often hitting 14 digits with just <MathFormula tex="N = 32" /> Chebyshev modes vs. 10,000 FD points), but lose exponential speed if there is a shock or sharp corner (Gibbs ringing).
              </p>
            </div>
          ),
        },
        {
          id: 'pde-check-q',
          title: 'Retrieval Check: Implicit vs. Explicit Heat Scaling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An explicit 1D heat equation solver (FTCS) runs stably with Δx = 0.02 and Δt = 0.00018 (r = DΔt/Δx² = 0.45). The user halves Δx to 0.01 to improve spatial accuracy without changing Δt."
              prompt="What happens to the simulation?"
              options={[
                { id: 'a', label: 'It stays stable and doubles spatial accuracy.', detail: 'Smaller Δx always improves stability.' },
                { id: 'b', label: 'It remains stable, only losing temporal accuracy.', detail: 'Check r = DΔt/Δx².' },
                { id: 'c', label: 'It slows down by 2× but remains bounded.', detail: 'Linear grid scaling.' },
                { id: 'd', label: 'r jumps 4× from 0.45 to 1.80 > 0.50, causing immediate checkerboard blowup.', detail: 'You must quarter Δt (or switch to implicit Crank–Nicolson/Backward Euler).' },
              ]}
              correctId="d"
              explanation="Because r = DΔt/Δx² has Δx² in the denominator, halving Δx quadruples r from 0.45 to 1.80, violating the FTCS stability limit r ≤ 0.5. The Nyquist mode amplifies by |G| = |1 − 4(1.8)| = 6.2× every single step!"
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Switch back to Tab 3 of the Chapter 6 lab and slide <span className="mono">r</span> just past <span className="mono">0.50</span> (say <span className="mono">0.54</span>) to watch the exact checkerboard sawtooth explode out of a perfectly smooth Gaussian!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
