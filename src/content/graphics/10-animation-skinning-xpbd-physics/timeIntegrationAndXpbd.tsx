import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation } from '@/primitives';

const XPBD_CODE = `// XPBD distance constraint solver between particles A and B
void solveDistanceConstraint(Particle* a, Particle* b, float restLen,
                             float complianceAlpha, float subDt, float* lambda) {
    float dx = b->x - a->x;
    float dy = b->y - a->y;
    float dist = sqrtf(dx * dx + dy * dy);
    if (dist < 1e-6f) return;

    float C = dist - restLen;                  // constraint violation (0 = satisfied)
    float wSum = a->invM + b->invM;            // sum of inverse masses
    if (wSum == 0.0f) return;                  // both pinned

    float alphaTilde = complianceAlpha / (subDt * subDt);
    float dLambda = (-C - alphaTilde * (*lambda)) / (wSum + alphaTilde);
    *lambda += dLambda;

    float nx = dx / dist, ny = dy / dist;
    a->x -= a->invM * dLambda * nx;
    a->y -= a->invM * dLambda * ny;
    b->x += b->invM * dLambda * nx;
    b->y += b->invM * dLambda * ny;
}`;

export const timeIntegrationAndXpbdTopic: Topic = {
  id: 'time-integration-and-xpbd',
  number: '10.2',
  title: 'Time Integration & XPBD Constraints',
  summary:
    'Why naive Explicit Euler injects fake energy and explodes, symplectic Euler & Verlet stability, and Extended Position-Based Dynamics (XPBD) compliance α̃ = α / Δt².',
  status: 'ready',
  sections: [
    {
      id: '10-2-1-euler-verlet',
      number: '10.2.1',
      title: 'Explicit Euler, Symplectic Euler & Verlet Integration',
      depth: 'mechanism',
      summary:
        'A 2-step hand calculation proving Explicit Euler blows up a simple spring, why swapping two lines creates energy-conserving Symplectic Euler, and velocity-less Verlet.',
      terms: ['Explicit Euler', 'Symplectic Euler', 'Verlet', 'Energy Drift', 'Fixed Timestep'],
      slides: [
        {
          id: 'gfx-10-2-1-s1',
          title: 'Two Lines Apart: Unstable vs. Energy-Conserving',
          subtitle: 'Swapping the order of velocity and position updates completely transforms physics stability.',
          tag: 'Primer',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Explicit Euler</div>
                <p style={{ margin: 0, fontSize: 11.8, fontFamily: 'var(--font-mono)' }}>
                  x += v · dt
                  <br />
                  v += a(x_old) · dt
                </p>
                <p style={{ margin: '6px 0 0', fontSize: 11.5, color: 'var(--danger)' }}>
                  Spirals outward! Gains fake energy every frame.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Symplectic Euler</div>
                <p style={{ margin: 0, fontSize: 11.8, fontFamily: 'var(--font-mono)' }}>
                  v += a(x) · dt
                  <br />
                  x += v_new · dt
                </p>
                <p style={{ margin: '6px 0 0', fontSize: 11.5, color: 'var(--ok)' }}>
                  Conserves bounded energy! Standard in games.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Position Verlet</div>
                <p style={{ margin: 0, fontSize: 11.8, fontFamily: 'var(--font-mono)' }}>
                  x_new = 2x - x_prev + a·dt²
                </p>
                <p style={{ margin: '6px 0 0', fontSize: 11.5, color: 'var(--accent)' }}>
                  Velocity is implicit—trivial to project constraints!
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                For an undamped harmonic spring (<code>a = -k x / m</code>), Explicit Euler’s eigenvalues sit strictly
                outside the unit circle for <em>every</em> nonzero timestep <code>dt &gt; 0</code>—meaning it{' '}
                <strong>always explodes eventually</strong>! Symplectic Euler preserves phase-space area, keeping
                oscillations bounded for hours as long as <code>ω · dt &lt; 2</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-2-1-s2',
          title: 'Worked Example: 2-Step Harmonic Oscillator (k=4, m=1, dt=0.5)',
          subtitle: 'Starting at x = 1.0, v = 0.0 (initial total energy E₀ = ½ k x² = 2.00).',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Energy After Just 2 Steps — Exact Energy = 2.00</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: 6 }}>Method</th>
                    <th style={{ padding: 6 }}>Step 1 (x, v)</th>
                    <th style={{ padding: 6 }}>Step 2 (x, v)</th>
                    <th style={{ padding: 6 }}>Energy E₂ = ½(v² + 4x²)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: 6, color: 'var(--danger)' }}>Explicit Euler</td>
                    <td style={{ padding: 6 }}>(1.0, -2.0)</td>
                    <td style={{ padding: 6 }}>(0.0, -4.0)</td>
                    <td style={{ padding: 6, color: 'var(--danger)', fontWeight: 700 }}>8.00 (4× explosion!)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: 6, color: 'var(--ok)' }}>Symplectic Euler</td>
                    <td style={{ padding: 6 }}>(0.0, -2.0)</td>
                    <td style={{ padding: 6 }}>(-1.0, -2.0)</td>
                    <td style={{ padding: 6, color: 'var(--ok)', fontWeight: 700 }}>4.00 (bounded orbit)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                After just <strong>two steps</strong>, Explicit Euler quadrupled the spring’s total energy from{' '}
                <code>2.0</code> to <code>8.0</code>! Always pair Symplectic Euler / XPBD with a{' '}
                <strong>fixed-timestep accumulator</strong> (e.g. 60 Hz or 120 Hz substeps) so gameplay physics never
                behaves differently on a 30 FPS laptop vs. a 240 Hz desktop.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-2-1-s3',
          title: 'Retrieval Check: Simulation Explosions',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A game’s cloth physics looks stable at 120 FPS but suddenly explodes into NaNs whenever the frame rate dips briefly to 25 FPS during a cutscene. Which two engineering practices fix this permanently?"
              options={[
                { id: 'a', label: 'Switch from Symplectic Euler to Explicit Euler and disable gravity during cutscenes' },
                { id: 'b', label: 'Normalize bone weights to sum to 2.0 before constraint projection' },
                { id: 'c', label: 'Store particle positions in FP16 half-floats to reduce rounding error' },
                { id: 'd', label: 'Clamp frame dt and step physics using a fixed-timestep accumulator (or substepped XPBD)' },
              ]}
              correctId="d"
              explanation="Large variable dt spikes violate stability bounds (ω·dt ≥ 2) and tunnel cloth through colliders. Fixed-timestep accumulators plus clamping max frame delta guarantee deterministic small substeps regardless of render FPS."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Always clamp the incoming frame <code>dt</code> (e.g. <code>min(dt, 0.05)</code>) to avoid the classic
                “spiral of death” when the CPU stalls briefly.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '10-2-2-xpbd-constraints',
      number: '10.2.2',
      title: 'XPBD: Extended Position-Based Dynamics',
      depth: 'internals',
      summary:
        'Why classic PBD stiffness broke whenever you changed substep or iteration counts, the compliance parameter α̃ = α / Δt², worked 2-particle hand derivation, and C solver code.',
      terms: ['PBD', 'XPBD', 'Compliance', 'Lagrange Multiplier', 'Substepping'],
      slides: [
        {
          id: 'gfx-10-2-2-s1',
          title: 'XPBD Derivation: Timestep-Invariant Stiffness',
          subtitle: 'Replacing hacky stiffness k with physical inverse stiffness (compliance α = 1/k).',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="XPBD Constraint Update (Macklin et al., 2016)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Scaled compliance',
                  tex: '\\tilde{\\alpha} = \\frac{\\alpha}{\\Delta t^2} \\qquad (\\alpha = 0 \\implies \\text{infinitely stiff})',
                  note: 'Dividing by Δt² makes spring stiffness completely independent of iteration count and timestep!',
                },
                {
                  label: 'Lagrange multiplier increment',
                  tex: '\\Delta\\lambda = \\frac{-C(\\mathbf{x}) - \\tilde{\\alpha}\\,\\lambda}{\\sum_i w_i \\|\\nabla_{\\mathbf{x}_i} C\\|^2 + \\tilde{\\alpha}}',
                  note: 'C(x) = constraint error (e.g. dist - restLen); w_i = 1 / mass_i (0 for pinned anchors).',
                },
                {
                  label: 'Position correction',
                  tex: '\\Delta\\mathbf{x}_i = w_i\\, \\Delta\\lambda\\, \\nabla_{\\mathbf{x}_i} C',
                  note: 'Update λ ← λ + Δλ and move each particle strictly along the constraint gradient.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                In classic PBD (2007), doubling solver iterations made a floppy cape suddenly turn into sheet metal—so
                artists hated tuning it. <strong>XPBD (2016)</strong> tracks the total Lagrange multiplier{' '}
                <code>λ</code> per constraint and scales compliance by <code>1 / Δt²</code>, delivering real physical
                Young’s modulus behavior that converges cleanly with substeps!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-2-2-s2',
          title: 'Worked Example: 2-Particle Distance Constraint',
          subtitle: 'A = (0, 0) pinned (w = 0), B = (1.2, 0) free (w = 1), restLen = 1.0, α = 0.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">One Exact XPBD Projection Step (α = 0, w_A = 0, w_B = 1)</div>
              <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
                dist = 1.2 → <strong>C = 1.2 - 1.0 = +0.20</strong> (stretched by 20 cm)
                <br />
                Unit direction n = (1, 0); denominator wSum = 0 + 1 = 1.0
                <br />
                Δλ = (-0.20 - 0) / (1.0 + 0) = <strong>-0.20</strong>
                <br />
                Δx_A = 0 · (-0.20) = 0 (stays pinned!)
                <br />
                Δx_B = 1 · (-0.20) · (1, 0) = <strong>(-0.20, 0)</strong> → new B ={' '}
                <strong style={{ color: 'var(--ok)' }}>(1.00, 0.00)</strong> (exact!)
              </p>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how effortlessly XPBD handles infinite stiffness (<code>α = 0</code>) with zero division by zero
                and zero exploding forces—something classical force-based Hooke springs can never do explicitly!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-10-2-2-s3',
          title: 'XPBD Constraint Solver Code Walkthrough',
          subtitle: 'Core kernel shared by cloth, ropes, ragdolls, and soft bodies.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="XPBD Distance Constraint Projection"
              filename="xpbd_distance.c"
              language="c"
              code={XPBD_CODE}
              steps={[
                {
                  title: 'Compute constraint violation C',
                  lines: [4, 5, 6, 7, 8, 9],
                  explanation:
                    'C = dist - restLen measures signed stretch/compression. Early out if particles overlap exactly to avoid normalizing a zero vector.',
                },
                {
                  title: 'Timestep-scaled compliance & Δλ',
                  lines: [13, 14, 15],
                  explanation:
                    'Reset *lambda = 0 at the start of every substep, then accumulate dLambda across solver iterations inside that substep.',
                },
                {
                  title: 'Mass-weighted correction',
                  lines: [17, 18, 19, 20, 21],
                  explanation:
                    'Heavy objects (small invM) barely budge; pinned anchors (invM = 0) never move; light cloth vertices absorb the correction cleanly.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Small substeps beat many iterations! Müller et al. (2020, <em>Small Steps in Physics Simulation</em>)
                proved that running <strong>8 substeps × 1 iteration</strong> is drastically stiffer and less jittery
                than <strong>1 substep × 8 iterations</strong> for the exact same total CPU/GPU cost.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
