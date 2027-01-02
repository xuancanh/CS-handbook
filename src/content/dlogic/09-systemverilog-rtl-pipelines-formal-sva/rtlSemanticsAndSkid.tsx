import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function SkidBufferDiagramSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Elastic ready/valid skid buffer showing registered forward data_r/valid_r and registered backward in_ready = !skid_valid_r breaking both combinational paths"
    >
      <defs>
        <marker id="skArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="skArrWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Outer box */}
      <rect x="130" y="18" width="500" height="176" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="380" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Full Elastic Skid Buffer (Register Slice — 0 Comb Pass-Through!)
      </text>

      {/* Input signals */}
      <text x="16" y="88" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">in_valid / data</text>
      <line x1="114" y1="84" x2="210" y2="84" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#skArr)" />

      {/* Skid Reg */}
      <rect x="214" y="108" width="144" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="286" y="132" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">skid_r / skid_v</text>
      <text x="286" y="150" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">absorbs 1 beat on stall</text>
      <line x1="176" y1="84" x2="176" y2="136" stroke="var(--warn)" strokeWidth="1.6" />
      <line x1="176" y1="136" x2="210" y2="136" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#skArrWarn)" />

      {/* MUX */}
      <polygon points="396,68 430,82 430,138 396,152" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="413" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">MUX</text>
      <line x1="210" y1="84" x2="392" y2="84" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#skArr)" />
      <line x1="358" y1="136" x2="392" y2="136" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#skArrWarn)" />

      {/* Output Data Reg */}
      <rect x="462" y="72" width="136" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="530" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">data_r / valid_r</text>
      <text x="530" y="120" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">registered output</text>
      <line x1="430" y1="110" x2="458" y2="110" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#skArr)" />

      {/* Output signals */}
      <line x1="598" y1="100" x2="646" y2="100" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#skArr)" />
      <text x="652" y="104" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">out_valid/data</text>

      {/* Backward ready path */}
      <text x="652" y="168" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">out_ready</text>
      <line x1="646" y1="164" x2="530" y2="164" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="530" y1="164" x2="530" y2="148" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#skArr)" />

      {/* Registered in_ready */}
      <path d="M 286 166 L 286 180 L 114 180" fill="none" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#skArrWarn)" />
      <text x="16" y="184" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">in_ready=!skid_v</text>

      <text x="380" y="212" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Full 1 beat/cycle throughput · 2-entry capacity · breaks BOTH forward (valid/data) &amp; backward (ready) timing paths!
      </text>
    </svg>
  );
}

