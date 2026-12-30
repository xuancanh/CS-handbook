import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { ArithmeticMicrocodeLab } from './labs/ArithmeticMicrocodeLab';

function ShiftAddAndDividerSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="4-bit shift-and-add binary multiplier and restoring binary divider datapaths showing accumulator, multiplier/quotient, and shift control"
    >
      <defs>
        <marker id="arithArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left: Shift-and-Add Multiplier */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="206" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--accent)">
        Sequential Shift-and-Add Multiplier (11 × 13 = 143)
      </text>
      <text x="206" y="45" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        4 cycles for 4 bits: inspect Q[0]; if 1, Accumulator += Multiplicand M; right-shift (A,Q)
      </text>

      <rect x="28" y="60" width="144" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="100" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Multiplicand M
      </text>
      <text x="100" y="90" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        1011₂ (11₁₀)
      </text>

      <rect x="224" y="60" width="156" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="302" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        4-Bit Adder (A + M)
      </text>
      <text x="302" y="90" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Active only if Q[0] = 1
      </text>

      <line x1="172" y1="78" x2="224" y2="78" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arithArrow)" />
      <line x1="302" y1="96" x2="302" y2="124" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#arithArrow)" />

      {/* Product Shift Register [C | A | Q] */}
      <rect x="28" y="126" width="352" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="204" y="143" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--ok)">
        Combined Shift Register [ Carry | Upper A | Lower Q ]
      </text>
      <text x="204" y="160" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Final (Cycle 4): [ 0 | 1000 | 1111 ]₂ = 1000_1111₂ = 143₁₀
      </text>
      <text x="204" y="196" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Hardware reuse: 1 adder + 1 shift register, but Θ(N) cycles per multiply!
      </text>

      {/* Right: Restoring Divider */}
      <rect x="416" y="10" width="392" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="612" y="30" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--warn)">
        Restoring Binary Divider (13 ÷ 3 → Q=4, R=1)
      </text>
      <text x="612" y="45" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Left-shift (R,Q); trial subtract R − D; if R &lt; 0, restore R += D and set Q[0] = 0
      </text>

      <rect x="432" y="60" width="160" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="512" y="76" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Step 1: Shift Left (R, Q)
      </text>
      <text x="512" y="91" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        R_new = (R ≪ 1) | Q_MSB
      </text>

      <rect x="626" y="60" width="166" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="709" y="76" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Step 2: Trial Sub R − D
      </text>
      <text x="709" y="91" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        D = 0011₂ (3₁₀)
      </text>

      <line x1="592" y1="80" x2="626" y2="80" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#arithArrow)" />
      <line x1="709" y1="100" x2="709" y2="124" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#arithArrow)" />

      <rect x="432" y="126" width="360" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="612" y="143" textAnchor="middle" fontSize="9.1" fontWeight="750" fill="var(--text)">
        Sign Check (R_trial &lt; 0 ?)
      </text>
      <text x="612" y="160" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sign=0: keep R, Q[0]=1  |  Sign=1: Restore R += D, Q[0]=0
      </text>
      <text x="612" y="196" textAnchor="middle" fontSize="8.2" fill="var(--danger)">
        Sequential bottleneck: next step depends on sign of R_trial!
      </text>
    </svg>
  );
}

function SingleCycleControlSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Single-cycle RISC datapath showing combinational Main Control and ALU Control decoding opcode and funct bits into MUX selects and write-enable lines"
    >
      <defs>
        <marker id="ctrlArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="210" height="196" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="119" y="32" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--purple)">
        Combinational Control Unit
      </text>
      <text x="119" y="48" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Inputs: Instr[6:0] Opcode
      </text>

      {[
        { y: 66, sig: 'RegWrite (Write rd)' },
        { y: 90, sig: 'ALUSrc (Reg vs. Imm)' },
        { y: 114, sig: 'MemRead / MemWrite' },
        { y: 138, sig: 'MemtoReg (ALU vs. Load)' },
        { y: 162, sig: 'Branch (PC + Imm<<1)' },
        { y: 186, sig: 'ALUOp[1:0] → ALU Ctrl' },
      ].map((s) => (
        <g key={s.sig}>
          <rect x="26" y={s.y - 12} width="186" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
          <text x="119" y={s.y} textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
            {s.sig}
          </text>
          <line x1="212" y1={s.y - 3} x2="256" y2={s.y - 3} stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ctrlArrow)" />
        </g>
      ))}

      {/* Datapath Blocks */}
      <rect x="260" y="14" width="546" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="533" y="34" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--text)">
        Datapath Execution Hardware Driven in One Clock Cycle
      </text>

      <rect x="280" y="54" width="120" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="340" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">Register File</text>
      <text x="340" y="92" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        RegWrite gates clk
      </text>

      <rect x="430" y="54" width="122" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="491" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">ALUSrc MUX + ALU</text>
      <text x="491" y="92" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        funct3/7 + ALUOp
      </text>

      <rect x="582" y="54" width="116" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="640" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">Data Memory</text>
      <text x="640" y="92" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MemRead / MemWrite
      </text>

      <rect x="718" y="54" width="74" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="755" y="76" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">WB MUX</text>
      <text x="755" y="92" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MemtoReg
      </text>

      <line x1="400" y1="83" x2="428" y2="83" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#ctrlArrow)" />
      <line x1="552" y1="83" x2="580" y2="83" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#ctrlArrow)" />
      <line x1="698" y1="83" x2="716" y2="83" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#ctrlArrow)" />

      <rect x="280" y="130" width="512" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="536" y="150" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Single-Cycle vs. Multi-Cycle / Pipelined Trade-Off
      </text>
      <text x="536" y="167" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Single-Cycle: 1 combinational PLA decodes all control bits, but T_clk ≥ worst instruction (LW)!
      </text>
      <text x="536" y="182" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Complex ops (64-bit DIV, x86 REP MOVSB) either stall the pipeline or hand control to an FSM / MSROM!
      </text>
    </svg>
  );
}

function BoothWallaceTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Radix-4 Booth recoder halving partial products from 64 to 32, feeding a 3-to-2 Carry-Save Adder Wallace/Dadda tree and final Carry-Lookahead Adder"
    >
      <defs>
        <marker id="treeArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="12" width="184" height="204" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="106" y="34" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--purple)">
        1. Radix-4 Booth Recoder
      </text>
      <text x="106" y="50" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Inspects 3-bit triples (2-bit stride)
      </text>
      <rect x="26" y="64" width="160" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="106" y="81" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        000 / 111 → 0
      </text>
      <text x="106" y="96" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        001 / 010 → +1·A
      </text>
      <text x="106" y="111" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        011 → +2·A (shift 1)
      </text>
      <text x="106" y="126" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        100 → −2·A · 101/110 → −1·A
      </text>
      <text x="106" y="170" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--purple)">
        64 bits → 32 Partial Prods!
      </text>
      <text x="106" y="186" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Cuts tree area &amp; delay by ~50%
      </text>

      <line x1="198" y1="114" x2="226" y2="114" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#treeArrow)" />

      {/* 3:2 CSA Tree */}
      <rect x="230" y="12" width="356" height="204" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="408" y="34" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--accent)">
        2. 3:2 Carry-Save Adder (CSA) Reduction Tree
      </text>
      <text x="408" y="50" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Zero horizontal carry propagation inside the tree! O(1) gate delay per level
      </text>

      {[
        { y: 66, label: 'Level 0: 32 Partial Products → 10 CSAs (3→2)', w: 320, col: 'var(--text)' },
        { y: 98, label: 'Level 1–4: 22 → 15 → 10 → 7 → 5 → 4 → 3 vectors', w: 280, col: 'var(--accent)' },
        { y: 130, label: 'Final CSA Level: 3 vectors → 2 (Sum S, Carry C)', w: 230, col: 'var(--ok)' },
      ].map((lv) => (
        <g key={lv.label}>
          <rect
            x={408 - lv.w / 2}
            y={lv.y}
            width={lv.w}
            height="24"
            rx="5"
            fill="var(--bg-elevated)"
            stroke="var(--accent-border)"
          />
          <text x="408" y={lv.y + 15} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="650" fill={lv.col}>
            {lv.label}
          </text>
        </g>
      ))}

      <text x="408" y="176" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        32 → 2 takes only 8 CSA levels (≈ 16 XOR gate delays)
      </text>
      <text x="408" y="194" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Wallace = reduce ASAP | Dadda = minimum FAs matching 2,3,4,6,9,13,19,28
      </text>

      <line x1="586" y1="114" x2="614" y2="114" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#treeArrow)" />

      {/* Final CPA */}
      <rect x="618" y="12" width="188" height="204" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="712" y="34" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--ok)">
        3. Final Fast CPA
      </text>
      <text x="712" y="50" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Kogge-Stone / Carry-Lookahead
      </text>
      <rect x="632" y="72" width="160" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="712" y="94" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Final Sum = S + (C ≪ 1)
      </text>
      <text x="712" y="112" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Only ONE carry-propagate
      </text>
      <text x="712" y="126" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        O(log N) prefix tree
      </text>
      <text x="712" y="170" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--ok)">
        3–4 Cycle Pipelined IMUL
      </text>
      <text x="712" y="186" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        1 new multiply / clock cycle
      </text>
    </svg>
  );
}

