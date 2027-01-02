import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { GroverAmplitudeLab } from './labs/GroverAmplitudeLab';

function PhaseKickbackSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Phase kickback circuit showing control register |x⟩ and ancilla target qubit |−⟩ entering reversible XOR oracle U_f and kicking (-1)^f(x) back onto |x⟩"
    >
      <defs>
        <marker id="pk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Wire: Control Register |x> */}
      <rect x="20" y="34" width="124" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="82" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Control |x⟩
      </text>
      <text x="82" y="70" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        n-qubit input
      </text>
      <line x1="144" y1="56" x2="292" y2="56" stroke="var(--accent)" strokeWidth="2" />

      {/* Bottom Wire: Target Ancilla |-> */}
      <rect x="20" y="124" width="124" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="82" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Ancilla |−⟩
      </text>
      <text x="82" y="160" textAnchor="middle" fontSize="9.5" fill="var(--purple)">
        (|0⟩ − |1⟩)/√2
      </text>
      <line x1="144" y1="146" x2="292" y2="146" stroke="var(--purple)" strokeWidth="2" />

      {/* Oracle Box U_f */}
      <rect x="292" y="28" width="212" height="148" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="398" y="64" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        XOR Oracle U_f
      </text>
      <text x="398" y="88" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        |x⟩|y⟩ → |x⟩|y ⊕ f(x)⟩
      </text>
      <rect x="312" y="106" width="172" height="52" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="398" y="126" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Since X|−⟩ = −|−⟩:
      </text>
      <text x="398" y="144" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |− ⊕ f(x)⟩ = (−1)^f(x)|−⟩
      </text>

      {/* Output Wires */}
      <line x1="504" y1="56" x2="606" y2="56" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#pk-arr)" />
      <rect x="614" y="34" width="186" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="707" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (−1)^f(x) |x⟩
      </text>
      <text x="707" y="70" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Phase kicked onto control!
      </text>

      <line x1="504" y1="146" x2="606" y2="146" stroke="var(--purple)" strokeWidth="2" />
      <rect x="614" y="124" width="186" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="707" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |−⟩ (Unchanged!)
      </text>
      <text x="707" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Product state preserved
      </text>
    </svg>
  );
}

function GroverReflectionPlaneSvg() {
  const cx = 205;
  const cy = 144;
  const r = 92;
  const theta0 = (22 * Math.PI) / 180;
  const sX = cx + r * Math.cos(theta0);
  const sY = cy - r * Math.sin(theta0);
  const orX = cx + r * Math.cos(-theta0);
  const orY = cy - r * Math.sin(-theta0);
  const rotX = cx + r * Math.cos(3 * theta0);
  const rotY = cy - r * Math.sin(3 * theta0);

  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2D geometric view of one Grover iteration composing Oracle reflection across |s⊥⟩ and Diffuser reflection across |s⟩ into a +2θ₀ rotation toward target |w⟩"
    >
      <defs>
        <marker id="gr-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="gr-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="gr-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: 2D Plane */}
      <rect x="14" y="10" width="414" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1={cx - r - 24} y1={cy} x2={cx + r + 26} y2={cy} stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1={cx} y1={cy + r + 14} x2={cx} y2={cy - r - 20} stroke="var(--border-strong)" strokeWidth="1.4" />

      <text x={cx + r + 32} y={cy + 4} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |s⊥⟩
      </text>
      <text x={cx} y={cy - r - 26} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |w⟩ (Target)
      </text>

      {/* |s> initial */}
      <line x1={cx} y1={cy} x2={sX} y2={sY} stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#gr-arr-purple)" />
      <text x={sX + 8} y={sY - 2} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        |s⟩ (θ₀)
      </text>

      {/* O_f |s> */}
      <line x1={cx} y1={cy} x2={orX} y2={orY} stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#gr-arr-danger)" />
      <text x={orX + 8} y={orY + 6} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        O_f|s⟩ (−θ₀)
      </text>

      {/* D O_f |s> */}
      <line x1={cx} y1={cy} x2={rotX} y2={rotY} stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#gr-arr-ok)" />
      <text x={rotX + 8} y={rotY - 4} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        G|s⟩ (3θ₀)
      </text>

      {/* Legend badge top-left clear of circle */}
      <rect x="24" y="20" width="118" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="32" y="35" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        G = D · O_f
      </text>
      <text x="32" y="49" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Net rot = +2θ₀
      </text>

      {/* Right Panel: Two Reflections Summary */}
      <rect x="444" y="10" width="362" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="462" y="36" fontSize="12" fontWeight="700" fill="var(--accent)">
        Two Reflections = One Rotation by +2θ₀
      </text>

      <rect x="462" y="54" width="326" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="476" y="75" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1. Oracle O_f = I − 2|w⟩⟨w|
      </text>
      <text x="476" y="93" fontSize="9.8" fill="var(--text-secondary)">
        Flips sign of |w⟩ amplitude: reflects across |s⊥⟩ (θ₀ → −θ₀)
      </text>

      <rect x="462" y="116" width="326" height="52" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="476" y="137" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. Diffuser D = 2|s⟩⟨s| − I
      </text>
      <text x="476" y="155" fontSize="9.8" fill="var(--text-secondary)">
        Inversion about the mean μ: reflects across |s⟩ (−θ₀ → 3θ₀)
      </text>

      <rect x="462" y="178" width="326" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="476" y="197" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        After k Iterations: θ_k = (2k + 1)θ₀
      </text>
      <text x="476" y="213" fontSize="9.8" fill="var(--text-secondary)">
        Targets θ_k ≈ π/2 ⇒ k_opt = ⌊(π/4)√(N/M)⌋ = O(√N)
      </text>
    </svg>
  );
}

