import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, StateTrace } from '@/primitives';
import { TomasuloRobLab } from './labs/TomasuloRobLab';

function OooPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 280"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Four-stage out-of-order microarchitecture diagram: In-order Dispatch and Rename, Out-of-order Issue and Execute, Common Data Bus Writeback, and In-order ROB Commit"
    >
      <defs>
        <marker id="oooBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="oooPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="oooOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="oooWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Stage Headers */}
      <rect x="12" y="10" width="182" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="103" y="26" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Dispatch &amp; Rename (In-Order)
      </text>

      <rect x="210" y="10" width="248" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="334" y="26" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        2. Issue &amp; Execute (Out-of-Order)
      </text>

      <rect x="474" y="10" width="156" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="552" y="26" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        3. Writeback / CDB (OoO)
      </text>

      <rect x="646" y="10" width="182" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="737" y="26" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        4. Commit / Retire (In-Order)
      </text>

      {/* Stage 1: Front-end Rename */}
      <rect x="12" y="46" width="182" height="86" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="103" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Front-End RAT + Free List
      </text>
      <text x="103" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        R1 → P32, then R1 → P34
      </text>
      <text x="103" y="102" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        • Allocates dest PRF tag
      </text>
      <text x="103" y="117" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        • Allocates ROB, IQ &amp; Mem Q (5.3)
      </text>

      {/* Stage 2: Reservation Stations & Execution Units */}
      <rect x="210" y="46" width="124" height="122" rx="7" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="272" y="65" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Issue Queue / RS
      </text>
      <text x="272" y="82" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Wakeup: parallel tag
      </text>
      <text x="272" y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        match (CAM) on CDB
      </text>
      <rect x="220" y="106" width="104" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="272" y="121" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Select (Oldest Ready)
      </text>
      <text x="272" y="150" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        INT / FP / Addr queues
      </text>

      {/* Execution Units */}
      {[
        { y: 46, label: 'ALU 0 / ALU 1 (1c)' },
        { y: 80, label: 'MUL / FP FMA (2–4c)' },
        { y: 114, label: 'Addr Gen (AGU)' },
        { y: 148, label: 'Branch Unit (BRU)' },
      ].map((eu) => (
        <g key={eu.label}>
          <rect x="352" y={eu.y} width="106" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="405" y={eu.y + 17} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            {eu.label}
          </text>
          <path d={`M 334 ${eu.y + 13} L 350 ${eu.y + 13}`} fill="none" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#oooPurple)" />
        </g>
      ))}

      {/* Stage 3: PRF & CDB */}
      <rect x="474" y="46" width="156" height="128" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="552" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        PRF + Common Data Bus
      </text>
      <text x="552" y="84" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Writes result to PRF[Pdest]
      </text>
      <rect x="486" y="96" width="132" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="552" y="111" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        CDB: Broadcast Tag
      </text>
      <text x="552" y="123" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (e.g. P34 ready, P32 ready)
      </text>
      <text x="552" y="148" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Marks ROB[id].Done = 1
      </text>
      <text x="552" y="162" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        (or latches Fault / Mispred)
      </text>

      {/* Stage 4: ROB & R-RAT */}
      <rect x="646" y="46" width="182" height="128" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="737" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Reorder Buffer (FIFO)
      </text>
      <rect x="658" y="75" width="158" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="737" y="90" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        HEAD → Retire 4–12 µops/c
      </text>
      <text x="737" y="114" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        • Updates Retire RAT (R-RAT)
      </text>
      <text x="737" y="129" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        • Frees Old Phys → Free List
      </text>
      <text x="737" y="144" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        • Drains Stores → L1 Data Cache
      </text>
      <text x="737" y="160" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        • Fault at HEAD? Flush all!
      </text>

      {/* Forward arrows between stages */}
      <path d="M 194 86 L 208 86" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#oooBlue)" />
      <path d="M 458 106 L 472 106" fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#oooWarn)" />
      <path d="M 630 106 L 644 106" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#oooOk)" />

      {/* Dispatch tail allocation to ROB */}
      <path d="M 103 132 L 103 214 L 700 214 L 700 176" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#oooBlue)" />
      <rect x="260" y="203" width="286" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="403" y="216" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--accent)">
        In-Order Allocation at ROB TAIL (records Arch, New Phys, Old Phys)
      </text>

      {/* CDB Wakeup Feedback Loop */}
      <path d="M 552 174 L 552 192 L 272 192 L 272 170" fill="none" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#oooWarn)" />
      <text x="412" y="187" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        CDB Tag Broadcast Wakes Dependent Issue-Queue Entries!
      </text>

      {/* Retirement Free List & R-RAT Restore Feedback */}
      <path d="M 760 174 L 760 252 L 60 252 L 60 134" fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#oooOk)" />
      <rect x="215" y="241" width="420" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="425" y="255" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--ok)">
        Commit returns Old Phys → Free List | Fault copies Retire RAT (R-RAT) → Front-End RAT (1 cyc!)
      </text>
    </svg>
  );
}

