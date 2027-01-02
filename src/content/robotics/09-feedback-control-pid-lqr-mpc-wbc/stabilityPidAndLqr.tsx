import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';

function LyapunovAndMarginSvg() {
  return (
    <svg
      viewBox="0 0 780 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Lyapunov energy bowl proving asymptotic stability versus delay-induced phase margin erosion"
    >
      {/* Lyapunov Energy Bowl */}
      <rect x={16} y={18} width={360} height={188} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={196} y={40} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Lyapunov Energy Bowl V(x) &gt; 0
      </text>
      <path d="M 66 78 Q 196 226 326 78" fill="none" stroke="var(--accent)" strokeWidth="3" />
      <circle cx={196} cy={152} r={5} fill="var(--ok)" />
      <text x={196} y={172} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        x* = 0 (V = 0)
      </text>
      {/* Marble rolling down */}
      <circle cx={112} cy={112} r={8} fill="var(--purple)" />
      <path d="M 122 120 Q 152 142 182 148" fill="none" stroke="var(--purple)" strokeWidth="2.2" />
      <polygon points="182,143 190,149 180,153" fill="var(--purple)" />
      <text x={120} y={96} fontSize="10" fontWeight="700" fill="var(--purple)">
        V̇(x) &lt; 0
      </text>
      <text x={196} y={193} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        If energy always drops, the marble must settle at 0!
      </text>

      {/* Phase Margin */}
      <rect x={404} y={18} width={360} height={188} rx={10} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x={584} y={40} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Phase Margin (Delay Robustness at Crossover ω_c)
      </text>
      {/* Phase axis */}
      <line x1={438} y1={148} x2={730} y2={148} stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x={734} y={152} fontSize="9.5" fill="var(--danger)" fontWeight="700">
        −180°
      </text>
      {/* Phase curve */}
      <path d="M 438 72 C 510 74, 570 96, 622 118 C 662 135, 692 152, 725 168" fill="none" stroke="var(--teal)" strokeWidth="2.8" />
      {/* Crossover vertical */}
      <line x1={598} y1={60} x2={598} y2={166} stroke="var(--text-faint)" strokeDasharray="3 3" />
      <text x={598} y={56} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        ω_c (|L|=1)
      </text>
      {/* Margin arrow */}
      <line x1={598} y1={108} x2={598} y2={148} stroke="var(--ok)" strokeWidth="3.2" />
      <text x={610} y={132} fontSize="10.5" fontWeight="700" fill="var(--ok)">
        PM ≈ 45°–60°
      </text>
      <text x={584} y={193} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Every delay τ_d subtracts ω_c · τ_d radians of phase margin!
      </text>
    </svg>
  );
}

function PidAntiWindupSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="PID block diagram showing actuator saturation rail and back-calculation anti-windup feedback loop into the integrator"
    >
      {/* Error */}
      <circle cx={68} cy={84} r={16} fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x={68} y={89} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Σ
      </text>
      <line x1={18} y1={84} x2={50} y2={84} stroke="var(--text-muted)" strokeWidth="1.8" />
      <text x={32} y={76} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        r(t)
      </text>
      <line x1={84} y1={84} x2={132} y2={84} stroke="var(--accent)" strokeWidth="2" />
      <text x={108} y={76} textAnchor="middle" fontSize="10" fill="var(--accent)">
        e(t)
      </text>

      {/* P / I / D blocks */}
      <rect x={134} y={24} width={118} height={34} rx={6} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x={193} y={45} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        P: K_p · e
      </text>

      <rect x={134} y={67} width={118} height={36} rx={6} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x={193} y={89} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        I: K_i ∫ (e + aw)
      </text>

      <rect x={134} y={112} width={118} height={34} rx={6} fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x={193} y={133} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        D: −K_d · ẏ_lpf
      </text>

      {/* Sum to u_raw */}
      <circle cx={302} cy={84} r={16} fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x={302} y={89} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Σ
      </text>
      <line x1={252} y1={41} x2={292} y2={72} stroke="var(--accent)" strokeWidth="1.4" />
      <line x1={252} y1={84} x2={286} y2={84} stroke="var(--purple)" strokeWidth="1.4" />
      <line x1={252} y1={129} x2={292} y2={96} stroke="var(--teal)" strokeWidth="1.4" />

      <line x1={318} y1={84} x2={372} y2={84} stroke="var(--text-muted)" strokeWidth="1.8" />
      <text x={345} y={76} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        u_raw
      </text>

      {/* Saturation block */}
      <rect x={374} y={56} width={104} height={56} rx={8} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <path d="M 388 100 L 408 100 L 444 68 L 464 68" fill="none" stroke="var(--warn)" strokeWidth="2.4" />
      <text x={426} y={128} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Clamp [−u_max, +u_max]
      </text>

      {/* Output u_sat to Plant */}
      <line x1={478} y1={84} x2={548} y2={84} stroke="var(--ok)" strokeWidth="2.2" />
      <text x={513} y={76} textAnchor="middle" fontSize="9.5" fill="var(--ok)" fontWeight="700">
        u_sat
      </text>
      <rect x={550} y={58} width={120} height={52} rx={8} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x={610} y={81} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Robot Plant
      </text>
      <text x={610} y={98} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Motors + Inertia
      </text>
      <line x1={670} y1={84} x2={750} y2={84} stroke="var(--ok)" strokeWidth="2" />
      <text x={720} y={76} textAnchor="middle" fontSize="10" fill="var(--ok)">
        y(t)
      </text>

      {/* Back-calc Anti-Windup return line */}
      <path d="M 505 84 L 505 168 L 193 168 L 193 103" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <path d="M 342 84 L 342 168" fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 3" />
      <rect x={268} y={154} width={166} height={26} rx={5} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x={351} y={171} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        aw = K_aw · (u_sat − u_raw)
      </text>
    </svg>
  );
}

const PID_C_CODE = `typedef struct {
  float kp, ki, kd, k_aw, u_max, alpha_lpf;
  float integrator, prev_meas, d_filt;
} PidState;

float pid_step_1khz(PidState *p, float ref, float meas, float dt) {
  float err = ref - meas;
  // Derivative ON MEASUREMENT avoids spike when ref jumps!
  float raw_d = -(meas - p->prev_meas) / dt;
  p->prev_meas = meas;
  p->d_filt = p->alpha_lpf * p->d_filt + (1.0f - p->alpha_lpf) * raw_d;

  float u_unsat = p->kp * err + p->ki * p->integrator + p->kd * p->d_filt;
  float u_sat = fminf(fmaxf(u_unsat, -p->u_max), p->u_max);

  // Back-calculation anti-windup drains excess integral while saturated
  float aw_err = u_sat - u_unsat;
  p->integrator += (err + p->k_aw * aw_err) * dt;
  return u_sat;
}`;

