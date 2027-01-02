import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function FsmAnatomySvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Canonical Finite State Machine block diagram showing next-state combinational logic, state register flip-flops, and output logic with Mealy bypass highlighted"
    >
      <defs>
        <marker id="fsmArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
        <marker id="fsmArrWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Input x */}
      <text x="20" y="96" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">x (inputs)</text>
      <line x1="94" y1="92" x2="146" y2="92" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#fsmArr)" />

      {/* Next-State Logic */}
      <rect x="150" y="54" width="150" height="76" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="225" y="84" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Next-State Logic</text>
      <text x="225" y="106" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">s_next = δ(s, x)</text>

      {/* Arrow to State Reg */}
      <line x1="300" y1="92" x2="352" y2="92" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#fsmArr)" />
      <text x="326" y="82" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">D</text>

      {/* State Register */}
      <rect x="356" y="54" width="132" height="76" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="422" y="84" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">State Register</text>
      <text x="422" y="106" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Flip-Flops (s)</text>
      {/* Clock triangle */}
      <polygon points="412,130 422,118 432,130" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="422" y1="158" x2="422" y2="132" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="422" y="172" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ok)">CLK ↑</text>

      {/* Feedback path */}
      <path d="M 488 92 L 516 92 L 516 196 L 122 196 L 122 112 L 146 112" fill="none" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#fsmArr)" />
      <text x="322" y="190" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">present state s (registered)</text>

      {/* Present state to Output Logic */}
      <line x1="516" y1="92" x2="554" y2="92" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#fsmArr)" />

      {/* Output Logic */}
      <rect x="558" y="54" width="144" height="76" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="630" y="82" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">Output Logic</text>
      <text x="630" y="102" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Moore: λ(s)</text>
      <text x="630" y="118" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">Mealy: λ(s, x)</text>

      {/* Output y */}
      <line x1="702" y1="92" x2="740" y2="92" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#fsmArr)" />
      <text x="748" y="96" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">y</text>

      {/* Mealy direct bypass */}
      <path d="M 114 92 L 114 26 L 630 26 L 630 50" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="6 4" markerEnd="url(#fsmArrWarn)" />
      <rect x="260" y="12" width="248" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1" />
      <text x="384" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Mealy-only direct input path (fast, glitch-prone)
      </text>
    </svg>
  );
}

function Detector101GraphSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="State transition diagrams comparing 3-state Mealy and 4-state Moore overlapping 101 sequence detectors"
    >
      <defs>
        <marker id="stArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="stArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Mealy box */}
      <rect x="10" y="8" width="352" height="188" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="186" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Mealy 101 Detector (3 States)</text>
      <circle cx="72" cy="112" r="28" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="72" y="110" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">S0</text>
      <text x="72" y="124" textAnchor="middle" fontSize="9" fill="var(--text-muted)">reset</text>

      <circle cx="186" cy="112" r="28" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="186" y="110" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">S1</text>
      <text x="186" y="124" textAnchor="middle" fontSize="9" fill="var(--text-muted)">saw 1</text>

      <circle cx="300" cy="112" r="28" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="300" y="110" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">S2</text>
      <text x="300" y="124" textAnchor="middle" fontSize="9" fill="var(--text-muted)">saw 10</text>

      <line x1="100" y1="104" x2="156" y2="104" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#stArr)" />
      <text x="128" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">1/0</text>
      <line x1="214" y1="104" x2="270" y2="104" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#stArr)" />
      <text x="242" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">0/0</text>
      {/* S2 -> S1 on 1/1 */}
      <path d="M 284 136 Q 242 168 202 136" fill="none" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#stArr)" />
      <text x="242" y="168" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">1 / y=1</text>
      {/* S2 -> S0 on 0/0 */}
      <path d="M 288 86 Q 186 38 86 86" fill="none" stroke="var(--text-muted)" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#stArr)" />
      <text x="186" y="55" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">0/0</text>

      {/* Moore box */}
      <rect x="382" y="8" width="368" height="188" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="566" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Moore 101 Detector (4 States)</text>
      <circle cx="430" cy="112" r="26" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="430" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">M0</text>
      <text x="430" y="123" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">y=0</text>

      <circle cx="520" cy="112" r="26" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="520" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">M1</text>
      <text x="520" y="123" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">y=0</text>

      <circle cx="610" cy="112" r="26" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="610" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">M2</text>
      <text x="610" y="123" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">y=0</text>

      <circle cx="702" cy="112" r="26" fill="var(--ok)" stroke="var(--ok)" strokeWidth="2" />
      <text x="702" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">M3</text>
      <text x="702" y="123" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="#fff">y=1</text>

      <line x1="456" y1="112" x2="492" y2="112" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#stArrOk)" />
      <text x="474" y="103" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">1</text>
      <line x1="546" y1="112" x2="582" y2="112" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#stArrOk)" />
      <text x="564" y="103" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">0</text>
      <line x1="636" y1="112" x2="674" y2="112" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#stArrOk)" />
      <text x="655" y="103" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">1</text>
      {/* Overlap M3 -> M2 on 0 */}
      <path d="M 692 136 Q 656 168 622 136" fill="none" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#stArrOk)" />
      <text x="656" y="170" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">0 (overlap 10)</text>
      {/* Overlap M3 -> M1 on 1 */}
      <path d="M 694 86 Q 610 42 528 86" fill="none" stroke="var(--text-muted)" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#stArrOk)" />
      <text x="610" y="55" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">1 (overlap 1)</text>
    </svg>
  );
}