export const phaseKickbackAndGroverSearchTopic: Topic = {
  id: 'phase-kickback-grover',
  number: '3.2',
  title: 'Phase Kickback, Deutsch–Jozsa & Grover Amplitude Amplification',
  summary:
    'Convert reversible Exclusive-OR (XOR) oracles into phase oracles via Phase Kickback, solve the Deutsch–Jozsa problem in 1 query, and derive Grover’s O(√N) reflection geometry and optimal iteration bound.',
  status: 'ready',
  sections: [
    {
      id: 'phase-kickback-deutsch-jozsa',
      number: '3.2.1',
      title: 'Phase Kickback & Deutsch–Jozsa Interference',
      depth: 'mechanism',
      summary:
        'Use a |−⟩ ancilla target to kick oracle evaluations f(x) into relative phases (-1)^f(x), enabling the Deutsch–Jozsa (DJ) algorithm to distinguish constant vs. balanced functions in 1 single query.',
      prerequisites: ['Section 3.1.1 (Tensor Products)', 'Chapter 2 (Hadamard Transform)'],
      terms: ['Phase Kickback', 'Exclusive-OR (XOR) Oracle', 'Phase Oracle', 'Deutsch–Jozsa (DJ) Algorithm'],
      slides: [
        {
          id: 'phase-kickback-mechanism',
          title: 'Phase Kickback: Turning XOR Oracles into Relative Phases',
          subtitle: 'Why setting the target ancilla to |−⟩ = (|0⟩ − |1⟩)/√2 transfers (-1)^f(x) onto the control register',
          tag: 'Mechanism · Phase Kickback',
          fragments: 2,
          takeaway:
            'Because |−⟩ is the -1 eigenstate of Pauli X, querying an Exclusive-OR (XOR) oracle U_f with target |−⟩ leaves |−⟩ untouched and attaches phase (-1)^f(x) to |x⟩.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PhaseKickbackSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Reversible XOR Oracle Contract</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Classical irreversible logic <MathFormula tex="x \mapsto f(x)" /> violates unitarity. Quantum
                      circuits embed Boolean functions reversibly as{' '}
                      <MathFormula tex="U_f |x\rangle|y\rangle = |x\rangle|y \oplus f(x)\rangle" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Eigenvalue Kickback Trick
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="|y\rangle = |-\rangle" />, <MathFormula tex="f(x)=0" /> leaves{' '}
                      <MathFormula tex="|-\rangle" /> unchanged (+1), while <MathFormula tex="f(x)=1" /> applies{' '}
                      <MathFormula tex="X|-\rangle = -|-\rangle" /> (-1)—kicking <MathFormula tex="(-1)^{f(x)}" /> onto{' '}
                      <MathFormula tex="|x\rangle" /> without entangling the ancilla!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Phase Kickback</strong> is the workhorse subroutine behind almost every quantum query and factoring
                algorithm (Deutsch–Jozsa, Bernstein–Vazirani, Simon, Grover, and Shor/Quantum Phase Estimation).
              </p>
              <p>
                Notice why classical intuition gets surprised: in <MathFormula tex="U_f|x\rangle|y\rangle" />,{' '}
                <code>x</code> looks like a read-only "control" wire and <code>y</code> looks like the "target" wire.
                Yet in quantum mechanics, when the target sits in an eigenstate of the controlled unitary (here{' '}
                <MathFormula tex="X|-\rangle = -|-\rangle" />), the eigenvalue phase shifts the{' '}
                <em>control</em> register!
              </p>
            </>
          ),
          terms: ['Phase Kickback', 'Exclusive-OR (XOR) Oracle', 'Phase Oracle'],
          references: [
            {
              label: 'Quantum Algorithms Revisited',
              authors: 'Cleve, R., Ekert, A., Macchiavello, C., & Mosca, M.',
              venue: 'Proceedings of the Royal Society of London A, 454(1969), pp. 339–354',
              year: 1998,
            },
          ],
        },
        {
          id: 'deutsch-jozsa-interference',
          title: 'Deutsch–Jozsa (DJ) Algorithm: Global Interference in 1 Query',
          subtitle: 'Determining whether f : {0,1}ⁿ → {0,1} is constant or balanced with zero error in a single oracle call',
          tag: 'Mechanism · Quantum Interference',
          fragments: 0,
          takeaway:
            'After H⊗ⁿ · U_f · H⊗ⁿ, the amplitude of |0ⁿ⟩ equals (1/2ⁿ) Σ_x (-1)^f(x), yielding probability 1 if f is constant and 0 if f is balanced.',
          visual: (
            <Derivation
              title="Deutsch–Jozsa (DJ) Amplitude Interference Derivation"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Prepare Uniform Superposition & Ancilla |−⟩',
                  tex: '|\\psi_1\\rangle = (H^{\\otimes n}|0^n\\rangle) \\otimes |{-}\\rangle = \\frac{1}{\\sqrt{2^n}} \\sum_{x \\in \\{0,1\\}^n} |x\\rangle |{-}\\rangle',
                  note: 'All 2ⁿ inputs are evaluated simultaneously inside a single coherent superposition.',
                },
                {
                  label: 'Step 2 — Query XOR Oracle U_f (Phase Kickback)',
                  tex: '|\\psi_2\\rangle = U_f|\\psi_1\\rangle = \\left(\\frac{1}{\\sqrt{2^n}} \\sum_{x} (-1)^{f(x)} |x\\rangle\\right) \\otimes |{-}\\rangle',
                  note: 'Each input x carries its Boolean label inside its relative sign (-1)^f(x).',
                },
                {
                  label: 'Step 3 — Apply Final Hadamard Transform H⊗ⁿ',
                  tex: 'H^{\\otimes n}|x\\rangle = \\frac{1}{\\sqrt{2^n}} \\sum_{z \\in \\{0,1\\}^n} (-1)^{x \\cdot z}|z\\rangle \\implies \\text{amp}(|0^n\\rangle) = \\frac{1}{2^n} \\sum_{x} (-1)^{f(x)}',
                  note: 'For z = 0ⁿ, (-1)^(x·0) = +1 for every x, so the amplitude of |0ⁿ⟩ is the arithmetic average of (-1)^f(x)!',
                },
                {
                  label: 'Step 4 — Measure Control Register',
                  tex: 'P(0^n) = \\begin{cases} |\\pm 1|^2 = 1 & \\text{if } f \\text{ is constant} \\\\ 0^2 = 0 & \\text{if } f \\text{ is balanced} \\end{cases}',
                  note: 'Deterministic classical needs 2^(n-1) + 1 worst-case queries; DJ uses 1 query (though randomized classical needs only O(1) for bounded error).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Keep the exact complexity boundary crisp: Deutsch–Jozsa beats <em>deterministic</em> classical query
                complexity exponentially (<code>1</code> vs. <MathFormula tex="2^{n-1} + 1" /> queries), whereas a
                classical <em>randomized</em> algorithm sampling a handful of inputs already distinguishes constant vs.
                balanced with high probability in <code>O(1)</code> queries. DJ’s true historical role was proving
                coherent multi-path interference works across <MathFormula tex="2^n" /> states at once—directly
                inspiring Bernstein–Vazirani, Simon’s exponential speedup, and Shor’s algorithm!
              </p>
            </>
          ),
          terms: ['Deutsch–Jozsa (DJ) Algorithm'],
          references: [
            {
              label: 'Rapid Solution of Problems by Quantum Computation',
              authors: 'Deutsch, D. & Jozsa, R.',
              venue: 'Proceedings of the Royal Society of London A, 439(1907), pp. 553–558',
              year: 1992,
            },
          ],
        },
        {
          id: 'check-phase-kickback-dj',
          title: 'Diagnostic Check: Phase Kickback & Deutsch–Jozsa',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Phase kickback requires the target ancilla in |−⟩; setting the target to |0⟩ instead destroys phase interference and leaves |0ⁿ⟩ indistinguishable.',
          visual: (
            <CheckQuestion
              scenario="A student implements the Deutsch–Jozsa circuit for a balanced function f : {0,1}ⁿ → {0,1}, but forgets the X and H gates on the ancilla qubit—leaving the target in |0⟩ instead of |−⟩."
              prompt="What happens to the control register after querying U_f and applying H⊗ⁿ, and why?"
              options={[
                {
                  id: 'a',
                  label: 'No phase kickback occurs; control entangles with |f(x)⟩ and H⊗ⁿ no longer zeros out P(0ⁿ)',
                  detail: 'In the |0⟩ target basis, U_f computes |x⟩|f(x)⟩ instead of (-1)^f(x)|x⟩|−⟩.',
                },
                {
                  id: 'b',
                  label: 'The circuit still works identically because (-1)^f(x) is automatically stored in |0⟩',
                  detail: 'Target state |0⟩ is an eigenstate of Pauli X.',
                },
                {
                  id: 'c',
                  label: 'The oracle becomes irreversible and throws a runtime unitarity error on the control wire',
                  detail: 'XOR oracles require |−⟩ to remain unitary.',
                },
                {
                  id: 'd',
                  label: 'P(0ⁿ) becomes 1 for balanced functions and 0 for constant functions',
                  detail: 'Changing |−⟩ to |0⟩ simply inverts the output bit.',
                },
              ]}
              correctId="a"
              explanation="With target |0⟩, U_f produces (1/√2ⁿ) Σ_x |x⟩|f(x)⟩. Because f is balanced, half the x values entangle with |0⟩ and half with |1⟩, breaking coherent cancellation across all 2ⁿ branches (e.g., for f(x)=x₀, measuring |0ⁿ⟩ occurs with probability 1/2 instead of 0)."
            />
          ),
          notes: (
            <p>
              Always verify the ancilla preparation <MathFormula tex="|1\rangle \xrightarrow{H} |-\rangle" /> when reading
              or implementing phase-oracle circuits: without <MathFormula tex="|-\rangle" />, the control and target
              remain entangled and no clean phase kickback happens!
            </p>
          ),
        },
      ],
    },
    {
      id: 'grover-amplitude-amplification-internals',
      number: '3.2.2',
      title: 'Grover’s Amplitude Amplification, Reflection Geometry & Optimality',
      depth: 'internals',
      summary:
        'Geometric analysis of Grover search as consecutive reflections in the 2D subspace span(|s⊥⟩, |w⟩), optimal O(√(N/M)) stopping rule, Bennett–Bernstein–Brassard–Vazirani (BBBV) lower bound, and interactive Predict–Observe–Explain (POE) simulation.',
      prerequisites: ['Section 3.2.1 (Phase Kickback)'],
      terms: [
        'Grover Diffuser',
        'Inversion About the Mean',
        'Amplitude Amplification',
        'Optimal Iteration Count',
        'BBBV Lower Bound',
      ],
      slides: [
        {
          id: 'grover-oracle-and-diffuser-geometry',
          title: 'Grover’s Search Geometry: Two Reflections Make a 2θ₀ Rotation',
          subtitle: 'Decomposing the N = 2ⁿ Hilbert space into the 2D plane spanned by target |w⟩ and unmarked |s⊥⟩',
          tag: 'Internals · Reflection Geometry',
          fragments: 2,
          takeaway:
            'Every Grover step G = D · O_f reflects across |s⊥⟩ then across |s⟩, rotating the state vector counterclockwise by 2θ₀ toward the marked subspace |w⟩.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GroverReflectionPlaneSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Diffuser = Inversion About the Mean</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For any amplitude vector <MathFormula tex="|\psi\rangle = \sum_x a_x|x\rangle" /> with mean{' '}
                      <MathFormula tex="\mu = \frac{1}{N}\sum_x a_x" />, notice{' '}
                      <MathFormula tex="|s\rangle\langle s|\psi\rangle = \sum_x \mu|x\rangle" />, so{' '}
                      <MathFormula tex="(2|s\rangle\langle s| - I)|\psi\rangle = \sum_x (2\mu - a_x)|x\rangle" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Circuit Implementation of Diffuser D
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In gates, <MathFormula tex="D = H^{\otimes n}(2|0^n\rangle\langle 0^n| - I)H^{\otimes n}" />:
                      rotate to computational basis, negate everything except <MathFormula tex="|0^n\rangle" /> via a
                      multi-controlled <MathFormula tex="Z" />, and rotate back with <MathFormula tex="H^{\otimes n}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Unlike Deutsch–Jozsa, which exploits algebraic structure (constant vs. balanced),{' '}
                <strong>Grover’s algorithm</strong> (1996) solves <em>unstructured</em> black-box search: find any{' '}
                <MathFormula tex="x \in \{0, \dots, N-1\}" /> where <MathFormula tex="f(x) = 1" />.
              </p>
              <p>
                Writing the uniform superposition as{' '}
                <MathFormula tex="|s\rangle = \cos\theta_0 |s_\perp\rangle + \sin\theta_0 |w\rangle" /> with{' '}
                <MathFormula tex="\sin\theta_0 = \sqrt{M/N}" />, the entire algorithm never leaves the 2-dimensional
                subspace <MathFormula tex="\operatorname{span}(|s_\perp\rangle, |w\rangle)" />—making every iteration
                exact 2D Euclidean trigonometry!
              </p>
            </>
          ),
          terms: ['Grover Diffuser', 'Inversion About the Mean', 'Amplitude Amplification'],
          references: [
            {
              label: 'A Fast Quantum Mechanical Algorithm for Database Search',
              authors: 'Grover, L. K.',
              venue: 'Proceedings of the 28th Annual ACM Symposium on Theory of Computing (STOC), pp. 212–219',
              year: 1996,
            },
          ],
        },
        {
          id: 'grover-optimal-iterations-and-overshoot',
          title: 'Optimal Stopping Count, Overshoot & the BBBV Ω(√N) Lower Bound',
          subtitle: 'Why quadratic O(√N) speedup is provably tight for unstructured search—and why stopping late ruins success',
          tag: 'Internals · Complexity & Optimality',
          fragments: 0,
          takeaway:
            'Success probability oscillates as sin²((2k+1)θ₀), peaking at k_opt = ⌊(π/4)√(N/M)⌋; the Bennett–Bernstein–Brassard–Vazirani (BBBV) adversary theorem proves no quantum algorithm can beat Ω(√N) unstructured queries.',
          visual: (
            <MetricChart
              title="Unstructured Search Query Count for N = 2²⁰ = 1,048,576 Items (M = 1 Target)"
              defaultScale="log"
              items={[
                {
                  label: 'Classical Worst-Case',
                  sublabel: 'Deterministic exhaustive scan O(N)',
                  value: 1048576,
                  displayValue: '1,048,576 queries',
                  tone: 'danger',
                },
                {
                  label: 'Classical Expected',
                  sublabel: 'Random permutation average N/2',
                  value: 524288,
                  displayValue: '524,288 queries',
                  tone: 'warn',
                },
                {
                  label: 'Grover Optimal (k_opt)',
                  sublabel: '⌊(π/4)√N⌋ ≈ 0.785 × 1,024',
                  value: 804,
                  displayValue: '804 queries (O(√N))',
                  tone: 'ok',
                },
              ]}
              footnote="Log₁₀ scale compares classical linear O(N) scan against Grover's quadratic O(√N) oracle queries. For 256-bit symmetric keys (AES-128 effective security), Grover halves bit-strength from 2¹²⁸ to ~2⁶⁴."
            />
          ),
          notes: (
            <>
              <p>
                After <MathFormula tex="k" /> iterations, the state vector reaches angle{' '}
                <MathFormula tex="(2k+1)\theta_0" />, giving target measurement probability{' '}
                <MathFormula tex="P_{\text{win}}(k) = \sin^2\big((2k+1)\theta_0\big)" />. Setting{' '}
                <MathFormula tex="(2k+1)\theta_0 \approx \pi/2" /> with small-angle approximation{' '}
                <MathFormula tex="\theta_0 \approx \sqrt{M/N}" /> yields{' '}
                <MathFormula tex="k_{\text{opt}} = \left\lfloor \frac{\pi}{4}\sqrt{\frac{N}{M}} \right\rfloor" />.
              </p>
              <Callout kind="research" title="Why No Quantum Algorithm Beats Ω(√N) for Unstructured Search">
                In 1997, Bennett, Bernstein, Brassard, and Vazirani (BBBV) proved via a hybrid-argument adversary bound
                that ANY quantum circuit making fewer than <MathFormula tex="o(\sqrt{N})" /> queries to an unstructured
                oracle cannot distinguish an empty oracle from a single-marked-item oracle—making Grover’s quadratic
                speedup <strong>asymptotically optimal</strong> (NP-complete problems still take exponential time via
                Grover).
              </Callout>
            </>
          ),
          terms: ['Optimal Iteration Count', 'BBBV Lower Bound'],
          references: [
            {
              label: 'Strengths and Weaknesses of Quantum Computing',
              authors: 'Bennett, C. H., Bernstein, E., Brassard, G., & Vazirani, U.',
              venue: 'SIAM Journal on Computing, 26(5), pp. 1510–1523',
              year: 1997,
            },
          ],
        },
        {
          id: 'grover-amplitude-lab',
          title: 'Interactive Lab: Step-0 Predict–Observe–Explain (POE) Grover Simulator',
          subtitle: 'Predict the target probability first, then step through Phase Oracle O_f, Diffuser mean-inversion, and multi-iteration rotation',
          tag: 'Interactive Lab · Grover Amplitude Amplification',
          fragments: 0,
          takeaway:
            'Phase Oracle O_f changes only signs (zero probability change), while Diffuser D inverts every amplitude around the lowered mean μ to amplify targets—and overshooting k_opt rotates past |w⟩.',
          visual: <GroverAmplitudeLab />,
          notes: (
            <>
              <p>
                Explore all four presets starting at Step 0 (Predict → Phase Oracle → Diffuser → Final Verdict):
              </p>
              <ol>
                <li>
                  <strong>N=8, M=1 (k=2):</strong> Observe how <code>k_opt = 2</code> rotates from{' '}
                  <code>20.7°</code> to <code>103.5°</code>, hitting <code>94.5%</code> target probability.
                </li>
                <li>
                  <strong>N=4, M=1 (Exact 100%):</strong> Because <MathFormula tex="\theta_0 = 30^\circ" />, a single
                  iteration lands at <MathFormula tex="3\theta_0 = 90^\circ" /> with zero unmarked amplitude left!
                </li>
                <li>
                  <strong>Overshoot (k=4):</strong> Running <code>4</code> iterations on <code>N=8</code> rotates all the
                  way to <code>186.3°</code>, collapsing target probability back down to <code>1.2%</code>.
                </li>
                <li>
                  <strong>Multi-Target (N=8, M=2):</strong> Two targets give <MathFormula tex="M/N = 1/4" />, cutting{' '}
                  <MathFormula tex="k_{\text{opt}}" /> from <code>2</code> down to <code>1</code> with{' '}
                  <code>100%</code> combined target probability.
                </li>
              </ol>
            </>
          ),
          terms: ['Grover Diffuser', 'Inversion About the Mean', 'Optimal Iteration Count'],
        },
        {
          id: 'check-grover-amplitude-amplification',
          title: 'Diagnostic Check: Grover Reflection Geometry & Optimality',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Grover’s algorithm rotates by 2θ₀ per iteration—so over-iterating reduces win probability, and BBBV caps unstructured search at Ω(√N).',
          visual: (
            <CheckQuestion
              scenario="You run Grover’s algorithm on N = 1,024 items with M = 1 marked target (θ₀ ≈ 1/32 rad, k_opt ≈ 25 iterations). Instead of stopping at k = 25, a colleague runs k = 50 iterations thinking 'twice as many iterations guarantees higher accuracy.'"
              prompt="What happens to the probability of measuring the marked target at k = 50, and why?"
              options={[
                {
                  id: 'a',
                  label: 'It stays locked at 100% because Diffuser D acts as an idempotent projector onto |w⟩',
                  detail: 'Once amplitude reaches |w⟩, further iterations have no effect.',
                },
                {
                  id: 'b',
                  label: 'It drops exponentially to 1/N² because Grover violates unitarity past k_opt',
                  detail: 'Too many oracle calls cause decoherence inside the statevector.',
                },
                {
                  id: 'c',
                  label: 'It achieves an exponential O(log N) speedup once k exceeds √N',
                  detail: 'Crossing π/2 unlocks logarithmic phase estimation convergence.',
                },
                {
                  id: 'd',
                  label: 'It drops near 0% because G rotates by +2θ₀ per step, rotating past |w⟩ (90°) all the way toward 180°',
                  detail: 'Success probability follows sin²((2k+1)θ₀), returning toward |s⊥⟩ at k ≈ 2·k_opt.',
                },
              ]}
              correctId="d"
              explanation="Each Grover iteration rotates the state vector in span(|s⊥⟩, |w⟩) by +2θ₀. At k = 25, (2k+1)θ₀ ≈ π/2 (near 100% win probability); by k = 50, the angle reaches ~π (180°), pointing along -|s⊥⟩ with sin²(π) ≈ 0% target probability!"
            />
          ),
          notes: (
            <>
              <p>
                Think of Grover’s operator <MathFormula tex="G" /> geometrically as a steady clock hand advancing by{' '}
                <MathFormula tex="+2\theta_0" /> radians per step inside the 2D plane spanned by unmarked superposition{' '}
                <MathFormula tex="|s_\perp\rangle" /> and marked target <MathFormula tex="|w\rangle" />. At{' '}
                <MathFormula tex="k = 25" />, the hand points straight up near <MathFormula tex="90^\circ" /> (
                <MathFormula tex="\sin^2(\pi/2) \approx 100\%" />). Continuing to <MathFormula tex="k = 50" /> keeps
                rotating past the peak toward <MathFormula tex="180^\circ" />, pushing target probability right back
                down to <MathFormula tex="0\%" />!
              </p>
              <p>
                When the number of marked targets <MathFormula tex="M" /> is unknown ahead of time, engineers avoid this
                overshoot trap using the Boyer–Brassard–Høyer–Tapp (1998) algorithm, which draws iteration counts{' '}
                <MathFormula tex="k" /> uniformly at random from an exponentially growing window to preserve{' '}
                <MathFormula tex="O(\sqrt{N/M})" /> expected queries.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
