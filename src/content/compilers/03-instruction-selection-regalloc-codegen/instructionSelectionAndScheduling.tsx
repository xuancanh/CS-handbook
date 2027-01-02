import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

function IselDagTilingSvg() {
  return (
    <svg
      viewBox="0 0 840 316"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Instruction Selection Directed Acyclic Graph tiling comparing naive shift-add-load instructions against a single fused x86-64 scaled-index memory operand for *(base + i*8 + 4)"
    >
      <defs>
        <marker
          id="comp3-isel-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="300"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Worked Example: Lowering *(base + i * 8 + 4) via Expression DAG Tiling
      </text>

      {/* Left panel: Expression DAG */}
      <rect
        x="22"
        y="44"
        width="438"
        height="250"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text x="36" y="64" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        IR EXPRESSION TREE / DAG (BEFORE ISEL)
      </text>

      {/* Large CISC Tile Boundary */}
      <rect
        x="42"
        y="74"
        width="398"
        height="208"
        rx="12"
        fill="var(--ok-soft)"
        fillOpacity="0.45"
        stroke="var(--ok)"
        strokeWidth="1.8"
        strokeDasharray="6 4"
      />
      <text x="56" y="91" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 Fused Tile: mov eax, [rdi + rsi*8 + 4]
      </text>

      {/* Edges in DAG */}
      <line x1="214" y1="128" x2="214" y2="148" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp3-isel-arr)" />
      <line x1="196" y1="178" x2="152" y2="198" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp3-isel-arr)" />
      <line x1="232" y1="178" x2="366" y2="198" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp3-isel-arr)" />
      <line x1="130" y1="226" x2="98" y2="242" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="170" y1="226" x2="264" y2="242" stroke="var(--text-muted)" strokeWidth="1.5" />

      {/* DAG Nodes */}
      <rect x="158" y="102" width="112" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="214" y="119" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Load i32
      </text>

      <rect x="158" y="152" width="112" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="214" y="169" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Add (+4)
      </text>

      <rect x="92" y="200" width="118" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="151" y="217" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Add base+off
      </text>

      <rect x="206" y="244" width="116" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="264" y="261" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Mul(i, 8)
      </text>

      <rect x="54" y="244" width="90" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="99" y="261" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        base (rdi)
      </text>

      <rect x="330" y="200" width="90" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="375" y="217" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        imm +4
      </text>

      {/* Right panel: Naive vs Fused vs LEA */}
      <rect
        x="476"
        y="44"
        width="342"
        height="250"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text x="492" y="64" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        NAIVE 3-TILE VS. FUSED X86-64 TILE
      </text>

      {/* Naive 3-tile sequence */}
      <rect x="490" y="76" width="314" height="90" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="504" y="95" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Naive 3-Tile Cover (3 instrs, 2 temps)
      </text>
      <text x="504" y="114" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        shl  r10, rsi, 3      ; i * 8 -&gt; t1
      </text>
      <text x="504" y="132" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        add  r11, rdi, r10    ; base+t1 -&gt; t2
      </text>
      <text x="504" y="150" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        mov  eax, [r11 + 4]   ; load memory
      </text>

      {/* Optimal 1-tile sequence */}
      <rect x="490" y="176" width="314" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="504" y="195" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Fused Tile (1 instr, 0 extra temps)
      </text>
      <text x="504" y="216" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        mov  eax, [rdi + rsi*8 + 4]
      </text>

      {/* Bonus LEA note */}
      <rect x="490" y="248" width="314" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="504" y="263" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        Need the address without loading memory?
      </text>
      <text x="504" y="276" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        lea  rax, [rdi + rsi*8 + 4]  ; addr only
      </text>
    </svg>
  );
}

function SharedDagAndGreedyTrapSvg() {
  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two panels showing a shared DAG node with out-degree 2 requiring lea or duplication, and a greedy Maximal Munch counterexample where bottom-up BURS DP achieves lower total cost"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="270"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />

      {/* Left Panel: Shared DAG Node */}
      <rect x="22" y="24" width="390" height="238" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="46" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        A. SHARED DAG NODE (OUT-DEGREE 2)
      </text>

      {/* Edges */}
      <line x1="138" y1="88" x2="178" y2="128" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="256" y1="88" x2="216" y2="128" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="197" y1="158" x2="140" y2="190" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="197" y1="158" x2="262" y2="190" stroke="var(--text-muted)" strokeWidth="1.5" />

      {/* Top consumers */}
      <rect x="78" y="62" width="118" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="137" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Load(addr)
      </text>

      <rect x="210" y="62" width="118" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="269" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Add(x, addr)
      </text>

      {/* Shared node */}
      <rect x="122" y="128" width="150" height="30" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="197" y="147" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        addr = base + i*8
      </text>

      {/* Leaves */}
      <rect x="88" y="186" width="96" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="136" y="202" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        base (rdi)
      </text>
      <rect x="218" y="186" width="96" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="266" y="202" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        i*8 (rsi)
      </text>

      {/* Caption box */}
      <rect x="36" y="220" width="362" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="217" y="239" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Fix: lea rcx,[rdi+rsi*8] OR clone addr in both ops
      </text>

      {/* Right Panel: Maximal Munch vs BURS DP Cost */}
      <rect x="428" y="24" width="390" height="238" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="444" y="46" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        B. MAXIMAL MUNCH (GREEDY) VS. BURS DP COST
      </text>

      {/* Greedy Box */}
      <rect x="444" y="64" width="358" height="82" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="458" y="84" fontSize="10.1" fontWeight="700" fill="var(--warn)">
        Greedy Maximal Munch — Total Cost: 5
      </text>
      <text x="458" y="103" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Root tile grabs Add+Load (big, cost 2)
      </text>
      <text x="458" y="119" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Leftover child loses fused scale -&gt; 2 extra
      </text>
      <text x="458" y="135" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        mov/shift instructions (cost 3). Sum = 2 + 3 = 5.
      </text>

      {/* BURS DP Box */}
      <rect x="444" y="158" width="358" height="86" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="458" y="178" fontSize="10.1" fontWeight="700" fill="var(--ok)">
        Optimal BURS Bottom-Up DP — Total Cost: 3
      </text>
      <text x="458" y="197" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Smaller root Load tile (cost 1) lets child
      </text>
      <text x="458" y="213" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        match 1 fused scaled-address tile (cost 2).
      </text>
      <text x="458" y="229" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Sum = 1 + 2 = 3 (globally optimal for trees!).
      </text>
    </svg>
  );
}

