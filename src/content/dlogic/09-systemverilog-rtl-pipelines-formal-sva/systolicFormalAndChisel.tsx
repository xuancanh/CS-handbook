import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { ReadyValidSkidBufferLab } from './labs/ReadyValidSkidBufferLab';

function SystolicArraySvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="2x2 weight-stationary systolic array matrix multiply showing staggered input activations flowing right and partial sums flowing down"
    >
      <defs>
        <marker id="sysR" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sysD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Staggered Activation Labels */}
      <text x="16" y="76" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">a10, a00 →</text>
      <text x="16" y="156" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">a11, a01 (1t skew) →</text>

      {/* Partial sum in = 0 */}
      <text x="275" y="24" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">psum = 0</text>
      <line x1="275" y1="30" x2="275" y2="48" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sysD)" />
      <text x="455" y="24" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">psum = 0</text>
      <line x1="455" y1="30" x2="455" y2="48" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sysD)" />

      {/* Row 0 */}
      <line x1="158" y1="74" x2="206" y2="74" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sysR)" />
      <rect x="210" y="50" width="130" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="275" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">PE(0,0) · W=w00</text>
      <text x="275" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">MAC + reg a,p</text>

      <line x1="340" y1="74" x2="386" y2="74" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sysR)" />
      <rect x="390" y="50" width="130" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="455" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">PE(0,1) · W=w01</text>
      <text x="455" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">MAC + reg a,p</text>

      {/* Down arrows */}
      <line x1="275" y1="100" x2="275" y2="128" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sysD)" />
      <line x1="455" y1="100" x2="455" y2="128" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sysD)" />

      {/* Row 1 */}
      <line x1="158" y1="154" x2="206" y2="154" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sysR)" />
      <rect x="210" y="130" width="130" height="50" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="275" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">PE(1,0) · W=w10</text>
      <text x="275" y="168" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">MAC + reg a,p</text>

      <line x1="340" y1="154" x2="386" y2="154" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sysR)" />
      <rect x="390" y="130" width="130" height="50" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="455" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">PE(1,1) · W=w11</text>
      <text x="455" y="168" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">MAC + reg a,p</text>

      {/* Outputs */}
      <line x1="275" y1="180" x2="275" y2="198" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sysD)" />
      <text x="275" y="212" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">C[*,0] out</text>
      <line x1="455" y1="180" x2="455" y2="198" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sysD)" />
      <text x="455" y="212" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">C[*,1] out</text>

      {/* Explanation card */}
      <rect x="546" y="54" width="198" height="120" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="645" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Why Systolic Wins for AI</text>
      <text x="562" y="100" fontSize="9.8" fill="var(--text-secondary)">• Only local neighbor wires</text>
      <text x="562" y="118" fontSize="9.8" fill="var(--text-secondary)">• 100% reg-to-reg timing</text>
      <text x="562" y="136" fontSize="9.8" fill="var(--text-secondary)">• N² MACs per 2N SRAM reads</text>
      <text x="562" y="154" fontSize="9.8" fill="var(--text-secondary)">• Core of TPUs &amp; Tensor Cores</text>
    </svg>
  );
}