function IssueQueueAnatomySvg() {
  return (
    <svg
      viewBox="0 0 840 272"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Anatomy of an Issue Queue entry showing Wakeup CAM tag comparison, Oldest-First Select arbiter, and Classic Data-Capture versus Modern Tag-Only Unified PRF"
    >
      <defs>
        <marker id="iqWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="iqOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Box: One Issue Queue Row + Wakeup CAM + Select */}
      <rect x="12" y="10" width="816" height="136" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Inside One Issue Queue / Reservation Station Row (Wakeup CAM → Select Arbiter)
      </text>

      {/* Broadcast Tag Wire */}
      <rect x="26" y="38" width="212" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="132" y="53" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        CDB Broadcast Tag: P34
      </text>
      <path d="M 238 49 L 336 49 L 336 68" fill="none" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#iqWarn)" />
      <path d="M 336 49 L 478 49 L 478 68" fill="none" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#iqWarn)" />

      {/* Header Fields of an IQ Entry */}
      {[
        { x: 26, w: 48, title: 'Valid', val: '1', bg: 'var(--bg-subtle)', bd: 'var(--border)' },
        { x: 78, w: 60, title: 'Age', val: 'ROB#4', bg: 'var(--bg-subtle)', bd: 'var(--border)' },
        { x: 142, w: 58, title: 'Op', val: 'SUB', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
        { x: 204, w: 138, title: 'Src1 Tag + Rdy (CAM)', val: 'P34 | 0→1!', bg: 'var(--ok-soft)', bd: 'var(--ok)' },
        { x: 346, w: 138, title: 'Src2 Tag + Rdy (CAM)', val: 'P7  | 1', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' },
        { x: 488, w: 72, title: 'Dest Tag', val: 'P35', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
      ].map((f) => (
        <g key={f.title}>
          <rect x={f.x} y="70" width={f.w} height="44" rx="4" fill={f.bg} stroke={f.bd} />
          <text x={f.x + f.w / 2} y="85" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text-muted)">
            {f.title}
          </text>
          <text x={f.x + f.w / 2} y="103" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {f.val}
          </text>
        </g>
      ))}

      {/* Ready AND gate + Select Arbiter */}
      <path d="M 560 92 L 594 92" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#iqOk)" />
      <rect x="598" y="64" width="214" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="705" y="82" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Src1.Rdy &amp;&amp; Src2.Rdy == 1
      </text>
      <text x="705" y="97" textAnchor="middle" fontSize="8.8" fill="var(--text)">
        → Request to Oldest-First Select
      </text>
      <text x="705" y="111" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Grant ALU1 Port → Read PRF!
      </text>

      <text x="26" y="135" fontSize="8.8" fill="var(--text-secondary)">
        <strong>What is a CAM?</strong> Content-Addressable Memory compares a search key (broadcast tag P34) against EVERY waiting row in parallel in 1 cycle (fast, power-hungry) — unlike SRAM, which reads 1 row by address.
      </text>

      {/* Bottom Left: Classic 1967 Data-Capture */}
      <rect x="12" y="158" width="398" height="104" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="26" y="178" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Classic 1967 Tomasulo: Data-Capture RS (Next Slide’s Lab)
      </text>
      <text x="26" y="197" fontSize="9" fill="var(--text-secondary)">
        • CDB broadcasts BOTH Tag + 64-bit Value (e.g. P34 = 42).
      </text>
      <text x="26" y="213" fontSize="9" fill="var(--text-secondary)">
        • Waiting RS entries copy and store operand values inside each RS row.
      </text>
      <text x="26" y="229" fontSize="9" fill="var(--text-secondary)">
        • Great for teaching visually, but copying 256/512-bit vectors into RS
      </text>
      <text x="26" y="244" fontSize="9" fill="var(--text-muted)">
        slots wastes huge silicon area and wire capacitance on modern wide cores.
      </text>

      {/* Bottom Right: Modern Tag-Only Unified PRF */}
      <rect x="430" y="158" width="398" height="104" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="444" y="178" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Modern Unified-PRF Core (R10K / Zen 5 / Lion Cove / Apple M)
      </text>
      <text x="444" y="197" fontSize="9" fill="var(--text-secondary)">
        • Issue Queue stores ONLY tiny ~9-bit tags + Ready bits (zero data!).
      </text>
      <text x="444" y="213" fontSize="9" fill="var(--text-secondary)">
        • Wakeup broadcasts tags only — even 1 cycle BEFORE execution finishes!
      </text>
      <text x="444" y="229" fontSize="9" fill="var(--text-secondary)">
        • ONLY the selected µop reads its operands from the PRF (or bypass wires)
      </text>
      <text x="444" y="244" fontSize="9" fill="var(--ok)" fontWeight="650">
        after Select → enables 1-cycle back-to-back ALU chaining at 5+ GHz!
      </text>
    </svg>
  );
}

function RecoveryMechanismSvg() {
  return (
    <svg
      viewBox="0 0 840 190"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of 1-cycle exception recovery using R-RAT at ROB head versus 1-cycle branch misprediction recovery using RAT checkpoints mid-ROB"
    >
      <defs>
        <marker id="recDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="recBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Exception Recovery at ROB Head */}
      <rect x="12" y="10" width="398" height="170" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="211" y="29" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        A. Precise Exception Recovery (Wait for ROB Head)
      </text>

      {/* ROB strip */}
      {[
        { x: 26, label: 'ROB#1', sub: 'FAULT #PF', fill: 'var(--danger-soft)', bd: 'var(--danger)' },
        { x: 118, label: 'ROB#2', sub: 'Squash', fill: 'var(--danger-soft)', bd: 'var(--danger-border)' },
        { x: 210, label: 'ROB#3', sub: 'Squash', fill: 'var(--danger-soft)', bd: 'var(--danger-border)' },
        { x: 302, label: 'ROB#4', sub: 'Squash', fill: 'var(--danger-soft)', bd: 'var(--danger-border)' },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x} y="42" width="84" height="36" rx="4" fill={b.fill} stroke={b.bd} />
          <text x={b.x + 42} y="57" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {b.label}
          </text>
          <text x={b.x + 42} y="70" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
            {b.sub}
          </text>
        </g>
      ))}
      <text x="68" y="91" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        HEAD
      </text>

      {/* Bulk copy diagram */}
      <rect x="34" y="104" width="136" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="102" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Retirement RAT (R-RAT)
      </text>
      <text x="102" y="132" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Exact committed map
      </text>

      <path d="M 170 121 L 234 121" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#recDanger)" />
      <text x="202" y="114" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        1-cyc copy
      </text>

      <rect x="238" y="104" width="150" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="313" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Front-End RAT Restored
      </text>
      <text x="313" y="132" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Flush entire ROB + trap OS
      </text>

      <text x="211" y="164" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Rare event: waiting for HEAD costs nothing; recovers exact ISA state!
      </text>

      {/* Right: Branch Mispredict Recovery Mid-ROB */}
      <rect x="430" y="10" width="398" height="170" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="629" y="29" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        B. Branch Mispredict Recovery (Immediate Mid-ROB!)
      </text>

      {[
        { x: 444, label: 'ROB#1', sub: 'Keep (older)', fill: 'var(--ok-soft)', bd: 'var(--ok-border)', tc: 'var(--ok)' },
        { x: 536, label: 'ROB#2 (BR)', sub: 'MISPRED!', fill: 'var(--warn-soft)', bd: 'var(--warn)', tc: 'var(--warn)' },
        { x: 628, label: 'ROB#3', sub: 'Squash only', fill: 'var(--danger-soft)', bd: 'var(--danger-border)', tc: 'var(--danger)' },
        { x: 720, label: 'ROB#4', sub: 'Squash only', fill: 'var(--danger-soft)', bd: 'var(--danger-border)', tc: 'var(--danger)' },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x} y="42" width="84" height="36" rx="4" fill={b.fill} stroke={b.bd} />
          <text x={b.x + 42} y="57" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {b.label}
          </text>
          <text x={b.x + 42} y="70" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={b.tc}>
            {b.sub}
          </text>
        </g>
      ))}
      <text x="578" y="91" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">
        Checkpoint saved at Dispatch!
      </text>

      <rect x="452" y="104" width="142" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="523" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Branch RAT Checkpoint
      </text>
      <text x="523" y="132" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        RAT + Free List ptr @ BR
      </text>

      <path d="M 594 121 L 652 121" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#recBlue)" />
      <text x="623" y="114" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">
        1-cyc load
      </text>

      <rect x="656" y="104" width="150" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="731" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Front-End RAT Restored
      </text>
      <text x="731" y="132" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ROB#1 keeps running!
      </text>

      <text x="629" y="164" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Common event: zero wait for HEAD — starts correct path immediately!
      </text>
    </svg>
  );
}

