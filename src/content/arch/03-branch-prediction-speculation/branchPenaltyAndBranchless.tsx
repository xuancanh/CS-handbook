import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';

function ControlHazardPipelineSvg() {
  const cycles = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7'];
  const colX = (c: number) => 222 + (c - 1) * 84;
  const colW = 76;

  return (
    <svg
      viewBox="0 0 840 344"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Pipeline diagram showing how a conditional branch BEQ fetched at Cycle 1 is not resolved until EX at Cycle 3 in a 5-stage pipeline, or Cycle 16 in a deep out-of-order core, creating a blind fetch window"
    >
      <defs>
        <marker
          id="chArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="chArrowDanger"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top Section Header */}
      <text x="16" y="20" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Classic 5-Stage Pipeline: BEQ Fetched at C1, Resolved Only at C3 (EX)
      </text>

      {/* Blind Fetch Window highlight */}
      <rect
        x={colX(2) - 4}
        y="28"
        width={84 * 2}
        height="182"
        rx="6"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      <text
        x={colX(2) + 80}
        y="42"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="var(--warn)"
      >
        Blind Fetch Window (BEQ unresolved)
      </text>

      {/* Cycle column labels */}
      {cycles.map((label, idx) => (
        <text
          key={label}
          x={colX(idx + 1) + colW / 2}
          y="58"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text-muted)"
        >
          {label}
        </text>
      ))}

      {/* Row 1: BEQ */}
      <text x="16" y="84" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        0x100: BEQ r1,r2,L1
      </text>
      <rect x={colX(1)} y="66" width={colW} height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x={colX(1) + colW / 2} y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        IF
      </text>
      <rect x={colX(2)} y="66" width={colW} height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x={colX(2) + colW / 2} y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ID
      </text>
      <rect x={colX(3)} y="66" width={colW} height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x={colX(3) + colW / 2} y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        EX (T!)
      </text>
      <rect x={colX(4)} y="66" width={colW} height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x={colX(4) + colW / 2} y="83" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MEM
      </text>
      <rect x={colX(5)} y="66" width={colW} height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x={colX(5) + colW / 2} y="83" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        WB
      </text>

      {/* Row 2: PC+4 (wrong path) */}
      <text x="16" y="120" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        0x104: ADD r3,r4,r5
      </text>
      <rect x={colX(2)} y="102" width={colW} height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x={colX(2) + colW / 2} y="119" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
        IF (wrong)
      </text>
      <rect x={colX(3)} y="102" width={colW} height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x={colX(3) + colW / 2} y="119" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
        ID (wrong)
      </text>
      <rect x={colX(4)} y="102" width={colW} height="26" rx="5" fill="var(--danger)" stroke="var(--danger)" />
      <text x={colX(4) + colW / 2} y="119" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
        FLUSH ✕
      </text>

      {/* Row 3: PC+8 (wrong path) */}
      <text x="16" y="156" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        0x108: SUB r6,r7,r8
      </text>
      <rect x={colX(3)} y="138" width={colW} height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x={colX(3) + colW / 2} y="155" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
        IF (wrong)
      </text>
      <rect x={colX(4)} y="138" width={colW} height="26" rx="5" fill="var(--danger)" stroke="var(--danger)" />
      <text x={colX(4) + colW / 2} y="155" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
        FLUSH ✕
      </text>

      {/* Row 4: Taken target L1 */}
      <text x="16" y="192" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L1:    LD  r9,[r10]
      </text>
      <text x={colX(2) + 80} y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        ← 2 wasted cycles →
      </text>
      {['IF', 'ID', 'EX', 'MEM'].map((stg, idx) => (
        <g key={stg}>
          <rect
            x={colX(4 + idx)}
            y="174"
            width={colW}
            height="26"
            rx="5"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeWidth="1.5"
          />
          <text
            x={colX(4 + idx) + colW / 2}
            y="191"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--ok)"
          >
            {stg}
          </text>
        </g>
      ))}

      {/* Redirect arrow from C3 EX to C4 L1 IF */}
      <path
        d={`M ${colX(3) + colW} 79 L ${colX(4) - 6} 79 L ${colX(4) - 6} 187 L ${colX(4) - 1} 187`}
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2"
        markerEnd="url(#chArrowOk)"
      />

      {/* Divider */}
      <line x1="16" y1="224" x2="824" y2="224" stroke="var(--border)" strokeWidth="1" />

      {/* Bottom Section: Deep OoO Core */}
      <text x="16" y="246" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2. Modern 4–6 Wide Superscalar Out-of-Order Core (Ch. 4): Resolved Around Cycle 15–20!
      </text>

      {[
        { x: 16, w: 102, title: 'C1–C2', sub: 'Fetch + BPU', fill: 'var(--accent-soft)', stroke: 'var(--accent)', fg: 'var(--accent)' },
        { x: 124, w: 136, title: 'C3–C5', sub: 'Decode / µop Cache', fill: 'var(--accent-soft)', stroke: 'var(--accent-border)', fg: 'var(--text)' },
        { x: 266, w: 146, title: 'C6–C8', sub: 'Rename & ROB (Ch.4)', fill: 'var(--purple-soft)', stroke: 'var(--purple-border)', fg: 'var(--purple)' },
        { x: 418, w: 222, title: 'C9–C15', sub: 'OoO Scheduler / Wait (Ch.4)', fill: 'var(--warn-soft)', stroke: 'var(--warn)', fg: 'var(--warn)' },
        { x: 646, w: 178, title: 'C16: EX Resolve!', sub: 'Mispredict → ROB Flush', fill: 'var(--danger-soft)', stroke: 'var(--danger)', fg: 'var(--danger)' },
      ].map((seg) => (
        <g key={seg.title}>
          <rect x={seg.x} y="256" width={seg.w} height="44" rx="6" fill={seg.fill} stroke={seg.stroke} strokeWidth="1.5" />
          <text x={seg.x + seg.w / 2} y="274" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={seg.fg}>
            {seg.title}
          </text>
          <text x={seg.x + seg.w / 2} y="291" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
            {seg.sub}
          </text>
        </g>
      ))}

      {/* Bottom flush annotation */}
      <line x1="124" y1="316" x2="640" y2="316" stroke="var(--danger)" strokeWidth="1.8" markerStart="url(#chArrowDanger)" markerEnd="url(#chArrowDanger)" />
      <rect x="206" y="305" width="352" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="382" y="320" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        15–20 cycles × 4–6 wide = 60–100+ speculative µops squashed!
      </text>
    </svg>
  );
}

function ControlHazardVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <ControlHazardPipelineSvg />
      <div className="lab-grid-2">
        <Fragment index={0} focusMode="highlight">
          <div
            className="panel-box"
            style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--purple)', fontSize: '0.78rem', height: '100%' }}
          >
            <strong style={{ color: 'var(--purple)' }}>Ch. 2 → Ch. 4 Bridge (Superscalar &amp; BPU):</strong>{' '}
            <span style={{ color: 'var(--text-secondary)' }}>
              Unlike Ch. 2’s 1-wide scalar core (<code>CPI ≥ 1.0</code>), modern <strong>superscalar</strong> cores
              fetch &amp; retire <strong>4–6 instructions/cycle</strong> (<code>CPI_base ≈ 0.25</code>,{' '}
              <code>IPC = 1/CPI ≈ 4.0</code>) via a speculative Reorder Buffer (ROB, Ch. 4). The{' '}
              <strong>Branch Prediction Unit (BPU)</strong> must steer fetch every cycle before decode even begins.
            </span>
          </div>
        </Fragment>
        <Fragment index={1} focusMode="highlight">
          <div
            className="panel-box"
            style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--accent)', fontSize: '0.78rem', height: '100%' }}
          >
            <strong style={{ color: 'var(--accent)' }}>Chapter 3 Roadmap — Two Fetch-Stage Questions:</strong>{' '}
            <span style={{ color: 'var(--text-secondary)' }}>
              Every taken branch requires two Cycle-0 guesses: <strong>(1) Direction</strong> (Taken vs. Not-Taken?
              → 3.2.1–3.2.2 predictors; 3.3.1 Spectre v1) and <strong>(2) Target PC</strong> (Jump where? → 3.2.1
              BTB/RAS; 3.3.2 Spectre v2 &amp; Retbleed).
            </span>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function StaticVsDynamicSvg() {
  const cards = [
    {
      x: 16,
      title: '1. Always-Not-Taken',
      badge: 'Predict Fall-Through',
      tone: 'var(--warn-soft)',
      stroke: 'var(--warn)',
      fg: 'var(--warn)',
      lines: [
        'Rule: always fetch PC + len',
        'Cost: 0 SRAM, no target table',
        'Loops: misses every back-edge',
        'Accuracy: ~30–40% (poor)',
      ],
    },
    {
      x: 292,
      title: '2. BTFNT Heuristic',
      badge: 'Sign of Branch Offset',
      tone: 'var(--accent-soft)',
      stroke: 'var(--accent)',
      fg: 'var(--accent)',
      lines: [
        'Backward (off < 0) → Taken',
        'Forward  (off > 0) → Not-Taken',
        'Loops: ~90% on back-edges!',
        'Accuracy: ~65–70% overall',
      ],
    },
    {
      x: 568,
      title: '3. Compiler Hints / PGO',
      badge: 'Profile-Guided Optimization',
      tone: 'var(--purple-soft)',
      stroke: 'var(--purple)',
      fg: 'var(--purple)',
      lines: [
        '[[likely]] / __builtin_expect',
        'Lays out hot path sequentially',
        'Fixed at compile time only',
        'Blind to runtime input shifts',
      ],
    },
  ];

  return (
    <svg
      viewBox="0 0 840 388"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of static branch prediction schemes (Always-Not-Taken, BTFNT with concrete negative vs positive offset assembly example, Compiler Hints / PGO) and why data-dependent branches require dynamic hardware predictors"
    >
      <defs>
        <marker
          id="sdArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="sdArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <text x="16" y="18" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Static Branch Prediction Schemes (Fixed Rules — Never Learn at Runtime)
      </text>

      {cards.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="28" width="256" height="128" rx="8" fill={c.tone} stroke={c.stroke} strokeWidth="1.5" />
          <text x={c.x + 14} y="49" fontSize="11.3" fontWeight="700" fill={c.fg}>
            {c.title}
          </text>
          <text x={c.x + 14} y="64" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {c.badge}
          </text>
          <line x1={c.x + 12} y1="71" x2={c.x + 244} y2="71" stroke={c.stroke} strokeOpacity="0.35" />
          {c.lines.map((line, i) => (
            <text
              key={line}
              x={c.x + 14}
              y={89 + i * 17}
              fontSize="9.8"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              • {line}
            </text>
          ))}
        </g>
      ))}

      {/* Concrete 4-line BTFNT Assembly Offset Strip */}
      <rect x="16" y="168" width="808" height="80" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="30" y="185" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Concrete BTFNT Example — How Sign of PC-Relative Offset Encodes Loops vs. Forward Skips:
      </text>
      <text x="30" y="203" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0x100: add  r1, r1, 1      <tspan fill="var(--text-muted)">; loop body</tspan>
      </text>
      <text x="30" y="219" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        0x10C: jnz  0x100          <tspan fill="var(--ok)">; offset = -12 (&lt; 0, loop back-edge) → BTFNT predicts TAKEN</tspan>
      </text>
      <text x="30" y="237" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="700">
        0x110: cmp  r2, 0  │  0x114: jz 0x144  <tspan fill="var(--warn)">; offset = +48 (&gt; 0, forward if/err) → predicts NOT-TAKEN</tspan>
      </text>

      {/* Arrow down */}
      <line x1="420" y1="248" x2="420" y2="266" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sdArrowAccent)" />

      {/* Bottom Comparison: Static Failure vs Dynamic Hardware */}
      <rect x="16" y="270" width="414" height="110" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="30" y="290" fontSize="11" fontWeight="700" fill="var(--danger)">
        Why Static Hints Fail on Data-Dependent Branches
      </text>
      <text x="30" y="309" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        if (order.price &gt; threshold) {'{'} ... {'}'}  // forward branch
      </text>
      <text x="30" y="328" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Bull market (95% Taken): BTFNT guesses NT → 95% MISS!
      </text>
      <text x="30" y="346" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Phase change / alternating (T,N,T,N): Static → 50% MISS!
      </text>
      <text x="30" y="364" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Throughput (IPC = 1/CPI) drops from 4.0 → ~0.5–1.5!
      </text>

      {/* Connector arrow */}
      <line x1="430" y1="325" x2="462" y2="325" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#sdArrowOk)" />

      <rect x="466" y="270" width="358" height="110" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="480" y="290" fontSize="11" fontWeight="700" fill="var(--ok)">
        Dynamic Hardware Predictors (Section 3.2)
      </text>
      <text x="480" y="309" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Track runtime outcomes in SRAM tables
      </text>
      <text x="480" y="327" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Adapt instantaneously to data &amp; phases
      </text>
      <text x="480" y="345" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        • Correlate branches via Global History
      </text>
      <text x="480" y="364" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        → 95% (2-bit) to &gt;99% (TAGE / Perceptron)
      </text>
    </svg>
  );
}