export const systolicFormalAndChiselTopic: Topic = {
  id: 'systolic-formal-and-chisel',
  number: '9.2',
  title: 'Systolic Arrays, Verilator, Formal SVA & Chisel/CIRCT',
  summary:
    'Scale RTL pipelines into systolic AI accelerators, verify them exhaustively with Verilator + SymbiYosys/SVA formal proofs, explore Chisel/CIRCT, and run the Skid Buffer Lab.',
  status: 'ready',
  sections: [
    {
      id: 'systolic-array-rtl',
      number: '9.2.1',
      title: 'Systolic Array RTL: High Arithmetic Intensity by Construction',
      depth: 'mechanism',
      summary:
        'See how rhythmic neighbor-to-neighbor dataflow turns a 2×2 (or 256×256) matrix multiply into ultra-high-frequency local silicon.',
      terms: ['Systolic Array', 'Weight-Stationary', 'Output-Stationary', 'MAC', 'Skewed Feeding'],
      slides: [
        {
          id: 'systolic-svg-slide',
          title: 'Weight-Stationary 2×2 Systolic Array (Google TPU Style)',
          subtitle: 'Activations wave right, partial sums cascade down—every wire touches only an immediate neighbor.',
          tag: 'Accelerator Architecture',
          visual: <SystolicArraySvg />,
          notes: (
            <p>
              Every Processing Element (<strong>PE</strong>) contains just one multiplier, one adder, and two local flip-flops: <span className="mono">a_out &lt;= a_in</span> and <span className="mono">p_out &lt;= p_in + a_in * w</span>. Because row 1&apos;s activation stream is skewed by <strong>1 extra cycle</strong> relative to row 0, <span className="mono">a00</span> arrives at <span className="mono">PE(0,0)</span> on cycle 0 and <span className="mono">a01</span> arrives at <span className="mono">PE(1,0)</span> on cycle 1—meeting the partial sum <span className="mono">a00*w00</span> at the <em>exact</em> right tick! An <span className="mono">N×N</span> array delivers <strong>2N² ops/cycle</strong> while feeding edges with only <strong>O(N)</strong> memory bandwidth.
            </p>
          ),
        },
      ],
    },
    {
      id: 'verilator-sva-formal',
      number: '9.2.2',
      title: 'Verilator, SVA Assertions & Formal Proofs (SymbiYosys)',
      depth: 'internals',
      summary:
        'Pair ultra-fast compiled simulation (Verilator) with mathematical formal verification (BMC, k-induction, LEC) using SymbiYosys and SVA.',
      terms: ['Verilator', 'SVA', 'SymbiYosys', 'BMC', 'k-Induction', 'LEC'],
      slides: [
        {
          id: 'verilator-flow-code',
          title: 'Open-Source Verification Flow: Verilator + SymbiYosys',
          subtitle: 'Simulation checks the cases you thought of; Formal proves ALL reachable input sequences.',
          tag: 'Toolchain Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Compile & Formally Prove a Skid Buffer (Verilator + SymbiYosys)"
              filename="verify.sh"
              language="bash"
              code={`# 1. Lint & compile RTL to fast multi-threaded C++ simulator
verilator --cc --exe --build -Wall -Werror \\
  --trace-fst skid_buffer.sv tb_skid.cpp -o sim_skid
./obj_dir/sim_skid

# 2. Run Formal Verification (BMC + k-Induction) via SymbiYosys
sby -f skid_buffer.sby   # invokes yosys + smtbmc (z3 / bitwuzla)

# 3. Formal Equivalence Checking (golden RTL vs. refactored RTL)
yosys -p "read_verilog gold.sv; prep -top dut; design -stash g; \\
  read_verilog gate.sv; prep -top dut; design -stash r; \\
  equiv_make g r eq; equiv_simple; equiv_status -assert"`}
              steps={[
                { title: 'Verilator Strict Lint', lines: [2, 3, 4], explanation: '-Wall -Werror catches width truncation, inferred latches, and unused nets immediately while compiling SV to native C++ (~10–100× faster than event-driven interpreters).' },
                { title: 'SymbiYosys Formal Proof', lines: [7], explanation: 'Translates RTL + SVA assert/assume/cover properties into SMT formulas solved by Bitwuzla/Z3. Proves no beat is ever dropped or duplicated across ALL possible backpressure stalls!' },
                { title: 'Logical Equivalence (LEC)', lines: [10, 11, 12], explanation: 'Mathematically proves two versions of a block (e.g., pre- and post-optimization or RTL vs. synthesized gate netlist) behave identically for every input vector.' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Three flavors of SVA (SystemVerilog Assertions):</strong> <strong>assume</strong> constrains legal inputs (e.g., producer holds <span className="mono">in_data</span> stable while <span className="mono">in_valid &amp;&amp; !in_ready</span>); <strong>assert</strong> states the invariant that must NEVER fail (e.g., output matches golden FIFO count); and <strong>cover</strong> proves interesting corner cases are actually reachable (so vacuous assumptions don&apos;t hide dead logic!).
            </p>
          ),
        },
        {
          id: 'modern-hdls-2026',
          title: 'Modern Hardware Construction Languages (2024–2026): Chisel & CIRCT',
          subtitle: 'Metaprogramming parameterized chips cleanly—compiling down to readable SystemVerilog.',
          tag: 'State of the Art',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <MetricChart
                title="Ecosystem Snapshot: RTL Design & Verification Stack (2024–2026)"
                defaultScale="linear"
                items={[
                  { label: 'SystemVerilog + UVM', sublabel: 'Industry standard ASIC/SoC', value: 95, displayValue: 'Dominant tape-out flow', tone: 'accent' },
                  { label: 'Verilator + Cocotb (Python)', sublabel: 'Fast open-source DV', value: 78, displayValue: 'Mainstream CI regression', tone: 'ok' },
                  { label: 'Chisel / FIRRTL / CIRCT', sublabel: 'MLIR HW/SV compiler (SiFive, Chips Alliance)', value: 64, displayValue: 'RISC-V & SoC generators', tone: 'purple' },
                  { label: 'Veryl / Amaranth / SpinalHDL', sublabel: 'Ergonomic typed HDLs', value: 45, displayValue: 'Rapidly growing adoption', tone: 'teal' },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Why CIRCT (MLIR for Hardware) Matters">
                  Legacy Verilog mixes simulation, synthesis, and macros in one messy language. <strong>CIRCT</strong> (Circuit IR Compilers and Tools, built on LLVM/MLIR) lowers modern generators like <strong>Chisel</strong> through clean typed dialects (<span className="mono">firrtl → hw → comb → seq → sv</span>), enabling uniform formal verification, clock-domain checks, and clean lint-free SystemVerilog output.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              No matter which modern HDL you write—Chisel (Scala), Amaranth (Python), SpinalHDL, or Veryl—nearly all of them ultimately emit <strong>SystemVerilog</strong> to feed foundry ASIC/FPGA tools. Understanding raw <span className="mono">always_ff</span>, <span className="mono">ready/valid</span> skid buffers, and timing closure makes you dangerous in every hardware stack!
            </p>
          ),
        },
      ],
    },
    {
      id: 'ch09-interactive-lab',
      number: '9.2.3',
      title: 'Interactive Lab: Elastic Ready/Valid Skid Buffer',
      depth: 'sota',
      summary:
        'Step beats cycle-by-cycle through an elastic skid buffer, trigger backpressure stalls, and prove zero dropped beats with registered in_ready.',
      terms: ['Elastic Pipeline', 'Backpressure Demo', 'Skid Drain'],
      slides: [
        {
          id: 'ch09-lab-slide',
          title: 'Experiment: Zero-Bubble Backpressure with a Skid Buffer',
          subtitle: 'Toggle in_valid and out_ready, click Clock Edge, or run the preset stall/drain demos.',
          tag: 'Interactive Lab',
          visual: <ReadyValidSkidBufferLab />,
          notes: (
            <p>
              Try hitting <strong>Demo: Backpressure Stall</strong> first and read the Cycle History table row-by-row: notice how on the very cycle <span className="mono">out_ready</span> drops to <span className="mono">0</span>, <span className="mono">in_ready</span> is <em>still 1</em> (because it is registered, NOT combinationally wired to <span className="mono">out_ready</span>!). That incoming beat gets safely caught inside <span className="mono">skid_r</span> instead of disappearing—then drains cleanly back out when <span className="mono">out_ready</span> resumes!
            </p>
          ),
        },
        {
          id: 'ch09-capstone-check',
          title: 'Capstone Check: Skid Buffer Timing Closure',
          tag: 'Check Yourself',
          visual: (
            <CheckQuestion
              prompt="Why does an elastic skid buffer need a second data register (skid_r) in addition to the output register (data_r)?"
              options={[
                { id: 'a', label: 'To convert asynchronous clock domains without Gray coding' },
                { id: 'b', label: 'To prevent inferred latches in always_comb blocks' },
                { id: 'c', label: 'To absorb the 1 in-flight beat accepted during the cycle out_ready drops, since in_ready is registered (!skid_valid_r)' },
                { id: 'd', label: 'To store double-precision floating-point weights for systolic arrays' },
              ]}
              correctId="c"
              explanation="Because in_ready is driven solely by a flip-flop (!skid_valid_r) to break the backward combinational path, the upstream producer cannot see out_ready drop until the next cycle. skid_r catches that exact 1 in-flight beat with zero loss and zero bubbles!"
            />
          ),
          notes: (
            <p>
              Congratulations on completing Chapters 6–9 of Digital Logic—from formal FSM tuples and FSMD partitioning, through STA slack and Gray-coded async FIFOs, across 6T SRAM/TCAM/LUT-6 fabrics, all the way to elastic skid buffers, systolic arrays, Verilator, SymbiYosys formal verification, and Chisel/CIRCT!
            </p>
          ),
        },
      ],
    },
  ],
};
