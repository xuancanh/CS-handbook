import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { ForwardVsReverseAdLab } from './labs/ForwardVsReverseAdLab';

function ForwardVsReverseFlowSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Forward-mode JVP pushing tangent vectors left-to-right versus Reverse-mode VJP pulling adjoint cotangents right-to-left"
    >
      {/* Forward panel */}
      <rect x="16" y="14" width="352" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="192" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Forward Mode (JVP): Push Tangents →
      </text>
      {[
        { x: 64, lbl: 'x', sub: 'seed v' },
        { x: 148, lbl: 'v₁', sub: 'v̇₁ = J₁v' },
        { x: 232, lbl: 'v₂', sub: 'v̇₂ = J₂v̇₁' },
        { x: 316, lbl: 'y', sub: 'J·v' },
      ].map((n, i) => (
        <g key={n.lbl}>
          <rect x={n.x - 28} y="76" width="56" height="54" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x={n.x} y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">{n.lbl}</text>
          <text x={n.x} y="116" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">{n.sub}</text>
          {i < 3 && (
            <>
              <line x1={n.x + 28} y1="103" x2={n.x + 52} y2="103" stroke="var(--accent)" strokeWidth="2" />
              <polygon points={`${n.x + 56},103 ${n.x + 48},98 ${n.x + 48},108`} fill="var(--accent)" />
            </>
          )}
        </g>
      ))}
      <text x="192" y="158" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        1 pass computes 1 column of Jacobian J (n inputs → n passes)
      </text>
      <text x="192" y="177" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Memory: O(1) extra — no tape needed!
      </text>

      {/* Reverse panel */}
      <rect x="392" y="14" width="352" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="568" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Reverse Mode (VJP): Pull Adjoints ←
      </text>
      {[
        { x: 440, lbl: 'x', sub: 'uᵀJ' },
        { x: 524, lbl: 'v₁', sub: 'v̄₁ = v̄₂J₂' },
        { x: 608, lbl: 'v₂', sub: 'v̄₂ = uᵀJ₃' },
        { x: 692, lbl: 'y', sub: 'seed uᵀ' },
      ].map((n, i) => (
        <g key={n.lbl}>
          <rect x={n.x - 28} y="76" width="56" height="54" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
          <text x={n.x} y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">{n.lbl}</text>
          <text x={n.x} y="116" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">{n.sub}</text>
          {i < 3 && (
            <>
              <line x1={n.x + 56} y1="103" x2={n.x + 32} y2="103" stroke="var(--purple)" strokeWidth="2" />
              <polygon points={`${n.x + 28},103 ${n.x + 36},98 ${n.x + 36},108`} fill="var(--purple)" />
            </>
          )}
        </g>
      ))}
      <text x="568" y="158" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        1 pass computes 1 row of Jacobian J (m outputs → m passes)
      </text>
      <text x="568" y="177" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Memory: O(tape) — stores primals for backward!
      </text>
    </svg>
  );
}

function TapeVsAdjointOdeSvg() {
  return (
    <svg
      viewBox="0 0 760 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between storing every intermediate ODE solver step on a memory-heavy tape versus solving the continuous adjoint ODE backward in O(1) memory"
    >
      {/* Top row: Discrete tape backprop */}
      <rect x="18" y="14" width="724" height="88" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="36" y="36" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Naive Backprop Through ODE Solver — Memory: O(L steps)
      </text>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 44 + i * 108;
        return (
          <g key={i}>
            <rect x={x} y="48" width="84" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.3" />
            <text x={x + 42} y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
              z(t{i})
            </text>
            <text x={x + 42} y="78" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
              cached!
            </text>
            {i < 5 && (
              <line x1={x + 84} y1="66" x2={x + 108} y2="66" stroke="var(--danger)" strokeWidth="1.5" />
            )}
          </g>
        );
      })}
      <text x="720" y="70" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--danger)">1000+ steps → OOM</text>

      {/* Bottom row: Continuous adjoint ODE */}
      <rect x="18" y="118" width="724" height="88" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="36" y="140" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Continuous Adjoint Sensitivity — Memory: O(1) state + adjoint
      </text>
      <rect x="44" y="152" width="118" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="103" y="169" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">t₀: z(t₀)</text>
      <text x="103" y="182" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">recover ∂L/∂θ</text>

      {/* Forward arc */}
      <path d="M 164 162 Q 375 130, 586 162" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="590,163 580,157 582,167" fill="var(--accent)" />
      <text x="375" y="144" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Forward solve (no tape kept): ż = f(z, t, θ)
      </text>

      {/* Backward adjoint arc */}
      <path d="M 588 182 Q 375 212, 166 182" fill="none" stroke="var(--purple)" strokeWidth="2.2" />
      <polygon points="162,181 172,187 170,177" fill="var(--purple)" />
      <text x="375" y="199" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        Backward adjoint ODE: ȧ = −aᵀ(∂f/∂z), reconstruct z(t) on the fly
      </text>

      <rect x="592" y="152" width="126" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="655" y="169" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">t₁: z(t₁)</text>
      <text x="655" y="182" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">a(t₁) = ∂L/∂z(t₁)</text>
    </svg>
  );
}