function ScheduleGanttSvg() {
  const cols = 13;
  const startX = 190;
  const cellW = 48;
  const rowH = 30;

  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Pipeline Gantt timeline comparing unscheduled order completing in 13 cycles against critical-path list-scheduled order completing in 8 cycles by hiding L1 load latency"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="248"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Single-Issue Latency Timeline: Naive Order (13 Cycles) vs. List-Scheduled (8 Cycles)
      </text>

      {/* Cycle Headers */}
      {Array.from({ length: cols }).map((_, i) => (
        <g key={i}>
          <line
            x1={startX + i * cellW}
            y1={46}
            x2={startX + i * cellW}
            y2={224}
            stroke="var(--border)"
            strokeDasharray="3 3"
          />
          <text
            x={startX + i * cellW + cellW / 2}
            y={58}
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            C{i}
          </text>
        </g>
      ))}

      {/* Section 1: Naive (L1, M, L2, A1, A2) */}
      <text x="24" y="88" fontSize="10" fontWeight="700" fill="var(--warn)">
        Naive Order
      </text>
      <text x="24" y="102" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (C0..C12 = 13 cycles)
      </text>

      {/* L1 at C0..C3 */}
      <rect x={startX + 1} y={70} width={cellW * 4 - 2} height={rowH - 6} rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x={startX + cellW * 2} y={86} textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L1: load (4c)
      </text>

      {/* M at C4..C6 */}
      <rect x={startX + cellW * 4 + 1} y={70} width={cellW * 3 - 2} height={rowH - 6} rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x={startX + cellW * 5.5} y={86} textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        M: imul (3c)
      </text>

      {/* L2 at C7..C10 */}
      <rect x={startX + cellW * 7 + 1} y={70 + rowH} width={cellW * 4 - 2} height={rowH - 6} rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x={startX + cellW * 9} y={86 + rowH} textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L2: load (4c)
      </text>

      {/* A1 at C11 */}
      <rect x={startX + cellW * 11 + 1} y={70 + rowH} width={cellW - 2} height={rowH - 6} rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x={startX + cellW * 11.5} y={86 + rowH} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A1
      </text>

      {/* A2 at C12 */}
      <rect x={startX + cellW * 12 + 1} y={70} width={cellW - 2} height={rowH - 6} rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x={startX + cellW * 12.5} y={86} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A2
      </text>

      <text x={startX + cellW * 3.5} y={86 + rowH} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        L2 waits behind M (no overlap)
      </text>

      {/* Divider */}
      <line x1="24" y1="136" x2="816" y2="136" stroke="var(--border-strong)" strokeWidth="1" />

      {/* Section 2: List-Scheduled */}
      <text x="24" y="166" fontSize="10" fontWeight="700" fill="var(--ok)">
        List-Scheduled
      </text>
      <text x="24" y="180" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (C0..C7 = 8 cycles)
      </text>

      {/* L1 at C0..C3 */}
      <rect x={startX + 1} y={148} width={cellW * 4 - 2} height={rowH - 6} rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x={startX + cellW * 2} y={164} textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L1: load (C0..C3)
      </text>

      {/* M at C4..C6 */}
      <rect x={startX + cellW * 4 + 1} y={148} width={cellW * 3 - 2} height={rowH - 6} rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x={startX + cellW * 5.5} y={164} textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        M: imul (3c)
      </text>

      {/* A2 at C7 */}
      <rect x={startX + cellW * 7 + 1} y={148} width={cellW - 2} height={rowH - 6} rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x={startX + cellW * 7.5} y={164} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A2
      </text>

      {/* L2 at C1..C4 */}
      <rect x={startX + cellW + 1} y={148 + rowH} width={cellW * 4 - 2} height={rowH - 6} rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x={startX + cellW * 3} y={164 + rowH} textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L2: load (C1..C4)
      </text>

      {/* A1 at C5 */}
      <rect x={startX + cellW * 5 + 1} y={148 + rowH} width={cellW - 2} height={rowH - 6} rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x={startX + cellW * 5.5} y={164 + rowH} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A1
      </text>

      {/* Saved 5 cycles annotation */}
      <rect x={startX + cellW * 8 + 2} y={148} width={cellW * 5 - 4} height={rowH * 2 - 6} rx="5" fill="var(--bg-subtle)" stroke="var(--ok)" strokeDasharray="4 3" />
      <text x={startX + cellW * 10.5} y={179} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        5 Cycles Saved!
      </text>

      <text x="24" y="242" fontSize="9.2" fill="var(--text-secondary)">
        Assumes an in-order, 1-issue/cycle core with pipelined loads: issuing L2 at C1 overlaps both 4-cycle loads and tucks A1 inside M&apos;s shadow (13 -&gt; 8 cycles).
      </text>
    </svg>
  );
}

