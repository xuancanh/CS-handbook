import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  MathFormula,
} from '@/primitives';

function PhaseSpaceSvg() {
  return (
    <svg
      viewBox="0 0 740 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Phase space orbits comparing Explicit Euler spiraling outward, RK4 slowly spiraling inward, and Symplectic Verlet preserving an ellipse around the true circle"
    >
      {/* Box 1: Forward Euler */}
      <rect x="20" y="16" width="218" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="129" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Forward Euler (Unstable)
      </text>
      <circle cx="129" cy="116" r="38" fill="none" stroke="var(--text-faint)" strokeDasharray="4 4" />
      <path
        d="M 167,116 C 167,90 148,72 122,72 C 88,72 72,96 74,126 C 76,162 108,176 142,172 C 180,168 194,132 190,94"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
      />
      <text x="129" y="196" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Energy GROWS monotonically (+ΔH)
      </text>

      {/* Box 2: RK4 */}
      <rect x="261" y="16" width="218" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="370" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Classical RK4 (Non-Symplectic)
      </text>
      <circle cx="370" cy="116" r="46" fill="none" stroke="var(--text-faint)" strokeDasharray="4 4" />
      <path
        d="M 416,116 A 45,45 0 1 1 410,96 A 39,39 0 1 1 402,99 A 33,33 0 1 1 394,104"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.2"
      />
      <text x="370" y="196" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Tiny damping → secular energy loss
      </text>

      {/* Box 3: Verlet */}
      <rect x="502" y="16" width="218" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="611" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Stormer–Verlet (Symplectic)
      </text>
      <circle cx="611" cy="116" r="42" fill="none" stroke="var(--text-faint)" strokeDasharray="4 4" />
      <ellipse cx="611" cy="116" rx="46" ry="38" fill="none" stroke="var(--ok)" strokeWidth="2.5" />
      <text x="611" y="196" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Bounded oscillation around H₀ forever!
      </text>
    </svg>
  );
}