export const stabilityPidAndLqrTopic: Topic = {
  id: 'stability-pid-and-lqr',
  number: '9.1',
  title: 'Stability Margins & Industrial PID Control',
  summary:
    'Prove stability directly with Lyapunov energy bowls, budget transport-delay phase margins, and implement rock-solid 1 kHz discrete PID loops with anti-windup and derivative filtering.',
  status: 'ready',
  sections: [
    {
      id: 'sec-lyapunov-margins',
      number: '9.1.1',
      title: 'Lyapunov Stability & Phase / Gain Margins',
      depth: 'concept',
      summary:
        'Why feedback works, how to verify nonlinear stability without solving differential equations, and how millisecond sensor delays silently erode phase margin into oscillation.',
      terms: ['Closed-Loop Feedback', 'Lyapunov Function V(x)', 'Asymptotic Stability', 'Crossover Frequency ω_c', 'Phase Margin'],
      slides: [
        {
          id: 's9-1-primer',
          title: 'Open-Loop Dreams vs. Real-World Disturbances',
          subtitle: 'Why even a perfect trajectory drifts off course within 200 ms',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                  Battery voltage sags, floors tilt, payloads shift, and wind gusts hit mid-flight. Playing back raw torques
                  from Chapter 8 (open-loop) fails instantly. <strong>Feedback control</strong> measures the error{' '}
                  <MathFormula tex="e(t) = r(t) - y(t)" /> thousands of times per second and pushes it back to zero!
                </p>
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Lyapunov Stability (Nonlinear)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Invent an &ldquo;energy-like&rdquo; bowl <MathFormula tex="V(x) > 0" /> with <MathFormula tex="V(0) = 0" />.
                      If the controller forces <MathFormula tex="\dot{V}(x) < 0" /> everywhere except 0, the robot <em>must</em> settle at equilibrium — no ODE solution needed!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Phase Margin (Linear Delay Safety)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      How many degrees of extra phase lag the loop can absorb at gain crossover (<MathFormula tex="|L(j\omega_c)|=1" />)
                      before flipping negative feedback into runaway oscillation at <MathFormula tex="-180^\circ" />. Rule of thumb: keep <strong>PM ≥ 45°–60°</strong>!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Worked Delay Erosion Check</div>
                  <p style={{ margin: 0, fontSize: '0.84rem' }}>
                    Suppose a snappy joint servo has crossover <MathFormula tex="\omega_c = 20\text{ rad/s}" /> (~3.2 Hz) and phase margin{' '}
                    <MathFormula tex="50^\circ" />. A hidden Wi-Fi or camera pipeline adds <MathFormula tex="\tau_d = 45\text{ ms}" /> delay:
                    {' '}<MathFormula tex="\Delta\phi = \omega_c \tau_d = 20 \times 0.045 = 0.90\text{ rad} \approx \mathbf{51.6^\circ}" />!
                    Remaining PM: <MathFormula tex="50^\circ - 51.6^\circ = \mathbf{-1.6^\circ}" /> ⇒ <strong>Instant violent oscillation!</strong>
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Every robotics control engineer memorizes that delay formula: <MathFormula tex="\Delta\phi = \omega_c \tau_d" />.
              It instantly explains why you cannot run an aggressive high-bandwidth loop over Bluetooth, ROS 2 Python garbage
              collection stalls, or slow camera pipelines — the faster you want to react, the smaller your allowed loop delay!
            </p>
          ),
        },
        {
          id: 's9-1-diagram',
          title: 'Visualizing Lyapunov Energy Decay & Phase Margin',
          subtitle: 'Two complementary lenses: time-domain energy vs. frequency-domain delay budget',
          tag: 'Mechanism',
          visual: <LyapunovAndMarginSvg />,
          notes: (
            <ul>
              <li>
                <strong>Left (Lyapunov):</strong> Think of a marble rolling inside a friction-filled bowl. Total energy
                (kinetic + potential) is strictly positive everywhere except the bottom and strictly shrinks due to damping.
              </li>
              <li>
                <strong>Right (Phase Margin):</strong> At the crossover frequency <MathFormula tex="\omega_c" /> where loop gain
                is exactly 1, if phase lag reaches <MathFormula tex="-180^\circ" />, a negative-feedback sign flips into
                <em>positive feedback</em> and every bump grows forever!
              </li>
            </ul>
          ),
        },
        {
          id: 's9-1-worked-lyap',
          title: 'Worked Example: Proving a Damped Spring Is Globally Stable',
          subtitle: 'Checking V(x) > 0 and V̇(x) ≤ 0 by hand in 3 lines',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Plant: Unit-Mass Spring-Damper (PD Controlled Joint)</div>
                <MathFormula display tex="\ddot{q} + b\dot{q} + kq = 0 \qquad (b > 0,\; k > 0)" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 1: Pick Mechanical Energy</div>
                  <MathFormula display tex="V(q, \dot{q}) = \tfrac{1}{2}k q^2 + \tfrac{1}{2}\dot{q}^2" />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Positive everywhere except <MathFormula tex="(0,0)" />.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step 2: Differentiate Along Motion</div>
                  <MathFormula display tex="\dot{V} = kq\dot{q} + \dot{q}(-b\dot{q}-kq) = -b\dot{q}^2 \le 0" />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Spring terms cancel identically!
                  </p>
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Step 3: LaSalle&apos;s Invariance Finale</div>
                <p style={{ margin: 0, fontSize: '0.85rem' }}>
                  <MathFormula tex="\dot{V} = 0" /> only when <MathFormula tex="\dot{q} = 0" />. Plugging <MathFormula tex="\dot{q}=\ddot{q}=0" />{' '}
                  into the ODE forces <MathFormula tex="kq = 0 \Rightarrow q = 0" />. Thus the joint <em>must</em> come to rest at zero from <strong>any</strong> initial state!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              This exact proof extends straight to 7-DOF nonlinear robot arms (<strong>gravity-compensated PD control</strong>):
              potential energy + kinetic energy decreases monotonically via joint damping <MathFormula tex="-b_i \dot{q}_i^2" />,
              proving global asymptotic stability without linearizing sine/cosine inertia matrices!
            </p>
          ),
        },
        {
          id: 's9-1-check',
          title: 'Concept Check: Phase Margin & Transport Delay',
          subtitle: 'Compute the maximum tolerable latency before your loop goes unstable',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A drone attitude loop has crossover frequency ω_c = 10 rad/s and a phase margin of 57.3° (= 1.0 rad). Roughly what pure transport delay τ_d eats up the entire phase margin?"
              options={[
                { id: 'a', label: '10 ms', detail: 'Only 0.1 rad of phase lag.' },
                { id: 'b', label: '50 ms', detail: '0.5 rad of phase lag (still 28° margin left).' },
                { id: 'c', label: '100 ms', detail: 'Δφ = ω_c · τ_d = 10 × 0.1 = 1.0 rad = 57.3°.' },
                { id: 'd', label: '500 ms', detail: '5 rad lag — already unstable long ago.' },
              ]}
              correctId="c"
              explanation="Pure delay adds phase lag Δφ = ω_c · τ_d radians. With ω_c = 10 rad/s, τ_d = 0.1 s (100 ms) removes 1.0 rad ≈ 57.3°, driving phase margin to zero and pushing the closed-loop system into sustained oscillation."
            />
          ),
          notes: (
            <p>
              That is why real-time drone attitude controllers run on dedicated microcontrollers with gyro-to-ESC latencies
              below <strong>1 ms</strong> — leaving massive phase-margin headroom!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-industrial-pid',
      number: '9.1.2',
      title: 'Industrial PID, Derivative Kick & Anti-Windup',
      depth: 'mechanism',
      summary:
        'Why textbook PID formulas blow up hardware on the very first setpoint step, and how back-calculation anti-windup and derivative-on-measurement fix it in 12 lines of C.',
      terms: ['Proportional-Integral-Derivative', 'Integrator Windup', 'Back-Calculation', 'Derivative Kick', 'Low-Pass Filter'],
      slides: [
        {
          id: 's9-2-diagram',
          title: 'Production PID Block Diagram With Back-Calculation Anti-Windup',
          subtitle: 'The tiny red feedback wire that saves robots from slamming into limits',
          tag: 'Mechanism',
          visual: <PidAntiWindupSvg />,
          notes: (
            <>
              <p>
                Textbook PID sums three terms: <strong>P</strong> (spring pulling toward target), <strong>I</strong> (eliminates
                steady-state sag from gravity/friction), and <strong>D</strong> (virtual damper killing overshoot).
              </p>
              <p>
                <strong>The catastrophic bug:</strong> when the commanded torque <code>u_raw</code> hits the physical motor
                rail <code>±u_max</code>, the arm cannot speed up any faster — yet the naive integrator keeps accumulating huge
                error! Once the arm finally crosses the target, that bloated integrator stays positive and slams the arm far
                past the goal. The red <strong>back-calculation</strong> loop measures <code>u_sat − u_raw</code> and actively
                drains the excess charge!
              </p>
            </>
          ),
        },
        {
          id: 's9-2-worked',
          title: 'Worked Example: 3 Ticks of Integrator Windup by Hand',
          subtitle: 'Motor rail u_max = 10 N·m, dt = 0.1 s, K_p = 8, K_i = 4, constant error e = 2.0',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Naive PID (No Anti-Windup)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.6 }}>
                    • Tick 1: <MathFormula tex="I = 0.2 \Rightarrow u_{\text{raw}}=16.8 \to u_{\text{sat}}=10" /><br />
                    • Tick 2: <MathFormula tex="I = 0.4 \Rightarrow u_{\text{raw}}=17.6 \to u_{\text{sat}}=10" /><br />
                    • Tick 3: <MathFormula tex="I = 0.6 \Rightarrow u_{\text{raw}}=18.4 \to u_{\text{sat}}=10" /><br />
                    At arrival (<MathFormula tex="e=0" />), <MathFormula tex="K_i I = \mathbf{+2.4\text{ N}\cdot\text{m}}" /> still pushing forward!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Back-Calc Anti-Windup (K_aw = 0.5)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.6 }}>
                    • Tick 1: <MathFormula tex="u_{\text{sat}}-u_{\text{raw}} = -6.0" /><br />
                    <MathFormula tex="\Delta I = (2.0 + 0.5(-6.0))(0.1) = \mathbf{-0.1}" /> (clamped ≥ 0!)<br />
                    Integrator stays near <strong>0.0</strong> while motor is maxed out — zero overshoot upon arrival!
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Also notice <strong>derivative kick</strong>: differentiating <code>err = ref - meas</code> produces a giant
              Dirac spike whenever <code>ref</code> steps from 0° to 90°. Production code differentiates{' '}
              <strong>only the measurement</strong> (<code>−d(meas)/dt</code>) and passes it through a first-order low-pass
              filter so encoder quantization noise doesn&apos;t overheat the MOSFETs!
            </p>
          ),
        },
        {
          id: 's9-2-code',
          title: 'Deterministic 1 kHz Embedded C PID Loop',
          subtitle: 'Zero heap allocations, branch-minimal, anti-windup & LPF baked in',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="Production 1 kHz Joint PID ISR"
              filename="pid_controller.c"
              language="c"
              code={PID_C_CODE}
              steps={[
                {
                  title: 'Derivative on Measurement + Low-Pass Filter',
                  lines: [6, 7, 8, 9, 10, 11],
                  explanation: 'Differentiates −meas instead of error to eliminate setpoint step spikes, then smooths high-frequency encoder noise via exponential moving average.',
                  tag: 'No Kick',
                },
                {
                  title: 'Unsaturated Sum & Rail Clamp',
                  lines: [13, 14],
                  explanation: 'Computes raw command then clamps strictly within physical torque/voltage limits [−u_max, +u_max].',
                },
                {
                  title: 'Back-Calculation Anti-Windup',
                  lines: [16, 17, 18],
                  explanation: 'When unsaturated, aw_err = 0 and it behaves like classic PID. When saturated, negative aw_err drains the integrator smoothly.',
                  tag: 'Safe',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Rule of thumb: set <code>k_aw ≈ 1 / T_i</code> (roughly <code>ki / kp</code>) and pick the derivative LPF cutoff
              frequency ~5–10× above the closed-loop bandwidth so it kills encoder hiss without robbing phase margin.
            </p>
          ),
        },
        {
          id: 's9-2-check',
          title: 'Concept Check: Derivative Kick',
          subtitle: 'Prevent violent motor spikes during step commands',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You command a robotic arm joint to jump its target reference from 0 rad to 1.0 rad in one 1 ms control tick. Your motors emit a deafening thump even though the arm hasn't moved yet. Which fix eliminates this?"
              options={[
                { id: 'a', label: 'Double the proportional gain K_p', detail: 'Increases the initial torque step even further.' },
                { id: 'b', label: 'Remove the saturation clamp', detail: 'Allows unsafe peak current.' },
                { id: 'c', label: 'Disable the integral term forever', detail: 'Leaves steady-state gravity sag.' },
                { id: 'd', label: 'Compute the D-term on −d(measurement)/dt instead of d(error)/dt', detail: 'Removes the artificial infinite spike from the instantaneous setpoint jump.' },
              ]}
              correctId="d"
              explanation="When ref jumps instantly, d(ref − meas)/dt spikes to +1.0 / 0.001 = 1000 rad/s in one tick — known as derivative kick. Differentiating only the measured position (−d(meas)/dt) preserves full velocity damping while completely eliminating the setpoint spike."
            />
          ),
          notes: (
            <p>
              Wait — PID only controls <strong>one scalar input → one scalar output</strong> at a time. When a humanoid or
              balancing robot has coupled legs, torso, and arms, you need state-space <strong>LQR, MPC, and Whole-Body Control</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