function DistributedSchedulersSvg() {
  return (
    <svg
      viewBox="0 0 840 165"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Modern decoupled out-of-order core pairing a large 576-entry FIFO SRAM Reorder Buffer with small distributed domain-specific Issue Queues for Integer, AGU, and FP/Vector ports"
    >
      <defs>
        <marker id="dsArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Huge Cheap ROB SRAM */}
      <rect x="12" y="12" width="236" height="140" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="130" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Giant ROB: 448–630+ Entries
      </text>
      <text x="130" y="49" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Simple FIFO SRAM Ring Buffer
      </text>
      <rect x="26" y="60" width="208" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="130" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Zero Associative CAM Searches!
      </text>
      <text x="130" y="90" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Only indexed writes at TAIL &amp; reads at HEAD
      </text>
      <text x="130" y="118" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Cheap area &amp; low power → can grow huge
      </text>
      <text x="130" y="133" textAnchor="middle" fontSize="8.6" fill="var(--ok)" fontWeight="650">
        to hide 250+ cycle DRAM misses!
      </text>

      {/* Middle: Distributed Compact Issue Queues */}
      {[
        { y: 12, name: 'INT ALU Issue Queue', size: '~60–100 entries (CAM)', ports: 'ALU 0–5 · MUL · BRU', color: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' },
        { y: 61, name: 'Mem / AGU Issue Queue', size: '~40–80 entries (CAM)', ports: 'Load AGU 0–2 · Store AGU', color: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' },
        { y: 110, name: 'FP / Vector Issue Queue', size: '~60–120 entries (CAM)', ports: 'FMA 0–2 · SIMD Shuffle', color: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' },
      ].map((q) => (
        <g key={q.name}>
          <path d={`M 248 82 L 296 ${q.y + 21}`} fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dsArrow)" />
          <rect x="300" y={q.y} width="248" height="42" rx="6" fill={q.bg} stroke={q.bd} />
          <text x="312" y={q.y + 17} fontSize="9.6" fontWeight="700" fill={q.color}>
            {q.name}
          </text>
          <text x="312" y={q.y + 32} fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {q.size}
          </text>
          <path d={`M 548 ${q.y + 21} L 584 ${q.y + 21}`} fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dsArrow)" />
          <rect x="588" y={q.y} width="240" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="708" y={q.y + 17} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
            Execution Ports (Local Bypass)
          </text>
          <text x="708" y={q.y + 32} textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill={q.color}>
            {q.ports}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const tomasuloAndRobTopic: Topic = {
  id: 'tomasulo-and-rob',
  number: '5.2',
  title: "Tomasulo's Algorithm & the Reorder Buffer",
  summary:
    'Dynamic out-of-order execution via Reservation Stations and Common Data Bus tag broadcast (Tomasulo 1967) combined with strict in-order retirement via the Reorder Buffer (Smith & Pleszkun 1988) for 1-cycle speculative recovery and precise exceptions.',
  status: 'ready',
  sections: [
    {
      id: 'tomasulo-rob-mechanism',
      number: '5.2.1',
      title: 'Dynamic Scheduling, Wakeup-Select & In-Order Commit',
      depth: 'mechanism',
      summary:
        'How the 4-stage OoO engine reconciles out-of-order execution with strict sequential ISA semantics, inside Wakeup-Select CAMs, interactive cycle-by-cycle Tomasulo+ROB simulation, and 1-cycle recovery via R-RAT and RAT checkpointing.',
      prerequisites: [
        'Section 5.1.1 (ILP & Hardware Register Renaming)',
        'Chapter 3 (Precise Exceptions)',
        'Chapter 4 (Branch Prediction & Speculation)',
      ],
      terms: [
        "Tomasulo's algorithm",
        'Reservation Station',
        'Issue Queue',
        'CAM',
        'Common Data Bus',
        'CDB',
        'wakeup',
        'select',
        'Reorder Buffer',
        'ROB',
        'R-RAT',
        'RAT checkpoint',
        'precise exception',
      ],
      slides: [
        {
          id: 'ooo-four-stages',
          title: 'The Four Stages of Out-of-Order Execution (Tomasulo + ROB)',
          subtitle:
            'In-order at the front, dataflow out-of-order in the core, and strictly in-order at the back — reconciling massive parallelism with sequential software illusions.',
          tag: 'Core Architecture',
          takeaway:
            'Tomasulo’s Reservation Stations + CDB execute instructions in dataflow order; the Reorder Buffer (ROB) commits them in exact program order.',
          visual: <OooPipelineSvg />,
          terms: ["Tomasulo's algorithm", 'Reservation Station', 'CDB', 'Reorder Buffer', 'PRF', 'R-RAT'],
          notes: (
            <>
              <p>
                Every high-performance CPU core since the late 1990s is built by fusing two landmark inventions:
              </p>
              <ol>
                <li>
                  <strong>Tomasulo’s Algorithm (IBM System/360 Model 91, 1967):</strong> Invented hardware
                  register renaming, distributed <strong>Reservation Stations</strong>, and tag-based{' '}
                  <strong>Common Data Bus (CDB)</strong> forwarding so floating-point instructions could execute
                  out of order around long-latency memory loads and divides. <em>Limitation:</em> Tomasulo’s
                  original 1967 design wrote results straight to registers on CDB broadcast — so it suffered{' '}
                  <strong>imprecise exceptions</strong> and could not execute speculatively past unresolved
                  branches!
                </li>
                <li>
                  <strong>The Reorder Buffer (Smith &amp; Pleszkun, 1985/1988):</strong> Added a FIFO circular
                  buffer allocated in-order at Dispatch and retired strictly in-order at Commit. Results stay{' '}
                  <em>speculative</em> inside the Physical Register File until their instruction reaches the{' '}
                  <strong>ROB Head</strong>.
                </li>
              </ol>
              <h4>The 4 Lifecycle Stages of Every µop</h4>
              <ul>
                <li>
                  <strong>1. Dispatch &amp; Rename (In-Order):</strong> Read source tags from the Front-end RAT,
                  pop a fresh destination register <code>Pdest</code> from the Free List, save{' '}
                  <code>Old Phys</code> into a new entry at <code>ROB[tail]</code>, and insert the µop into an
                  Issue Queue / Reservation Station (and into the memory <strong>Load/Store Queue</strong>,
                  detailed in Section 5.3, if it touches memory).
                </li>
                <li>
                  <strong>2. Issue &amp; Execute (Out-of-Order):</strong> Each cycle, Reservation Stations run{' '}
                  <strong>Wakeup</strong> (parallel tag matching via <strong>Content-Addressable Memory / CAM</strong>{' '}
                  against tags broadcast on the CDB) and <strong>Select</strong> (an oldest-first arbiter picks
                  ready µops for available integer ALUs, multiply / <strong>Fused Multiply-Add (FMA)</strong>{' '}
                  units, <strong>Address Generation Units (AGUs)</strong>, or the{' '}
                  <strong>Branch Resolution Unit (BRU)</strong>). The selected µop reads operands from the PRF
                  (or bypass network) and executes.
                </li>
                <li>
                  <strong>3. Writeback / Complete (Out-of-Order):</strong> The finished execution unit writes
                  its result into <code>PRF[Pdest]</code>, broadcasts tag <code>Pdest</code> on the CDB to wake
                  dependent consumers immediately, and sets <code>ROB[id].Done = 1</code> (or latches an
                  exception / branch-mispredict flag without trapping yet).
                </li>
                <li>
                  <strong>4. Commit / Retire (Strictly In-Order):</strong> Up to 4–12 completed entries at{' '}
                  <code>ROB[head]</code> retire per cycle: update the{' '}
                  <strong>Retirement RAT (R-RAT — the committed-only register map)</strong>, return{' '}
                  <code>Old Phys</code> to the Free List, and signal the Store Queue to drain committed stores to
                  the <strong>Level-1 Data Cache (L1D)</strong>. If <code>ROB[head]</code> carries a fault bit,
                  the CPU flushes the entire ROB and traps cleanly!
                </li>
              </ul>
              <Callout kind="production" title="Legacy Data-in-ROB (Intel P6) vs. Modern Unified PRF (MIPS R10K / Zen / Lion Cove / Apple M)">
                Early x86 OoO cores (Intel Pentium Pro through Nehalem) stored speculative result values{' '}
                <em>inside</em> ROB entries and copied them to a separate Architectural Register File (ARF) at
                commit. Copying wide 256-bit or 512-bit vector/SIMD registers (such as x86 AVX2 / AVX-512,
                covered in Ch. 9) on commit wastes massive wire bandwidth and power! Modern cores keep values
                stationary in a single unified <strong>PRF</strong> — ROB entries store only tiny 9-bit physical
                register indices (<code>New Phys</code>, <code>Old Phys</code>), so committing a 512-bit vector
                register moves zero data bits!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'An Efficient Algorithm for Exploiting Multiple Arithmetic Units',
              authors: 'Robert M. Tomasulo',
              venue: 'IBM Journal of Research and Development, Vol. 11, No. 1, pp. 25–33',
              year: 1967,
            },
            {
              label: 'Implementing Precise Interrupts in Pipelined Processors',
              authors: 'James E. Smith & Andrew R. Pleszkun',
              venue: 'IEEE Transactions on Computers, Vol. 37, No. 5, pp. 562–573',
              year: 1988,
            },
          ],
        },
        {
          id: 'scoreboard-vs-tomasulo-vs-r10k',
          title: 'Evolution of Dynamic Scheduling: CDC 6600 Scoreboard vs. Tomasulo vs. MIPS R10000',
          subtitle:
            'Tracing the three historical milestones that turned out-of-order execution from a non-renaming stall table into modern zero-copy PRF silicon.',
          tag: 'Graduate Comparison',
          fragments: 1,
          takeaway:
            'Thornton’s CDC 6600 Scoreboard (1964) stalled on WAR/WAW without renaming; Tomasulo (1967) added distributed RS renaming + CDB; MIPS R10000 (1996) unified PRF + ROB for precise exceptions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem', overflowX: 'auto' }}>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  Three Generations of Dynamic Out-of-Order Scheduling
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.28rem 0.45rem' }}>Dimension</th>
                      <th style={{ padding: '0.28rem 0.45rem' }}>CDC 6600 Scoreboard (1964)</th>
                      <th style={{ padding: '0.28rem 0.45rem' }}>IBM 360/91 Tomasulo (1967)</th>
                      <th style={{ padding: '0.28rem 0.45rem' }}>MIPS R10000 / Modern PRF (1996+)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.28rem 0.45rem', fontWeight: 700 }}>Register Renaming</td>
                      <td style={{ padding: '0.28rem 0.45rem', color: 'var(--danger)' }}>None (central busy-bit table)</td>
                      <td style={{ padding: '0.28rem 0.45rem', color: 'var(--accent)' }}>Distributed into RS tags</td>
                      <td style={{ padding: '0.28rem 0.45rem', color: 'var(--ok)' }}>RAT + Unified PRF + Free List</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.28rem 0.45rem', fontWeight: 700 }}>WAW &amp; WAR Handling</td>
                      <td style={{ padding: '0.28rem 0.45rem' }}><strong>Stalls</strong> Issue on WAW; <strong>stalls</strong> WB on WAR</td>
                      <td style={{ padding: '0.28rem 0.45rem' }}>Eliminated via RS tags + data capture</td>
                      <td style={{ padding: '0.28rem 0.45rem' }}>Eliminated in Rename (0 stalls)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.28rem 0.45rem', fontWeight: 700 }}>Forwarding / Wakeup</td>
                      <td style={{ padding: '0.28rem 0.45rem' }}>Writes ARF first; consumer re-reads RF</td>
                      <td style={{ padding: '0.28rem 0.45rem' }}>CDB broadcasts Tag + Value to RS</td>
                      <td style={{ padding: '0.28rem 0.45rem' }}>Tag-only CAM wakeup; bypass + PRF read</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.28rem 0.45rem', fontWeight: 700 }}>Precise Exceptions</td>
                      <td style={{ padding: '0.28rem 0.45rem', color: 'var(--danger)' }}>No (imprecise)</td>
                      <td style={{ padding: '0.28rem 0.45rem', color: 'var(--danger)' }}>No (writes straight to ARF)</td>
                      <td style={{ padding: '0.28rem 0.45rem', color: 'var(--ok)' }}>Yes — ROB / Active List + R-RAT (1-cyc)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why CDC 6600 Stalled Without Renaming
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      James Thornton’s 1964 Scoreboard allowed independent instructions to execute out of order, but all
                      operands lived in one architectural register file: Issue froze whenever an older instruction was
                      already writing <code>Rd</code> (<strong>WAW stall</strong>), and Writeback froze whenever an older
                      instruction had not yet read <code>Rd</code> (<strong>WAR stall</strong>).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Tomasulo (1967) → R10000 (1996) Leap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Tomasulo replaced stalling with <em>hardware renaming</em> and <em>CDB forwarding</em> across RS
                      slots. Three decades later, MIPS R10000 decoupled tag-only Issue Queues from a unified PRF +
                      Active List (ROB), adding 1-cycle precise exceptions and branch checkpoints!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['CDC 6600', 'Scoreboard', 'Thornton', 'Tomasulo', 'MIPS R10000', 'WAR stall', 'WAW stall'],
          notes: (
            <>
              <p>
                Comparing <strong>Thornton’s Scoreboard (CDC 6600, 1964)</strong> against{' '}
                <strong>Tomasulo’s Algorithm (IBM 360/91, 1967)</strong> isolates the exact contribution of register
                renaming:
              </p>
              <ul>
                <li>
                  <strong>CDC 6600 Scoreboard:</strong> Centralized control table tracking (1) Instruction Status, (2)
                  Functional Unit Status, and (3) Register Result Status. Because there were no shadow/physical registers,
                  <code>WAW</code> blocked Issue and <code>WAR</code> blocked Write Result — and values always routed
                  through the architectural Register File rather than direct CDB bypass.
                </li>
                <li>
                  <strong>Tomasulo + R10000 PRF:</strong> Tomasulo decentralized control into Reservation Stations and
                  introduced tag renaming + CDB forwarding; MIPS R10000 unified the architectural and physical register
                  files (<code>PRF</code>) with an in-order Active List (<code>ROB</code>), creating the exact template
                  used by modern x86 and ARM cores.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Parallel Operation in the Control Data 6600',
              authors: 'James E. Thornton',
              venue: 'AFIPS Fall Joint Computer Conference',
              year: 1964,
              note: 'Introduced the hardware Scoreboard for out-of-order dynamic scheduling without register renaming.',
            },
          ],
        },
        {
          id: 'issue-queue-wakeup-select',
          title: 'Inside the Issue Queue: Wakeup CAM, Select Arbiter & Data-Capture vs. Unified PRF',
          subtitle:
            'How waiting instructions monitor the Common Data Bus in parallel every cycle — and how modern tag-only Issue Queues evolve Tomasulo’s classic 1967 design.',
          tag: 'Hardware Mechanism',
          takeaway:
            'Wakeup uses a Content-Addressable Memory (CAM) to match broadcast tags against every waiting source in 1 cycle; modern cores keep data stationary in the PRF rather than copying values into RS slots.',
          visual: <IssueQueueAnatomySvg />,
          terms: ['Issue Queue', 'Reservation Station', 'CAM', 'SRAM', 'Wakeup', 'Select', 'data-capture', 'unified PRF'],
          notes: (
            <>
              <p>
                Before running the interactive Tomasulo + ROB simulator on the next slide, zoom into what lives
                inside a single <strong>Issue Queue / Reservation Station</strong> entry and how{' '}
                <strong>Wakeup–Select</strong> operates cycle by cycle:
              </p>
              <ul>
                <li>
                  <strong>CAM vs. SRAM:</strong> Normal <strong>SRAM</strong> (like the PRF or ROB) takes an
                  index (e.g., row #14) and reads one entry — cheap, dense, and low-power. A{' '}
                  <strong>CAM (Content-Addressable Memory)</strong> works in reverse: you broadcast a{' '}
                  <em>search key</em> (destination tag <code>P34</code>) across wires to <em>every row at once</em>,
                  and hardware comparators inside every slot check <code>Src1.Tag == P34</code> and{' '}
                  <code>Src2.Tag == P34</code> in parallel! Any match flips that operand’s <code>Ready</code> bit
                  from <code>0 → 1</code>.
                </li>
                <li>
                  <strong>Wakeup → Select → Register Read:</strong> Once both <code>Src1.Rdy == 1</code> and{' '}
                  <code>Src2.Rdy == 1</code>, the entry raises a request to the <strong>Select arbiter</strong>,
                  which picks the oldest ready µop per execution port. On modern cores, tags for fixed-latency
                  1-cycle ALUs are broadcast <em>speculatively</em> during Select so dependent back-to-back adds
                  wake up on consecutive clock ticks (with the actual result forwarded over the ALU bypass
                  network)!
                </li>
                <li>
                  <strong>Reconciling Classic Tomasulo vs. Modern Unified PRF:</strong> In Tomasulo’s classic
                  1967 IBM 360/91 design (<strong>data-capture</strong>), the CDB carried both the tag and the
                  64-bit value, copying the value directly into waiting Reservation Station slots. Modern cores
                  (MIPS R10000, Zen 5, Lion Cove, Apple M) separate <strong>scheduling</strong> (tag-only Issue
                  Queues) from <strong>storage</strong> (the unified PRF) so wide values never get copied into RS
                  slots. For visual clarity, the interactive lab on the next slide shows both tags and captured
                  values inside each RS row so you can trace arithmetic and tags at a glance!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'tomasulo-rob-worked-trace',
          title: 'Worked Pre-Lab Trace: 4 Instructions Through Rename, Wakeup, CDB & ROB',
          subtitle:
            'Before opening the 5-panel interactive simulator, step through 6 cycles on a small 4-instruction sequence to see RAT, RS, CDB, and ROB evolve in lockstep.',
          tag: 'Worked State Trace',
          takeaway:
            'Rename maps R1 twice (P32 then P34) to kill WAW/WAR; MUL & SUB execute out of order while LD misses in L2, and ROB retires strictly in program order.',
          visual: (
            <StateTrace
              title="4-Instruction OoO Trace: I0: LD R1,[R0] · I1: ADD R2,R1,R3 · I2: MUL R1,R4,R5 · I3: SUB R6,R1,R7"
              columns={['Structure', 'State at Cycle', 'Delta']}
              steps={[
                {
                  label: 'Cycle 1: Rename I0 & I1',
                  summary: 'I0 allocates P32 for R1 (Old=P1); I1 reads P32 and allocates P33 for R2 (Old=P2).',
                  state: {
                    'Front-end RAT': 'R1→P32, R2→P33, R4→P4, R5→P5',
                    'R-RAT (Committed)': 'R1→P1, R2→P2, R6→P6',
                    'RS / Issue Queue': 'LD(P32) issuing · ADD(P32?, P3) waiting',
                    'ROB (head→tail)': '[#1 LD P32] [#2 ADD P33]',
                  },
                },
                {
                  label: 'Cycle 2: Rename I2 & I3 (WAW/WAR broken)',
                  summary: 'I2 re-maps R1→P34 (Old=P32), so I3 reads P34 while I1 stays bound to P32!',
                  state: {
                    'Front-end RAT': 'R1→P34, R2→P33, R6→P35',
                    'R-RAT (Committed)': 'R1→P1, R2→P2, R6→P6',
                    'RS / Issue Queue': 'LD(1/4) · ADD(P32?) · MUL(P4,P5 ready!) · SUB(P34?)',
                    'ROB (head→tail)': '[#1 LD] [#2 ADD] [#3 MUL P34] [#4 SUB P35]',
                  },
                },
                {
                  label: 'Cycles 3–4: OoO Issue While LD Stalls',
                  summary: 'LD is blocked in L2 miss (2/4 → 3/4), yet MUL issues out of order (1/2 → 2/2) using ready P4 & P5!',
                  state: {
                    'Front-end RAT': 'R1→P34, R2→P33, R6→P35',
                    'R-RAT (Committed)': 'R1→P1, R2→P2, R6→P6',
                    'RS / Issue Queue': 'LD(3/4 L2 miss) · ADD(P32?) · MUL(exec 2/2) · SUB(P34?)',
                    'ROB (head→tail)': '[#1 LD busy] [#2 ADD wait] [#3 MUL exec] [#4 SUB wait]',
                  },
                },
                {
                  label: 'Cycle 5: MUL Out-of-Order CDB Broadcast',
                  summary: 'LD is still at 4/4 L2 miss, yet MUL finishes and broadcasts P34=42 on CDB — waking SUB!',
                  status: 'ok',
                  state: {
                    'Front-end RAT': 'R1→P34(=42), R2→P33, R6→P35',
                    'R-RAT (Committed)': 'R1→P1, R2→P2, R6→P6 (unchanged!)',
                    'RS / Issue Queue': 'LD(4/4) · ADD(P32?) · SUB(P34=42 READY!)',
                    'ROB (head→tail)': '[#1 LD busy] [#2 ADD wait] [#3 MUL done] [#4 SUB exec]',
                  },
                },
                {
                  label: 'Cycle 6: LD & SUB Finish; ROB Head Commits Next',
                  summary: 'LD broadcasts P32=100 (waking ADD) and SUB broadcasts P35=40. Only #1 LD can commit first at ROB[head]!',
                  status: 'ok',
                  state: {
                    'Front-end RAT': 'R1→P34(=42), R2→P33, R6→P35(=40)',
                    'R-RAT (Committed)': 'Advancing on C7: R1→P32(=100) first, P32 freed when #3 MUL commits',
                    'RS / Issue Queue': 'ADD(P32=100 READY!) · #3/#4 cleared from RS',
                    'ROB (head→tail)': '[#1 LD done→HEAD] [#2 ADD exec] [#3 MUL done] [#4 SUB done]',
                  },
                },
              ]}
            />
          ),
          terms: ['RAT', 'R-RAT', 'CDB', 'ROB', 'Wakeup', 'WAW', 'Free List'],
          notes: (
            <>
              <p>
                Walk through the 4-instruction trace step by step before launching the full 5-panel simulator so every
                hardware table makes intuitive sense:
              </p>
              <ul>
                <li>
                  <strong>Cycles 1–2 (Rename kills WAW &amp; WAR):</strong> Look at the <code>Front-end RAT</code> row.
                  In Cycle 1, <code>I0 (LD)</code> claims physical register <code>P32</code> for <code>R1</code>, and{' '}
                  <code>I1 (ADD)</code> binds its source operand to <code>P32</code>. In Cycle 2, <code>I2 (MUL)</code>{' '}
                  also writes <code>R1</code>, so Rename allocates a brand-new physical register <code>P34</code>! Because
                  <code>I1</code> already captured tag <code>P32</code> while <code>I3 (SUB)</code> captures{' '}
                  <code>P34</code>, both versions of <code>R1</code> run side by side with zero WAW/WAR stalls.
                </li>
                <li>
                  <strong>Cycles 3–5 (Out-of-Order Wakeup &amp; CDB Broadcast):</strong> While <code>I0 (LD)</code> is
                  still waiting on an L2 cache miss, <code>I2 (MUL)</code> has both inputs ready (<code>P4, P5</code>),
                  executes early, and broadcasts <code>P34 = 42</code> on the Common Data Bus (CDB) at Cycle 5 — waking{' '}
                  <code>I3 (SUB)</code> immediately! Notice that <code>R-RAT</code> (the committed-only map) still
                  points <code>R1 → P1</code>, ensuring a Page Fault on <code>LD</code> can squash <code>MUL</code> and{' '}
                  <code>SUB</code> cleanly!
                </li>
                <li>
                  <strong>Cycle 6 (In-Order ROB Commit):</strong> Even though <code>MUL</code> and <code>SUB</code>{' '}
                  finished first, only <code>#1 LD</code> sits at <code>ROB[head]</code>, so hardware retires{' '}
                  <code>LD</code> first on Cycle 7 and only frees <code>P32</code> when <code>#3 MUL</code> (which
                  overwrote <code>R1</code>) commits!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'tomasulo-rob-lab',
          title: 'Interactive Out-of-Order Tomasulo + ROB Simulator',
          subtitle:
            'Start at Cycle 0 and step cycle-by-cycle to watch R1 rename to P32 then P34, MUL & SUB execute out of order during LD’s 4-cycle miss, and ROB commit in order — or inject a Page Fault (#PF) to watch a 1-cycle precise flush!',
          tag: 'Flagship Interactive Lab',
          takeaway:
            'MUL and SUB complete before LD commits, yet the ROB holds their results invisible to architectural state until every older instruction retires safely.',
          visual: <TomasuloRobLab />,
          terms: ['RAT', 'R-RAT', 'Reservation Station', 'CDB', 'ROB', 'precise exception', 'Free List'],
          notes: (
            <>
              <p>Run these four concrete experiments in the live simulator above (starting cleanly from Cycle 0):</p>
              <ol>
                <li>
                  <strong>Watch WAR/WAW vanish (Cycles 0 → 2):</strong> On Cycle 1, <code>LD R1, [R0]</code>{' '}
                  maps <code>R1 → P32</code> and <code>ADD</code> captures tag <code>P32</code> via intra-group
                  bypass. On Cycle 2, <code>MUL R1, R4, R5</code> re-maps <code>R1 → P34</code>! Look at{' '}
                  <code>RS-ALU0</code>: <code>ADD</code> is STILL bound to <code>P32</code>, while{' '}
                  <code>SUB</code> captures <code>P34</code>. Both versions of <code>R1</code> coexist cleanly.
                </li>
                <li>
                  <strong>Watch Out-of-Order Execution &amp; CDB Wakeup (Cycles 3 → 6):</strong> While{' '}
                  <code>LD</code> is stalled in its 4-cycle L2 miss (1/4 → 4/4), <code>MUL</code> (2c) issues out
                  of order on Cycles 3–4 (<code>1/2</code> → <code>2/2</code>), broadcasts <code>P34 = 42</code>{' '}
                  on Cycle 5 (waking <code>SUB</code> while <code>ADD</code> ignores <code>P34</code>!), and{' '}
                  <code>SUB</code> broadcasts <code>P35 = 40</code> on Cycle 6 right alongside <code>LD</code>’s{' '}
                  <code>P32 = 100</code>!
                </li>
                <li>
                  <strong>Watch In-Order ROB Commit, R-RAT vs. RAT &amp; Reclamation (Cycles 7 → 9):</strong> On{' '}
                  <strong>Cycle 7</strong>, look closely at <code>R1</code>’s RAT card: speculative Front-end RAT
                  points to <code>P34 (=42)</code> while committed <code>R-RAT</code> just advanced to{' '}
                  <code>P32 (=100)</code>! Notice also when <code>P32</code> is freed: on{' '}
                  <strong>Cycle 8</strong> when <code>I2 (MUL)</code> commits — NOT on Cycle 6 when{' '}
                  <code>I0</code> finishes!
                </li>
                <li>
                  <strong>Test Precise Exceptions (Toggle <em>Inject Page Fault (#PF) on LD</em>):</strong> Step
                  to Cycle 6 (where <code>MUL</code> already wrote <code>P34=42</code> and <code>SUB</code> wrote{' '}
                  <code>P35=40</code> speculatively while <code>ROB#1</code> flags <code>#PF</code>), then step
                  to Cycle 7. Hardware squashes <code>ROB#2–4</code>, copies <code>R-RAT → RAT</code> in{' '}
                  <strong>1 cycle</strong>, reclaims <code>P32–P35</code>, and traps to the OS with zero trace of{' '}
                  <code>MUL</code> or <code>SUB</code>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'recovery-and-wakeup-scaling',
          title: '1-Cycle Speculative Recovery: R-RAT vs. RAT Checkpoints & ROB Walk-Back',
          subtitle:
            'Why rare exceptions wait for the ROB head using the Retirement RAT, while frequent branch mispredictions roll back immediately mid-ROB via saved RAT checkpoints.',
          tag: 'Speculative Recovery',
          fragments: 1,
          takeaway:
            'R-RAT gives 1-cycle precise exception recovery at ROB head; RAT checkpoints give 1-cycle branch misprediction recovery without waiting for commit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RecoveryMechanismSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title">Exception Recovery (At ROB Head)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        Exceptions — Page Fault (<code>#PF</code>), Divide Error (<code>#DE</code>), General
                        Protection Fault (<code>#GP</code>) — are rare; waiting until ROB head costs negligible
                        average IPC.
                      </li>
                      <li>
                        When the faulting µop reaches <code>ROB[head]</code>, every older instruction is already
                        committed in <strong>R-RAT</strong>.
                      </li>
                      <li>
                        <strong>1-cycle restore:</strong> bulk-copy <code>Front-end RAT ← R-RAT</code>, flush
                        entire ROB/IQ/Mem Q, reset Free List, jump to kernel trap vector.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title">Branch Mispredict Recovery (RAT Checkpoints)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        Mispredicted branches occur every few hundred instructions — waiting 50+ cycles for a
                        branch to reach ROB head would destroy IPC!
                      </li>
                      <li>
                        At Dispatch, predicted branches save a lightweight <strong>RAT Checkpoint</strong>{' '}
                        (snapshot of Front-end RAT + Free List pointer).
                      </li>
                      <li>
                        The instant the Branch Unit detects a misprediction, hardware restores that checkpoint in{' '}
                        <strong>1 cycle</strong> and squashes <em>only</em> younger ROB entries — older work keeps
                        running!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['R-RAT', 'RAT checkpoint', 'Branch Order Buffer', 'ROB walk-back', 'precise exception'],
          notes: (
            <>
              <p>
                Separating <em>exception recovery</em> from <em>branch misprediction recovery</em> is a classic
                Amdahl’s Law optimization inside every out-of-order CPU:
              </p>
              <ul>
                <li>
                  <strong>Why exceptions wait for ROB head:</strong> A younger speculative instruction might
                  divide by zero on a wrong branch path! Deferring all exception delivery until the faulting
                  entry reaches <code>ROB[head]</code> automatically discards bogus speculative faults when the
                  older mispredicted branch squashes them.
                </li>
                <li>
                  <strong>Why branches cannot wait for ROB head:</strong> If an older load at <code>ROB[head]</code>{' '}
                  is missing in DRAM (250 cycles), waiting for a younger mispredicted branch to reach the head
                  would waste 250 cycles fetching useless wrong-path instructions instead of immediately starting
                  correct-path fetches!
                </li>
              </ul>
              <Callout kind="production" title="Hybrid Checkpointing (Branch Order Buffer) + ROB Walk-Back">
                Maintaining a RAT snapshot for every single branch in a 576-entry window could require 60+
                checkpoints. Production cores store ~16–32 fast hardware checkpoints in a dedicated{' '}
                <strong>Branch Order Buffer (BOB)</strong> for instant 1-cycle recovery; if checkpoints are
                momentarily full during a dense branch burst, hardware falls back to{' '}
                <strong>ROB walk-back</strong> — stepping backward from <code>ROB[tail]</code> at 4–8 entries/cycle
                and restoring each entry’s saved <code>Old Phys</code> mapping until it reaches the branch!
              </Callout>
            </>
          ),
        },
        {
          id: 'wakeup-cam-and-distributed-schedulers',
          title: 'Why Issue Queues Are Smaller Than ROBs: CAM Power & Bypass Scaling',
          subtitle:
            'A modern core easily affords a 576–630+ entry FIFO SRAM Reorder Buffer, but associative Wakeup CAMs and O(W²) execution bypass networks force compact, distributed Issue Queues.',
          tag: 'Microarchitecture Math',
          takeaway:
            'ROBs are cheap indexed SRAM rings; Issue Queues are power-hungry parallel CAMs — so wide cores decouple a giant ROB from smaller domain-partitioned schedulers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DistributedSchedulersSvg />
              <Derivation
                title="Quadratic Silicon Cost of Monolithic Wide Scheduling"
                revealAllByDefault
                steps={[
                  {
                    label: 'Tag-Broadcast Wakeup CAM Comparators per Cycle',
                    tex: 'N_{\\text{CAM}} = W_{\\text{issue}} \\times N_{\\text{IQ}} \\times 2\\text{ sources/entry}',
                    note: 'With issue width W = 8 and a monolithic 512-entry Issue Queue, hardware would fire 8,192 9-bit tag comparators every 0.25 ns clock cycle — burning unsustainable dynamic power and breaking 1-cycle back-to-back wakeup timing!',
                  },
                  {
                    label: 'Execution Bypass (Forwarding) Network Wiring',
                    tex: 'N_{\\text{bypass paths}} \\propto W_{\\text{exec}}^2',
                    note: 'Therefore, modern wide cores decouple a massive ROB (448–630+ entries, simple indexed SRAM) from distributed, smaller Issue Queues (separate ~40–120 entry INT ALU, AGU, and FP/Vector schedulers with local bypass rings).',
                  },
                ]}
              />
            </div>
          ),
          terms: ['SRAM', 'CAM', 'wakeup CAM', 'distributed scheduler', 'bypass network', 'issue width'],
          notes: (
            <>
              <p>
                A common misconception is that the ROB and the Reservation Stations are the same size. In reality,
                their underlying memory circuits have radically different area and energy costs:
              </p>
              <ul>
                <li>
                  <strong>ROB = Dense Indexed SRAM:</strong> Hardware only appends sequentially at{' '}
                  <code>ROB[tail]</code> and retires sequentially at <code>ROB[head]</code>. No comparator array
                  searches all 600 rows every cycle, so scaling from 224 → 576+ entries is cheap in area and
                  watts.
                </li>
                <li>
                  <strong>Issue Queue = Power-Hungry Associative CAM:</strong> Every waiting slot must compare
                  two source tags against every tag broadcast on the wakeup bus on every single clock tick.
                  Partitioning schedulers by execution domain (Integer ALU, Load/Store AGU, FP/Vector) cuts both
                  the number of CAM entries per domain and the length of bypass wires — keeping 1-cycle integer
                  ALU chaining viable at 5+ GHz!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'rob-recovery-check',
          title: 'Retrieval Check: Speculative Recovery & Precise Exceptions via the ROB',
          subtitle: 'Verify the exact hardware mechanism that protects architectural state under out-of-order execution.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="In a 6-wide OoO core, I0 (LD R1, [R0]) hits an unmapped memory address and raises a Page Fault (#PF) after 40 cycles of address translation. By cycle 12, younger instructions I2 (MUL R1, R4, R5 → P34) and I3 (SUB R6, R1, R7 → P35) have ALREADY finished executing and written their results to the PRF."
              prompt="How does the processor deliver an exact precise exception for I0 (and similarly recover in 1 cycle on a branch misprediction) without corrupting architectural registers R1 or R6?"
              options={[
                {
                  id: 'a',
                  label: 'The ROB stalls I2 and I3 at Rename until I0 finishes translating its address and completes',
                  detail: 'Forces strict in-order execution for any instruction after a load',
                },
                {
                  id: 'b',
                  label: 'Hardware runs inverse ALU operations (DIV and ADD) to mathematically undo I2 and I3',
                  detail: 'Reverses arithmetic side effects on the architectural register file',
                },
                {
                  id: 'c',
                  label: 'The OS page-fault handler scans the Reservation Stations and manually discards P34/P35',
                  detail: 'Delegates speculative microarchitectural cleanup to the OS kernel',
                },
                {
                  id: 'd',
                  label: 'I2/I3 write speculative PRF tags (P34/P35); at ROB head, R-RAT→RAT restores state in 1 cyc',
                  detail: 'Separates out-of-order execution (PRF) from in-order architectural commitment (ROB + R-RAT)',
                },
              ]}
              correctId="d"
              explanation="Because register renaming directed I2 and I3 into fresh speculative physical registers (P34, P35) while leaving the committed physical registers (P1, P6) untouched in the Retirement RAT (R-RAT), no architectural state was modified. When I0 reaches the ROB head with its fault bit set, the CPU simply squashes ROB#2–4, copies R-RAT → Front-end RAT in 1 cycle, and returns P32–P35 to the Free List. Likewise, on a branch misprediction, restoring the branch’s saved RAT checkpoint rolls back all younger speculative state in 1 cycle!"
            />
          ),
          terms: ['ROB', 'R-RAT', 'RAT checkpoint', 'precise exception', 'speculative state'],
          notes: (
            <p>
              This clean separation — <strong>speculative physical state in the PRF</strong> vs.{' '}
              <strong>committed architectural state in the R-RAT + ROB head</strong> — is the entire reason
              modern CPUs can execute 500+ instructions speculatively past 50+ predicted branches while presenting
              software with an ironclad sequential execution model. (Notice also why <strong>Spectre</strong>{' '}
              existed: flushing the ROB cleanly erases architectural register state, <em>not</em> microarchitectural
              cache-line fills left behind by transient speculative loads!)
            </p>
          ),
        },
      ],
    },
  ],
};
