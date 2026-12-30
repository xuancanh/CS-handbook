import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { PipelineHazardLab } from './labs/PipelineHazardLab';

function ForwardingHardwareDatapathSvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Hardware datapath showing 3-to-1 ALU forwarding multiplexers, Forwarding Unit, Hazard Detection Unit freezing PC and IF/ID to inject a NOP bubble, and a split-cycle register file"
    >
      <defs>
        <marker id="hwArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="hwArrOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="hwArrTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="hwArrDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Main Datapath Backdrop */}
      <rect x="10" y="8" width="800" height="264" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Top Bypass Arc: EX/MEM -> ALU Muxes (EX→EX) */}
      <path
        d="M 556 54 L 556 26 L 368 26 L 368 58"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.2"
        markerEnd="url(#hwArrOk)"
      />
      <rect x="404" y="15" width="122" height="19" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="465" y="28" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        EX→EX Bypass (10)
      </text>

      {/* Second Bypass Arc: MEM/WB -> ALU Muxes (MEM→EX) */}
      <path
        d="M 718 54 L 718 40 L 382 40 L 382 58"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2.1"
        markerEnd="url(#hwArrTeal)"
      />
      <rect x="572" y="29" width="126" height="19" rx="9" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="635" y="42" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        MEM→EX Bypass (01)
      </text>

      {/* PC Box */}
      <rect x="24" y="72" width="44" height="62" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="46" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">PC</text>
      <text x="46" y="116" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">IF</text>
      <line x1="68" y1="103" x2="96" y2="103" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#hwArr)" />

      {/* IF/ID Latch */}
      <rect x="98" y="60" width="22" height="86" rx="4" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.4" />
      <text x="109" y="103" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)" transform="rotate(-90 109 103)">
        IF/ID
      </text>
      <line x1="120" y1="103" x2="146" y2="103" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#hwArr)" />

      {/* Register File (ID) */}
      <rect x="148" y="66" width="94" height="74" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="195" y="88" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">Register File</text>
      <text x="195" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">Read Rs1, Rs2</text>
      <text x="195" y="119" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">ID (2nd ½ cycle)</text>
      <line x1="242" y1="103" x2="268" y2="103" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#hwArr)" />

      {/* ID/EX Latch */}
      <rect x="270" y="60" width="22" height="86" rx="4" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="1.4" />
      <text x="281" y="103" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)" transform="rotate(-90 281 103)">
        ID/EX
      </text>

      {/* Wires from ID/EX to Mux A and Mux B */}
      <line x1="292" y1="84" x2="344" y2="84" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#hwArr)" />
      <line x1="292" y1="122" x2="344" y2="122" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#hwArr)" />
      <text x="318" y="79" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">00: RF</text>
      <text x="318" y="117" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">00: RF</text>

      {/* Two 3-to-1 ALU Input Muxes */}
      <rect x="346" y="60" width="46" height="38" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="369" y="77" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">3:1</text>
      <text x="369" y="90" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">Mux A</text>

      <rect x="346" y="106" width="46" height="38" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="369" y="123" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">3:1</text>
      <text x="369" y="136" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">Mux B</text>

      <line x1="392" y1="79" x2="424" y2="90" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#hwArr)" />
      <line x1="392" y1="125" x2="424" y2="114" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#hwArr)" />

      {/* ALU (EX) */}
      <rect x="426" y="68" width="90" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="471" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">ALU</text>
      <text x="471" y="112" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">EX Stage</text>
      <text x="471" y="126" textAnchor="middle" fontSize="8" fill="var(--text-muted)">(+ Store Mux)</text>
      <line x1="516" y1="103" x2="542" y2="103" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#hwArr)" />

      {/* EX/MEM Latch */}
      <rect x="544" y="60" width="24" height="86" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="556" y="103" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)" transform="rotate(-90 556 103)">
        EX/MEM
      </text>
      <line x1="568" y1="103" x2="596" y2="103" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#hwArr)" />

      {/* Data RAM (MEM) */}
      <rect x="598" y="68" width="80" height="70" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="638" y="96" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">Data RAM</text>
      <text x="638" y="112" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">MEM Stage</text>
      <text x="638" y="126" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">LD / ST</text>
      <line x1="678" y1="103" x2="704" y2="103" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#hwArr)" />

      {/* MEM/WB Latch */}
      <rect x="706" y="60" width="24" height="86" rx="4" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="718" y="103" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)" transform="rotate(-90 718 103)">
        MEM/WB
      </text>
      <line x1="730" y1="103" x2="758" y2="103" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#hwArr)" />

      {/* WB Box */}
      <rect x="760" y="76" width="38" height="54" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="779" y="100" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">WB</text>
      <text x="779" y="116" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">1st ½</text>

      {/* Bottom Left: Hazard Detection Unit */}
      <rect x="24" y="176" width="268" height="82" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="158" y="194" textAnchor="middle" fontSize="10.3" fontWeight="700" fill="var(--danger)">
        Hazard Detection Unit (Load-Use Interlock)
      </text>
      <text x="158" y="211" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        if ID/EX.MemRead == 1 &amp;&amp; ID/EX.Rd == IF/ID.Rs:
      </text>
      <text x="158" y="227" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        1. Freeze PC &amp; IF/ID (PCWrite=0, IF/IDWrite=0)
      </text>
      <text x="158" y="242" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        2. Mux 0s into ID/EX ctrl → injects 1 NOP bubble
      </text>

      {/* Red Stall Arrows up to PC, IF/ID, ID/EX */}
      <path d="M 46 176 L 46 138" fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#hwArrDanger)" />
      <path d="M 109 176 L 109 150" fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#hwArrDanger)" />
      <path d="M 281 176 L 281 150" fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#hwArrDanger)" />

      {/* Bottom Center: Forwarding Unit */}
      <rect x="308" y="176" width="264" height="82" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="440" y="194" textAnchor="middle" fontSize="10.3" fontWeight="700" fill="var(--ok)">
        Forwarding Unit (Drives Mux A &amp; B)
      </text>
      <text x="440" y="211" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Compares EX/MEM.Rd &amp; MEM/WB.Rd vs ID/EX.Rs1/2
      </text>
      <text x="440" y="227" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Checks RegWrite==1 &amp;&amp; Rd ≠ R0 (zero register!)
      </text>
      <text x="440" y="242" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Priority: EX/MEM (newer) overrides MEM/WB
      </text>

      {/* Green control wire from Forwarding Unit up to Mux B */}
      <path d="M 369 176 L 369 148" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#hwArrOk)" />

      {/* Bottom Right: Split-Cycle RF Mini Timing Inset */}
      <rect x="588" y="176" width="210" height="82" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="693" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Split-Cycle Register File (1 Tick)
      </text>
      <rect x="602" y="204" width="90" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="647" y="220" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1st ½: WB Write
      </text>
      <rect x="694" y="204" width="90" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="739" y="220" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2nd ½: ID Read
      </text>
      <text x="693" y="245" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Zero WB/ID conflict — consumer sees fresh Rd!
      </text>
    </svg>
  );
}