function CmovVsBranchTimelineSvg() {
  return (
    <svg
      viewBox="0 0 840 364"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Side-by-side comparison of CMOV instruction semantics and cycle timelines: a well-predicted branch breaks loop-carried data dependencies via speculation, while CMOV eliminates flushes at the cost of a serialized 2-cycle loop-carried dependency chain"
    >
      <defs>
        <marker
          id="cmovArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="cmovArrowWarn"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top ISA Semantics Strip */}
      <rect x="16" y="10" width="808" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="30" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
        What CMOV (Conditional Move) Does at the ISA / Flag Level — Dataflow Instead of Control Flow:
      </text>
      <text x="30" y="47" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        cmp  [mid], key        <tspan fill="var(--text-muted)">; compares operands and sets CPU condition flags (EFLAGS)</tspan>
      </text>
      <text x="30" y="63" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        cmovl base, mid        <tspan fill="var(--text-secondary)" fontWeight="400">; if Less flag=1: base ← mid, else keep base. NO jump, NO BPU, 0 flushes!</tspan>
      </text>

      {/* Left Panel: Well-Predicted Branch (Overlapped Speculation) */}
      <rect x="16" y="84" width="398" height="206" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="30" y="105" fontSize="11" fontWeight="700" fill="var(--ok)">
        A. Well-Predicted Branch (&gt;98% acc): Speculation Overlaps!
      </text>
      <text x="30" y="121" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CPU guesses branch BEFORE cmp finishes → 0-cyc dependency chain
      </text>

      {/* Cycle ticks Left */}
      {['C1', 'C2', 'C3', 'C4', 'C5', 'C6'].map((c, idx) => (
        <text
          key={`l-${c}`}
          x={96 + idx * 50 + 22}
          y="141"
          textAnchor="middle"
          fontSize="9.2"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text-muted)"
        >
          {c}
        </text>
      ))}

      {/* Iter 1, 2, 3 overlapping */}
      {[
        { row: 'Iter 1', y: 150, start: 0 },
        { row: 'Iter 2', y: 186, start: 0.6 },
        { row: 'Iter 3', y: 222, start: 1.2 },
      ].map((it) => {
        const x0 = 96 + it.start * 50;
        return (
          <g key={it.row}>
            <text x="30" y={it.y + 16} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {it.row}
            </text>
            <rect x={x0} y={it.y} width="46" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
            <text x={x0 + 23} y={it.y + 15} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
              cmp
            </text>
            <rect x={x0 + 50} y={it.y} width="60" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x={x0 + 80} y={it.y + 15} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              spec next
            </text>
          </g>
        );
      })}

      <text x="30" y="274" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        ✓ 3 iterations overlap in ~4 cycles! (Only pays 18 cyc on mispredict)
      </text>

      {/* Right Panel: Branchless CMOV (Serialized Data Dependency) */}
      <rect x="426" y="84" width="398" height="206" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="440" y="105" fontSize="11" fontWeight="700" fill="var(--warn)">
        B. Branchless CMOV: Serialized 2-Cycle Data Dependency!
      </text>
      <text x="440" y="121" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Iter k+1 MUST wait for Iter k’s cmp + cmov to compute new base
      </text>

      {/* Cycle ticks Right */}
      {['C1', 'C2', 'C3', 'C4', 'C5', 'C6'].map((c, idx) => (
        <text
          key={`r-${c}`}
          x={506 + idx * 50 + 22}
          y="141"
          textAnchor="middle"
          fontSize="9.2"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text-muted)"
        >
          {c}
        </text>
      ))}

      {/* Serialized Iter 1, 2, 3 */}
      {[
        { row: 'Iter 1', y: 150, start: 0 },
        { row: 'Iter 2', y: 186, start: 2 },
        { row: 'Iter 3', y: 222, start: 4 },
      ].map((it, idx) => {
        const x0 = 506 + it.start * 50;
        return (
          <g key={it.row}>
            <text x="440" y={it.y + 16} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {it.row}
            </text>
            <rect x={x0} y={it.y} width="46" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
            <text x={x0 + 23} y={it.y + 15} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
              cmp
            </text>
            <rect x={x0 + 50} y={it.y} width="46" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x={x0 + 73} y={it.y + 15} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
              cmov
            </text>
            {idx < 2 && (
              <path
                d={`M ${x0 + 73} ${it.y + 24} L ${x0 + 73} ${it.y + 30} L ${x0 + 100} ${it.y + 30} L ${x0 + 100} ${it.y + 36}`}
                fill="none"
                stroke="var(--warn)"
                strokeWidth="1.6"
                markerEnd="url(#cmovArrowWarn)"
              />
            )}
          </g>
        );
      })}

      <text x="440" y="274" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        ⚠ 3 iterations take 6+ cycles — but 0 flushes even on 50/50 data!
      </text>

      {/* Bottom Break-Even Calculation Bar */}
      <rect x="16" y="302" width="808" height="52" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="322" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Worked Break-Even Rule (When Does CMOV Beat a Branch?):
      </text>
      <text x="30" y="342" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        Expected Branch Cost (p_miss × 18 cyc) &gt; CMOV Dependency Cost (~2 cyc)  ⇒  p_miss &gt; 2/18 ≈ 11.1%
      </text>
      <text x="642" y="342" fontSize="9.5" fill="var(--text-secondary)">
        (Rule of thumb: 5–15% crossover)
      </text>
    </svg>
  );
}