export const integerMultipliersAndFixedPointTopic: Topic = {
  id: 'integer-multipliers-and-fixed-point',
  number: '2.1',
  title: 'Datapath Control, Fixed-Point Contracts & Fast Multipliers',
  summary:
    'Hand-traceable binary shift-and-add multiplication and restoring division, single-cycle combinational control signals, Q-format fixed-point vs. IEEE-754 precision contracts, 3:2 Carry-Save bounds, Radix-4 Booth recoding, and Wallace/Dadda reduction trees.',
  status: 'ready',
  sections: [
    {
      id: 'binary-arith-control-and-q-format',
      number: '2.1.1',
      title: 'Binary Multiplication/Division, Datapath Control & Q-Format vs. IEEE-754',
      depth: 'concept',
      summary:
        'Trace binary shift-and-add multiplication and restoring division bit by bit, map instruction opcodes to single-cycle control signals, and compare Q-format fixed-point against IEEE-754 floating point.',
      prerequisites: [
        'Chapter 1 (Two’s Complement, IEEE 754 representation, Logic Gates & Single-Cycle Datapath)',
      ],
      terms: [
        'Shift-and-Add Multiplier',
        'Restoring Division',
        'Single-Cycle Control Signals',
        'ALUOp',
        'Q-Format Fixed-Point (Qm.n)',
        'ULP (Unit in the Last Place)',
      ],
      slides: [
        {
          id: 'binary-mul-div-worked-trace',
          title: 'Binary Multiplication & Restoring Division from First Principles',
          subtitle: 'Hand-traceable 4-bit shift-and-add (11 × 13 = 143) and restoring division (13 ÷ 3 = 4 rem 1).',
          tag: 'First Principles',
          fragments: 1,
          takeaway:
            'Binary multiplication is conditional shift-and-add across N independent partial products, whereas binary division is sequential trial-subtraction where step i depends on step i−1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ShiftAddAndDividerSvg />
              <Fragment index={1}>
                <StateTrace
                  title="Worked 4-Bit Restoring Division Trace: Dividend Q = 1101₂ (13) ÷ Divisor D = 0011₂ (3)"
                  columns={['Register', 'Value', 'Transition']}
                  steps={[
                    {
                      label: 'Init',
                      summary: 'Remainder R = 0000, Dividend/Quotient Q = 1101 (13), Divisor D = 0011 (3), 4 iterations.',
                      status: 'normal',
                      state: { 'R (4-bit)': '0000', 'Q (4-bit)': '1101', Action: 'Load operands' },
                    },
                    {
                      label: 'Cycle 1',
                      summary: 'Shift left (R,Q) → R=0001, Q=101_. Trial R−D = 1−3 = −2 (<0) → Restore R=0001, Q[0]=0.',
                      status: 'fault',
                      state: { 'R (4-bit)': '0001 (restored)', 'Q (4-bit)': '1010', Action: 'R−D < 0 → Q[0]=0' },
                    },
                    {
                      label: 'Cycle 2',
                      summary: 'Shift left (R,Q) → R=0011, Q=010_. Trial R−D = 3−3 = 0 (≥0) → Keep R=0000, Q[0]=1.',
                      status: 'ok',
                      state: { 'R (4-bit)': '0000', 'Q (4-bit)': '0101', Action: 'R−D ≥ 0 → Q[0]=1' },
                    },
                    {
                      label: 'Cycle 3',
                      summary: 'Shift left (R,Q) → R=0000, Q=101_. Trial R−D = 0−3 = −3 (<0) → Restore R=0000, Q[0]=0.',
                      status: 'fault',
                      state: { 'R (4-bit)': '0000 (restored)', 'Q (4-bit)': '1010', Action: 'R−D < 0 → Q[0]=0' },
                    },
                    {
                      label: 'Cycle 4 (Done)',
                      summary: 'Shift left (R,Q) → R=0001, Q=010_. Trial R−D = 1−3 = −2 (<0) → Restore R=0001, Q[0]=0. Final: Q=4, R=1!',
                      status: 'ok',
                      state: { 'R (4-bit)': '0001 (1)', 'Q (4-bit)': '0100 (4)', Action: 'Done: 13 = 4×3 + 1' },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, we saw how an Adder/Subtractor computes <code>A ± B</code> in one combinational wave.
                How does silicon multiply or divide two integers?
              </p>
              <ul>
                <li>
                  <strong>Multiplication (1011₂ × 1101₂ = 11 × 13):</strong> Every bit of multiplier <code>Q</code> simply
                  selects either <code>0</code> or a shifted copy of multiplicand <code>M</code>:{' '}
                  <code>11×1 + 11×0 + 11×4 + 11×8 = 11 + 44 + 88 = 143</code> (<code>10001111₂</code>). Notice a crucial
                  structural property: all partial products are known <em>simultaneously</em> at cycle 0!
                </li>
                <li>
                  <strong>Division (1101₂ ÷ 0011₂ = 13 ÷ 3):</strong> Unlike multiplication, division cannot emit all
                  partial remainders in parallel: you cannot know quotient bit <code>q₂</code> until you test the sign of{' '}
                  <code>R − D</code> at step 1! That inherent data dependency is why hardware dividers remain iterative
                  multi-cycle units even in 5 GHz out-of-order cores.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'single-cycle-control-signals',
          title: 'Single-Cycle Datapath Control Signals & Multi-Cycle Motivation',
          subtitle: 'How the 7-bit opcode and funct fields generate every MUX select and write-enable wire.',
          tag: 'Control Unit',
          fragments: 2,
          takeaway:
            'A single-cycle RISC control unit is a pure combinational truth table mapping opcode bits to MUX/write enables, but variable-latency arithmetic forces control into FSMs or microcode.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SingleCycleControlSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box">
                    <div className="panel-box-title">RISC-V Control Signal Truth Table</div>
                    <table style={{ width: '100%', fontSize: '0.74rem', borderCollapse: 'collapse' }} className="mono">
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                          <th style={{ textAlign: 'left', padding: '0.2rem' }}>Instr</th>
                          <th>ALUSrc</th>
                          <th>Mem2Reg</th>
                          <th>RegWr</th>
                          <th>MemRd</th>
                          <th>MemWr</th>
                          <th>Br</th>
                          <th>ALUOp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ['R-type', '0', '0', '1', '0', '0', '0', '10'],
                          ['LD', '1', '1', '1', '1', '0', '0', '00'],
                          ['SD', '1', 'X', '0', '0', '1', '0', '00'],
                          ['BEQ', '0', 'X', '0', '0', '0', '1', '01'],
                        ].map((row) => (
                          <tr key={row[0]} style={{ borderBottom: '1px solid var(--border)' }}>
                            <td style={{ padding: '0.22rem', fontWeight: 700, color: 'var(--accent)' }}>{row[0]}</td>
                            {row.slice(1).map((c, idx) => (
                              <td key={idx} style={{ textAlign: 'center', padding: '0.22rem' }}>{c}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)' }}>
                    <div className="panel-box-title">Why Control Evolves Beyond Single-Cycle</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Worst-Case Clock Ceiling:</strong> In a single-cycle CPU, every instruction waits for the
                        slowest path (<code>LD</code>: Fetch → Reg → ALU → DataMem → WB). Adding a 64-bit divider would
                        slow <code>ADD</code> by 10×!
                      </li>
                      <li>
                        <strong>Two Escapes:</strong> Pipelining (Ch. 3) overlaps 1-cycle instructions, while multi-cycle
                        ops (<code>DIV</code>, <code>FMA</code>, x86 <code>REP MOVSB</code>) hand control to a{' '}
                        <strong>hardwired FSM</strong> or <strong>Microcode ROM (MSROM)</strong>.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every wire inside a CPU datapath — MUX selectors (<code>ALUSrc</code>, <code>MemtoReg</code>,{' '}
                <code>PCSrc</code>), write enables (<code>RegWrite</code>, <code>MemWrite</code>), and ALU operation
                lines (<code>ALUOp</code>) — must be driven deterministically by the instruction’s opcode.
              </p>
              <Callout kind="invariant" title="Two-Level ALU Decoding Saves PLA Area">
                Instead of decoding all 17+ bits of <code>opcode + funct3 + funct7</code> inside one huge Main Control
                block, RISC-V and MIPS use a tiny 2-bit <code>ALUOp</code> bus from Main Control into a local{' '}
                <strong>ALU Control</strong> decoder (<code>00</code> = add for load/store address, <code>01</code> =
                subtract for branch compare, <code>10</code> = inspect <code>funct3/funct7</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'q-format-fixed-vs-ieee754',
          title: 'Q-Format Fixed-Point (Qm.n) vs. IEEE-754 Precision Contracts',
          subtitle: 'Uniform absolute quantization step vs. floating logarithmic dynamic range.',
          tag: 'Number Contracts',
          fragments: 2,
          takeaway:
            'Fixed-point Qm.n gives uniform resolution (2⁻ⁿ) on standard integer ALUs at zero exponent-alignment cost, whereas IEEE-754 trades absolute uniformity for huge dynamic range.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <BitField
                  title="Signed 16-Bit Fixed-Point Q1.15 vs. 16-Bit IEEE-754 FP16 & BF16"
                  wordWidthLabel="16-bit formats"
                  defaultSelectedId="q115"
                  segments={[
                    {
                      id: 'q-sign',
                      bits: '15',
                      name: 'S (−1)',
                      value: 'Sign',
                      widthWeight: 0.6,
                      tone: 'danger',
                      description: 'MSB has weight −2⁰ = −1.0 in Q1.15 signed two’s complement.',
                      hardwareEffect: 'Uses standard integer ALU add/sub/shift — zero FP shifter or normalizer needed!',
                    },
                    {
                      id: 'q115',
                      bits: '14:0',
                      name: 'Q1.15 Fraction (15 bits)',
                      value: 'Δ = 2⁻¹⁵',
                      widthWeight: 3.4,
                      tone: 'ok',
                      description:
                        'Represents [−1.0, +0.999969] with uniform step 2⁻¹⁵ ≈ 3.05×10⁻⁵ everywhere on the interval.',
                      hardwareEffect: '16-bit integer multiply gives Q2.30; right-shift >> 15 restores Q1.15.',
                    },
                    {
                      id: 'fp16',
                      bits: 'FP16 (1|5|10)',
                      name: '5b Exp + 10b Mant',
                      value: 'Range ~65,504',
                      widthWeight: 2.2,
                      tone: 'accent',
                      description: 'Dynamic range 6×10⁻⁸ to 65,504, but ULP grows proportionally with |x|.',
                      hardwareEffect: 'Requires barrel alignment shifter + normalizer + GRS rounder per op.',
                    },
                    {
                      id: 'bf16',
                      bits: 'BF16 (1|8|7)',
                      name: '8b Exp + 7b Mant',
                      value: 'FP32 Range',
                      widthWeight: 2.2,
                      tone: 'purple',
                      description: 'Same 8-bit exponent as FP32 (~3.4×10³⁸) with 7-bit mantissa (~0.8% relative step).',
                      hardwareEffect: 'Small 8×8 mantissa multiplier fits huge systolic arrays (TPU / Tensor Cores).',
                    },
                  ]}
                />
              </Fragment>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Fixed-Point Qm.n Contract</div>
                    <MathFormula tex="x = (-1)^0 \text{ or } \text{int}_{2's} \times 2^{-n}, \quad \text{ULP}(x) = 2^{-n}" display />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.3rem 0 0' }}>
                      <strong>Worked Q4.4 example:</strong> <code>0010_1100₂ = 44 × 2⁻⁴ = 2.75</code>. Adding two Q4.4
                      numbers is a single 8-bit integer <code>ADD</code>! Multiplying Q4.4 × Q4.4 yields Q8.8 (requires{' '}
                      <code>&gt;&gt; 4</code> and saturation/overflow check).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">IEEE-754 Floating-Point Contract</div>
                    <MathFormula tex="\text{ULP}(x) = 2^{\lfloor \log_2 |x| \rfloor - (p-1)}" display />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.3rem 0 0' }}>
                      <strong>Precision vs. Range:</strong> FP32 (<code>p=24</code>) maintains ~7 decimal digits across{' '}
                      <code>10⁻³⁸</code> to <code>10³⁸</code>, but <code>(1e8 + 1.0) - 1e8 == 0.0</code> because at{' '}
                      <code>10⁸</code>, <code>ULP = 8.0</code> swallows <code>1.0</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do audio DSPs, motor controllers, and quantized neural inference chips still rely on{' '}
                <strong>Q-format fixed-point</strong> (<code>Qm.n</code>, where <code>m</code> integer bits +{' '}
                <code>n</code> fractional bits represent <code>Value = StoredInt × 2⁻ⁿ</code>)?
              </p>
              <ul>
                <li>
                  <strong>Zero Alignment Hardware:</strong> Every operand shares the same binary point <code>n</code>.
                  Adding two Q1.15 audio samples uses one integer adder — burning ~10× less silicon area and energy than
                  an IEEE-754 FP adder (which must compare exponents, shift the smaller mantissa, add, normalize, and round).
                </li>
                <li>
                  <strong>Exact Uniform Error vs. Overflow Trap:</strong> Q1.15 guarantees <code>|error| ≤ 2⁻¹⁶</code>{' '}
                  everywhere in <code>[−1, +1)</code>, but overflows silently unless saturating arithmetic (<code>QADD</code>)
                  or scaling guards are used. IEEE-754 gives vast dynamic range at the cost of precision loss whenever two
                  widely separated magnitudes are added.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-2-1-1',
          title: 'Checkpoint: Fixed-Point Q-Format & Division Dependency',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="You are implementing a 24-bit fixed-point Q1.23 FIR audio filter on an embedded DSP without a floating-point unit. What happens when you multiply two Q1.23 values (a × b) using a 24×24 signed integer multiplier, and why can't a 64-bit hardware divider use a parallel reduction tree like a multiplier?"
              options={[
                {
                  id: 'a',
                  label: 'Product is Q2.46 (needs >> 23 to return to Q1.23); division has sequential remainder sign dependencies',
                  detail: 'Fractional bit widths add on multiply (23+23=46), while each quotient digit depends on the prior partial remainder',
                },
                {
                  id: 'b',
                  label: 'Product is Q1.23 directly; division uses a Wallace tree of reciprocals',
                  detail: 'No shift needed and division reduces in O(log N) like multiplication',
                },
                {
                  id: 'c',
                  label: 'Product is Q24.24; division is slower only because of IEEE-754 NaN checks',
                  detail: 'Integer division runs in 1 cycle with a single Carry-Save Adder',
                },
                {
                  id: 'd',
                  label: 'Product overflows 48 bits unless converted to FP32 first; division is faster than multiply',
                  detail: 'Hardware dividers complete in 1–2 gate delays',
                },
              ]}
              correctId="a"
              explanation="Multiplying (A × 2⁻²³) × (B × 2⁻²³) produces (A×B) × 2⁻⁴⁶ — Q2.46 in 48 bits (with two sign bits for −1×−1=+1). Shifting right by 23 (and rounding) restores Q1.23. Division cannot parallelize partial products into a Wallace tree because quotient bit q_i depends on the sign of partial remainder R_{i−1} − D."
            />
          ),
          notes: (
            <p>
              Always track the binary-point exponent on multiplies (<code>Qm₁.n₁ × Qm₂.n₂ → Q(m₁+m₂).(n₁+n₂)</code>), and
              remember that division’s sequential remainder recurrence is why integer/FP dividers take 10–20+ cycles while
              multipliers run fully pipelined at 1 op/cycle throughput.
            </p>
          ),
        },
      ],
    },
    {
      id: 'csa-booth-wallace-dadda',
      number: '2.1.2',
      title: 'Carry-Save 3:2 Reduction Bounds, Booth Radix-4 & Wallace/Dadda Trees',
      depth: 'mechanism',
      summary:
        'Prove the O(log N) Carry-Save Adder reduction bound, trace Radix-4 Modified Booth recoding that halves partial products, and compare Wallace vs. Dadda parallel multiplier trees.',
      prerequisites: ['Section 2.1.1 (Binary Multiplication & Partial Products)'],
      terms: [
        'Carry-Save Adder (CSA 3:2)',
        'Radix-4 Modified Booth Recoding',
        'Wallace Tree',
        'Dadda Tree',
        'Carry-Propagate Adder (CPA)',
      ],
      slides: [
        {
          id: 'csa-3-2-reduction-bounds',
          title: 'Carry-Save Adder (3:2) Reduction Bounds: Breaking the Carry Chain',
          subtitle: 'Why deferring carry propagation to the very end shrinks N-row addition from Θ(N²) to Θ(log N) gate delay.',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway:
            'A 3:2 Carry-Save Adder compresses 3 N-bit numbers into 2 (Sum, Carry) in O(1) gate delay (1 Full Adder), reducing N partial products to 2 vectors in ⌈log_{3/2}(N/2)⌉ levels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Proof: Carry-Save 3:2 Reduction Depth for N Partial Products"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Naive Array Multiplier Carry Penalty',
                    tex: 'T_{\\text{array}}(N) = \\Theta(N \\cdot t_{\\text{FA}}) + T_{\\text{CPA}}(N) \\approx \\Theta(N)',
                    note: 'Wait: propagating carries horizontally at every row forces each row to wait for bit 0→N−1 carry ripples (or N separate CLAs).',
                  },
                  {
                    label: '3:2 Carry-Save Invariant (Zero Horizontal Carry)',
                    tex: 'X + Y + Z = S + 2C, \\quad S_i = X_i \\oplus Y_i \\oplus Z_i, \\quad C_{i+1} = (X_i Y_i) + (Y_i Z_i) + (X_i Z_i)',
                    note: 'Every bit column i computes S_i and C_{i+1} completely in parallel using ONE Full Adder — constant O(1) delay independent of N!',
                  },
                  {
                    label: 'Compression Factor per Tree Level',
                    tex: 'k_{j+1} = \\left\\lceil \\frac{2}{3} k_j \\right\\rceil \\implies k_L \\le 2 \\text{ at } L = \\Theta\\!\\left(\\log_{3/2} N\\right)',
                    note: 'Each parallel layer of 3:2 CSAs shrinks the row count by a factor of 2/3. For N = 64 partial products: 64 → 43 → 29 → 20 → 14 → 10 → 7 → 5 → 4 → 3 → 2 (only 10 CSA levels!).',
                  },
                  {
                    label: 'Total Multiplier Critical Path',
                    tex: 'T_{\\text{mul}}(N) = O(\\log_{3/2} N) \\cdot t_{\\text{FA}} + T_{\\text{Kogge-Stone}}(2N) = \\Theta(\\log N)',
                    note: 'Only ONE Carry-Propagate Adder (CPA) runs at the bottom to merge the final (Sum, Carry) pair into the single binary product.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Carry-Save Representation Is Redundant Binary">
                  Inside the CSA tree, the running total is kept as <em>two</em> numbers <code>(S, C)</code> rather than
                  one canonical binary integer. Because addition is associative and carries only step one column left per
                  level, no long carry chain ever executes until the single final CPA!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Carry-save addition is one of the highest-leverage tricks in digital logic. Anytime a hardware datapath
                must add <code>k ≥ 3</code> operands (multipliers, FMA units, dot-product engines, systolic accumulators),
                converting to a single sum at each step wastes <code>O(log N)</code> carry-lookahead delay per addition.
              </p>
              <p>
                Instead, keeping the intermediate sum in redundant <strong>(Sum, Carry)</strong> form turns each 3-to-2
                reduction step into a single Full Adder delay (~2 XOR gates), independent of whether the operands are
                8-bit or 512-bit!
              </p>
            </>
          ),
        },
        {
          id: 'booth-wallace-dadda',
          title: 'Radix-4 Modified Booth Recoding & Wallace vs. Dadda Reduction Trees',
          subtitle: 'Halving partial products from N to N/2 before compressing them with minimum-depth CSA trees.',
          tag: 'Core Mechanisms',
          fragments: 2,
          takeaway:
            'Radix-4 Booth recodes multiplier bits into {−2, −1, 0, +1, +2} to halve partial products (64 → 32), and Wallace/Dadda trees compress them in 8 CSA levels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BoothWallaceTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title">Why Radix-4 Booth Stops at ±2A (Not Radix-8 ±3A)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Multiples of A:</strong> <code>±1A</code> is a wire/XOR invert; <code>±2A</code> is just
                        a 1-bit hardwired left shift!
                      </li>
                      <li>
                        <strong>Why Radix-8 Is Rare:</strong> Radix-8 recodes 4 bits (cutting rows to <code>N/3</code>)
                        but needs <code>±3A = 2A + A</code>, requiring a slow pre-add CPA before partial products even
                        start!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Wallace Tree vs. Dadda Tree</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Wallace (1964):</strong> Greedily packs 3:2 CSAs as early as possible at top levels — fast,
                        slightly wider final CPA, more irregular wiring.
                      </li>
                      <li>
                        <strong>Dadda (1965):</strong> Delays compression using only the exact FAs needed to hit the
                        target height sequence <code>2, 3, 4, 6, 9, 13, 19, 28, 42</code> — identical CSA depth (8 levels
                        for 32 rows) with <strong>fewer FAs &amp; lower power</strong>!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                How does Radix-4 Booth recoding preserve exact arithmetic while halving partial products? Write any
                overlapping 3-bit window <code>(b<sub>2i+1</sub>, b<sub>2i</sub>, b<sub>2i-1</sub>)</code> with{' '}
                <code>b<sub>−1</sub> = 0</code> as:
              </p>
              <p className="mono">
                d<sub>i</sub> = −2·b<sub>2i+1</sub> + b<sub>2i</sub> + b<sub>2i-1</sub> ∈ {'{'}−2, −1, 0, +1, +2{'}'}
              </p>
              <p>
                Because adjacent windows overlap on <code>b<sub>2i+1</sub></code> (weight <code>−2·2<sup>2i</sup></code> in group{' '}
                <code>i</code> and <code>+1·2<sup>2(i+1)</sup> = +4·2<sup>2i</sup></code> in group <code>i+1</code>), their telescopic sum
                equals the exact two’s-complement multiplier <code>B</code>! Handling negative multiples (<code>−A</code>,{' '}
                <code>−2A</code>) requires only bitwise inversion plus adding a <code>+1</code> hot-bit in the LSB column
                inside the CSA tree.
              </p>
            </>
          ),
        },
        {
          id: 'lab-booth-csa',
          title: 'Interactive Lab: Radix-4 Booth Recoder & 3:2 CSA Tree Explorer',
          subtitle: 'Step through operands to watch 8-bit multipliers collapse into 4 Booth partial products and 2 CSA levels.',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Inspecting real 8-bit signed operands proves how Radix-4 Booth halves partial products and feeds a 3:2 Carry-Save tree before the final CPA.',
          visual: <ArithmeticMicrocodeLab initialTab="multiplier" />,
          notes: (
            <p>
              Experiment with negative multipliers (like <code>-1</code> = <code>11111111₂</code>, where Booth emits just
              one non-zero <code>−A</code> row instead of eight <code>+A</code> rows!) and observe how Radix-4 Booth cuts
              partial product rows in half.
            </p>
          ),
        },
        {
          id: 'check-2-1-2',
          title: 'Checkpoint: Booth Radix-4 & Dadda Multiplier Optimization',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="An ASIC team designs a 64×64-bit signed integer multiplier (using Radix-4 Booth recoding + a Dadda reduction tree + Kogge-Stone final CPA). Why does Radix-4 Booth cut the partial product count from 64 down to 32, and why does Dadda save area over Wallace without increasing CSA tree depth?"
              options={[
                {
                  id: 'a',
                  label: 'Booth drops odd bit columns; Dadda uses a ripple-carry adder instead of CSAs',
                  detail: 'Halves precision to 32 bits internally to save area',
                },
                {
                  id: 'b',
                  label: 'Booth encodes 2 bits per partial product via {−2,−1,0,+1,+2} needing only shifts; Dadda only places CSAs needed to reach 2,3,4,6,9,13,19,28',
                  detail: 'Same 8 CSA levels for 32 rows, but minimum Full/Half Adder count',
                },
                {
                  id: 'c',
                  label: 'Booth runs a fast 3A pre-adder; Dadda eliminates the final Carry-Propagate Adder',
                  detail: 'Outputs redundant Sum/Carry directly to architectural registers',
                },
                {
                  id: 'd',
                  label: 'Booth doubles clock frequency; Dadda reduces 32 rows in 2 levels using 16:2 gates',
                  detail: '16-input XOR gates fit in one CMOS stage',
                },
              ]}
              correctId="b"
              explanation="Radix-4 Modified Booth groups multiplier bits in 2-bit strides with 1-bit overlap, producing 32 exact partial products using only ±1A and ±2A (a 1-bit shift). Dadda’s target height sequence (28 ← 32 at top) avoids unnecessary CSAs in outer bit columns while achieving the exact same 8-level CSA depth as Wallace."
            />
          ),
          notes: (
            <p>
              Real-world CPU/GPU integer and FP mantissa multipliers (from ARM Cortex to NVIDIA Tensor Cores) combine
              Radix-4 Booth recoding with Dadda/4:2-compressor trees and a parallel-prefix (Kogge-Stone / Han-Carlson)
              final CPA.
            </p>
          ),
        },
      ],
    },
  ],
};