export const rtlSemanticsAndSkidTopic: Topic = {
  id: 'rtl-semantics-and-skid',
  number: '9.1',
  title: 'SystemVerilog RTL Semantics, Latch Traps & Skid Buffers',
  summary:
    'Master blocking (=) vs. non-blocking (<=) scheduling, eliminate inferred latches and combinational loops, and build full-throughput ready/valid elastic skid buffers.',
  status: 'ready',
  sections: [
    {
      id: 'blocking-vs-nonblocking',
      number: '9.1.1',
      title: 'Blocking (=) vs. Non-Blocking (<=): Thinking in Wires & Flip-Flops',
      depth: 'concept',
      summary:
        'SystemVerilog describes parallel hardware, not sequential C loops. Mixing = and <= carelessly creates race conditions between simulation and silicon.',
      terms: ['Blocking Assignment', 'Non-Blocking Assignment', 'Event Queue', 'Simulation-Synthesis Mismatch'],
      slides: [
        {
          id: 'sv-blocking-primer',
          title: 'Two Lines, Completely Different Circuits: Swap Example',
          subtitle: 'Every flip-flop reads its D input at the clock edge simultaneously—that is what <= models.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Golden rule: always_ff uses <= (non-blocking). always_comb uses = (blocking). Never mix both on the same variable.',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--danger-border)', background: 'var(--danger-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--danger)', marginBottom: 6 }}>BUG: Blocking (=) inside always_ff</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.73rem', lineHeight: 1.5, padding: 10, borderRadius: 6, background: 'var(--bg-code)', overflowX: 'auto' }}>
{`always_ff @(posedge clk) begin
  a = b;  // updates 'a' IMMEDIATELY
  b = a;  // reads NEW 'a' (= b)!
end
// Result: BOTH become old 'b' (1 wire!)`}
                  </pre>
                </div>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--ok-border)', background: 'var(--ok-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ok)', marginBottom: 6 }}>CORRECT: Non-Blocking (&lt;=) in always_ff</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.73rem', lineHeight: 1.5, padding: 10, borderRadius: 6, background: 'var(--bg-code)', overflowX: 'auto' }}>
{`always_ff @(posedge clk) begin
  a <= b; // samples RHS, schedules LHS
  b <= a; // samples OLD 'a' simultaneously
end
// Result: True 2-FF swap (a↔b)!`}
                  </pre>
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ fontSize: '0.78rem', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
                  <strong>Inside the IEEE 1800 Event Queue:</strong> Within one time step, blocking <span className="mono">=</span> executes and updates LHS immediately in the <em>Active region</em> (creating order-dependent races across separate <span className="mono">always</span> blocks!). Non-blocking <span className="mono">&lt;=</span> evaluates every RHS first, then commits all LHS updates together later in the <em>NBA (Non-Blocking Assignment) region</em>—matching physical flip-flops.
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Cummings 8-Guideline RTL Coding Standard">
                  1) Sequential logic (<span className="mono">always_ff</span>): use <strong>&lt;=</strong>.<br />
                  2) Combinational logic (<span className="mono">always_comb</span>): use <strong>=</strong>.<br />
                  3) Never assign the same signal from more than one <span className="mono">always</span> block (multi-driven net error).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              If you ever wonder why <span className="mono">a = b; b = a;</span> fails while <span className="mono">a &lt;= b; b &lt;= a;</span> swaps cleanly, picture two hardware flip-flops whose <span className="mono">Q</span> wires cross into each other&apos;s <span className="mono">D</span> inputs. At the exact picosecond <span className="mono">CLK ↑</span> fires, both flip-flops grab the <em>old</em> voltages sitting on their <span className="mono">D</span> pins simultaneously—neither waits for the other!
            </p>
          ),
        },
      ],
    },
    {
      id: 'latch-traps',
      number: '9.1.2',
      title: 'Inferred Latch Traps & Combinational Hygiene',
      depth: 'mechanism',
      summary:
        'Catch accidental level-sensitive latches caused by incomplete if/case branches inside combinational blocks, width truncation, and signedness bugs.',
      terms: ['Inferred Latch', 'always_comb', 'Default Assignment', 'Width Mismatch'],
      slides: [
        {
          id: 'sv-latch-trap',
          title: 'How One Missing else Silently Builds a Transparent Latch',
          subtitle: 'If a combinational block forgets to assign a wire on some path, synthesis must add memory to hold its old value.',
          tag: 'Common RTL Bug',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--warn-border)', background: 'var(--warn-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--warn)', marginBottom: 6 }}>Inferred Latch Trap!</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.73rem', lineHeight: 1.5, padding: 10, borderRadius: 6, background: 'var(--bg-code)', overflowX: 'auto' }}>
{`always_comb begin
  if (en) begin
    y = a + b;
  end
  // Missing 'else'!
  // Synthesis keeps old 'y' -> LATCH!
end`}
                  </pre>
                </div>
                <div style={{ minWidth: 0, padding: 12, borderRadius: 10, border: '1.5px solid var(--ok-border)', background: 'var(--ok-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ok)', marginBottom: 6 }}>Clean Default-First Style</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.73rem', lineHeight: 1.5, padding: 10, borderRadius: 6, background: 'var(--bg-code)', overflowX: 'auto' }}>
{`always_comb begin
  y = '0; // default covers ALL paths
  if (en) begin
    y = a + b;
  end
end
// Guaranteed pure combinational MUX!`}
                  </pre>
                </div>
              </div>
              <Callout kind="pitfall" title="Why Unintended Latches Wreck STA & FPGAs">
                Transparent latches pass glitches while open, complicate time-borrowing STA checks, waste FPGA slice resources, and break formal assumptions. Always use <span className="mono">always_comb</span> (not legacy <span className="mono">always @*</span>) so lint/synthesis tools immediately flag inferred latches as errors.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              The defensive habit every senior RTL engineer develops in week one is <strong>assign every output a default at the top of <span className="mono">always_comb</span></strong>—before any <span className="mono">if</span> or <span className="mono">case</span> statement. That guarantees every branch assigns every signal, completely eliminating accidental latch inference.
            </p>
          ),
        },
        {
          id: 'sv-latch-check',
          title: 'Retrieval Check: Identifying RTL Bugs',
          tag: 'Check Yourself',
          visual: (
            <CheckQuestion
              prompt="Which SystemVerilog coding pattern reliably eliminates accidental latch inference inside a combinational next-state block?"
              options={[
                { id: 'a', label: 'Assign a safe default value to every output at the very top of always_comb before any if/case' },
                { id: 'b', label: 'Replace always_comb with always @(posedge clk) and use blocking (=)' },
                { id: 'c', label: 'Remove the reset signal from the FSM state register' },
                { id: 'd', label: 'Use unique case without a default branch or top-level assignment' },
              ]}
              correctId="a"
              explanation="Assigning defaults at the top of always_comb guarantees every output is driven on every control path, synthesizing pure combinational logic with zero unintended transparent latches."
            />
          ),
          notes: (
            <p>
              Be wary of <span className="mono">unique case</span> / <span className="mono">full_case</span> pragmas too: if an unexpected input ever occurs on silicon, synthesis treats it as &ldquo;don&apos;t care,&rdquo; creating simulation-vs-synthesis mismatches that are notoriously painful to debug!
            </p>
          ),
        },
      ],
    },
    {
      id: 'ready-valid-skid-buffer',
      number: '9.1.3',
      title: 'Ready/Valid Handshakes & Elastic Skid Buffers',
      depth: 'internals',
      summary:
        'Enforce AXI-Stream ready/valid protocol invariants and insert full-throughput skid buffers (register slices) to break long forward and backward combinational paths.',
      terms: ['ready/valid', 'Backpressure', 'Skid Buffer', 'Register Slice', 'AXI-Stream'],
      slides: [
        {
          id: 'rv-protocol-seq',
          title: 'AXI-Stream Ready/Valid: The Two Ironclad Protocol Rules',
          subtitle: 'A beat transfers on the rising clock edge if and only if BOTH valid AND ready are 1.',
          tag: 'Handshake Protocol',
          visual: (
            <SequenceDiagram
              title="Ready/Valid Handshake Contract (Transfer iff valid && ready)"
              actors={[
                { id: 'prod', label: 'Producer', sublabel: 'drives valid, data' },
                { id: 'cons', label: 'Consumer', sublabel: 'drives ready' },
              ]}
              steps={[
                { from: 'prod', to: 'cons', label: 'Rule 1: valid=1, data=D0 (ready=0)', detail: 'Producer asserts valid=1. Because ready=0, NO transfer happens yet.', cost: 'Stall' },
                { from: 'prod', to: 'cons', label: 'Rule 1 (Stability): HOLD valid=1, data=D0!', detail: 'Producer MUST NOT drop valid or mutate data while waiting for ready=1!', cost: 'Invariant' },
                { from: 'cons', to: 'prod', label: 'Rule 2: ready=1 (NO comb wait on valid!)', detail: 'Avoid making ready combinationally depend on valid across module boundaries—that causes combinational deadlocks/loops!', cost: 'Transfer!' },
              ]}
            />
          ),
          notes: (
            <p>
              When you wire 10 pipeline blocks together with plain combinational <span className="mono">assign in_ready = out_ready;</span>, backpressure from stage 10 ripples backward through 10 blocks in a single cycle—destroying <span className="mono">F_max</span>! A naive 1-register slice fixes the forward <span className="mono">valid/data</span> path, but drops throughput to 50% (bubble every other cycle). The solution used inside every GPU, NIC, and AXI crossbar is the <strong>full elastic skid buffer</strong>.
            </p>
          ),
        },
        {
          id: 'skid-buffer-svg',
          title: 'Inside the Elastic Skid Buffer: Zero-Bubble + Full Path Break',
          subtitle: 'Adding one spare skid_r register catches the 1 in-flight beat when out_ready drops.',
          tag: 'Architecture',
          visual: <SkidBufferDiagramSvg />,
          notes: (
            <p>
              Look at the two beauties of this tiny 2-register circuit: <strong>(1)</strong> <span className="mono">out_valid</span> and <span className="mono">out_data</span> come straight from flip-flops (<span className="mono">valid_r</span>, <span className="mono">data_r</span>), breaking the <em>forward</em> critical path. <strong>(2)</strong> <span className="mono">in_ready = !skid_valid_r</span> comes straight from an inverted flip-flop, breaking the <em>backward</em> critical path! There is <strong>zero combinational path</strong> from input to output or output to input, yet it sustains <strong>1 beat per clock cycle</strong> continuously.
            </p>
          ),
        },
        {
          id: 'skid-trace',
          title: 'Worked Trace: What Happens on a 1-Cycle Backpressure Stall',
          subtitle: 'No beat is dropped, duplicated, or stalled unnecessarily.',
          tag: 'Cycle Trace',
          visual: (
            <StateTrace
              title="Skid Buffer Absorbing Sudden out_ready=0"
              columns={['Signal / Reg', 'Value', 'Event']}
              steps={[
                { label: 'Streaming', status: 'ok', summary: 'D0 sits in data_r, D1 arrives while out_ready=1. D0 exits, D1 enters data_r.', state: { data_r: 'D1', skid_r: '--', in_ready: '1', out_valid: '1' } },
                { label: 'Stall! out_r=0', status: 'fault', summary: 'Consumer drops out_ready=0, but in_ready is still 1 (registered!). Producer sends D2 → parked safely in skid_r!', state: { data_r: 'D1 (held)', skid_r: 'D2 (skid!)', in_ready: '1 → 0', out_valid: '1' } },
                { label: 'Skid Full', status: 'normal', summary: 'Next cycle in_ready=0 stops producer upstream. Both D1 and D2 sit safely buffered.', state: { data_r: 'D1 (held)', skid_r: 'D2 (held)', in_ready: '0', out_valid: '1' } },
                { label: 'Resume! out_r=1', status: 'ok', summary: 'Consumer resumes: D1 exits, D2 drains from skid_r into data_r, and in_ready returns to 1!', state: { data_r: 'D2', skid_r: '--', in_ready: '0 → 1', out_valid: '1' } },
              ]}
            />
          ),
          notes: (
            <p>
              Try this exact sequence interactively in the <strong>Elastic Ready/Valid Skid Buffer Lab</strong> at the end of Section 9.2!
            </p>
          ),
        },
      ],
    },
  ],
};