export const fsmTheoryAndEncodingTopic: Topic = {
  id: 'fsm-theory-and-encoding',
  number: '6.1',
  title: 'FSM Formalisms, Mealy vs. Moore & State Encoding',
  summary:
    'Formal 6-tuple FSM definition, Mealy vs. Moore latency and glitch trade-offs, binary/Gray/one-hot encoding in ASIC and FPGA silicon, and exact state minimization via partition refinement.',
  status: 'ready',
  sections: [
    {
      id: 'fsm-primer-and-tuple',
      number: '6.1.1',
      title: 'Why State Matters: Vocabulary & Formal FSM Tuple',
      depth: 'concept',
      summary:
        'Move from memoryless combinational gates to clocked sequential machines that remember history using a finite set of states.',
      terms: ['FSM', 'Present State', 'Next State', 'Transition Function', 'Output Function', '6-Tuple'],
      slides: [
        {
          id: 'fsm-primer-vocab',
          title: 'Combinational Gates Forget; State Machines Remember',
          subtitle: 'Every protocol parser, arbiter, and CPU control unit is a Finite State Machine (FSM).',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'A finite state machine compresses an unbounded history of inputs into one label from a small finite set S.',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ padding: '12px 14px', borderRadius: 10, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                <strong style={{ color: 'var(--accent)' }}>Motivating Problem:</strong> A serial receiver watches one wire <span className="mono">x</span> arriving at 1 bit per clock tick and must raise <span className="mono">match = 1</span> whenever the last three bits were <span className="mono">1-0-1</span>. Plain AND/OR gates cannot see yesterday&apos;s bits—you need <em>memory</em> of the useful prefix seen so far.
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div style={{ minWidth: 0, padding: 12, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-elevated)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--accent)', marginBottom: 4 }}>State (s ∈ S)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      A compact snapshot stored in flip-flops (for example: <em>idle</em>, <em>saw 1</em>, <em>saw 10</em>). Only a finite number of states exist.
                    </div>
                  </div>
                  <div style={{ minWidth: 0, padding: 12, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-elevated)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ok)', marginBottom: 4 }}>Transition Function (δ)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Combinational rule computing the <strong>next state</strong> from present state and current input: <span className="mono">s_next = δ(s, x)</span>.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid var(--teal-border)', background: 'var(--teal-soft)', textAlign: 'center' }}>
                  <MathFormula display tex="M = (S,\; \Sigma,\; \Omega,\; \delta,\; \lambda,\; s_0)" />
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                    <strong>S</strong> = finite states · <strong>Σ</strong> = input alphabet · <strong>Ω</strong> = output alphabet · <strong>δ: S × Σ → S</strong> = next-state map · <strong>λ</strong> = output map · <strong>s₀ ∈ S</strong> = reset state
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of a turnstile at a subway station: it does not need to record every coin inserted since 1998. It only needs to remember whether it is currently <strong>LOCKED</strong> or <strong>UNLOCKED</strong>. That compression of unbounded history into a small set of named situations is the heart of every FSM. Every symbol in the 6-tuple directly maps to hardware: <strong>S</strong> becomes flip-flop bit patterns, <strong>δ</strong> and <strong>λ</strong> become combinational logic gates, and <strong>s₀</strong> is wired to the hardware reset pin.
            </p>
          ),
        },
        {
          id: 'fsm-anatomy-diagram',
          title: 'Inside the Silicon: Three Blocks That Build Every FSM',
          subtitle: 'Flip-flops break the feedback loop so the circuit advances cleanly once per rising clock edge.',
          tag: 'Hardware Structure',
          visual: <FsmAnatomySvg />,
          notes: (
            <p>
              Follow the signal path left-to-right. First, external input <span className="mono">x</span> and the stored present state <span className="mono">s</span> feed the <strong>Next-State Logic (δ)</strong> to prepare <span className="mono">s_next</span> at the <span className="mono">D</span> pins of the flip-flops. Nothing changes on <span className="mono">s</span> until the rising edge of <span className="mono">CLK ↑</span> latches <span className="mono">s_next</span> into the <strong>State Register</strong>. Finally, the <strong>Output Logic (λ)</strong> computes <span className="mono">y</span>. Notice the dashed orange bypass wire at the top: only a <em>Mealy</em> machine routes raw input <span className="mono">x</span> straight into the output block; a <em>Moore</em> machine derives <span className="mono">y</span> purely from the registered state <span className="mono">s</span>.
            </p>
          ),
        },
        {
          id: 'fsm-turnstile-worked',
          title: 'Worked Example: Subway Turnstile FSM Step-by-Step',
          subtitle: 'Tracing a 2-state machine across coins, pushes, and duplicate coins.',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="Turnstile Trace (Inputs: coin=C, push=P)"
              columns={['Signal / State', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Reset',
                  status: 'normal',
                  summary: 'Power-on reset forces present state to LOCKED (s₀ = 0). Gate arm stays closed.',
                  state: { input: 'reset=1', state: 'LOCKED (0)', output_arm: 'closed (0)', alarm: '0' },
                },
                {
                  label: 'Push (no coin)',
                  status: 'fault',
                  summary: 'Customer pushes while locked. Stay in LOCKED and sound alarm briefly.',
                  state: { input: 'push (P)', state: 'LOCKED (0)', output_arm: 'closed (0)', alarm: '1 (Mealy)' },
                },
                {
                  label: 'Insert Coin',
                  status: 'ok',
                  summary: 'Coin advances next state to UNLOCKED (1). Arm unlocks on the next clock edge.',
                  state: { input: 'coin (C)', state: 'UNLOCKED (1)', output_arm: 'open (1)', alarm: '0' },
                },
                {
                  label: 'Second Coin',
                  status: 'normal',
                  summary: 'Already unlocked! Stay in UNLOCKED and emit refund=0 (or return coin pulse).',
                  state: { input: 'coin (C)', state: 'UNLOCKED (1)', output_arm: 'open (1)', alarm: '0' },
                },
                {
                  label: 'Push Through',
                  status: 'ok',
                  summary: 'Customer walks through. Transition back to LOCKED (0) ready for the next rider.',
                  state: { input: 'push (P)', state: 'LOCKED (0)', output_arm: 'closed (0)', alarm: '0' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through the five transitions using the buttons above. Notice how a complete specification handles <em>every</em> input in <em>every</em> state—including the awkward &ldquo;second coin while already unlocked&rdquo; case. Forgetting an input combination in hardware does not raise an exception; it silently either latches an old value or synthesizes unintended behavior.
            </p>
          ),
        },
      ],
    },
    {
      id: 'mealy-vs-moore',
      number: '6.1.2',
      title: 'Mealy vs. Moore: Latency, State Count & Glitch Immunity',
      depth: 'mechanism',
      summary:
        'Compare output functions λ(s, x) vs. λ(s), overlapping 101 detection, combinational glitch propagation, and synchronous Mealy retiming.',
      terms: ['Mealy Machine', 'Moore Machine', 'Registered Output', 'Glitch Propagation', 'Retiming'],
      slides: [
        {
          id: 'mealy-moore-graphs',
          title: 'Overlapping 101 Detector: 3-State Mealy vs. 4-State Moore',
          subtitle: 'Mealy encodes outputs on arrows (transitions); Moore encodes outputs inside circles (states).',
          tag: 'Side-by-Side Comparison',
          visual: <Detector101GraphSvg />,
          notes: (
            <p>
              Watch the final bit <span className="mono">1</span> of <span className="mono">1-0-1</span>. In the <strong>Mealy</strong> diagram (left), state <span className="mono">S2</span> means &ldquo;I just saw 10.&rdquo; The instant <span className="mono">x=1</span> arrives, the arc <span className="mono">1 / y=1</span> asserts the match <em>immediately during the same clock cycle</em> and jumps to <span className="mono">S1</span> (saving the trailing <span className="mono">1</span> for an overlapping <span className="mono">10101</span>). In the <strong>Moore</strong> diagram (right), state <span className="mono">M3</span> is dedicated solely to holding <span className="mono">y=1</span>, so it takes one extra state and shows <span className="mono">y=1</span> one clock cycle later—after the rising clock edge latches <span className="mono">M3</span>.
            </p>
          ),
        },
        {
          id: 'mealy-moore-tradeoffs',
          title: 'The Real Production Trade-Off: Timing Paths & Glitches',
          subtitle: 'Why engineers often put a register on Mealy outputs (synchronous Mealy) in high-speed ASICs.',
          tag: 'Trade-Off Matrix',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--accent-border)', background: 'var(--accent-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent)', marginBottom: 6 }}>Mealy: λ(s, x)</div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.78rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    <li><strong>0-cycle response:</strong> output reacts before next clock edge</li>
                    <li><strong>Fewer states:</strong> typically smaller state diagram</li>
                    <li><strong>Hazard:</strong> input noise or late arrival propagates straight to <span className="mono">y</span></li>
                    <li><strong>Timing hazard:</strong> chaining two Mealy blocks creates long combinational paths (or loops!)</li>
                  </ul>
                </div>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--ok-border)', background: 'var(--ok-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--ok)', marginBottom: 6 }}>Moore: λ(s)</div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.78rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    <li><strong>1-cycle latency:</strong> output updates only on <span className="mono">CLK ↑</span></li>
                    <li><strong>Clean waveforms:</strong> input glitches cannot reach <span className="mono">y</span> mid-cycle</li>
                    <li><strong>Composable:</strong> breaks combinational paths across chip module boundaries</li>
                    <li><strong>Cost:</strong> extra state(s) for distinct outputs on same prefix</li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Synchronous Mealy (Look-Ahead Output Register)">
                  Production RTL frequently computes Mealy next-output logic from <span className="mono">(s_next, x)</span> or <span className="mono">(s, x)</span> and registers <span className="mono">y_r &lt;= next_y</span> on the clock edge. You get <strong>zero glitches</strong> and a clean register-to-register timing arc—while keeping the compact Mealy state table.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              In real chips, the deciding factor between Mealy and Moore is rarely &ldquo;saving 1 flip-flop.&rdquo; It is <strong>combinational path closure</strong> and <strong>glitch safety</strong>. Never drive a chip pin, an SRAM write-enable, or a clock-domain crossing from an unregistered Mealy output—one transient glitch on <span className="mono">x</span> will trigger a spurious memory write.
            </p>
          ),
        },
        {
          id: 'mealy-moore-check',
          title: 'Retrieval Check: Choosing Between Mealy and Moore',
          tag: 'Check Yourself',
          visual: (
            <CheckQuestion
              prompt="An FSM controls an active-low asynchronous write-enable pin (we_n) on an external SRAM. Input x comes from a long bus that settles only 1 ns before the clock edge and experiences transient switching glitches. Which output architecture is safest?"
              options={[
                { id: 'a', label: 'Unregistered Mealy output so SRAM sees we_n in the same cycle' },
                { id: 'b', label: 'Registered output (Moore or synchronous Mealy with output FF)' },
                { id: 'c', label: 'Combinational Mealy output using Gray state encoding' },
                { id: 'd', label: 'Unregistered Moore output with a faster clock' },
              ]}
              correctId="b"
              explanation="Even with Gray encoding, an unregistered Mealy output λ(s, x) directly transmits transient glitches on input x straight to we_n, risking spurious SRAM writes. A registered output (Moore driven cleanly from FFs, or synchronous Mealy registering y on CLK↑) guarantees glitch-free edges synced to the clock."
            />
          ),
          notes: (
            <p>
              Note why option (d) is subtly flawed too: if Moore&apos;s combinational decode <span className="mono">λ(s)</span> combines multiple state bits, skew across those bits can still glitch <span className="mono">we_n</span>! Truly critical control pins use a dedicated output flip-flop (<span className="mono">we_n_r</span>) driven directly from a register <span className="mono">Q</span> pin.
            </p>
          ),
        },
      ],
    },
    {
      id: 'state-encoding',
      number: '6.1.3',
      title: 'State Encoding: Binary, Gray, One-Hot & Johnson',
      depth: 'internals',
      summary:
        'Map abstract states onto flip-flop bit vectors to trade flip-flop area against next-state LUT depth, switching power, and glitch energy.',
      terms: ['Binary Encoding', 'Gray Encoding', 'One-Hot Encoding', 'Hamming Distance', 'LUT Fan-In'],
      slides: [
        {
          id: 'encoding-table-chart',
          title: 'Four Ways to Encode an 8-State FSM',
          subtitle: 'ASICs minimize flip-flops (binary/Gray); FPGAs have abundant FFs and minimize LUT depth (one-hot).',
          tag: 'Silicon Trade-Offs',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <MetricChart
                title="Flip-Flop Count & Logic Depth Trade-Off (8-State FSM)"
                defaultScale="linear"
                items={[
                  { label: 'Binary (000..111)', sublabel: '3 FFs, high decode fan-in', value: 3, displayValue: '3 FFs · O(log N) bits', tone: 'accent' },
                  { label: 'Gray (000,001,011,010...)', sublabel: '3 FFs, 1-bit adj. transitions', value: 3, displayValue: '3 FFs · ΔH=1 step', tone: 'teal' },
                  { label: 'Johnson (twisted ring)', sublabel: '4 FFs, glitch-free decode', value: 4, displayValue: '4 FFs · N/2 bits', tone: 'purple' },
                  { label: 'One-Hot (00000001..)', sublabel: '8 FFs, minimal next-state LUT', value: 8, displayValue: '8 FFs · fastest F_max', tone: 'ok' },
                ]}
                footnote="Rule of thumb: one-hot excels on Xilinx/Intel FPGAs for 5–64 states because every slice pairs 1 LUT-6 directly with 1–2 flip-flops."
              />
              <div style={{ fontSize: '0.78rem', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
                <strong>Why Hamming distance matters:</strong> In binary encoding, transitioning <span className="mono">011 → 100</span> flips <strong>3 flip-flops simultaneously</strong>, burning 3× dynamic charging energy and creating temporary decode glitches if one bit arrives a few picoseconds earlier than another. Gray encoding guarantees adjacent cyclic transitions flip exactly <strong>1 bit</strong>.
              </div>
            </div>
          ),
          notes: (
            <p>
              Modern synthesis tools auto-select encoding based on your target silicon. On FPGAs, flip-flops are essentially &ldquo;free&rdquo; because every LUT already sits right beside a flip-flop inside the same slice. Using <strong>one-hot</strong> lets each state&apos;s next-state equation check only its own incoming edges (often a single 6-input LUT!), cutting combinational delay and boosting maximum clock frequency <span className="mono">F_max</span>. On dense ASIC standard cells where flip-flops cost more area and clock-tree power, <strong>binary</strong> or <strong>Gray</strong> often wins.
            </p>
          ),
        },
        {
          id: 'encoding-seu-pitfall',
          title: 'Illegal States & Cosmic-Ray Recovery (SEUs)',
          subtitle: 'An 8-state one-hot FSM has 256 possible FF patterns—248 of them are illegal!',
          tag: 'Safety & Reliability',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <MathFormula display tex="\text{Illegal patterns (one-hot, } N \text{ states)} = 2^N - N \quad (N=8 \implies 248 \text{ illegal!})" />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <Callout kind="pitfall" title="Silent Hang After a Bit Flip">
                  If an alpha particle or voltage droop flips one FF in a one-hot FSM from <span className="mono">00001000</span> to <span className="mono">00001100</span> (two-hot) or <span className="mono">00000000</span> (zero-hot), naive next-state logic without a <span className="mono">default</span> recovery branch can spin forever in a dead state until power-cycle.
                </Callout>
                <Callout kind="invariant" title="Safe FSM Attributes & TMR">
                  Aerospace, automotive (ISO 26262), and satellite designs force safe synthesis (<span className="mono">safe_implementation</span> in Vivado) so any illegal bit pattern returns to <span className="mono">IDLE</span> on the next cycle—or use Triple Modular Redundancy (TMR) with majority voters.
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <p>
              Do not assume a SystemVerilog <span className="mono">default: next = IDLE;</span> automatically protects a synthesized one-hot FSM! Aggressive optimizers often treat <span className="mono">default</span> as unreachable &ldquo;don&apos;t-care&rdquo; logic and optimize the recovery gates away unless you explicitly enable a tool attribute such as <span className="mono">(* fsm_safe_state = &quot;reset_state&quot; *)</span>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'state-minimization',
      number: '6.1.4',
      title: 'Exact State Minimization (Partition Refinement)',
      depth: 'mechanism',
      summary:
        'Eliminate redundant equivalent states systematically using Hopcroft/Moore partition refinement rather than guesswork.',
      terms: ['Equivalent States', 'Partition Refinement', 'Implication Table', 'k-Equivalence'],
      slides: [
        {
          id: 'minimization-worked',
          title: 'Worked Example: Collapsing a 6-State FSM to 4 States',
          subtitle: 'Two states are equivalent iff they produce identical outputs for EVERY possible future input sequence.',
          tag: 'Partition Refinement',
          visual: (
            <StateTrace
              title="Moore Partition Refinement (States A..F; inputs x=0 / x=1)"
              columns={['Partition', 'Groups', 'Why Split / Stop']}
              steps={[
                {
                  label: 'Table Setup',
                  status: 'normal',
                  summary: 'Transitions (x=0, x=1 | out): A→(B,C|0), B→(D,E|0), C→(D,F|0), D→(A,A|1), E→(D,E|0), F→(D,F|0).',
                  state: { A: '0:B, 1:C | y=0', B: '0:D, 1:E | y=0', C: '0:D, 1:F | y=0', D: '0:A, 1:A | y=1', E: '0:D, 1:E | y=0', F: '0:D, 1:F | y=0' },
                },
                {
                  label: 'P0 (by output)',
                  status: 'normal',
                  summary: 'Group states with identical current output y. Only D outputs 1.',
                  state: { G1_y0: '{A, B, C, E, F}', G2_y1: '{D}' },
                },
                {
                  label: 'P1 (1-step next)',
                  status: 'normal',
                  summary: 'Check next-group signatures (x=0, x=1): A→(G1,G1), while B,C,E,F all go to (G2,G1)! Split A away.',
                  state: { G1: '{A}', G2: '{D}', G3: '{B, C, E, F}' },
                },
                {
                  label: 'P2 (check fixpoint)',
                  status: 'ok',
                  summary: 'Every member of {B,C,E,F} maps x=0→G2 and x=1→G3! No group splits—fixed point reached.',
                  state: { G1: '{A} → y=0', G2: '{D} → y=1', G3: '{B,C,E,F} → y=0', result: '6 states → 3 states!' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Partition refinement is one of the cleanest algorithms in digital logic. Start with <strong>P₀</strong>: split states solely by their immediate output. Then refine iteratively: if two states inside the same bucket jump to <em>different</em> buckets on some input <span className="mono">x</span>, they are distinguishable and must split. The moment an entire pass produces zero splits, you have found the <strong>unique minimal deterministic FSM</strong>! Here all four states <span className="mono">B, C, E, F</span> collapse into one single state <span className="mono">G3</span>, shrinking the machine from 6 states (3 FFs) down to 3 states (2 FFs).
            </p>
          ),
        },
        {
          id: 'minimization-check',
          title: 'Retrieval Check: State Equivalence',
          tag: 'Check Yourself',
          visual: (
            <CheckQuestion
              prompt="During partition refinement of a 6-state FSM, why do we stop immediately when P_k equals P_(k-1)?"
              options={[
                { id: 'a', label: 'Because 6 states can never require more than 2 iterations' },
                { id: 'b', label: 'Because one-hot encoding automatically merges any leftover equivalent states' },
                { id: 'c', label: 'Because further splits would change the reset state s0' },
                { id: 'd', label: 'Because every remaining group is closed under all transitions and outputs—no future input string can distinguish members' },
              ]}
              correctId="d"
              explanation="When P_k = P_(k-1), every pair of states within the same block shares identical immediate outputs AND transitions into the exact same block for every input symbol. By induction on input string length, no finite sequence of inputs can ever distinguish them."
            />
          ),
          notes: (
            <p>
              By induction, equivalence for length <span className="mono">k</span> implies equivalence for length <span className="mono">k+1</span> once the partition reaches a fixed point. Remember that real synthesis tools run this automatically—though over-aggressive state merging can sometimes hurt FPGA routing if you originally duplicated a state intentionally to cut fan-out!
            </p>
          ),
        },
      ],
    },
  ],
};
