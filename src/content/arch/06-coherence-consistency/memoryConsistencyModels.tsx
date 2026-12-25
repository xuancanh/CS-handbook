import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function ScInterleavingProofSvg() {
  const interleavings = [
    { id: '1', seq: 'x=1 → r1=y → y=1 → r2=x', out: '(r1=0, r2=1)' },
    { id: '2', seq: 'x=1 → y=1 → r1=y → r2=x', out: '(r1=1, r2=1)' },
    { id: '3', seq: 'x=1 → y=1 → r2=x → r1=y', out: '(r1=1, r2=1)' },
    { id: '4', seq: 'y=1 → r2=x → x=1 → r1=y', out: '(r1=1, r2=0)' },
    { id: '5', seq: 'y=1 → x=1 → r1=y → r2=x', out: '(r1=1, r2=1)' },
    { id: '6', seq: 'y=1 → x=1 → r2=x → r1=y', out: '(r1=1, r2=1)' },
  ];

  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Coherence vs Consistency contrast and proof of all 6 legal Sequential Consistency interleavings proving r1=0, r2=0 is impossible under SC"
    >
      {/* Top 2 contrast cards */}
      <rect x="14" y="10" width="388" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
        Cache Coherence (Single Address X)
      </text>
      <text x="26" y="47" fontSize="9.3" fill="var(--text-secondary)">
        Orders accesses to <tspan fontWeight="700">ONE 64B cache line</tspan> via SWMR (MESI/Directory).
      </text>
      <text x="26" y="64" fontSize="9.3" fill="var(--text-secondary)">
        Says <tspan fontWeight="700">nothing</tspan> about ordering across two addresses (<tspan fontFamily="var(--font-mono)">x</tspan> vs. <tspan fontFamily="var(--font-mono)">y</tspan>)!
      </text>

      <rect x="418" y="10" width="388" height="72" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="430" y="29" fontSize="11" fontWeight="700" fill="var(--purple)">
        Memory Consistency (≥2 Addresses: X, Y, …)
      </text>
      <text x="430" y="47" fontSize="9.3" fill="var(--text-secondary)">
        <tspan fontWeight="700">Lamport SC (1979):</tspan> Global interleaving respecting each core&apos;s program order
      </text>
      <text x="430" y="64" fontSize="9.3" fill="var(--text-secondary)">
        (like a single rotary switch picking 1 core/cycle — costs ~20–40% IPC!).
      </text>

      {/* Bottom Proof Box */}
      <rect x="14" y="92" width="792" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="112" fontSize="11" fontWeight="700" fill="var(--text)">
        Worked Proof: All 6 Legal SC Interleavings of Core 0: &#123; x=1; r1=y &#125; ∥ Core 1: &#123; y=1; r2=x &#125; (Init: x=0, y=0)
      </text>

      {interleavings.map((row, idx) => {
        const col = idx < 3 ? 0 : 1;
        const r = idx % 3;
        const x = col === 0 ? 28 : 418;
        const y = 123 + r * 30;
        return (
          <g key={row.id}>
            <rect x={x} y={y} width="374" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={x + 10} y={y + 16} fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
              #{row.id}
            </text>
            <text x={x + 34} y={y + 16} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.seq}
            </text>
            <text x={x + 364} y={y + 16} textAnchor="end" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
              {row.out}
            </text>
          </g>
        );
      })}

      {/* Impossibility Banner */}
      <rect x="28" y="216" width="764" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="410" y="234" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Notice: Step 1 MUST execute x=1 or y=1 ⇒ (r1 == 0, r2 == 0) is MATHEMATICALLY IMPOSSIBLE under SC!
      </text>
    </svg>
  );
}

function StoreBufferSbSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="x86-TSO FIFO store buffers causing Store-Buffering (SB) litmus test outcome r1=0, r2=0 and breaking Dekker mutual exclusion"
    >
      <defs>
        <marker id="sbRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="sbBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <text x="410" y="19" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Store-Buffering (SB) on x86-TSO &amp; Why Dekker&apos;s Lock Breaks · Initially: x = 0, y = 0
      </text>

      {/* Core 0 */}
      <rect x="20" y="30" width="376" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="208" y="49" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Core 0: x = 1; r1 = y; if (r1 == 0) enter_CS();
      </text>
      <rect x="34" y="59" width="166" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="117" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">FIFO Store Buffer 0</text>
      <text x="117" y="93" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">[ x ← 1 ] (pending)</text>

      <rect x="214" y="59" width="168" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="298" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Load Bypass</text>
      <text x="298" y="93" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">r1 ← y (y ∉ SB0!)</text>

      <rect x="34" y="121" width="348" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="208" y="141" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0 Private L1d: x=0 (S), y=0 (S) → r1 gets 0!
      </text>
      <line x1="298" y1="103" x2="298" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sbBlue)" />

      <text x="208" y="177" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        r1 == 0 → Core 0 ENTERS CRITICAL SECTION!
      </text>

      {/* Core 1 */}
      <rect x="424" y="30" width="376" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="612" y="49" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Core 1: y = 1; r2 = x; if (r2 == 0) enter_CS();
      </text>
      <rect x="438" y="59" width="166" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="521" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">FIFO Store Buffer 1</text>
      <text x="521" y="93" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">[ y ← 1 ] (pending)</text>

      <rect x="618" y="59" width="168" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="702" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">Load Bypass</text>
      <text x="702" y="93" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">r2 ← x (x ∉ SB1!)</text>

      <rect x="438" y="121" width="348" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="612" y="141" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1 Private L1d: x=0 (S), y=0 (S) → r2 gets 0!
      </text>
      <line x1="702" y1="103" x2="702" y2="120" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#sbRed)" />

      <text x="612" y="177" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        r2 == 0 → Core 1 ALSO ENTERS CRITICAL SECTION!
      </text>

      {/* Coherent Memory Bar */}
      <rect x="20" y="206" width="780" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="410" y="224" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Observed Outcome: r1 == 0 AND r2 == 0 — Impossible under SC, LEGAL on x86-TSO!
      </text>
      <text x="410" y="241" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Fix: insert a Store-Buffer-draining full barrier (x86 <tspan fontFamily="var(--font-mono)" fontWeight="700">MFENCE</tspan> or <tspan fontFamily="var(--font-mono)" fontWeight="700">LOCK</tspan>-prefixed instruction) between Store and Load.
      </text>
    </svg>
  );
}

function WeakOrderingMpSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Weakly ordered ARM64 and RISC-V microarchitecture showing Core 0 non-FIFO store buffer and Core 1 invalidation queue plus speculative load breaking Message-Passing"
    >
      <defs>
        <marker id="wkRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="wkWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <text x="410" y="19" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Two Independent Weak-Ordering Hazards That Break Message-Passing (MP) on ARM64 &amp; RISC-V
      </text>

      {/* Left: Core 0 Producer (W->W Hazard) */}
      <rect x="20" y="30" width="376" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="208" y="49" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Hazard A (Core 0 · W→W): Non-FIFO Store Buffer
      </text>
      <text x="208" y="64" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Program Order: payload = 42; ready = 1;
      </text>

      <rect x="34" y="74" width="166" height="50" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="117" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">Stalled on L1 Miss</text>
      <text x="117" y="109" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">payload ← 42 (RFO)</text>

      <rect x="214" y="74" width="168" height="50" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="298" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">Overtakes! (Hit in M)</text>
      <text x="298" y="109" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">ready ← 1 commits 1st!</text>

      <line x1="298" y1="124" x2="298" y2="147" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#wkRed)" />

      <rect x="34" y="150" width="348" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="208" y="170" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Coherent Memory sees ready=1 BEFORE payload=42!
      </text>

      {/* Right: Core 1 Consumer (R->R Hazard) */}
      <rect x="424" y="30" width="376" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="612" y="49" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Hazard B (Core 1 · R→R): Inv Queue &amp; Speculative Loads
      </text>
      <text x="612" y="64" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Program Order: r1 = ready; r2 = payload;
      </text>

      <rect x="438" y="74" width="166" height="50" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="521" y="91" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">Invalidation Queue</text>
      <text x="521" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">[Inv(payload)] deferred</text>
      <text x="521" y="119" textAnchor="middle" fontSize="8" fill="var(--text-muted)">(ACK sent early!)</text>

      <rect x="618" y="74" width="168" height="50" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="702" y="91" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">Speculative OoO Load</text>
      <text x="702" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">LDR payload runs early</text>
      <text x="702" y="119" textAnchor="middle" fontSize="8" fill="var(--text-muted)">(no x86 snoop-replay!)</text>

      <line x1="702" y1="124" x2="702" y2="147" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#wkRed)" />
      <line x1="521" y1="124" x2="521" y2="147" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#wkWarn)" />

      <rect x="438" y="150" width="348" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="612" y="170" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Core 1 L1d still holds stale payload=0 (S) → r2 = 0!
      </text>

      {/* Bottom Result Banner */}
      <rect x="20" y="206" width="780" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="410" y="224" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Either Hazard Alone Produces (r1 == 1, r2 == 0) — Forbidden on x86-TSO, LEGAL on ARM64 &amp; RISC-V!
      </text>
      <text x="410" y="241" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Notice: you MUST fence BOTH sides (Release on Core 0 to order W→W + Acquire on Core 1 to order R→R).
      </text>
    </svg>
  );
}

