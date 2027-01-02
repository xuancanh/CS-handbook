import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function CbfProjectionSvg() {
  return (
    <svg
      viewBox="0 0 780 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Control Barrier Function safety boundary h(x) = 0 showing unsafe nominal policy command projected minimally onto the safe half-space"
    >
      {/* Safe / Unsafe regions */}
      <rect x={16} y={18} width={380} height={186} rx={10} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x={110} y={44} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Safe Set C: h(x) ≥ 0
      </text>
      <circle cx={406} cy={112} r={108} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="6 3" />
      <rect x={398} y={18} width={366} height={186} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={580} y={42} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        QP Half-Space Filter (Velocity Space u)
      </text>

      {/* Robot state near boundary */}
      <circle cx={278} cy={118} r={8} fill="var(--accent)" />
      <text x={242} y={136} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Robot x
      </text>
      <text x={294} y={190} fontSize="10" fill="var(--danger)" fontWeight="700">
        Boundary h(x) = 0
      </text>

      {/* Nominal unsafe arrow */}
      <line x1={278} y1={118} x2={342} y2={98} stroke="var(--danger)" strokeWidth="2.6" strokeDasharray="4 3" />
      <polygon points="342,93 351,95 344,102" fill="var(--danger)" />
      <text x={324} y={84} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        u_nom (hits!)
      </text>

      {/* Right panel: QP projection */}
      <rect x={430} y={66} width={150} height={110} fill="var(--ok-soft)" stroke="none" />
      <rect x={580} y={66} width={154} height={110} fill="var(--danger-soft)" stroke="none" />
      <line x1={580} y1={60} x2={580} y2={182} stroke="var(--danger)" strokeWidth="2.2" />
      <text x={580} y={194} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        ḣ + α·h = 0
      </text>
      <circle cx={522} cy={126} r={5} fill="var(--text)" />
      <text x={508} y={142} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        0
      </text>
      {/* u_nom */}
      <line x1={522} y1={126} x2={656} y2={96} stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="4 3" />
      <circle cx={656} cy={96} r={5} fill="var(--danger)" />
      <text x={670} y={94} fontSize="10" fontWeight="700" fill="var(--danger)">
        u_nom
      </text>
      {/* Projected u* */}
      <line x1={522} y1={126} x2={579} y2={96} stroke="var(--ok)" strokeWidth="3.2" />
      <circle cx={580} cy={96} r={6} fill="var(--ok)" />
      <text x={548} y={84} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        u* (closest safe!)
      </text>
      <line x1={656} y1={96} x2={586} y2={96} stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x={622} y={86} textAnchor="middle" fontSize="9" fill="var(--accent)">
        min |u*−u_nom|²
      </text>
    </svg>
  );
}

function SafetyPlcChainSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Dual-channel hardware safety chain from E-stop and light curtain through Safety PLC to Safe Torque Off contactors"
    >
      {/* Channel 1 */}
      <rect x={16} y={24} width={166} height={134} rx={10} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x={99} y={48} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Dual-Ch Sensors
      </text>
      <text x={99} y={76} textAnchor="middle" fontSize="10" fill="var(--text)">
        • E-Stop (2× NC)
      </text>
      <text x={99} y={96} textAnchor="middle" fontSize="10" fill="var(--text)">
        • Safety LiDAR (OSSD)
      </text>
      <text x={99} y={116} textAnchor="middle" fontSize="10" fill="var(--text)">
        • Light Curtain
      </text>
      <text x={99} y={142} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Discrepancy &gt;50ms → Trip
      </text>

      {/* Dual arrows */}
      <line x1={182} y1={72} x2={236} y2={72} stroke="var(--danger)" strokeWidth="2.4" />
      <line x1={182} y1={108} x2={236} y2={108} stroke="var(--danger)" strokeWidth="2.4" />
      <text x={209} y={64} textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Ch A
      </text>
      <text x={209} y={124} textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Ch B
      </text>

      {/* Safety PLC */}
      <rect x={238} y={24} width={182} height={134} rx={10} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x={329} y={48} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Certified Safety PLC
      </text>
      <text x={329} y={76} textAnchor="middle" fontSize="10" fill="var(--text)">
        Lockstep Dual-MCU
      </text>
      <text x={329} y={96} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        SIL 3 / PLd–PLe Cat 3/4
      </text>
      <text x={329} y={122} textAnchor="middle" fontSize="9.5" fill="var(--warn)" fontWeight="650">
        NO Linux · NO ROS · NO AI!
      </text>
      <text x={329} y={142} textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Hardware Watchdog Heartbeat
      </text>

      {/* Dual STO arrows */}
      <line x1={420} y1={72} x2={474} y2={72} stroke="var(--warn)" strokeWidth="2.4" />
      <line x1={420} y1={108} x2={474} y2={108} stroke="var(--warn)" strokeWidth="2.4" />

      {/* STO Drives */}
      <rect x={476} y={24} width={154} height={134} rx={10} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x={553} y={48} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        STO Gate Drivers
      </text>
      <text x={553} y={78} textAnchor="middle" fontSize="10" fill="var(--text)">
        Safe Torque Off
      </text>
      <text x={553} y={98} textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Cuts PWM power stage
      </text>
      <text x={553} y={118} textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        directly in silicon
      </text>
      <text x={553} y={142} textAnchor="middle" fontSize="9" fill="var(--accent)" fontWeight="650">
        Stop Cat 0 / Cat 1
      </text>

      {/* Motors */}
      <line x1={630} y1={91} x2={668} y2={91} stroke="var(--ok)" strokeWidth="2.4" />
      <rect x={670} y={42} width={94} height={98} rx={10} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x={717} y={78} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Brakes &amp;
      </text>
      <text x={717} y={96} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Motors
      </text>
      <text x={717} y={120} textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Spring-applied
      </text>
    </svg>
  );
}