const adjointOdeCode = `import math

def solve_neural_ode_adjoint(z0, theta, t1=1.0, z_target=3.0, steps=400):
    # Toy 1D Neural ODE: dz/dt = theta * z, loss L = 0.5 * (z(t1) - z_target)^2
    dt = t1 / steps

    # 1. Forward pass (keep ONLY final state z(t1) — O(1) memory!)
    z = z0
    for _ in range(steps):
        # RK2 midpoint step for accuracy
        k1 = theta * z
        k2 = theta * (z + 0.5 * dt * k1)
        z += dt * k2

    # 2. Seed adjoint at terminal time t1: a(t1) = dL/dz(t1)
    a = z - z_target
    grad_theta = 0.0

    # 3. Integrate [z, a, grad_theta] BACKWARD from t1 to 0
    for _ in range(steps):
        h = -dt  # negative step backward in time
        # Augmented dynamics: dz/dt = theta*z, da/dt = -a*theta, dg/dt = -a*z
        def aug(zi, ai):
            return (theta * zi, -ai * theta, -ai * zi)
        kz1, ka1, kg1 = aug(z, a)
        kz2, ka2, kg2 = aug(z + 0.5 * h * kz1, a + 0.5 * h * ka1)
        z += h * kz2
        a += h * ka2
        grad_theta += h * kg2

    exact = (z0 * math.exp(theta * t1) - z_target) * t1 * z0 * math.exp(theta * t1)
    return grad_theta, exact

g_adj, g_exact = solve_neural_ode_adjoint(z0=1.0, theta=0.8)
print(f"Adjoint={g_adj:.6f} | Exact={g_exact:.6f} | err={abs(g_adj-g_exact):.2e}")`;