function TwoLayerReorderingSvg() {
  return (
    <svg
      viewBox="0 0 820 132"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Two-layer reordering pipeline from source code through optimizing compiler to machine code through CPU microarchitecture to coherent memory"
    >
      <defs>
        <marker id="pipeArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect x="10" y="12" width="128" height="106" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="74" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Source Code</text>
      <text x="74" y="54" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">C11 / C++11</text>
      <text x="74" y="68" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">Rust Atomics</text>
      <text x="74" y="92" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Program Order</text>

      <line x1="138" y1="65" x2="160" y2="65" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#pipeArr)" />

      <rect x="162" y="12" width="194" height="106" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="259" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Layer 1 · Compiler</text>
      <text x="259" y="51" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">• Loop hoisting (while(!ready))</text>
      <text x="259" y="66" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">• CSE / dead-store elimination</text>
      <text x="259" y="81" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">• Store/load instruction motion</text>
      <text x="259" y="102" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--warn)">Stopped by: Compiler Barrier</text>

      <line x1="356" y1="65" x2="378" y2="65" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#pipeArr)" />

      <rect x="380" y="12" width="104" height="106" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="432" y="42" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">Machine</text>
      <text x="432" y="57" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">Code</text>
      <text x="432" y="78" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">MOV / STR</text>
      <text x="432" y="92" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">STLR / FENCE</text>

      <line x1="484" y1="65" x2="506" y2="65" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#pipeArr)" />

      <rect x="508" y="12" width="194" height="106" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="605" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">Layer 2 · CPU Hardware</text>
      <text x="605" y="51" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">• Store Buffers (W→R, W→W)</text>
      <text x="605" y="66" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">• Invalidation Queues (R→R)</text>
      <text x="605" y="81" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">• Speculative OoO execution</text>
      <text x="605" y="102" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--danger)">Stopped by: CPU Fence / LDAR</text>

      <line x1="702" y1="65" x2="724" y2="65" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#pipeArr)" />

      <rect x="726" y="12" width="84" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="768" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Coherent</text>
      <text x="768" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Memory</text>
      <text x="768" y="86" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">MESI / Dir</text>
    </svg>
  );
}

const MP_CODE = `// Shared memory (initially payload = 0, ready = 0)
int payload = 0;
int ready   = 0;

// === Core 0 (Producer) — BUGGY plain/relaxed stores ===
void producer_buggy(void) {
    payload = 42;             // Store #1 (data)
    ready   = 1;              // Store #2 (flag) — NO release!
}

// === Core 1 (Consumer) — BUGGY plain/relaxed loads ===
int consumer_buggy(void) {
    while (ready == 0) {}     // Load #1 (flag)  — NO acquire!
    return payload;           // Load #2 (data)  — can return 0 on ARM64!
}

// === FIXED Portable C11 (compiles to STLR / LDAR on ARM64) ===
void producer_fixed(_Atomic int *ready_ptr) {
    payload = 42;
    atomic_store_explicit(ready_ptr, 1, memory_order_release); // ARM64: STLR
}

int consumer_fixed(_Atomic int *ready_ptr) {
    while (atomic_load_explicit(ready_ptr, memory_order_acquire) == 0) {} // ARM64: LDAR
    return payload;           // Guaranteed 42 on BOTH x86-64 and ARM64!
}`;

