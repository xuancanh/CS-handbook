import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  StateTrace,
} from '@/primitives';
import { MealyMooreFsmLab } from './labs/MealyMooreFsmLab';

function FsmdPartitionSvg() {
  return (
    <svg
      viewBox="0 0 760 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="FSMD architecture showing Controller FSM sending control signals to Datapath registers and ALU, and Datapath returning status flags"
    >
      <defs>
        <marker id="dpArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="stFlag" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Controller FSM */}
      <rect x="24" y="34" width="236" height="170" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="142" y="62" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">Controller (FSM)</text>
      <text x="142" y="82" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Tiny: 3–12 states ("the brain")</text>
      <rect x="48" y="98" width="188" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="142" y="120" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">IDLE → CALC → DONE</text>
      <text x="142" y="160" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Inputs: start, clk, status flags</text>
      <text x="142" y="178" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Outputs: done, mux/load enables</text>

      {/* Control arrows (top) */}
      <line x1="260" y1="84" x2="394" y2="84" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#dpArr)" />
      <rect x="274" y="54" width="108" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1" />
      <text x="328" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Control (ldA, ldB, sel)</text>

      {/* Status arrows (bottom) */}
      <line x1="398" y1="158" x2="264" y2="158" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#stFlag)" />
      <rect x="274" y="166" width="108" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1" />
      <text x="328" y="182" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">Status (eq, lt, zero)</text>

      {/* Datapath */}
      <rect x="398" y="34" width="336" height="170" rx="12" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="566" y="62" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--teal)">Datapath (RTL Muscles)</text>
      <text x="566" y="82" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Wide buses: 32/64-bit regs, MUXes, ALU</text>

      <rect x="422" y="100" width="84" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="464" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Reg A</text>
      <text x="464" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">32-bit</text>

      <rect x="524" y="100" width="84" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="566" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Reg B</text>
      <text x="566" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">32-bit</text>

      <rect x="626" y="100" width="84" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="668" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Sub / Cmp</text>
      <text x="668" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">A−B, A&lt;B</text>

      <text x="566" y="178" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Inputs: x_in[31:0], y_in[31:0]  →  Output: result[31:0]
      </text>
    </svg>
  );
}

