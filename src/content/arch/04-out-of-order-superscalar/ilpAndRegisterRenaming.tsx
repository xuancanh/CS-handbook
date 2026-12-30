import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, StateTrace } from '@/primitives';

function SuperscalarWidthSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of 1-wide scalar in-order pipeline versus 4-wide out-of-order superscalar pipeline"
    >
      <defs>
        <marker id="ssArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ssOkArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: 1-Wide Scalar */}
      <text x="190" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        1-Wide Scalar In-Order Pipeline (Max IPC = 1.0)
      </text>
      <rect x="16" y="32" width="348" height="198" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Scalar rows */}
      {[
        { y: 50, label: 'I0: LD R1,[R0]', cells: ['F', 'D', 'X1', 'X2', 'X3', 'X4', 'W'] },
        { y: 92, label: 'I1: ADD R2,R1,R3', cells: ['', 'F', 'D', '—', '—', '—', 'X'] },
        { y: 134, label: 'I2: MUL R1,R4,R5', cells: ['', '', 'F', '—', '—', '—', 'D'] },
        { y: 176, label: 'I3: SUB R6,R1,R7', cells: ['', '', '', '—', '—', '—', 'F'] },
      ].map((row) => (
        <g key={row.label}>
          <text x="26" y={row.y + 18} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.label}
          </text>
          {row.cells.map((c, idx) => {
            if (!c) return null;
            const isStall = c === '—';
            const fill = isStall
              ? 'var(--danger-soft)'
              : c.startsWith('X')
              ? 'var(--warn-soft)'
              : 'var(--accent-soft)';
            const stroke = isStall
              ? 'var(--danger-border)'
              : c.startsWith('X')
              ? 'var(--warn-border)'
              : 'var(--accent-border)';
            const textFill = isStall ? 'var(--danger)' : 'var(--text)';
            return (
              <g key={idx}>
                <rect
                  x={142 + idx * 30}
                  y={row.y + 2}
                  width="26"
                  height="24"
                  rx="4"
                  fill={fill}
                  stroke={stroke}
                />
                <text
                  x={155 + idx * 30}
                  y={row.y + 18}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                  fontWeight={isStall ? '700' : '600'}
                  fill={textFill}
                >
                  {c}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="190" y="218" textAnchor="middle" fontSize="10" fill="var(--danger)" fontWeight="650">
        Head-of-line blocking: I2 &amp; I3 freeze behind I0’s cache miss!
      </text>

      {/* Right: Wide Out-of-Order Superscalar */}
      <text x="605" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        4–8-Wide Out-of-Order Superscalar (IPC &gt; 1.0)
      </text>
      <rect x="394" y="32" width="412" height="198" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />

      {/* High-level Stage 1 */}
      <rect x="406" y="48" width="102" height="148" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="457" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Fetch, Decode
      </text>
      <text x="457" y="85" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        &amp; Dynamic
      </text>
      <text x="457" y="100" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Window
      </text>
      <text x="457" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4–8 instrs / cyc
      </text>
      <text x="457" y="140" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Builds runtime
      </text>
      <text x="457" y="153" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        dataflow graph
      </text>
      <text x="457" y="180" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--accent)">
        In-Order Front
      </text>

      {/* Parallel Execution Units */}
      {[
        { y: 48, title: 'Unit 0: Integer / MUL', op: 'I2: MUL (runs early!)', color: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
        { y: 87, title: 'Unit 1: Integer ALU', op: 'I3: SUB (runs early!)', color: 'var(--teal)', bg: 'var(--teal-soft)', bd: 'var(--teal-border)' },
        { y: 126, title: 'Unit 2: Memory Load', op: 'I0: LD (4c L2 miss)', color: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
        { y: 165, title: 'Unit 3: ALU (Waiting)', op: 'I1: ADD (waits on I0)', color: 'var(--text-muted)', bg: 'var(--bg-subtle)', bd: 'var(--border-strong)' },
      ].map((p) => (
        <g key={p.title}>
          <path d={`M 508 122 L 536 ${p.y + 16}`} fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#ssArrow)" />
          <rect x="540" y={p.y} width="142" height="31" rx="5" fill={p.bg} stroke={p.bd} />
          <text x="548" y={p.y + 13} fontSize="8.8" fontWeight="700" fill={p.color}>
            {p.title}
          </text>
          <text x="548" y={p.y + 25} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {p.op}
          </text>
          <path d={`M 682 ${p.y + 16} L 708 122`} fill="none" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#ssOkArrow)" />
        </g>
      ))}

      {/* High-level In-Order Retire */}
      <rect x="712" y="48" width="82" height="148" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="753" y="80" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        In-Order
      </text>
      <text x="753" y="96" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Retire
      </text>
      <text x="753" y="122" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4–12 / cyc
      </text>
      <text x="753" y="141" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Exact Program
      </text>
      <text x="753" y="154" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Order State
      </text>
      <text x="753" y="180" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--ok)">
        In-Order Back
      </text>

      <text x="605" y="218" textAnchor="middle" fontSize="10" fill="var(--ok)" fontWeight="650">
        Independent work overlaps underneath cache misses → sustains IPC &gt; 1!
      </text>
    </svg>
  );
}

function DependencyGraphSvg({ renamed }: { renamed: boolean }) {
  return (
    <svg
      viewBox="0 0 390 230"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label={renamed ? 'Dataflow graph after register renaming showing two parallel chains' : 'Dependency graph before register renaming showing tangled RAW, WAR, and WAW edges'}
    >
      <defs>
        <marker id={`depRaw-${renamed}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id={`depFalse-${renamed}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {!renamed ? (
        <>
          <rect x="20" y="14" width="175" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
          <text x="107" y="36" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            I0: LD  R1, [R0]
          </text>

          <rect x="20" y="72" width="175" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="107" y="94" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            I1: ADD R2, R1, R3
          </text>

          <rect x="20" y="130" width="175" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
          <text x="107" y="152" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            I2: MUL R1, R4, R5
          </text>

          <rect x="20" y="186" width="175" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x="107" y="208" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            I3: SUB R6, R1, R7
          </text>

          <path d="M 107 50 L 107 70" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd={`url(#depRaw-${renamed})`} />
          <text x="206" y="64" fontSize="10" fontWeight="700" fill="var(--accent)">
            RAW on R1 (True)
          </text>

          <path d="M 107 108 L 107 128" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd={`url(#depFalse-${renamed})`} />
          <text x="206" y="122" fontSize="10" fontWeight="700" fill="var(--danger)">
            WAR on R1 (False!)
          </text>

          <path d="M 195 32 C 258 32, 258 148, 197 148" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd={`url(#depFalse-${renamed})`} />
          <text x="266" y="94" fontSize="10" fontWeight="700" fill="var(--danger)">
            WAW on R1
          </text>
          <text x="266" y="107" fontSize="9.5" fill="var(--danger)">
            (False!)
          </text>

          <path d="M 107 166 L 107 184" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd={`url(#depRaw-${renamed})`} />
          <text x="206" y="180" fontSize="10" fontWeight="700" fill="var(--accent)">
            RAW on R1 (True)
          </text>
        </>
      ) : (
        <>
          <text x="96" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
            Chain A (Slow L2 Miss)
          </text>
          <rect x="12" y="34" width="168" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
          <text x="96" y="53" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            I0: LD P32, [P0]
          </text>
          <text x="96" y="68" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
            R1 renamed → P32
          </text>

          <path d="M 96 78 L 96 122" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd={`url(#depRaw-${renamed})`} />
          <text x="104" y="104" fontSize="9.5" fontWeight="700" fill="var(--accent)">
            RAW (P32)
          </text>

          <rect x="12" y="124" width="168" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="96" y="143" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            I1: ADD P33, P32, P3
          </text>
          <text x="96" y="158" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
            R2 renamed → P33
          </text>

          <text x="292" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
            Chain B (Runs Immediately!)
          </text>
          <rect x="208" y="34" width="170" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
          <text x="293" y="53" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            I2: MUL P34, P4, P5
          </text>
          <text x="293" y="68" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
            R1 renamed → P34!
          </text>

          <path d="M 293 78 L 293 122" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd={`url(#depRaw-${renamed})`} />
          <text x="301" y="104" fontSize="9.5" fontWeight="700" fill="var(--accent)">
            RAW (P34)
          </text>

          <rect x="208" y="124" width="170" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x="293" y="143" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            I3: SUB P35, P34, P7
          </text>
          <text x="293" y="158" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
            R6 renamed → P35
          </text>

          <rect x="14" y="186" width="362" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="195" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
            WAR &amp; WAW gone — Single-Assignment (SSA) dataflow!
          </text>
        </>
      )}
    </svg>
  );
}

function RenameStageAnatomySvg() {
  return (
    <svg
      viewBox="0 0 840 262"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Hardware anatomy of the Rename stage showing the 16-entry RAT, Free List FIFO, 2-slot intra-group dependency bypass mux, and 256-entry Physical Register File with Ready bits"
    >
      <defs>
        <marker id="rnBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="rnPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="rnTeal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Panel 1: 16-Entry RAT + Free List */}
      <rect x="12" y="12" width="214" height="142" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="119" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Front-End RAT (16 entries)
      </text>
      <text x="119" y="45" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Maps Arch Name → Current Phys Tag
      </text>
      {[
        { y: 55, arch: 'R0', phys: 'P0', note: 'committed', hi: false },
        { y: 77, arch: 'R1', phys: 'P1 → P32', note: 'updated!', hi: true },
        { y: 99, arch: 'R2', phys: 'P2 → P33', note: 'updated!', hi: true },
        { y: 121, arch: 'R3..R15', phys: 'P3..P15', note: 'committed', hi: false },
      ].map((r) => (
        <g key={r.arch}>
          <rect
            x="22"
            y={r.y}
            width="194"
            height="19"
            rx="3"
            fill={r.hi ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={r.hi ? 'var(--accent-border)' : 'var(--border)'}
          />
          <text x="30" y={r.y + 13} fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {r.arch}
          </text>
          <text x="90" y={r.y + 13} fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill={r.hi ? 'var(--accent)' : 'var(--text-secondary)'}>
            {r.phys}
          </text>
          <text x="208" y={r.y + 13} textAnchor="end" fontSize="8.2" fill="var(--text-muted)">
            {r.note}
          </text>
        </g>
      ))}

      {/* Free List FIFO */}
      <rect x="12" y="166" width="214" height="84" rx="8" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="119" y="185" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        2. Free List FIFO (Unused PRF)
      </text>
      <rect x="22" y="194" width="194" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="119" y="209" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        Pop: [P32, P33] | Next: P34..
      </text>
      <rect x="22" y="222" width="194" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="119" y="235" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Empty Free List? → Frontend Stall!
      </text>

      {/* Panel 2: Same-Cycle Intra-Group Renaming Mux */}
      <rect x="252" y="12" width="318" height="238" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="411" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        3. Same-Cycle Intra-Group Bypass (2-Wide Rename)
      </text>
      <text x="411" y="45" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Both I0 &amp; I1 rename in Cycle 1 before RAT write takes effect!
      </text>

      {/* Slot 0 */}
      <rect x="266" y="58" width="290" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="276" y="75" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Slot 0 (Older): LD R1, [R0]
      </text>
      <text x="276" y="92" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Dest R1 pops P32 (old P1 saved) ⇒ LD P32, [P0]
      </text>

      {/* Comparator + Mux */}
      <rect x="292" y="114" width="238" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="411" y="131" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Comparator: Slot1.Src1 (R1) == Slot0.Dest (R1)?
      </text>
      <text x="411" y="146" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        MATCH! Mux overrides stale RAT[R1]=P1 → P32!
      </text>
      <path d="M 411 102 L 411 112" fill="none" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#rnPurple)" />
      <path d="M 411 156 L 411 168" fill="none" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#rnPurple)" />

      {/* Slot 1 */}
      <rect x="266" y="170" width="290" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="276" y="187" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Slot 1 (Younger): ADD R2, R1, R3
      </text>
      <text x="276" y="204" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Src1 gets P32 (bypass!) · Dest R2 pops P33 ⇒ ADD P33, P32, P3
      </text>

      <text x="411" y="236" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        For width W=8, hardware runs O(W²) tag comparators in 1 cycle!
      </text>

      {/* Arrows left->mid and mid->right */}
      <path d="M 226 88 L 250 88" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#rnBlue)" />
      <path d="M 226 205 L 250 205" fill="none" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#rnTeal)" />
      <path d="M 570 125 L 594 125" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#rnBlue)" />

      {/* Panel 3: 256-Entry PRF + Ready Bits */}
      <rect x="596" y="12" width="232" height="238" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="712" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        4. Unified PRF (256–512 entries)
      </text>
      <text x="712" y="45" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Data Value + 1-Bit Ready Flag per Slot
      </text>

      {/* Table Header */}
      <rect x="606" y="54" width="212" height="18" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="620" y="66" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">Tag</text>
      <text x="676" y="66" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">Ready</text>
      <text x="738" y="66" fontSize="8.5" fontWeight="700" fill="var(--text-muted)">64-bit Value</text>

      {[
        { y: 76, tag: 'P0', rdy: '1', val: '0x1000', tone: 'ok' },
        { y: 98, tag: 'P1', rdy: '1', val: '10 (Old R1)', tone: 'ok' },
        { y: 120, tag: 'P3', rdy: '1', val: '5 (R3)', tone: 'ok' },
        { y: 142, tag: 'P32', rdy: '0', val: 'pending (LD)', tone: 'warn' },
        { y: 164, tag: 'P33', rdy: '0', val: 'pending (ADD)', tone: 'warn' },
        { y: 186, tag: 'P34..', rdy: '—', val: '(in Free List)', tone: 'muted' },
      ].map((p) => (
        <g key={p.tag}>
          <rect
            x="606"
            y={p.y}
            width="212"
            height="19"
            rx="3"
            fill={p.tone === 'warn' ? 'var(--warn-soft)' : p.tone === 'ok' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={p.tone === 'warn' ? 'var(--warn-border)' : p.tone === 'ok' ? 'var(--ok-border)' : 'var(--border)'}
          />
          <text x="620" y={p.y + 13} fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {p.tag}
          </text>
          <text
            x="686"
            y={p.y + 13}
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fill={p.tone === 'warn' ? 'var(--danger)' : p.tone === 'ok' ? 'var(--ok)' : 'var(--text-muted)'}
          >
            {p.rdy}
          </text>
          <text x="730" y={p.y + 13} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {p.val}
          </text>
        </g>
      ))}
      <text x="712" y="226" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Ready=0 set at Rename → flips to 1
      </text>
      <text x="712" y="239" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        when execution writes result!
      </text>
    </svg>
  );
}

function IlpUnrollSvg() {
  return (
    <svg
      viewBox="0 0 420 260"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Loop-carried RAW dependency chain serializing single accumulator versus 4 parallel physical chains after 4-way unrolling"
    >
      <defs>
        <marker id="ilpDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ilpOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top: 1 Serial Chain */}
      <rect x="8" y="8" width="404" height="96" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="210" y="26" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1 Accumulator (sum += a[i]): Serial RAW Chain (0.25 IPC!)
      </text>
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect x={22 + k * 96} y="38" width="74" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x={59 + k * 96} y="53" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            P{32 + k} = +a[{k}]
          </text>
          <text x={59 + k * 96} y="65" textAnchor="middle" fontSize="8" fill="var(--danger)">
            4c FADD
          </text>
          {k < 3 && (
            <path
              d={`M ${96 + k * 96} 54 L ${116 + k * 96} 54`}
              fill="none"
              stroke="var(--danger)"
              strokeWidth="1.8"
              markerEnd="url(#ilpDanger)"
            />
          )}
        </g>
      ))}
      <text x="210" y="92" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        16 cycles for 4 adds — 8-wide OoO core sits 90% idle waiting on RAW!
      </text>

      {/* Bottom: 4 Parallel Chains */}
      <rect x="8" y="116" width="404" height="136" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="210" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        4 Accumulators (sum0..sum3): 4 Parallel Chains (4× Speed!)
      </text>
      {[
        { y: 146, lane: 'sum0', p0: 'P32', p1: 'P36', a0: 'a[0]', a1: 'a[4]' },
        { y: 168, lane: 'sum1', p0: 'P33', p1: 'P37', a0: 'a[1]', a1: 'a[5]' },
        { y: 190, lane: 'sum2', p0: 'P34', p1: 'P38', a0: 'a[2]', a1: 'a[6]' },
        { y: 212, lane: 'sum3', p0: 'P35', p1: 'P39', a0: 'a[3]', a1: 'a[7]' },
      ].map((row) => (
        <g key={row.lane}>
          <text x="20" y={row.y + 12} fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
            {row.lane}
          </text>
          <rect x="64" y={row.y} width="128" height="17" rx="3" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="128" y={row.y + 12} textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.p0} += {row.a0} (cyc 0–3)
          </text>
          <path d={`M 192 ${row.y + 8} L 222 ${row.y + 8}`} fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ilpOk)" />
          <rect x="226" y={row.y} width="128" height="17" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="290" y={row.y + 12} textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.p1} += {row.a1} (cyc 4–7)
          </text>
          <text x="362" y={row.y + 12} fontSize="8" fill="var(--text-muted)">
            parallel!
          </text>
        </g>
      ))}
      <text x="210" y="244" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--ok)">
        4 cycles for 4 adds — saturates pipelined FADD units via OoO renaming!
      </text>
    </svg>
  );
}