const BRANCHLESS_CODE = `// ── 1. Branchy: unpredictable 50/50 threshold scan (DB filter / HFT signal) ──
size_t count_above_branchy(const int32_t *prices, size_t n, int32_t thresh) {
    size_t out = 0;
    for (size_t i = 0; i < n; ++i) {
        if (prices[i] > thresh) {        // x86: cmp edi, eax; jle .skip  (FLUSH!)
            out++;                       // 50% mispredict => ~9 cyc/elem wasted
        }
    }
    return out;
}

// ── 2. Branchless: conditional move / bitwise predicate accumulation ────────
size_t count_above_branchless(const int32_t *prices, size_t n, int32_t thresh) {
    size_t out = 0;
    for (size_t i = 0; i < n; ++i) {
        out += (prices[i] > thresh);     // x86: cmp + setg + add  (or cmovg!)
    }                                    // 0 branch flushes — steady ~1 cyc/elem
    return out;
}

// ── 3. HFT Orderbook / Branchless Binary Search (lower_bound) ───────────────
size_t lower_bound_cmov(const int32_t *levels, size_t n, int32_t key) {
    const int32_t *base = levels;
    while (n > 1) {
        size_t half = n >> 1;
        const int32_t *mid = base + half;
        // Compiles to: cmp [mid], key; cmovl base, mid  (NO branch mispredict!)
        base = (*mid < key) ? mid : base;
        n -= half;                       // Next probe depends on CMOV result
    }
    return (size_t)(base - levels) + (*base < key);
}`;