export const fsmdAndInteractiveLabTopic: Topic = {
  id: 'fsmd-and-fsm-lab',
  number: '6.2',
  title: 'HLSM / FSMD Datapath–Controller Partitioning & Lab',
  summary:
    'Prevent state-explosion by splitting control sequencing (small FSM) from wide arithmetic registers (datapath), trace Euclid GCD cycle-by-cycle, and experiment in the interactive Mealy/Moore lab.',
  status: 'ready',
  sections: [
    {
      id: 'hlsm-fsmd-partition',
      number: '6.2.1',
      title: 'Separating Control from Data: The FSMD Pattern',
      depth: 'concept',
      summary:
        'Why a 32-bit GCD circuit does NOT have 2^64 states—and how HLSM cleanly decomposes into Controller + Datapath.',
      terms: ['HLSM', 'FSMD', 'Control Signal', 'Status Flag', 'State Explosion'],
      slides: [
        {
          id: 'fsmd-explosion-problem',
          title: 'Avoiding 2^64 States: Brain (FSM) vs. Muscles (Datapath)',
          subtitle: 'High-Level State Machines (HLSM) combine control states with wide register assignments.',
          tag: 'Architecture Pattern',
          visual: <FsmdPartitionSvg />,
          notes: (
            <p>
              If you tried to draw a pure FSM for Euclid&apos;s GCD on two 32-bit numbers, every pair <span className="mono">(A, B)</span> would be its own state—that is <strong>2⁶⁴ states</strong>, impossible to draw or synthesize. The solution is <strong>FSMD partitioning</strong> (Finite State Machine with Datapath). Keep all wide numbers inside a <em>Datapath</em> of registers, multiplexers, and arithmetic units, and expose only tiny 1-bit <strong>status flags</strong> (<span className="mono">eq</span>, <span className="mono">lt</span>) to a 3-state <em>Controller</em>. The controller steers the datapath with 1-bit <strong>control signals</strong> (<span className="mono">ldA</span>, <span className="mono">ldB</span>, <span className="mono">sel</span>).
            </p>
          ),
        },
        {
          id: 'fsmd-gcd-trace',
          title: 'Worked Example: Euclid GCD(12, 8) Cycle-by-Cycle',
          subtitle: 'Looping subtraction executes inside a single CALC control state until status flag eq = 1.',
          tag: 'FSMD Execution Trace',
          visual: (
            <StateTrace
              title="GCD FSMD Trace: while (A != B) if (A > B) A -= B else B -= A"
              columns={['Signal / Reg', 'Value', 'Transition']}
              steps={[
                {
                  label: 'IDLE (load)',
                  status: 'normal',
                  summary: 'start=1 asserts ldA=1, ldB=1 with mux selecting external inputs (12, 8). Next state: CALC.',
                  state: { fsm_state: 'IDLE', A: '12', B: '8', status_eq: '0', status_gt: '1', ctrl_ld: 'ldA, ldB', done: '0' },
                },
                {
                  label: 'CALC #1',
                  status: 'normal',
                  summary: 'A > B (12 > 8): controller asserts ldA=1, sel=A-B so A becomes 12 - 8 = 4.',
                  state: { fsm_state: 'CALC', A: '4', B: '8', status_eq: '0', status_gt: '0', ctrl_ld: 'ldA (A-B)', done: '0' },
                },
                {
                  label: 'CALC #2',
                  status: 'normal',
                  summary: 'B > A (8 > 4): controller asserts ldB=1, sel=B-A so B becomes 8 - 4 = 4.',
                  state: { fsm_state: 'CALC', A: '4', B: '4', status_eq: '1', status_gt: '0', ctrl_ld: 'ldB (B-A)', done: '0' },
                },
                {
                  label: 'DONE',
                  status: 'ok',
                  summary: 'eq=1 transitions FSM from CALC to DONE and raises done=1. Result GCD = 4 is valid in Reg A.',
                  state: { fsm_state: 'DONE', A: '4', B: '4', status_eq: '1', status_gt: '0', ctrl_ld: 'none', done: '1' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice the separation of concerns: the datapath does not &ldquo;know&rdquo; what cycle it is on, and the controller does not &ldquo;know&rdquo; whether <span className="mono">A</span> is 8-bit, 32-bit, or 128-bit! You can widen the GCD accelerator to 256-bit RSA keys without adding a single extra state to the controller FSM.
            </p>
          ),
        },
        {
          id: 'fsmd-hardwired-microcode',
          title: 'Hardwired vs. Microcoded Control & 2024–2026 HLS',
          subtitle: 'Three ways real processors and accelerators implement the Controller box.',
          tag: 'SOTA & Internals',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-elevated)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--accent)', marginBottom: 4 }}>Hardwired FSM (RISC, ASICs)</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Control signals generated directly by synthesized gates/LUTs. Fastest cycle time and lowest area, but fixed once taped out.
                  </div>
                </div>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-elevated)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--purple)', marginBottom: 4 }}>Microcoded Control (x86 complex ops)</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Each state reads a wide control word from microcode ROM/patchable SRAM. Easy to bug-fix post-silicon via BIOS microcode updates.
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Modern HLS & Scheduling (2024–2026)">
                  Tools like Xilinx Vitis HLS, Google XLS, and CIRCT/Calyx automatically compile C++/Python loops into optimized <strong>FSMD</strong> hardware using SDC-based scheduling, resource sharing (time-multiplexing one DSP across multiple states), and pipelined initiation intervals (<span className="mono">II=1</span>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              In modern CPU design, the two styles actually coexist: simple RISC-like operations decode through a fast hardwired controller, while rare multi-step legacy instructions (like <span className="mono">CPUID</span> or string moves on x86) dispatch into a patchable microcode sequencer.
            </p>
          ),
        },
      ],
    },
    {
      id: 'mealy-moore-interactive-lab',
      number: '6.2.2',
      title: 'Interactive Lab: Mealy vs. Moore Timing, Glitches & Encoding',
      depth: 'sota',
      summary:
        'Step through overlapping 101 sequences live, inject mid-cycle noise to witness Mealy glitches versus Moore immunity, and inspect state encodings.',
      terms: ['Overlapping Sequence', 'Mid-Cycle Glitch', 'Cycle-Accurate Waveform'],
      slides: [
        {
          id: 'ch06-lab-slide',
          title: 'Experiment: Glitches, Latency & Encoding Trade-Offs',
          subtitle: 'Step cycle-by-cycle or press Auto, toggle Mid-Cycle Glitch, and switch between Binary, Gray, and One-Hot encodings.',
          tag: 'Interactive Lab',
          visual: <MealyMooreFsmLab />,
          notes: (
            <p>
              Try these three experiments: <strong>(1)</strong> Leave <em>Mid-Cycle Glitch: ON</em> and step the default <span className="mono">10101101</span> preset—watch Cycle 6 (when Mealy is in <span className="mono">S2</span> and <span className="mono">x=0</span> spikes briefly to <span className="mono">1</span>) fire a spurious <span className="mono">GLITCH</span> pulse on Mealy while Moore stays rock-solid. <strong>(2)</strong> Compare the exact cycle where <span className="mono">y=1</span> rises for the first <span className="mono">101</span> (C3 in Mealy vs. C4 in Moore). <strong>(3)</strong> Switch encoding from Binary to Gray to One-Hot and observe FF count vs. Hamming step distance.
            </p>
          ),
        },
        {
          id: 'ch06-capstone-check',
          title: 'Capstone Check: Partitioning & Latency',
          tag: 'Check Yourself',
          visual: (
            <CheckQuestion
              prompt="You are designing an iterative 64-bit hardware divider using restoring subtraction (up to 64 iterations). Why should you separate it into an FSMD instead of a single flat FSM?"
              options={[
                { id: 'a', label: 'A flat FSM would suffer astronomical state explosion across 64-bit dividend/divisor/quotient registers' },
                { id: 'b', label: 'A flat FSM cannot store binary numbers' },
                { id: 'c', label: 'FSMD eliminates the need for any clock signal' },
                { id: 'd', label: 'FSMD guarantees 1-cycle latency for every 64-bit division' },
              ]}
              correctId="a"
              explanation="Putting 64-bit data registers inside the FSM state vector multiplies the state space exponentially. Partitioning into a compact 3–4 state controller (IDLE, DIVIDE, DONE) plus a 64-bit datapath (shift regs, subtractor, counter, status flags) keeps control logic tiny and scalable."
            />
          ),
          notes: (
            <p>
              That completes Chapter 6! Next up in Chapter 7, we zoom into the physical wire delays between flip-flops—Static Timing Analysis (STA), setup/hold slack, metastability MTBF, and safe clock-domain crossing with Gray-coded async FIFOs.
            </p>
          ),
        },
      ],
    },
  ],
};
