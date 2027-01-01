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
      <text x="206" y="45" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        4 cycles: if LSB Q[0]=1 then A += M; right-shift (C, A, Q)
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
      <text x="612" y="45" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Left-shift (R, Q); trial R − D; if &lt; 0, restore R += D, Q[0]=0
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
      <text x="536" y="167" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Single-Cycle: 1 PLA (Prog. Logic Array) decodes all control bits; T_clk ≥ worst op (LW)
      </text>
      <text x="536" y="182" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Complex ops (64b DIV, REP MOVSB) stall or hand control to an FSM (State Machine) / MSROM!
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
      <text x="408" y="50" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Zero horizontal carry inside tree — O(1) Full Adder (FA) delay/level
      </text>

      {[
        { y: 66, label: 'Level 0: 32 Partial Products → 10 CSAs (3→2)', w: 324, col: 'var(--text)' },
        { y: 98, label: 'Level 1–4: 22 → 15 → 10 → 7 → 5 → 4 → 3 vectors', w: 312, col: 'var(--accent)' },
        { y: 130, label: 'Final CSA Level: 3 vectors → 2 (Sum S, Carry C)', w: 304, col: 'var(--ok)' },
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
      <text x="712" y="50" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Kogge-Stone Carry-Propagate Adder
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
          id: 'arithmetic-datapath-vocab-primer',
          title: 'Motivation & Datapath Vocabulary: Why Multipliers, Dividers & Fixed-Point Exist',
          subtitle: 'Why a single combinational ripple adder cannot multiply or divide, and the core vocabulary behind hardware arithmetic.',
          tag: 'Primer',
          fragments: 2,
          takeaway:
            'Hardware arithmetic reuses simple adders and shifters under explicit control signals — across clock cycles or parallel reduction trees — and chooses Q-format fixed-point or IEEE-754 floating-point to trade dynamic range against silicon area.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Two Motivating Questions Before Any Datapath Trace
                </div>
                <ul className="compact-list">
                  <li>
                    <strong>1. Why can’t a single ripple-carry adder compute 11 × 13 or 13 ÷ 3?</strong> A ripple adder
                    computes one sum <code>A + B</code> in a single wave. Multiplying <code>11 × 13</code> requires
                    creating and summing <em>multiple shifted copies</em> (one per bit of the multiplier), while dividing{' '}
                    <code>13 ÷ 3</code> requires <em>sequential trial subtractions</em> where step <code>i</code>{' '}
                    depends on whether step <code>i − 1</code> went negative!
                  </li>
                  <li>
                    <strong>2. Why do embedded DSPs (Digital Signal Processors) use fixed-point while CPUs use FPUs (Floating-Point Units)?</strong>{' '}
                    An IEEE-754 <code>FPU</code> needs exponent comparators, alignment barrel shifters, and normalizers.
                    Embedded <code>DSP</code>s keep the binary point fixed (<code>Qm.n</code>) so ordinary integer
                    adders/multipliers handle audio and control loops in ~10× less silicon area.
                  </li>
                </ul>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.55rem' }}>
                {[
                  {
                    term: 'Multiplicand (M) & Multiplier (Q)',
                    tone: 'var(--accent)',
                    desc: 'In M × Q, Multiplicand M is the number being scaled, and Multiplier Q is inspected bit-by-bit from LSB (Least Significant Bit, rightmost) to MSB (Most Significant Bit, leftmost) to decide which shifted copies of M to add.',
                  },
                  {
                    term: 'Partial Product & Accumulator (A)',
                    tone: 'var(--ok)',
                    desc: 'A Partial Product is one shifted copy of M (or 0) selected by a bit of Q. The Accumulator A is the register holding the running sum of partial products across cycles.',
                  },
                  {
                    term: 'Dividend, Divisor, Quotient & Remainder',
                    tone: 'var(--warn)',
                    desc: 'In 13 ÷ 3 = 4 rem 1: Dividend (13) is split up, Divisor (3) is the chunk size, Quotient (4) counts whole chunks, and Remainder (1) is the leftover < Divisor.',
                  },
                  {
                    term: 'Control Signal & Fixed-Point Qm.n',
                    tone: 'var(--purple)',
                    desc: 'Control Signals (ALUSrc, RegWrite, MemWrite) are decoder/FSM (Finite-State Machine) wires steering MUXes (Multiplexers). Qm.n stores numbers as StoredInt × 2⁻ⁿ with m integer and n fractional bits.',
                  },
                ].map((card) => (
                  <div key={card.term} className="panel-box" style={{ minWidth: 0, borderTop: `3px solid ${card.tone}` }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: card.tone }}>
                      {card.term}
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>{card.desc}</p>
                  </div>
                ))}
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Tiny Hand-Traceable 4-Bit Example: 3 × 5 = 0011₂ × 0101₂ = 15 (1111₂)
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', lineHeight: 1.55, color: 'var(--text)' }}>
                    <div>Multiplicand M = 0011₂ (3), Multiplier Q = 0101₂ (5 = 1·2⁰ + 0·2¹ + 1·2² + 0·2³)</div>
                    <div>• q₀ (LSB) = 1 → Partial Product 0 = 0011₂ × 2⁰ = 0000_0011₂ (3)</div>
                    <div>• q₁       = 0 → Partial Product 1 = 0000₂ × 2¹ = 0000_0000₂ (0)</div>
                    <div>• q₂       = 1 → Partial Product 2 = 0011₂ × 2² = 0000_1100₂ (12)</div>
                    <div>• q₃ (MSB) = 0 → Partial Product 3 = 0000₂ × 2³ = 0000_0000₂ (0)</div>
                    <div style={{ color: 'var(--ok)', fontWeight: 700, marginTop: '0.2rem' }}>
                      Sum in Accumulator = 0011₂ + 1100₂ = 1111₂ = 15₁₀ (exact!)
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    Road Map Ahead: From Iterative Loops to Parallel Trees &amp; Microcode
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Next, we turn that paper-and-pencil trace into real 4-bit shift registers (<code>11 × 13</code> and{' '}
                    <code>13 ÷ 3</code>), see how opcodes drive control signals, and then eliminate multi-cycle loops in
                    multipliers using Carry-Save Adders (<code>CSA</code>) and Booth trees.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Chapter 2! Before diving into cycle-by-cycle register diagrams, pause on the two central
                questions in the top box. First: a single ripple-carry adder from Chapter 1 only adds two numbers once.
                Multiplication requires generating and adding one shifted partial product per bit of the multiplier, and
                division requires trying a subtraction, checking its sign bit, and only then deciding the next bit — so
                neither fits in a single plain adder.
              </p>
              <p>
                Walk through the four vocabulary cards in plain English: in <code>M × Q</code>, <strong>M</strong>{' '}
                (Multiplicand) is the value being scaled, while <strong>Q</strong> (Multiplier) acts as a bit-mask read
                from <strong>LSB</strong> (Least Significant Bit, bit 0 on the right) to <strong>MSB</strong> (Most
                Significant Bit, leftmost bit). Each <code>1</code> bit in <code>Q</code> emits a shifted{' '}
                <strong>Partial Product</strong> added into the running <strong>Accumulator (A)</strong>.
              </p>
              <p>
                Verify the worked <code>3 × 5</code> box line by line: <code>5 = 0101₂</code> has <code>1</code>s only
                at bit <code>q₀</code> (weight 1) and bit <code>q₂</code> (weight 4). Shifting <code>0011₂</code> left
                by 2 gives <code>1100₂</code> (12), and <code>3 + 12 = 15</code> (<code>1111₂</code>). Notice also how
                fixed-point <code>Qm.n</code> simply treats integers as scaled by <code>2⁻ⁿ</code>, letting cheap{' '}
                <code>DSP</code> integer adders process fractional audio/sensor samples without expensive floating-point
                alignment shifters.
              </p>
            </>
          ),
        },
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
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '0 0.25rem' }} className="mono">
                Legend: <strong>M</strong> = Multiplicand · <strong>Q[0]</strong> = LSB (Least Significant Bit) ·{' '}
                <strong>Q_MSB</strong> = MSB (Most Significant Bit) · <strong>A</strong> = Accumulator ·{' '}
                <strong>R</strong> = Remainder · <strong>D</strong> = Divisor
              </div>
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
                Walk through the two side-by-side datapaths in the diagram above. On the <strong>left (Shift-and-Add
                Multiplier for 11 × 13 = 143)</strong>, silicon reuses a single 4-bit adder and a combined 9-bit shift
                register <code>[Carry | Upper A | Lower Q]</code>, initialized with <code>A = 0000</code> and{' '}
                <code>Q = 1101₂ (13)</code>. In each of the 4 clock cycles, hardware checks the <strong>LSB</strong>{' '}
                (Least Significant Bit) <code>Q[0]</code>: if <code>Q[0] = 1</code>, it adds Multiplicand{' '}
                <code>M = 1011₂ (11)</code> into <code>A</code>; then it right-shifts the entire <code>[C | A | Q]</code>{' '}
                register by 1 bit. Right-shifting <code>A</code> is equivalent to left-shifting the next partial product,
                so after 4 cycles the 8-bit result <code>[0 | 1000 | 1111] = 143</code> sits neatly in <code>(A, Q)</code>!
              </p>
              <p>
                Now contrast the <strong>right side (Restoring Divider for 13 ÷ 3)</strong> and step through the{' '}
                <code>StateTrace</code> table below it. Starting with <code>R = 0000</code> and <code>Q = 1101</code>,
                each cycle left-shifts <code>(R, Q)</code> so the next dividend bit <code>Q_MSB</code> enters{' '}
                <code>R</code>, then performs a trial subtraction <code>R − D</code> (<code>D = 0011₂</code>). In Cycle
                1, <code>1 − 3 = −2 &lt; 0</code>, so hardware must <em>restore</em> <code>R</code> back to{' '}
                <code>0001</code> and write quotient bit <code>Q[0] = 0</code>. In Cycle 2, shifting brings down the
                next <code>1</code> to form <code>R = 0011 (3)</code>; <code>3 − 3 = 0 ≥ 0</code> succeeds, keeping{' '}
                <code>R = 0000</code> and setting <code>Q[0] = 1</code>. Cycles 3 and 4 fail and restore, ending at{' '}
                <code>Q = 0100₂ (4)</code> and <code>R = 0001₂ (1)</code>. Because Cycle 2 cannot start until Cycle 1’s
                sign bit decides whether to restore <code>R</code>, division is inherently sequential!
              </p>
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
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '0 0.25rem' }} className="mono">
                Legend: <strong>MUX</strong> = Multiplexer · <strong>ALU</strong> = Arithmetic Logic Unit ·{' '}
                <strong>PLA</strong> = Programmable Logic Array · <strong>FSM</strong> = Finite-State Machine ·{' '}
                <strong>MSROM</strong> = Microcode Sequencer Read-Only Memory
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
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
                <Fragment index={2} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderLeft: '3px solid var(--warn)' }}>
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
                Follow the signals from left to right in the diagram above. On the left, the purple{' '}
                <strong>Combinational Control Unit</strong> (implemented as a small <strong>PLA</strong>, Programmable
                Logic Array, of AND/OR gates) reads only the 7-bit <code>Instr[6:0]</code> opcode and emits all six
                control wires simultaneously in one combinational wave: <code>RegWrite</code> (enables writing destination
                register <code>rd</code>), <code>ALUSrc</code> (selects register vs. immediate on the <strong>ALU</strong>{' '}
                input <strong>MUX</strong>), <code>MemRead/MemWrite</code> (gates Data Memory), <code>MemtoReg</code>{' '}
                (drives the Write-Back <code>WB MUX</code>), <code>Branch</code>, and the 2-bit <code>ALUOp</code> bus.
              </p>
              <p>
                Now trace each row of the <strong>RISC-V Control Signal Truth Table</strong>: for an{' '}
                <code>R-type</code> instruction (like <code>ADD</code>), <code>ALUSrc=0</code> reads two registers,{' '}
                <code>Mem2Reg=0</code> routes the ALU output to <code>rd</code>, <code>RegWr=1</code> writes it, and{' '}
                <code>ALUOp=10</code> tells the local ALU Control decoder to inspect <code>funct3/funct7</code>. For{' '}
                <code>LD</code> (load), <code>ALUSrc=1</code> adds the immediate offset (<code>ALUOp=00</code> = add),{' '}
                <code>MemRd=1</code> reads memory, and <code>Mem2Reg=1</code> writes memory data to <code>rd</code>.
                For <code>SD</code> (store) and <code>BEQ</code> (branch), <code>RegWr=0</code>, so <code>Mem2Reg=X</code>{' '}
                (“don’t-care”), letting logic synthesis shrink the PLA gates.
              </p>
              <Callout kind="invariant" title="Two-Level Decoding & Multi-Cycle Motivation">
                Splitting Main Control (opcode → 2-bit <code>ALUOp</code>) from ALU Control (<code>ALUOp + funct</code>)
                keeps the decoder tiny, but single-cycle clocking forces <code>T_clk</code> to match the slowest
                instruction. Multi-cycle arithmetic like 64-bit division therefore moves control into a stateful{' '}
                <strong>FSM</strong> or <strong>MSROM</strong>.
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
                  wordWidthLabel="16-bit formats · ULP = Unit in the Last Place"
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
                      description: 'IEEE-754 Half Precision: dynamic range 6×10⁻⁸ to 65,504, but ULP grows proportionally with |x|.',
                      hardwareEffect: 'Requires barrel alignment shifter + normalizer + GRS rounder per op.',
                    },
                    {
                      id: 'bf16',
                      bits: 'BF16 (1|8|7)',
                      name: '8b Exp + 7b Mant',
                      value: 'FP32 Range',
                      widthWeight: 2.2,
                      tone: 'purple',
                      description: 'Brain Float 16: same 8-bit exponent as FP32 (~3.4×10³⁸) with 7-bit mantissa (~0.8% relative step).',
                      hardwareEffect: 'Small 8×8 mantissa multiplier fits huge systolic arrays (TPU / Tensor Cores).',
                    },
                  ]}
                />
              </Fragment>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1} style={{ minWidth: 0 }}>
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
                <Fragment index={2} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">IEEE-754 Floating-Point Contract</div>
                    <MathFormula tex="\text{ULP}(x) = 2^{\lfloor \log_2 |x| \rfloor - (p-1)}" display />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.3rem 0 0' }}>
                      <strong>Precision vs. Range:</strong> FP32 (32-bit float, <code>p=24</code> significand bits) keeps
                      ~7 decimal digits across <code>10⁻³⁸</code> to <code>10³⁸</code>, but{' '}
                      <code>(1e8 + 1.0) - 1e8 == 0.0</code> because at <code>10⁸</code>, <code>ULP = 8.0</code> swallows{' '}
                      <code>1.0</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Explore the interactive <code>BitField</code> above by clicking each segment to compare how 16 bits are
                budgeted across three formats. In <strong>Q1.15 fixed-point</strong>, bit 15 is the two’s-complement sign
                bit (weight <code>−1.0</code>) and bits <code>14:0</code> are 15 fractional bits. Every representable
                number is separated by the exact same step size — one <strong>ULP</strong> (Unit in the Last Place) of{' '}
                <code>2⁻¹⁵ ≈ 3.05 × 10⁻⁵</code> — across the entire <code>[−1.0, +1.0)</code> range. In contrast,{' '}
                <strong>FP16</strong> (1 sign, 5 exponent, 10 mantissa) and <strong>BF16</strong> (1 sign, 8 exponent,
                7 mantissa) spend bits on an exponent so values can span orders of magnitude, at the cost of a step size
                that grows with <code>|x|</code>.
              </p>
              <p>
                Now compare the two formulas at the bottom. Under the <strong>Fixed-Point Qm.n Contract</strong>,{' '}
                <code>ULP(x) = 2⁻ⁿ</code> is constant: in the worked <code>Q4.4</code> example, integer{' '}
                <code>0010_1100₂ = 44</code> simply means <code>44 × 2⁻⁴ = 2.75</code>, so adding two <code>Q4.4</code>{' '}
                values is a plain 8-bit integer <code>ADD</code> burning ~10× less silicon than an IEEE-754 adder. Under
                the <strong>IEEE-754 Contract</strong>, <code>ULP(x)</code> scales as{' '}
                <code>2^(⌊log₂|x|⌋ − (p−1))</code>: for <code>FP32</code> (<code>p = 24</code>), near{' '}
                <code>10⁸ ≈ 2²⁶.⁵</code>, <code>ULP = 2^(26 − 23) = 8.0</code>, so adding <code>1.0</code> rounds back
                to <code>10⁸</code> and <code>(1e8 + 1.0) − 1e8</code> silently vanishes to <code>0.0</code>!
              </p>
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
            <>
              <p>
                Pause to predict your answer before clicking. For the first half of the question, write out the
                explicit scaling algebra of two <code>Q1.23</code> operands in a Finite Impulse Response (<code>FIR</code>)
                filter: <code>(A_int × 2⁻²³) × (B_int × 2⁻²³) = (A_int × B_int) × 2⁻⁴⁶</code>. That 48-bit integer
                product therefore has 46 fractional bits and 2 integer/sign bits (<code>Q2.46</code> — the extra sign
                bit handles the edge case <code>(−1.0) × (−1.0) = +1.0</code>). To store the sample back into a{' '}
                <code>Q1.23</code> buffer, hardware shifts right by 23 bits (<code>&gt;&gt; 23</code>) with optional
                rounding and saturation.
              </p>
              <p>
                For the second half, recall why multiplication and division differ fundamentally in silicon: every
                partial product of <code>A × B</code> is fixed at cycle 0, whereas quotient bit <code>q_i</code> in
                division cannot be determined until the sign of <code>R_{'{i−1}'} − D</code> is known — forcing an
                iterative multi-cycle recurrence rather than a parallel reduction tree.
              </p>
            </>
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
                title="Proof: Carry-Save Adder (CSA 3:2) Reduction Depth vs. Carry-Propagate Adder (CPA)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Naive Array Multiplier Carry Penalty',
                    tex: 'T_{\\text{array}}(N) = \\Theta(N \\cdot t_{\\text{FA}}) + T_{\\text{CPA}}(N) \\approx \\Theta(N)',
                    note: 'Propagating carries horizontally at every row forces each row to wait for bit 0→N−1 carry ripples (or N separate Carry-Lookahead Adders, CLAs).',
                  },
                  {
                    label: '3:2 Carry-Save Invariant (Zero Horizontal Carry)',
                    tex: 'X + Y + Z = S + 2C, \\quad S_i = X_i \\oplus Y_i \\oplus Z_i, \\quad C_{i+1} = (X_i Y_i) + (Y_i Z_i) + (X_i Z_i)',
                    note: 'Every bit column i computes Sum S_i and Carry C_{i+1} completely in parallel using ONE Full Adder (FA) — constant O(1) delay independent of N!',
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
                  Inside the <strong>CSA</strong> (Carry-Save Adder) tree, the running total is kept as <em>two</em>{' '}
                  numbers <code>(S, C)</code> rather than one canonical binary integer. Because addition is associative
                  and carries only step one column left per level, no long carry chain ever executes until the single
                  final <strong>CPA</strong> (Carry-Propagate Adder)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step <code>Derivation</code> above to see how hardware eliminates the{' '}
                <code>O(N)</code> bottleneck of sequential multiplication. In Step 1, a naive array multiplier builds a
                grid of adders that finishes each row before handing a result to the next row, scaling as{' '}
                <code>Θ(N)</code> Full Adder (<code>FA</code>) delays.
              </p>
              <p>
                Step 2 introduces the core trick: a <strong>3:2 Carry-Save Adder (CSA)</strong> takes three{' '}
                <code>N</code>-bit operands <code>(X, Y, Z)</code> and outputs two <code>N</code>-bit vectors — a
                column-wise sum <code>S</code> and a shifted carry vector <code>2C</code> — using one independent{' '}
                <code>FA</code> per column with zero horizontal wiring between adjacent bits. Every CSA layer therefore
                runs in <code>O(1)</code> gate delay regardless of whether the word is 8-bit or 512-bit!
              </p>
              <p>
                Step 3 shows the geometric compression: each layer replaces 3 rows with 2 (<code>k → ⌈2k/3⌉</code>), so 64
                partial products collapse to just 2 rows <code>(S, C)</code> in 10 levels. Step 4 executes only{' '}
                <strong>one</strong> fast logarithmic <strong>Carry-Propagate Adder (CPA)</strong> (such as a Kogge-Stone
                prefix tree) at the very bottom to produce the final canonical binary product in <code>Θ(log N)</code>{' '}
                total time.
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
                <Fragment index={1} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title">Why Radix-4 Booth Stops at ±2A (Not Radix-8 ±3A)</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Multiples of A:</strong> <code>±1A</code> is a wire/XOR invert; <code>±2A</code> is just
                        a 1-bit hardwired left shift!
                      </li>
                      <li>
                        <strong>Why Radix-8 Is Rare:</strong> Radix-8 recodes 4 bits (cutting rows to <code>N/3</code>)
                        but needs <code>±3A = 2A + A</code>, requiring a slow pre-add <code>CPA</code> (Carry-Propagate
                        Adder) before partial products even start!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Wallace Tree vs. Dadda Tree</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Wallace (1964):</strong> Greedily packs 3:2 <code>CSA</code>s as early as possible at top
                        levels — fast, slightly wider final <code>CPA</code>, more irregular wiring.
                      </li>
                      <li>
                        <strong>Dadda (1965):</strong> Delays compression using only the exact Full Adders (<code>FA</code>s)
                        needed to hit the target height sequence <code>2, 3, 4, 6, 9, 13, 19, 28, 42</code> — identical{' '}
                        <code>CSA</code> depth (8 levels for 32 rows) with <strong>fewer FAs &amp; lower power</strong>!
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
                Trace the three-stage pipeline in the diagram from left to right. Stage 1 (<strong>Radix-4 Booth
                Recoder</strong>) inspects overlapping 3-bit triples <code>(b<sub>2i+1</sub>, b<sub>2i</sub>, b<sub>2i−1</sub>)</code>{' '}
                (starting with implicit <code>b<sub>−1</sub> = 0</code>) in 2-bit strides and maps each triple via the
                recoding table to <code>{'{−2, −1, 0, +1, +2}'}</code>:
              </p>
              <p className="mono">
                d<sub>i</sub> = −2·b<sub>2i+1</sub> + b<sub>2i</sub> + b<sub>2i−1</sub> ∈ {'{'}−2, −1, 0, +1, +2{'}'}
              </p>
              <p>
                Because adjacent triples share the boundary bit <code>b<sub>2i+1</sub></code> (counted as{' '}
                <code>−2·2<sup>2i</sup></code> in group <code>i</code> and <code>+1·2<sup>2(i+1)</sup> = +4·2<sup>2i</sup></code>{' '}
                in group <code>i+1</code>), their sum telescopes identically to the exact two’s-complement multiplier!
                That single step cuts a 64-bit multiply from 64 rows down to 32 rows using only shifts and XOR inversion
                (plus a <code>+1</code> hot-bit in the CSA tree for negative multiples), avoiding Radix-8’s expensive{' '}
                <code>3A</code> pre-adder.
              </p>
              <p>
                Stage 2 compresses those 32 partial products down to 2 vectors <code>(S, C)</code> across 8{' '}
                <code>CSA</code> levels (~16 XOR gate delays) using either a greedy <strong>Wallace</strong> layout or a
                minimal-gate <strong>Dadda</strong> tree. Stage 3 runs one fast <strong>CPA</strong> (Kogge-Stone) to
                compute <code>S + (C ≪ 1)</code>, enabling pipelined 3–4 cycle <code>IMUL</code> (integer multiply) at 1
                multiply per cycle throughput.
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
            <>
              <p>
                Use this interactive lab (Tab 1) to verify Radix-4 Booth recoding on live 8-bit signed integers. Start by
                clicking the <code>-1 × -1</code> preset: in unsigned shift-and-add, <code>11111111₂</code> would add
                eight copies of <code>A</code>, whereas Booth recodes Groups 1, 2, and 3 to <code>0</code> (from{' '}
                <code>111</code> triples) and leaves only Group 0 as <code>−A × 2⁰ = +1</code>!
              </p>
              <p>
                Next, drag the <strong>Multiplicand A</strong> and <strong>Multiplier B</strong> sliders or try{' '}
                <code>-13 × 11</code> and <code>63 × 42</code>. Watch how the four bottom cards display each 3-bit window{' '}
                <code>[b<sub>2i+1</sub>b<sub>2i</sub>b<sub>2i−1</sub>]</code>, its decoded multiple (<code>0, ±A, ±2A</code>),
                and its shifted value, while the right-hand summary panel tracks how 4 partial products reduce through
                just 2 <code>CSA</code> levels (<code>4 → 3 → 2</code>) and 1 final <code>CPA</code> into the exact
                16-bit product.
              </p>
            </>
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
            <>
              <p>
                Read each option carefully against the hardware constraints you just traced. Option <strong>B</strong>{' '}
                captures both mechanisms accurately: Radix-4 Modified Booth groups multiplier bits in 2-bit strides with
                1-bit overlap, producing 32 partial products using only sign-inversion and 1-bit shifts (<code>±1A, ±2A</code>),
                while Dadda places the minimum number of Full/Half Adders needed to step down through the sequence{' '}
                <code>28 → 19 → 13 → 9 → 6 → 4 → 3 → 2</code> in the exact same 8 <code>CSA</code> levels as Wallace.
              </p>
              <p>
                Why are the other options wrong? Option <strong>A</strong> claims Booth drops precision and Dadda uses a
                ripple-carry adder (false — Booth is bit-exact and Dadda uses 3:2 CSAs). Option <strong>C</strong>{' '}
                invents a <code>3A</code> pre-adder (that is Radix-8, not Radix-4) and omits the final CPA. Option{' '}
                <strong>D</strong> invents 16:2 CMOS gates. Modern CPUs and GPUs pair Radix-4 Booth + Dadda/4:2 trees
                with parallel-prefix Kogge-Stone CPAs.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