const CBF_CODE = `def cbf_qp_filter(x, obs_pos, r_safe, u_nom, alpha=1.5, u_max=3.0):
    # Single-integrator x_dot = u, barrier h(x) = ||x - obs||^2 - r_safe^2
    diff = x - obs_pos
    h = float(diff @ diff - r_safe ** 2)
    Lg_h = 2.0 * diff  # Lie derivative gradient row vector

    # Enforce affine safety constraint: Lg_h @ u + alpha * h >= 0
    margin = float(Lg_h @ u_nom + alpha * h)
    if margin >= 0.0:
        u_safe = u_nom  # Nominal AI/VLA command is already safe!
    else:
        # Closed-form QP projection (use OSQP when multiple constraints active)
        lam = -margin / (float(Lg_h @ Lg_h) + 1e-6)
        u_safe = u_nom + lam * Lg_h

    # Hardware speed clip (check feasibility if saturated!)
    norm = np.linalg.norm(u_safe)
    return u_safe if norm <= u_max else u_safe * (u_max / norm)`;

export const standardsCbfsAndHardwareSafetyTopic: Topic = {
  id: 'standards-cbfs-and-hardware-safety',
  number: '11.1',
  title: 'ISO Safety, Control Barrier Functions & Hardware E-Stops',
  summary:
    'Combine ISO 10218/15066 force-speed budgets, mathematically provable CBF-QP runtime safety filters, and certified dual-channel hardware E-stop / Safety PLC / STO chains.',
  status: 'ready',
  sections: [
    {
      id: 'sec-iso-10218-15066',
      number: '11.1.1',
      title: 'ISO 10218 / ISO/TS 15066 & Power/Force Limiting',
      depth: 'concept',
      summary:
        'Why software unit tests can never certify physical human safety, and how collaborative robot standards bound kinetic energy, transient force, and stopping distance.',
      terms: ['ISO 10218', 'ISO/TS 15066', 'SSM (Speed & Separation)', 'PFL (Power & Force Limiting)', 'PLd / SIL 3'],
      slides: [
        {
          id: 's11-1-primer',
          title: 'You Cannot Unit-Test Away Kinetic Energy',
          subtitle: 'Physical robots hurt humans — even when code has 99.9% pass rate',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                  A 50 kg industrial arm moving at 2 m/s carries <strong>100 J</strong> of kinetic energy — enough to break
                  bones in 10 milliseconds. Standards <strong>ISO 10218</strong> (updated 2025!) and{' '}
                  <strong>ISO/TS 15066</strong> define exact collaborative limits so robots and humans can safely share a cell.
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">SSM — Speed &amp; Separation Monitoring</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Uses safety LiDARs/cameras to slow the robot down as a human walks closer, and stops completely before
                      contact can ever occur: <MathFormula tex="S_p \ge S_h + S_r + S_s + C + Z_d + Z_r" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">PFL — Power &amp; Force Limiting</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Permits incidental gentle contact (cobots like UR/Franka) by capping peak transient force (e.g.,{' '}
                      <strong>140 N</strong> hand / <strong>65 N</strong> skull), quasi-static clamping force, and pressure (round edges!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Worked ISO/TS 15066 Impact Force Calculation</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Effective robot mass <MathFormula tex="m_R = 10\text{ kg}" />, human hand/arm mass <MathFormula tex="m_H = 2.0\text{ kg}" /> →
                    reduced mass <MathFormula tex="\mu = \left(\frac{1}{10}+\frac{1}{2}\right)^{-1} = \mathbf{1.67\text{ kg}}" />.
                    With skin stiffness <MathFormula tex="k = 75{,}000\text{ N/m}" /> and limit <MathFormula tex="F_{\max} = 140\text{ N}" />:{' '}
                    <MathFormula tex="v_{\max} = \frac{F_{\max}}{\sqrt{\mu k}} = \frac{140}{\sqrt{1.67 \times 75000}} \approx \mathbf{0.396\text{ m/s}}" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look at how fast speed limits tighten once you compute the real physics: a 10 kg cobot arm operating near an
              unprotected human hand cannot swing at 2 m/s — the transient force equation caps it around <strong>0.4 m/s</strong>{' '}
              unless cushioned padding lowers effective stiffness <MathFormula tex="k" />!
            </p>
          ),
        },
        {
          id: 's11-1-check',
          title: 'Concept Check: ISO/TS 15066 Force/Speed Limits',
          subtitle: 'Apply the physical levers that reduce transient collision force',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your cobot exceeds the ISO/TS 15066 transient peak force limit when carrying a sharp metal gripper near human hands. Which change directly lowers peak impact force without halting production?"
              options={[
                { id: 'a', label: 'Add compliant foam padding (lower stiffness k) and round sharp corners (larger contact area) while capping v_max', detail: 'Directly lowers F_max = v * sqrt(μk) and spreads contact pressure N/cm².' },
                { id: 'b', label: 'Double the gripper mass for smoother momentum', detail: 'Higher reduced mass μ increases impact force.' },
                { id: 'c', label: 'Make gripper edges sharper to reduce contact area', detail: 'Increases pressure N/cm² dangerously.' },
                { id: 'd', label: 'Remove joint torque sensing and run open-loop', detail: 'Eliminates collision detection.' },
              ]}
              correctId="a"
              explanation="Transient impact force scales as F = v · sqrt(μ k), and skin pain limits also cap pressure (force / area). Adding compliant padding lowers effective stiffness k, rounding edges increases area, and lowering speed v cuts energy quadratically."
            />
          ),
          notes: (
            <p>
              Remember: <strong>zero sharp pinch points</strong> — even a slow 50 N clamp across a 2 mm aluminum blade edge
              causes laceration far below the force limit!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-cbf-qp',
      number: '11.1.2',
      title: 'Control Barrier Functions (CBFs) as Real-Time QP Safety Filters',
      depth: 'mechanism',
      summary:
        'Wrap any untrusted RL policy, VLA, or human teleoperator inside a microsecond convex QP that modifies unsafe commands as little as possible while guaranteeing h(x) ≥ 0 forever.',
      terms: ['Control Barrier Function (CBF)', 'Forward Invariance', 'Class-K Function α(h)', 'Lie Derivative', 'HOCBF'],
      slides: [
        {
          id: 's11-2-svg',
          title: 'The Safety Filter Pattern: Keep the Safe Set Forward-Invariant',
          subtitle: 'Leave nominal AI commands untouched — intervene minimally ONLY near danger',
          tag: 'Mechanism',
          visual: <CbfProjectionSvg />,
          notes: (
            <>
              <p>
                Define a smooth scalar function <MathFormula tex="h(x)" /> that is <strong>positive inside the safe set</strong>,
                <strong>zero on the boundary</strong>, and negative in collision.
              </p>
              <p>
                By <strong>Nagumo&apos;s Theorem</strong>, enforcing <MathFormula tex="\dot{h}(x, u) + \alpha h(x) \ge 0" />{' '}
                (with <MathFormula tex="\alpha > 0" />) forces the robot&apos;s velocity pointing toward the wall to shrink
                exponentially to zero as it approaches <MathFormula tex="h=0" />! Because <MathFormula tex="\dot{h}" /> is
                <strong>affine in control <MathFormula tex="u" /></strong>, finding the closest safe action is a tiny,
                always-fast convex <strong>Quadratic Program (QP)</strong>!
              </p>
            </>
          ),
        },
        {
          id: 's11-2-worked',
          title: 'Worked Example: 1D Wall-Approach CBF-QP by Hand',
          subtitle: 'Robot at x = 4 m approaching wall at x = 5 m, nominal command u_nom = +2 m/s',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Exact 1D CBF-QP Solve in 3 Lines"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define barrier & derivative (wall at x = 5, α = 1.0)',
                  tex: 'h(x) = 5 - x, \\qquad \\dot{h}(x, u) = -u',
                  note: 'At x = 4 m, current safety margin is h(4) = 5 − 4 = 1.0 m (safe!).',
                },
                {
                  label: 'Check CBF constraint against nominal command u_nom = +2.0',
                  tex: '\\dot{h} + \\alpha h \\ge 0 \\iff -u + 1.0(1.0) \\ge 0 \\iff u \\le 1.0\\text{ m/s}',
                  note: 'Nominal u_nom = +2.0 violates u ≤ 1.0 — the robot would slam into the wall too aggressively!',
                },
                {
                  label: 'Minimum-intervention QP optimum u*',
                  tex: 'u^* = \\arg\\min_{u \\le 1.0} \\tfrac{1}{2}(u - 2.0)^2 = \\mathbf{+1.0\\text{ m/s}}',
                  note: 'As the robot gets closer (x = 4.9 m ⇒ h = 0.1), u* smoothly decays to +0.1 m/s — exponential braking, zero collision!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Real-world gotcha (Relative Degree 2):</strong> For real heavy robots controlled by <em>acceleration or
              torque</em> (not velocity!), <MathFormula tex="u" /> doesn&apos;t appear in <MathFormula tex="\dot{h}" /> — it
              only shows up in <MathFormula tex="\ddot{h}" />! Use <strong>High-Order CBFs (HOCBF)</strong> or braking-distance
              barriers <MathFormula tex="h(x) = (x_{\text{wall}} - x) - \frac{v^2}{2 a_{\max}}" />!
            </p>
          ),
        },
        {
          id: 's11-2-code',
          title: 'Reference CBF-QP Safety Filter (Zero Overhead When Safe)',
          subtitle: 'Handles single barriers in closed form; stack multiple walls in OSQP',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="Real-Time CBF-QP Safety Filter"
              filename="cbf_filter.py"
              language="python"
              code={CBF_CODE}
              steps={[
                {
                  title: 'Compute Barrier Margin & Lie Gradient',
                  lines: [1, 2, 3, 4, 5],
                  explanation: 'Positive h means safe distance outside radius r_safe; Lg_h points radially outward away from the obstacle.',
                },
                {
                  title: 'Zero-Intervention Fast Path',
                  lines: [7, 8, 9, 10],
                  explanation: 'When the nominal RL/VLA command already satisfies ḣ + αh >= 0, return u_nom completely unmodified.',
                  tag: 'Minimal',
                },
                {
                  title: 'Exact Orthogonal Half-Space Projection',
                  lines: [11, 12, 13, 14],
                  explanation: 'Projects u_nom orthogonally onto the boundary hyperplane ḣ + αh = 0, preserving tangent sliding motion around the obstacle.',
                },
                {
                  title: 'Hardware Limit Guard',
                  lines: [16, 17, 18],
                  explanation: 'CAUTION: naïve post-clipping can violate the CBF constraint if u_max is too small! Include box bounds inside OSQP jointly.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Important limitation:</strong> A single-step CBF-QP is <em>myopic</em> — it can stop safely dead in
              front of a wall (deadlock equilibrium) without knowing how to route around the corner. Pair it with a global
              planner (Ch. 7) or learned policy (Ch. 10) for liveness, and let CBF enforce <em>safety</em>!
            </p>
          ),
        },
        {
          id: 's11-2-check',
          title: 'Concept Check: Control Barrier Functions',
          subtitle: 'Understand the role of class-K gain α',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Inside the CBF condition ḣ + α·h ≥ 0, what happens when you shrink α from 4.0 down to 0.3 while driving toward a human exclusion zone?"
              options={[
                { id: 'a', label: 'The robot brakes earlier and behaves more conservatively far from the boundary', detail: 'Smaller α enforces gentler decay rate of safety margin h(x).' },
                { id: 'b', label: 'The robot is allowed to cross h(x) < 0 at higher speed', detail: 'Both values still preserve h ≥ 0 theoretically.' },
                { id: 'c', label: 'The safety filter turns off completely', detail: 'Only α → ∞ removes the constraint inside h > 0.' },
                { id: 'd', label: 'The QP becomes non-convex', detail: 'The constraint remains strictly affine in u.' },
              ]}
              correctId="a"
              explanation="Since the maximum allowed approach rate is −ḣ ≤ α·h, a smaller α forces slower approach and earlier intervention far from the zone. However, making α too large makes the robot brake violently at the very last instant — risking actuator saturation infeasibility!"
            />
          ),
          notes: (
            <p>
              Notice how CBFs are software safety — awesome for agile runtime filtering, <strong>NOT</strong> sufficient by
              themselves for regulatory certification! Next comes certified <strong>hardware safety</strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-hardware-estops',
      number: '11.1.3',
      title: 'Hardware E-Stops, Safety PLCs & STO Stopping Budgets',
      depth: 'internals',
      summary:
        'Why Linux and Python can never be the sole safety path, how dual-channel OSSD/STO circuits fail safe when a wire snaps, and how to compute true stopping-distance budgets.',
      terms: ['Safety PLC', 'OSSD', 'Safe Torque Off (STO)', 'Cat 0 / Cat 1 Stop', 'Dual-Channel Redundancy'],
      slides: [
        {
          id: 's11-3-svg',
          title: 'The Certified Hardware Safety Chain (Bypassing Linux Entirely)',
          subtitle: 'Even if the GPU kernel panics, the motors drop to zero torque in milliseconds',
          tag: 'Internals',
          visual: <SafetyPlcChainSvg />,
          notes: (
            <>
              <p>
                Every production warehouse AMR, cobot, and surgical system runs <strong>two independent planes</strong>:
                a smart compute plane (Linux/ROS/GPU/CBF) and a rock-solid <strong>certified hardware safety plane</strong>
                (dual-channel sensors → lockstep Safety PLC → motor drive <strong>STO</strong> silicon pins).
              </p>
              <p>
                <strong>Fail-safe rule:</strong> E-stop switches are <em>Normally Closed (NC)</em> so a cut cable or blown
                fuse immediately looks identical to hitting the red mushroom button!
              </p>
            </>
          ),
        },
        {
          id: 's11-3-worked',
          title: 'Worked Example: AMR Stopping-Distance Budget',
          subtitle: 'Never forget sensor + PLC + brake-engagement latency before deceleration starts!',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Warehouse Forklift AMR at v = 2.0 m/s, Max Decel a = 1.5 m/s², Total Latency t_react = 0.18 s</div>
                <MathFormula display tex="d_{\text{stop}} = v \cdot t_{\text{react}} + \frac{v^2}{2 a_{\max}} + d_{\text{margin}}" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Reaction Lag</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    <MathFormula tex="2.0 \times 0.18 = \mathbf{0.36\text{ m}}" />
                    <br /><span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>LiDAR + PLC + brake relay</span>
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Braking Distance</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    <MathFormula tex="\frac{4.0}{3.0} = \mathbf{1.33\text{ m}}" />
                    <br /><span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Worst-case wet floor!</span>
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>3. Minimum Zone</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    <MathFormula tex="0.36 + 1.33 + 0.25 = \mathbf{1.94\text{ m}}" />
                    <br /><span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>+0.25 m wear margin</span>
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note the difference between <strong>Stop Category 0</strong> (cut motor power immediately — uncontrolled coast,
              used only when safe) and <strong>Stop Category 1</strong> (controlled rapid electric braking first, then engage
              mechanical STO once speed hits zero — critical for heavy vertical arms that would otherwise drop under gravity!).
            </p>
          ),
        },
        {
          id: 's11-3-check',
          title: 'Concept Check: Hardware Safety Design',
          subtitle: 'Why E-stop circuits use Normally-Closed (NC) dual contacts',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why do certified industrial E-stop buttons wire TWO independent Normally-Closed (NC) contacts in parallel into a Safety PLC instead of one Normally-Open (NO) contact?"
              options={[
                { id: 'a', label: 'A cut wire opens an NC loop (failing safe to STOP), and dual channels catch a single welded/shorted contact', detail: 'Detects both open-circuit breaks and stuck-closed faults.' },
                { id: 'b', label: 'NC contacts use less copper inside the robot harness', detail: 'Dual channels actually double the wire count.' },
                { id: 'c', label: 'Allows Linux userspace Python scripts to override the button', detail: 'Never allowed in certified safety chains.' },
                { id: 'd', label: 'Doubles motor torque output during emergency braking', detail: 'Unrelated to motor power scaling.' },
              ]}
              correctId="a"
              explanation="With NC contacts, losing power or snapping a wire breaks the loop and triggers an immediate safe stop. Running two independent channels lets the Safety PLC detect a single welded contact or short circuit (channel discrepancy > 50 ms) and refuse to reset."
            />
          ),
          notes: (
            <p>
              Next in our final section: when a robot in the field trips a safety stop at 3:14 AM, how do you figure out
              <em>exactly</em> what happened in 5 minutes instead of 5 days? Meet <strong>MCAP, Foxglove, PTP clock sync,
              TF2 skew postmortems, and shadow validation</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