export const symplecticIntegratorsTopic: Topic = {
  id: 'symplectic-integrators',
  number: '6.2',
  title: 'Symplectic Stormer–Verlet & Energy Conservation',
  summary:
    'Why high-order RK4 quietly ruins planetary orbits and molecular dynamics over millions of steps, and how symplectic Stormer–Verlet preserves a shadow Hamiltonian with zero secular drift.',
  status: 'ready',
  sections: [
    {
      id: 'stormer-verlet',
      number: '6.2.1',
      title: 'Why Symplectic Beats Higher Order on Long Orbits',
      depth: 'mechanism',
      summary:
        'Area preservation in phase space, the kick-drift-kick Velocity Verlet algorithm, and shadow Hamiltonians.',
      terms: ['Hamiltonian system', 'Symplectic map', 'Liouville theorem', 'Stormer–Verlet', 'Velocity Verlet', 'Shadow Hamiltonian', 'HMC'],
      slides: [
        {
          id: 'symp-primer',
          title: 'The Orbit Problem: When RK4 Slowly Drains the Universe',
          subtitle: 'Short-term accuracy ≠ long-term geometric fidelity',
          tag: 'Primer',
          takeaway: 'Symplectic integrators preserve phase-space area exactly (det(J) = 1), preventing secular energy drift for millions of orbits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PhaseSpaceSvg />
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  For conservative physics <MathFormula tex="\dot{q} = \partial_p H,\; \dot{p} = -\partial_q H" /> (planets, springs, atoms),
                  a 2nd-order <strong>symplectic</strong> integrator beats 4th-order RK4 over long times!
                </span>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Every step of an ordinary ODE solver nudges the system slightly off its constant-energy surface <MathFormula tex="H(q, p) = E_0" />. For Forward Euler, energy spirals upward. For RK4, the error per step is tiny (<MathFormula tex="O(h^5)" />), yet it has a consistent sign—planets gradually spiral into the sun or escape into deep space over millions of orbits!
              </p>
              <p>
                A <strong>symplectic integrator</strong> preserves the exact <em>area</em> of any patch in position-momentum phase space (<MathFormula tex="\det(\partial(q_{n+1}, p_{n+1})/\partial(q_n, p_n)) = 1" />). That forces the trajectory to stay locked onto a slightly deformed <strong>shadow Hamiltonian</strong> <MathFormula tex="\tilde{H} = H + O(h^2)" />—so energy wiggles gently back and forth with <em>zero long-term drift</em>!
              </p>
            </div>
          ),
        },
        {
          id: 'verlet-derivation',
          title: 'Stormer–Verlet (Kick–Drift–Kick) & Time Reversibility',
          subtitle: 'Splitting kinetic T(p) and potential V(q) into three exact shear maps',
          tag: 'Derivation',
          takeaway: 'Each kick and drift is a shear with Jacobian determinant 1; their symmetric composition is both symplectic AND time-reversible.',
          visual: (
            <Derivation
              title="Velocity Verlet (Symplectic Stormer–Verlet)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Half-step momentum kick (hold q fixed)',
                  tex: 'p_{n+1/2} = p_n - \\frac{h}{2}\\nabla V(q_n)',
                  note: 'Shear map in (q, p): Jacobian [[1, 0], [−(h/2)∇²V, 1]] has determinant strictly = 1!',
                },
                {
                  label: 'Full-step position drift (hold p fixed)',
                  tex: 'q_{n+1} = q_n + h\\,M^{-1} p_{n+1/2}',
                  note: 'Second shear map: Jacobian [[1, hM⁻¹], [0, 1]] also has determinant strictly = 1!',
                },
                {
                  label: 'Second half-step momentum kick (at new q)',
                  tex: 'p_{n+1} = p_{n+1/2} - \\frac{h}{2}\\nabla V(q_{n+1})',
                  note: 'Symmetric composition K(h/2)∘D(h)∘K(h/2) makes error O(h²) AND strictly time-reversible (negating h retraces exact path!).',
                },
                {
                  label: 'Backward error / Shadow Hamiltonian',
                  tex: '\\tilde{H}(q, p) = H(q, p) + h^2 H_2(q, p) + O(h^4) = \\text{const}',
                  note: 'Because the numerical trajectory exactly conserves H̃, the true energy H stays within O(h²) for exponentially long times!',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the huge computational bonus too: <MathFormula tex="\nabla V(q_{n+1})" /> from step 3 is the exact force needed in step 1 of the <em>next</em> timestep! So Velocity Verlet needs only <strong>ONE force evaluation per step</strong>—4× cheaper than RK4!
              </p>
              <Callout kind="research" title="Why AI / Statistics Loves Verlet: Hamiltonian Monte Carlo (HMC)">
                In Bayesian inference (Stan, PyMC, JAX/NumPyro), <strong>HMC / NUTS</strong> simulates fake Hamiltonian dynamics with Leapfrog (Stormer–Verlet). Because Leapfrog is both <strong>volume-preserving</strong> (no Jacobian determinant term in Metropolis-Hastings!) and <strong>time-reversible</strong>, proposals stay near the high-probability energy shell and accept at &gt;65–90% rates!
              </Callout>
            </div>
          ),
        },
        {
          id: 'verlet-code',
          title: 'Production Velocity Verlet Kernel (Single Force Eval)',
          subtitle: 'Notice how force F is cached across steps and half-kicks preserve symmetry',
          tag: 'Code',
          takeaway: 'Never change step size h adaptively inside naive Verlet—variable h breaks the shadow Hamiltonian!',
          visual: (
            <CodeWalkthrough
              title="Velocity Verlet for N-Body / Molecular Dynamics"
              filename="velocity_verlet.c"
              language="c"
              code={`// One step of symplectic Velocity Verlet (single force eval!)
void verlet_step(double *q, double *p, double *force,
                 double h, double mass,
                 double (*accel)(double)) {
    // 1. First half-kick using cached force from previous step
    *p += 0.5 * h * (*force);

    // 2. Full drift using half-step momentum
    *q += h * (*p / mass);

    // 3. Evaluate force ONCE at new position
    *force = mass * accel(*q);

    // 4. Second half-kick completes symmetric step
    *p += 0.5 * h * (*force);
}`}
              steps={[
                {
                  title: 'Half-kick reuses cached force',
                  lines: [5, 6],
                  tag: 'SYMMETRIC',
                  explanation: 'Initial caller computes force = mass * accel(q0) once before the loop. Every step then reuses it without paying a redundant evaluation.',
                },
                {
                  title: 'Drift updates q with p_{n+1/2}',
                  lines: [8, 9],
                  tag: 'SHEAR',
                  explanation: 'Updating q using the midpoint momentum is what distinguishes symplectic Verlet from Forward Euler (which uses p_n and explodes!).',
                },
                {
                  title: 'Single force evaluation + closing half-kick',
                  lines: [11, 15],
                  tag: 'CONSERVED',
                  explanation: 'If you ever merge consecutive steps in a tight loop, the closing half-kick of step n combines with the opening half-kick of step n+1 into a full kick (leapfrog form).',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <Callout kind="pitfall" title="Subtle Trap: Adaptive Step Size Breaks Symplecticity">
                If you plug a standard RK45 adaptive step controller into Stormer–Verlet, changing <MathFormula tex="h" /> depending on <MathFormula tex="(q, p)" /> destroys time reversibility and brings back secular energy drift! Use fixed <MathFormula tex="h" /> (or specialized reversible/Sundman time transformations) for long-horizon simulations.
              </Callout>
            </div>
          ),
        },
        {
          id: 'symp-check-q',
          title: 'Retrieval Check: Choosing Verlet vs. RK45',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A physicist simulates a protein folding trajectory (conservative Hamiltonian forces) for 10 million timesteps, and separately runs a Bayesian HMC sampler requiring volume-preserving reversible proposals."
              prompt="Why is Stormer–Verlet (Leapfrog) preferred over classical RK4 in both applications?"
              options={[
                { id: 'a', label: 'Stormer–Verlet is 6th-order accurate, beating RK4 on single-step error.', detail: 'Higher order guarantees smaller local error.' },
                { id: 'b', label: 'It is A-stable and L-stable for stiff chemical bonds.', detail: 'Implicit Verlet takes infinite step sizes.' },
                { id: 'c', label: 'It is symplectic (unit Jacobian determinant), time-reversible, needs 1 force eval/step, and avoids secular energy drift.', detail: 'Preserves a shadow Hamiltonian H̃ for millions of steps.' },
                { id: 'd', label: 'RK4 cannot solve second-order ODEs of the form q″ = F(q)/m.', detail: 'RK4 only handles first-order scalar ODEs.' },
              ]}
              correctId="c"
              explanation="Stormer–Verlet is only 2nd-order and explicit (not A-stable), yet its exact phase-space area preservation (det J = 1) and time reversibility prevent long-term energy drift in MD and eliminate the Jacobian correction term in HMC—while needing only 1 force evaluation per step."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Whenever you simulate <em>structure</em> (energy, angular momentum, probability density in HMC), matching the geometry of the integrator to the geometry of the equations beats raw truncation order every time.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