export const wengertAdjointAutodiffTopic: Topic = {
  id: 'calc-08-wengert-adjoint-autodiff',
  number: '8.2',
  title: 'Wengert Graphs, Forward/Reverse AD & Adjoint Sensitivity',
  summary:
    'Trace Wengert computational graphs with dual tangents (JVP) and reverse adjoints (VJP), compare memory/pass complexity, derive the continuous adjoint ODE for Neural ODEs & Flow Matching, and survey differentiable physics/rendering.',
  status: 'ready',
  sections: [
    {
      id: 'calc-08-s3-wengert-ad',
      number: '8.2.1',
      title: 'Wengert Computational Graphs, JVP vs. VJP & Memory Trade-Offs',
      depth: 'mechanism',
      summary:
        'See how breaking a program into elementary ops unlocks exact derivatives at machine precision — and why reverse mode dominates scalar-loss differentiation.',
      terms: [
        'Wengert tape (computational graph)',
        'Primal value vᵢ',
        'Tangent v̇ᵢ (JVP)',
        'Adjoint / cotangent v̄ᵢ (VJP)',
        'Fan-out summation rule',
        'Binomial checkpointing (Griewank)',
      ],
      slides: [
        {
          id: 'calc-08-s3-1-primer',
          title: 'Wengert Graphs: Turning Formulas into Elementary Ops (Primer)',
          subtitle: 'Every smooth function compiles to a DAG of +, ×, sin, ln — automatic differentiation applies the chain rule node by node.',
          tag: 'Vocabulary',
          fragments: 2,
          takeaway: 'Forward mode (JVP) costs O(n) passes with O(1) memory; reverse mode (VJP) costs O(m) passes with O(tape) memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ForwardVsReverseFlowSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.82rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Forward Tangent (Dual Number, Ch. 2)</div>
                    <MathFormula tex="\dot{v}_i = \frac{\partial v_i}{\partial x}\,v \quad \Rightarrow \quad \text{JVP} = J_F(x)\,v" display />
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Propagates how a small nudge <strong>v</strong> to the inputs shifts every intermediate node <em>vᵢ</em>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Reverse Adjoint (Cotangent Pullback)</div>
                    <MathFormula tex="\bar{v}_i = \sum_{j \in \text{children}(i)} \bar{v}_j \frac{\partial v_j}{\partial v_i} \quad \Rightarrow \quad \text{VJP} = u^\top J_F(x)" display />
                    <div style={{ color: 'var(--text-secondary)' }}>
                      When node <em>vᵢ</em> feeds multiple children (fan-out), its adjoint <strong>sums</strong> all incoming sensitivities!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Scope Boundary">
                  Here we master the <strong>calculus and graph algorithm</strong> of AD (Wengert tapes, JVP/VJP duality, and memory
                  bounds). Low-level GPU kernel fusion and tensor compiler dispatch live in the Machine Learning Systems book.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Automatic differentiation (AD) is <strong>not</strong> finite differences (which suffer truncation + rounding noise from
                Chapter 1) and <strong>not</strong> symbolic algebra (which causes expression blow-up). It evaluates exact numerical
                derivatives by applying the multivariable chain rule (Chapter 5) to the trace of elementary arithmetic operations —
                a list known as a <strong>Wengert tape</strong> (1964).
              </p>
              <p>
                Because matrix multiplication is associative, multiplying a chain of Jacobians{' '}
                <MathFormula tex="J_3 J_2 J_1" /> from <strong>right to left</strong> with a seed vector <MathFormula tex="v" /> gives a
                <strong>Jacobian–Vector Product (JVP)</strong>; multiplying from <strong>left to right</strong> with a covector{' '}
                <MathFormula tex="u^\top" /> gives a <strong>Vector–Jacobian Product (VJP)</strong>. Neither mode ever materializes the
                full Jacobian matrix!
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s3-2-trace',
          title: 'Worked Trace: Baydin Benchmark by Hand on a Wengert Tape',
          subtitle: 'Compute exact ∂f/∂x₁ and ∂f/∂x₂ for f(x₁, x₂) = ln(x₁) + x₁x₂ − sin(x₂) at (2, 5).',
          tag: 'State Trace',
          takeaway: 'Every fan-out node (here v₁ feeds both v₃ and v₄; v₂ feeds v₄ and v₅) accumulates contributions via +=.',
          visual: (
            <StateTrace
              title="Reverse-Mode Sweep: f(2, 5) = ln(2) + 2·5 − sin(5) ≈ 11.6521"
              columns={['Tape Node', 'Value / Adjoint', 'Rule Applied']}
              steps={[
                {
                  label: '1. Forward primal pass (save tape)',
                  summary: 'Evaluate inputs → intermediate nodes → output v₇.',
                  status: 'normal',
                  state: {
                    'v₁ = x₁': '2.0000',
                    'v₂ = x₂': '5.0000',
                    'v₃ = ln(v₁)': '0.6931',
                    'v₄ = v₁·v₂': '10.0000',
                    'v₅ = sin(v₂)': '-0.9589',
                    'v₆ = v₃ + v₄': '10.6931',
                    'v₇ = v₆ − v₅': '11.6521',
                  },
                },
                {
                  label: '2. Seed output & differentiate v₇ = v₆ − v₅',
                  summary: 'Start at the scalar output: v̄₇ = ∂f/∂v₇ = 1.',
                  status: 'normal',
                  state: {
                    'v̄₇': '1.0000',
                    'v̄₆ += v̄₇·(+1)': '1.0000',
                    'v̄₅ += v̄₇·(−1)': '-1.0000',
                    'v̄₃, v̄₄': '0 (pending)',
                    'v̄₁, v̄₂': '0 (pending)',
                  },
                },
                {
                  label: '3. Pull back through v₆ = v₃ + v₄',
                  summary: 'Addition copies adjoint 1.0000 to both v₃ and v₄.',
                  status: 'normal',
                  state: {
                    'v̄₅': '-1.0000',
                    'v̄₄ += v̄₆·1': '1.0000',
                    'v̄₃ += v̄₆·1': '1.0000',
                    'v̄₁, v̄₂': '0 (pending)',
                  },
                },
                {
                  label: '4. Pull back v₅ = sin(v₂) & v₄ = v₁·v₂',
                  summary: 'v₂ receives TWO contributions (fan-out sum!). cos(5) ≈ 0.2837.',
                  status: 'ok',
                  state: {
                    'v̄₂ from v₅': '(-1)·cos(5) = -0.2837',
                    'v̄₂ from v₄': '1·v₁ = +2.0000',
                    'v̄₂ TOTAL': '1.7163 (exact ∂f/∂x₂!)',
                    'v̄₁ from v₄': '1·v₂ = +5.0000 (partial)',
                  },
                },
                {
                  label: '5. Pull back v₃ = ln(v₁) → finish!',
                  summary: 'v₁ receives its second contribution 1/v₁ = 0.5000. Both partials done in 1 sweep!',
                  status: 'ok',
                  state: {
                    'v̄₁ from v₃': '1·(1/2) = +0.5000',
                    'v̄₁ TOTAL': '5.5000 (exact ∂f/∂x₁!)',
                    'v̄₂ TOTAL': '1.7163 (exact ∂f/∂x₂!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how crucial the <code>+=</code> accumulation is in steps 4 and 5! A classic bug when writing a toy autograd
                engine is using <code>=</code> instead of <code>+=</code> on a node&rsquo;s gradient slot — which silently drops one
                branch whenever a variable appears more than once in an expression.
              </p>
              <p>
                Also verify by hand: exact <MathFormula tex="\partial f/\partial x_1 = 1/x_1 + x_2 = 0.5 + 5 = 5.5" /> and{' '}
                <MathFormula tex="\partial f/\partial x_2 = x_1 - \cos(x_2) = 2 - 0.2837 = 1.7163" />. Both matched in one single
                reverse pass!
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s3-3-lab',
          title: 'Interactive Lab: Wengert Graph JVP vs. VJP Explorer',
          subtitle: 'Toggle forward vs. reverse sweeps, vary inputs, and test the full-Jacobian pass calculator.',
          tag: 'Interactive Lab',
          takeaway: 'Use Reverse Mode whenever m ≪ n (scalar losses) and Forward Mode whenever n ≪ m (few parameters, huge output field).',
          visual: <ForwardVsReverseAdLab />,
          notes: (
            <>
              <p>
                Try these three quick experiments in the lab above:
              </p>
              <ol>
                <li>
                  Switch to <strong>Forward Mode (JVP)</strong> and toggle between Seed <MathFormula tex="\partial/\partial x_1" /> and
                  Seed <MathFormula tex="\partial/\partial x_2" />. Notice it takes <strong>two separate sweeps</strong> to recover the
                  same gradient values that <strong>Reverse Mode</strong> got in one!
                </li>
                <li>
                  Drag the <strong>Sweep step</strong> slider in Reverse Mode from 1 to 7 and watch how the purple adjoint{' '}
                  <MathFormula tex="\bar{v}_i" /> propagates strictly opposite to data flow.
                </li>
                <li>
                  In the <strong>Full-Jacobian Pass Calculator</strong>, flip <MathFormula tex="n = 10{,}000, m = 1" /> (scalar loss)
                  versus <MathFormula tex="n = 3, m = 10{,}000" /> (3D ray/camera parameter perturbing a 10k-pixel image). Notice how
                  the winning mode flips completely!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'calc-08-s3-4-complexity-check',
          title: 'Pass Complexity, Memory Checkpointing & Retrieval Check',
          subtitle: 'Why a 1-scalar loss flips the economics by 7 orders of magnitude — and how Griewank beats O(T) RAM.',
          tag: 'Trade-Offs & Check',
          fragments: 1,
          takeaway: 'Reverse AD costs ≤ 5× the primal FLOPs (Baur–Strassen theorem), making tape memory — not compute — the real bottleneck.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Passes Needed for Full Jacobian of F : ℝⁿ → ℝᵐ (Log Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Scalar loss (n=10⁷, m=1): Reverse VJP',
                    sublabel: '1 backward pass for all 10M weights',
                    value: 1,
                    displayValue: '1 pass',
                    tone: 'purple',
                  },
                  {
                    label: 'Scalar loss (n=10⁷, m=1): Forward JVP',
                    sublabel: '1 pass per parameter!',
                    value: 10000000,
                    displayValue: '10,000,000 passes',
                    tone: 'danger',
                  },
                  {
                    label: '3-param sim (n=3, m=10⁶): Forward JVP',
                    sublabel: '3 tangent sweeps, O(1) tape',
                    value: 3,
                    displayValue: '3 passes',
                    tone: 'accent',
                  },
                  {
                    label: '3-param sim (n=3, m=10⁶): Reverse VJP',
                    sublabel: '1 pass per output pixel!',
                    value: 1000000,
                    displayValue: '1,000,000 passes',
                    tone: 'warn',
                  },
                ]}
                footnote="Each pass costs a small constant factor (typically 2–5×) relative to running F(x) once (Baur–Strassen cheap gradient principle)."
              />
              <Callout kind="production" title="Griewank Binomial Checkpointing">
                For a long sequence of <MathFormula tex="T" /> steps, saving every primal costs <MathFormula tex="O(T)" /> memory.
                Checkpointing <MathFormula tex="\sqrt{T}" /> snapshots cuts memory to <MathFormula tex="O(\sqrt{T})" /> with only{' '}
                <strong>1 extra forward recompute</strong>; recursive binomial checkpointing drops memory to{' '}
                <MathFormula tex="O(\log T)" /> with <MathFormula tex="O(T \log T)" /> compute!
              </Callout>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="You are differentiating a 3D physics shader whose Jacobian maps n = 4 camera parameters to m = 1,000,000 output pixel colors (not yet summed into a scalar loss). Which AD mode is dramatically cheaper?"
                  options={[
                    { id: 'a', label: 'Forward mode (JVP): only 4 sweeps and O(1) extra memory.' },
                    { id: 'b', label: 'Reverse mode (VJP): always faster regardless of m and n.' },
                    { id: 'c', label: 'Finite differences: only 1 forward evaluation total.' },
                    { id: 'd', label: 'Symbolic algebra: produces the shortest expression.' },
                  ]}
                  correctId="a"
                  explanation="Forward mode costs n = 4 passes (one column of the 1,000,000 × 4 Jacobian per pass) with zero tape storage. Reverse mode would need m = 1,000,000 backward passes (one per pixel!). Only after summing the pixels into a single scalar loss (m = 1) does Reverse mode win."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A common misconception is that &ldquo;Reverse Mode is always better than Forward Mode.&rdquo; The true rule is
                completely symmetric: pick whichever side (<MathFormula tex="n" /> inputs vs. <MathFormula tex="m" /> outputs) is
                smaller! In fact, computing <strong>Hessian–vector products</strong> <MathFormula tex="H v" /> uses <em>forward-over-reverse</em>{' '}
                composition (one reverse VJP to get <MathFormula tex="\nabla f" />, wrapped inside one forward JVP along <MathFormula tex="v" />)
                in <MathFormula tex="O(1)" /> gradient passes without ever forming the <MathFormula tex="n \times n" /> Hessian!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'calc-08-s4-adjoint-ode-sota',
      number: '8.2.2',
      title: 'Adjoint Sensitivity for Neural ODEs, Flow Matching & Differentiable Physics',
      depth: 'sota',
      summary:
        'Derive the continuous-time adjoint ODE via Lagrange multipliers, verify it numerically in Python, and see how modern 2024–2026 Flow Matching and differentiable physics solve stability and memory limits.',
      terms: [
        'Adjoint state a(t) = ∂L/∂z(t)',
        'Pontryagin / continuous adjoint ODE',
        'Neural ODE (Chen et al., 2018)',
        'Flow Matching / Rectified Flow',
        'Differentiable physics & rendering',
        'Backward-time stiffness hazard',
      ],
      slides: [
        {
          id: 'calc-08-s4-1-primer',
          title: 'The Continuous-Depth Memory Wall (Primer)',
          subtitle: 'Differentiating through an ODE trajectory without storing 1,000 intermediate solver steps.',
          tag: 'Vocabulary',
          fragments: 1,
          takeaway: 'The adjoint state a(t) = ∂L/∂z(t) generalizes discrete backprop layers to continuous time t ∈ [t₀, t₁].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TapeVsAdjointOdeSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.82rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">State ODE (Forward Dynamics)</div>
                    <MathFormula tex="\dot{z}(t) = f_\theta\bigl(z(t),\, t\bigr), \qquad z(t_0) = z_0" display />
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Parameters <MathFormula tex="\theta" /> steer a continuous trajectory from <MathFormula tex="t_0" /> to{' '}
                      <MathFormula tex="t_1" />, scored by terminal loss <MathFormula tex="\mathcal{L}(z(t_1))" />.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Adjoint State a(t)</div>
                    <MathFormula tex="a(t) \;\equiv\; \frac{\partial \mathcal{L}}{\partial z(t)} \qquad \text{(row covector)}" display />
                    <div style={{ color: 'var(--text-secondary)' }}>
                      Measures how sensitive the final loss is to nudging the trajectory <MathFormula tex="z(t)" /> at instant <em>t</em>.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you run an adaptive ODE solver (like RK45 from Chapter 7) for 1,000 steps to evolve state{' '}
                <MathFormula tex="z(t_0) \to z(t_1)" />. If you naively record every floating-point operation onto a Wengert tape, memory
                explodes linearly with the number of solver steps <MathFormula tex="O(L)" /> — and adaptive step counts become awkward
                to store.
              </p>
              <p>
                The <strong>continuous adjoint method</strong> (Pontryagin 1962; Chen et al., NeurIPS 2018) swaps &ldquo;backprop
                through the solver&rdquo; for &ldquo;solve the backward sensitivity ODE.&rdquo; You drop the tape, keep only the final
                state <MathFormula tex="z(t_1)" />, and integrate backward in time to recover <MathFormula tex="\nabla_\theta \mathcal{L}" />
                using <MathFormula tex="O(1)" /> state memory!
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s4-2-derivation',
          title: 'Deriving the Continuous Adjoint ODE via Lagrange Multipliers',
          subtitle: 'Topic 8.1 meets Chapter 5: treat the ODE constraint ż − f = 0 with a time-varying multiplier a(t).',
          tag: 'Derivation',
          takeaway: 'Every instantaneous VJP aᵀ(∂f/∂z) and aᵀ(∂f/∂θ) inside the adjoint ODE is computed without forming full Jacobians.',
          visual: (
            <Derivation
              title="Adjoint Sensitivity Derivation (Continuous Constrained Calculus)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Form the Lagrangian with multiplier function a(t)',
                  tex: '\\tilde{\\mathcal{L}} = \\mathcal{L}(z(t_1)) - \\int_{t_0}^{t_1} a(t)^\\top \\bigl(\\dot{z}(t) - f_\\theta(z(t), t)\\bigr)\\,dt',
                  note: 'Along any valid ODE trajectory, ż − f = 0, so the integral is identically zero for ANY choice of a(t)!',
                },
                {
                  label: '2. Differentiate with respect to θ and integrate aᵀ·δż by parts',
                  tex: '\\int_{t_0}^{t_1} a^\\top \\delta\\dot{z}\\,dt = \\bigl[a^\\top \\delta z\\bigr]_{t_0}^{t_1} - \\int_{t_0}^{t_1} \\dot{a}^\\top \\delta z\\,dt',
                  note: 'Exact same integration-by-parts move from Section 8.1.1 — shifting the derivative off δż onto a(t)!',
                },
                {
                  label: '3. Cancel all unknown δz(t) terms by choosing a(t)',
                  tex: '\\dot{a}(t) = -a(t)^\\top \\frac{\\partial f_\\theta}{\\partial z}, \\qquad a(t_1) = \\frac{\\partial \\mathcal{L}}{\\partial z(t_1)}',
                  note: 'The terminal condition cancels [a(t₁)ᵀδz(t₁)], and the ODE cancels every interior δz(t) term!',
                },
                {
                  label: '4. Read off the exact parameter gradient',
                  tex: '\\frac{d\\mathcal{L}}{d\\theta} = -\\int_{t_1}^{t_0} a(t)^\\top \\frac{\\partial f_\\theta}{\\partial \\theta}\\,dt = \\int_{t_0}^{t_1} a(t)^\\top \\frac{\\partial f_\\theta}{\\partial \\theta}\\,dt',
                  note: 'Notice that both terms aᵀ(∂f/∂z) and aᵀ(∂f/∂θ) are single VJPs of the dynamics function f_θ!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This derivation is the grand finale of Book #40 Calculus. Every single tool from Chapters 1–8 converges in four lines:
                multivariable Jacobians (Ch. 5), Lagrange multipliers (Ch. 5), integration by parts (Ch. 3 &amp; 8.1), ODE initial-value
                problems (Ch. 7), and Reverse-Mode VJPs (8.2.1)!
              </p>
              <p>
                Notice that the parameter gradient is just a running integral of the VJP <MathFormula tex="a^\top (\partial f/\partial \theta)" />.
                By appending it to the state vector <MathFormula tex="[z(t), a(t), g(t)]" />, a single call to an ODE solver computes
                everything in one unified backward sweep.
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s4-3-seq-code',
          title: 'Adjoint Pass Architecture & Runnable Python Verification',
          subtitle: 'Step through the augmented reverse ODE call and verify against the exact analytical derivative.',
          tag: 'Code & Trace',
          takeaway: 'Augmented backward solve [z, a, g] recovers ∂L/∂θ in O(1) state memory — matching exact calculus to RK2 precision.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SequenceDiagram
                title="One Training Step: Continuous Adjoint Method"
                actors={[
                  { id: 'sol', label: 'ODE Solver', sublabel: 'RK / Adaptive' },
                  { id: 'dyn', label: 'Dynamics f_θ', sublabel: 'Vector Field' },
                  { id: 'loss', label: 'Loss L', sublabel: 'Scalar Score' },
                  { id: 'opt', label: 'Optimizer', sublabel: 'Update θ' },
                ]}
                steps={[
                  { from: 'sol', to: 'dyn', label: 'Forward z(t₀) → z(t₁)', detail: 'Integrate ż = f_θ(z, t) forward with NO autograd tape retained.', cost: 'O(1) mem' },
                  { from: 'sol', to: 'loss', label: 'Send z(t₁)', detail: 'Evaluate terminal loss L(z(t₁)) and seed a(t₁) = ∂L/∂z(t₁).', cost: '1 eval' },
                  { from: 'loss', to: 'sol', label: 'Return a(t₁)', detail: 'Launch augmented backward ODE [z, a, g] from t₁ down to t₀.', kind: 'return' },
                  { from: 'sol', to: 'dyn', label: 'VJP calls at each t', detail: 'Evaluate aᵀ(∂f/∂z) and aᵀ(∂f/∂θ) locally without full Jacobians.', cost: 'per step' },
                  { from: 'sol', to: 'opt', label: 'Deliver ∂L/∂θ', detail: 'g(t₀) holds the complete gradient for the parameter update.', kind: 'return' },
                ]}
              />
              <CodeWalkthrough
                title="Augmented Backward Adjoint ODE for ż = θz (Verified Exact)"
                filename="adjoint_ode_check.py"
                language="python"
                code={adjointOdeCode}
                steps={[
                  {
                    title: 'Forward solve without saving trajectory',
                    lines: [7, 13],
                    explanation: 'Only z(t₁) survives after the loop — simulating O(1) memory independent of the 400 steps.',
                  },
                  {
                    title: 'Seed terminal adjoint a(t₁)',
                    lines: [15, 17],
                    explanation: 'For L = ½(z(t₁) − z*)², the exact terminal derivative is z(t₁) − z*.',
                  },
                  {
                    title: 'Backward augmented RK2 sweep',
                    lines: [19, 30],
                    explanation: 'Steps backward with h = −dt, integrating z, a, and grad_theta simultaneously.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the augmented dynamics in line 23 mirror the derivation from the previous slide:
                <MathFormula tex="\dot{z} = \theta z" />, <MathFormula tex="\dot{a} = -a\theta" />, and{' '}
                <MathFormula tex="\dot{g} = -az" />. Running this prints <code>err ≈ 2.4e-9</code> — tightening as <MathFormula tex="O(dt^2)" />{' '}
                because RK2 is a second-order integrator!
              </p>
              <p>
                <strong>Practical caveat:</strong> for the toy linear ODE <MathFormula tex="\dot{z} = \theta z" />, running backward
                is completely stable. In real nonlinear or chaotic systems, running <MathFormula tex="z(t)" /> backward can amplify
                errors exponentially — which brings us directly to modern 2024–2026 production fixes.
              </p>
            </>
          ),
        },
        {
          id: 'calc-08-s4-4-sota-check',
          title: '2024–2026 SOTA: Flow Matching, Diff Physics & Check',
          subtitle: 'How production engines dodge backward-ODE instability and non-smooth discontinuities.',
          tag: 'SOTA & Check',
          fragments: 1,
          takeaway: 'Straighter trajectories (Flow Matching) and checkpointed/reversible solvers fix the stiffness traps of naive adjoint ODEs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.82rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Flow Matching &amp; Rectified Flows</div>
                  <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Modern generative models (2024–2026) bypass expensive adjoint ODE training by regressing velocity field{' '}
                    <MathFormula tex="v_\theta(z_t, t)" /> directly onto straight interpolation paths{' '}
                    <MathFormula tex="z_1 - z_0" />. Straight paths enable tiny step counts (1–16 steps) with minimal discretization error!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Differentiable Physics &amp; Rendering</div>
                  <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Engines like Mitsuba/Dr.Jit, Taichi, and NVIDIA Warp combine custom reverse adjoints for PDE/ray integrals with
                    <strong>implicit differentiation</strong> (Ch. 5) at equilibrium — plus edge-sampling tricks for discontinuous
                    mesh silhouettes and rigid-body contacts.
                  </div>
                </div>
              </div>
              <Callout kind="pitfall" title="Backward-Time Stiffness & Non-Reversibility Hazard">
                In dissipative ODEs like <MathFormula tex="\dot{z} = -100 z" /> (forward stable!), reversing time turns the eigenvalue
                into <strong>+100</strong> (exponential blow-up!). Production Neural ODE libraries (e.g., <em>Diffrax</em>) solve this
                with <strong>revolve/checkpointed discretize-then-optimize</strong> or <strong>algebraically reversible solvers</strong>
                rather than naive backward reconstruction of <MathFormula tex="z(t)" />.
              </Callout>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A damped heat/diffusion ODE has eigenvalue λ = −50 forward in time (very smooth and stable). Why does reconstructing z(t) by naive backward integration t₁ → t₀ fail catastrophically?"
                  options={[
                    { id: 'a', label: 'Because the terminal condition a(t₁) is always undefined for negative λ.' },
                    { id: 'b', label: 'Because VJPs cannot differentiate linear functions.' },
                    { id: 'c', label: 'Because forward Euler ignores the parameter θ entirely.' },
                    { id: 'd', label: 'Because reversing time negates the eigenvalue to +50, turning tiny FP32/FP64 rounding errors into exponential e^(+50T) blow-up.' },
                  ]}
                  correctId="d"
                  explanation="Forward decay e^(−50t) crushes initial information below floating-point precision. Reversing time multiplies rounding errors by e^(+50t), destroying the reconstructed trajectory z(t) and the adjoint gradient. Checkpointed or algebraically reversible solvers completely eliminate this error."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Congratulations on finishing <strong>Book #40 Calculus</strong>! From <MathFormula tex="\varepsilon" />–<MathFormula tex="\delta" />{' '}
                completeness and IEEE 754 step cliffs in Chapter 1, through Taylor bounds, integrals, Fourier series, multivariable
                Jacobians, Green/Stokes/Gauss, Lyapunov stability, and Symplectic Verlet, all the way to Euler–Lagrange, Wasserstein
                gradient flows, Wengert graphs, and adjoint Neural ODEs — you now hold the complete continuous-math backbone behind
                modern simulation, physics, control, and machine learning.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