export const memoryConsistencyModelsTopic: Topic = {
  id: 'memory-consistency-models',
  number: '6.3',
  title: 'Hardware Memory Consistency Models & Litmus Tests',
  summary:
    'Why cache coherence is not memory consistency, Lamport’s Sequential Consistency (1979), Store Buffers & x86-TSO (SB), Invalidation Queues & ARM64/RISC-V Weak Ordering (MP & IRIW), and hardware barriers.',
  status: 'ready',
  sections: [
    {
      id: 'sc-tso-and-weak-ordering',
      number: '6.3.1',
      title: 'Coherence vs. Consistency, Lamport SC, x86-TSO & ARM64/RISC-V Weak Models',
      depth: 'mechanism',
      summary:
        'Why microarchitectural latency-hiding structures (Store Buffers, Invalidation Queues, speculative loads) visibly reorder memory operations across distinct addresses.',
      prerequisites: [
        'Chapter 4 (Out-of-Order Execution, ROB & Load/Store Queues)',
        'Topic 6.1 (MESI Cache Coherence)',
      ],
      terms: [
        'memory consistency model',
        'Sequential Consistency',
        'x86-TSO',
        'store buffer',
        'invalidation queue',
        'weak ordering',
        'Store-Buffering (SB)',
        'Message-Passing (MP)',
        'IRIW',
        'multi-copy atomicity',
      ],
      slides: [
        {
          id: 'coherence-vs-consistency-sc',
          title: 'Coherence (1 Address) ≠ Consistency (≥2 Addresses) & Lamport SC (1979)',
          subtitle:
            'A hardware system can have a 100% bug-free MESI cache hierarchy and still violate every naive programmer’s intuition about multi-threaded execution order.',
          tag: 'Foundational Distinction',
          takeaway:
            'Coherence orders accesses to ONE cache line; Memory Consistency defines legal visibility across ≥2 addresses — Lamport SC requires a total order preserving program order where each load reads the latest prior write.',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <ScInterleavingProofSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', padding: '0.5rem 0.75rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <strong>Lamport SC Axioms (1979):</strong> Execution is Sequentially Consistent iff there exists a global total order{' '}
                  <MathFormula tex="<_M" /> over all memory operations such that: (1){' '}
                  <MathFormula tex="<_M" /> extends every thread’s program order (<MathFormula tex="<_P \subseteq <_M" />), and (2) every Load returns the value written by the most recent Store to the same address before it in <MathFormula tex="<_M" />.
                </div>
              </Fragment>
            </div>
          ),
          terms: ['cache coherence', 'memory consistency', 'Sequential Consistency', 'Lamport 1979'],
          notes: (
            <>
              <p>
                Interviewers and systems engineers routinely conflate cache coherence with memory consistency.
                Keep the boundary razor-sharp:
              </p>
              <ul>
                <li>
                  <strong>Coherence</strong> is a <em>single-location</em> property: all cores agree on a single
                  total order of writes to address <code>X</code>, and reads never travel backward in time on{' '}
                  <code>X</code>.
                </li>
                <li>
                  <strong>Consistency</strong> is a <em>multi-location</em> property: if Core 0 executes{' '}
                  <code>Store(X, 1)</code> followed by <code>Store(Y, 1)</code>, can Core 1 observe{' '}
                  <code>Y == 1</code> and then <code>X == 0</code>? Coherence alone does <strong>not</strong>{' '}
                  forbid that!
                </li>
              </ul>
              <p>
                Leslie Lamport’s 1979 <strong>Sequential Consistency (SC)</strong> is the mental model humans
                naturally assume: picture a single giant global memory with a rotary switch choosing one core per
                cycle to execute its next instruction in program order. As the worked proof above shows, out of
                all 6 valid interleavings (4! / (2! × 2!) = 6) of <code>&#123;x=1; r1=y&#125;</code> ∥{' '}
                <code>&#123;y=1; r2=x&#125;</code>, the very first operation must be either <code>x=1</code> or{' '}
                <code>y=1</code>, guaranteeing that at least one core reads <code>1</code> — so{' '}
                <code>(r1=0, r2=0)</code> is mathematically impossible under SC.
              </p>
              <p>
                Unfortunately, hardware latency-hiding mechanisms (Chapter 4’s Out-of-Order speculative loads and
                per-core write/invalidation buffering, which we unpack on the next two slides) break that
                rotary-switch illusion unless explicitly constrained — because enforcing strict SC disables those
                optimizations and costs ~20–40% performance!
              </p>
            </>
          ),
          references: [
            {
              label: 'How to Make a Multiprocessor Computer That Correctly Executes Multiprocess Programs',
              authors: 'Leslie Lamport',
              venue: 'IEEE Transactions on Computers',
              year: 1979,
              note: 'Original definition of Sequential Consistency (SC).',
            },
          ],
        },
        {
          id: 'store-buffers-and-x86-tso',
          title: 'Why Store Buffers Break SC on x86-TSO: The Store-Buffering (SB) Litmus Test',
          subtitle:
            'Even when every core retires instructions in order, a private FIFO Store Buffer lets subsequent loads overtake buffered stores — breaking Dekker’s / Peterson’s lock!',
          tag: 'x86-TSO Mechanism',
          takeaway:
            'x86-TSO relaxes ONLY Store → Load ordering to different addresses because each core reads its coherent L1 while its own older store still sits in its private FIFO Store Buffer.',
          visual: <StoreBufferSbSvg />,
          terms: ['x86-TSO', 'Store Buffer', 'Store-Buffering (SB)', 'Store-Load reordering', 'store-to-load forwarding', 'MFENCE', 'snoop-replay'],
          notes: (
            <>
              <p>
                When an x86-64 core retires a store <code>x = 1</code>, line <code>x</code> might currently be in{' '}
                <code>I</code> or <code>S</code> — acquiring <code>M</code> via <code>BusRdX (RFO)</code> across
                the mesh takes 40–150 cycles! Stalling the entire OoO pipeline on every store miss would destroy
                IPC.
              </p>
              <p>
                Hardware solves this by placing a <strong>FIFO Store Buffer (Write Buffer)</strong> between the
                core and its L1d cache:
              </p>
              <ol>
                <li>
                  Core 0 drops <code>x ← 1</code> into its local Store Buffer and immediately continues executing{' '}
                  <code>r1 = y</code>.
                </li>
                <li>
                  To preserve single-thread semantics, loads check the local Store Buffer first (<strong>store-to-load
                  forwarding</strong>): a load of <code>x</code> by Core 0 sees its own buffered <code>1</code>{' '}
                  before any other core can see it (<em>local store-forwarding asymmetry</em>). But Core 0’s load
                  of <code>y</code> misses in Store Buffer 0 and reads <code>y = 0</code> straight from coherent
                  L1d!
                </li>
                <li>
                  Simultaneously, Core 1 buffers <code>y ← 1</code> in Store Buffer 1 and loads <code>x = 0</code>{' '}
                  from L1d.
                </li>
                <li>
                  Result: <strong><code>r1 == 0 &amp;&amp; r2 == 0</code></strong> — so BOTH cores pass{' '}
                  <code>if (r == 0) enter_CS()</code> and enter the critical section simultaneously, breaking
                  un-fenced Dekker’s / Peterson’s mutual exclusion on real Intel and AMD CPUs!
                </li>
              </ol>
              <Callout kind="invariant" title="x86-TSO (Total Store Order) — Sewell et al., CACM 2010">
                Because x86 Store Buffers drain strictly <strong>FIFO</strong> into coherent L1d, x86-TSO
                guarantees <strong><code>Store → Store</code></strong>, <strong><code>Load → Load</code></strong>,
                and <strong><code>Load → Store</code></strong> ordering automatically on normal{' '}
                <strong>write-back (WB) memory</strong> (standard cacheable RAM, as opposed to uncached device
                MMIO or write-combining buffers). How does an aggressive OoO x86 core preserve{' '}
                <code>Load → Load</code>? Via <strong>hardware snoop-replay</strong>: the core <em>does</em>{' '}
                execute loads speculatively out of order, holding them in its Load Queue while watching incoming
                coherence snoops — if another core invalidates a speculatively loaded line before the older load
                retires, hardware squashes and replays the load so software never observes <code>R → R</code>{' '}
                reordering!
                <br />
                The <em>only</em> reordering x86-TSO permits on WB RAM is <strong><code>Store → Load</code></strong>{' '}
                to distinct addresses. To forbid <code>SB</code>, execute <code>MFENCE</code> (explicit full
                memory fence) or any <code>LOCK</code>-prefixed atomic instruction (e.g., <code>XCHG</code> or{' '}
                <code>LOCK ADD [RSP], 0</code> — compilers prefer targeting <code>[RSP]</code> because the top of
                the thread’s stack is virtually guaranteed to be hot in private L1d in state <code>M</code>,
                avoiding any cache miss or cross-core RFO while draining the Store Buffer faster than{' '}
                <code>MFENCE</code>’s full pipeline serialization!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'x86-TSO: A Rigorous and Usable Programmer’s Model for x86 Multiprocessors',
              authors: 'Peter Sewell, Susmit Sarkar, Scott Owens, Francesco Zappa Nardelli, Magnus O. Myreen',
              venue: 'Communications of the ACM',
              year: 2010,
              note: 'Formalized x86-TSO using per-core FIFO write buffers and a global memory lock.',
            },
          ],
        },
        {
          id: 'invalidation-queues-and-weak-ordering',
          title: 'Invalidation Queues, Speculative Loads & Why Weak Ordering Breaks MP',
          subtitle:
            'Weakly ordered CPUs (ARM64, RISC-V) relax W→W and R→R ordering to avoid FIFO store stalls and expensive x86 snoop-replay circuits — exposing two independent hazards.',
          tag: 'Weak Ordering Hardware',
          takeaway:
            'Non-FIFO Store Buffers reorder W→W on the producer, while Invalidation Queues and un-replayed Speculative Loads reorder R→R on the consumer — either alone breaks Message-Passing (MP).',
          visual: <WeakOrderingMpSvg />,
          terms: ['non-FIFO store buffer', 'invalidation queue', 'speculative load', 'weak ordering', 'Message-Passing (MP)'],
          notes: (
            <>
              <p>
                Why do ARM64 (Apple Silicon, AWS Graviton, Ampere) and RISC-V allow{' '}
                <strong><code>Store → Store</code></strong> and <strong><code>Load → Load</code></strong>{' '}
                reordering that x86-TSO forbids? Three hardware optimizations drive weak ordering (saving silicon
                area, power, and stall cycles):
              </p>
              <ol>
                <li>
                  <strong>Non-FIFO / Coalescing Store Buffers (Breaks <code>W → W</code>):</strong> If{' '}
                  <code>payload</code> misses in L1 (waiting on RFO) while <code>ready</code> already hits in
                  state <code>M</code>, a weakly ordered core does not stall <code>ready = 1</code> behind{' '}
                  <code>payload = 42</code> — it commits <code>ready = 1</code> globally <em>first</em>!
                </li>
                <li>
                  <strong>Invalidation Queues (Breaks <code>R → R</code>):</strong> When Core 0 sends an
                  invalidation for <code>payload</code>, Core 1’s L1 tag ports might be busy. Rather than stalling
                  Core 0’s store, Core 1 immediately returns <code>InvAck</code> and buffers the invalidation in
                  an <strong>Invalidation Queue</strong> to apply lazily. If Core 1 then executes{' '}
                  <code>Load(ready)</code> (sees <code>1</code>) followed by <code>Load(payload)</code>{' '}
                  <em>before draining its Invalidation Queue</em>, Core 1 reads stale <code>payload == 0</code>{' '}
                  straight out of its own L1!
                </li>
                <li>
                  <strong>Speculative Out-of-Order Loads Without Snoop-Replay (Breaks <code>R → R</code>):</strong>{' '}
                  An OoO core can speculatively issue <code>Load(payload)</code> earlier than{' '}
                  <code>Load(ready)</code> if <code>payload</code>’s address resolves first. Because weak ISAs do
                  not require x86-TSO’s expensive Load-Queue snoop-replay machinery, hardware does not have to
                  squash that speculative load when <code>ready</code> later updates!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'weak-ordering-arm64-riscv-litmus',
          title: 'Canonical Litmus Tests (SB, MP, LB, IRIW), Multi-Copy Atomicity & ISA Matrix',
          subtitle:
            'Four tiny 2-to-4-thread litmus programs completely fingerprint every commercial CPU memory model.',
          tag: 'ISA Comparison Matrix',
          takeaway:
            'x86-TSO allows only SB; ARMv8.2+ and RISC-V RVWMO allow SB, MP, and LB while forbidding IRIW via Other-Multi-Copy Atomicity; IBM POWER is Non-MCA and allows IRIW too.',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.5rem' }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.6rem', borderTop: '3px solid var(--warn)' }}>
                    <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--warn)' }}>SB (W → R)</div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      C0: x=1; r1=y<br />C1: y=1; r2=x
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Store Buffering: (0,0)?</div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.5rem 0.6rem', borderTop: '3px solid var(--danger)' }}>
                    <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--danger)' }}>MP (W→W, R→R)</div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      C0: d=42; f=1<br />C1: r1=f; r2=d
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Message Passing: (1,0)?</div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.5rem 0.6rem', borderTop: '3px solid var(--purple)' }}>
                    <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--purple)' }}>LB (R → W)</div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      C0: r1=x; y=1<br />C1: r2=y; x=1
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Load Buffering: (1,1)?</div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.5rem 0.6rem', borderTop: '3px solid var(--accent)' }}>
                    <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>IRIW (MCA)</div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      C0: x=1 ∥ C1: y=1<br />C2: x,y ∥ C3: y,x
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Disagree on write order?</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ overflowX: 'auto', padding: '0.6rem 0.75rem' }}>
                  <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>Architecture / Model</th>
                      <th>W → R (SB)</th>
                      <th>W → W</th>
                      <th>R → R</th>
                      <th>R → W (LB)</th>
                      <th>MP Allowed?</th>
                      <th>IRIW Allowed?</th>
                      <th>Multi-Copy Atomic?</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Sequential Consistency</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Ordered</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Ordered</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Ordered</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Ordered</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>No</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>No</td>
                      <td>Yes (Strict MCA)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>x86-64 (TSO)</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Ordered</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Ordered</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>Ordered</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>No</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>No</td>
                      <td>Yes (Other-MCA)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>ARM64 (ARMv8.2+)</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Yes!</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>No (2017 rev)</td>
                      <td>Yes (Other-MCA)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>RISC-V (RVWMO)</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Yes!</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 600 }}>No</td>
                      <td>Yes (Other-MCA)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>IBM POWER</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reordered</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Yes!</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Yes!</td>
                      <td style={{ color: 'var(--danger)', fontWeight: 600 }}>No (Non-MCA)</td>
                    </tr>
                  </tbody>
                </table>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Store-Buffering (SB)', 'Message-Passing (MP)', 'Load-Buffering (LB)', 'IRIW', 'Strict MCA', 'Other-Multi-Copy Atomicity', 'Non-MCA', 'RVWMO'],
          notes: (
            <>
              <h4>The Multi-Copy Atomicity (MCA) Taxonomy — Strict vs. Other-MCA vs. Non-MCA</h4>
              <p>
                <strong>IRIW (Independent Reads of Independent Writes)</strong> asks whether two observer cores
                (<code>C2</code> and <code>C3</code>) can disagree on the global order of two unrelated writes (
                <code>C0: x=1</code> and <code>C1: y=1</code>), with <code>C2</code> seeing <code>x=1, y=0</code>{' '}
                while <code>C3</code> sees <code>y=1, x=0</code>. That directly tests{' '}
                <strong>Multi-Copy Atomicity (MCA)</strong>:
              </p>
              <ul>
                <li>
                  <strong>Strict MCA (Sequential Consistency only):</strong> Every write becomes visible to{' '}
                  <em>all cores simultaneously — including the writing core itself</em>. Forbids both{' '}
                  <code>SB</code> and <code>IRIW</code>.
                </li>
                <li>
                  <strong>Other-Multi-Copy-Atomic (Other-MCA — x86-TSO, ARMv8.2+, RISC-V RVWMO [<em>RISC-V Weak
                  Memory Ordering</em>]):</strong> A core may read its <em>own</em> buffered write early via
                  local store-to-load forwarding (allowing <code>SB</code>), <em>but</em> the instant a write
                  becomes visible to <em>any other core</em>, it becomes logically visible to{' '}
                  <em>all other cores</em> simultaneously — <strong>forbidding IRIW</strong>! Note that ARMv8
                  originally left IRIW architecture-allowed, then tightened the spec in{' '}
                  <strong>2017 (ARMv8.2+ / revised ARMv8-A)</strong> to Other-MCA because no commercial ARMv8 CPU
                  actually violated it and reasoning about Non-MCA was brutal.
                </li>
                <li>
                  <strong>Non-MCA (IBM POWER):</strong> Hardware optimizations like SMT-sibling or
                  cluster-local store forwarding let a core in the same thread/chiplet cluster observe Core 0’s
                  write <em>before</em> a remote core on another chiplet sees it — allowing <code>C2</code> and{' '}
                  <code>C3</code> to observe conflicting global write orders (<code>IRIW</code> allowed on real
                  POWER silicon!).
                </li>
              </ul>
              <p>
                Also note <strong><code>LB</code> (Load Buffering · <code>R → W</code>)</strong>: on weakly
                ordered architectures (ARM64, RISC-V RVWMO, POWER), an independent later store can execute before
                an earlier load misses in L1, making <code>(r1=1, r2=1)</code> architecturally legal without
                dependencies or acquire/release fences.
              </p>
            </>
          ),
          references: [
            {
              label: 'Herding Cats: Modelling, Simulation, Testing, and Data Mining for Weak Memory',
              authors: 'Jade Alglave, Luc Maranget, Michael Tautschnig',
              venue: 'ACM TOPLAS',
              year: 2014,
              note: 'Landmark axiomatic framework and hardware litmus-test empirical study across x86, ARM, and POWER.',
            },
            {
              label: 'Simplifying ARM Concurrency: Multicopy-Atomic Axiomatic and Operational Models for ARMv8',
              authors: 'Christopher Pulte, Shaked Flur, Will Deacon, Jon French, Susmit Sarkar, Peter Sewell',
              venue: 'POPL',
              year: 2018,
              note: 'Documents ARMv8’s 2017 shift to Other-Multi-Copy-Atomic semantics.',
            },
          ],
        },
        {
          id: 'sc-for-drf-and-release-consistency',
          title: 'The SC-for-DRF Theorem (Adve & Hill) & Release Consistency',
          subtitle:
            'How weak hardware models stay programmable: if your code has zero data races under proper synchronization, hardware guarantees Sequentially Consistent outcomes!',
          tag: 'Fundamental Theorem',
          takeaway:
            'Adve & Hill’s (1990) SC-for-DRF Theorem proves that any weak/RC system enforcing happens-before on synchronization (Acquire/Release) delivers exact SC outcomes to all Data-Race-Free programs.',
          fragments: 1,
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <Derivation
                  title="SC-for-DRF Theorem (Adve & Hill, ISCA 1990)"
                  revealAllByDefault
                  steps={[
                    {
                      label: '1. Conflicting Accesses & Data Race',
                      tex: String.raw`a \text{ and } b \text{ conflict} \iff \text{addr}(a)=\text{addr}(b) \land (\text{isWrite}(a)\lor\text{isWrite}(b))`,
                      note: 'A program is Data-Race-Free (DRF) if in every SC execution, any two conflicting accesses from distinct threads are ordered by happens-before (sync release → acquire).',
                    },
                    {
                      label: '2. The SC-for-DRF Contract',
                      tex: String.raw`\text{DRF}(P) \;\land\; \text{WeakHW} \models \text{DRF-0} \;\implies\; \text{Outcomes}_{\text{WeakHW}}(P) \subseteq \text{Outcomes}_{\text{SC}}(P)`,
                      note: 'Weak hardware may freely reorder normal data ops between barriers, yet every execution of a race-free program observes an exact SC interleaving!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: 0 }}>
                    Release Consistency (Gharachorloo et al., ISCA 1990)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Instead of heavy full fences, <strong>Release Consistency (RC)</strong> classifies synchronization into one-way{' '}
                    <strong>Acquire</strong> (lock/load-acquire: blocks later ops from hoisting above it) and{' '}
                    <strong>Release</strong> (unlock/store-release: blocks prior ops from sinking below it):
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li>
                      <strong>RCsc:</strong> Special sync ops themselves obey SC (e.g., ARM64 <code>STLR → LDAR</code>).
                    </li>
                    <li>
                      <strong>RCpc:</strong> Special ops obey only Processor Consistency/TSO (e.g., ARMv8.3 <code>LDAPR</code>), allowing <code>SB</code> on sync vars unless upgraded to <code>seq_cst</code>.
                    </li>
                    <li>
                      <strong>Why it matters:</strong> Every C++20/Rust <code>Acquire</code>/<code>Release</code> atomic API is built directly on SC-for-DRF!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['SC-for-DRF', 'Data-Race-Free', 'happens-before', 'Release Consistency', 'RCsc', 'RCpc'],
          notes: (
            <>
              <p>
                <strong>SC-for-DRF (Adve &amp; Hill, ISCA 1990)</strong> is the single most important theorem in
                memory consistency: it bridges hardware engineers (who want out-of-order weak execution for
                speed) and software engineers (who want sequential reasoning). As long as programmers protect
                shared mutable data with mutexes or matching <code>release</code>/<code>acquire</code> atomics
                (leaving zero data races), weak hardware behaves <em>as if it were Sequentially Consistent</em>!
              </p>
              <Callout kind="invariant" title="Flip Side: Catch-Fire Semantics on Data Races">
                If a C/C++ program contains a data race on non-atomic memory, SC-for-DRF does <em>not</em> apply
                — compiler optimizations plus weak CPU reordering can produce non-SC (“out-of-thin-air” or torn)
                results (Undefined Behavior in C/C++, or torn/unsynchronized reads in Go/Java).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Weak Ordering — A New Definition',
              authors: 'Sarita V. Adve, Mark D. Hill',
              venue: 'ISCA',
              year: 1990,
              note: 'Formalized Data-Race-Free-0 (DRF-0) and proved the SC-for-DRF equivalence theorem.',
            },
            {
              label: 'Memory Consistency and Event Ordering in Scalable Shared-Memory Multiprocessors',
              authors: 'Kourosh Gharachorloo et al.',
              venue: 'ISCA',
              year: 1990,
              note: 'Introduced Release Consistency (RCsc / RCpc), directly inspiring modern C++/ARM64 acquire-release primitives.',
            },
          ],
        },
      ],
    },
    {
      id: 'mp-x86-vs-arm64-and-fences',
      number: '6.3.2',
      title: 'Compiler vs. CPU Ordering, C11/Rust Atomics, MP Internals & Hardware Barriers',
      depth: 'internals',
      summary:
        'Bridge the two-layer compiler+hardware reordering pipeline to C11/C++11/Rust memory orders, step through the AWS Graviton Message-Passing bug, and master x86-64, ARM64, and RISC-V barriers.',
      prerequisites: ['Section 6.3.1 (SC, x86-TSO & Weak Ordering)'],
      terms: [
        'compiler barrier',
        'memory_order_relaxed',
        'memory_order_acquire',
        'memory_order_release',
        'memory_order_seq_cst',
        'Message-Passing (MP)',
        'MFENCE',
        'LOCK prefix',
        'DMB ISH',
        'STLR',
        'LDAR',
        'LDAPR',
        'AWS Graviton',
        'FENCE.TSO',
      ],
      slides: [
        {
          id: 'compiler-vs-cpu-and-c11-memory-orders',
          title: 'The Two-Layer Reordering Pipeline: Compiler vs. CPU & C11/Rust Atomics',
          subtitle:
            'Your source code survives TWO independent reorderers before reaching coherent memory — C11/C++11/Rust memory orders constrain both cleanly and portably.',
          tag: 'Software → Hardware Bridge',
          takeaway:
            'Compiler barriers stop compile-time motion (0 CPU cost), while C11/Rust memory orders emit the minimal ISA fence/instruction needed for each target CPU.',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <TwoLayerReorderingSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ overflowX: 'auto', padding: '0.55rem 0.7rem' }}>
                  <table className="state-trace-table" style={{ fontSize: '0.76rem' }}>
                    <thead>
                      <tr>
                        <th>C11 / C++11 / Rust Order</th>
                        <th>Ordering Guarantee (Compiler + CPU)</th>
                        <th>x86-64 Codegen</th>
                        <th>ARM64 Codegen</th>
                        <th>RISC-V Codegen</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>relaxed</td>
                        <td>Atomicity only (no cross-address order; e.g., stats counters)</td>
                        <td className="mono">MOV</td>
                        <td className="mono">LDR / STR</td>
                        <td className="mono">LD / SD</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>acquire (Load)</td>
                        <td>No later load/store hoisted ABOVE this load (consumer side of MP)</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>MOV (compiler barrier only!)</td>
                        <td className="mono">LDAR / LDAPR</td>
                        <td className="mono">LD; FENCE r, rw</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>release (Store)</td>
                        <td>No prior load/store sunk BELOW this store (producer side of MP)</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>MOV (compiler barrier only!)</td>
                        <td className="mono">STLR</td>
                        <td className="mono">FENCE rw, w; SD</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>seq_cst</td>
                        <td>Acquire/Release + <strong>single total order S over seq_cst ops</strong> (forbids SB when all ops are seq_cst)</td>
                        <td className="mono">Load: MOV · Store: XCHG / MOV+MFENCE</td>
                        <td className="mono">LDAR / STLR (RCsc)</td>
                        <td className="mono">FENCE rw,rw + LD/SD</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['compiler barrier', '_Atomic', 'memory_order_relaxed', 'memory_order_acquire', 'memory_order_release', 'memory_order_seq_cst'],
          notes: (
            <>
              <p>
                A common mistake when reading concurrency code is blaming the CPU for a compiler bug (or vice
                versa). Reordering happens in <strong>two completely separate layers</strong>:
              </p>
              <ol>
                <li>
                  <strong>Layer 1 — Optimizing Compiler (GCC / Clang / LLVM / rustc):</strong> Assuming
                  single-threaded semantics for plain non-atomic variables, compilers routinely hoist{' '}
                  <code>while (ready == 0)</code> into a register (causing an infinite loop!), eliminate
                  &ldquo;redundant&rdquo; stores, or reorder stores to different pointers. A{' '}
                  <strong>compiler barrier</strong> (e.g., <code>atomic_signal_fence</code> or{' '}
                  <code>asm volatile(&quot;&quot; ::: &quot;memory&quot;)</code>) stops Layer 1 while emitting{' '}
                  <em>zero</em> CPU instructions.
                </li>
                <li>
                  <strong>Layer 2 — CPU Microarchitecture:</strong> Even if the machine code is emitted in exact
                  program order, Store Buffers, Invalidation Queues, and OoO execution can still reorder memory
                  visibility unless hardware fences or ordered instructions are present.
                </li>
              </ol>
              <h4>Why C11 <code>_Atomic</code> / C++11 <code>std::atomic</code> / Rust <code>Atomic*</code> Solve Both</h4>
              <ul>
                <li>
                  <strong><code>memory_order_relaxed</code>:</strong> Prevents tearing and compiler caching
                  (every access touches memory), but emits zero cross-address ordering — great for metrics
                  counters, <em>broken</em> for publishing data!
                </li>
                <li>
                  <strong><code>memory_order_release</code> + <code>memory_order_acquire</code>:</strong> Creates
                  a <em>synchronizes-with</em> happens-before edge (solving <code>MP</code>). On x86-TSO,
                  release/acquire compiles to a plain <code>MOV</code> plus a compiler barrier (free in silicon!).
                  On ARM64, it compiles to one-way <code>STLR</code> / <code>LDAR</code>.
                </li>
                <li>
                  <strong><code>memory_order_seq_cst</code> (and the C++20 Repair — Lahav et al., PLDI 2017):</strong>{' '}
                  Adds a <strong>single global total order <code>S</code> across <code>seq_cst</code> operations</strong>{' '}
                  (beyond acquire/release), which forbids <code>Store-Buffering (SB)</code> when all participating
                  accesses use <code>seq_cst</code> — explaining why a <code>seq_cst</code> store on x86-64 emits{' '}
                  <code>XCHG</code> or <code>MOV + MFENCE</code>.{' '}
                  <strong>Two critical caveats:</strong> (1) mixing <code>seq_cst</code> with{' '}
                  <code>relaxed</code>/<code>acquire</code>/<code>release</code> on the same algorithm does{' '}
                  <em>not</em> preserve full SC (non-<code>seq_cst</code> ops are outside <code>S</code>!); and
                  (2) C++11’s original <code>seq_cst</code> axiom had a subtle soundness flaw allowing non-SC
                  cycles when mixing orders and breaking POWER/ARMv7 compilation — fixed in <strong>C++20</strong>{' '}
                  following Lahav et al. (PLDI 2017).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Repairing Sequential Consistency in C/C++11',
              authors: 'Ori Lahav, Viktor Vafeiadis, Jeehoon Kang, Chung-Kil Hur, Derek Dreyer',
              venue: 'ACM PLDI',
              year: 2017,
              note: 'Identified and repaired soundness flaws in C/C++11 memory_order_seq_cst (adopted in C++20).',
            },
          ],
        },
        {
          id: 'mp-code-walkthrough-x86-arm64',
          title: 'Why Missing Release/Acquire Passes on x86 Laptops and Corrupts Data on ARM64',
          subtitle:
            'Walk through the exact C11 Message-Passing (MP) bug and see why x86-TSO masks it while AWS Graviton (ARM64) exposes it.',
          tag: 'Code Walkthrough',
          takeaway:
            'x86-TSO’s free W→W and R→R ordering silently masks missing release/acquire bugs in x86 CI; ARM64 requires STLR/LDAR or DMB ISH to enforce them.',
          visual: (
            <CodeWalkthrough
              title="Message-Passing (MP) Litmus Bug: x86-TSO vs. ARM64 (AWS Graviton)"
              filename="message_passing.c"
              language="c"
              code={MP_CODE}
              steps={[
                {
                  title: 'Two Distinct Cache Lines (payload & ready)',
                  lines: [2, 3],
                  tag: 'Setup',
                  explanation:
                    'payload and ready live at different addresses (and in production structs, often different cache lines). MESI guarantees each individual line is coherent, but says nothing about ordering between the two lines!',
                },
                {
                  title: 'Producer Bug: Two Plain Stores Without Release',
                  lines: [6, 7, 8],
                  tag: 'W → W Hazard',
                  explanation:
                    'On x86-64, FIFO Store Buffers preserve W→W order automatically: ready=1 can NEVER become globally visible before payload=42. On ARM64, plain STR instructions can commit out of order if ready hits in M while payload misses in L1!',
                },
                {
                  title: 'Consumer Bug: Spin-Read Without Acquire',
                  lines: [12, 13, 14],
                  tag: 'R → R Hazard',
                  explanation:
                    'Even if Core 0 stored in order, an OoO ARM64 core can speculatively execute LDR payload BEFORE LDR ready completes (or read stale payload from L1 while an invalidation sits in its Invalidation Queue) — returning payload == 0 after observing ready == 1!',
                },
                {
                  title: 'Producer Fix: memory_order_release → STLR',
                  lines: [18, 19, 20],
                  tag: 'ARM64 STLR',
                  explanation:
                    'C11 memory_order_release compiles to a plain MOV on x86-64 (zero hardware fence overhead, only a compiler barrier!) and to STLR (Store-Release) on ARM64 — ensuring all prior loads/stores (payload=42) become globally visible before ready=1.',
                },
                {
                  title: 'Consumer Fix: memory_order_acquire → LDAR',
                  lines: [23, 24, 25],
                  tag: 'ARM64 LDAR',
                  explanation:
                    'C11 memory_order_acquire compiles to a plain MOV on x86-64 and to LDAR (Load-Acquire) on ARM64 — preventing speculative hoisting of return payload ahead of the ready==1 load and draining relevant invalidations.',
                },
              ]}
            />
          ),
          terms: ['Message-Passing', 'memory_order_release', 'memory_order_acquire', 'STLR', 'LDAR', 'AWS Graviton'],
          notes: (
            <>
              <Callout kind="pitfall" title="The Classic x86 → AWS Graviton / Apple Silicon Migration Outage">
                Countless C++, Rust, and Go lock-free queues, ring buffers, and custom spinlocks ran cleanly in
                production for a decade on Intel/AMD x86-64 servers while containing latent{' '}
                <code>memory_order_relaxed</code> (or non-atomic) bugs in their Message-Passing paths. Because
                x86-TSO enforces <code>Store → Store</code> and <code>Load → Load</code> in silicon, the bug was
                100% invisible on x86. The week those exact binaries were recompiled for{' '}
                <strong>AWS Graviton (ARM64)</strong>, threads began reading zeroed/half-initialized structs
                under high core utilization!
              </Callout>
              <p>
                Notice an equally important lesson about <strong>compiler reordering</strong>: even on x86-64,
                plain non-atomic C variables (<code>int ready</code>) allow GCC/Clang to hoist{' '}
                <code>ready == 0</code> into a register loop forever (turning the spin-wait into an infinite
                loop) or reorder the two stores at compile time. Using C11/C++11/Rust{' '}
                <code>release</code> / <code>acquire</code> atomics simultaneously constrains{' '}
                <em>both</em> the optimizing compiler and the target CPU’s memory model — while costing zero
                extra fence instructions on x86-64!
              </p>
            </>
          ),
        },
        {
          id: 'mp-state-trace-and-barriers',
          title: 'Microarchitectural StateTrace of Unfenced MP (x86-TSO vs. ARM64)',
          subtitle:
            'Trace step-by-step how Core 0’s non-FIFO Store Buffer (W→W) and Core 1’s Invalidation Queue / speculative loads (R→R) produce payload=0 on ARM64.',
          tag: 'Microarchitectural Trace',
          takeaway:
            'Core 0’s non-FIFO Store Buffer (W→W) and Core 1’s Invalidation Queue / speculative load (R→R) are independent hazards — fixing MP requires STLR on Core 0 AND LDAR on Core 1.',
          visual: (
            <StateTrace
              title="Side-by-Side Microarchitectural Execution of Unfenced MP (payload=42; ready=1 ∥ while(!ready); r=payload)"
              columns={['Hardware Structure', 'Microarchitectural State', 'Change']}
              steps={[
                {
                  label: 'Initial State',
                  summary:
                    'payload=0 and ready=0 live on two separate cache lines. Core 0 owns ready in M; Core 1 holds payload=0 in S (and ready=I).',
                  state: {
                    'Core 0 Store Buffer': 'empty',
                    'Coherent Interconnect': 'idle',
                    'Coherent Memory (payload, ready)': '(payload=0, ready=0)',
                    'Core 1 InvQueue & L1d': 'InvQ: empty · L1d: payload=0 (S), ready=I',
                    'x86-TSO Result (r_ready, r_payload)': 'pending',
                    'ARM64 Weak Result (r_ready, r_payload)': 'pending',
                  },
                },
                {
                  label: 'C0 Stores payload=42 (Miss)',
                  summary:
                    'Core 0 issues payload=42. Because Core 1 shares payload in S, Core 0 buffers payload←42 and sends BusUpgr across the mesh — Inv(payload) is still IN FLIGHT (no InvAck yet!).',
                  state: {
                    'Core 0 Store Buffer': '[payload←42 (waiting InvAck)]',
                    'Coherent Interconnect': 'BusUpgr / Inv(payload) in flight → C1',
                    'Coherent Memory (payload, ready)': '(payload=0, ready=0)',
                    'Core 1 InvQueue & L1d': 'InvQ: empty · L1d: payload=0 (S), ready=I',
                    'x86-TSO Result (r_ready, r_payload)': 'pending',
                    'ARM64 Weak Result (r_ready, r_payload)': 'pending',
                  },
                },
                {
                  label: 'C0 Stores ready=1 (Hit in M · W→W)',
                  summary:
                    'Core 0 issues ready=1 (already in M!). x86-TSO MUST hold ready←1 in FIFO order behind payload←42; unfenced ARM64 lets ready←1 bypass payload←42 and commit globally first!',
                  state: {
                    'Core 0 Store Buffer': 'x86: [payload←42, ready←1] · ARM64: [payload←42]',
                    'Coherent Interconnect': 'Inv(payload) still in flight / arriving at C1',
                    'Coherent Memory (payload, ready)': 'x86: (0, 0) · ARM64: (payload=0, ready=1!)',
                    'Core 1 InvQueue & L1d': 'InvQ: [Inv(payload) queued] · L1d: payload=0 (STALE S!)',
                    'x86-TSO Result (r_ready, r_payload)': 'spinning (ready==0)',
                    'ARM64 Weak Result (r_ready, r_payload)': 'ready=1 visible early!',
                  },
                },
                {
                  label: 'C1 Reads ready, then payload (R→R)',
                  summary:
                    'DATA CORRUPTION ON ARM64! Core 1 reads ready==1, exits the loop, and reads stale payload==0 (either because payload←42 never committed yet, OR Inv(payload) sits undrained in InvQueue, OR speculative LDR ran early)!',
                  status: 'fault',
                  state: {
                    'Core 0 Store Buffer': 'draining payload←42 after InvAck',
                    'Coherent Interconnect': 'C1 reads ready=1, hits stale local payload=0',
                    'Coherent Memory (payload, ready)': 'x86: (42, 1) · ARM64: (0→42, 1)',
                    'Core 1 InvQueue & L1d': 'ARM64 L1d hit stale payload=0!',
                    'x86-TSO Result (r_ready, r_payload)': '(1, 42) — Safe via TSO',
                    'ARM64 Weak Result (r_ready, r_payload)': '(1, 0) — CORRUPTED!',
                  },
                },
                {
                  label: 'With STLR + LDAR / DMB ISH',
                  summary:
                    'FIXED! Producer STLR drains payload←42 (waits for InvAck + global visibility) BEFORE publishing ready=1; Consumer LDAR drains InvQueue and prevents speculative payload load.',
                  status: 'ok',
                  state: {
                    'Core 0 Store Buffer': 'payload←42 drained BEFORE STLR ready←1',
                    'Coherent Interconnect': 'InvAck received → payload=42 globally visible first',
                    'Coherent Memory (payload, ready)': '(payload=42, ready=1)',
                    'Core 1 InvQueue & L1d': 'InvQ drained on LDAR (payload→I) → fetches 42',
                    'x86-TSO Result (r_ready, r_payload)': '(1, 42) — Safe',
                    'ARM64 Weak Result (r_ready, r_payload)': '(1, 42) — GUARANTEED SAFE!',
                  },
                },
              ]}
            />
          ),
          terms: ['Store Buffer', 'Invalidation Queue', 'STLR', 'LDAR', 'Intel DDIO', 'MMIO doorbell'],
          notes: (
            <>
              <p>
                Notice why both sides of Message-Passing need ordering on weakly ordered CPUs: Step 2 shows the{' '}
                <strong>producer <code>W → W</code> hazard</strong> (Core 0’s non-FIFO Store Buffer commits{' '}
                <code>ready=1</code> while <code>payload=42</code> is still waiting for <code>InvAck</code>), and
                Step 3 shows the independent <strong>consumer <code>R → R</code> hazard</strong> (even if Core 0
                flushed <code>payload=42</code> in order, Core 1’s undrained Invalidation Queue or speculative
                load can still return stale <code>payload=0</code>). Putting a barrier on only one core still
                corrupts data!
              </p>
              <Callout kind="production" title="HFT &amp; Drivers: Coherent DMA (Intel DDIO) vs. Non-Coherent MMIO/DMA Doorbell Ordering">
                Cache coherence and x86-TSO only protect <strong>normal Write-Back (WB) RAM accesses among CPU
                cores</strong> — I/O devices are a classic Staff-level trap:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Cache-coherent DMA on x86-64 (Intel DDIO) &amp; the “Leaky DMA” L3 Thrashing Trap:</strong>{' '}
                    Modern Intel Xeon servers route PCIe NIC DMA reads and writes directly into a small budget of L3/LLC ways
                    (Data Direct I/O) so incoming packets land warm in L3 without DRAM round-trips. Under <strong>100GbE+
                    bursts</strong>, however, oversized NIC RX rings can spill past the 2 DDIO L3 ways and evict hot
                    application lines (“Leaky DMA”): production HFT/low-latency teams size RX rings cleanly, stop{' '}
                    <code>irqbalance</code> and pin queues via <code>/proc/irq/&lt;irq&gt;/smp_affinity_list</code> to
                    dedicated cores, and disable deep idle sleep (<code>intel_idle.max_cstate=0</code> or holding{' '}
                    <code>/dev/cpu_dma_latency</code> open) so wakeup latency never spikes packet processing.
                  </li>
                  <li>
                    <strong>Non-coherent MMIO / PCIe Doorbell Ordering:</strong> When an HFT engine or kernel
                    driver writes a TX packet descriptor into WB RAM and then rings the NIC’s{' '}
                    <strong>MMIO (Memory-Mapped I/O)</strong> doorbell register (which is mapped{' '}
                    <em>Uncacheable</em> or <em>Write-Combining</em>, outside standard cache coherence!), the
                    MMIO write can reach the NIC <em>before</em> the descriptor store drains from the CPU’s write
                    buffers! Drivers must therefore insert an explicit store barrier (<code>dma_wmb()</code> —{' '}
                    <code>DSB OSHST</code> / <code>DMB OSHST</code> on ARM64, or compiler barrier +{' '}
                    <code>SFENCE</code> for WC buffers on x86-64) before ringing the PCIe doorbell so the NIC
                    never transmits an uninitialized descriptor.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'hardware-barriers-cheat-sheet',
          title: 'C11/Rust Memory Orders → Hardware Barriers (x86-64, ARM64, RISC-V)',
          subtitle:
            'A Principal Engineer’s field guide to every hardware fence instruction — from LOCK ADD [RSP], 0 to ARMv8.3 LDAPR and RISC-V FENCE.TSO.',
          tag: 'Hardware Barrier Reference',
          fragments: 1,
          takeaway:
            'Prefer one-way STLR/LDAR (or ARMv8.3 LDAPR) over full DMB ISH on ARM64, use LOCK-prefixed ops over MFENCE for Store→Load drains on x86-64, and remember only seq_cst forbids SB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ overflowX: 'auto', padding: '0.5rem 0.65rem' }}>
                  <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                    <thead>
                      <tr>
                        <th>ISA</th>
                        <th>Instruction</th>
                        <th>Ordering Scope &amp; Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>x86-64</td>
                        <td className="mono" style={{ fontWeight: 700 }}>MFENCE</td>
                        <td>Full fence: drains Store Buffer + orders WC/NT streaming stores.</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>x86-64</td>
                        <td className="mono" style={{ fontWeight: 700 }}>LOCK ADD [RSP], 0</td>
                        <td>Implicit WB <code>Store→Load</code> fence; hits hot L1 stack (GCC/Clang default).</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>ARM64</td>
                        <td className="mono" style={{ fontWeight: 700 }}>DMB ISH / ISHST / ISHLD</td>
                        <td><code>ISH</code>: full SMP fence; <code>ISHST</code>: <code>W→W</code>; <code>ISHLD</code>: <code>R→RW</code>.</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>ARM64</td>
                        <td className="mono" style={{ fontWeight: 700 }}>STLR / LDAR / LDAPR</td>
                        <td>One-way Release/Acquire: <code>STLR→LDAR</code> is RCsc (<code>seq_cst</code>); <code>LDAPR</code> is faster RCpc.</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700 }}>RISC-V</td>
                        <td className="mono" style={{ fontWeight: 700 }}>FENCE rw,rw / FENCE.TSO</td>
                        <td>Predecessor/successor mask; <code>FENCE.TSO</code> matches x86-TSO without <code>W→R</code> drain.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--purple)', padding: '0.45rem 0.65rem' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--purple)' }}>
                      Acquire/Release ≠ seq_cst
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                      <code>release</code> + <code>acquire</code> stops <code>MP</code>, yet a later <code>acquire</code> load can still overtake an earlier <code>release</code> store (allowing <code>SB</code>). Only pure <code>seq_cst</code> forbids <code>SB</code>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.45rem 0.65rem' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Apple Silicon TSO Bit (Rosetta 2)
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                      Apple M-series cores expose <code>ACTLR_EL1.TSO</code> to switch hardware into strict x86-TSO — avoiding thousands of <code>DMB ISH</code> fences during x86 translation.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['MFENCE', 'LOCK prefix', 'DMB ISH', 'DMB ISHST', 'DMB ISHLD', 'STLR', 'LDAR', 'LDAPR', 'RCsc', 'RCpc', 'FENCE.TSO', 'memory_order_seq_cst'],
          notes: (
            <>
              <h4>Exact Glossary of Silicon Barrier Terms (Zero Hand-Waving)</h4>
              <ul>
                <li>
                  <strong>WC / NT (Write-Combining / Non-Temporal) Stores:</strong> Special x86 streaming store
                  instructions (e.g., <code>MOVNTI</code>, <code>VMOVNTPS</code>) that bypass the L1/L2 cache
                  hierarchy and coalesce in Write-Combining buffers to avoid polluting caches during giant{' '}
                  <code>memcpy</code> bursts. Because they intentionally violate x86-TSO <code>Store → Store</code>{' '}
                  ordering, you must emit <code>SFENCE</code> (or <code>MFENCE</code>) before publishing a flag!
                </li>
                <li>
                  <strong>Inner Shareable (ISH) Domain &amp; SMP Cluster:</strong> ARM64 scopes barriers by
                  coherence domain: <code>NSH</code> (Non-Shareable: 1 core), <code>ISH</code> (Inner Shareable:
                  all CPU cores inside the OS’s coherent <strong>SMP [Symmetric Multiprocessing]</strong> cluster
                  — what 99% of user/kernel synchronization uses), and <code>OSH</code> (Outer Shareable: reaches
                  external coherent/non-coherent I/O and DMA masters).
                </li>
                <li>
                  <strong>RCsc vs. RCpc (<code>LDAR</code> vs. ARMv8.3 <code>LDAPR</code>):</strong> In{' '}
                  <strong>RCsc</strong> (<em>Release Consistency with Sequentially Consistent special operations</em>),
                  a <code>STLR</code> followed by a <code>LDAR</code> to a different address <em>cannot</em>{' '}
                  reorder — making <code>STLR</code>/<code>LDAR</code> strong enough to implement C++11{' '}
                  <code>memory_order_seq_cst</code> without any <code>DMB</code>! In <strong>RCpc</strong>{' '}
                  (<em>Release Consistency with Processor-Consistent special operations</em>), ARMv8.3’s{' '}
                  <code>LDAPR</code> allows a load-acquire to overtake an older <code>STLR</code> to a distinct
                  address — matching x86-TSO’s performance and exact C++11 <code>memory_order_acquire</code>{' '}
                  semantics at lower latency.
                </li>
                <li>
                  <strong>RISC-V <code>FENCE.TSO</code>:</strong> Enforces <code>r → r, w</code> (acquire) and{' '}
                  <code>w → w</code> (release) simultaneously, matching x86-TSO’s ordering contract without
                  paying the heavy <code>w → r</code> Store Buffer drain penalty of a full <code>FENCE rw, rw</code>.
                </li>
              </ul>
              <Callout kind="research" title="Why Apple Silicon Has an x86-TSO Hardware Mode Bit!">
                To run x86-64 binaries at near-native speed under <strong>Rosetta 2</strong> without injecting
                thousands of expensive <code>DMB ISH</code> barriers on every translated load and store, Apple
                M-series ARM64 cores include a proprietary hardware mode bit (<code>ACTLR_EL1.TSO</code>) that
                dynamically switches the core’s load/store unit into strict <strong>TSO ordering</strong> for
                translated x86-64 threads!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'ARM Architecture Reference Manual for A-profile Architecture (Memory Model, Section B2.3)',
              authors: 'Arm Limited',
              note: 'Authoritative specification of DMB ISH, DSB, ISB, LDAR, STLR, and LDAPR.',
            },
            {
              label: 'The RISC-V Instruction Set Manual, Vol. I: Unprivileged Architecture (Ch. 14: RVWMO Memory Consistency Model)',
              authors: 'RISC-V International',
            },
          ],
        },
        {
          id: 'consistency-retrieval-check',
          title: 'Retrieval Check: x86-TSO vs. ARM64 Litmus Outcomes & Barriers',
          subtitle: 'Diagnose which concurrent outcome is legal on real hardware and why.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Shared variables x = 0, y = 0. Core 0 runs: { x = 1; y = 1; }. Core 1 runs: { r1 = y; r2 = x; }. No barriers, fences, or release/acquire atomics are emitted (plain MOV on x86-64; plain STR/LDR on ARM64)."
              prompt="On which architecture(s) is the outcome (r1 == 1, r2 == 0) legally observable on real silicon, and what minimal ARM64 instruction pair forbids it?"
              options={[
                {
                  id: 'a',
                  label: 'ALLOWED on BOTH x86-64 and ARM64 — fix with MFENCE on x86-64 and DMB ISH on ARM64',
                  detail: 'Store buffers allow W→W reordering on x86-64 as well as ARM64',
                },
                {
                  id: 'b',
                  label: 'Forbidden on BOTH x86-64 and ARM64 because MESI cache coherence enforces SWMR',
                  detail: 'MESI guarantees Core 1 cannot observe y=1 before x=1',
                },
                {
                  id: 'c',
                  label: 'Forbidden on x86-64 (TSO); ALLOWED on ARM64 — fix with STLR (on y=1) + LDAR (on r1=y)',
                  detail: 'Message-Passing (MP) requires W→W and R→R ordering, which TSO provides for free but ARM64 relaxes',
                },
                {
                  id: 'd',
                  label: 'ALLOWED on x86-64; forbidden on ARM64 because ARMv8 is Other-Multi-Copy-Atomic',
                  detail: 'Other-Multi-Copy-Atomicity implies Sequential Consistency',
                },
              ]}
              correctId="c"
              explanation="This is the Message-Passing (MP) litmus test. Because x86-TSO drains Store Buffers in strict FIFO order and preserves Load→Load order, (r1 == 1, r2 == 0) is FORBIDDEN on x86-64 even with plain MOVs. On ARM64 (and RISC-V RVWMO), both W→W and R→R can reorder (and Other-Multi-Copy-Atomicity forbids IRIW, NOT MP!). Replacing the flag store/load with STLR (release) and LDAR (acquire) — or placing DMB ISHST on Core 0 and DMB ISHLD on Core 1 — guarantees r2 == 1 whenever r1 == 1."
            />
          ),
          terms: ['Message-Passing (MP)', 'x86-TSO', 'ARM64', 'STLR', 'LDAR', 'Other-Multi-Copy-Atomicity'],
          notes: (
            <p>
              Contrast this with the <strong>Store-Buffering (<code>SB</code>)</strong> litmus test (
              <code>x=1; r1=y</code> ∥ <code>y=1; r2=x</code>): in <code>SB</code>, <code>r1=0, r2=0</code> IS
              allowed on <em>both</em> x86-64 (due to Store Buffers) and ARM64, and requires a full{' '}
              <code>MFENCE</code> / <code>LOCK</code> (x86-64) or <code>DMB ISH</code> (ARM64) — note that
              release/acquire alone is <em>not</em> strong enough to forbid <code>SB</code>; you need{' '}
              <code>memory_order_seq_cst</code>!
            </p>
          ),
        },
      ],
    },
  ],
};
