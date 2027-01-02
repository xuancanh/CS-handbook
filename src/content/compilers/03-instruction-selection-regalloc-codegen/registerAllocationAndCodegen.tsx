import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { GraphColorRegAllocLab } from './labs/GraphColorRegAllocLab';

function FourVarWarmupSvg() {
  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Four-variable worked example showing IR instructions I1 to I5, live intervals across program points, and a 2-colorable path interference graph a-b-x-c using only R0 and R1"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="262"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Warm-Up: Packing 4 Variables (a, b, x, c) into Only K = 2 Registers (R0, R1)
      </text>

      {/* Left: Tiny IR */}
      <rect x="22" y="44" width="218" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="36" y="64" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        1. TINY IR PROGRAM
      </text>
      {[
        'I1: a = load [p]',
        'I2: b = load [q]',
        'I3: x = a + b',
        'I4: c = b + 5',
        'I5: return x + c',
      ].map((line, i) => (
        <text
          key={line}
          x="36"
          y={94 + i * 28}
          fontSize="10.2"
          fontWeight="600"
          fontFamily="var(--font-mono)"
          fill="var(--text)"
        >
          {line}
        </text>
      ))}
      <text x="36" y="238" fontSize="8.9" fill="var(--text-secondary)">
        After I3, a is dead -&gt; R0 is free!
      </text>

      {/* Middle: Live Intervals */}
      <rect x="256" y="44" width="302" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="270" y="64" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        2. LIVE INTERVALS (I1..I5)
      </text>
      {[1, 2, 3, 4, 5].map((pt, i) => {
        const gx = 316 + i * 50;
        return (
          <g key={pt}>
            <line x1={gx} y1={74} x2={gx} y2={208} stroke="var(--border)" strokeDasharray="3 3" />
            <text x={gx} y={84} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              I{pt}
            </text>
          </g>
        );
      })}
      {[
        { name: 'a', x1: 316, x2: 416, reg: 'R0', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { name: 'b', x1: 366, x2: 466, reg: 'R1', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
        { name: 'x', x1: 416, x2: 516, reg: 'R0', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { name: 'c', x1: 466, x2: 516, reg: 'R1', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
      ].map((iv, idx) => {
        const y = 98 + idx * 27;
        return (
          <g key={iv.name}>
            <text x="274" y={y + 13} fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {iv.name}
            </text>
            <rect x={iv.x1} y={y} width={iv.x2 - iv.x1} height={18} rx="5" fill={iv.fill} stroke={iv.stroke} strokeWidth="1.5" />
            <text x={(iv.x1 + iv.x2) / 2} y={y + 12.5} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={iv.stroke}>
              {iv.reg}
            </text>
          </g>
        );
      })}
      <text x="270" y="230" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Max live at any point = 2 (matches K=2)
      </text>
      <text x="270" y="244" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x starts as a dies; c starts as b dies
      </text>

      {/* Right: Path Interference Graph a - b - x - c */}
      <rect x="574" y="44" width="244" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="588" y="64" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        3. INTERFERENCE GRAPH
      </text>

      <line x1="628" y1="112" x2="764" y2="112" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="764" y1="112" x2="764" y2="188" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="764" y1="188" x2="628" y2="188" stroke="var(--border-strong)" strokeWidth="2" />

      {[
        { id: 'a', reg: 'R0', cx: 628, cy: 112, fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { id: 'b', reg: 'R1', cx: 764, cy: 112, fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
        { id: 'x', reg: 'R0', cx: 764, cy: 188, fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { id: 'c', reg: 'R1', cx: 628, cy: 188, fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.cx} cy={n.cy} r={24} fill={n.fill} stroke={n.stroke} strokeWidth="1.9" />
          <text x={n.cx} y={n.cy - 2} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
          <text x={n.cx} y={n.cy + 12} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={n.stroke}>
            {n.reg}
          </text>
        </g>
      ))}
      <text x="696" y="236" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Path a—b—x—c: 2-colorable! (0 spills)
      </text>
    </svg>
  );
}

function InterferenceGraphColorSvg() {
  const intervals = [
    { name: 'v0', def: 1, lastUse: 3, x1: 112, x2: 244, reg: 'R0', tone: 'accent' as const },
    { name: 'v1', def: 1, lastUse: 5, x1: 112, x2: 376, reg: 'R1', tone: 'ok' as const },
    { name: 'v2', def: 2, lastUse: 4, x1: 178, x2: 310, reg: 'R2', tone: 'purple' as const },
    { name: 'v3', def: 4, lastUse: 6, x1: 310, x2: 432, reg: 'R0', tone: 'accent' as const },
    { name: 'v4', def: 5, lastUse: 6, x1: 376, x2: 432, reg: 'R2', tone: 'purple' as const },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
  };

  const nodes = [
    { id: 'v0', x: 562, y: 98, reg: 'R0', tone: 'accent' as const },
    { id: 'v1', x: 676, y: 98, reg: 'R1', tone: 'ok' as const },
    { id: 'v2', x: 619, y: 174, reg: 'R2', tone: 'purple' as const },
    { id: 'v3', x: 562, y: 246, reg: 'R0', tone: 'accent' as const },
    { id: 'v4', x: 742, y: 222, reg: 'R2', tone: 'purple' as const },
  ];

  const edges: Array<[string, string]> = [
    ['v0', 'v1'],
    ['v0', 'v2'],
    ['v1', 'v2'],
    ['v1', 'v3'],
    ['v2', 'v3'],
    ['v1', 'v4'],
    ['v3', 'v4'],
  ];

  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Live ranges of five virtual registers mapped onto a 3-colorable interference graph using three physical registers R0, R1, and R2"
    >
      <defs>
        <marker
          id="comp3-ig-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="294"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        From Live Ranges (Liveness) to Interference Graph G(V, E) · K = 3 Physical Registers
      </text>

      {/* Left Panel: Live Intervals */}
      <rect
        x="22"
        y="44"
        width="436"
        height="244"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text x="36" y="64" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        LIVE INTERVALS ACROSS PROGRAM POINTS I1..I6
      </text>

      {[1, 2, 3, 4, 5, 6].map((pt, i) => {
        const gx = 112 + i * 64;
        return (
          <g key={pt}>
            <line x1={gx} y1={74} x2={gx} y2={236} stroke="var(--border)" strokeDasharray="3 3" />
            <text x={gx} y={86} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              I{pt}
            </text>
          </g>
        );
      })}

      <rect x="234" y="72" width="22" height="168" rx="4" fill="var(--warn-soft)" fillOpacity="0.45" />
      <text x="245" y="254" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Peak=3
      </text>

      {intervals.map((iv, idx) => {
        const y = 104 + idx * 28;
        const p = palette[iv.tone];
        return (
          <g key={iv.name}>
            <text x="38" y={y + 12} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {iv.name}
            </text>
            <rect
              x={iv.x1}
              y={y}
              width={iv.x2 - iv.x1}
              height={17}
              rx={5}
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1.5"
            />
            <text
              x={(iv.x1 + iv.x2) / 2}
              y={y + 12}
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={p.stroke}
            >
              {iv.reg}
            </text>
          </g>
        );
      })}

      <text x="36" y="274" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        v0 &amp; v3 disjoint -&gt; reuse R0 · v2 &amp; v4 disjoint -&gt; reuse R2
      </text>

      <line x1="464" y1="166" x2="494" y2="166" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#comp3-ig-arr)" />

      {/* Right Panel: Interference Graph */}
      <rect
        x="500"
        y="44"
        width="318"
        height="244"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text x="514" y="64" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        INTERFERENCE GRAPH (3-COLORED)
      </text>

      {edges.map(([a, b]) => {
        const na = nodes.find((n) => n.id === a);
        const nb = nodes.find((n) => n.id === b);
        if (!na || !nb) return null;
        return (
          <line
            key={`${a}-${b}`}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke="var(--border-strong)"
            strokeWidth="1.7"
          />
        );
      })}

      {nodes.map((n) => {
        const p = palette[n.tone];
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={22} fill={p.fill} stroke={p.stroke} strokeWidth="1.8" />
            <text x={n.x} y={n.y - 2} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {n.id}
            </text>
            <text x={n.x} y={n.y + 11} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={p.stroke}>
              {n.reg}
            </text>
          </g>
        );
      })}

      <text x="659" y="278" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Edge (u, v) iff u is live at definition of v
      </text>
    </svg>
  );
}

function ChaitinBriggsLoopSvg() {
  const boxes = [
    { id: 'build', x: 26, y: 74, w: 102, label: '1. Build', sub: 'IG + moves', fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' },
    { id: 'simplify', x: 152, y: 74, w: 112, label: '2. Simplify', sub: 'deg < K peel', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    { id: 'coalesce', x: 288, y: 74, w: 112, label: '3. Coalesce', sub: 'Briggs/George', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    { id: 'freeze', x: 424, y: 74, w: 102, label: '4. Freeze', sub: 'drop MOVE', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    { id: 'potspill', x: 550, y: 74, w: 122, label: '5. Pot. Spill', sub: 'min cost/deg', fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    { id: 'select', x: 696, y: 74, w: 114, label: '6. Select', sub: 'pop & color', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  ];

  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="State loop of the six Chaitin-Briggs Iterated Register Coalescing phases: Build, Simplify, Coalesce, Freeze, Potential Spill, Select, and rewrite loop on Actual Spill"
    >
      <defs>
        <marker id="comp3-irc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="comp3-irc-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="202" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="24" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Iterated Register Coalescing (IRC): The 6 Chaitin–Briggs Phases
      </text>

      {/* Forward arrows */}
      {boxes.slice(0, -1).map((b, i) => {
        const next = boxes[i + 1];
        return (
          <line
            key={b.id}
            x1={b.x + b.w + 2}
            y1={100}
            x2={next.x - 4}
            y2={100}
            stroke="var(--text-muted)"
            strokeWidth="1.6"
            markerEnd="url(#comp3-irc-arr)"
          />
        );
      })}

      {/* Freeze / Pot Spill loop back to Simplify */}
      <path
        d="M 475 72 L 475 50 L 208 50 L 208 70"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeDasharray="4 3"
        markerEnd="url(#comp3-irc-arr)"
      />
      <text x="342" y="45" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        unblocks more deg &lt; K nodes
      </text>

      {/* Actual Spill rewrite loop from Select -> Build */}
      <path
        d="M 753 128 L 753 176 L 77 176 L 77 132"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="1.6"
        markerEnd="url(#comp3-irc-warn)"
      />
      <rect x="298" y="160" width="248" height="26" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="422" y="177" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Actual Spill -&gt; rewrite loads/stores &amp; rebuild
      </text>

      {/* Phase boxes */}
      {boxes.map((b) => (
        <g key={b.id}>
          <rect x={b.x} y={b.y} width={b.w} height={52} rx="8" fill={b.fill} stroke={b.stroke} strokeWidth="1.6" />
          <text x={b.x + b.w / 2} y={b.y + 22} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
            {b.label}
          </text>
          <text x={b.x + b.w / 2} y={b.y + 39} textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {b.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function StackFrameSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="System V AMD64 stack frame layout growing downward from high addresses to low addresses, showing caller frame, return address, callee-saved register slot, local variables, aligned RSP, and the 128-byte Red Zone"
    >
      <rect x="8" y="8" width="824" height="226" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        x86-64 System V Stack Frame Anatomy (Stack Grows Downward: High -&gt; Low Address)
      </text>

      {/* Stack boxes arranged left-to-right or vertical stack column */}
      {/* Vertical stack on left */}
      <text x="58" y="54" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        HIGH ADDR
      </text>
      <line x1="82" y1="62" x2="82" y2="206" stroke="var(--text-muted)" strokeWidth="1.5" />
      <text x="58" y="218" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        LOW ADDR
      </text>

      {[
        { y: 48, h: 30, label: 'Caller Frame (args 7+ on stack)', fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' },
        { y: 80, h: 30, label: 'Return Address (pushed by `call`)  [8B]', fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
        { y: 112, h: 30, label: 'Saved Callee-Saved Regs (push rbx) [8B -> 16B aligned!]', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { y: 144, h: 30, label: 'Local Variables / Spill Slots (sub rsp, N)', fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
        { y: 176, h: 36, label: '128-Byte Red Zone (below rsp — leaf funcs ONLY)', fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
      ].map((slot) => (
        <g key={slot.label}>
          <rect x="116" y={slot.y} width="414" height={slot.h} rx="6" fill={slot.fill} stroke={slot.stroke} strokeWidth="1.4" />
          <text x="323" y={slot.y + slot.h / 2 + 4} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {slot.label}
          </text>
        </g>
      ))}

      {/* RSP marker */}
      <line x1="534" y1="175" x2="578" y2="175" stroke="var(--accent)" strokeWidth="2" />
      <text x="584" y="179" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        RSP (16B aligned before next call)
      </text>

      {/* Right legend box */}
      <rect x="556" y="48" width="260" height="114" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="572" y="69" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        REGISTER SURVIVAL RULE
      </text>
      <text x="572" y="90" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        Caller-Saved (scratchpads):
      </text>
      <text x="572" y="106" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        rax, rcx, rdx, rsi, rdi, r8-r11
      </text>
      <text x="572" y="128" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Callee-Saved (must restore!):
      </text>
      <text x="572" y="144" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        rbx, rbp, r12-r15 (push/pop)
      </text>
      <text x="556" y="202" fontSize="8.8" fill="var(--text-secondary)">
        * AAPCS64 (ARM64) &amp; Win64 have no Red Zone.
      </text>
    </svg>
  );
}

function BoltAndCfiSvg() {
  return (
    <svg
      viewBox="0 0 840 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of function basic-block layout before and after BOLT post-link reordering, paired with a compact .eh_frame CFI unwind table showing CFA and saved rbx rules across PC addresses"
    >
      <rect x="8" y="8" width="824" height="240" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Left: BOLT Hot/Cold Cache-Line Splitting */}
      <rect x="22" y="24" width="420" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="46" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        A. BOLT POST-LINK HOT / COLD LAYOUT
      </text>

      {/* Before */}
      <text x="38" y="72" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        Before BOLT (interleaved — wastes I-cache line!)
      </text>
      <rect x="38" y="80" width="90" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="83" y="100" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        HOT A
      </text>
      <rect x="134" y="80" width="112" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="190" y="100" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        COLD err (0.1%)
      </text>
      <rect x="252" y="80" width="90" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="297" y="100" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        HOT B
      </text>
      <rect x="348" y="80" width="76" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="386" y="100" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        COLD log
      </text>

      {/* After */}
      <text x="38" y="140" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        After BOLT (LBR-guided — dense hot cache line!)
      </text>
      <rect x="38" y="148" width="92" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="84" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        HOT A
      </text>
      <rect x="134" y="148" width="92" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="180" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        HOT B
      </text>
      <text x="236" y="168" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ...next hot fn...
      </text>
      <rect x="38" y="188" width="212" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="144" y="206" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        .text.cold: COLD err | COLD log (far page)
      </text>

      {/* Right: .eh_frame CFI Table */}
      <rect x="458" y="24" width="360" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="474" y="46" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        B. .eh_frame CFI UNWIND RULES (UPDATED BY BOLT)
      </text>

      {/* Table Header */}
      <rect x="472" y="60" width="332" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="484" y="77" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PC Offset
      </text>
      <text x="580" y="77" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CFA Rule
      </text>
      <text x="688" y="77" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Saved Regs
      </text>

      {[
        { pc: 'fn+0x00', cfa: 'rsp + 8', regs: 'ret @ CFA-8', y: 92, tone: 'var(--bg-elevated)', stroke: 'var(--border)' },
        { pc: 'fn+0x01', cfa: 'rsp + 16', regs: 'rbx @ CFA-16', y: 126, tone: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { pc: 'fn+0x0c', cfa: 'rsp + 8', regs: 'rbx restored', y: 160, tone: 'var(--ok-soft)', stroke: 'var(--ok)' },
      ].map((r) => (
        <g key={r.pc}>
          <rect x="472" y={r.y} width="332" height="28" rx="5" fill={r.tone} stroke={r.stroke} strokeWidth="1.2" />
          <text x="484" y={r.y + 18} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.pc}
          </text>
          <text x="580" y={r.y + 18} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.cfa}
          </text>
          <text x="688" y={r.y + 18} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {r.regs}
          </text>
        </g>
      ))}
      <text x="474" y="212" fontSize="8.9" fill="var(--text-secondary)">
        Zero runtime cost on happy path; unwinder reads
      </text>
      <text x="474" y="224" fontSize="8.9" fill="var(--text-secondary)">
        table only when an exception or profiler walks frames.
      </text>
    </svg>
  );
}

export const registerAllocationAndCodegenTopic: Topic = {
  id: 'register-allocation-and-codegen',
  number: '7.2',
  title: 'Register Allocation, ABI Lowering, LTO/BOLT & Codegen',
  summary:
    'Map unbounded virtual registers onto K physical registers via Chaitin–Briggs graph coloring, Linear Scan, and SSA chordal-graph properties; then lower System V AMD64 / AAPCS64 ABIs, ThinLTO, PGO/BOLT binary layout, and DWARF debug tables.',
  status: 'ready',
  sections: [
    {
      id: 'regalloc-coloring-linear-scan-ssa',
      number: '7.2.1',
      title: 'Liveness, Chaitin–Briggs Coloring, Linear Scan & SSA Chordal Graphs',
      depth: 'internals',
      summary:
        'Start with a tiny 4-variable K=2 worked example, build interference graphs from backward liveness dataflow, execute Chaitin–Briggs Simplify -> Coalesce -> Freeze -> Spill -> Select, and compare Linear Scan JIT speed against SSA chordal coloring.',
      prerequisites: ['Section 7.1.2 (LLVM SelectionDAG, GlobalISel & List Scheduling)'],
      terms: [
        'Live Range & Interference Graph',
        'Chaitin–Briggs Coloring',
        'Conservative Coalescing & Rematerialization',
        'Linear Scan & SSA Chordal Graphs',
      ],
      slides: [
        {
          id: 'regalloc-four-var-worked-example',
          title: 'Warm-Up: Coloring 4 Variables with Only 2 Registers',
          subtitle:
            'Tracing live intervals, building an interference graph, and finding a valid K = 2 coloring by hand before general algorithms',
          tag: 'Primer · Zero-Lookup On-Ramp',
          fragments: 2,
          takeaway:
            'Two variables can share the exact same physical register whenever their live intervals never overlap—turning 4 virtual registers into just K = 2 physical registers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FourVarWarmupSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Definitions (Inline)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <strong>Live Range / Interval:</strong> Span of instructions where a variable
                      holds a value that will still be read later. <strong>Interference Graph:</strong>{' '}
                      Each variable is a dot (node); draw a line (edge) between two nodes if they
                      cannot share a register because their live ranges overlap.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Chromatic Number &amp; K-Coloring
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      Treat each physical register as a <strong>color</strong> (<code>R0</code> =
                      blue, <code>R1</code> = green). Assigning colors so no edge connects identical
                      colors is <strong>K-Coloring</strong> (for <code>K</code> hardware registers).
                      The smallest valid number of colors is the graph&apos;s{' '}
                      <strong>Chromatic Number</strong>—here 2 for <code>a—b—x—c</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 5 lines on the left of the diagram before we introduce any fancy
                algorithm:
              </p>
              <ul>
                <li>
                  <code>I1: a = load [p]</code> — <code>a</code> is born (put it in <code>R0</code>).
                </li>
                <li>
                  <code>I2: b = load [q]</code> — <code>a</code> is still needed for{' '}
                  <code>I3</code>, so <code>b</code> cannot use <code>R0</code>! Put <code>b</code>{' '}
                  in <code>R1</code> and draw edge <strong>(a, b)</strong>.
                </li>
                <li>
                  <code>I3: x = a + b</code> — The ALU reads <code>a</code> and <code>b</code>, and{' '}
                  <code>a</code> is <em>never used again</em>. So <code>x</code> can safely
                  overwrite <code>a</code>&apos;s slot <strong>R0</strong>! (Edge{' '}
                  <strong>(b, x)</strong> exists because <code>b</code> is still needed at{' '}
                  <code>I4</code>, while no edge connects <code>a</code> and <code>x</code>.)
                </li>
                <li>
                  <code>I4: c = b + 5</code> — Now <code>b</code> dies after this read, so{' '}
                  <code>c</code> reuses <strong>R1</strong>! Draw edge <strong>(x, c)</strong>.
                </li>
                <li>
                  <code>I5: return x + c</code> — Reads <code>R0 + R1</code>. Zero stack spills!
                </li>
              </ul>
              <p>
                Notice how cleanly the middle interval bars translate into the right-hand path
                graph <code>a — b — x — c</code>. Every single register allocator—no matter how
                sophisticated—just automates this exact reuse game on thousands of variables!
              </p>
            </>
          ),
          terms: ['Live Range & Interference Graph'],
        },
        {
          id: 'liveness-and-interference-graphs',
          title: 'Liveness Analysis & Interference Graphs',
          subtitle:
            'Mapping unbounded Virtual Registers (vregs) onto K Physical Registers (pregs) by tracking overlapping Live Ranges and Register Pressure',
          tag: 'Internals · Graph Formulation',
          fragments: 2,
          takeaway:
            'Two virtual registers (vregs) interfere—and cannot share a physical register (preg)—if one is live at the point where the other is defined.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <InterferenceGraphColorSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Backward Liveness Equations</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A variable is <strong>live</strong> at program point <code>p</code> if its
                      value may be read along some path from <code>p</code> before being redefined:
                      <br />
                      <code>LiveIn[B] = Use[B] ∪ (LiveOut[B] \ Def[B])</code>
                      <br />
                      <code>LiveOut[B] = ⋃ LiveIn[S]</code> across successors <code>S</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why K-Coloring Is NP-Complete
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For an arbitrary Control-Flow Graph (CFG), Chaitin proved any undirected graph
                      can arise as an interference graph—reducing <strong>Register Allocation</strong>{' '}
                      to NP-complete Graph <strong>K-Coloring</strong>, where <strong>K</strong> is
                      the CPU&apos;s available register count (e.g., 14–16 GPRs on x86-64).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the two backward liveness equations in plain English—they run from the{' '}
                <em>end</em> of a function backward toward the entry:
              </p>
              <ul>
                <li>
                  <code>LiveOut[B] = ⋃ LiveIn[S]</code>: A variable must be kept alive leaving Basic
                  Block <code>B</code> if <em>any</em> successor block <code>S</code> needs it upon
                  entry.
                </li>
                <li>
                  <code>LiveIn[B] = Use[B] ∪ (LiveOut[B] \ Def[B])</code>: A variable must be alive
                  entering block <code>B</code> if <code>B</code> reads it before writing it (
                  <code>Use[B]</code>), OR if someone after <code>B</code> still needs it (
                  <code>LiveOut[B]</code>) and <code>B</code> did not overwrite it first (
                  <code>\ Def[B]</code>).
                </li>
              </ul>
              <p>
                Now inspect the 5-variable diagram (<code>v0..v4</code>): at point <code>I3</code>,
                the orange highlight shows <code>v0, v1, v2</code> all active together (
                <code>Peak = 3</code>). Because <code>v0</code> ends before <code>v3</code> starts,
                they share <code>R0</code>; because <code>v2</code> ends before <code>v4</code>{' '}
                starts, they share <code>R2</code>.
              </p>
              <p>
                <strong>Subtle copy exception:</strong> When an instruction is a pure copy{' '}
                <code>v = mov u</code>, we do <em>not</em> add an interference edge between{' '}
                <code>u</code> and <code>v</code>—because both hold the exact same value! Treating
                move pairs as candidates to merge lets <strong>coalescing</strong> delete the{' '}
                <code>mov</code> completely.
              </p>
              <Callout kind="invariant" title="Register Pressure vs. Coloring">
                Maximum live count at any single point is a <em>lower bound</em> on required
                registers, not always sufficient on general CFGs—even a graph with max pressure 2
                can form an odd cycle or non-chordal bottleneck requiring 3 colors when live ranges
                twist around branches and loop backedges.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Register Allocation via Coloring',
              authors: 'Chaitin, G. J., Auslander, M. A., Chandra, A. K., Cocke, J., Hopkins, M. E., & Markstein, P. W.',
              venue: 'Computer Languages, 6(1)',
              year: 1981,
              note: 'Formulates register allocation as graph K-coloring over liveness interference graphs.',
            },
          ],
          terms: ['Live Range & Interference Graph'],
        },
        {
          id: 'chaitin-briggs-simplify-spill-select',
          title: 'Chaitin–Briggs Coloring: Simplify, Coalesce, Spill & Rematerialize',
          subtitle:
            'How optimistic coloring rescues degree >= K nodes, conservative coalescing avoids K-clique spills, and rematerialization beats stack loads',
          tag: 'Internals · Chaitin–Briggs',
          fragments: 0,
          takeaway:
            'Briggs optimistic coloring delays spill insertion until Select (rescuing nodes whose neighbors share colors), while Briggs/George coalescing merges moves only when colorability stays safe.',
          visual: (
            <Derivation
              title="Chaitin–Briggs Iterated Register Coalescing & Optimistic Coloring"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Simplify (Degree < K Peeling)',
                  tex: '\\deg(v) < K \\implies \\text{push}(v,\\; \\text{Stack}),\\; G \\leftarrow G \\setminus \\{v\\}',
                  note: 'Any non-move-related node with fewer than K neighbors is trivially colorable regardless of what colors its neighbors eventually receive.',
                },
                {
                  label: '2. Conservative Coalescing (Briggs Criterion)',
                  tex: '\\big|\\{w \\in N(u) \\cup N(v) : \\deg(w) \\ge K\\}\\big| < K \\implies \\text{merge}(u, v)',
                  note: 'Only coalesce a MOVE u <- v if the merged node has strictly fewer than K neighbors of significant degree (>= K). George’s rule alternatively checks high-degree neighbors of u already interfere with v.',
                },
                {
                  label: '3. Optimistic Potential Spill (Briggs 1994)',
                  tex: 'v^* = \\arg\\min_{v} \\frac{\\text{SpillCost}(v)}{\\deg(v)}, \\quad \\text{push}(v^*,\\; \\text{Stack})',
                  note: 'When every active node has deg >= K, Chaitin spilled immediately. Briggs instead marks the lowest cost/degree node as a *potential spill* and pushes it—continuing Simplify!',
                },
                {
                  label: '4. Select & Rematerialization',
                  tex: '\\text{color}(v) \\in \\{R_0,\\dots,R_{K-1}\\} \\setminus \\text{colors}(N(v))',
                  note: 'Pop stack in reverse. If neighbors reused colors so |colors(N(v))| < K, v* colors with 0 spills! If 0 colors remain, either spill to stack OR rematerialize cheap constants/addresses (e.g., lea / mov imm) at uses.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Here is every symbol in the four-step derivation translated into plain English:
              </p>
              <ul>
                <li>
                  <code>deg(v)</code>: number of interference neighbors currently connected to node{' '}
                  <code>v</code>. If <code>deg(v) &lt; K</code>, then no matter which colors its
                  neighbors take later, at least one of the <code>K</code> registers is guaranteed
                  left over for <code>v</code>!
                </li>
                <li>
                  <code>N(u) ∪ N(v)</code>: combined neighbor set of copy-related nodes{' '}
                  <code>u</code> and <code>v</code>. Briggs&apos;s rule only merges a{' '}
                  <code>MOVE</code> when fewer than <code>K</code> of those neighbors have
                  significant degree (<code>&gt;= K</code>).
                </li>
                <li>
                  <code>SpillCost(v) / deg(v)</code>: cost-to-benefit ratio for picking a spill
                  victim <code>v*</code>. We weight uses/defs by estimated loop frequency (such as{' '}
                  <code>10^loopDepth</code>) so inner-loop variables stay safe, while dividing by{' '}
                  <code>deg(v)</code> favors removing a node that untangles many neighbors at once.
                </li>
                <li>
                  <strong>Rematerialization:</strong> When a value actually runs out of colors at
                  Select, spilling normally inserts a stack <code>store</code> + reload{' '}
                  <code>load</code>. If the value is cheap and pure (like{' '}
                  <code>mov eax, 0x1000</code> or <code>lea rax, [rbp - 16]</code>), simply
                  recomputing it at each use avoids RAM/stack traffic altogether!
                </li>
              </ul>
              <Callout kind="pitfall" title="Spill-Code Blowup & Live-Range Splitting">
                When an actual spill occurs, inserting a stack <code>store</code> after defs and a{' '}
                <code>load</code> before uses replaces one long live range with tiny short-lived
                reload temporaries—requiring another Build/Simplify iteration.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Improvements to Graph Coloring Register Allocation',
              authors: 'Briggs, P., Cooper, K. D., & Torczon, L.',
              venue: 'ACM TOPLAS, 16(3)',
              year: 1994,
              note: 'Introduces optimistic coloring, conservative coalescing criteria, and rematerialization.',
            },
          ],
          terms: ['Chaitin–Briggs Coloring', 'Conservative Coalescing & Rematerialization'],
        },
        {
          id: 'briggs-vs-george-and-phase-loop',
          title: 'The 6 Chaitin–Briggs Phases and Briggs vs. George Rules',
          subtitle:
            'Comparing both conservative coalescing tests and tracing how Simplify, Coalesce, Freeze, Spill, and Select loop together',
          tag: 'Internals · Phase State Machine',
          fragments: 2,
          takeaway:
            'Iterated Register Coalescing alternates safe Simplify and Coalesce steps, Freezing hopeless MOVEs before resorting to Potential Spill and—only if Select fails—Actual Spill rewriting.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ChaitinBriggsLoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Briggs Rule (Symmetric)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      Merge <code>u</code> and <code>v</code> only if their merged node{' '}
                      <code>uv</code> has <strong>strictly fewer than K</strong> neighbors of
                      significant degree (<code>deg &gt;= K</code>). Safe because after all
                      low-degree neighbors are peeled in Simplify, <code>uv</code> itself will have{' '}
                      <code>deg &lt; K</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      George Rule (Pre-Colored Friendly)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      Merge <code>u</code> into <code>v</code> only if <em>every</em> neighbor{' '}
                      <code>t</code> of <code>u</code> either already interferes with{' '}
                      <code>v</code> OR has trivial degree (<code>deg(t) &lt; K</code>). Essential
                      when <code>v</code> is a <strong>pre-colored physical register</strong>{' '}
                      (like ABI arg <code>rdi</code>), which conceptually has infinite degree.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the 6 boxes in the diagram:
              </p>
              <ol>
                <li>
                  <strong>Build:</strong> Construct the interference graph from liveness analysis
                  and mark <code>MOVE</code> copy edges separately.
                </li>
                <li>
                  <strong>Simplify:</strong> Peel any non-move-related node with{' '}
                  <code>deg &lt; K</code> onto the stack (trivially colorable!).
                </li>
                <li>
                  <strong>Coalesce:</strong> When no low-degree non-move node remains, merge safe{' '}
                  <code>MOVE</code> pairs that pass <strong>Briggs</strong> or{' '}
                  <strong>George</strong> so we delete redundant copy instructions without creating
                  a spill.
                </li>
                <li>
                  <strong>Freeze:</strong> If neither Simplify nor Coalesce can make progress, give
                  up on coalescing one low-degree move-related node—mark it non-move-related so
                  Simplify can peel it on the next step (the dashed blue loop back!).
                </li>
                <li>
                  <strong>Potential Spill:</strong> If every remaining node has{' '}
                  <code>deg &gt;= K</code>, pick the cheapest <code>SpillCost/deg</code> victim and
                  push it optimistically onto the stack anyway.
                </li>
                <li>
                  <strong>Select:</strong> Pop nodes off the stack in reverse order and pick any
                  free register. If a potential spill finds zero free colors, it becomes an{' '}
                  <strong>Actual Spill</strong>—we insert stack loads/stores (the red loop) and
                  rebuild!
                </li>
              </ol>
            </>
          ),
          terms: ['Chaitin–Briggs Coloring', 'Conservative Coalescing & Rematerialization'],
        },
        {
          id: 'linear-scan-vs-ssa-chordal-coloring',
          title: 'Linear Scan (JITs) vs. LLVM Greedy vs. SSA Chordal Coloring',
          subtitle:
            'Trading quadratic interference graphs for O(V log V) active-interval sweeps in Just-In-Time (JIT) engines, and why Static Single Assignment (SSA) dominance turns graphs chordal',
          tag: 'Internals · Allocator Taxonomy',
          fragments: 0,
          takeaway:
            'Linear Scan trades ~5–10% spill overhead for O(V log V) JIT compile speed, whereas Static Single Assignment (SSA) programs yield chordal interference graphs where max clique equals chromatic number in polynomial time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Allocator Compile-Time Complexity & Typical Spill-Reduction Profile"
                defaultScale="linear"
                items={[
                  {
                    label: 'Linear Scan (Poletto & Sarkar 1999)',
                    sublabel: 'O(V log V) sorted interval sweep · V8 Sparkplug/Maglev & Cranelift Fast',
                    value: 15,
                    displayValue: '1x compile · JIT fast',
                    tone: 'ok',
                  },
                  {
                    label: 'LLVM RegAllocGreedy (Priority Split + Evict)',
                    sublabel: 'Live-interval queue by spill weight + region/hole splitting (-O2/-O3)',
                    value: 52,
                    displayValue: '~3.5x · top codegen',
                    tone: 'accent',
                  },
                  {
                    label: 'Chaitin–Briggs Iterated Graph Coloring',
                    sublabel: 'O(V^2) bitmatrix interference graph + Simplify/Spill loop (GCC IRA / classical)',
                    value: 80,
                    displayValue: '~5–8x · strong coalescing',
                    tone: 'purple',
                  },
                  {
                    label: 'SSA Chordal Coloring (Hack et al. 2006)',
                    sublabel:
                      'Decouples Belady MIN (furthest-next-use) spilling (max clique <= K) from poly-time coloring',
                    value: 62,
                    displayValue: 'Poly-time optimal coloring',
                    tone: 'teal',
                  },
                ]}
                footnote="Relative compile-time cost bars illustrate scaling order (O(V log V) vs. O(V^2) interference graphs), not a single fixed benchmark."
              />
              <Callout kind="research" title="Why SSA Interference Graphs Are Chordal (Hack, Grund & Goos 2006)">
                In <strong>Static Single Assignment (SSA)</strong> form, every variable&apos;s live
                range is a connected subtree of the dominator tree. Intersection graphs of subtrees
                of a tree are mathematically <strong>chordal graphs</strong> (every cycle of length
                &ge; 4 has a shortcut &ldquo;chord&rdquo; edge—so no chordless C4 exists!). On a
                chordal graph, a reverse dominance pre-order gives a{' '}
                <em>Simplicial Elimination Ordering</em> where coloring takes polynomial time and
                never fails once max clique &omega;(G) &le; K—splitting spilling cleanly from
                coloring before &phi;-destruction!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Not every compiler can afford building a quadratic <code>O(V^2)</code> interference
                graph—especially a Just-In-Time (JIT) compiler running while a user waits for a web
                page to load (see Chapter 10 for tiered JIT architectures!). Compare the three main
                modern designs:
              </p>
              <ul>
                <li>
                  <strong>Linear Scan:</strong> Orders instructions in a single line (reverse
                  postorder), summarizes each virtual register as a <code>[start, end]</code>{' '}
                  interval, sorts intervals by <code>start</code>, and sweeps left-to-right keeping
                  at most <code>K</code> active intervals in a heap. When a <code>(K+1)</code>-th
                  interval arrives, it spills whichever active interval ends furthest in the future!
                  Time is <code>O(V log V)</code>—blazing fast for JITs.
                </li>
                <li>
                  <strong>LLVM RegAllocGreedy (Live Range Splitting):</strong> Skips building an
                  explicit interference graph altogether. Instead, it allocates the hottest/longest
                  live intervals first, lets high-priority intervals <em>evict</em> colder ones back
                  to the queue, and uses <strong>Live Range Splitting</strong> to break a long
                  variable into separate pieces (keeping it in a register inside a hot loop, and
                  moving it to the stack only across a cold function call!).
                </li>
                <li>
                  <strong>SSA Chordal Coloring:</strong> Because every SSA variable is defined once
                  (at a dominator node), its live range is a connected subtree of the dominator
                  tree. Think of a chordal graph as &ldquo;no hollow squares or pentagons&rdquo;:
                  any loop of 4+ nodes always has a diagonal shortcut edge. That single theorem
                  guarantees coloring succeeds in polynomial time whenever peak live count is at
                  most <code>K</code>!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Linear Scan Register Allocation',
              authors: 'Poletto, M. & Sarkar, V.',
              venue: 'ACM TOPLAS, 21(5)',
              year: 1999,
              note: 'Establishes the O(V log V) active-interval scan used in JIT compilers.',
            },
            {
              label: 'Register Allocation for Programs in SSA-Form',
              authors: 'Hack, S., Grund, D., & Goos, G.',
              venue: 'Compiler Construction (CC), Springer LNCS',
              year: 2006,
              note: 'Proves SSA interference graphs are chordal, decoupling spilling from polynomial-time coloring.',
            },
          ],
          terms: ['Linear Scan & SSA Chordal Graphs'],
        },
        {
          id: 'check-regalloc-algorithms',
          title: 'Diagnostic Check: Briggs Optimistic Coloring vs. SSA Chordal Property',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Briggs optimistic coloring defers spill decisions to Select so shared neighbor colors rescue degree >= K nodes; SSA chordal graphs ensure coloring succeeds whenever max live count <= K.',
          visual: (
            <CheckQuestion
              scenario="An interference graph is a 4-node cycle C4 (v0-v1-v2-v3-v0) with K = 2 physical registers {R0, R1}, and every node has degree 2."
              prompt="Why does Briggs (1994) color C4 with zero spills while Chaitin (1981) spills, and why can this C4 cycle never occur inside pure SSA before phi-destruction?"
              options={[
                {
                  id: 'a',
                  label: 'Chaitin spills because C4 has a K3 clique; SSA eliminates cycles by forcing Linear Scan',
                  detail: 'Four-cycles contain triangles that violate K = 2 and require interval sorting.',
                },
                {
                  id: 'b',
                  label: 'Briggs coalesces all four nodes into one register; SSA requires at least three colors',
                  detail: 'Conservative coalescing merges adjacent nodes whenever degree equals K.',
                },
                {
                  id: 'c',
                  label: 'Chaitin spills due to rematerialization limits; SSA turns C4 into a non-chordal tree',
                  detail: 'Pessimistic allocators refuse constants inside cyclic loops when K is even.',
                },
                {
                  id: 'd',
                  label: 'Briggs pushes v0 optimistically and v1,v2 share one color; SSA graphs are chordal (no C4)',
                  detail: 'Dominator subtrees forbid chordless 4-cycles, so max pressure 2 guarantees 2-coloring.',
                },
              ]}
              correctId="d"
              explanation="In C4 with K=2, every node has degree 2 >= K, so pessimistic Chaitin immediately spills a node. Briggs pushes v0 as a potential spill, simplifies v1, v2, v3, and at Select discovers v1 and v2 both got R1—leaving R0 free for v0! Moreover, Hack et al. (2006) showed pure SSA live ranges are subtrees of the dominator tree, whose intersection graph is chordal and therefore can never contain a chordless C4."
            />
          ),
          notes: (
            <>
              <p>
                Verify all four options against the exact <code>C4</code> ring{' '}
                <code>v0 — v1 — v2 — v3 — v0</code> with <code>K = 2</code>:
              </p>
              <ul>
                <li>
                  <strong>Option A (False):</strong> <code>C4</code> has <em>no</em> triangle (
                  <code>K3</code> clique); it is bipartite and 2-colorable (<code>v0,v3=R0</code>,{' '}
                  <code>v1,v2=R1</code>).
                </li>
                <li>
                  <strong>Option B (False):</strong> Coalescing can only merge non-interfering{' '}
                  <code>MOVE</code> pairs, never an entire interfering 4-cycle into one register.
                </li>
                <li>
                  <strong>Option C (False):</strong> Rematerialization handles cheap constants at
                  actual spills, and SSA makes interference graphs <em>chordal</em>, not non-chordal.
                </li>
                <li>
                  <strong>Option D (Correct):</strong> Pessimistic Chaitin gives up immediately
                  when no node has <code>deg &lt; 2</code>. Optimistic Briggs pushes{' '}
                  <code>v0</code> as a potential spill, peels <code>v1, v2, v3</code>, and at Select
                  finds both neighbors of <code>v0</code> (<code>v1</code> and <code>v2</code>)
                  share <code>R1</code>—freeing <code>R0</code>! And pure SSA graphs are chordal,
                  so a chordless <code>C4</code> cannot occur before <code>φ</code>-destruction.
                </li>
              </ul>
              <p>
                You will step through this exact <code>C4</code> diamond live inside the interactive{' '}
                <strong>GraphColorRegAllocLab</strong> in Section 7.2.2!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'abi-thinlto-bolt-dwarf-and-lab',
      number: '7.2.2',
      title: 'Target ABIs, ThinLTO, PGO/BOLT, DWARF & Graph-Coloring Lab',
      depth: 'sota',
      summary:
        'Master stack frames, calling conventions, System V AMD64 / ARM64 AAPCS64 ABIs, Tail-Call Optimization (TCO), ThinLTO, PGO/BOLT binary layout, DWARF/CFI unwind tables, and Chaitin–Briggs in the interactive POE lab.',
      prerequisites: ['Section 7.2.1 (Chaitin–Briggs Coloring, Linear Scan & SSA Chordal Graphs)'],
      terms: [
        'System V AMD64 / AAPCS64 ABI',
        'Tail-Call Optimization (TCO)',
        'ThinLTO',
        'PGO & BOLT (LBR Layout)',
        'DWARF & CFI Unwind Tables',
      ],
      slides: [
        {
          id: 'abi-and-stack-frame-primer',
          title: 'Stack Frames, Calling Conventions, and ABI Essentials',
          subtitle:
            'Zero-lookup primer on Caller-Saved vs. Callee-Saved registers, stack frames, TCO, ThinLTO, PGO/BOLT, and DWARF/CFI',
          tag: 'Primer · Zero-Lookup On-Ramp',
          fragments: 2,
          takeaway:
            'An Application Binary Interface (ABI) is the shared contract letting separately compiled functions pass arguments, protect registers across calls, and unwind the stack safely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StackFrameSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Calling Convention &amp; ABI Terms</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <strong>ABI (Application Binary Interface):</strong> Binary contract governing
                      argument registers, stack layout, and return values (see <strong>Ch 3</strong>{' '}
                      for full struct layout &amp; padding rules). <strong>Caller-Saved:</strong>{' '}
                      temporary scratchpads a called function may freely overwrite.{' '}
                      <strong>Callee-Saved:</strong> registers a callee must push/restore if it
                      touches them. <strong>TCO (Tail-Call Optimization):</strong> turns a final{' '}
                      <code>call + ret</code> into a <code>jmp</code> so recursion uses{' '}
                      <code>O(1)</code> stack space.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Link-Time, Post-Link &amp; Debug Terms
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <strong>ThinLTO:</strong> parallel cross-file optimization using compact
                      summaries (<strong>Ch 6</strong> covers IPA &amp; devirtualization).{' '}
                      <strong>PGO (Profile-Guided Optimization):</strong> feeds real branch counts
                      back into the compiler. <strong>BOLT:</strong> reorders linked binaries
                      post-link so hot blocks pack tightly into I-cache/iTLB.{' '}
                      <strong>DWARF / CFI:</strong> debug locations and <code>.eh_frame</code>{' '}
                      unwind tables (<strong>Ch 8</strong> covers ELF linking &amp; unwinding in depth).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Study the stack frame diagram from top (high address) to bottom (low address). On
                x86-64, pushing onto the stack <em>decreases</em> the stack pointer register{' '}
                <code>RSP</code> (subtracts 8 bytes).
              </p>
              <p>
                A quick mental model makes <strong>caller-saved</strong> vs.{' '}
                <strong>callee-saved</strong> effortless to remember:
              </p>
              <ul>
                <li>
                  <strong>Caller-saved = whiteboard scratchpad:</strong> If you leave an important
                  number on it and call a helper function, the helper is allowed to erase the whole
                  board. If you still need that number later, <em>you</em> (the caller) must save it
                  first.
                </li>
                <li>
                  <strong>Callee-saved = borrowed notebook:</strong> If a helper wants to write in
                  one of these registers, the helper must copy out the old contents at entry (
                  <code>push rbx</code>) and restore them right before returning (
                  <code>pop rbx</code>).
                </li>
              </ul>
              <p>
                Notice how cleanly this chapter connects to neighboring chapters: full C/Rust struct
                padding and ABI classification live in <strong>Chapter 3</strong>, whole-program
                alias/devirtualization analysis lives in <strong>Chapter 6</strong>, and ELF
                linking + C++ exception unwinding live in <strong>Chapter 8</strong>.
              </p>
            </>
          ),
          terms: ['System V AMD64 / AAPCS64 ABI', 'Tail-Call Optimization (TCO)'],
        },
        {
          id: 'abi-lowering-sysv-aapcs64-tailcall',
          title: 'Target ABI Lowering: System V AMD64, AAPCS64 & Tail-Call Optimization',
          subtitle:
            'Caller-saved vs. callee-saved register classes under an Application Binary Interface (ABI), the 128-byte Red Zone, ARM64 AAPCS64, and Tail-Call Optimization (TCO)',
          tag: 'SOTA · ABI & Frame Lowering',
          fragments: 2,
          takeaway:
            'Register Allocation (RA) pre-colors ABI argument/return physical registers and weighs caller-saved clobbering against callee-saved prologue/epilogue push-pop costs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="System V AMD64 ABI Lowering: Caller/Callee-Saved vs. Leaf Red Zone vs. Tail Call"
                filename="abi_lowering.asm"
                language="nasm"
                code={`; Non-leaf callee: arg0=rdi, arg1=rsi, ret=rax
sum_via_helper:
  push rbx              ; save callee-saved rbx (aligns rsp to 16B!)
  mov  rbx, rsi         ; keep arg1 live across call in callee-saved rbx
  call helper           ; clobbers caller-saved rax,rcx,rdx,rsi,rdi,r8..r11
  add  rax, rbx         ; rax = helper(rdi) + saved rbx
  pop  rbx              ; restore caller's rbx
  ret

; Leaf function using 128B Red Zone (no rsp adjustment needed):
leaf_scratch:
  mov  [rsp - 8], rdi   ; safe below rsp (no signals/calls clobber Red Zone)
  lea  rax, [rdi + 42]
  ret

; Tail-Call Optimization (TCO): sibling call in tail position
dispatch_tail:
  mov  rdi, [rdi + 8]   ; set up arg0 in rdi (same stack frame!)
  jmp  target_fn        ; reuse caller's return address; 0 stack growth`}
                steps={[
                  {
                    title: '16-Byte Stack Alignment & Callee-Saved Save',
                    lines: [3, 4, 7],
                    tag: 'SysV AMD64',
                    explanation:
                      'Upon `call`, the CPU pushes an 8-byte return address, leaving RSP 8 mod 16. Pushing one 8-byte callee-saved register (`rbx`) restores the mandatory 16-byte alignment before the nested `call` (needed for aligned SSE/AVX spills).',
                  },
                  {
                    title: 'Pre-Coloring & Call Clobbering',
                    lines: [5, 6],
                    tag: 'RA Interference',
                    explanation:
                      'Calling `helper` inserts implicit physical-register interference edges between every variable live across the call and all caller-saved registers (`rax, rcx, rdx, rsi, rdi, r8–r11`). Placing `arg1` in `rbx` avoids a stack spill.',
                  },
                  {
                    title: '128-Byte Red Zone (Leaf Functions)',
                    lines: [11, 12, 13],
                    tag: 'Leaf Optimization',
                    explanation:
                      'System V AMD64 guarantees 128 bytes below RSP are untouched by OS signal handlers—letting leaf functions stash locals at `[rsp - 8]` without `sub rsp, N` / `add rsp, N`. (AAPCS64 and Win64 lack a Red Zone!).',
                  },
                  {
                    title: 'Tail-Call Optimization (TCO)',
                    lines: [17, 18],
                    tag: 'Sibling jmp',
                    explanation:
                      'When the return value of `target_fn` is returned directly and no local stack pointers escape (and callee-saved regs are already restored), lowering `call + ret` to `jmp` enables unbounded tail recursion in O(1) stack space.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">System V AMD64 vs. ARM64 AAPCS64</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>SysV AMD64:</strong> 6 integer args in{' '}
                      <code>rdi, rsi, rdx, rcx, r8, r9</code>, 8 floats in <code>xmm0–xmm7</code>;
                      callee-saved = <code>rbx, rbp, r12–r15</code>. <strong>AAPCS64:</strong> 8
                      args in <code>x0–x7</code> + <code>v0–v7</code>, uses link register{' '}
                      <code>x30</code> (no memory return-push on leaf calls!), callee-saved ={' '}
                      <code>x19–x28</code>, frame pointer <code>x29</code>. (See <strong>Ch 3</strong>{' '}
                      for struct layout rules.)
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Shrink-Wrapping (Lazy Prologue Saves)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If an early-exit fast path (<code>if (err) return -1;</code>) never touches{' '}
                      <code>rbx</code>, <strong>shrink-wrapping</strong> sinks{' '}
                      <code>push rbx / pop rbx</code> down into the cold slow-path block so fast
                      returns pay zero stack-save overhead.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Register Allocation encodes ABI rules directly inside the interference
                graph: parameter virtual registers are <em>pre-colored</em> to physical registers{' '}
                <code>rdi, rsi, …</code> (or <code>x0, x1, …</code>), and every <code>call</code>{' '}
                instruction acts as an interference barrier against every caller-saved physical
                register! That is why a variable that lives across <code>call helper</code>{' '}
                automatically gets steered into a callee-saved register like <code>rbx</code> (or
                spilled to the stack if all callee-saved registers are busy).
              </p>
              <p>
                <strong>Why does 16-byte stack alignment matter?</strong> Right before any{' '}
                <code>call</code>, the ABI promises <code>RSP % 16 == 0</code> so aligned 128-bit
                vector instructions (SSE) will not fault. The <code>call</code> pushes an 8-byte
                return address, so upon entering <code>sum_via_helper</code>,{' '}
                <code>RSP % 16 == 8</code>. Pushing one 8-byte register (<code>push rbx</code>)
                subtracts 8 more—bringing <code>RSP</code> right back to a clean multiple of 16!
              </p>
              <Callout kind="pitfall" title="When Tail-Call Optimization Fails Silently">
                Even in tail position, compilers must abort TCO if a local stack address{' '}
                <code>&amp;buf</code> is passed to the callee, if C++ non-trivial destructors must
                run after the call, or if caller/callee overflow arguments onto the stack with
                mismatched frame sizes.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'System V Application Binary Interface: AMD64 Architecture Processor Supplement',
              authors: 'Matz, M., Hubička, J., Jaeger, A., & Mitchell, M.',
              venue: 'x86-64 psABI Specification',
              year: 2018,
              note: 'Defines register calling conventions, 16-byte stack alignment, and the 128-byte Red Zone.',
            },
            {
              label: 'Procedure Call Standard for the Arm 64-bit Architecture (AAPCS64)',
              authors: 'Arm Limited',
              venue: 'Arm ABI Documentation',
              year: 2023,
              note: 'Specifies x0–x7 argument passing, x19–x28 callee-saved registers, and x29/x30 frame/link registers.',
            },
          ],
          terms: ['System V AMD64 / AAPCS64 ABI', 'Tail-Call Optimization (TCO)'],
        },
        {
          id: 'thinlto-pgo-bolt-and-dwarf',
          title: 'Whole-Program Scaling: ThinLTO, PGO, BOLT & DWARF Preservation',
          subtitle:
            'Cross-module inlining via ThinLTO, hardware Last Branch Record (LBR) PGO & BOLT for I-cache and iTLB locality, and DWARF Call Frame Information (CFI)',
          tag: 'SOTA · Link-Time & Post-Link Codegen',
          fragments: 0,
          takeaway:
            'ThinLTO scales cross-module inlining across cores using compact bitcode summaries, BOLT reorders linked binaries via hardware LBR samples to cut I-cache/iTLB misses, and DWARF + CFI keep debuggers and stack unwinders exact.',
          visual: (
            <SequenceDiagram
              title="End-to-End SOTA Release Pipeline: ThinLTO -> Linker -> PGO/BOLT -> DWARF/CFI"
              actors={[
                { id: 'fe', label: 'Parallel Frontends', sublabel: 'clang -flto=thin' },
                { id: 'thin', label: 'ThinLTO Indexer', sublabel: 'Global Summary' },
                { id: 'be', label: 'Parallel Backends', sublabel: 'ISel + RegAlloc' },
                { id: 'bolt', label: 'Linker + BOLT', sublabel: 'LBR + DWARF/CFI' },
              ]}
              steps={[
                {
                  from: 'fe',
                  to: 'thin',
                  label: 'Emit Bitcode + Compact Module Summaries',
                  detail:
                    'Each translation unit emits LLVM bitcode plus a tiny function/call-graph summary (instruction counts, hotness, refs)—never loading all ASTs/IRs into one process like monolithic Full LTO.',
                  cost: 'O(N) parallel',
                },
                {
                  from: 'thin',
                  to: 'be',
                  label: 'Compute Cross-Module Import Lists',
                  detail:
                    'ThinLTO performs a fast global whole-program index merge, deciding which hot cross-file functions to import into each worker without serializing full IR optimization.',
                  cost: 'Seconds, low RAM',
                },
                {
                  from: 'be',
                  to: 'bolt',
                  label: 'Parallel Middle-End + Backend + PGO Weights',
                  detail:
                    'Workers import hot callees, run SSA inlining + ISel + RegAlloc + DWARF variable-location tracking in parallel, and emit ELF objects + `.eh_frame` Call Frame Information (CFI) for linking.',
                  cost: 'Multi-core scale',
                },
                {
                  from: 'bolt',
                  to: 'bolt',
                  label: 'BOLT Post-Link LBR Reordering & DWARF/CFI Rewrite',
                  detail:
                    'Sampling hardware Last Branch Record (LBR) traces (`perf`) on the linked binary, BOLT disassembles functions, splits hot vs. cold basic blocks across 2 MB / 4 KB pages to slash I-cache & iTLB misses, and updates DWARF `DW_AT_location` + `.eh_frame` CFI offsets!',
                  cost: 'I-cache + iTLB win',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Read the four arrows in the sequence diagram from top to bottom. Modern large C++/Rust
                binaries (tens of millions of lines) combine three complementary stages:
              </p>
              <ul>
                <li>
                  <strong>ThinLTO (Link-Time Optimization):</strong> Traditional Full LTO loads
                  every file&apos;s IR into one giant process (huge RAM, single-threaded bottleneck).
                  ThinLTO emits tiny <em>module summaries</em> (function sizes, call edges,
                  hotness), builds one fast global index, and then runs backend codegen{' '}
                  <strong>in parallel across all CPU cores</strong>—importing only hot cross-file
                  callees. (See <strong>Chapter 6</strong> for the interprocedural analysis and
                  whole-program devirtualization that ride on top of this index!)
                </li>
                <li>
                  <strong>PGO + BOLT (Post-Link Layout):</strong> Even after compile-time PGO, the
                  compiler does not know final linker addresses or where 64-byte{' '}
                  <strong>I-cache</strong> (Instruction Cache) lines and 4 KB / 2 MB{' '}
                  <strong>iTLB</strong> (Instruction Translation Lookaside Buffer) pages land.
                  Hardware <strong>LBR</strong> (Last Branch Record) registers on modern CPUs record
                  recent real taken branches in silicon with tiny overhead; BOLT uses those samples
                  to pack hot paths contiguously and move cold error branches far away.
                </li>
                <li>
                  <strong>DWARF / CFI Preservation:</strong> Reordering instructions and registers
                  breaks naive line-number debugging. Backends emit <strong>DWARF</strong>{' '}
                  <code>DW_AT_location</code> lists and <code>.eh_frame</code>{' '}
                  <strong>Call Frame Information (CFI)</strong> tables—and BOLT rewrites them to
                  match the new split PCs! (See <strong>Chapter 8</strong> for ELF linking and
                  zero-cost exception unwinding internals.)
                </li>
              </ul>
              <Callout kind="production" title="Production ThinLTO + PGO + BOLT CLI Workflow">
                Build with relocations preserved so BOLT can rewrite linked binaries:{' '}
                <code>
                  clang++ -O3 -flto=thin -fprofile-use=prof.data -fuse-ld=lld -Wl,--emit-relocs
                  app.cc -o app
                </code>{' '}
                (<code>--emit-relocs</code> keeps branch/address relocation entries for BOLT),
                sample hardware LBR branches via{' '}
                <code>perf record -e branches:u -j any,u -o perf.data -- ./app</code>, convert
                traces with <code>perf2bolt -p perf.data -o perf.fdata ./app</code>, and emit the
                reordered binary using{' '}
                <code>
                  llvm-bolt ./app -o ./app.bolt -data=perf.fdata -reorder-blocks=ext-tsp
                  -reorder-functions=hfsort -split-functions
                </code>
                .
              </Callout>
            </>
          ),
          references: [
            {
              label: 'ThinLTO: Scalable and Incremental LTO',
              authors: 'Johnson, T., Amini, M., & Li, X. D.',
              venue: 'IEEE/ACM CGO',
              year: 2017,
              note: 'Introduces summary-based parallel link-time optimization avoiding monolithic Full LTO bottlenecks.',
            },
            {
              label: 'BOLT: A Practical Binary Optimizer for Data Centers and Beyond',
              authors: 'Panchenko, M., Auler, R., Nell, B., & Ottoni, G.',
              venue: 'IEEE/ACM CGO',
              year: 2019,
              note: 'Demonstrates LBR-guided post-link hot/cold code splitting and automatic DWARF/CFI table rewriting.',
            },
            {
              label: 'DWARF Debugging Information Format Standard, Version 5',
              authors: 'DWARF Standards Committee',
              venue: 'dwarfstd.org',
              year: 2017,
              note: 'Defines location lists and Call Frame Information (CFI) for optimized machine code.',
            },
          ],
          terms: ['ThinLTO', 'PGO & BOLT (LBR Layout)', 'DWARF & CFI Unwind Tables'],
        },
        {
          id: 'dwarf-cfi-and-bolt-worked-trace',
          title: 'Worked Trace: Hot/Cold Splitting and .eh_frame CFI Rules',
          subtitle:
            'How BOLT separates a cold error branch off the hot cache line while keeping stack unwinders accurate',
          tag: 'SOTA · Worked Metadata Trace',
          fragments: 2,
          takeaway:
            'Hot/cold splitting doubles effective I-cache density on busy servers, while PC-indexed .eh_frame CFI tables let exception unwinders restore registers accurately with zero happy-path overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BoltAndCfiSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Panel A Cuts Cache Misses</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      CPUs fetch code in 64-byte cache lines and translate virtual addresses in 4 KB
                      / 2 MB pages. Before BOLT, rarely executed <code>COLD err</code> and{' '}
                      <code>COLD log</code> blocks sit right between <code>HOT A</code> and{' '}
                      <code>HOT B</code>—polluting cache lines. Packing hot blocks together keeps
                      more active code inside L1 I-cache and fewer iTLB entries!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Reading Panel B (.eh_frame CFI)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>CFA</code> (<strong>Canonical Frame Address</strong>) is the value of{' '}
                      <code>RSP</code> right before the caller&apos;s <code>call</code> instruction.
                      At function entry (<code>fn+0x00</code>), <code>CFA = rsp + 8</code>. After{' '}
                      <code>push rbx</code> (<code>fn+0x01</code>), <code>RSP</code> dropped by 8,
                      so <code>CFA = rsp + 16</code> and saved <code>rbx</code> sits at{' '}
                      <code>CFA - 16</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Connect both panels directly back to <code>sum_via_helper</code> from two slides
                ago:
              </p>
              <ul>
                <li>
                  At <code>fn+0x00</code> (just after <code>call</code>), the return address sits at{' '}
                  <code>[rsp]</code>, which is <code>CFA - 8</code> because{' '}
                  <code>CFA = rsp + 8</code>.
                </li>
                <li>
                  At <code>fn+0x01</code> (right after <code>push rbx</code>), <code>RSP</code>{' '}
                  moved down by 8 bytes, so the table emits <code>.cfi_def_cfa_offset 16</code> and{' '}
                  <code>.cfi_offset rbx, -16</code>. Now if <code>helper</code> throws a C++
                  exception, the unwinder looks up the return PC in <code>.eh_frame</code>, restores{' '}
                  <code>rbx</code> from <code>CFA - 16</code>, restores <code>RIP</code> from{' '}
                  <code>CFA - 8</code>, and jumps cleanly to the caller&apos;s catch block!
                </li>
                <li>
                  At <code>fn+0x0c</code> (after <code>pop rbx</code>), <code>CFA</code> shrinks
                  back to <code>rsp + 8</code>. And notice: when there is <em>no</em> exception, the
                  CPU never executes a single instruction to maintain those tables—that is why
                  DWARF CFI enables <strong>zero-cost exceptions</strong> (explored fully in{' '}
                  <strong>Chapter 8</strong>!).
                </li>
              </ul>
            </>
          ),
          terms: ['PGO & BOLT (LBR Layout)', 'DWARF & CFI Unwind Tables'],
        },
        {
          id: 'graph-color-regalloc-lab',
          title: 'Interactive Lab: Chaitin–Briggs Graph Coloring, Coalescing & Rematerialization',
          subtitle:
            'Predict -> Observe -> Explain (POE) across Simplify peeling, Briggs optimistic coloring on C4, conservative coalescing, and rematerialization',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through Simplify, Briggs optimistic potential spills, conservative coalescing checks, and rematerialization reveals how graph-coloring allocators pack overlapping live ranges into K registers.',
          visual: <GraphColorRegAllocLab />,
          notes: (
            <>
              <p>
                Work through all four presets in order. On each preset, stay at{' '}
                <strong>Step 0 (Predict)</strong>, choose an answer button, and then click{' '}
                <strong>Next</strong> to watch the Coloring Stack (left) and Interference Graph
                (right) evolve together:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Simplify → Select, K=3):</strong> Watch high-degree hub{' '}
                  <code>v2</code> (<code>deg = 4 &gt;= 3</code>) drop all the way to{' '}
                  <code>deg = 0</code> as its four <code>deg = 2</code> neighbors peel away—proving
                  initial high degree alone does not force a spill!
                </li>
                <li>
                  <strong>Preset 2 (Briggs Optimistic, K=2):</strong> Every node in the{' '}
                  <code>C4</code> ring starts stuck at <code>deg = 2</code>. Watch Briggs push{' '}
                  <code>v0*</code> optimistically to the <em>bottom</em> of the stack, simplify the
                  rest, and rescue <code>v0</code> at Select when <code>v1</code> and{' '}
                  <code>v2</code> both receive <code>R1</code>.
                </li>
                <li>
                  <strong>Preset 3 (Conservative Coalescing, K=3):</strong> Inspect the dashed blue{' '}
                  <code>MOVE</code> edge between <code>v0</code> and <code>v2</code>. Merging them
                  would touch 3 significant-degree nodes (<code>v1, v3, v4</code>), forming an
                  uncolorable <code>K4</code> clique—so Briggs rejects the merge, freezes the move,
                  and keeps 0 spills.
                </li>
                <li>
                  <strong>Preset 4 (Spill vs. Rematerialize, K=2):</strong> A <code>K3</code>{' '}
                  triangle truly cannot fit in 2 registers. Watch the allocator evict the cheap
                  constant <code>v0</code> (<code>cost/deg = 0.5</code>) instead of hot loop
                  variables <code>v1, v2</code>, and re-emit <code>mov 0x1000</code> (
                  <code>REMAT</code>) with zero stack loads!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-backend-abi-lto-synthesis',
          title: 'Diagnostic Check: ABI Lowering, ThinLTO, BOLT & DWARF CFI',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Variables live across calls rely on callee-saved registers, ThinLTO scales cross-module inlining via summaries, and BOLT updates DWARF/CFI metadata after hot/cold binary reordering.',
          visual: (
            <CheckQuestion
              scenario="A hot C++ function on Linux x86-64 (System V AMD64 ABI) keeps `user_id` live across a `call verify_token`, then runs in production compiled with ThinLTO and post-link BOLT LBR layout."
              prompt="Which combination correctly explains how the backend allocates `user_id` across the call and keeps C++ exception unwinding valid after BOLT splits blocks?"
              options={[
                {
                  id: 'a',
                  label: 'Place `user_id` in caller-saved `r10`, and let BOLT discard `.eh_frame` tables safely',
                  detail: 'Hardware call instructions preserve `r10` while BOLT reuses static stack frames.',
                },
                {
                  id: 'b',
                  label: 'Store `user_id` in the 128B Red Zone across calls, and freeze ThinLTO summaries',
                  detail: 'Red Zone bytes remain intact across nested calls and signal deliveries.',
                },
                {
                  id: 'c',
                  label: 'Assign `user_id` to callee-saved `rbx`/`r12`, and rewrite DWARF + `.eh_frame` CFI ranges',
                  detail: 'Callee-saved registers survive `call`, and BOLT updates CFI for split hot/cold PCs.',
                },
                {
                  id: 'd',
                  label: 'Convert the call to a Tail-Call `jmp` before `user_id` is added, skipping CFI updates',
                  detail: 'Sibling jumps keep the current frame live so caller variables stay in `rdi`.',
                },
              ]}
              correctId="c"
              explanation="Under the System V AMD64 ABI, `call verify_token` can clobber all caller-saved registers (`rax, rcx, rdx, rsi, rdi, r8–r11`) and overwrites the Red Zone below RSP—so keeping `user_id` in a register across the call requires a callee-saved register like `rbx` or `r12` (pushed/popped in the prologue/epilogue). When BOLT splits hot and cold basic blocks post-link using LBR profiles, it must also rewrite DWARF location lists and `.eh_frame` Call Frame Information (CFI) so stack unwinding and debugging match the new PC addresses."
            />
          ),
          notes: (
            <>
              <p>Review each option to lock in the entire backend picture:</p>
              <ul>
                <li>
                  <strong>Option A (False):</strong> <code>r10</code> is caller-saved, so{' '}
                  <code>verify_token</code> may freely overwrite it; discarding{' '}
                  <code>.eh_frame</code> breaks C++ exception unwinding and stack profilers.
                </li>
                <li>
                  <strong>Option B (False):</strong> The 128-byte Red Zone is only valid for{' '}
                  <em>leaf</em> functions! Calling <code>verify_token</code> pushes a return address
                  and stack frame directly over those 128 bytes.
                </li>
                <li>
                  <strong>Option C (Correct):</strong> Callee-saved registers (<code>rbx, r12</code>)
                  are guaranteed preserved across <code>call verify_token</code>, and BOLT must
                  rewrite DWARF location lists and <code>.eh_frame</code> CFI offsets to match the
                  reordered hot/cold PCs.
                </li>
                <li>
                  <strong>Option D (False):</strong> You cannot tail-call jump to{' '}
                  <code>verify_token</code> when the current function still has work to do after it
                  returns (using <code>user_id</code>).
                </li>
              </ul>
              <p>
                With Instruction Selection, Scheduling, Register Allocation, ABI Lowering, ThinLTO,
                and BOLT mastered, you are ready for <strong>Chapter 8</strong> (Object Linking,
                Exceptions &amp; Coroutines), <strong>Chapter 9</strong> (E-Graphs, Superopt &amp;
                Formal Verification), <strong>Chapter 10</strong> (Tiered JITs &amp; Concurrent GC),
                and <strong>Chapter 11</strong> (AI Compilers, MLIR, Triton &amp; XLA).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