export const ilpAndRegisterRenamingTopic: Topic = {
  id: 'ilp-and-register-renaming',
  number: '5.1',
  title: 'ILP & Hardware Register Renaming',
  summary:
    'Breaking past IPC = 1 with wide superscalar pipelines, separating true RAW dataflow from false WAR/WAW name dependencies, eliminating 100% of name hazards via the Register Alias Table (RAT) and Physical Register File (PRF), and unlocking ILP in production code.',
  status: 'ready',
  sections: [
    {
      id: 'ilp-register-renaming-concept',
      number: '5.1.1',
      title: 'Superscalar Width, True vs. False Dependencies & Register Renaming',
      depth: 'concept',
      summary:
        'Why modern cores fetch, rename, and issue 4–8 instructions per cycle, why scarce architectural registers manufacture false WAR/WAW bottlenecks, how the RAT/PRF/Free List eliminate them in silicon, and how to break loop-carried RAW bottlenecks in code.',
      prerequisites: [
        'Chapter 3 (Pipelining, RAW/WAR/WAW Hazards & Precise Exceptions)',
        'Chapter 4 (Branch Prediction & Control Speculation)',
      ],
      terms: [
        'ILP',
        'superscalar',
        'IPC',
        'RAW',
        'WAR',
        'WAW',
        'name dependency',
        'register renaming',
        'RAT',
        'PRF',
        'free list',
        'intra-group renaming',
        'move elimination',
      ],
      slides: [
        {
          id: 'superscalar-ilp-limits',
          title: 'Superscalar Width & Breaking the IPC = 1 Barrier',
          subtitle:
            'A scalar pipeline finishes at most 1 instruction per cycle. Wide superscalar cores fetch 4–8 instructions per clock, discover an internal dataflow graph, and execute independent work in parallel.',
          tag: 'Mental Model',
          takeaway:
            'Clock frequency hit the power wall (~4–6 GHz); modern single-thread speed comes from wide superscalar issue and dynamic out-of-order overlap.',
          visual: <SuperscalarWidthSvg />,
          terms: ['superscalar', 'ILP', 'IPC', 'head-of-line blocking', 'dynamic scheduling', 'basic block', 'VLIW'],
          notes: (
            <>
              <p>
                From Chapter 3, an ideal single-issue (<strong>scalar</strong>) pipeline asymptotically approaches{' '}
                <MathFormula tex="\text{IPC} \le 1.0" />. Once Dennard scaling ended around 2005 and thermal
                budgets capped clock frequencies near 4–6 GHz, improving single-thread latency required executing{' '}
                <strong>multiple instructions per clock cycle</strong> — a <strong>superscalar</strong>{' '}
                microarchitecture with width <MathFormula tex="W \in [4, 8]" /> (and up to 10-wide decode on
                Apple M4). Internally, complex ISA instructions are cracked into uniform RISC-like{' '}
                <strong>micro-operations (µops)</strong> fed into parallel arithmetic units (ALUs) and dedicated{' '}
                <strong>Address Generation Units (AGUs)</strong> that compute memory addresses like{' '}
                <code>[R0 + 8]</code>.
              </p>
              <p>
                Why isn’t a <em>static in-order</em> superscalar — or a compiler-scheduled <strong>VLIW</strong>{' '}
                (Very Long Instruction Word, like Intel Itanium, where the compiler statically bundles parallel
                operations) — enough to sustain <MathFormula tex="\text{IPC} \gg 1" /> on general-purpose code?
              </p>
              <ol>
                <li>
                  <strong>Dynamic cache-miss latency:</strong> The compiler cannot predict at compile time
                  whether a load hits L1 (4 cycles), L2 (14 cycles), L3 (45 cycles), or misses to DRAM (250+
                  cycles). In-order cores suffer <strong>head-of-line blocking</strong>: one cache-missing load
                  freezes every younger instruction behind it.
                </li>
                <li>
                  <strong>Unknown runtime pointer aliases:</strong> Without proving <code>p != q</code> across
                  function calls, a compiler cannot safely hoist a load past an older store. Hardware sees the
                  exact runtime addresses.
                </li>
                <li>
                  <strong>Short control-flow blocks:</strong> A <strong>basic block</strong> (a straight-line
                  sequence of instructions with one entry and one exit branch) averages only 4–7 instructions in
                  integer systems code (compilers, databases, kernels). Combining Chapter 3’s{' '}
                  <strong>branch prediction</strong> with <strong>out-of-order execution</strong> stitches
                  dozens of predicted basic blocks into a single 400–600+ instruction{' '}
                  <strong>dynamic scheduling window</strong> — effectively converting a linear instruction stream
                  into a live dataflow DAG on the fly!
                </li>
              </ol>
              <Callout kind="research" title="Wall’s Limits of ILP (ASPLOS 1991)">
                David Wall’s landmark study demonstrated that real integer programs expose massive latent
                parallelism <em>only</em> when hardware combines deep speculation (branch prediction), register
                renaming, and dynamic memory disambiguation — otherwise true dataflow chains and short basic
                blocks cap real IPC near ~1.5–2.0.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Limits of Instruction-Level Parallelism',
              authors: 'David W. Wall',
              venue: 'ASPLOS IV',
              year: 1991,
              note: 'Quantifies how register renaming, window size, branch prediction, and alias analysis bound extractable ILP.',
            },
          ],
        },
        {
          id: 'vliw-modulo-and-trace-caches',
          title: 'Static VLIW (Trace & Modulo Scheduling) vs. Dynamic Fetch Trace Caches',
          subtitle:
            'Before committing silicon to dynamic OoO schedulers, compilers attempted static VLIW bundles (Fisher 1981) — while wide superscalars solved multi-branch fetch via Trace Caches (Rotenberg et al. 1996).',
          tag: 'Graduate Architecture',
          fragments: 2,
          takeaway:
            'Trace & Modulo Scheduling excel on deterministic loops/AI accelerators (Ch. 12 Groq TSP) where latencies are fixed; general-purpose CPUs rely on dynamic OoO plus Trace/µop Caches to fetch past taken branches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. VLIW / EPIC: Trace &amp; Modulo Scheduling
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>Trace Scheduling (Fisher, 1981):</strong> Profile hot control-flow paths, schedule
                        wide multi-op bundles across branches, and emit <em>compensation code</em> at off-trace exits.
                      </li>
                      <li>
                        <strong>Modulo Scheduling (Software Pipelining):</strong> Overlap steady-state loop iterations
                        (load <MathFormula tex="i+2" />, compute <MathFormula tex="i+1" />, store <MathFormula tex="i" />)
                        with fixed Initiation Interval (<MathFormula tex="\text{II}" />).
                      </li>
                      <li>
                        <strong>Why It Lives On in AI Silicon (Ch. 12):</strong> General CPUs suffer unpredictable
                        cache misses, so Itanium struggled — yet <strong>Groq’s TSP (Ch. 12)</strong> removes caches
                        for deterministic SRAM so the compiler schedules every cycle statically!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Trace Caches (Rotenberg et al., MICRO 1996)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>The Fetch Bandwidth Wall:</strong> A 4–8-wide core hits a taken branch every ~5
                        instructions — a standard L1I cache can only deliver 1 contiguous line per cycle!
                      </li>
                      <li>
                        <strong>Dynamic Trace Cache:</strong> Indexes cache lines by <em>starting PC + branch
                        history</em> and stores instructions in <strong>dynamic execution order</strong> across up to
                        2–3 taken branches!
                      </li>
                      <li>
                        <strong>Modern Evolution:</strong> Shipped in Intel Pentium 4; modern Zen 5 &amp; Lion Cove
                        use decoupled <strong>Fetch Target Queues (FTQ)</strong> + multi-branch predictors feeding{' '}
                        <strong>µop Caches</strong> (Section 5.3.2).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderLeft: '3px solid var(--ok)' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <strong style={{ color: 'var(--ok)' }}>Architectural Synthesis:</strong>{' '}
                    Compile-time VLIW wins when memory latency is deterministic (DSP, <strong>Groq TSP</strong> in
                    Ch. 12); runtime OoO + Trace/µop-Cache fetch wins when pointer chasing and cache misses dominate
                    (CPUs).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['VLIW', 'EPIC', 'Trace Scheduling', 'Modulo Scheduling', 'Trace Cache', 'Groq TSP'],
          notes: (
            <>
              <p>
                A perennial PhD-seminar question asks: <em>If a compiler can see the entire function, why burn half the
                chip area on hardware Rename, Issue Queues, and a 600-entry ROB?</em>
              </p>
              <ul>
                <li>
                  <strong>Fisher (1981) Trace Scheduling &amp; Modulo Scheduling:</strong> Joseph Fisher’s{' '}
                  <em>Trace Scheduling</em> broke the basic-block ILP ceiling by profiling likely paths across
                  conditional branches and scheduling long VLIW instruction words globally, inserting repair{' '}
                  <em>compensation code</em> along side exits. For loops, <strong>Modulo Scheduling</strong> (Rau &amp;
                  Glaeser, 1981) interleaves prolog, steady-state kernel, and epilog iterations at a fixed Initiation
                  Interval (<MathFormula tex="\text{II}" />) without hardware OoO logic. Both techniques failed to
                  dethrone OoO on general-purpose servers (e.g., Intel Itanium / EPIC) because dynamic DRAM cache misses
                  stall an entire VLIW bundle in lockstep — yet they thrive today in deterministic accelerators like{' '}
                  <strong>Groq’s Tensor Streaming Processor (TSP, Ch. 12)</strong>!
                </li>
                <li>
                  <strong>Rotenberg, Bennett &amp; Smith (MICRO 1996) Trace Caches:</strong> Even with an ideal OoO
                  backend, the frontend cannot feed 8 µops/cycle if every 5th instruction is a taken branch jumping to
                  another cache line. A <strong>Trace Cache</strong> stores already-fetched (or post-decode) sequences in{' '}
                  <em>dynamic program order</em> across multiple predicted branches, delivering full-width fetch blocks
                  in 1 cycle without alignment or branch-boundary stalls.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Trace Scheduling: A Technique for Global Microcode Compaction',
              authors: 'Joseph A. Fisher',
              venue: 'IEEE Transactions on Computers, Vol. C-30, No. 7',
              year: 1981,
              note: 'Foundational compiler technique for VLIW / EPIC multi-block instruction scheduling.',
            },
            {
              label: 'Trace Cache: A Low Latency Approach to High Bandwidth Instruction Fetching',
              authors: 'Eric Rotenberg, Steve Bennett & James E. Smith',
              venue: 'MICRO-29',
              year: 1996,
              note: 'Solved the multi-branch-per-cycle fetch bottleneck for wide superscalar processors.',
            },
          ],
        },
        {
          id: 'true-vs-false-dependencies',
          title: 'True Dataflow (RAW) vs. False Name Dependencies (WAR & WAW)',
          subtitle:
            'Architectural general-purpose registers (GPRs) are scarce (only 16 in x86-64). Compilers recycle register names constantly, manufacturing artificial WAR and WAW hazards.',
          tag: 'Core Insight',
          fragments: 1,
          takeaway:
            'RAW is an unbreakable law of dataflow; WAR and WAW are illusions caused by reusing finite architectural register names.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title">Before Renaming (Architectural Names)</div>
                  <DependencyGraphSvg renamed={false} />
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">After Hardware Renaming (Physical Tags)</div>
                  <DependencyGraphSvg renamed={true} />
                </div>
              </Fragment>
            </div>
          ),
          terms: ['RAW', 'WAR', 'WAW', 'true dependency', 'anti-dependency', 'output dependency', 'SSA'],
          notes: (
            <>
              <p>
                Examine the 4-instruction sequence on the left — a pattern compilers emit in every loop body
                because x86-64 provides only <strong>16 architectural general-purpose registers (GPRs)</strong>{' '}
                (and even ARM64 / RISC-V provide only 31):
              </p>
              <ul>
                <li>
                  <strong>True Dependency (RAW — Read-After-Write):</strong> <code>I1 (ADD)</code> genuinely
                  needs the value loaded into <code>R1</code> by <code>I0 (LD)</code>. Likewise,{' '}
                  <code>I3 (SUB)</code> needs the product computed by <code>I2 (MUL)</code>. No hardware trick
                  can compute <code>ADD</code> before its operand exists (short of speculative{' '}
                  <em>value prediction</em> — guessing a load’s return value ahead of time, which is rarely
                  shipped in commercial CPUs due to validation complexity and squash cost).
                </li>
                <li>
                  <strong>Anti-Dependency (WAR — Write-After-Read):</strong> <code>I2 (MUL)</code> writes{' '}
                  <code>R1</code> after <code>I1 (ADD)</code> reads <code>R1</code>. If <code>I2</code> ran
                  early and overwrote a single shared storage slot <code>R1</code>, <code>I1</code> would read
                  the wrong value!
                </li>
                <li>
                  <strong>Output Dependency (WAW — Write-After-Write):</strong> Both <code>I0 (LD)</code> and{' '}
                  <code>I2 (MUL)</code> write <code>R1</code>. If <code>I2</code> finished first and{' '}
                  <code>I0</code> finished later, <code>I0</code> would clobber <code>R1</code> with the stale
                  load value!
                </li>
              </ul>
              <Callout kind="invariant" title="Register Renaming Is Hardware SSA Form">
                <strong>Static Single Assignment (SSA)</strong> is a program representation (familiar from modern
                compilers like LLVM) in which every variable is assigned <em>at most once</em>, so each write
                creates a fresh version (<code>r1_v1</code>, <code>r1_v2</code>). By giving every dynamic write
                its own fresh physical register (<code>P32</code> for <code>I0</code>, <code>P34</code> for{' '}
                <code>I2</code>), the CPU dynamically transforms register-reusing machine code into SSA form in
                silicon — eliminating <strong>100% of WAR and WAW hazards</strong> forever!
              </Callout>
            </>
          ),
        },
        {
          id: 'rename-stage-anatomy',
          title: 'Inside the Rename Stage: RAT, PRF, Ready Bits & Intra-Group Renaming',
          subtitle:
            'How silicon wires a 16-entry Register Alias Table (RAT), a Free List FIFO, and a 256+ entry Physical Register File (PRF) to rename 4–8 instructions in a single clock cycle.',
          tag: 'Hardware Anatomy',
          takeaway:
            'Renaming is pure pointer indirection: sources read RAT tags (with intra-group bypass for same-cycle writers), destinations pop fresh PRF slots with Ready=0, and an empty Free List stalls Fetch.',
          visual: <RenameStageAnatomySvg />,
          terms: ['RAT', 'PRF', 'Ready bit', 'Free List', 'intra-group renaming', 'Free List stall'],
          notes: (
            <>
              <p>
                Before stepping through a multi-instruction trace, picture the four hardware structures wired
                together inside the <strong>Rename</strong> pipeline stage:
              </p>
              <ol>
                <li>
                  <strong>Front-End Register Alias Table (RAT):</strong> A tiny, fast table indexed by
                  architectural register number (only 16 rows for x86-64 GPRs, 31 for ARM64). Each row holds a
                  ~9-bit pointer to whichever physical register currently holds that architectural register’s
                  latest value.
                </li>
                <li>
                  <strong>Unified Physical Register File (PRF) + Ready-Bit Array:</strong> A large SRAM array of{' '}
                  <strong>256–512+ physical registers</strong> (<code>P0..P255+</code>) holding both committed
                  values and speculative in-flight results. Each slot has a 1-bit <strong>Ready flag</strong>{' '}
                  cleared to <code>0</code> at Rename and flipped to <code>1</code> when the producer finishes
                  executing.
                </li>
                <li>
                  <strong>Free List FIFO &amp; Exhaustion Stalls:</strong> A circular queue of currently unused
                  physical register numbers. Every destination write pops one fresh tag. If hundreds of
                  register-writing instructions pile up behind a DRAM miss and the Free List runs empty, Rename
                  exerts backpressure and <strong>stalls the Frontend</strong> until older instructions retire
                  and return registers!
                </li>
                <li>
                  <strong>Same-Cycle Intra-Group Renaming:</strong> When a 4-to-8-wide core renames multiple
                  instructions in the <em>exact same clock cycle</em>, younger slot <code>k</code> cannot wait a
                  full cycle for older slot <code>j &lt; k</code> to write the RAT. Hardware runs an{' '}
                  <MathFormula tex="O(W^2)" /> network of source-vs-destination comparators across the group and
                  multiplexes slot <code>j</code>’s brand-new physical tag directly into slot <code>k</code>!
                </li>
              </ol>
              <Callout kind="invariant" title="Preview: Why Rename Saves ‘Old Phys’ in the Reorder Buffer (ROB)">
                Whenever an instruction overwrites <code>RAT[R1]</code> from <code>P1</code> to <code>P32</code>,
                it records the overwritten tag (<code>Old Phys = P1</code>) in an in-order FIFO called the{' '}
                <strong>Reorder Buffer (ROB)</strong> — covered in full in Section 5.2. That saved tag tells the
                core both <em>which</em> register to recycle on commit and how to roll back cleanly on a fault!
              </Callout>
            </>
          ),
        },
        {
          id: 'rat-and-prf-renaming',
          title: 'Worked Trace: Front-End RAT, Free List & Physical Register Reclamation',
          subtitle:
            'Step through how the Rename stage maps our 4-instruction loop onto fresh physical registers while tracking Old Phys tags for safe retirement.',
          tag: 'Hardware Mechanism',
          takeaway:
            'Every destination write pops a fresh physical register from the Free List, updates the RAT, and records the previous mapping in the ROB so it is reclaimed ONLY when the overwriting instruction commits.',
          visual: (
            <StateTrace
              title="Dynamic Register Renaming: Front-End RAT, Free List & Renamed µops"
              columns={['Structure / Register', 'Current State', 'Update']}
              steps={[
                {
                  label: 'Initial State',
                  summary:
                    'Architectural registers R0–R7 map 1-to-1 to committed physical registers P0–P7. Free List holds unused physical registers [P32..P36].',
                  state: {
                    'RAT[R1]': 'P1 (committed)',
                    'RAT[R2]': 'P2 (committed)',
                    'RAT[R6]': 'P6 (committed)',
                    'Free List Head': '[P32, P33, P34, P35, P36]',
                    'Emitted µop': '(ready for dispatch)',
                  },
                },
                {
                  label: 'Rename I0: LD R1, [R0]',
                  summary:
                    'Source R0 looks up RAT[R0] = P0. Destination R1 pops P32 from Free List, saves Old Phys = P1 into ROB#1, and updates RAT[R1] → P32.',
                  state: {
                    'RAT[R1]': 'P32 (old P1 saved in ROB#1)',
                    'RAT[R2]': 'P2 (committed)',
                    'RAT[R6]': 'P6 (committed)',
                    'Free List Head': '[P33, P34, P35, P36]',
                    'Emitted µop': 'LD P32, [P0]',
                  },
                },
                {
                  label: 'Rename I1: ADD R2, R1, R3',
                  summary:
                    'Sources look up RAT: R1 → P32 (true RAW tag!), R3 → P3. Dest R2 pops P33, saves Old Phys = P2 into ROB#2, updates RAT[R2] → P33.',
                  state: {
                    'RAT[R1]': 'P32 (old P1 saved in ROB#1)',
                    'RAT[R2]': 'P33 (old P2 saved in ROB#2)',
                    'RAT[R6]': 'P6 (committed)',
                    'Free List Head': '[P34, P35, P36]',
                    'Emitted µop': 'ADD P33, P32, P3',
                  },
                },
                {
                  label: 'Rename I2: MUL R1, R4, R5',
                  summary:
                    'WAW & WAR eliminated! Sources R4 → P4, R5 → P5. Dest R1 pops fresh P34, saves Old Phys = P32 into ROB#3, and overwrites RAT[R1] → P34.',
                  status: 'ok',
                  state: {
                    'RAT[R1]': 'P34 (old P32 saved in ROB#3!)',
                    'RAT[R2]': 'P33 (old P2 saved in ROB#2)',
                    'RAT[R6]': 'P6 (committed)',
                    'Free List Head': '[P35, P36]',
                    'Emitted µop': 'MUL P34, P4, P5',
                  },
                },
                {
                  label: 'Rename I3: SUB R6, R1, R7',
                  summary:
                    'Source R1 reads the UPDATED RAT[R1] = P34 (never P32!). Dest R6 pops P35, saves Old Phys = P6 into ROB#4, updates RAT[R6] → P35.',
                  status: 'ok',
                  state: {
                    'RAT[R1]': 'P34 (old P32 saved in ROB#3!)',
                    'RAT[R2]': 'P33 (old P2 saved in ROB#2)',
                    'RAT[R6]': 'P35 (old P6 saved in ROB#4)',
                    'Free List Head': '[P36]',
                    'Emitted µop': 'SUB P35, P34, P7',
                  },
                },
              ]}
            />
          ),
          terms: ['RAT', 'PRF', 'Free List', 'Old Phys', 'move elimination', 'zero idiom'],
          notes: (
            <>
              <p>
                Modern superscalar cores rename <strong>4 to 8 instructions simultaneously every cycle</strong>{' '}
                using a merged <strong>Physical Register File (PRF)</strong> pioneered in the{' '}
                <strong>MIPS R10000 (1996)</strong> and now universal across Intel (Sandy Bridge → Lion Cove),
                AMD (Zen → Zen 5), and Apple Silicon.
              </p>
              <ul>
                <li>
                  <strong>Why PRFs are huge (240–380+ registers):</strong> To keep 400–600 instructions in flight
                  simultaneously, every in-flight instruction that writes a register needs its own physical slot
                  alongside the 16–32 committed architectural values. For example, x86-64 exposes only 16
                  architectural GPRs, yet AMD Zen 5 implements a <strong>240-entry</strong> integer PRF, Intel
                  Golden Cove implements <strong>280</strong> (plus 300+ vector/FP entries), and Apple M-series
                  P-cores implement <strong>~380+</strong> integer physical registers!
                </li>
                <li>
                  <strong>Zero-cycle <code>MOV</code> &amp; Zero-Idiom Elimination:</strong> Because the RAT is
                  just a pointer table, a register-to-register copy (<code>MOV R2, R1</code>) doesn’t even need
                  an ALU! The renamer simply copies the pointer <code>RAT[R2] ← RAT[R1]</code> (with reference
                  counting so the shared physical register isn’t freed early) — achieving{' '}
                  <strong>0-cycle execution latency and zero ALU port pressure</strong>. Similarly, compilers
                  zero a register via <code>XOR EAX, EAX</code> (on x86-64, writing 32-bit <code>EAX</code>{' '}
                  automatically zero-extends the upper 32 bits of 64-bit <code>RAX</code> in just 2 bytes!).
                  Naively, <code>XOR EAX, EAX</code> looks like a false read dependency on the old value of{' '}
                  <code>RAX</code> even though <code>x ^ x</code> is always <code>0</code>; modern renamers
                  recognize this <strong>zero idiom</strong> at Rename and point <code>RAT[RAX]</code> straight
                  at a hardwired physical zero register — breaking the dependency in 0 cycles!
                </li>
              </ul>
              <Callout kind="invariant" title="When Is It Safe to Free a Physical Register?">
                Suppose <code>I0</code> allocated <code>P32</code> for <code>R1</code>, and <code>I2</code>{' '}
                later overwrote <code>R1</code> with <code>P34</code> (saving <code>Old Phys = P32</code> in{' '}
                <code>ROB#3</code>). You <strong>CANNOT</strong> return <code>P32</code> to the Free List when{' '}
                <code>I2</code> executes — older instruction <code>I1</code> might still be waiting to read{' '}
                <code>P32</code>, or <code>I1</code> might raise an exception requiring <code>R1 = P32</code>!{' '}
                <code>P32</code> is reclaimed <strong>strictly when <code>I2</code> commits</strong> at the ROB
                head, at which point every older reader has already committed.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The MIPS R10000 Superscalar Microprocessor',
              authors: 'Kenneth C. Yeager',
              venue: 'IEEE Micro, Vol. 16, No. 2',
              year: 1996,
              note: 'Canonical architecture of unified Physical Register File (PRF) + RAT + Free List + Active List (ROB).',
            },
          ],
        },
        {
          id: 'breaking-raw-ilp-example',
          title: 'Worked Code Example: Breaking Loop-Carried RAW Dependencies for 4× ILP',
          subtitle:
            'Hardware register renaming eliminates WAR/WAW automatically, but ONLY software restructuring can break a true loop-carried RAW bottleneck.',
          tag: 'Systems Performance',
          takeaway:
            'Splitting one accumulator (sum += a[i]) into four independent accumulators (sum0..sum3) unlocks 4 parallel renamed dataflow chains — delivering up to 4× speedup on the exact same CPU core.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
              <CodeWalkthrough
                title="Exposing ILP to the Hardware Renamer (C / C++)"
                filename="sum_ilp.c"
                language="c"
                code={`// Slow: 1 loop-carried RAW chain (4c FP add latency)
double sum_serial(const double *a, size_t n) {
  double sum = 0.0;
  for (size_t i = 0; i < n; i++)
    sum += a[i];        // RAW: iter i+1 waits 4c on iter i!
  return sum;
}

// Fast (4x): 4 independent RAW chains overlap via PRF!
double sum_4way(const double *a, size_t n) {
  double s0 = 0, s1 = 0, s2 = 0, s3 = 0;
  for (size_t i = 0; i + 3 < n; i += 4) {
    s0 += a[i];     s1 += a[i+1];  // 4 independent
    s2 += a[i+2];   s3 += a[i+3];  // renamed chains!
  }
  return (s0 + s1) + (s2 + s3);
}`}
                steps={[
                  {
                    title: 'Loop-Carried RAW Bottleneck',
                    lines: [3, 4, 5],
                    tag: '0.25 adds/cyc',
                    explanation:
                      'Even with 300 physical registers, each iteration reads the exact sum produced by the previous iteration. A 4-cycle pipelined FP adder stalls 3 of every 4 cycles!',
                  },
                  {
                    title: '4 Independent Accumulators',
                    lines: [11, 12, 13, 14],
                    tag: '1.0+ adds/cyc (4×)',
                    explanation:
                      'Register renaming gives s0..s3 four completely separate physical chains. All 4 FP adds enter the pipelined adders on consecutive cycles, achieving 4× throughput!',
                  },
                  {
                    title: 'Final Tree Reduction',
                    lines: [16],
                    tag: 'Note: FP associativity',
                    explanation:
                      'Compilers refuse to auto-split IEEE-754 floating-point sums unless -ffast-math is enabled because (a+b)+c != a+(b+c) under rounding — so engineers do this manually in hot loops!',
                  },
                ]}
              />
              <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div className="panel-box-title">Hardware Dataflow Graph: 1 Chain vs. 4 Chains</div>
                <IlpUnrollSvg />
              </div>
            </div>
          ),
          terms: ['loop-carried RAW', 'loop unrolling', 'accumulator splitting', 'ILP', 'latency bound'],
          notes: (
            <>
              <p>
                This is one of the highest-leverage practical applications of out-of-order microarchitecture in
                production C++, Rust, and database engines (checksums, dot products, hash aggregations, neural
                network reductions):
              </p>
              <ul>
                <li>
                  <strong>Latency-Bound vs. Throughput-Bound:</strong> On a modern x86/ARM core, a 64-bit
                  floating-point <code>ADDSD</code> (or <code>FMA</code>) takes <strong>4 cycles of latency</strong>{' '}
                  but the core has <strong>2 pipelined FP units</strong> (throughput = 2 ops/cycle!). To saturate
                  the pipeline, you need at least{' '}
                  <MathFormula tex="\text{Latency} \times \text{Throughput} = 4 \times 2 = 8" /> independent
                  in-flight chains!
                </li>
                <li>
                  <strong>Why the compiler didn’t do it for you:</strong> Floating-point addition is{' '}
                  <em>not associative</em> under IEEE-754 rounding, so <code>gcc -O3</code> and{' '}
                  <code>rustc --release</code> are legally forbidden from rewriting <code>sum_serial</code> into{' '}
                  <code>sum_4way</code>! Even for integer CRC32 / polynomial hashes, unrolling into 4 independent
                  accumulators routinely yields a <strong>3–4× single-thread speedup</strong> without changing a
                  single algorithm.
                </li>
              </ul>
              <Callout kind="production" title="Rule of Thumb for Hot Reduction Loops">
                If <code>perf stat</code> shows low IPC (~0.5–1.0) with high L1 cache hit rates (not memory-bound!),
                suspect a <strong>loop-carried RAW latency chain</strong>. Breaking the recurrence into 4–8
                independent accumulators immediately lets the OoO renamer and pipelined execution units fly at
                full width!
              </Callout>
            </>
          ),
        },
        {
          id: 'ilp-renaming-check',
          title: 'Retrieval Check: Name Dependencies & Physical Register Reclamation',
          subtitle:
            'Verify which hazards hardware register renaming eliminates and the exact instant a physical register can safely return to the Free List.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An OoO core renames: I0: LD R1,[R0] (alloc P32, old P1), I1: ADD R2,R1,R3 (reads P32, alloc P33, old P2), I2: MUL R1,R4,R5 (alloc P34, old P32). While I0 is stalled on an L2 miss, I2 executes out of order and finishes writing P34 = 42 on Cycle 5."
              prompt="Which dependency was eliminated by allocating P34, and when is it safe for hardware to return P32 (I0’s destination) to the Free List?"
              options={[
                {
                  id: 'a',
                  label: 'Eliminates RAW (I0→I1); P32 is freed immediately on Cycle 5 as soon as I2 writes P34',
                  detail: 'Confuses true dataflow with false hazards and frees P32 while I1 still needs it',
                },
                {
                  id: 'b',
                  label: 'Eliminates WAR/WAW on R1; P32 is freed as soon as I0 loads from L2 and broadcasts P32',
                  detail: 'Would recycle P32 before I1 even finishes reading it or before an exception on I1 is ruled out',
                },
                {
                  id: 'c',
                  label: 'Eliminates WAR (I1→I2) & WAW (I0→I2); P32 is freed strictly when I2 commits at ROB head',
                  detail: 'Guarantees every older reader (I1) has already read P32 and committed cleanly without faulting',
                },
                {
                  id: 'd',
                  label: 'Eliminates RAW/WAR/WAW; P32 is freed when Rename updates RAT[R1] → P34',
                  detail: 'Would overwrite P32 before I0 even writes its loaded value into P32',
                },
              ]}
              correctId="c"
              explanation="Allocating a fresh physical register P34 for I2 breaks both the WAR (I1 reads old R1, I2 writes R1) and WAW (I0 writes R1, I2 writes R1) false name dependencies, while preserving the true RAW dependency (I1 still reads P32). Hardware saves Old Phys = P32 inside I2’s ROB entry and returns P32 to the Free List ONLY when I2 commits at the ROB head — guaranteeing that older reader I1 has already executed and committed without raising an exception!"
            />
          ),
          terms: ['RAW', 'WAR', 'WAW', 'Old Phys', 'Free List', 'reclamation'],
          notes: (
            <p>
              This reclamation invariant — <strong>free <code>Old Phys</code> only when the overwriting writer
              commits</strong> — is one of the cleanest hardware proofs in computer architecture. Because
              instructions retire in strict program order, the instant <code>I2</code> reaches the ROB head, no
              older instruction (such as <code>I1</code>) can still be in flight, and no younger instruction can
              ever name <code>P32</code> (since <code>RAT[R1]</code> already moved to <code>P34</code> at
              Rename). Thus <code>P32</code> is mathematically dead and 100% safe to recycle!
            </p>
          ),
        },
      ],
    },
  ],
};