export const branchPenaltyAndBranchlessTopic: Topic = {
  id: 'branch-penalty-branchless',
  number: '3.1',
  title: 'The Branch Penalty & Branchless Programming',
  summary:
    'Why 15–20 cycle branch flushes devastate wide superscalar IPC, how CMOV and bitwise predication eliminate control hazards on high-entropy HFT and database workloads, and why predictable branches still beat CMOV.',
  status: 'ready',
  sections: [
    {
      id: 'branch-penalty-and-cmov',
      number: '3.1.1',
      title: 'Control Hazards, Static Prediction & Superscalar CPI',
      depth: 'concept',
      summary:
        'Why branches break pipelining across 5-stage and wide superscalar cores, why static heuristics plateau at ~65–70%, and how a 15–20 cycle flush collapses IPC even at 95% accuracy.',
      prerequisites: ['Chapter 1 (ISA & Performance)', 'Chapter 2 (5-Stage Pipeline, Control Hazards & CPI)'],
      terms: [
        'control hazard',
        'BPU',
        'superscalar',
        'static branch prediction',
        'BTFNT',
        'branch misprediction penalty',
        'pipeline flush',
        'effective CPI',
        'IPC',
        'MPKI',
      ],
      slides: [
        {
          id: 'why-branches-break-pipelining',
          title: 'Why Branches Break Pipelining (Control Hazards Explained)',
          subtitle:
            'A pipelined CPU must fetch a new instruction every single cycle, yet a conditional branch does not reveal its outcome until Execute — leaving the frontend flying blind.',
          tag: 'Core Concept',
          fragments: 1,
          takeaway:
            'Control hazards arise because the Fetch stage needs Next PC in Cycle 1, while the branch condition is only resolved 2 cycles later in a 5-stage core — and 15–20 cycles later in a deep out-of-order CPU.',
          visual: <ControlHazardVisual />,
          terms: ['control hazard', 'BPU', 'superscalar', 'blind fetch window', 'pipeline flush', 'speculative execution', 'ROB'],
          notes: (
            <>
              <p>
                Every clock cycle, the Instruction Fetch (<code>IF</code>) stage must send a{' '}
                <strong>Program Counter (PC)</strong> to the L1 Instruction Cache to keep the pipeline full. For
                straight-line arithmetic (<code>ADD</code>, <code>MUL</code>, <code>LD</code>), the next PC is
                trivially <code>PC + insn_len</code>. Conditional branches — such as RISC <code>BEQ</code> (branch
                if equal), x86 <code>JLE</code> (jump if less or equal), or ARM64 <code>CBZ</code> (compare and
                branch if zero) — shatter this assumption because the CPU must answer{' '}
                <strong>two questions in Cycle 0</strong>: <em>(1) Direction</em> (Taken vs. Not-Taken?) and{' '}
                <em>(2) Target Address</em> (Where to jump if Taken?).
              </p>
              <ul>
                <li>
                  <strong>In a classic 5-stage in-order pipeline (Ch. 2):</strong> <code>BEQ r1, r2, L1</code> is
                  fetched at <strong>Cycle 1</strong>, decoded at <strong>Cycle 2</strong>, and its registers are
                  finally compared in the ALU during <code>EX</code> at <strong>Cycle 3</strong>. During Cycles 2
                  and 3, the frontend guesses fall-through (<code>PC+4</code>, <code>PC+8</code>); if the branch is
                  actually Taken, both wrong-path instructions must be <strong>flushed</strong> (turned into NOP
                  bubbles), losing 2 cycles.
                </li>
                <li>
                  <strong>Ch. 2 → Ch. 4 Forward Bridge (4–6 Wide Superscalar Out-of-Order Core):</strong> Unlike
                  Ch. 2’s 1-instruction-per-cycle scalar core (<code>CPI ≥ 1.0</code>), modern{' '}
                  <strong>superscalar</strong> CPUs fetch and retire 4–6 instructions every cycle (
                  <code>CPI_base ≈ 0.25</code>, <code>IPC = 1/CPI ≈ 4.0</code>). Before executing, a branch passes
                  through the <strong>Branch Prediction Unit (BPU)</strong>, multi-stage decode (or a decoded
                  micro-op cache, <code>µop Cache</code>), register renaming (eliminating false register
                  conflicts), Reorder Buffer (<code>ROB</code>) allocation, and the out-of-order scheduler queue
                  (all covered deeply in Chapter 4). Reaching the ALU takes <strong>15–20 cycles</strong> (or 100+
                  cycles if the condition waits on a DRAM cache miss), so a misprediction squashes{' '}
                  <strong>60 to 100+ speculative micro-ops</strong>!
                </li>
              </ul>
              <Callout kind="invariant" title="Why Modern CPUs Cannot Simply Stall on Branches">
                Approximately <strong>1 in every 5 instructions</strong> in integer code is a branch. If a deep
                out-of-order core stalled 16 cycles at every branch instead of speculating, its effective throughput
                would plummet by more than <strong>12×</strong>! Accurate branch prediction is therefore not an
                optional optimization — it is what makes deep pipelining viable at all.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Computer Organization and Design (6th ed., Ch. 4: The Processor — Control Hazards)',
              authors: 'David A. Patterson & John L. Hennessy',
              year: 2020,
              note: 'Canonical 5-stage pipeline control-hazard walkthrough and flush timing.',
            },
          ],
        },
        {
          id: 'static-vs-dynamic-branch-prediction',
          title: 'Static vs. Dynamic Branch Prediction',
          subtitle:
            'Compile-time heuristics like Backward-Taken / Forward-Not-Taken capture simple loops, but collapse on data-dependent branches — forcing CPUs to learn behavior dynamically in silicon.',
          tag: 'Design Trade-off',
          takeaway:
            'Static rules freeze one guess at compile time (~65–70% accuracy); dynamic hardware predictors learn runtime bias and history patterns to surpass 99% accuracy.',
          visual: <StaticVsDynamicSvg />,
          terms: ['static branch prediction', 'Always-Not-Taken', 'BTFNT', 'back-edge', 'PGO', 'dynamic branch prediction'],
          notes: (
            <>
              <p>
                Before investing transistors in dynamic SRAM predictor tables, architects explored{' '}
                <strong>static branch prediction</strong> — fixed rules decided before or at decode time without
                tracking past branch outcomes:
              </p>
              <ol>
                <li>
                  <strong>Always-Not-Taken (Predict Fall-Through):</strong> Simply keep fetching{' '}
                  <code>PC + insn_len</code> and flush whenever a branch is taken. Requires zero hardware tables,
                  but fails catastrophically on loop <strong>back-edges</strong> (the conditional jump at the bottom
                  of a loop that jumps backward to the loop’s start — taken 90%–99.9% of the time), yielding only{' '}
                  <strong>~30–40%</strong> accuracy on real programs.
                </li>
                <li>
                  <strong>Backward-Taken, Forward-Not-Taken (BTFNT):</strong> Inspects the sign bit of the
                  PC-relative branch displacement. As shown in the assembly strip above, compilers emit loop
                  back-edges with <em>negative</em> offsets (<code>jnz 0x100</code>, offset <code>-12</code>) and
                  rare <code>if</code>/error skips with <em>positive</em> offsets (<code>jz 0x144</code>, offset{' '}
                  <code>+48</code>). BTFNT gets simple loops right (~90%+) and raises overall static accuracy to{' '}
                  <strong>~65–70%</strong>.
                </li>
                <li>
                  <strong>
                    Compiler Hints &amp; Profile-Guided Optimization (PGO, <code>[[likely]]</code> /{' '}
                    <code>__builtin_expect</code>):
                  </strong>{' '}
                  Lets the programmer or a runtime profile mark the hot direction at compile time. Modern x86-64
                  CPUs actually <em>ignore</em> legacy ISA branch-hint prefix bytes (hardware predictors are far
                  smarter), yet <code>[[likely]]</code>/<code>[[unlikely]]</code> remains crucial because the
                  compiler lays out the hot path as straight-line fall-through code — maximizing L1 Instruction
                  Cache density and minimizing pressure on the branch-target table (BTB, covered in Section 3.2.1)!
                </li>
              </ol>
              <Callout kind="pitfall" title="Why Static Hints Cannot Solve Data-Dependent Control Flow">
                A forward branch like <code>if (order.price &gt; threshold)</code> might be Taken 95% of the time
                on one input dataset, Taken 5% of the time on another, or alternate <code>T, N, T, N</code> across
                entries. No single compile-time bit can adapt to changing runtime data — motivating{' '}
                <strong>dynamic hardware branch predictors</strong> that observe live outcomes and adapt in
                nanoseconds.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Branch Prediction for Free',
              authors: 'Thomas Ball & James R. Larus',
              venue: 'ACM SIGPLAN PLDI',
              year: 1993,
              note: 'Quantified static compile-time heuristics (loop, pointer, opcode) and established their ~75–80% accuracy ceiling.',
            },
          ],
        },
        {
          id: 'effective-cpi-branch-flush',
          title: 'Worked Derivation: Why 95% Branch Accuracy Destroys Superscalar IPC',
          subtitle:
            'On a 4-wide out-of-order CPU with an 18-cycle misprediction flush, a seemingly small 5% misprediction rate burns 42% of peak throughput.',
          tag: 'Worked Derivation',
          fragments: 1,
          takeaway:
            'Deep wide superscalar pipelines amplify branch flushes multiplicatively: low base CPI means even 1%–5% misprediction dominates total execution time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div
                    className="panel-box"
                    style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--purple)', fontSize: '0.78rem', height: '100%' }}
                  >
                    <strong style={{ color: 'var(--purple)' }}>Why CPI_base = 0.25 (Ch. 2 → Ch. 4):</strong>{' '}
                    <span style={{ color: 'var(--text-secondary)' }}>
                      Ch. 2’s 1-wide scalar floor is <code>CPI ≥ 1.0</code>. A <strong>4-wide superscalar</strong>{' '}
                      core retires 4 instructions/cycle ⇒ <code>CPI_base = 1/4 = 0.25</code> (
                      <code>IPC = 1/CPI = 4.0</code>).
                    </span>
                  </div>
                </Fragment>
                <Fragment index={0} focusMode="highlight">
                  <div
                    className="panel-box"
                    style={{ padding: '0.45rem 0.7rem', borderLeft: '3px solid var(--accent)', fontSize: '0.78rem', height: '100%' }}
                  >
                    <strong style={{ color: 'var(--accent)' }}>Key Metric — MPKI:</strong>{' '}
                    <span style={{ color: 'var(--text-secondary)' }}>
                      <strong>Mispredictions Per Kilo-Instructions</strong> ={' '}
                      <code>1000 × f_br × p_miss</code>. At <code>f_br = 0.20</code>, <code>5%</code> misses ={' '}
                      <strong>10 MPKI</strong>; <code>0.5%</code> misses = <strong>1 MPKI</strong>.
                    </span>
                  </div>
                </Fragment>
              </div>
              <Fragment index={1}>
                <Derivation
                  title="Effective CPI & IPC Under 15–20 Cycle Modern Pipeline Flushes"
                  steps={[
                    {
                      label: 'Extend the Chapter 2 CPI equation to dynamic branch prediction',
                      tex: '\\text{CPI}_{\\text{eff}} = \\text{CPI}_{\\text{base}} + f_{\\text{br}} \\cdot p_{\\text{miss}} \\cdot C_{\\text{flush}}',
                      note: 'In a classic 5-stage scalar pipeline (Ch. 2), base CPI is 1.0 and C_flush is 1–2 cycles. On a modern 4–6 wide out-of-order core (Intel Golden Cove, AMD Zen 4, Apple M-series), base CPI drops to ~0.25 (IPC = 4.0) while C_flush jumps to 15–20 cycles (~60–100+ speculative micro-ops discarded!).',
                    },
                    {
                      label: 'Plug in typical integer workload parameters (20% branches, 18-cycle flush)',
                      tex: '\\text{CPI}_{\\text{base}} = 0.25 \\;(\\text{IPC}=4.0), \\quad f_{\\text{br}} = 0.20, \\quad C_{\\text{flush}} = 18\\text{ cycles}',
                      note: 'Integer server/compiler/database code averages ~1 conditional branch every 5 instructions (f_br = 0.20). Flush latency covers fetch, decode, rename, issue, ALU compare, and ROB recovery.',
                    },
                    {
                      label: 'Evaluate 95% predictor accuracy (p_miss = 0.05 → 10 MPKI)',
                      tex: '\\text{CPI}_{\\text{eff}} = 0.25 + (0.20 \\times 0.05 \\times 18) = 0.25 + 0.18 = 0.43 \\implies \\text{IPC} = \\frac{1}{0.43} \\approx 2.33',
                      note: '95% accuracy sounds impressive, yet IPC collapses from 4.00 down to 2.33 — a 42% throughput loss! Almost half of all clock cycles are spent refilling a flushed pipeline.',
                    },
                    {
                      label: 'Evaluate an unpredictable 50/50 branch in a tight loop (p_miss = 0.50 → 100 MPKI)',
                      tex: '\\text{CPI}_{\\text{eff}} = 0.25 + (0.20 \\times 0.50 \\times 18) = 0.25 + 1.80 = 2.05 \\implies \\text{IPC} \\approx 0.49',
                      note: '88% of your superscalar core sits idle flushing its own Reorder Buffer! This is why sorting/filtering unsorted arrays with an unpredictable if-branch runs 4×–8× slower than identical branchless code.',
                    },
                    {
                      label: 'Evaluate a modern SOTA TAGE predictor (99.5% accuracy → 1 MPKI)',
                      tex: '\\text{CPI}_{\\text{eff}} = 0.25 + (0.20 \\times 0.005 \\times 18) = 0.25 + 0.018 = 0.268 \\implies \\text{IPC} \\approx 3.73',
                      note: 'Pushing accuracy from 95% to 99.5% cuts branch flush stalls by 10× and recovers 93% of ideal superscalar IPC. Every extra 0.5% accuracy matters enormously at 4–6 wide issue!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          terms: ['CPI', 'IPC', 'MPKI', 'pipeline flush', 'superscalar', 'Reorder Buffer', 'perf stat'],
          notes: (
            <>
              <p>
                In Chapter 2, a 5-stage scalar pipeline had a base CPI of 1.0 and resolved branches in 1–2 cycles.
                Modern high-frequency out-of-order cores (Intel Golden Cove/Raptor Cove: ~15–20 cycles; AMD Zen 4:
                ~13–18 cycles; Apple M-series: ~14–16 cycles) suffer a <strong>double penalty</strong>:
              </p>
              <ol>
                <li>
                  <strong>Deeper pipelines inflate <MathFormula tex="C_{\text{flush}}" />:</strong> A branch
                  instruction must travel through fetch, branch-target steering, pre-decode (finding variable-length
                  instruction boundaries), multi-instruction decode (or decoded µop cache), register rename, dispatch
                  into scheduler queues (Ch. 4), and ALU execution before the CPU knows whether its guess was right
                  — and if the branch depends on a slow last-level L3 cache (Ch. 5) or DRAM load, effective
                  resolution delay can exceed <strong>50–200 cycles</strong>!
                </li>
                <li>
                  <strong>Wider issue shrinks <MathFormula tex="\text{CPI}_{\text{base}}" />:</strong> Because a
                  4-wide or 6-wide core retires 4–6 instructions per cycle on straight-line code, flushing 18 cycles
                  discards <strong>70–100+ potential instruction slots</strong>.
                </li>
              </ol>
              <Callout kind="invariant" title="Hardware Architects Measure MPKI, Not Raw Accuracy %">
                Instead of raw misprediction %, CPU architects benchmark predictors in{' '}
                <strong>MPKI (Mispredictions Per Kilo-Instructions)</strong>:{' '}
                <MathFormula tex="\text{MPKI} = 1000 \cdot f_{\text{br}} \cdot p_{\text{miss}}" />. With{' '}
                <MathFormula tex="f_{\text{br}} = 0.20" />, 5% misprediction is <strong>10 MPKI</strong>; modern
                TAGE/Perceptron predictors target <strong>2–4 MPKI</strong> across complex server and SPEC
                (standard CPU benchmark suite) workloads.
              </Callout>
              <Callout kind="production" title="Production Profiling: Measure Real MPKI with Linux perf">
                Run <code>perf stat -e instructions,branches,branch-misses ./service_bench</code> on any Linux
                server or container. Suppose <code>perf</code> reports <code>2,000,000,000 instructions</code>,{' '}
                <code>400,000,000 branches</code>, and <code>12,400,000 branch-misses</code> (3.1% miss rate): then{' '}
                <code>MPKI = (12.4M / 2,000M) × 1000 = 6.2 MPKI</code>. Above ~4–5 MPKI, run{' '}
                <code>perf record -e branch-misses</code> + <code>perf report</code> to pinpoint the exact hot
                branch for a branchless rewrite (Section 3.1.2) or PGO layout pass!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Computer Architecture: A Quantitative Approach (6th ed., Ch. 3: Instruction-Level Parallelism)',
              authors: 'John L. Hennessy & David A. Patterson',
              year: 2017,
              note: 'Canonical quantitative model of superscalar branch penalties and dynamic speculation.',
            },
          ],
        },
      ],
    },
    {
      id: 'branchless-programming-cmov',
      number: '3.1.2',
      title: 'Branchless Programming & the CMOV Trade-off',
      depth: 'mechanism',
      summary:
        'How CMOV and bitwise predication convert control dependencies into data dependencies, the cycle-level overlap vs. serialization trade-off, and the exact crossover math for HFT and database hot paths.',
      prerequisites: ['Section 3.1.1 (Control Hazards & Superscalar CPI)'],
      terms: [
        'CMOV',
        'EFLAGS',
        'predication',
        'control dependency',
        'data dependency',
        'selection vector',
        'selectivity',
        'lower_bound',
      ],
      slides: [
        {
          id: 'cmov-mechanics-and-dependency-timeline',
          title: 'How CMOV Works: Control Speculation Overlap vs. Data Dependency Serialization',
          subtitle:
            'Conditional moves eliminate branch flushes completely — but trade speculative parallelism for a serialized data-dependency chain.',
          tag: 'Microarch Trade-off',
          takeaway:
            'A predicted branch breaks loop-carried dependencies via speculation (0-cycle path); CMOV eliminates flushes but adds a 2-cycle cmp→cmov dependency, winning only when p_miss × C_flush > ~2 cycles (~11% miss rate).',
          visual: <CmovVsBranchTimelineSvg />,
          terms: ['CMOV', 'EFLAGS', 'jcc', 'csel', 'control dependency', 'data dependency', 'break-even'],
          notes: (
            <>
              <p>
                A <strong>Conditional Move</strong> (x86-64 <code>cmovl</code> / <code>cmovg</code>, ARM64{' '}
                <code>csel</code> = conditional select) avoids conditional jumps (<code>jcc</code>) entirely by
                turning control flow into straight-line dataflow:
              </p>
              <ol>
                <li>
                  <code>cmp a, b</code> subtracts the operands internally and sets the CPU’s condition-code register
                  (<code>EFLAGS</code> on x86-64, <code>NZCV</code> flags on ARM64) — recording Less, Equal, or
                  Greater.
                </li>
                <li>
                  <code>cmovl dst, src</code> reads <code>EFLAGS</code> and copies <code>src → dst</code> if Less
                  (or leaves <code>dst</code> unchanged otherwise). Because the Program Counter never jumps, the
                  Branch Prediction Unit is never consulted and <strong>zero pipeline flushes can ever occur</strong>!
                </li>
              </ol>
              <p>
                <strong>Why not replace EVERY branch with <code>CMOV</code>?</strong> Because out-of-order CPUs can{' '}
                <em>speculate past a conditional jump</em> before <code>cmp</code> finishes — overlapping Iter 1,
                Iter 2, and Iter 3 in parallel! By contrast, <code>CMOV</code> creates a{' '}
                <strong>true read-after-write data dependency</strong>: the next iteration cannot even compute its
                input address until both <code>cmp</code> (~1 cycle) and <code>cmov</code> (~1 cycle) finish.
                Comparing expected costs per iteration:
              </p>
              <p>
                <MathFormula
                  display
                  tex="p_{\text{miss}} \cdot C_{\text{flush}} > C_{\text{cmov}} \implies p_{\text{miss}} \cdot 18 > 2 \implies p_{\text{miss}} > \frac{2}{18} \approx 11.1\%"
                />
              </p>
              <Callout kind="pitfall" title="Safety Constraint: CMOV Always Evaluates Both Operands">
                You cannot replace <code>if (ptr != NULL) x = *ptr;</code> with <code>CMOV</code>, because the
                load <code>*ptr</code> executes unconditionally before <code>CMOV</code> selects the result —
                triggering a segmentation fault whenever <code>ptr</code> is <code>NULL</code>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Intel 64 and IA-32 Architectures Optimization Reference Manual',
              authors: 'Intel Corporation',
              note: 'Documents CMOV 1-cycle micro-op latency (Broadwell+) and dependency-chain vs. misprediction crossover.',
            },
          ],
        },
        {
          id: 'branchy-vs-branchless-cmov',
          title: 'Branchy vs. Branchless (CMOV & Bitwise Predication) in HFT & Databases',
          subtitle:
            'Eliminating control hazards on high-entropy 50/50 data — and spotting the exact lines where CMOV serializes binary search.',
          tag: 'Systems Optimization',
          takeaway:
            'Use branchless CMOV / setg accumulation for unpredictable 15%–85% selectivity scans and L1/L2 binary search; keep branches when misprediction is <2% (error checks, sorted data).',
          visual: (
            <CodeWalkthrough
              title="Branchy jcc vs. Branchless setg / cmovl in Database Scans & HFT Orderbooks"
              filename="branchless_hotpath.c"
              language="c"
              code={BRANCHLESS_CODE}
              steps={[
                {
                  title: 'Branchy Scan: Maximum Entropy = Maximum Flushes',
                  tag: '50% Selectivity',
                  lines: [2, 3, 4, 5, 6, 7, 8, 9, 10],
                  explanation:
                    'When prices[] is unsorted and ~50% of elements exceed thresh (50% selectivity — the fraction passing the filter), the conditional jump `jle .skip` (jump if less-or-equal) has ~1 bit of Shannon entropy (coin-flip randomness) per element. No predictor beats 50%: half of all iterations trigger an 18-cycle ROB flush (~9–12 cycles/element).',
                },
                {
                  title: 'Branchless Predicate Accumulation (Zero Control Hazard)',
                  tag: 'Database Scans',
                  lines: [13, 14, 15, 16, 17, 18, 19],
                  explanation:
                    'Turning the boolean into arithmetic — x86 `cmp` + `setg` (set byte to 1 if greater, else 0) + `movzx` (zero-extend byte to 64-bit integer) + `add`, or SIMD vector compares (AVX2/AVX-512, Ch. 7) — removes the jump completely! Columnar engines (DuckDB, ClickHouse, MonetDB) use this to build a selection vector (compact array of matching row indices: `sel[out] = i; out += pred;`) at steady ~1 cyc/elem.',
                },
                {
                  title: 'HFT / Low-Latency Branchless Binary Search (CMOV)',
                  tag: 'Orderbook Lookup',
                  lines: [22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32],
                  explanation:
                    'Every probe of binary search on uniformly random keys is a ~50/50 coin flip! Standard std::lower_bound suffers ~10 mispredicts per 1024-element lookup (~180 wasted cycles!). Rewriting the update as `base = (*mid < key) ? mid : base` emits `cmp` + `cmovl` (conditional move if less): zero flushes, deterministic latency, and 2×–4× faster for L1/L2-resident HFT price-level tables.',
                },
                {
                  title: 'The Hidden Cost of CMOV: True Data Dependency!',
                  tag: 'When Branches Win',
                  lines: [26, 27, 28, 29],
                  explanation:
                    'Inspect lines 26–29 closely: line 28 (`base = (*mid < key) ? mid : base`, compiled to `cmovl`) feeds directly into the next iteration’s `mid = base + half` (line 26). The CPU MUST wait for both `cmp` (setting EFLAGS) and `cmovl` before issuing the next load — whereas a >98% predictable branch breaks this dependency via speculation!',
                },
              ]}
            />
          ),
          terms: ['CMOV', 'branchless programming', 'predication', 'selection vector', 'selectivity', 'lower_bound', 'data dependency', 'HFT'],
          notes: (
            <>
              <p>
                <strong>Staff/Principal production rule of thumb:</strong> On modern x86-64 and ARM64 (
                <code>csel</code>), the practical break-even sits around <strong>5%–15% misprediction rate</strong>{' '}
                (matching our <code>p_miss &gt; 2/18 ≈ 11%</code> derivation):
              </p>
              <ul>
                <li>
                  <strong>Keep the branch (<code>&lt; 2%</code> mispredicts):</strong> Rare error/null checks, HFT
                  risk &amp; circuit-breaker guards taken 0.01% of the time, or sorted/clustered database columns
                  with 1% or 99% selectivity. Annotate cold paths with PGO or C++20{' '}
                  <code>[[likely]]</code>/<code>[[unlikely]]</code> so the hot path stays straight-line in L1
                  Instruction Cache.
                </li>
                <li>
                  <strong>Go branchless (<code>15%–50%</code> mispredicts):</strong> Unsorted columnar database
                  filters (15%–85% selectivity), L1/L2-resident binary search (<code>lower_bound</code>), quicksort
                  partitioning on random keys, and min/max clamping — using <code>CMOV</code>,{' '}
                  <code>setg + add</code>, bitwise masks, or SIMD masked vector instructions (Ch. 7).
                </li>
              </ul>
              <Callout kind="production" title="Verify the Compiler Actually Emitted CMOV!">
                Compilers like GCC and Clang conservatively avoid emitting <code>cmov</code> unless optimization
                heuristics think the branch is unpredictable. Always inspect disassembly (<code>objdump -d</code> or
                Compiler Explorer) or check <code>perf stat -e branch-misses</code> after refactoring a hot loop to
                verify your ternary expression actually lowered to <code>cmov</code> / <code>csel</code> rather than
                a conditional jump!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Selection Conditions in Main Memory',
              authors: 'Kenneth A. Ross',
              venue: 'ACM SIGMOD',
              year: 2002,
              note: 'Seminal database paper demonstrating branchless predicate evaluation outperforms branching across 15%–85% selectivity.',
            },
            {
              label: 'Intel 64 and IA-32 Architectures Optimization Reference Manual',
              authors: 'Intel Corporation',
              note: 'Documents CMOV micro-op latency (1 cycle since Broadwell) and guidance on branch predictability vs. conditional moves.',
            },
          ],
        },
        {
          id: 'branch-penalty-cmov-check',
          title: 'Retrieval Check: Branches vs. Branchless CMOV',
          subtitle: 'Apply p_miss × C_flush vs. data-dependency cost to two production hot paths.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Core: C_flush = 18 cyc, CMOV dependency = 2 cyc. Loop A: HFT guard taken 0.01% of orders. Loop B: DB filter passing 45% of unsorted rows."
              prompt="Which choice maximizes throughput?"
              options={[
                {
                  id: 'a',
                  label: 'CMOV in both loops to eliminate all branch misses and pipeline flushes',
                  detail: 'Serializes Loop A’s critical path even though the branch is 99.99% predictable',
                },
                {
                  id: 'b',
                  label: 'Branches in both loops because TAGE predictors exceed 99% accuracy',
                  detail: 'No predictor can beat coin-flip entropy on unsorted 45% selectivity data in Loop B',
                },
                {
                  id: 'c',
                  label: 'Loop A: keep branch (speculation overlaps); Loop B: branchless CMOV/setg',
                  detail: 'Loop A p_miss ≈ 0.01% (<< 11% break-even); Loop B p_miss ≈ 45% (>> 11% break-even)',
                },
                {
                  id: 'd',
                  label: 'Loop A: CMOV (0.01% starves BPU); Loop B: keep branch (45% balances out)',
                  detail: 'Inverts both predictability and the break-even threshold',
                },
              ]}
              correctId="c"
              explanation="Apply the break-even rule (p_miss × 18 > 2 ⇒ p_miss > ~11%): Loop A’s 0.01% risk check is predicted >99.98% accurately, so expected flush cost is ~0.002 cycles/iter — keeping the branch lets the out-of-order core speculate past it at 0 cycles on the critical path (while CMOV would serialize every order!). Loop B’s unsorted 45% filter has ~45% misprediction (~8.1 wasted flush cycles per row), far exceeding the ~1–2 cycle branchless cost — so rewriting Loop B branchless delivers a massive speedup."
            />
          ),
          terms: ['CMOV', 'branchless programming', 'break-even', 'selectivity', 'speculation'],
          notes: (
            <p>
              Remember the core microarchitectural insight: <strong>branchless code is not universally faster</strong>.
              Always profile <code>branch-misses</code> with <code>perf stat</code> first — only pay the
              data-dependency cost of <code>CMOV</code> when misprediction flushes actually exceed it!
            </p>
          ),
        },
      ],
    },
  ],
};
