import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function SingleCycleVsPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 272"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Single-cycle execution compared against a 5-stage RISC pipeline separated by four pipeline registers"
    >
      <defs>
        <marker id="pipeArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Top Section: Single-Cycle */}
      <text x="16" y="20" fontSize="12" fontWeight="700" fill="var(--text)">
        A. Single-Cycle Datapath (1 Clock Cycle = 1,000 ps [picoseconds, 10⁻¹² s] · 4 of 5 Units Idle)
      </text>
      <rect x="16" y="30" width="788" height="62" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* I0 single cycle block */}
      <rect x="28" y="42" width="372" height="38" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="214" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        I0: IF (200) → ID (150) → EX (250) → MEM (250) → WB (150)
      </text>
      <text x="214" y="73" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        T_single = 1,000 ps (1.0 GHz max)
      </text>

      {/* I1 single cycle block */}
      <rect x="408" y="42" width="384" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <text x="600" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        I1 cannot even begin IF until I0 finishes WB!
      </text>
      <text x="600" y="73" textAnchor="middle" fontSize="9.8" fill="var(--text-faint)">
        Throughput = 1 instr / 1,000 ps = 1.0 GIPS (billion instr/s)
      </text>

      {/* Bottom Section: 5-Stage Pipeline with Pipeline Registers */}
      <text x="16" y="118" fontSize="12" fontWeight="700" fill="var(--text)">
        B. Classic 5-Stage Pipeline (4 Pipeline Registers Isolate Stateless Combinational Stages)
      </text>
      <rect x="16" y="128" width="788" height="132" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* 5 Stages */}
      {[
        { x: 28, name: 'IF', title: 'Instr Fetch', desc: 'Read Inst RAM[PC]', time: '200 ps', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { x: 186, name: 'ID', title: 'Decode / Reg File', desc: 'Decode + Read Regs', time: '150 ps', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
        { x: 344, name: 'EX', title: 'Execute / ALU', desc: 'ALU Op / base+offset', time: '250 ps', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
        { x: 502, name: 'MEM', title: 'Memory', desc: 'Load / Store RAM', time: '250 ps', fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
        { x: 660, name: 'WB', title: 'Writeback', desc: 'Write Dest Reg (rd)', time: '150 ps', fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
      ].map((s) => (
        <g key={s.name}>
          <rect x={s.x} y="142" width="122" height="78" rx="6" fill={s.fill} stroke={s.stroke} strokeWidth="1.5" />
          <text x={s.x + 61} y="160" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={s.stroke}>
            {s.name}
          </text>
          <text x={s.x + 61} y="177" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--text)">
            {s.title}
          </text>
          <text x={s.x + 61} y="193" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
            {s.desc}
          </text>
          <text x={s.x + 61} y="210" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
            {s.time}
          </text>
        </g>
      ))}

      {/* 4 Pipeline Registers */}
      {[
        { x: 156, name: 'IF/ID' },
        { x: 314, name: 'ID/EX' },
        { x: 472, name: 'EX/MEM' },
        { x: 630, name: 'MEM/WB' },
      ].map((r) => (
        <g key={r.name}>
          <rect x={r.x} y="138" width="24" height="86" rx="4" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.4" />
          <text
            x={r.x + 12}
            y="181"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
            transform={`rotate(-90 ${r.x + 12} 181)`}
          >
            {r.name}
          </text>
        </g>
      ))}

      {/* Clock line footer */}
      <text x="410" y="247" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ok)">
        T_pipe = max(200, 150, 250, 250, 150) + t_latch (20 ps) = 270 ps → 3.70 GHz (3.70 GIPS) · 5 instructions in flight!
      </text>
    </svg>
  );
}

function SpaceTimeOverlapSvg() {
  const insts = [
    { id: 'I0', asm: 'ADD R1, R2, R3', start: 0 },
    { id: 'I1', asm: 'SUB R4, R5, R6', start: 1 },
    { id: 'I2', asm: 'AND R7, R8, R9', start: 2 },
    { id: 'I3', asm: 'OR  R10, R11, R12', start: 3 },
    { id: 'I4', asm: 'XOR R13, R14, R15', start: 4 },
  ];
  const stages = [
    { name: 'IF', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    { name: 'ID', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    { name: 'EX', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    { name: 'MEM', fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    { name: 'WB', fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
  ];
  const colW = 66;
  const gridX = 204;
  const rowH = 30;
  const gridY = 54;

  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Hazard-free 5-instruction space-time pipeline diagram across cycles 1 to 9 showing Fill, Steady State at cycle 5, and Drain"
    >
      {/* Phase region headers */}
      <rect x={gridX} y="8" width={colW * 4 - 4} height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x={gridX + (colW * 4 - 4) / 2} y="23" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Fill Phase (C1–C4: warming up)
      </text>

      <rect x={gridX + colW * 4} y="8" width={colW - 4} height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x={gridX + colW * 4 + (colW - 4) / 2} y="23" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Steady!
      </text>

      <rect x={gridX + colW * 5} y="8" width={colW * 4 - 4} height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x={gridX + colW * 5 + (colW * 4 - 4) / 2} y="23" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Drain Phase (C6–C9: finishing)
      </text>

      {/* Steady state vertical highlight column (C5) */}
      <rect
        x={gridX + colW * 4 - 2}
        y="34"
        width={colW}
        height={rowH * 5 + 22}
        rx="5"
        fill="var(--ok-soft)"
        fillOpacity="0.45"
        stroke="var(--ok)"
        strokeWidth="1.4"
        strokeDasharray="4 3"
      />

      {/* Cycle column headers */}
      <text x="20" y="47" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
        Independent Instructions
      </text>
      {Array.from({ length: 9 }, (_, c) => (
        <text
          key={c}
          x={gridX + c * colW + (colW - 4) / 2}
          y="47"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={c === 4 ? 'var(--ok)' : 'var(--text-secondary)'}
        >
          C{c + 1}
        </text>
      ))}

      {/* Instruction rows and stage cells */}
      {insts.map((inst, rIdx) => {
        const y = gridY + rIdx * rowH;
        return (
          <g key={inst.id}>
            <rect x="16" y={y} width="180" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x="24" y={y + 16} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {inst.id}:
            </text>
            <text x="48" y={y + 16} fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {inst.asm}
            </text>

            {stages.map((st, sIdx) => {
              const col = inst.start + sIdx;
              const x = gridX + col * colW;
              return (
                <g key={st.name}>
                  <rect
                    x={x}
                    y={y}
                    width={colW - 4}
                    height="24"
                    rx="4"
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth={col === 4 ? 1.7 : 1.1}
                  />
                  <text
                    x={x + (colW - 4) / 2}
                    y={y + 16}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={st.stroke}
                  >
                    {st.name}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Footer synthesis */}
      <text x="410" y="224" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        At C5: ALL 5 units work on 5 different instructions → 1 retires every cycle! Total = k + N − 1 = 5 + 5 − 1 = 9 cycles
      </text>
    </svg>
  );
}

function StageTimingBudgetSvg() {
  return (
    <svg
      viewBox="0 0 820 112"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Single pipeline stage clock period budget showing flip-flop clock-to-Q launch delay, combinational logic delay, setup time, and clock skew"
    >
      <rect x="12" y="6" width="796" height="100" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="24" y="23" fontSize="11" fontWeight="700" fill="var(--text)">
        Physical Clock Period Budget of One Pipeline Stage (t_clk-to-Q + t_comb + t_setup + t_skew ≤ T_pipe)
      </text>

      {/* Clock Edge 1 */}
      <line x1="56" y1="34" x2="56" y2="86" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 2" />
      <text x="56" y="99" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Clock Edge ↑ (t=0)
      </text>

      {/* Clock Edge 2 */}
      <line x1="756" y1="34" x2="756" y2="86" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 2" />
      <text x="756" y="99" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Next Edge ↑ (T_pipe)
      </text>

      {/* Segment 1: t_clk-to-Q */}
      <rect x="58" y="38" width="96" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="106" y="52" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        t_clk-to-Q
      </text>
      <text x="106" y="64" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Flip-flop launch
      </text>

      {/* Segment 2: t_comb */}
      <rect x="158" y="38" width="430" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="373" y="52" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        t_comb (Useful Stage Work: e.g., ALU or RAM = 250 ps)
      </text>
      <text x="373" y="64" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Signals propagate through stateless gates to the next pipeline register’s input
      </text>

      {/* Segment 3: t_setup */}
      <rect x="592" y="38" width="84" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="634" y="52" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        t_setup
      </text>
      <text x="634" y="64" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Must stay stable
      </text>

      {/* Segment 4: t_skew */}
      <rect x="680" y="38" width="74" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="717" y="52" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        t_skew
      </text>
      <text x="717" y="64" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Clock jitter
      </text>

      {/* Summary note inside box */}
      <text x="406" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--danger)">
        Irreducible Latch Overhead: t_latch = t_clk-to-Q + t_setup + t_skew (~20 ps) — paid on EVERY stage regardless of k!
      </text>
    </svg>
  );
}

export const classicFiveStagePipelineTopic: Topic = {
  id: 'classic-five-stage-pipeline',
  number: '2.1',
  title: 'Classic 5-Stage Pipeline & Throughput vs. Latency',
  summary:
    'Decomposing Fetch–Decode–Execute into a 5-stage RISC pipeline (IF/ID/EX/MEM/WB) with inter-stage pipeline registers, contrasting ideal throughput speedup against worse single-instruction latency, and deriving the latch-overhead speedup ceiling.',
  status: 'ready',
  sections: [
    {
      id: 'five-stage-pipeline-basics',
      number: '2.1.1',
      title: 'The 5-Stage RISC Pipeline, Latch Overhead & Latency vs. Throughput',
      depth: 'concept',
      summary:
        'Why overlapping 5 instructions across isolated combinational stages increases throughput by up to ~5× while making every individual instruction take slightly longer.',
      prerequisites: [
        'Chapter 1 (Fetch–Decode–Execute, Registers, ALU, RAM, Iron Law, RISC vs CISC)',
      ],
      terms: [
        'pipelining',
        'IF/ID/EX/MEM/WB',
        'pipeline register',
        'latch overhead',
        'throughput vs latency',
        'stage imbalance',
        'CPI',
        'superpipelining',
      ],
      slides: [
        {
          id: 'single-cycle-vs-five-stage',
          title: 'From Single-Cycle Execution to the 5-Stage RISC Pipeline',
          subtitle:
            'A single-cycle CPU stretches its clock period to fit the slowest instruction end-to-end; pipelining cuts stateless combinational logic into 5 balanced stages separated by edge-triggered pipeline registers.',
          tag: 'Mental Model',
          takeaway:
            'Pipeline registers (IF/ID, ID/EX, EX/MEM, MEM/WB) turn idle combinational hardware into a 5-instruction assembly line.',
          visual: <SingleCycleVsPipelineSvg />,
          terms: ['IF', 'ID', 'EX', 'MEM', 'WB', 'IF/ID', 'ID/EX', 'EX/MEM', 'MEM/WB'],
          notes: (
            <>
              <p>
                In Chapter 1’s single-cycle CPU, every instruction completed Fetch, Decode, ALU Execute, RAM
                access, and Register Writeback inside a <strong>single giant clock tick</strong> (
                <code>1,000 ps</code> — picoseconds, <MathFormula tex="10^{-12}\text{ s}" /> — yielding just{' '}
                <code>1.0 GIPS</code>, or 1 billion instructions per second). That forced the clock period to
                accommodate the worst-case instruction (a Load touching instruction RAM, the register file, the
                ALU, data RAM, and register writeback sequentially), leaving roughly 80% of the silicon dark at
                any instant.
              </p>
              <p>
                The classic <strong>5-stage RISC pipeline</strong> (pioneered by MIPS, RISC-V, and Hennessy &amp;
                Patterson’s teaching ISA <strong>DLX</strong>) exploits RISC’s fixed 32-bit (4-byte) instructions
                and Load/Store discipline to slice execution into five independent{' '}
                <strong>combinational stages</strong> (stateless logic blocks whose outputs directly reflect their
                current inputs):
              </p>
              <ol>
                <li>
                  <strong>IF (Instruction Fetch):</strong> Read the 32-bit (4-byte) instruction word at{' '}
                  <code>PC</code> from instruction memory and compute <code>PC + 4</code> (the byte address of
                  the next sequential instruction).
                </li>
                <li>
                  <strong>ID (Instruction Decode &amp; Register File Read):</strong> Decode the opcode into 1-bit{' '}
                  <strong>control signals</strong> (hardware switches such as <code>RegWrite</code>,{' '}
                  <code>MemRead</code>, <code>MemWrite</code>), <strong>sign-extend immediates</strong> (widen
                  short embedded constants like 12-bit offsets to 32/64 bits while preserving their +/- sign bit),
                  and read up to two source registers (<code>rs1</code>, <code>rs2</code>) from the register file.
                </li>
                <li>
                  <strong>EX (Execute / Address Calculation):</strong> Run the ALU on register/immediate
                  operands (for arithmetic/logic) or compute the <strong>effective address</strong> (
                  <code>base + offset</code>) for Load/Store memory accesses and branch targets.
                </li>
                <li>
                  <strong>MEM (Memory Access):</strong> Read or write data memory for <code>LD</code>/
                  <code>ST</code>; ALU instructions simply pass their result through untouched.
                </li>
                <li>
                  <strong>WB (Writeback):</strong> Write either the ALU result or loaded memory word back into
                  the destination register (<code>rd</code>).
                </li>
              </ol>
              <Callout kind="invariant" title="Why Pipeline Registers Carry Control & Destination Metadata">
                Between adjacent stages sit four wide, <strong>edge-triggered flip-flop banks</strong> (rows of
                1-bit memory elements that capture their inputs strictly on the rising edge of the clock):{' '}
                <strong>
                  <code>IF/ID</code>, <code>ID/EX</code>, <code>EX/MEM</code>, and <code>MEM/WB</code>
                </strong>
                . They do not merely latch data values — they also carry each instruction’s decoded control
                signals and destination register index (<code>rd</code>) down the pipe! Without latching{' '}
                <code>rd</code> into <code>MEM/WB</code>, the <code>WB</code> stage in Cycle 5 would read the{' '}
                <em>younger</em> instruction’s <code>rd</code> field currently sitting in <code>ID</code> and
                corrupt the wrong register.
              </Callout>
              <p>
                Notice also how <strong>RISC vs. CISC</strong> (Chapter 1) directly shaped pipelining: fixed
                32-bit RISC instructions with uniform register-specifier bit positions let <code>ID</code> read
                source registers <em>in parallel</em> with opcode decoding, and memory operations occur in a
                single dedicated <code>MEM</code> stage. Variable-length CISC ISAs (like x86) required far more
                complex front-end decode pipelines (eventually translating CISC instructions into fixed-shape
                internal micro-ops) to achieve the same steady-state overlap.
              </p>
            </>
          ),
        },
        {
          id: 'space-time-overlap-and-latches',
          title: 'How 5 Instructions Overlap: Space-Time Diagram & Pipeline Registers',
          subtitle:
            'Before adding hazards or algebra, watch 5 independent instructions stream through Cycles 1–9 — and refresh the two digital-logic rules that make overlap physically possible.',
          tag: 'Cycle Walkthrough',
          takeaway:
            'After a 4-cycle fill phase, Cycle 5 reaches steady state: all 5 hardware stages stay 100% busy simultaneously, retiring 1 instruction every clock tick.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
                <SpaceTimeOverlapSvg />
              </div>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.6rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>1. Combinational vs. Flip-Flops</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong>Combinational logic</strong> (ALU, decoders) has no memory—outputs change as soon as inputs
                    do. <strong>Edge-triggered flip-flops</strong> (pipeline registers) snapshot outputs only on the
                    rising clock edge, isolating adjacent stages.
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.6rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>2. Why PC Increments by +4</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Main memory is <em>byte-addressed</em>, and each fixed-width RISC instruction is 32 bits wide
                    (<strong>4 bytes</strong>). Fetching the next sequential instruction therefore advances{' '}
                    <code className="mono">PC → PC + 4</code> every cycle.
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.6rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>3. What Each Latch Holds</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Each inter-stage register (<code className="mono">IF/ID</code>…<code className="mono">MEM/WB</code>)
                    stores that instruction’s data operands, <code className="mono">PC</code>, destination{' '}
                    <code className="mono">rd</code>, and decoded <strong>control signals</strong> (e.g.,{' '}
                    <code className="mono">RegWrite</code>, <code className="mono">MemRead</code>).
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['space-time diagram', 'pipeline fill', 'steady state', 'pipeline drain', 'combinational logic', 'edge-triggered flip-flop', 'PC + 4'],
          notes: (
            <>
              <p>
                Reading a <strong>space-time diagram</strong> is the core skill for every pipeline topic ahead:
                each <em>row</em> tracks one instruction moving left-to-right across time (Cycles{' '}
                <code>C1–C9</code>), while each <em>column</em> is a hardware snapshot of what all five silicon
                stages are doing on a single clock cycle.
              </p>
              <ul>
                <li>
                  <strong>Fill Phase (C1–C4):</strong> When the pipeline starts empty, only 1 stage is busy in C1,
                  2 in C2, 3 in C3, and 4 in C4. No instruction has retired yet.
                </li>
                <li>
                  <strong>Steady State (C5):</strong> Look vertically down column <code>C5</code> —{' '}
                  <code>I0</code> is in <code>WB</code>, <code>I1</code> in <code>MEM</code>, <code>I2</code> in{' '}
                  <code>EX</code>, <code>I3</code> in <code>ID</code>, and <code>I4</code> in <code>IF</code>.
                  All 5 hardware stages are simultaneously active on 5 distinct instructions, and from C5 onward{' '}
                  <strong>1 instruction completes every single clock cycle</strong>!
                </li>
                <li>
                  <strong>Drain Phase (C6–C9):</strong> Once the final instruction (<code>I4</code>) enters{' '}
                  <code>IF</code>, no new instructions enter behind it and the remaining work drains out one stage
                  per cycle. Total time for <MathFormula tex="N=5" /> instructions in a <MathFormula tex="k=5" />
                  -stage pipeline is <MathFormula tex="k + N - 1 = 5 + 5 - 1 = 9" /> clock cycles.
                </li>
              </ul>
              <Callout kind="invariant" title="Digital-Logic Refresher: Why We Need Edge-Triggered Latches">
                Without edge-triggered flip-flops between stages, electrical signals from <code>I1</code> in{' '}
                <code>IF</code> would race through the combinational wires and smash straight into <code>I0</code>
                ’s operands in <code>ID</code> and <code>EX</code> on the same cycle. By opening the flip-flop
                gates only at the crisp rising edge of the clock, all 4 pipeline registers advance their payloads
                in lockstep like cars moving one station down an assembly line when a bell rings.
              </Callout>
            </>
          ),
        },
        {
          id: 'throughput-vs-latency-hft',
          title: 'Throughput vs. Single-Instruction Latency — And Tight-Loop Reality',
          subtitle:
            'Pipelining multiplies instruction retirement throughput (~5× ideal), yet makes every individual instruction strictly slower end-to-end.',
          tag: 'Core Trade-off',
          fragments: 1,
          takeaway:
            'Pipelining is a throughput optimization, never a latency optimization: single-instruction latency strictly worsens due to latch overhead and stage imbalance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title">Throughput-Bound Code (Pipelining Wins Huge)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Independent stream:</strong> Vector dot products with multiple accumulators,
                        AES/SHA block processing, streaming packet parsing.
                      </li>
                      <li>
                        In steady state, 1 instruction retires <strong>every 270 ps</strong> (3.70 GIPS vs. 1.0
                        GIPS single-cycle).
                      </li>
                      <li>
                        Iron Law impact: <MathFormula tex="\text{IC}" /> unchanged, ideal{' '}
                        <MathFormula tex="\text{CPI} \approx 1" />, <MathFormula tex="T_{\text{clk}}" /> slashed
                        by 3.7×.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title">Latency-Bound Code (Deep Pipelines Hurt!)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Serial dependency chain:</strong> Pointer chasing (<code>p = p-&gt;next</code>),
                        HFT tick-to-trade matching decisions, sequential hash chains.
                      </li>
                      <li>
                        A single instruction’s end-to-end latency grows from <strong>1,000 ps → 1,350 ps</strong>{' '}
                        (+35% worse!) because it traverses 5 stages quantized to the slowest stage + 4 latch
                        delays.
                      </li>
                      <li>
                        Any unexpected jump (e.g., guessing a branch direction wrong — Topic 2.2) forces a{' '}
                        <strong>pipeline flush</strong>: discarding all <MathFormula tex="k" /> in-flight stages!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <MetricChart
                title="Single-Cycle vs. Ideal 5-Stage vs. Real 5-Stage (Single-Instruction Latency, Lower Is Better)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Single-Cycle CPU',
                    sublabel: '1 × 1,000 ps · 1.00 GIPS throughput',
                    value: 1000,
                    displayValue: '1,000 ps',
                    tone: 'accent',
                  },
                  {
                    label: 'Ideal 5-Stage (Zero Latch)',
                    sublabel: '5 × 200 ps · 5.00 GIPS throughput',
                    value: 1000,
                    displayValue: '1,000 ps',
                    tone: 'ok',
                  },
                  {
                    label: 'Real 5-Stage (Imbalanced + 20 ps Latch)',
                    sublabel: '5 × (250 + 20) ps · 3.70 GIPS throughput',
                    value: 1350,
                    displayValue: '1,350 ps (+35%)',
                    tone: 'danger',
                  },
                ]}
                footnote="Even with zero pipeline stalls, stage imbalance (max stage = 250 ps vs. 200 ps average) and flip-flop latch overhead (t_latch = 20 ps) inflate single-instruction latency from 1,000 ps to 1,350 ps."
              />
            </div>
          ),
          terms: ['throughput', 'latency', 'Iron Law', 'HFT', 'dependency chain', 'stage imbalance'],
          notes: (
            <>
              <p>
                Revisit Chapter 1’s <strong>Iron Law of Processor Performance</strong>:{' '}
                <MathFormula tex="\text{CPU Time} = \text{IC} \times \text{CPI} \times T_{\text{clk}}" />.
                Pipelining does not reduce instruction count (<MathFormula tex="\text{IC}" />), and in fact
                hazards (Topic 2.2) push <MathFormula tex="\text{CPI}" /> <em>above</em> 1.0. Pipelining wins
                strictly by slashing clock cycle time <MathFormula tex="T_{\text{clk}}" /> — turning an assembly
                line that takes longer per car into a factory that rolls a finished car off the line every
                minute.
              </p>
              <p>
                In <strong>High-Frequency Trading (HFT)</strong> and tight numerical inner loops, engineers
                constantly distinguish <strong>latency-bound</strong> from <strong>throughput-bound</strong>{' '}
                code. Consider summing an array of 64-bit floats:
              </p>
              <ul>
                <li>
                  A naive single accumulator (<code>sum += a[i]</code>) creates a tight{' '}
                  <strong>loop-carried dependency chain</strong> (each iteration cannot compute its addition until
                  the previous iteration’s <code>sum</code> finishes). Execution time is therefore governed by{' '}
                  <em>instruction latency</em>, leaving most pipeline stages idle waiting for the prior{' '}
                  <code>sum</code>.
                </li>
                <li>
                  Unrolling into 4 independent accumulators (<code>s0 += a[i]; s1 += a[i+1]; ...</code>) breaks
                  the serial chain so the CPU overlaps 4 iterations across the pipeline — converting a
                  latency-bound loop into a throughput-bound loop and achieving up to 4× speedup on the exact
                  same silicon!
                </li>
              </ul>
              <Callout kind="production" title="Why CPUs Stopped Pushing Pipeline Depth Beyond ~14–19 Stages">
                In 2004, Intel’s Pentium 4 (“Prescott”, NetBurst) stretched its integer pipeline to{' '}
                <strong>31 stages</strong> to chase 3.8+ GHz marketing clocks. It failed catastrophically in
                efficiency: latch overhead consumed a huge fraction of every cycle,{' '}
                <strong>clock-tree power</strong> (energy burned toggling the global clock distribution wires
                feeding thousands of flip-flops every tick) exploded, and a single wrong branch guess (a{' '}
                <em>branch misprediction</em>, Topic 2.2) flushed 31 stages of in-flight work. Modern flagship
                cores (Intel Lion Cove, AMD Zen 5, Apple M-series) converge around a balanced sweet spot of{' '}
                <strong>~14–19 stages</strong>.
              </Callout>
            </>
          ),
        },
        {
          id: 'pipeline-speedup-derivation',
          title: 'Worked Derivation: Pipeline Speedup with Latch Overhead & Stage Imbalance',
          subtitle:
            'Visualize a single stage’s physical cycle budget, then derive the exact speedup equation showing why flip-flop overhead t_latch imposes an insurmountable frequency ceiling.',
          tag: 'Worked Derivation',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StageTimingBudgetSvg />
              <Derivation
                title="Exact Speedup of a k-Stage Pipeline with Stage Imbalance & Latch Overhead t_latch"
                steps={[
                  {
                    label: 'Single-cycle execution time for 1 instruction (sum of k stage delays)',
                    tex: 'T_{\\text{single}} = \\sum_{i=1}^{k} t_i \\quad \\text{(e.g., } 200 + 150 + 250 + 250 + 150 = 1000\\text{ ps)}',
                    note: 'Without pipeline registers, signals ripple combinationally through all k sub-blocks in one cycle.',
                  },
                  {
                    label: 'Pipelined clock period is fixed by the slowest stage + latch overhead',
                    tex: 'T_{\\text{pipe}} = \\max_{1 \\le i \\le k}(t_i) + t_{\\text{latch}} \\quad \\text{(e.g., } 250 + 20 = 270\\text{ ps)}',
                    note: 't_latch = t_clk-to-Q (launch delay) + t_setup (input hold-steady window) + t_skew (clock arrival jitter). Faster stages (150 ps) sit idle waiting for the slowest stage (250 ps).',
                  },
                  {
                    label: 'Single-instruction latency strictly increases under pipelining',
                    tex: 'L_{\\text{pipe}} = k \\cdot T_{\\text{pipe}} = k \\cdot \\max_i(t_i) + k \\cdot t_{\\text{latch}} \\ge T_{\\text{single}} + k \\cdot t_{\\text{latch}}',
                    note: 'In our example, L_pipe = 5 × 270 ps = 1,350 ps (+35% worse than 1,000 ps single-cycle). Equality is impossible whenever t_latch > 0.',
                  },
                  {
                    label: 'Total time for N hazard-free instructions (fill + steady-state retirement)',
                    tex: 'T_{\\text{total}}(N) = \\underbrace{k \\cdot T_{\\text{pipe}}}_{\\text{1st instr completes}} + \\underbrace{(N - 1) \\cdot T_{\\text{pipe}}}_{\\text{remaining } N-1 \\text{ retire 1/cycle}} = (k + N - 1) \\cdot T_{\\text{pipe}}',
                    note: 'Matches Slide 2’s space-time grid: 5 stages + 5 instructions − 1 = 9 cycles. Every instruction after the first completes 1 cycle later (ideal CPI = 1).',
                  },
                  {
                    label: 'Asymptotic pipeline speedup as N → ∞ (and the t_latch wall)',
                    tex: 'S(N) = \\frac{N \\cdot T_{\\text{single}}}{(k + N - 1)\\left(\\max_i(t_i) + t_{\\text{latch}}\\right)} \\xrightarrow{N \\to \\infty} \\frac{T_{\\text{single}}}{\\max_i(t_i) + t_{\\text{latch}}}',
                    note: 'Balanced ideal case (t_i = T/k, t_latch = 0) gives S_∞ = k = 5.0×. Our realistic 5-stage core yields 1000 / 270 = 3.70×. Even if k → ∞, T_pipe cannot drop below t_latch!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['t_latch', 'setup time', 'clock-to-Q', 'clock skew', 'asymptotic speedup', 'pipeline fill'],
          notes: (
            <>
              <p>
                Two physical realities prevent real pipelines from ever hitting textbook{' '}
                <MathFormula tex="k\times" /> speedup:
              </p>
              <ol>
                <li>
                  <strong>Latch overhead (<MathFormula tex="t_{\text{latch}}" />):</strong> Every pipeline
                  register consumes three fixed timing penalties each tick: <code>t_clk-to-Q</code> (time for the
                  flip-flop’s output <code>Q</code> to reflect the captured bit after a rising clock edge),{' '}
                  <code>t_setup</code> (time the incoming signal must stay stable before the <em>next</em> clock
                  edge so the latch doesn’t sample garbage), and <code>t_skew</code> (worst-case arrival-time
                  mismatch of the clock signal between two registers on the die). Unlike combinational logic,{' '}
                  <MathFormula tex="t_{\text{latch}}" /> does <em>not</em> shrink when you split a stage in half —
                  slicing into <MathFormula tex="2k" /> stages pays <MathFormula tex="t_{\text{latch}}" /> twice
                  as often!
                </li>
                <li>
                  <strong>Granularity &amp; stage imbalance:</strong> You cannot cleanly split an indivisible
                  SRAM array lookup or a 64-bit <strong>carry-lookahead adder</strong> (a fast parallel-carry
                  arithmetic circuit inside the ALU) into arbitrary 12 ps slivers. Any stage faster than{' '}
                  <MathFormula tex="\max_i(t_i)" /> wastes slack every single cycle.
                </li>
              </ol>
              <p>
                And notice we have not yet accounted for <strong>pipeline hazards</strong>! When a dependency or
                branch forces hardware to pause an instruction, it inserts empty wasted cycles called{' '}
                <strong>bubbles</strong> (no-op cycles). Including an average stall rate of{' '}
                <MathFormula tex="\text{Stalls/Instr}" /> (extra bubble cycles added per instruction, pushing{' '}
                <MathFormula tex="\text{CPI} = 1 + \text{Stalls/Instr}" />) modifies the Iron Law speedup
                directly to:
              </p>
              <MathFormula
                display
                tex="S_{\text{real}} = \frac{T_{\text{single}}}{\left(1 + \text{Stalls/Instr}\right) \cdot \left(\max_i(t_i) + t_{\text{latch}}\right)}"
              />
              <p>
                If hazards add just 1.0 stall cycle per instruction on average, your 3.70× speedup collapses in
                half to 1.85× — which is why eliminating stalls is the central obsession of Topic 2.2.
              </p>
            </>
          ),
          references: [
            {
              label: 'Computer Architecture: A Quantitative Approach (Appendix C: Pipelining Basic and Intermediate Concepts)',
              authors: 'John L. Hennessy & David A. Patterson',
              note: 'Canonical reference for 5-stage RISC datapath, latch overhead, and pipeline speedup analysis.',
            },
            {
              label: 'The Optimum Pipeline Depth for a Microprocessor',
              authors: 'A. Hartstein & Thomas R. Puzak',
              venue: 'ISCA',
              year: 2002,
              note: 'Analytical proof showing why latch overhead and hazard penalties cap optimal integer pipeline depth around ~14–22 FO4-balanced stages (FO4 = fanout-of-4 inverter delay, a process-independent hardware timing metric).',
            },
          ],
        },
        {
          id: 'pipeline-basics-check',
          title: 'Retrieval Check: Computing Latency & Real Pipeline Speedup',
          subtitle:
            'Combine imbalanced stage delays, flip-flop latch overhead, and hazard stall rates into exact latency and steady-state speedup numbers.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario={`A 5-stage RISC processor has imbalanced combinational stage delays:\nIF = 180 ps, ID = 140 ps, EX = 230 ps, MEM = 210 ps, WB = 140 ps\nPipeline register latch overhead: t_latch = 20 ps\nAverage hazard stall rate: Stalls/Instr = 0.20 bubbles/instruction`}
              prompt="What is the single-instruction latency L_pipe, and what is the real steady-state speedup S_real compared to a single-cycle CPU (with zero latch overhead)?"
              options={[
                {
                  id: 'a',
                  label: 'L_pipe = 900 ps; S_real = 3.60×',
                  detail: 'Ignores both stage imbalance/latch inflation on latency and the 0.20 stall penalty on CPI',
                },
                {
                  id: 'b',
                  label: 'L_pipe = 1,150 ps; S_real = 3.26×',
                  detail: 'Forgets to add t_latch (20 ps) to the bottleneck stage (230 ps) when computing T_pipe',
                },
                {
                  id: 'c',
                  label: 'L_pipe = 1,250 ps; S_real = 3.00×',
                  detail: 'T_single = 900 ps; T_pipe = 230 + 20 = 250 ps; L_pipe = 5 × 250 = 1,250 ps; S_real = 900 / (1.20 × 250) = 3.00×',
                },
                {
                  id: 'd',
                  label: 'L_pipe = 1,000 ps; S_real = 3.75×',
                  detail: 'Incorrectly uses the average stage delay (180 ps) instead of the slowest stage (230 ps)',
                },
              ]}
              correctId="c"
              explanation="Step 1: Sum all 5 stages for single-cycle time: T_single = 180 + 140 + 230 + 210 + 140 = 900 ps. Step 2: The pipelined clock period is fixed by the slowest stage plus latch overhead: T_pipe = max(180, 140, 230, 210, 140) + 20 = 250 ps. Step 3: Single-instruction latency is L_pipe = k × T_pipe = 5 × 250 = 1,250 ps (+39% slower than 900 ps single-cycle!). Step 4: Including 0.20 stalls/instr gives CPI = 1.20, so real steady-state speedup is S_real = T_single / (CPI × T_pipe) = 900 / (1.20 × 250) = 900 / 300 = 3.00×."
            />
          ),
          terms: ['T_single', 'T_pipe', 'L_pipe', 't_latch', 'CPI', 'real speedup'],
          notes: (
            <p>
              Notice how all three non-idealities compound simultaneously: a textbook 5-stage pipeline promises{' '}
              <code>5.00×</code>, stage imbalance + latch overhead trims that ceiling down to{' '}
              <code>900 / 250 = 3.60×</code>, and a modest <code>0.20</code> bubbles/instruction trims it further
              to <code>3.00×</code> — while making individual instructions take <code>1,250 ps</code> instead of{' '}
              <code>900 ps</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