export const instructionSelectionAndSchedulingTopic: Topic = {
  id: 'instruction-selection-and-scheduling',
  number: '7.1',
  title: 'Instruction Selection & Latency Scheduling',
  summary:
    'Map target-independent Static Single Assignment (SSA) Intermediate Representation (IR) onto real Instruction Set Architecture (ISA) patterns using Maximal Munch, Bottom-Up Rewrite System (BURS) Dynamic Programming, LLVM SelectionDAG vs. GlobalISel, and critical-path instruction scheduling.',
  status: 'ready',
  sections: [
    {
      id: 'isel-dag-tiling-and-burs',
      number: '7.1.1',
      title: 'DAG Tiling Intuition, Maximal Munch & BURS DP',
      depth: 'concept',
      summary:
        'Build a zero-lookup foundation for virtual vs. physical registers and addressing modes, see why lowering SSA IR to machine instructions is a minimum-cost DAG covering problem, and contrast greedy Maximal Munch against optimal BURS Dynamic Programming.',
      prerequisites: [
        'Chapter 4 (comp-02-ssa-opt: SSA IR, Dominance & Dataflow Optimizations)',
        'Chapter 5 (comp-08-loop-polyhedral: Loop Transformations & Modulo Scheduling)',
      ],
      terms: [
        'Instruction Selection (ISel)',
        'Directed Acyclic Graph (DAG)',
        'Maximal Munch',
        'Bottom-Up Rewrite System (BURS)',
      ],
      slides: [
        {
          id: 'isel-hardware-and-vocab-primer',
          title: 'Hardware Essentials and Instruction Selection Vocabulary',
          subtitle:
            'Zero-lookup primer on virtual vs. physical registers, load/store vs. memory operands, lea, and every core tree-covering term',
          tag: 'Primer · Zero-Lookup On-Ramp',
          fragments: 2,
          takeaway:
            'The compiler backend turns abstract IR operations over infinite virtual registers into real CPU instructions over finite physical registers—starting with Instruction Selection (ISel).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Hardware Essentials (Inline)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Virtual vs. Physical Registers:</strong> IR uses an unlimited pool of
                        temporary names (<code>v0, v1, …</code>). A real CPU only has a fixed set
                        (for example, 16 integer registers on x86-64 like <code>rax, rbx, rdi</code>).
                      </li>
                      <li>
                        <strong>Load/Store vs. Memory Operand:</strong> RISC CPUs (like ARM64)
                        separate <code>load</code>/<code>store</code> from math. CISC CPUs (like
                        x86-64) can fold address math right inside a memory operand:{' '}
                        <code>mov eax, [rdi + rsi*8 + 4]</code>.
                      </li>
                      <li>
                        <strong><code>lea</code> (Load Effective Address):</strong> Uses the
                        hardware address-calculation unit to compute <code>base + idx*scale + disp</code>{' '}
                        and save the <em>address itself</em> into a register—without touching memory!
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Instruction Selection Matters
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <li>
                        Middle-end IR (Ch 4) is <strong>target-independent</strong>: it does not
                        know whether your CPU has scaled loads, multiply-add, or bit-test ops.
                      </li>
                      <li>
                        Every extra IR node we fuse into one hardware instruction saves code size,
                        decoder bandwidth, <em>and</em> eliminates a temporary virtual register that
                        would otherwise compete for space during Register Allocation.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Core Vocabulary for Section 7.1.1</div>
                  <div className="lab-grid-2" style={{ gap: '0.6rem 1rem' }}>
                    <div style={{ minWidth: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <p style={{ margin: '0 0 0.35rem' }}>
                        <strong>Instruction Selection (ISel):</strong> The compiler pass that maps
                        IR expressions onto concrete machine instructions of the target CPU.
                      </p>
                      <p style={{ margin: '0 0 0.35rem' }}>
                        <strong>Expression Tree / DAG:</strong> A graph of IR operations where
                        edges point to operands. A <em>tree</em> gives each node 1 user; a{' '}
                        <strong>Directed Acyclic Graph (DAG)</strong> lets nodes be shared by 2+ users.
                      </p>
                      <p style={{ margin: 0 }}>
                        <strong>Tree Tile:</strong> A small pattern representing one real CPU
                        instruction (e.g., <code>Load(Add(base, Mul(i, 8)))</code>) plus a{' '}
                        <em>cost</em> (cycles or code size).
                      </p>
                    </div>
                    <div style={{ minWidth: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <p style={{ margin: '0 0 0.35rem' }}>
                        <strong>Maximal Munch (greedy):</strong> Top-down rule that grabs the
                        largest matching tile at the root, then repeats on leftover children.
                      </p>
                      <p style={{ margin: '0 0 0.35rem' }}>
                        <strong>BURS (Bottom-Up Rewrite System):</strong> Dynamic Programming (DP)
                        method that computes the <em>minimum-cost</em> tile cover bottom-up.
                      </p>
                      <p style={{ margin: '0 0 0.35rem' }}>
                        <strong>Shared Node Duplication:</strong> Cloning a shared DAG node into
                        two instructions instead of storing its result in a register.
                      </p>
                      <p style={{ margin: 0 }}>
                        <strong>Phase Ordering:</strong> The circular trade-off between ISel,
                        Instruction Scheduling, and Register Allocation—each affects the others.
                      </p>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to the compiler backend! In Chapters 4–6, the optimizer improved your
                program in an abstract, machine-independent Intermediate Representation (IR). Now,
                in <strong>Chapter 7</strong>, we turn that clean IR into actual bytes that a real
                x86-64 or ARM64 processor can execute.
              </p>
              <p>
                You do not need an external Computer Architecture textbook to read this chapter:
                think of <strong>virtual registers</strong> (<code>v0, v1, …</code>) as unlimited
                scratch sticky notes used before hardware mapping, and{' '}
                <strong>physical registers</strong> (<code>rax, rbx, rdi, rsi, …</code>) as the
                tiny handful of ultra-fast slots built right inside the CPU core.
              </p>
              <p>
                Notice the special role of <strong><code>lea</code></strong> on x86-64: the brackets{' '}
                <code>[rdi + rsi*8 + 4]</code> normally mean &ldquo;compute that address and read
                memory there.&rdquo; With <code>mov</code>, the CPU reads RAM. With{' '}
                <code>lea</code>, the CPU runs the exact same address formula but skips the memory
                read and puts the numeric result straight into <code>rax</code>. Compilers love{' '}
                <code>lea</code> both for pointer math and for fast <code>x * 3</code> or{' '}
                <code>x * 5 + 4</code> integer tricks!
              </p>
              <p>
                Take a moment with the vocabulary box on Fragment 2 before moving forward: every
                slide in Section 7.1.1 builds directly on <strong>tiles</strong>,{' '}
                <strong>trees vs. DAGs</strong>, <strong>Maximal Munch</strong>, and{' '}
                <strong>BURS DP</strong>.
              </p>
            </>
          ),
          terms: ['Instruction Selection (ISel)', 'Directed Acyclic Graph (DAG)'],
        },
        {
          id: 'backend-pipeline-and-isel-intuition',
          title: 'From Target-Independent SSA IR to Machine Instructions',
          subtitle:
            'Why Instruction Selection (ISel) covers expression Directed Acyclic Graphs (DAGs) with ISA tiles before Instruction-Level Parallelism (ILP) scheduling and Register Allocation (RA)',
          tag: 'Concept · Backend Pipeline',
          fragments: 2,
          takeaway:
            'Fusing multiple IR operations into one addressing-mode tile shrinks code size AND eliminates intermediate virtual registers before Register Allocation (RA).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <IselDagTilingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why Tree / DAG Covering?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Target-independent IR breaks <code>*(base + i*8 + 4)</code> into separate{' '}
                      <code>mul</code>, <code>add</code>, and <code>load</code> nodes. Real x86-64
                      CPUs fuse all of them into one memory operand{' '}
                      <code>[base + idx*scale + disp]</code> (where <code>scale</code> is 1, 2, 4,
                      or 8). ISel partitions the DAG into non-overlapping tiles of minimum total cost.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. The Phase-Ordering Triangle
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      ISel, <strong>Instruction Scheduling</strong> (overlapping slow ops for{' '}
                      <strong>Instruction-Level Parallelism, ILP</strong>), and{' '}
                      <strong>Register Allocation (RA)</strong> interact: larger ISel tiles remove
                      live temporaries, while early scheduling stretches live ranges and risks
                      spilling registers to memory.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram from the bottom up on the left side. We want to read a
                32-bit integer at memory address <code>*(base + i * 8 + 4)</code> (for example, an
                integer field 4 bytes inside the <code>i</code>-th 8-byte struct of an array):
              </p>
              <ul>
                <li>
                  <code>base (rdi)</code> holds the array&apos;s starting pointer in register{' '}
                  <code>rdi</code>.
                </li>
                <li>
                  <code>Mul(i, 8)</code> multiplies the loop index <code>i</code> (in{' '}
                  <code>rsi</code>) by 8 bytes (equivalent to shifting left by 3 bits,{' '}
                  <code>shl r10, rsi, 3</code>).
                </li>
                <li>
                  <code>Add base+off</code> adds that byte offset to <code>base</code>.
                </li>
                <li>
                  <code>Add (+4)</code> adds the constant displacement <code>+4</code> bytes.
                </li>
                <li>
                  <code>Load i32</code> reads the 32-bit word from that computed address into{' '}
                  <code>eax</code> (the low 32 bits of <code>rax</code>).
                </li>
              </ul>
              <p>
                Now compare the two orange/green boxes on the right. The{' '}
                <strong>Naive 3-Tile Cover</strong> emits 3 separate instructions and invents two
                throwaway registers (<code>r10</code> and <code>r11</code>). The{' '}
                <strong>Fused x86-64 Tile</strong> matches the entire dashed green boundary with a
                single instruction: <code>mov eax, [rdi + rsi*8 + 4]</code>—zero extra ALU
                instructions and zero throwaway registers!
              </p>
              <Callout kind="invariant" title="Tree vs. DAG Boundary">
                Finding the optimal tile cover for a <em>tree</em> (no shared nodes) takes linear{' '}
                <code>O(N)</code> time using Dynamic Programming. Finding the optimal cover for an
                arbitrary <em>DAG</em> with shared subexpressions is NP-complete, so production
                compilers break shared edges into virtual registers or limit complex pattern fusion
                to single-use nodes.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Textbook Chapter 11 covers Instruction Selection via tree pattern matching and peephole rewriting.',
            },
          ],
          terms: ['Instruction Selection (ISel)', 'Directed Acyclic Graph (DAG)'],
        },
        {
          id: 'maximal-munch-vs-burs-dp',
          title: 'Maximal Munch vs. BURS Dynamic Programming (DP)',
          subtitle:
            'Why greedy top-down Maximal Munch can get trapped in suboptimal covers while Bottom-Up Rewrite Systems (BURS) guarantee minimum-cost trees',
          tag: 'Concept · Optimal Tree Covering',
          fragments: 0,
          takeaway:
            'BURS precomputes minimum-cost bottom-up Dynamic Programming (DP) state transitions at compiler-build time so runtime tree matching runs in O(N) with optimal cost.',
          visual: (
            <Derivation
              title="BURS (Bottom-Up Rewrite System) Dynamic Programming Recurrence"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Greedy Maximal Munch (Top-Down)',
                  tex: '\\text{Munch}(n) = \\arg\\max_{\\text{tile } t \\text{ matches } n} |\\text{nodes}(t)|',
                  note: 'At the root, greedily pick the largest matching tile (most IR nodes) and recurse on uncovered subtrees. Fast O(N), but locally greedy choices at the root can force expensive leaf instructions.',
                },
                {
                  label: '2. Bottom-Up DP Cost Table (Aho–Ganapathi–Tjiang)',
                  tex: 'C(n, nt) = \\min_{r:\\; nt \\to pat(n)} \\left( \\text{cost}(r) + \\sum_{c \\in \\text{leaves}(pat)} C(c, nt_c) \\right)',
                  note: 'For every node n bottom-up and every nonterminal state nt (e.g., reg, disp_addr, imm), compute the exact minimum cumulative cost across all matching rewrite rules r.',
                },
                {
                  label: '3. Chain Rules (Register ↔ Addressing Conversions)',
                  tex: 'C(n, nt) = \\min\\big(C(n, nt),\\; \\text{cost}(nt \\to nt\') + C(n, nt\')\\big)',
                  note: 'Closure over zero-node chain rules (e.g., loading an immediate into a register: reg -> imm at cost 1) lets DP evaluate whether folding or materializing is cheaper.',
                },
                {
                  label: '4. BURS Table Compression (twig / iburg)',
                  tex: '\\text{state}(n) = \\delta\\big(\\text{op}(n),\\; \\text{state}(c_1),\\; \\text{state}(c_2)\\big)',
                  note: 'Because normalized relative costs form finite equivalence classes, BURS compiles all DP transitions into a static automaton table at compiler-build time—giving optimal covering in O(N) at compile time!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Read the four derivation steps in order—every mathematical symbol has a simple,
                concrete meaning:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Maximal Munch):</strong> Start at the top (root) node <code>n</code>.
                  Among all machine tiles <code>t</code> that match at <code>n</code>, pick the one
                  swallowing the most IR nodes (<code>|nodes(t)|</code>). Fast and easy to code,
                  but it never looks ahead to see what leftover pieces remain underneath.
                </li>
                <li>
                  <strong>Step 2 (Bottom-Up DP):</strong> Instead of guessing from the top, work
                  from the leaves upward. Here <code>nt</code> is a <em>nonterminal</em>—a category
                  saying &ldquo;where does this value live?&rdquo; (such as <code>reg</code> for a
                  register, <code>imm</code> for a constant immediate, or <code>addr</code> for a
                  memory-address expression). <code>C(n, nt)</code> stores the lowest total cost to
                  compute subtree <code>n</code> and deliver its result in category <code>nt</code>.
                  Each rule <code>r</code> costs <code>cost(r)</code> plus the precomputed minimum
                  costs <code>C(c, nt_c)</code> of its uncovered child nodes <code>c</code>.
                </li>
                <li>
                  <strong>Step 3 (Chain Rules):</strong> Sometimes converting a value changes its
                  category without consuming an IR node—for example, moving a constant{' '}
                  <code>imm</code> into a register <code>reg</code> via <code>mov reg, imm</code>{' '}
                  at cost 1. Checking chain rules ensures DP compares &ldquo;keep as constant inside
                  an instruction&rdquo; against &ldquo;load into a register first.&rdquo;
                </li>
                <li>
                  <strong>Step 4 (BURS Table Compression):</strong> Running a cost search at every
                  node inside the compiler would still be slightly slow. BURS notices that only{' '}
                  <em>relative</em> cost differences between states matter (subtracting the cheapest
                  state at each node). That leaves finitely many equivalence classes, so the
                  transition function <code>δ</code> can be precompiled into a tiny lookup table
                  when building the compiler itself!
                </li>
              </ul>
              <Callout kind="production" title="Where BURS Lives in Practice">
                Tools like <code>iburg</code> (Fraser, Hanson &amp; Proebsting, 1992) and early{' '}
                <code>JikesRVM</code> backends generate BURS matchers directly from cost-annotated
                tree grammars. LLVM TableGen uses priority-ordered DAG pattern matching with
                explicit <code>AddedComplexity</code> weights to approximate minimum-cost tiling.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Code Generation Using Tree Matching and Dynamic Programming',
              authors: 'Aho, A. V., Ganapathi, M., & Tjiang, S. W. K.',
              venue: 'ACM TOPLAS, 11(4)',
              year: 1989,
              note: 'Foundational bottom-up dynamic programming algorithm for optimal tree-pattern instruction selection.',
            },
            {
              label: 'Engineering a Simple, Efficient Code-Generator Generator',
              authors: 'Fraser, C. W., Hanson, D. R., & Proebsting, T. A.',
              venue: 'ACM LOPLAS, 1(3)',
              year: 1992,
              note: 'Introduces iburg and BURS finite-state cost compression.',
            },
          ],
          terms: ['Maximal Munch', 'Bottom-Up Rewrite System (BURS)'],
        },
        {
          id: 'burs-shared-node-and-phase-ordering',
          title: 'Worked Example: Shared DAG Nodes and Greedy Traps',
          subtitle:
            'When a single subexpression feeds two consumers and why top-down Maximal Munch can lose to bottom-up DP',
          tag: 'Mechanism · Edge Cases',
          fragments: 2,
          takeaway:
            'A selector may only fold a node inside a fused tile if the node has a single use—or if duplicating the arithmetic is intentionally cheaper than materializing a register with lea.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SharedDagAndGreedyTrapSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Materialize (lea) vs. Duplicate</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In Panel A, <code>addr</code> feeds both <code>Load</code> and{' '}
                      <code>Add</code>. Two legal fixes exist: (1) emit{' '}
                      <code>lea rcx, [rdi + rsi*8]</code> once and reuse <code>rcx</code> (zero
                      duplicate work, costs 1 register), or (2){' '}
                      <strong>Shared Node Duplication</strong>—clone the address math inside both
                      instructions (saves 1 register if pressure is high).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Greedy Fails (Panel B)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Top-down Maximal Munch picks the biggest tile at the root first (cost 2),
                      stranding a child shape that needs 3 units of extra shifts/moves (total = 5).
                      Bottom-up BURS checks <em>every</em> subtree cost before committing—picking
                      the smaller root (cost 1) + fused child (cost 2) for total = 3.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Study <strong>Panel A</strong> carefully: the yellow box{' '}
                <code>addr = base + i*8</code> has <em>two</em> arrows entering from above (it is
                shared by <code>Load(addr)</code> and <code>Add(x, addr)</code>). Because it has
                out-degree 2, the IR is a true <strong>DAG</strong>, not a tree. If a naive tile
                matcher swallowed <code>addr</code> exclusively inside{' '}
                <code>mov eax, [rdi + rsi*8]</code>, then <code>Add(x, addr)</code> would have no
                value to add!
              </p>
              <p>
                Real backends handle this with a simple safety check (in LLVM TableGen, it is
                literally called <code>hasOneUse()</code>): fold only when the child has one user.
                When it has two or more users, choose between <strong>materializing</strong> the
                shared address into a register with <code>lea</code> or{' '}
                <strong>duplicating</strong> the cheap arithmetic inside each consumer when
                registers are scarce.
              </p>
              <p>
                Now compare <strong>Panel B</strong>: this illustrates why &ldquo;biggest tile at
                the top&rdquo; is not always cheapest overall. Dynamic programming looks up all
                valid combinations bottom-up so a greedy choice at the root can never trap the
                subtree below it.
              </p>
            </>
          ),
          terms: ['Directed Acyclic Graph (DAG)', 'Maximal Munch', 'Bottom-Up Rewrite System (BURS)'],
        },
        {
          id: 'check-isel-tiling-and-phase-ordering',
          title: 'Diagnostic Check: Maximal Munch vs. BURS DP & DAG Sharing',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'BURS guarantees minimum-cost tree covering via bottom-up DP, but shared DAG nodes with multiple uses require materialization or cloning rather than silent swallowing.',
          visual: (
            <CheckQuestion
              scenario="An IR expression contains `addr = base + (i << 2); x = load(addr); return x + addr;`, where `addr` has two consumers in the same Basic Block."
              prompt="Why cannot a sound Instruction Selection pass simply swallow `base + (i << 2)` exclusively inside x86-64 `mov eax, [rdi + rsi*4]` without handling the second use?"
              options={[
                {
                  id: 'a',
                  label: 'BURS Dynamic Programming only matches binary trees of height three or less',
                  detail: 'Taller addressing expressions always exceed the finite automaton state table.',
                },
                {
                  id: 'b',
                  label: 'The shared DAG edge means `addr` is still live for `x + addr` and needs a value',
                  detail: 'Swallowing `addr` inside `load` leaves `x + addr` missing unless recomputed via `lea`.',
                },
                {
                  id: 'c',
                  label: 'Maximal Munch refuses scaled addressing modes whenever an integer addition follows',
                  detail: 'Top-down matchers always split shift and load into separate instructions.',
                },
                {
                  id: 'd',
                  label: 'x86-64 forbids scaled index registers inside any instruction after a `load`',
                  detail: 'Hardware decoders require base-plus-displacement addressing on return values.',
                },
              ]}
              correctId="b"
              explanation="In a Directed Acyclic Graph (DAG), `addr` has out-degree 2 (used by `load` and by `x + addr`). Swallowing `addr` silently inside the memory operand of `mov` would leave the second use undefined; the selector must either emit `lea rcx, [rdi + rsi*4]` into a register for both uses, or intentionally clone the address arithmetic if cheaper."
            />
          ),
          notes: (
            <>
              <p>
                Walk through every option to be sure your mental model is airtight:
              </p>
              <ul>
                <li>
                  <strong>Option A (False):</strong> BURS has no fixed height cap of three. Its
                  finite state table works bottom-up on trees of arbitrary depth in{' '}
                  <code>O(N)</code> time.
                </li>
                <li>
                  <strong>Option B (Correct):</strong> Because <code>addr</code> is used twice (both
                  by <code>load(addr)</code> and by <code>x + addr</code>), it is a shared DAG
                  node. Folding it exclusively inside <code>mov</code> destroys the value needed by{' '}
                  <code>x + addr</code>. The backend must either compute <code>addr</code> into a
                  register with <code>lea</code> or intentionally duplicate the address math.
                </li>
                <li>
                  <strong>Option C (False):</strong> Maximal Munch happily matches scaled memory
                  operands whenever the pattern matches the IR; the following addition does not
                  block it.
                </li>
                <li>
                  <strong>Option D (False):</strong> x86-64 has no rule forbidding scaled index
                  registers before or after a <code>load</code>.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'llvm-isel-and-instruction-scheduling',
      number: '7.1.2',
      title: 'LLVM SelectionDAG, GlobalISel & Critical-Path Scheduling',
      depth: 'mechanism',
      summary:
        'Learn pipeline latency and dependence-DAG vocabulary inline, trace how LLVM lowers SSA IR through SelectionDAG vs. GlobalISel Generic Machine IR (gMIR), and step through a concrete cycle-by-cycle list scheduling trace.',
      prerequisites: ['Section 7.1.1 (DAG Tiling & BURS DP)'],
      terms: [
        'SelectionDAG',
        'GlobalISel (gMIR)',
        'RAW / WAR / WAW Hazards',
        'List Scheduling',
      ],
      slides: [
        {
          id: 'isel-backends-and-pipeline-primer',
          title: 'Pipeline Latency, Hazards, and Selection Backends',
          subtitle:
            'Defining CPU pipeline stalls, SelectionDAG vs. GlobalISel, data-dependence DAGs, critical paths, ready sets, and register pressure',
          tag: 'Primer · Zero-Lookup On-Ramp',
          fragments: 2,
          takeaway:
            'Fast instructions (1 cycle) and slow instructions (L1 load ~4 cycles, multiply ~3 cycles) require ordering independent work into the waiting shadow—without exceeding available registers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Hardware Pipeline Essentials (Inline)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Instruction Latency:</strong> Number of clock cycles before a
                        result is ready for the next dependent instruction (typical: integer{' '}
                        <code>add</code> = 1 cycle, integer <code>imul</code> = 3 cycles, L1 cache{' '}
                        <code>load</code> = ~4 cycles).
                      </li>
                      <li>
                        <strong>Pipeline Stall:</strong> Idle waiting cycles when the CPU tries to
                        use a register whose previous instruction has not finished producing it yet.
                      </li>
                      <li>
                        <strong>Register Pressure:</strong> Count of virtual registers that must
                        stay alive simultaneously at a given point. Exceeding physical registers{' '}
                        <code>K</code> forces slow memory spills.
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      LLVM Selector Choices
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>SelectionDAG:</strong> Rebuilds a heavy DAG per Basic Block (BB).
                        Strong optimizations at <code>-O2/-O3</code>, slower compiles.
                      </li>
                      <li>
                        <strong>FastISel:</strong> Ultra-simple straight-line selector for{' '}
                        <code>-O0</code> debug builds; falls back to SelectionDAG on complex ops.
                      </li>
                      <li>
                        <strong>GlobalISel:</strong> Modern linear IR pipeline across the whole
                        function: <code>IRTranslator -&gt; Legalizer -&gt; RegBankSelect -&gt; InstructionSelect</code>.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Scheduling Vocabulary (Section 7.1.2)</div>
                  <div className="lab-grid-2" style={{ gap: '0.55rem 1rem' }}>
                    <div style={{ minWidth: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <p style={{ margin: '0 0 0.3rem' }}>
                        <strong>Data-Dependence DAG:</strong> Graph linking instruction A -&gt; B
                        whenever reordering B ahead of A would change the result. Three edge types:
                      </p>
                      <ul style={{ margin: '0 0 0.2rem', paddingLeft: '1.1rem' }}>
                        <li><strong>RAW (Read-After-Write):</strong> True data dependence (B reads what A writes).</li>
                        <li><strong>WAR (Write-After-Read):</strong> Anti-dependence (B overwrites a reg A still reads).</li>
                        <li><strong>WAW (Write-After-Write):</strong> Output dependence (both write the same reg).</li>
                      </ul>
                    </div>
                    <div style={{ minWidth: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <p style={{ margin: '0 0 0.35rem' }}>
                        <strong>Critical Path:</strong> Longest latency-weighted chain of dependent
                        instructions from a node to the end of the Basic Block. Sets the minimum
                        possible execution time.
                      </p>
                      <p style={{ margin: '0 0 0.35rem' }}>
                        <strong>Ready Set:</strong> All unscheduled instructions whose input
                        dependencies have already finished (safe to issue right now).
                      </p>
                      <p style={{ margin: '0 0 0.35rem' }}>
                        <strong>List Scheduling:</strong> Greedy algorithm picking the highest-priority
                        (longest critical-path) instruction from the Ready Set at each cycle.
                      </p>
                      <p style={{ margin: 0 }}>
                        <strong>Pre-RA vs. Post-RA Scheduling:</strong> Before Register Allocation
                        (more freedom, risks high pressure/spills) vs. After RA (zero spills,
                        constrained by physical register reuse).
                      </p>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A helpful everyday analogy for <strong>instruction scheduling</strong> is cooking:
                if a recipe says &ldquo;boil water (4 min), then add pasta (3 min), and also chop
                garlic (1 min),&rdquo; you do not stare at the empty pot for 4 minutes before
                picking up the knife. You start boiling water first (the longest{' '}
                <strong>critical path</strong>) and chop garlic while the water heats up!
              </p>
              <p>
                CPU instructions obey the exact same rule, except the compiler must never violate a{' '}
                <strong>data dependence</strong>:
              </p>
              <ul>
                <li>
                  <strong>RAW (true):</strong> <code>a = load [p]; b = a + 1</code> — you cannot add
                  1 before <code>a</code> arrives.
                </li>
                <li>
                  <strong>WAR (false/anti):</strong> <code>x = r1 + 2; r1 = 5</code> — writing a new
                  value into physical register <code>r1</code> early would clobber the old value{' '}
                  <code>x = r1 + 2</code> still needed.
                </li>
                <li>
                  <strong>WAW (false/output):</strong> <code>r1 = 1; …; r1 = 9</code> — swapping the
                  order leaves the wrong final value in <code>r1</code>.
                </li>
              </ul>
              <p>
                Notice why <strong>Pre-RA</strong> scheduling has so much freedom: virtual registers
                in SSA form are each written <em>once</em>, so there are no false <code>WAR</code>{' '}
                or <code>WAW</code> edges yet—only true <code>RAW</code> edges!
              </p>
            </>
          ),
          terms: ['SelectionDAG', 'GlobalISel (gMIR)', 'RAW / WAR / WAW Hazards'],
        },
        {
          id: 'llvm-selectiondag-vs-globalisel',
          title: 'LLVM SelectionDAG vs. GlobalISel Lowering Pipeline',
          subtitle:
            'Comparing per-Basic-Block (BB) SelectionDAG rebuilding against GlobalISel function-wide Generic Machine IR (gMIR) and Register Bank Selection',
          tag: 'Mechanism · Production ISel',
          fragments: 2,
          takeaway:
            'SelectionDAG optimizes aggressively inside a single Basic Block (BB) at high memory/compile cost; GlobalISel keeps one linear Generic Machine IR (gMIR) across the Control-Flow Graph (CFG) for faster, cross-block selection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="GlobalISel 4-Stage Pipeline on a 64-bit Add + Cross-Block Constant"
                columns={['Pipeline Stage', 'IR Form & State', 'Lowering Transformation']}
                steps={[
                  {
                    label: 'IRTranslator',
                    summary:
                      'Translates LLVM SSA IR across the entire Control-Flow Graph (CFG) into flat Generic Machine IR (gMIR) with virtual registers and Low-Level Types (LLTs).',
                    state: {
                      Representation: 'gMIR (function-wide, linear)',
                      Instruction: '%2:_(s64) = G_ADD %0:_(s64), %1:_(s64)',
                      Types: 'LLT s64 (size-only, no target reg class)',
                      Scope: 'Cross-Basic-Block (BB) preserved',
                    },
                  },
                  {
                    label: 'Legalizer',
                    summary:
                      'Rewrites operations/types unsupported by the target ISA (e.g., s128 add on 64-bit CPU) into legal s64 carry chains.',
                    state: {
                      Representation: 'Legalized gMIR',
                      Instruction: '%2:_(s64) = G_ADD %0, %1 (legal on x86-64/AArch64)',
                      Types: 'All ops legal for target ISA',
                      Scope: 'In-place IR mutation (no DAG alloc)',
                    },
                  },
                  {
                    label: 'RegBankSelect',
                    summary:
                      'Maps each virtual register onto a target Register Bank (e.g., GPR General-Purpose vs. FPR Floating-Point/SIMD) without choosing final classes yet.',
                    state: {
                      Representation: 'RegBank-assigned gMIR',
                      Instruction: '%2:gpr(s64) = G_ADD %0:gpr, %1:gpr',
                      Types: 'gpr vs. fpr bank resolved',
                      Scope: 'Avoids costly GPR<->FPR cross-domain copies',
                    },
                  },
                  {
                    label: 'InstructionSelect',
                    summary:
                      'Bottom-up matches legal gMIR instructions into concrete target opcodes (e.g., ADD64rr) and constrains operands to exact Register Classes (GR64).',
                    status: 'ok',
                    state: {
                      Representation: 'Target MachineInstr (MIR)',
                      Instruction: '%2:gr64 = ADD64rr %0:gr64, %1:gr64',
                      Types: 'Exact target RegisterClass (GR64)',
                      Scope: 'Ready for Machine Scheduling & RegAlloc',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">SelectionDAG Bottleneck</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      LLVM&apos;s classic <code>SelectionDAG</code> builds a heavy pointer-rich DAG{' '}
                      <em>per Basic Block (BB)</em>, runs Combine + Legalize + Select, and converts
                      back to linear Machine IR. Rebuilding the DAG makes <code>-O0</code>/JIT
                      compiles slow and blinds ISel to constants or address folds across BB edges.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why GlobalISel (gMIR) Wins on Scale
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      GlobalISel mutates a single linear <code>MachineInstr</code> representation in
                      place, cuts compile-time overhead sharply at <code>-O0</code>/<code>-O1</code>,
                      and enables cross-block instruction selection and RegBank decisions (critical
                      on AArch64 NEON vs. scalar GPRs).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the <code>StateTrace</code> above and watch the type annotation on{' '}
                <code>%2</code> evolve across all four stages—that notation tells the whole story:
              </p>
              <ul>
                <li>
                  <strong>Stage 1 (<code>IRTranslator</code>):</strong>{' '}
                  <code>%2:_(s64)</code> means &ldquo;virtual register 2 has size 64 bits (a
                  Low-Level Type, LLT), and no register file (<code>_</code>) has been chosen
                  yet.&rdquo; Notice it handles the <em>entire function</em> in one flat IR instead
                  of throwing away cross-block context.
                </li>
                <li>
                  <strong>Stage 2 (<code>Legalizer</code>):</strong> Asks &ldquo;does this CPU
                  have a native instruction for this operation and bit-width?&rdquo; Adding two{' '}
                  <code>s64</code> integers is native on 64-bit CPUs, whereas adding two{' '}
                  <code>s128</code> integers gets split into two <code>s64</code> instructions with
                  carry propagation.
                </li>
                <li>
                  <strong>Stage 3 (<code>RegBankSelect</code>):</strong> Replaces <code>_</code>{' '}
                  with a broad hardware bank—<code>gpr</code> (General-Purpose integer registers) or{' '}
                  <code>fpr</code> (Floating-Point / SIMD vector registers). Picking the right bank
                  avoids expensive cross-domain copy instructions between integer and vector units.
                </li>
                <li>
                  <strong>Stage 4 (<code>InstructionSelect</code>):</strong> Replaces the generic
                  opcode <code>G_ADD</code> with the exact target opcode <code>ADD64rr</code>{' '}
                  (&ldquo;64-bit add, register-register&rdquo;) and narrows <code>gpr</code> to the
                  target register class <code>gr64</code>.
                </li>
              </ul>
              <Callout kind="production" title="Production Status in LLVM">
                AArch64 uses GlobalISel by default at <code>-O0</code> (eliminating fragile{' '}
                <code>FastISel</code> fallbacks and speeding up debug builds), while x86-64 still
                leans heavily on <code>SelectionDAG</code> at <code>-O2</code>/<code>-O3</code> for
                its mature addressing-mode combine rules.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'LLVM: A Compilation Framework for Lifelong Program Analysis & Transformation',
              authors: 'Lattner, C. & Adve, V.',
              venue: 'IEEE/ACM CGO',
              year: 2004,
              note: 'Origin of the LLVM two-level IR and modular codegen architecture.',
            },
          ],
          terms: ['SelectionDAG', 'GlobalISel (gMIR)'],
        },
        {
          id: 'instruction-scheduling-critical-path',
          title: 'Critical-Path List Scheduling & Data-Dependence Hazards',
          subtitle:
            'Hiding multi-cycle Read-After-Write (RAW) load/multiply latencies without blowing up live ranges or breaking Write-After-Read (WAR) / Write-After-Write (WAW) dependencies',
          tag: 'Mechanism · Latency Scheduling',
          fragments: 0,
          takeaway:
            'List scheduling orders ready instructions by critical-path latency-to-sink; running it BEFORE Register Allocation (RA) maximizes Instruction-Level Parallelism (ILP) at the risk of higher register pressure.',
          visual: (
            <CodeWalkthrough
              title="x86-64 Critical-Path List Scheduling: Hiding a 4-Cycle Load Latency"
              filename="schedule_demo.asm"
              language="nasm"
              code={`; Unscheduled (in-order stalls on L1 load & imul):
mov  eax, [rdi]        ; 4-cycle load latency (RAW def: eax)
imul eax, eax, 3       ; stalls 4 cycles waiting for eax!
mov  ecx, [rsi]        ; independent load delayed!
add  ecx, 7            ; stalls behind imul in naive order
add  eax, ecx          ; final sum

; List-Scheduled (critical-path priority):
mov  eax, [rdi]        ; issue load 1 at cycle 0 (crit path = 8)
mov  ecx, [rsi]        ; issue independent load 2 at cycle 1!
add  ecx, 7            ; overlaps load-1 L1 latency window
imul eax, eax, 3       ; eax now ready; 3-cycle mul starts cleanly
add  eax, ecx          ; join both pipelines with minimal stalls`}
              steps={[
                {
                  title: 'Identify True (RAW) Dependencies',
                  lines: [2, 3, 6],
                  tag: 'RAW Hazard',
                  explanation:
                    'Instruction `imul eax, eax, 3` has a Read-After-Write (RAW) true data dependence on `mov eax, [rdi]`. Because an L1 cache hit takes ~4 cycles, issuing them back-to-back stalls in-order pipes and shrinks lookahead windows.',
                },
                {
                  title: 'Compute Critical Path Height',
                  lines: [4, 5, 6],
                  tag: 'Dependence DAG',
                  explanation:
                    'Build the intra-block dependence DAG weighted by machine-model latency: Path(load rdi -> imul -> add) = 4 + 3 + 1 = 8 cycles, whereas Path(load rsi -> add 7 -> add) = 4 + 1 + 1 = 6 cycles.',
                },
                {
                  title: 'Interleave Ready Roots (Pre-RA)',
                  lines: [9, 10, 11],
                  tag: 'List Schedule',
                  explanation:
                    'Critical-path List Scheduling picks the highest-priority ready instruction (`mov eax, [rdi]`), then immediately schedules the independent second load (`mov ecx, [rsi]`) and `add ecx, 7` inside the 4-cycle latency shadow!',
                },
                {
                  title: 'Pre-RA vs. Post-RA Trade-off',
                  lines: [10, 12, 13],
                  tag: 'WAR / WAW',
                  explanation:
                    'Before Register Allocation (Pre-RA), virtual registers mean NO false Write-After-Read (WAR) or Write-After-Write (WAW) anti/output edges—maximizing freedom, though keeping `eax` and `ecx` live together raises pressure. Post-RA scheduling must respect physical register WAR/WAW edges.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the assembly syntax used in this walkthrough (Intel syntax, destination on the
                left): <code>mov eax, [rdi]</code> loads a 32-bit value from the memory address in{' '}
                <code>rdi</code> into <code>eax</code>; <code>imul eax, eax, 3</code> multiplies{' '}
                <code>eax</code> by 3; <code>add eax, ecx</code> adds <code>ecx</code> into{' '}
                <code>eax</code>.
              </p>
              <p>
                Every production backend schedules around the Register Allocation boundary in one
                of two ways (often <strong>both</strong>):
              </p>
              <ul>
                <li>
                  <strong>Pre-RA Schedule (LLVM MachineScheduler):</strong> Tracks live register
                  pressure per register class. When pressure is safely below <code>K</code>, it
                  prioritizes critical-path latency to expose Instruction-Level Parallelism (ILP).
                  Whenever pressure climbs near <code>K</code>, it switches to a{' '}
                  <em>pressure-reducing</em> heuristic (finishing values quickly so their registers
                  can be freed).
                </li>
                <li>
                  <strong>Post-RA Schedule:</strong> Runs after physical registers are locked in. It
                  can never introduce new spills, but it must obey any false <strong>WAR</strong>{' '}
                  and <strong>WAW</strong> edges introduced when unrelated virtual registers got
                  assigned to the same physical register.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Textbook Chapter 12 covers List Scheduling, RAW/WAR/WAW dependence graphs, and Software Pipelining.',
            },
          ],
          terms: ['RAW / WAR / WAW Hazards', 'List Scheduling'],
        },
        {
          id: 'list-scheduling-cycle-trace',
          title: 'Worked Trace: Cycle-by-Cycle List Scheduling and Pressure',
          subtitle:
            'Tracking the Ready Set, critical-path height, and live register count from issue cycle 0 to completion',
          tag: 'Mechanism · Worked Cycle Trace',
          fragments: 0,
          takeaway:
            'Issuing L2 right behind L1 hides L2 inside L1’s 4-cycle L1-hit shadow—cutting total latency while keeping both live values active simultaneously (pressure = 2).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ScheduleGanttSvg />
              <StateTrace
                title="List Scheduler Step-by-Step State (Latencies: L1/L2=4, M=3, A1/A2=1)"
                columns={['Cycle', 'Scheduler State & Decision', 'DAG Heights & Pressure']}
                steps={[
                  {
                    label: 'Cycle 0',
                    summary:
                      'Ready Set = {L1 (h=8), L2 (h=6)}. Pick L1 because its critical-path height (8) is larger. L1 finishes at end of C3.',
                    state: {
                      Issued: 'L1: mov v0, [rdi] (finishes C4)',
                      ReadySet: '{L1(h=8), L2(h=6)}',
                      Waiting: 'M (needs v0), A1 (needs v1), A2',
                      LiveVregs: '1 (v0 started)',
                    },
                  },
                  {
                    label: 'Cycle 1',
                    summary:
                      'Ready Set = {L2 (h=6)}. Issue L2 immediately inside L1’s wait window! L2 finishes at end of C4.',
                    state: {
                      Issued: 'L2: mov v1, [rsi] (finishes C5)',
                      ReadySet: '{L2(h=6)}',
                      Waiting: 'M (ready C4), A1 (ready C5), A2',
                      LiveVregs: '2 (v0, v1 live together!)',
                    },
                  },
                  {
                    label: 'Cycle 4',
                    summary:
                      'v0 arrives from L1 at start of C4, unlocking M (h=4). Issue M; it finishes at start of C7.',
                    state: {
                      Issued: 'M: imul v2, v0, 3 (finishes C7)',
                      ReadySet: '{M(h=4)}',
                      Waiting: 'A1 (ready C5), A2 (needs v2, v3)',
                      LiveVregs: '2 (v0 dies, v2 starts; v1 live)',
                    },
                  },
                  {
                    label: 'Cycle 5',
                    summary:
                      'v1 arrives from L2 at start of C5, unlocking A1 (h=2). Issue A1 inside M’s 3-cycle shadow!',
                    state: {
                      Issued: 'A1: add v3, v1, 7 (finishes C6)',
                      ReadySet: '{A1(h=2)}',
                      Waiting: 'A2 (ready C7)',
                      LiveVregs: '2 (v2, v3 live)',
                    },
                  },
                  {
                    label: 'Cycle 7',
                    summary:
                      'Both v2 (from M) and v3 (from A1) are ready. Issue final add A2 (h=1); result ready at C8.',
                    status: 'ok',
                    state: {
                      Issued: 'A2: add v4, v2, v3 (finishes C8)',
                      ReadySet: '{A2(h=1)}',
                      Waiting: '(empty — block scheduled!)',
                      LiveVregs: '1 (v4 result)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the scheduler computes each instruction&apos;s priority height{' '}
                <code>h</code> from the bottom of the Basic Block upward:
              </p>
              <ul>
                <li>
                  <code>A2</code> (add, 1 cycle) has no children: <code>h(A2) = 1</code>.
                </li>
                <li>
                  <code>M</code> (imul, 3 cycles) feeds <code>A2</code>:{' '}
                  <code>h(M) = 3 + 1 = 4</code>.
                </li>
                <li>
                  <code>L1</code> (load, 4 cycles) feeds <code>M</code>:{' '}
                  <code>h(L1) = 4 + 4 = 8</code>.
                </li>
                <li>
                  <code>A1</code> (add, 1 cycle) feeds <code>A2</code>:{' '}
                  <code>h(A1) = 1 + 1 = 2</code>.
                </li>
                <li>
                  <code>L2</code> (load, 4 cycles) feeds <code>A1</code>:{' '}
                  <code>h(L2) = 4 + 2 = 6</code>.
                </li>
              </ul>
              <p>
                Because <code>h(L1) = 8 &gt; h(L2) = 6</code>, the scheduler fires <code>L1</code>{' '}
                first at Cycle 0. On Cycle 1, even though <code>M</code> is still waiting on{' '}
                <code>L1</code>, <code>L2</code> is already in the <strong>Ready Set</strong>, so we
                issue it right away! That single decision overlaps both 4-cycle memory loads and
                drops <strong>LiveVregs</strong> peak to 2—tiny here, though hoisting 12 loads at
                once would blow past a 16-register CPU!
              </p>
            </>
          ),
          terms: ['List Scheduling', 'RAW / WAR / WAW Hazards'],
        },
        {
          id: 'check-scheduling-and-globalisel',
          title: 'Diagnostic Check: Pre-RA vs. Post-RA Scheduling & GlobalISel',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Pre-RA scheduling enjoys freedom from false WAR/WAW edges at the risk of register spills; Post-RA scheduling avoids spills but is constrained by physical register reuse.',
          visual: (
            <CheckQuestion
              scenario="A compiler schedules 12 independent array loads upfront before their 12 downstream multiply-adds (`Pre-RA List Scheduling`) on a CPU with 16 integer registers, while 6 loop pointers are already live."
              prompt="What is the primary failure mode of running latency-first Pre-RA List Scheduling without a register-pressure limit?"
              options={[
                {
                  id: 'a',
                  label: 'Overlapping 12 loaded values stretches live ranges past 16 registers and triggers spills',
                  detail: 'Stack spills inject extra loads and stores that destroy the planned latency savings.',
                },
                {
                  id: 'b',
                  label: 'Virtual registers create false Write-After-Read hazards that freeze the ready queue',
                  detail: 'Pre-RA scheduling must insert extra moves before any two independent loads can overlap.',
                },
                {
                  id: 'c',
                  label: 'GlobalISel Legalizer reverts all scaled loads back into unlegalized 128-bit operations',
                  detail: 'Instruction reordering invalidates Low-Level Types across basic block boundaries.',
                },
                {
                  id: 'd',
                  label: 'Post-RA scheduling removes Write-After-Write dependencies by allocating extra stack slots',
                  detail: 'Physical registers automatically rename independent loads without hardware renaming.',
                },
              ]}
              correctId="a"
              explanation="Before Register Allocation, virtual registers are unbounded (SSA has no false WAR/WAW hazards), so latency-only list scheduling eagerly hoists all 12 independent loads—creating 12 + 6 = 18 simultaneously live values on a 16-register machine and forcing costly memory spills."
            />
          ),
          notes: (
            <>
              <p>
                Check the arithmetic first: <code>6</code> live loop pointers + <code>12</code>{' '}
                simultaneously hoisted load results = <code>18</code> live values competing for only{' '}
                <code>16</code> physical registers!
              </p>
              <ul>
                <li>
                  <strong>Option A (Correct):</strong> Over-eager hoisting pushes register pressure
                  past <code>K = 16</code>, forcing Register Allocation to spill values to the stack
                  (injecting extra memory stores and reloads that can easily erase every cycle saved).
                </li>
                <li>
                  <strong>Option B (False):</strong> Virtual registers in SSA form are each written
                  only once, so Pre-RA scheduling has <em>zero</em> false WAR/WAW hazards.
                </li>
                <li>
                  <strong>Option C (False):</strong> Instruction reordering inside a Basic Block
                  never re-runs or invalidates GlobalISel&apos;s Legalizer or Low-Level Types.
                </li>
                <li>
                  <strong>Option D (False):</strong> Post-RA scheduling runs <em>after</em> register
                  allocation; it does not allocate stack slots or rename physical registers.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