function ControlHazardFlushSvg() {
  const rows = [
    {
      id: 'I0',
      asm: 'BEQ R1, R2, Target',
      cells: [
        { c: 0, label: 'IF', tone: 'accent' },
        { c: 1, label: 'ID', tone: 'purple' },
        { c: 2, label: 'EX: TAKEN!', tone: 'danger' },
        { c: 3, label: 'MEM', tone: 'teal' },
        { c: 4, label: 'WB', tone: 'muted' },
      ],
    },
    {
      id: 'I1',
      asm: 'ADD R3, R4, R5 (PC+4)',
      cells: [
        { c: 1, label: 'IF', tone: 'warn' },
        { c: 2, label: 'ID', tone: 'warn' },
        { c: 3, label: 'FLUSH (NOP)', tone: 'flush' },
      ],
    },
    {
      id: 'I2',
      asm: 'SUB R6, R7, R8 (PC+8)',
      cells: [
        { c: 2, label: 'IF', tone: 'warn' },
        { c: 3, label: 'FLUSH (NOP)', tone: 'flush' },
      ],
    },
    {
      id: 'I3',
      asm: 'Target: LD R9, [R10]',
      cells: [
        { c: 3, label: 'IF', tone: 'ok' },
        { c: 4, label: 'ID', tone: 'ok' },
        { c: 5, label: 'EX', tone: 'ok' },
        { c: 6, label: 'MEM', tone: 'ok' },
        { c: 7, label: 'WB', tone: 'ok' },
      ],
    },
  ];

  const toneStyle = (tone: string) => {
    switch (tone) {
      case 'accent': return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
      case 'purple': return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
      case 'teal': return { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' };
      case 'warn': return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
      case 'danger': return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
      case 'flush': return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)', dash: '4 2' };
      case 'ok': return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
      default: return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' };
    }
  };

  const gridX = 216;
  const colW = 73;
  const rowH = 31;
  const startY = 38;

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Control hazard space-time diagram showing BEQ resolving as taken in EX at cycle 3 and flushing two wrong-path instructions fetched in cycles 2 and 3"
    >
      <defs>
        <marker id="brArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="8" y="6" width="804" height="186" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="20" y="25" fontSize="11" fontWeight="700" fill="var(--text)">
        Predict-Not-Taken (Branch Resolves in EX): Taken Branch Flushes 2 Wrong-Path Fetches!
      </text>

      {/* Cycle Headers */}
      {Array.from({ length: 8 }, (_, c) => (
        <text
          key={c}
          x={gridX + c * colW + (colW - 5) / 2}
          y="25"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={c === 2 ? 'var(--danger)' : c === 3 ? 'var(--ok)' : 'var(--text-muted)'}
        >
          C{c + 1}
        </text>
      ))}

      {/* Rows */}
      {rows.map((r, rIdx) => {
        const y = startY + rIdx * rowH;
        return (
          <g key={r.id}>
            <rect x="18" y={y} width="190" height="25" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="26" y={y + 16} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={rIdx === 3 ? 'var(--ok)' : rIdx > 0 ? 'var(--danger)' : 'var(--text)'}>
              {r.id}: {r.asm}
            </text>

            {r.cells.map((cell) => {
              const st = toneStyle(cell.tone);
              const x = gridX + cell.c * colW;
              return (
                <g key={cell.c}>
                  <rect
                    x={x}
                    y={y}
                    width={colW - 5}
                    height="25"
                    rx="4"
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth={cell.tone === 'danger' || cell.tone === 'flush' ? 1.5 : 1.1}
                    strokeDasharray={st.dash}
                  />
                  <text
                    x={x + (colW - 5) / 2}
                    y={y + 16}
                    textAnchor="middle"
                    fontSize={cell.label.length > 6 ? '8.2' : '9.8'}
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={st.text}
                  >
                    {cell.label}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Resolution arrow from I0 EX (end of C3) to I3 IF (start of C4) */}
      <path
        d={`M ${gridX + 2 * colW + (colW - 5)} ${startY + 12} L ${gridX + 3 * colW - 3} ${startY + 12} L ${gridX + 3 * colW - 3} ${startY + 3 * rowH + 12} L ${gridX + 3 * colW + 1} ${startY + 3 * rowH + 12}`}
        fill="none"
        stroke="var(--danger)"
        strokeWidth="1.8"
        markerEnd="url(#brArr)"
      />

      <text x="410" y="180" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        End of C3: BEQ resolves TAKEN → PC jumps to Target (C4) while IF/ID &amp; ID/EX flush I1 &amp; I2 into NOPs (2-cycle penalty)
      </text>
    </svg>
  );
}

function TwoBitPredictorSvg() {
  const states = [
    { x: 12, code: '00', name: 'Strong NT', fill: 'var(--danger-soft)', stroke: 'var(--danger)' },
    { x: 102, code: '01', name: 'Weak NT', fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    { x: 192, code: '10', name: 'Weak T', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    { x: 282, code: '11', name: 'Strong T', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  ];
  return (
    <svg
      viewBox="0 0 370 78"
      style={{ width: '100%', height: 'auto', display: 'block', margin: '0.35rem 0' }}
      role="img"
      aria-label="2-bit saturating branch predictor state machine transitioning between Strongly Not-Taken, Weakly Not-Taken, Weakly Taken, and Strongly Taken"
    >
      {states.map((s, idx) => (
        <g key={s.code}>
          <rect x={s.x} y="20" width="76" height="38" rx="6" fill={s.fill} stroke={s.stroke} strokeWidth="1.4" />
          <text x={s.x + 38} y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={s.stroke}>
            {s.code}
          </text>
          <text x={s.x + 38} y="50" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--text)">
            {s.name}
          </text>
          {idx < 3 && (
            <>
              <text x={s.x + 89} y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">→T</text>
              <text x={s.x + 89} y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">←NT</text>
            </>
          )}
        </g>
      ))}
      <text x="185" y="13" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
        2-Bit Saturating Counter (Hysteresis: 1 loop exit doesn’t flip Strong T → NT!)
      </text>
      <text x="185" y="72" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Predict Not-Taken (00, 01)  |  Predict Taken (10, 11)
      </text>
    </svg>
  );
}

export const hazardsAndForwardingTopic: Topic = {
  id: 'hazards-and-forwarding',
  number: '3.2',
  title: 'Structural, Data & Control Hazards',
  summary:
    'The three classes of pipeline hazards (Structural, Data RAW/WAR/WAW, Control), hardware forwarding muxes and interlock stalls, an interactive 5-stage forwarding simulator, compiler scheduling, Control Hazards & branchless mitigation, and Linux perf observability.',
  status: 'ready',
  sections: [
    {
      id: 'hazards-forwarding-scheduling',
      number: '3.2.1',
      title: 'Hazard Taxonomy, Forwarding Hardware, Load-Use Stalls & Compiler Scheduling',
      depth: 'mechanism',
      summary:
        'How hardware resolves resource conflicts and true data dependencies using split memories, 3-to-1 forwarding muxes, and interlock stalls — and where software instruction scheduling takes over.',
      prerequisites: ['Section 3.1.1 (Classic 5-Stage Pipeline)'],
      terms: [
        'structural hazard',
        'data hazard',
        'control hazard',
        'RAW',
        'WAR',
        'WAW',
        'forwarding',
        'bypassing',
        'multiplexer',
        'load-use hazard',
        'pipeline bubble',
        'instruction scheduling',
        'pointer aliasing',
      ],
      slides: [
        {
          id: 'hazard-taxonomy',
          title: 'The Three Pipeline Hazard Classes: Structural, Data & Control',
          subtitle:
            'Whenever an instruction cannot advance to its next stage on the next clock tick without corrupting program semantics, the pipeline hits a hazard.',
          tag: 'Taxonomy',
          fragments: 2,
          takeaway:
            'In our in-order 5-stage pipeline, RAW is the only true data hazard — WAR and WAW are name dependencies that only manifest when writes/reads reorder.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title">1. Structural Hazards</div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0 0 0.35rem' }}>
                      <strong>Resource conflict:</strong> Two instructions need the same hardware unit simultaneously.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      <li><strong>RAM Port:</strong> Fixed via split Harvard I/D caches.</li>
                      <li><strong>Register File:</strong> Fixed via split-cycle write/read.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title">2. Data Hazards (RAW / WAR / WAW)</div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0 0 0.35rem' }}>
                      <strong>Operand conflict:</strong> Overlapping instructions touch the same register.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      <li><strong>RAW (True):</strong> Producer → consumer dataflow.</li>
                      <li><strong>WAR / WAW (Name):</strong> Only in OoO cores (Ch. 5).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title">3. Control Hazards (Branches)</div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0 0 0.35rem' }}>
                      <strong>PC uncertainty:</strong> Next PC is unknown until branch resolves in <code>ID</code>/<code>EX</code>.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      <li>Stalling wastes 1–2 cycles per branch (3.2.2).</li>
                      <li>CPUs speculate &amp; flush wrong-path fetches.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              {/* Crisp Data Dependency Table */}
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', overflowX: 'auto' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Data Dependency Classification (Older I1 → Younger I2)
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.3rem 0.45rem' }}>Type</th>
                      <th style={{ padding: '0.3rem 0.45rem' }}>Kind</th>
                      <th style={{ padding: '0.3rem 0.45rem' }}>Example</th>
                      <th style={{ padding: '0.3rem 0.45rem' }}>In 5-Stage In-Order?</th>
                      <th style={{ padding: '0.3rem 0.45rem' }}>Remedy</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700, color: 'var(--danger)' }}>RAW</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>True data flow</td>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem' }}>I1: ADD R1,… → I2: SUB …, R1</td>
                      <td style={{ padding: '0.3rem 0.45rem', fontWeight: 600, color: 'var(--danger)' }}>Yes</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>EX/MEM→EX forwarding + Load-Use stall</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700, color: 'var(--warn)' }}>WAR</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>Anti (name)</td>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem' }}>I1: SUB …, R1 → I2: ADD R1,…</td>
                      <td style={{ padding: '0.3rem 0.45rem', color: 'var(--ok)' }}>No (reads ID, writes WB)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>Register renaming (Ch. 5 OoO)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700, color: 'var(--purple)' }}>WAW</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>Output (name)</td>
                      <td className="mono" style={{ padding: '0.3rem 0.45rem' }}>I1: ADD R1,… → I2: SUB R1,…</td>
                      <td style={{ padding: '0.3rem 0.45rem', color: 'var(--ok)' }}>No (in-order WB commit)</td>
                      <td style={{ padding: '0.3rem 0.45rem' }}>Register renaming (Ch. 5 OoO)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          terms: ['Structural hazard', 'RAW', 'WAR', 'WAW', 'Von Neumann vs Harvard', 'split-cycle RF', 'Control hazard', 'Out-of-Order (OoO)'],
          notes: (
            <>
              <p>
                A critical Graduate-level distinction separates <strong>true data dependencies (RAW)</strong>{' '}
                from <strong>name dependencies (WAR and WAW)</strong>:
              </p>
              <ul>
                <li>
                  <strong>RAW (Read-After-Write)</strong> reflects actual information flowing from producer to
                  consumer. Even an infinitely large register file cannot remove a RAW dependency — the consumer
                  physically cannot compute its output until the producer’s bits exist! Hardware mitigates RAW via{' '}
                  <strong>forwarding (bypassing)</strong>: wiring freshly computed results straight from{' '}
                  <code>EX/MEM</code> or <code>MEM/WB</code> back into the next instruction’s <code>EX</code> stage
                  without waiting for <code>WB</code>.
                </li>
                <li>
                  <strong>WAR (Write-After-Read)</strong> and <strong>WAW (Write-After-Write)</strong> carry{' '}
                  <em>zero</em> data between the two instructions — they only collide because the ISA forced both
                  instructions to reuse the same architectural register name (e.g., <code>R1</code>). In our
                  uniform 5-stage in-order pipeline, every instruction reads in <code>ID</code> (stage 2) and
                  writes in <code>WB</code> (stage 5), so WAR and WAW can never invert. The moment a CPU
                  introduces variable-latency execution (like a 20-cycle divider requiring a{' '}
                  <strong>multi-cycle stall interlock</strong>) or <strong>Out-of-Order (OoO)</strong> execution
                  (Chapter 5), WAR and WAW immediately become live hazards that hardware eliminates via{' '}
                  <strong>register renaming</strong>.
                </li>
              </ul>
              <Callout kind="invariant" title="Von Neumann vs. Harvard: Solving Structural Hazards by Design">
                Chapter 1 introduced the classic <strong>Von Neumann architecture</strong>, where instructions and
                data share one unified RAM address space. In a pipelined core, a single RAM port would stall every
                time <code>IF</code> (fetching an instruction) overlaps with <code>MEM</code> (loading/storing
                data). Modern CPUs keep Von Neumann’s unified programmer view while implementing a{' '}
                <strong>modified Harvard</strong> front end inside the chip — separate L1 Instruction and Data
                cache ports (Chapter 6) — plus a <strong>2-read, 1-write split-cycle register file</strong>{' '}
                (writing in the first half-cycle and reading in the second half-cycle) so <code>WB</code> and{' '}
                <code>ID</code> share registers on the exact same cycle without conflict.
              </Callout>
            </>
          ),
        },
        {
          id: 'forwarding-muxes-and-interlock-hardware',
          title: 'How Forwarding Muxes, Interlock Stalls & Split-Cycle RF Work in Hardware',
          subtitle:
            'Before stepping into the simulator, inspect the actual hardware wires: 3-to-1 ALU multiplexers, the Forwarding Unit, the Load-Use Hazard Detection Unit, and half-cycle register reads.',
          tag: 'Hardware Datapath',
          takeaway:
            'Forwarding is simply extra bypass wires feeding 3-to-1 ALU multiplexers; when data does not exist yet (Load-Use), the Hazard Detection Unit freezes PC/IF-ID and zeroes ID/EX into a NOP bubble.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ForwardingHardwareDatapathSvg />
              <div className="lab-banner">
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Hardware Shorthand Used Ahead:</strong> A <strong>mux (multiplexer)</strong> is a
                  selector switch choosing 1 of 3 inputs; a <strong>NOP</strong> (No-Operation bubble) is an
                  instruction whose write-enables (<code className="mono">RegWrite=0, MemWrite=0</code>) are forced
                  to 0; and <code className="mono">&lt;Latch&gt;.&lt;Field&gt;</code> (e.g.,{' '}
                  <code className="mono">ID/EX.MemRead</code>) reads that saved control/register field directly
                  from that pipeline register.
                </div>
              </div>
            </div>
          ),
          terms: ['multiplexer', 'Forwarding Unit', 'Hazard Detection Unit', 'NOP bubble', 'EX→EX', 'MEM→EX', 'Rd != R0', 'split-cycle RF'],
          notes: (
            <>
              <p>
                Every puzzle in the interactive simulator on the next slide maps directly to three tiny blocks of
                combinational logic added around our 5-stage datapath:
              </p>
              <ol>
                <li>
                  <strong>3-to-1 ALU Input Multiplexers (<code>Mux A</code>, <code>Mux B</code>) + Store-Data Mux:</strong>{' '}
                  Normally, the ALU reads operands latched from the Register File in <code>ID/EX</code> (select{' '}
                  <code>00</code>). Forwarding adds two bypass wires straight into each mux: one from{' '}
                  <code>EX/MEM</code> (<code>10</code>, holding the previous ALU result) and one from{' '}
                  <code>MEM/WB</code> (<code>01</code>, holding a loaded memory word or two-cycle-old ALU result).
                  A matching <strong>store-data mux</strong> forwards fresh register values into a Store (
                  <code>ST</code>) instruction’s data operand in <code>EX</code> so <code>ST</code> never writes a
                  stale value to RAM.
                </li>
                <li>
                  <strong>Forwarding Unit:</strong> Every cycle, it compares the destination register{' '}
                  <code>Rd</code> sitting in <code>EX/MEM</code> and <code>MEM/WB</code> against the source
                  registers <code>Rs1</code>/<code>Rs2</code> of the instruction currently in <code>ID/EX</code>.
                  It also verifies two safety guards: <code>RegWrite == 1</code> (the older instruction actually
                  writes a register — e.g., Stores and Branches do not!) and <strong><code>Rd != R0</code></strong>{' '}
                  (in RISC ISAs like MIPS/RISC-V, register <code>R0</code>/<code>x0</code> is hardwired to zero, so
                  an instruction targeting <code>R0</code> must never forward a non-zero ALU output!).
                </li>
                <li>
                  <strong>Hazard Detection Unit (Load-Use Interlock):</strong> If the instruction currently in{' '}
                  <code>EX</code> is a Load (<code>ID/EX.MemRead == 1</code>) and its destination matches a source
                  of the instruction sitting in <code>ID</code> (<code>IF/ID.Rs1</code> or <code>IF/ID.Rs2</code>),
                  no wire can forward the loaded word yet because RAM hasn’t been read! Hardware pulls two levers:
                  it freezes <code>PC</code> and <code>IF/ID</code> (so the dependent instruction stays in{' '}
                  <code>ID</code> and the next instruction stays held in <code>IF</code>) while zeroing{' '}
                  <code>ID/EX</code>’s control bits to inject one harmless <strong>NOP bubble</strong>.
                </li>
              </ol>
              <Callout kind="invariant" title="Window Cycles vs. Steady-State CPI (Preview for the Lab)">
                In the simulator next, a 4-instruction sequence with 1 Load-Use stall takes{' '}
                <strong>9 total window cycles</strong> (<code>4 fill/drain + 4 insts + 1 stall</code>), yet reports
                a <strong>Steady-State CPI of 1.25</strong> (<code>1 + 1 stall / 4 insts</code>). That is because
                the 4-cycle fill/drain cost is paid only once at startup/shutdown, so in a real million-iteration
                loop each instruction costs only <code>1 + stalls/inst</code> cycles!
              </Callout>
            </>
          ),
        },
        {
          id: 'interactive-pipeline-hazard-lab',
          title: 'Interactive 5-Stage Pipeline & Forwarding Simulator',
          subtitle:
            'Toggle Forwarding (EX→EX / MEM→EX) ON vs. OFF and step cycle-by-cycle to watch NOP bubbles collapse from 6 down to 1.',
          tag: 'Flagship Interactive Lab',
          takeaway:
            'EX→EX and MEM→EX bypass paths cut ALU→ALU RAW stalls to 0 cycles, leaving only the unavoidable 1-cycle Load-Use bubble.',
          visual: <PipelineHazardLab />,
          terms: ['EX→EX forwarding', 'MEM→EX forwarding', 'Hazard Detection Unit', 'Load-Use bubble', 'NOP', 'CPI'],
          notes: (
            <>
              <p>
                Walk through both modes in the simulator above on the sequence{' '}
                <code>LD R1, [R2]; ADD R3, R1, R4; SUB R5, R3, R6; ST [R7], R5</code>:
              </p>
              <ol>
                <li>
                  <strong>Start with Forwarding OFF (14 cycles, 6 NOP bubbles, steady-state CPI = 2.50):</strong>{' '}
                  Notice that <em>every</em> dependent instruction stalls for 2 cycles in <code>ID</code>{' '}
                  (C3–C4 for <code>I1</code>, C6–C7 for <code>I2</code>, C9–C10 for <code>I3</code>) waiting for
                  its producer to reach <code>WB</code>. Why 2 stalls instead of 3? Look at cycles{' '}
                  <strong>C5, C8, and C11</strong>: the split-cycle Register File lets the producer write in the
                  first half of the cycle while the consumer reads the updated register in the second half!
                </li>
                <li>
                  <strong>Switch to Forwarding ON (9 cycles, 1 NOP bubble, steady-state CPI = 1.25):</strong>
                  <ul>
                    <li>
                      <strong>C3–C4 (Load-Use Stall):</strong> Even with forwarding enabled, <code>I0 (LD)</code>{' '}
                      does not produce <code>R1</code> until the end of <code>MEM</code> (C4). The{' '}
                      <strong>Hazard Detection Unit</strong> freezes <code>PC</code> and <code>IF/ID</code> and
                      injects 1 <code>NOP</code> bubble into <code>ID/EX</code>.
                    </li>
                    <li>
                      <strong>C5 (<code>MEM→EX</code> bypass):</strong> Loaded <code>R1</code> forwards directly
                      from <code>MEM/WB</code> into <code>I1</code>’s ALU input A while <code>I0</code> writes{' '}
                      <code>R1</code> to the register file in parallel.
                    </li>
                    <li>
                      <strong>C6 &amp; C7 (<code>EX→EX</code> bypass, 0 stalls!):</strong> <code>I1</code>’s{' '}
                      <code>R3</code> and <code>I2</code>’s <code>R5</code> are already ready at the end of{' '}
                      <code>EX</code>, latched in <code>EX/MEM</code>, and routed straight back to the next
                      instruction’s <code>EX</code> mux with zero bubbles!
                    </li>
                  </ul>
                </li>
              </ol>
              <Callout kind="invariant" title="Forwarding Priority Rule (Double Data Hazard & R0 Guard)">
                What if <em>both</em> <code>EX/MEM</code> and <code>MEM/WB</code> write to the same register
                (e.g., <code>ADD R1, R1, R2; ADD R1, R1, R3; ADD R1, R1, R4</code>)? The Forwarding Unit MUST
                prioritize <strong><code>EX/MEM</code> over <code>MEM/WB</code></strong>, because{' '}
                <code>EX/MEM</code> holds the <em>younger</em> (more recent) instruction’s value in program
                order! It also checks <code>Rd != R0</code> so writes to a hardwired-zero register (like RISC-V{' '}
                <code>x0</code>) never forward garbage:{' '}
                <code>MEM/WB.RegWrite &amp;&amp; MEM/WB.Rd != R0 &amp;&amp; MEM/WB.Rd == ID/EX.Rs &amp;&amp; !(EX/MEM.RegWrite &amp;&amp; EX/MEM.Rd != R0 &amp;&amp; EX/MEM.Rd == ID/EX.Rs)</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'load-use-and-compiler-scheduling',
          title: 'Why Load-Use Cannot Forward Backward in Time — And Compiler Instruction Scheduling',
          subtitle:
            'Hardware forwarding obeys causality: you cannot send a loaded word backward from end of C4 to start of C4. Production compilers fill that hardware-interlocked stall window with independent work.',
          tag: 'Compiler + Hardware Co-Design',
          fragments: 1,
          takeaway:
            'Static compiler list scheduling and loop unrolling hide unavoidable Load-Use bubbles for free — unless pointer aliasing blocks load hoisting.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title">Unscheduled Assembly (2 Load-Use Bubbles · CPI = 1.25)</div>
                    <pre
                      className="mono"
                      style={{
                        margin: 0,
                        padding: '0.6rem 0.7rem',
                        background: 'var(--bg-code)',
                        borderRadius: '6px',
                        fontSize: '0.76rem',
                        lineHeight: 1.55,
                        overflowX: 'auto',
                        color: 'var(--text)',
                      }}
                    >
{`LD  R1, [R10 + 0]   ; load b
LD  R2, [R10 + 8]   ; load c
  ;; [1-CYCLE STALL: Load-Use on R2!]
ADD R3, R1, R2      ; a = b + c
ST  [R10 + 16], R3  ; store a
LD  R4, [R10 + 24]  ; load e
LD  R5, [R10 + 32]  ; load f
  ;; [1-CYCLE STALL: Load-Use on R5!]
SUB R6, R4, R5      ; d = e - f
ST  [R10 + 40], R6  ; store d`}
                    </pre>
                    <div style={{ marginTop: '0.45rem', fontSize: '0.78rem', color: 'var(--danger)' }}>
                      8 instructions + 2 hardware NOP stalls = <strong>10 steady-state cycles</strong>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title">Compiler-Scheduled Assembly (0 Bubbles · CPI = 1.00!)</div>
                    <pre
                      className="mono"
                      style={{
                        margin: 0,
                        padding: '0.6rem 0.7rem',
                        background: 'var(--bg-code)',
                        borderRadius: '6px',
                        fontSize: '0.76rem',
                        lineHeight: 1.55,
                        overflowX: 'auto',
                        color: 'var(--text)',
                      }}
                    >
{`LD  R1, [R10 + 0]   ; load b
LD  R2, [R10 + 8]   ; load c
LD  R4, [R10 + 24]  ; <-- hoisted! Fills R2 stall window
ADD R3, R1, R2      ; 0 stalls! R1 from RF, R2 via MEM→EX
LD  R5, [R10 + 32]  ; load f
ST  [R10 + 16], R3  ; <-- fills R5 stall window (MEM→EX R3)
SUB R6, R4, R5      ; 0 stalls! R4 from RF, R5 via MEM→EX
ST  [R10 + 40], R6  ; store d (EX→EX R6)`}
                    </pre>
                    <div style={{ marginTop: '0.45rem', fontSize: '0.78rem', color: 'var(--ok)' }}>
                      8 instructions + 0 hardware stalls = <strong>8 steady-state cycles (+25% faster!)</strong>
                    </div>
                  </div>
                </Fragment>
              </div>

              <div className="lab-banner">
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Causality Geometry:</strong> An ALU result is produced at the <em>end of EX</em>{' '}
                  (vertical arrow into the next instruction’s <em>start of EX</em> — 0 cycles lost). A Load
                  result only emerges at the <em>end of MEM</em> — reaching the immediately following
                  instruction’s <em>start of EX</em> would require an arrow going <strong>backward in time</strong>!
                </div>
              </div>
            </div>
          ),
          terms: ['Load-Use delay slot', 'list scheduling', 'LLVM MachineScheduler', 'loop unrolling', 'restrict', 'pointer aliasing'],
          notes: (
            <>
              <p>
                Hardware forwarding can bridge any <em>vertical</em> or <em>forward-sloping</em> arrow in a
                space-time diagram, never a <em>backward-sloping</em> one. Because <code>LD</code> completes
                memory lookup at the end of stage 4 (<code>MEM</code>) while a dependent <code>ADD</code> needs
                its operand at the start of stage 3 (<code>EX</code>), a back-to-back <code>LD → ALU</code> pair
                fundamentally requires at least <strong>1 cycle of separation</strong>.
              </p>
              <p>
                Real-world optimizing compilers (LLVM’s <code>MachineScheduler</code>, GCC’s{' '}
                <code>sched1</code>/<code>sched2</code>) construct a <strong>Directed Acyclic Graph (DAG)</strong>{' '}
                of all true (RAW), anti (WAR), and output (WAW) dependencies inside each{' '}
                <strong>basic block</strong> (a straight-line sequence of instructions with a single entry point and
                single exit, containing no internal branches), annotate every edge with the target CPU’s exact
                pipeline latency (from a machine model), and run <strong>list scheduling</strong> to interleave
                independent instructions into the <strong>hardware-interlocked load-use stall window</strong>{' '}
                (often informally called a load-delay shadow — note that unlike early MIPS-I’s architecturally
                exposed load-delay slot, modern pipelines automatically stall if the slot isn’t filled).
              </p>
              <h4>Loop Unrolling &amp; Software Pipelining in Tight Loops</h4>
              <p>
                What if a tiny inner loop body has no independent instructions to move into the load-use stall
                window? Compilers apply <strong>loop unrolling</strong> (replicating the loop body 4× with
                distinct registers) or <strong>software pipelining</strong> (loading iteration{' '}
                <MathFormula tex="i+1" /> while computing iteration <MathFormula tex="i" /> and storing iteration{' '}
                <MathFormula tex="i-1" />). This eliminates Load-Use bubbles AND amortizes loop-branch control
                hazards — at the trade-off of higher <strong>register pressure</strong> (running out of
                architectural registers and having to spill temporaries back to stack RAM) and larger code size.
              </p>
              <Callout kind="pitfall" title="Pointer Aliasing Silently Kills Compiler Scheduling">
                Notice in the right-hand code above that the compiler hoisted <code>LD R4, [R10 + 24]</code>{' '}
                <em>above</em> <code>ST [R10 + 16], R3</code>! Because both used constant offsets from the same
                base register <code>R10</code>, the compiler proved <code>+24 ≠ +16</code>. When C/C++ passes
                two pointers <code>double *out, double *in</code>, the compiler must conservatively assume{' '}
                <code>out</code> and <code>in</code> might overlap in RAM — forbidding load hoisting past stores
                and trapping the CPU in Load-Use stalls! Adding C99 <code>restrict</code> (or Rust’s{' '}
                <code>&amp;mut</code> / <code>&amp;</code> exclusivity guarantee, which LLVM emits as{' '}
                <code>noalias</code> — IR metadata proving two pointers never point to overlapping memory!) unlocks
                aggressive hardware-friendly scheduling.
              </Callout>
            </>
          ),
        },
        {
          id: 'hazards-check-question',
          title: 'Retrieval Check: Forwarding Priority & Load-Use Stall Counting',
          subtitle:
            'Trace exact cycle timing on a tricky sequence combining ALU→LD, LD→SUB, and a register overwrite.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario={`5-stage pipeline with EX→EX & MEM→EX forwarding + split-cycle RF:\nI0: ADD R1, R2, R3\nI1: LD  R1, [R1 + 0]\nI2: SUB R4, R1, R5\nI3: ADD R6, R4, R1`}
              prompt="How many hardware NOP bubbles are inserted across this 4-instruction sequence, and which forwarding path delivers R1 to I2 (SUB)?"
              options={[
                {
                  id: 'a',
                  label: '0 NOP bubbles; I2 gets R1 via EX→EX forwarding from I1',
                  detail: 'Assumes LD produces its loaded word at the end of EX',
                },
                {
                  id: 'b',
                  label: '1 NOP bubble; I2 gets R1 via MEM→EX forwarding from I1',
                  detail: 'I0→I1 forwards EX→EX (0 stalls); I1→I2 incurs 1 Load-Use bubble then MEM→EX bypass; I2→I3 forwards EX→EX (0 stalls)',
                },
                {
                  id: 'c',
                  label: '2 NOP bubbles; I0→I1 stalls 1 cycle and I1→I2 stalls 1 cycle',
                  detail: 'Assumes address base register R1 cannot be forwarded into LD’s EX stage',
                },
                {
                  id: 'd',
                  label: '1 NOP bubble; I2 reads R1 from the Register File written by I0',
                  detail: 'Misses that I1 overwrites R1 with the loaded value',
                },
              ]}
              correctId="b"
              explanation="Let’s trace every RAW edge: (1) I0 (ADD) produces R1 at end of EX (C3) and forwards EX→EX directly into I1 (LD)’s address calculation in EX (C4) — 0 stalls! (2) I1 (LD) overwrites R1 only at the end of MEM (C5), so I2 (SUB) MUST stall 1 cycle (Load-Use bubble in C5) and then receives the newly loaded R1 via MEM→EX forwarding in C6! (3) I3 (ADD) enters EX in C7: it gets R4 from I2 via EX→EX forwarding and reads the already-written I1 value of R1 from the Register File (I1 wrote WB in C6) — 0 stalls! Total: exactly 1 NOP bubble."
            />
          ),
          terms: ['EX→EX', 'MEM→EX', 'Load-Use', 'address forwarding', 'register overwrite'],
          notes: (
            <p>
              Notice how <strong>pointer chasing</strong> (<code>LD R1, [R1 + 0]</code> after computing{' '}
              <code>R1</code>) uses <code>EX→EX</code> forwarding seamlessly for the base address in{' '}
              <code>EX</code>, whereas the <em>consumer</em> of the loaded value (<code>I2: SUB</code>) must
              always wait 1 cycle for <code>MEM</code> to finish before taking <code>MEM→EX</code> forwarding.
              In real CPUs with multi-cycle caches (Chapter 6: ~4 cycles for L1d hit, ~200+ cycles for DRAM
              miss!), a back-to-back pointer chase stalls for the <em>entire</em> memory latency!
            </p>
          ),
        },
      ],
    },
    {
      id: 'control-hazards-and-observability',
      number: '3.2.2',
      title: 'Control Hazards, Branch Prediction Preview & Production perf Observability',
      depth: 'mechanism',
      summary:
        'Why conditional branches stall or flush the front end, exact branch CPI penalty math, dynamic branch prediction & branchless CMOV mitigation, and diagnosing pipeline stalls on live Linux servers with perf stat.',
      prerequisites: ['Section 3.2.1 (Hazard Taxonomy & Forwarding)'],
      terms: [
        'control hazard',
        'branch resolution',
        'pipeline flush',
        'predict-not-taken',
        'branch delay slot',
        '2-bit saturating counter',
        'BTB',
        'CMOV',
        'Spectre',
        'perf stat',
        'Top-Down Microarchitecture Analysis',
      ],
      slides: [
        {
          id: 'control-hazards-branch-flush-cpi',
          title: 'Control Hazards: Branch Resolution, Pipeline Flushes & CPI Cost',
          subtitle:
            'Every clock tick IF must choose the next PC — yet a conditional branch does not know whether it is taken (or its target address) until ID or EX.',
          tag: 'Control Hazards',
          takeaway:
            'Under Predict-Not-Taken with EX-stage resolution, every taken branch flushes 2 wrong-path instructions — costing +0.24 CPI on a typical 20%-branch workload!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ControlHazardFlushSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.6rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>Static Hardware Options</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <li>
                      <strong>Freeze / Stall IF:</strong> Pause fetch until <code>EX</code> resolves → wastes{' '}
                      <strong>2 cycles on every branch</strong> (taken or not).
                    </li>
                    <li>
                      <strong>Predict-Not-Taken (above):</strong> Keep fetching <code>PC+4, PC+8</code>; 0 cost
                      if not taken, <strong>2-cycle flush</strong> if taken.
                    </li>
                    <li>
                      <strong>Move Compare + Adder to ID:</strong> Dedicated equality comparator in <code>ID</code>{' '}
                      cuts taken flush from <strong>2 → 1 cycle</strong> (at cost of extra ID-stage forwarding).
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.6rem 0.75rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>Worked CPI Penalty Calculation</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Typical integer code: <strong>20%</strong> of instructions are branches, <strong>60%</strong>{' '}
                    are taken (loops jump backward!), with a <strong>2-cycle EX flush</strong>:
                  </div>
                  <div style={{ margin: '0.35rem 0', textAlign: 'center' }}>
                    <MathFormula tex="\Delta\text{CPI}_{\text{branch}} = 0.20 \times 0.60 \times 2 = +0.24\text{ CPI}" />
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--danger)', fontWeight: 600 }}>
                    CPI jumps 1.00 → 1.24 (a 24% slowdown from branches alone — and on a 15-stage core, 0.20 × 0.60 × 15 = +1.80 CPI!).
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['Control hazard', 'BEQ', 'Predict-Not-Taken', 'pipeline flush', 'branch penalty', 'CPI'],
          notes: (
            <>
              <p>
                Unlike Data Hazards (which can often be wired around via forwarding), <strong>Control Hazards</strong>{' '}
                strike the very front of the pipeline (<code>IF</code>). On Cycle 2, <code>IF</code> has to fetch
                an instruction <em>before</em> <code>I0: BEQ R1, R2, Target</code> has even finished decoding in{' '}
                <code>ID</code>!
              </p>
              <p>
                Under <strong>Predict-Not-Taken</strong> with standard EX-stage branch resolution:
              </p>
              <ul>
                <li>
                  Hardware optimistically fetches <code>I1 (PC+4)</code> in C2 and <code>I2 (PC+8)</code> in C3.
                  Neither instruction has modified registers or memory yet (both are still in <code>IF</code>/
                  <code>ID</code>!).
                </li>
                <li>
                  If <code>R1 != R2</code> (not taken), the guess succeeded — <strong>0 cycles lost</strong>!
                </li>
                <li>
                  If <code>R1 == R2</code> (taken), the ALU flags the branch as taken at the end of C3: hardware
                  redirects <code>PC = Target</code> for C4 and zeroes out <code>IF/ID</code> and{' '}
                  <code>ID/EX</code> so wrong-path <code>I1</code> and <code>I2</code> turn into harmless{' '}
                  <code>NOP</code> bubbles — paying a <strong>2-cycle flush penalty</strong>.
                </li>
              </ul>
              <Callout kind="invariant" title="Why Moving Branch Compare to ID Isn’t Free">
                Classic 5-stage RISC cores often add a fast dedicated XOR-equality comparator and target adder
                inside <code>ID</code> so branches resolve at the end of C2 (shrinking the taken penalty from 2
                cycles down to 1). The catch? Because <code>BEQ</code> now reads and compares <code>R1, R2</code>{' '}
                one stage earlier, an immediately preceding <code>ADD R1, ...</code> now needs an extra{' '}
                <code>EX→ID</code> stall (1 cycle) and a preceding <code>LD R1, ...</code> stalls for 2 cycles!
                On modern 15-stage CPUs, branches resolve deep in execution — making accurate{' '}
                <strong>dynamic branch prediction</strong> mandatory.
              </Callout>
            </>
          ),
        },
        {
          id: 'branch-prediction-preview-and-branchless',
          title: 'Mitigating Control Hazards: Branch Prediction Preview & Branchless Code',
          subtitle:
            'Hardware hits >97% prediction accuracy dynamically (Ch. 4), legacy delay slots failed, and Staff engineers convert random branches into branchless CMOV.',
          tag: 'Hardware + Software Co-Design',
          fragments: 2,
          takeaway:
            'Dynamic predictors crush loop branches (>97% accurate), while branchless CMOV/bitmasks convert unpredictable 50/50 branches from ~15-cycle flushes into 1-cycle data flow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title">1. Dynamic Prediction (Ch. 4 Preview)</div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: '0 0 0.2rem' }}>
                      A <strong>BTB</strong> caches targets in <code>IF</code>; a <strong>2-bit saturating counter</strong> tracks branch bias:
                    </p>
                    <TwoBitPredictorSvg />
                    <div style={{ fontSize: '0.75rem', color: 'var(--ok)', fontWeight: 600 }}>
                      15-stage @ 95% acc: <strong>+0.15 CPI</strong> (vs. +1.80 static).
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title">2. Why Delay Slots Died</div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: '0 0 0.35rem' }}>
                      1980s ISAs (MIPS/SPARC) ran 1 instruction after every branch unconditionally, but exposed slots broke on modern cores:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      <li>Hardcodes 1-cycle depth; useless on wide/deep pipes.</li>
                      <li>Complicates precise exceptions; dropped in <strong>ARM64 &amp; RISC-V</strong>.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title">3. Branchless Code &amp; CMOV</div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: '0 0 0.3rem' }}>
                      Random 50/50 data breaks predictors — replace control flow with data flow:
                    </p>
                    <pre
                      className="mono"
                      style={{
                        margin: '0 0 0.3rem',
                        padding: '0.4rem 0.5rem',
                        background: 'var(--bg-code)',
                        borderRadius: '5px',
                        fontSize: '0.71rem',
                        lineHeight: 1.45,
                        color: 'var(--text)',
                      }}
                    >
{`// Branchy (~15-cyc flush on 50% miss):
if (x > thresh) sum += x;

// Branchless (CMP + CMOV: 0 flushes):
sum += (x > thresh) ? x : 0;`}
                    </pre>
                    <div style={{ fontSize: '0.74rem', color: 'var(--accent)', fontWeight: 600 }}>
                      3–5× faster on unpredictable inputs (filters, partitioning).
                    </div>
                  </div>
                </Fragment>
              </div>

              <div className="lab-banner lab-banner--danger">
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                  <strong style={{ color: 'var(--danger)' }}>Security Bridge (Spectre — Ch. 4):</strong>{' '}
                  Flushes restore <em>architectural</em> state, yet transient loads still populate L1/L2 caches — leaving the timing footprint exploited by <strong>Spectre</strong>.
                </div>
              </div>
            </div>
          ),
          terms: ['BTB', '2-bit saturating counter', 'branch delay slot', 'CMOV', 'branchless programming', 'Spectre'],
          notes: (
            <>
              <p>
                Why a <strong>2-bit</strong> counter instead of a 1-bit “last outcome” bit? Consider an inner loop
                iterating 10 times: a 1-bit predictor mispredicts <em>twice</em> per loop invocation (once on loop
                exit when it flips to Not-Taken, and again on the very first iteration of the next call!). A 2-bit
                saturating counter (<code>11 Strong Taken → 10 Weak Taken</code> on exit) absorbs a single loop
                exit without flipping its prediction, cutting loop mispredictions in half. Chapter 4 expands this
                to modern TAGE/perceptron predictors hitting 98–99%+ accuracy.
              </p>
              <p>
                <strong>When to use <code>CMOV</code> (Conditional Move) vs. a branch:</strong> Do <em>not</em>{' '}
                blindly make every <code>if</code> branchless! If a branch is 99% predictable (e.g., an error
                check or sorted array), a branch executes almost for free off the critical dependency path, whereas
                <code>CMOV</code> forces the CPU to compute <em>both</em> sides and creates a data dependency on
                the condition. Use branchless <code>CMOV</code> / SIMD masks when misprediction rates exceed
                ~5–10% (e.g., hash table probes, quicksort partitioning, JSON/UTF-8 scanning).
              </p>
              <Callout kind="pitfall" title="Speculative Flushing Protects Architectural State — Not Cache Side Channels">
                When a branch mispredicts, hardware squashes all younger instructions so architectural registers
                and memory look 100% untouched. However, in out-of-order cores (Chapter 5), wrong-path loads can
                still issue to the L1/L2 cache hierarchy (Chapter 6) before the branch resolves. Even after the
                pipeline flush erases the loaded register, the cache line remains warm — enabling{' '}
                <strong>Spectre (CVE-2017-5753)</strong> attackers to leak secret bytes via cache-timing
                measurements.
              </Callout>
            </>
          ),
        },
        {
          id: 'perf-stat-pipeline-observability',
          title: 'Production Reality: Measuring Pipeline Hazards with Linux perf',
          subtitle:
            'Hardware Performance Monitoring Units (PMU) expose live pipeline stalls, IPC, and branch mispredictions directly from production Linux services.',
          tag: 'Staff+ Production Lens',
          fragments: 1,
          takeaway:
            'Do not guess whether a hot loop is Load-Use stalled or branch-mispredicting — run perf stat to read the silicon’s own IPC, branch-misses, and backend stall counters (with full OoO Top-Down TMA in Ch. 10).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem', background: 'var(--bg-code)' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Live Linux PMU Telemetry: <code className="mono">perf stat -e cycles,instructions,branches,branch-misses,stalled-cycles-backend ./order_matcher</code>
                </div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    fontSize: '0.74rem',
                    lineHeight: 1.55,
                    overflowX: 'auto',
                    color: 'var(--text)',
                  }}
                >
{` Performance counter stats for './order_matcher':

   4,812,440,190  cycles                  #  3.62 GHz
   3,465,112,800  instructions            #  0.72 insn per cycle (IPC < 1.0 → stalled!)
     642,108,310  branches                #  18.5% of all instructions
      48,158,120  branch-misses           #  7.50% of all branches   <-- CONTROL HAZARD ALERT!
   2,190,400,110  stalled-cycles-backend  #  45.5% backend cycles idle <-- DATA / LOAD-USE STALLS!`}
                </pre>
              </div>

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.6rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>High branch-misses (&gt;2–5%)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Cause:</strong> Unpredictable control hazards flushing the front end.<br />
                      <strong>Fix:</strong> Inspect via <code className="mono">perf record -e branch-misses</code>;
                      rewrite hot <code>if</code> with branchless <code>CMOV</code> or sort input (Ch. 4).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.6rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>High stalled-cycles-backend</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Cause:</strong> Load-Use / cache-miss stalls or serial RAW latency chains.<br />
                      <strong>Fix:</strong> Unroll with multiple accumulators (3.1), add C99 <code>restrict</code>{' '}
                      (3.2.1), flatten pointer chasing (Ch. 6).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.6rem 0.75rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>Healthy IPC &amp; Deep Triage (Ch. 10)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Meaning:</strong> Low stalls and clean instruction retirement.<br />
                      <strong>Next step:</strong> On wide OoO cores, decompose exact pipeline slots via{' '}
                      <code>perf stat --topdown</code> (Top-Down TMA, Ch. 10).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['perf stat', 'IPC', 'branch-misses', 'stalled-cycles-backend', 'PMU'],
          notes: (
            <>
              <p>
                Every textbook concept in Chapter 3 corresponds directly to hardware counters inside your production
                server’s <strong>Performance Monitoring Unit (PMU)</strong>. On Linux, a single{' '}
                <code>perf stat</code> command turns pipeline theory into immediate diagnostic action:
              </p>
              <ul>
                <li>
                  <strong><code>IPC</code> (Instructions Per Cycle = <MathFormula tex="1/\text{CPI}" />):</strong>{' '}
                  Measures average retired instructions per clock tick. An <code>IPC</code> well below <code>1.0</code>{' '}
                  on compute-heavy code immediately signals heavy data or control hazards.
                </li>
                <li>
                  <strong><code>branch-misses</code> &amp; <code>stalled-cycles-backend</code>:</strong> Separate{' '}
                  <em>control-hazard flushes</em> from <em>data/load-use backend stalls</em>. Once we cover wide
                  Out-of-Order cores (Chapter 5) and full observability (Chapter 10), we will extend these raw counters
                  into Intel’s 4-bucket <strong>Top-Down Microarchitecture Analysis (<code>--topdown</code>)</strong>.
                </li>
              </ul>
              <Callout kind="production" title="Staff Engineer Triage Rule: Always Measure Before Micro-Optimizing">
                Never hand-unroll loops or rewrite readable <code>if</code> statements into obscure bit-twiddling
                branchless code on intuition! Run <code>perf stat</code> first: if <code>branch-misses</code> are
                under 1–2%, branchless rewrites will likely make your code slower by adding extra instructions and
                data dependencies.
              </Callout>
            </>
          ),
        },
        {
          id: 'control-hazard-observability-check',
          title: 'Retrieval Check: Control Hazard CPI & perf Triage',
          subtitle:
            'Apply the branch flush penalty formula and Linux perf counters to diagnose a pipeline bottleneck.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 5-stage pipeline (base CPI = 1.0, EX-stage branch resolution = 2-cycle taken flush, Predict-Not-Taken) runs a workload where 25% of instructions are branches and 60% of branches are taken. On a real server, `perf stat` shows IPC = 0.68 and 8.5% branch-misses."
              prompt="What is the 5-stage core’s effective CPI, and which mitigation directly addresses the production server’s high `branch-misses`?"
              options={[
                {
                  id: 'a',
                  label: 'CPI = 1.30; add C99 `restrict` so the compiler hoists loads across stores',
                  detail: '`restrict` targets Load-Use data stalls, not unpredictable branch mispredictions',
                },
                {
                  id: 'b',
                  label: 'CPI = 1.30; profile with `perf record -e branch-misses` and convert hot 50/50 branches to CMOV',
                  detail: 'CPI = 1.0 + (0.25 × 0.60 × 2) = 1.30; unpredictable branches require dynamic prediction or branchless CMOV',
                },
                {
                  id: 'c',
                  label: 'CPI = 1.50; add EX→EX forwarding muxes to resolve conditional branches in zero cycles',
                  detail: 'Forwarding resolves ALU data hazards, not taken branch control flushes (0.25 × 0.60 × 2 = 0.30, not 0.50)',
                },
                {
                  id: 'd',
                  label: 'CPI = 1.15; disable the split-cycle register file so WB and ID run in separate cycles',
                  detail: 'Disabling split-cycle RF adds extra data-hazard bubbles and miscalculates 0.25 × 0.60 × 2',
                },
              ]}
              correctId="b"
              explanation="Under Predict-Not-Taken with a 2-cycle taken flush, ΔCPI = 0.25 × 0.60 × 2 = +0.30, giving effective CPI = 1.00 + 0.30 = 1.30. On the production server, 8.5% branch-misses indicates severe control hazards; `perf record -e branch-misses` locates the hot unpredictable branch so you can rewrite it using branchless CMOV or sort the input."
            />
          ),
          terms: ['control hazard', 'CPI', 'perf stat', 'branch-misses', 'CMOV'],
          notes: (
            <p>
              Keep the two hazard families separate during triage: <strong>data hazards</strong> (Load-Use stalls, pointer
              aliasing) show up in <code>stalled-cycles-backend</code> and respond to list scheduling /{' '}
              <code>restrict</code>, whereas <strong>control hazards</strong> show up in <code>branch-misses</code> and
              respond to dynamic predictors (Chapter 4) or branchless <code>CMOV</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
