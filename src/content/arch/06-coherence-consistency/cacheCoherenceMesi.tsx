import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { MesiCoherenceLab } from './labs/MesiCoherenceLab';

function StaleCacheProblemSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Three-step trace showing how private per-core L1 caches cause Core 0 to silently read stale x=0 after Core 1 writes x=1"
    >
      <defs>
        <marker id="staleArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="staleArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="staleArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <text x="16" y="20" fontSize="12" fontWeight="700" fill="var(--text)">
        Without Hardware Coherence: How Private Write-Back L1 Caches Silently Diverge
      </text>
      <text x="16" y="36" fontSize="10.2" fill="var(--text-muted)">
        Initial state: shared variable x = 0 in DRAM · both Core 0 and Core 1 have empty private L1 caches
      </text>

      {/* Step 1 */}
      <rect x="16" y="48" width="252" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="142" y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Step 1 · Core 0 Reads x
      </text>
      <text x="142" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        r1 = load(&amp;x)  →  gets 0
      </text>

      <rect x="30" y="96" width="104" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="82" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Core 0 L1</text>
      <text x="82" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">x = 0</text>

      <rect x="150" y="96" width="104" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="202" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">Core 1 L1</text>
      <text x="202" y="136" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">(empty)</text>

      <line x1="82" y1="192" x2="82" y2="158" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#staleArrow)" />
      <text x="128" y="179" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">cache miss fill</text>

      <rect x="30" y="194" width="224" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="142" y="216" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared DRAM: x = 0
      </text>

      {/* Step 2 */}
      <rect x="284" y="48" width="252" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="410" y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Step 2 · Core 1 Writes x = 1
      </text>
      <text x="410" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        store(&amp;x, 1)  →  private L1 only
      </text>

      <rect x="298" y="96" width="104" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="350" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Core 0 L1</text>
      <text x="350" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">x = 0</text>
      <text x="350" y="147" textAnchor="middle" fontSize="8.5" fill="var(--danger)">(now stale!)</text>

      <rect x="418" y="96" width="104" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="470" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Core 1 L1</text>
      <text x="470" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">x = 1</text>
      <text x="470" y="147" textAnchor="middle" fontSize="8.5" fill="var(--warn)">(dirty local copy)</text>

      <line x1="470" y1="154" x2="470" y2="188" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 3" />
      <text x="410" y="177" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        write-back L1 does NOT notify Core 0
      </text>

      <rect x="298" y="194" width="224" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="410" y="216" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shared DRAM: x = 0 (outdated)
      </text>

      {/* Step 3 */}
      <rect x="552" y="48" width="252" height="196" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="678" y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Step 3 · Core 0 Reads x Again
      </text>
      <text x="678" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        r2 = load(&amp;x)  →  STALE 0!
      </text>

      <rect x="566" y="96" width="104" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="618" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Core 0 L1 HIT</text>
      <text x="618" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">x = 0 ✗</text>
      <text x="618" y="147" textAnchor="middle" fontSize="8.5" fill="var(--danger)">infinite spin loop!</text>

      <rect x="686" y="96" width="104" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="738" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Core 1 L1</text>
      <text x="738" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">x = 1 ✓</text>
      <text x="738" y="147" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">newer value</text>

      <rect x="566" y="168" width="224" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="678" y="187" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Coherence Failure!
      </text>
      <text x="678" y="203" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Core 0 hits its own L1 forever and NEVER
      </text>
      <text x="678" y="218" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        sees Core 1&apos;s write (locks &amp; flags deadlock).
      </text>
    </svg>
  );
}

function BusSnoopingConceptSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Bus snooping architecture showing three cores with cache controllers listening on a shared coherent bus to invalidate stale copies and supply fresh data"
    >
      <defs>
        <marker id="snoopArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="snoopArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="snoopArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <text x="16" y="20" fontSize="12" fontWeight="700" fill="var(--text)">
        The Bus Snooping Idea: Every Cache Controller Keeps an &ldquo;Ear&rdquo; on the Shared Bus
      </text>
      <text x="16" y="36" fontSize="10.2" fill="var(--text-muted)">
        Example: Core 1 writes x = 1 → broadcasts &ldquo;Invalidate x!&rdquo; so peers drop stale copies before Core 1 updates x
      </text>

      {/* Core 0 */}
      <rect x="24" y="48" width="232" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="140" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Core 0 + Private L1</text>
      <rect x="40" y="76" width="200" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="140" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        x = 0  →  INVALIDATED (I)
      </text>
      <rect x="40" y="114" width="200" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="140" y="133" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--danger)">
        Snoop Hit! Drops stale copy of x
      </text>

      {/* Core 1 (Writer / Broadcaster) */}
      <rect x="294" y="48" width="232" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="410" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Core 1 + Private L1 (Writer)</text>
      <rect x="310" y="76" width="200" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x = 1  (Exclusive / Dirty)
      </text>
      <rect x="310" y="114" width="200" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="410" y="133" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--text)">
        Broadcasts: &ldquo;I am writing x!&rdquo;
      </text>

      {/* Core 2 (Unrelated) */}
      <rect x="564" y="48" width="232" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="680" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Core 2 + Private L1</text>
      <rect x="580" y="76" width="200" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="680" y="96" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        y = 42  (does not hold x)
      </text>
      <rect x="580" y="114" width="200" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="680" y="133" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Snoop Miss → ignores message
      </text>

      {/* Arrows between controllers and bus */}
      {/* Core 1 down to bus */}
      <line x1="410" y1="154" x2="410" y2="184" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#snoopArrowOk)" />
      {/* Bus up to Core 0 */}
      <line x1="140" y1="186" x2="140" y2="157" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#snoopArrowDanger)" />
      <text x="150" y="175" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">snoop</text>
      {/* Bus up to Core 2 */}
      <line x1="680" y1="186" x2="680" y2="157" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#snoopArrowAccent)" />
      <text x="690" y="175" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">snoop</text>

      {/* Shared Coherent Bus */}
      <rect x="24" y="186" width="772" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="410" y="205" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Shared Coherent Memory Bus (Broadcast):  [ Write-Invalidate addr=&amp;x ]  →  All Controllers Hear Every Request
      </text>

      {/* Bottom: DRAM + Next-Read intuition */}
      <line x1="210" y1="216" x2="210" y2="230" stroke="var(--border-strong)" strokeWidth="1.6" />
      <rect x="24" y="230" width="370" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="209" y="247" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shared DRAM: x = 0 (stale — Core 1 owns dirty x = 1)
      </text>

      <rect x="410" y="230" width="386" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="603" y="247" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--ok)">
        Next time Core 0 reads x → misses → Core 1 snoops &amp; supplies fresh x = 1!
      </text>
    </svg>
  );
}

function SwmrEpochsSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Single-Writer Multiple-Reader coherence epochs for one 64-byte cache line across time"
    >
      <defs>
        <marker id="coArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <text x="20" y="22" fontSize="12" fontWeight="700" fill="var(--text)">
        Coherence Invariant #1: SWMR (Single-Writer, Multiple-Reader) Epochs for Line X
      </text>
      <text x="20" y="38" fontSize="10.5" fill="var(--text-muted)">
        Lifetime of every 64-byte cache block partitions into non-overlapping Read-Only and Read-Write epochs
      </text>

      {/* Epoch 1: Read-Only */}
      <rect x="20" y="54" width="225" height="118" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="132" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Epoch 1 · Read-Only
      </text>
      <rect x="30" y="86" width="66" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="63" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">C0: RO (0)</text>
      <rect x="100" y="86" width="66" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="133" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">C1: RO (0)</text>
      <rect x="170" y="86" width="66" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="203" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">C2: RO (0)</text>
      <text x="132" y="142" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        ≥1 cores read concurrently
      </text>
      <text x="132" y="157" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent)">
        0 writers allowed
      </text>

      {/* Epoch 2: Read-Write (Single Writer) */}
      <rect x="268" y="54" width="248" height="118" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="392" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Epoch 2 · Exclusive Writer
      </text>
      <rect x="278" y="86" width="84" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="320" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">C0: RW (v=7)</text>
      <rect x="368" y="86" width="66" height="32" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="401" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">C1: Inv</text>
      <rect x="440" y="86" width="66" height="32" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="473" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">C2: Inv</text>
      <text x="392" y="142" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Core 0 holds exclusive ownership
      </text>
      <text x="392" y="157" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--danger)">
        All peer copies MUST be Invalidated
      </text>

      {/* Epoch 3: Read-Only propagates new value */}
      <rect x="539" y="54" width="261" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="669" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Epoch 3 · Data-Value Invariant
      </text>
      <rect x="551" y="86" width="76" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="589" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">C0: RO (7)</text>
      <rect x="633" y="86" width="76" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="671" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">C1: RO (7)</text>
      <rect x="715" y="86" width="72" height="32" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="751" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">C2: Inv</text>
      <text x="669" y="142" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Value at start of Epoch 3 = value at end of Epoch 2
      </text>
      <text x="669" y="157" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ok)">
        C1 CANNOT observe stale v=0 from DRAM
      </text>

      {/* Time axis */}
      <line x1="24" y1="200" x2="792" y2="200" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#coArrow)" />
      <text x="256" y="192" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">Write Req (Invalidate)</text>
      <text x="527" y="192" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">Read Miss (Owner → v=7)</text>
      <text x="755" y="220" textAnchor="end" fontSize="10" fontWeight="600" fill="var(--text-muted)">
        Logical Coherence Time (Per Cache Line) →
      </text>
    </svg>
  );
}

function MesiStateMachineSvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Complete MESI cache coherence state machine showing local processor requests and snooped peer bus transitions across Invalid, Shared, Exclusive, and Modified states"
    >
      <defs>
        <marker id="mesiProc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mesiOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="mesiDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="mesiWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <text x="16" y="19" fontSize="12" fontWeight="700" fill="var(--text)">
        The Complete MESI State Machine (Per 64-Byte Cache Line)
      </text>
      <text x="804" y="19" textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
        Solid = Local CPU (PrRd / PrWr) · Dashed = Snooped Peer Bus Tx
      </text>

      {/* Left Diagram Area: 4 State Nodes */}
      {/* I: Top-Left */}
      <rect x="24" y="36" width="136" height="58" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="92" y="59" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text-muted)">I · Invalid</text>
      <text x="92" y="77" textAnchor="middle" fontSize="9.2" fill="var(--text-faint)">Absent / invalidated</text>

      {/* S: Top-Right */}
      <rect x="336" y="36" width="144" height="58" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="408" y="59" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent)">S · Shared</text>
      <text x="408" y="77" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">Clean · ≥1 copies (RO)</text>

      {/* E: Bottom-Left */}
      <rect x="24" y="194" width="136" height="58" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="92" y="217" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">E · Exclusive</text>
      <text x="92" y="235" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">Clean · sole copy (RW)</text>

      {/* M: Bottom-Right */}
      <rect x="336" y="194" width="144" height="58" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="408" y="217" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--danger)">M · Modified</text>
      <text x="408" y="235" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">Dirty · sole owner (RW)</text>

      {/* I -> S (PrRd / BusRd, Shared=1) */}
      <path d="M 160 54 L 333 54" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mesiProc)" />
      <text x="247" y="47" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent)">
        PrRd / BusRd (Shared=1)
      </text>

      {/* S -> I (snoop BusRdX / BusUpgr) */}
      <path d="M 336 78 L 163 78" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#mesiDanger)" />
      <text x="247" y="92" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        snoop BusRdX / BusUpgr
      </text>

      {/* I -> E (PrRd / BusRd, Shared=0) */}
      <path d="M 74 94 L 74 191" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#mesiOk)" />
      <text x="68" y="140" textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ok)">PrRd /</text>
      <text x="68" y="152" textAnchor="end" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">BusRd (Sh=0)</text>

      {/* E -> I (snoop BusRdX) */}
      <path d="M 110 194 L 110 97" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#mesiDanger)" />
      <text x="115" y="146" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">snoop</text>
      <text x="115" y="157" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">BusRdX</text>

      {/* E -> M (Silent PrWr!) */}
      <path d="M 160 223 L 333 223" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#mesiOk)" />
      <text x="247" y="216" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        PrWr / NONE (Silent E→M!)
      </text>

      {/* I -> M (diagonal: PrWr / BusRdX) */}
      <path d="M 155 94 L 341 193" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#mesiDanger)" />
      <text x="220" y="122" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--danger)">
        PrWr / BusRdX (RFO)
      </text>

      {/* M -> I (curved/offset diagonal: snoop BusRdX / Flush) */}
      <path d="M 336 204 L 152 96" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#mesiWarn)" />
      <text x="255" y="176" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        snoop BusRdX / Flush
      </text>

      {/* E -> S (diagonal up-right: snoop BusRd) */}
      <path d="M 155 194 L 338 92" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#mesiProc)" />
      <text x="292" y="144" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">snoop BusRd</text>

      {/* S -> M (PrWr / BusUpgr) */}
      <path d="M 388 94 L 388 191" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#mesiDanger)" />
      <text x="383" y="142" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--danger)">PrWr /</text>
      <text x="383" y="154" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">BusUpgr</text>

      {/* M -> S (snoop BusRd / Flush) */}
      <path d="M 432 194 L 432 97" stroke="var(--warn)" strokeWidth="1.7" strokeDasharray="4 3" markerEnd="url(#mesiWarn)" />
      <text x="438" y="140" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--warn)">snoop BusRd</text>
      <text x="438" y="152" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">/ Flush</text>

      {/* Right Panel: Bus Message & CPU Op Glossary */}
      <rect x="504" y="34" width="302" height="222" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="518" y="54" fontSize="11" fontWeight="700" fill="var(--text)">
        Canonical Coherence Vocabulary
      </text>
      <line x1="518" y1="62" x2="792" y2="62" stroke="var(--border)" />

      <text x="518" y="80" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">PrRd / PrWr</text>
      <text x="606" y="80" fontSize="9.2" fill="var(--text-secondary)">Processor Read / Processor Write</text>

      <text x="518" y="102" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">BusRd</text>
      <text x="606" y="102" fontSize="9.2" fill="var(--text-secondary)">Read miss broadcast (wants RO copy)</text>

      <text x="518" y="124" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">BusRdX (RFO)</text>
      <text x="606" y="124" fontSize="9.2" fill="var(--text-secondary)">Read-For-Ownership (write miss)</text>

      <text x="518" y="146" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">BusUpgr</text>
      <text x="606" y="146" fontSize="9.2" fill="var(--text-secondary)">Invalidate peers (S→M, data owned)</text>

      <text x="518" y="168" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">Flush</text>
      <text x="606" y="168" fontSize="9.2" fill="var(--text-secondary)">Dirty M owner supplies line + DRAM</text>

      <text x="518" y="190" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Shared Wire</text>
      <text x="606" y="190" fontSize="9.2" fill="var(--text-secondary)">Wired-OR signal: 1 if any peer</text>
      <text x="606" y="203" fontSize="9.2" fill="var(--text-secondary)">caches line → chooses S vs. E</text>

      <rect x="518" y="216" width="274" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="655" y="235" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Hit in S/E/M (read) or E/M (write) → 0 bus tx!
      </text>
    </svg>
  );
}

function AtomicsAndLockContentionSvg() {
  return (
    <svg
      viewBox="0 0 820 258"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of TAS vs TTAS vs MCS spinlocks under MESI and x86 LOCK CMPXCHG vs ARMv8.0 LL/SC vs ARMv8.1 LSE hardware atomics"
    >
      {/* Left Panel: Spinlock Scaling under MESI */}
      <rect x="14" y="12" width="390" height="234" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="209" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Spinlock Contention Under MESI (Why TAS Melts the Mesh)
      </text>

      {/* TAS */}
      <rect x="28" y="45" width="362" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="40" y="63" fontSize="10" fontWeight="700" fill="var(--danger)">
        Naive TAS: while (xchg(&amp;lock, 1) == 1) {'{}'}
      </text>
      <text x="40" y="80" fontSize="9.2" fill="var(--text-secondary)">
        Every spin executes an atomic WRITE → floods interconnect with
      </text>
      <text x="40" y="94" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--danger)">
        BusRdX (RFO) storms — steals line in M even from lock holder!
      </text>

      {/* TTAS */}
      <rect x="28" y="112" width="362" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="40" y="130" fontSize="10" fontWeight="700" fill="var(--ok)">
        TTAS: while (lock == 1) pause(); then xchg(&amp;lock, 1)
      </text>
      <text x="40" y="147" fontSize="9.2" fill="var(--text-secondary)">
        Waiters spin on plain READs in local L1 (<tspan fontFamily="var(--font-mono)" fontWeight="700">S</tspan> state) → <tspan fontWeight="700" fill="var(--ok)">0 bus traffic</tspan>
      </text>
      <text x="40" y="161" fontSize="9.2" fill="var(--text-muted)">
        Remaining flaw: on unlock, all N waiters rush with RFOs (thundering herd).
      </text>

      {/* MCS / qspinlock */}
      <rect x="28" y="179" width="362" height="56" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="40" y="197" fontSize="10" fontWeight="700" fill="var(--accent)">
        MCS / Linux qspinlock (FIFO Per-CPU Queue Nodes)
      </text>
      <text x="40" y="214" fontSize="9.2" fill="var(--text-secondary)">
        Each waiting core spins on its OWN private 64B cache line; unlock
      </text>
      <text x="40" y="228" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent)">
        writes 1 successor line → O(1) coherence traffic at 128+ cores!
      </text>

      {/* Right Panel: Hardware Atomic Primitives */}
      <rect x="416" y="12" width="390" height="234" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="611" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2. Atomic ISA Primitives: x86 LOCK vs. ARM LL/SC vs. LSE
      </text>

      {/* x86 LOCK CMPXCHG */}
      <rect x="430" y="45" width="362" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="442" y="63" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x86-64: LOCK CMPXCHG / LOCK XADD
      </text>
      <text x="442" y="80" fontSize="9.2" fill="var(--text-secondary)">
        Acquires line in <tspan fontFamily="var(--font-mono)" fontWeight="700">M</tspan> via RFO, locks L1 cache line (cache lock, not
      </text>
      <text x="442" y="94" fontSize="9.2" fill="var(--text-secondary)">
        bus lock unless split across lines!), drains Store Buffer, completes RMW.
      </text>

      {/* ARMv8.0 LL/SC */}
      <rect x="430" y="112" width="362" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="442" y="130" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ARMv8.0 / RISC-V: LL/SC (LDAXR … STLXR loop)
      </text>
      <text x="442" y="147" fontSize="9.2" fill="var(--text-secondary)">
        Sets local exclusive monitor on load; ANY peer RFO invalidating the
      </text>
      <text x="442" y="161" fontSize="9.2" fontWeight="600" fill="var(--danger)">
        line before STLXR fails the store → severe retry/livelock at 64+ cores!
      </text>

      {/* ARMv8.1 LSE */}
      <rect x="430" y="179" width="362" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="442" y="197" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ARMv8.1 LSE: LDADDAL / CASAL (-moutline-atomics)
      </text>
      <text x="442" y="214" fontSize="9.2" fill="var(--text-secondary)">
        Single non-looping atomic instruction — can execute as a &ldquo;far atomic&rdquo;
      </text>
      <text x="442" y="228" fontSize="9.2" fontWeight="600" fill="var(--ok)">
        right at the Home Agent / LLC slice (3×–10× faster on AWS Graviton!).
      </text>
    </svg>
  );
}

function FalseSharingPaddingSvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="False sharing on a 64-byte cache line vs 64-byte and 128-byte adjacent-line prefetcher padding"
    >
      {/* Bad Layout */}
      <text x="16" y="20" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Unpadded Struct (False Sharing Catastrophe — 1 Shared 64B Line)
      </text>
      <rect x="16" y="30" width="788" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <rect x="24" y="37" width="115" height="30" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="81" y="56" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        head (Core 0)
      </text>
      <rect x="145" y="37" width="115" height="30" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="202" y="56" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        tail (Core 1)
      </text>
      <text x="530" y="56" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Bytes 16..63 (same 64B coherence granule → RFO ping-pong on every op!)
      </text>

      {/* 64B Padded Layout */}
      <text x="16" y="102" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        2. 64-Byte Padded (Solves MESI False Sharing — Vulnerable to Intel L2 Spatial Prefetcher)
      </text>
      <rect x="16" y="112" width="388" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <rect x="24" y="118" width="90" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="69" y="136" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">head (8B)</text>
      <text x="255" y="136" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">56B pad (Line N · even)</text>

      <rect x="416" y="112" width="388" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <rect x="424" y="118" width="90" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="469" y="136" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">tail (8B)</text>
      <text x="655" y="136" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">56B pad (Line N+1 · odd partner!)</text>

      {/* 128B Padded Layout */}
      <text x="16" y="178" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. 128-Byte Aligned (HFT / Crossbeam CachePadded — Eliminates Adjacent-Line Prefetch Collisions)
      </text>
      <rect x="16" y="188" width="388" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="210" y="209" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        head + 120B pad (128B sector pair 0: Lines 2k &amp; 2k+1)
      </text>
      <rect x="416" y="188" width="388" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="610" y="209" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        tail + 120B pad (128B sector pair 1: Lines 2k+2 &amp; 2k+3)
      </text>
    </svg>
  );
}

export const cacheCoherenceMesiTopic: Topic = {
  id: 'cache-coherence-mesi',
  number: '6.1',
  title: 'Cache Coherence & MESI / MOESI Protocols',
  summary:
    'The Single-Writer Multiple-Reader (SWMR) and Data-Value invariants, MSI → MESI → MOESI (AMD) / MESIF (Intel) state machines, an interactive 3-core MESI simulator, and 64B/128B false sharing mitigation.',
  status: 'ready',
  sections: [
    {
      id: 'coherence-invariants-and-protocols',
      number: '6.1.1',
      title: 'Coherence Invariants, Write-Invalidate, and MSI → MESI → MOESI / MESIF',
      depth: 'concept',
      summary:
        'What cache coherence guarantees for a single memory address, why write-invalidate beat write-update, and how the E, O, and F states eliminate unnecessary interconnect and DRAM traffic.',
      prerequisites: ['Chapter 5 (Memory Hierarchy, Private L1/L2 Write-Back Caches & 64B Lines)'],
      terms: [
        'stale cache',
        'bus snooping',
        'cache coherence',
        'SWMR invariant',
        'data-value invariant',
        'write-invalidate',
        'write-update',
        'MSI',
        'MESI',
        'MOESI',
        'MESIF',
        'silent upgrade',
      ],
      slides: [
        {
          id: 'multicore-stale-cache-problem',
          title: 'The Multicore Stale-Cache Problem',
          subtitle:
            'Why private per-core L1 caches break shared variables — and why hardware must silently keep multiple copies in sync.',
          tag: 'First Principles',
          takeaway:
            'Private write-back L1 caches create hidden copies of the same DRAM address: without hardware coherence, Core 0 can hit stale x = 0 forever after Core 1 writes x = 1.',
          visual: <StaleCacheProblemSvg />,
          terms: ['private L1 cache', 'stale cache', 'write-back cache', 'cache coherence'],
          notes: (
            <>
              <p>
                Every modern multicore CPU gives each core its own small, ultra-fast <strong>private L1 cache</strong>{' '}
                (typically 32–64 KiB, ~4-cycle latency). Sharing a single L1 across 8 or 64 cores would create a
                catastrophic port bottleneck and add dozens of wire-delay cycles to every load.
              </p>
              <p>
                However, private write-back caches immediately introduce a silent correctness bug whenever two cores
                access the same memory address <code>x</code> (such as a mutex flag, queue index, or shared counter):
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Core 0 reads <code>x</code>):</strong> Core 0 misses in its L1, fetches{' '}
                  <code>x = 0</code> from DRAM, and caches a private copy.
                </li>
                <li>
                  <strong>Step 2 (Core 1 writes <code>x = 1</code>):</strong> Core 1 modifies <code>x</code> inside
                  its own private write-back L1 cache. Neither DRAM nor Core 0’s L1 is updated.
                </li>
                <li>
                  <strong>Step 3 (Core 0 reads <code>x</code> again):</strong> Core 0 finds <code>x</code> sitting
                  right in its own L1 (a cache hit!) and silently returns the <strong>stale value <code>0</code></strong>.
                  If Core 0 is spinning on <code>while (flag == 0)</code>, it will hang forever!
                </li>
              </ol>
              <Callout kind="invariant" title="Why Software Alone Can’t Easily Fix This">
                Asking every compiler or programmer to manually flush caches on every shared read or write would
                destroy cache performance and make ordinary multithreaded code brittle. Instead, multicore CPUs
                implement a <strong>hardware cache coherence protocol</strong> so private caches behave as if every
                core were reading and writing one unified copy of memory.
              </Callout>
            </>
          ),
        },
        {
          id: 'how-bus-snooping-works',
          title: 'How Bus Snooping Works (The Basic Broadcast Idea)',
          subtitle:
            'Put every core’s cache controller on a shared broadcast bus so each cache watches peer requests and invalidates or supplies lines automatically.',
          tag: 'Core Intuition',
          takeaway:
            'In a snooping protocol, every cache controller monitors a shared bus: it invalidates its local copy when a peer writes that address, and supplies fresh dirty data when a peer reads it.',
          visual: <BusSnoopingConceptSvg />,
          terms: ['bus snooping', 'cache controller', 'snoop hit', 'invalidation', 'cache-to-cache transfer'],
          notes: (
            <>
              <p>
                How can Core 0’s L1 cache possibly know that Core 1 just wrote to <code>x</code>? The simplest and
                most influential hardware idea is <strong>bus snooping</strong>: connect all cores’ cache
                controllers to a <strong>shared broadcast bus</strong> (like a party-line telephone where everyone
                hears every announcement).
              </p>
              <p>
                Each cache controller contains a dedicated <strong>snoop unit</strong> that continuously watches
                addresses broadcast on the bus and checks its own cache tags. That gives hardware two simple rules
                that completely eliminate stale reads:
              </p>
              <ol>
                <li>
                  <strong>Snoop on a Peer Write (Invalidate):</strong> Before Core 1 updates <code>x = 1</code>, its
                  controller broadcasts <em>&ldquo;I am writing address <code>x</code>!&rdquo;</em> on the bus. Core 0’s
                  snoop unit sees <code>x</code> in its L1 and immediately marks its copy <strong>Invalid</strong>.
                  Core 2 does not hold <code>x</code> and simply ignores the broadcast.
                </li>
                <li>
                  <strong>Snoop on a Peer Read (Supply Fresh Data):</strong> Later, when Core 0 reads <code>x</code>,
                  its copy is now Invalid — so it suffers a cache miss and broadcasts <em>&ldquo;Read <code>x</code>&rdquo;</em>{' '}
                  on the bus. Core 1’s snoop unit hears the read, realizes DRAM still has stale <code>0</code>, and
                  steps in to <strong>supply the fresh <code>x = 1</code></strong> (updating DRAM as well).
                </li>
              </ol>
              <Callout kind="invariant" title="From Bus Snooping Intuition to MSI &amp; MESI States">
                Notice what each cache line now needs to remember locally: <em>&ldquo;Is my copy valid? Could another
                core also have a copy? Am I the sole dirty owner who must answer peer reads?&rdquo;</em> Answering
                those three questions with 2–3 state bits per 64-byte line gives us the exact{' '}
                <strong>MSI / MESI</strong> state machines we formalize next! (For 32–128+ core servers where a
                single broadcast bus saturates, Topic 6.2 introduces directory-based coherence.)
              </Callout>
            </>
          ),
        },
        {
          id: 'swmr-and-data-value-invariants',
          title: 'The Cache Coherence Problem & Its Two Fundamental Invariants',
          subtitle:
            'Private write-back L1/L2 caches turn a single DRAM address into multiple physical replicas — coherence makes them behave like one unified memory per cache line.',
          tag: 'Core Invariants',
          takeaway:
            'Cache coherence enforces SWMR (either 1 writer OR ≥1 readers) + Data-Value propagation for every individual 64-byte cache line.',
          visual: <SwmrEpochsSvg />,
          terms: ['SWMR', 'data-value invariant', 'write-invalidate', 'write-update', 'coherence granule'],
          notes: (
            <>
              <p>
                In Chapter 5, a single core with a private write-back L1 cache only had to worry about flushing
                dirty lines on eviction. As soon as two or more cores hold private L1/L2 caches backed by shared
                DRAM, a core writing <code>x = 7</code> into its private L1 leaves sibling caches holding stale{' '}
                <code>x = 0</code> indefinitely. Hardware <strong>cache coherence</strong> resolves this
                invisibly at the granularity of a <strong>64-byte cache line</strong> (the coherence block).
              </p>
              <p>
                Following Sorin, Hill &amp; Wood (2020), a memory system is coherent for a given address{' '}
                <code>A</code> if and only if it maintains two invariants across logical time:
              </p>
              <ol>
                <li>
                  <strong>Single-Writer, Multiple-Reader (SWMR) Invariant:</strong> At any logical instant, for
                  any single cache line <code>A</code>, either <em>exactly one</em> core may write (and read) it,
                  or <em>zero or more</em> cores may read it — never both simultaneously.
                </li>
                <li>
                  <strong>Data-Value Invariant:</strong> The value of cache line <code>A</code> at the start of
                  any epoch must equal the value written at the end of the most recent read-write epoch.
                </li>
              </ol>
              <h4>Write-Invalidate vs. Write-Update Protocols</h4>
              <p>
                When Core 0 writes to a shared cache line, hardware faces a fundamental design fork:
              </p>
              <ul>
                <li>
                  <strong>Write-Update (e.g., Dragon / Firefly):</strong> Broadcast the newly written word on the
                  bus so every sharer updates its cached copy in place. Sounds fast for producer-consumer
                  patterns, but burns catastrophic interconnect bandwidth when a thread performs 1,000 back-to-back
                  writes to a line that a peer read once ten minutes ago — every single store hits the bus!
                </li>
                <li>
                  <strong>Write-Invalidate (used by MSI / MESI / MOESI / MESIF):</strong> Broadcast a single{' '}
                  <strong>invalidation request</strong> to drop all peer copies. Once Core 0 acquires exclusive
                  write ownership, the next 999 writes execute locally in L1 at ~4 cycles with{' '}
                  <strong>zero bus traffic</strong>. Every modern x86-64, ARM64, and RISC-V server CPU uses
                  write-invalidate — and we define the exact bus messages and state machine next.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Primer on Memory Consistency and Cache Coherence (2nd ed.)',
              authors: 'Vijay Nagarajan, Daniel J. Sorin, Mark D. Hill, David A. Wood',
              venue: 'Synthesis Lectures on Computer Architecture (Morgan & Claypool)',
              year: 2020,
              note: 'Definitive formalization of SWMR, Data-Value invariants, snooping, and directory protocols.',
            },
          ],
        },
        {
          id: 'mesi-bus-messages-and-state-machine',
          title: 'Bus Messages & The Complete MESI State Machine',
          subtitle:
            'Every cache controller runs the exact same 4-state finite state machine driven by local CPU ops (PrRd/PrWr) and snooped peer bus messages.',
          tag: 'Canonical State Machine',
          takeaway:
            'MESI translates the SWMR invariant into 4 stable states (M, E, S, I) and 4 bus messages (BusRd, BusRdX/RFO, BusUpgr, Flush) plus a wired-OR Shared signal.',
          visual: <MesiStateMachineSvg />,
          terms: ['PrRd', 'PrWr', 'BusRd', 'BusRdX', 'RFO', 'BusUpgr', 'Flush', 'Shared wire', 'MESI'],
          notes: (
            <>
              <p>
                Before stepping into protocol optimizations and our interactive simulator, lock down the exact
                vocabulary used by every hardware spec and textbook (Sorin, Hill &amp; Wood; Hennessy &amp;
                Patterson):
              </p>
              <ul>
                <li>
                  <strong>Local CPU requests:</strong> <code>PrRd</code> (<em>Processor Read</em>) and{' '}
                  <code>PrWr</code> (<em>Processor Write</em>) arrive from the core’s own Load/Store pipeline.
                </li>
                <li>
                  <strong>Coherent bus transactions:</strong> <code>BusRd</code> (read miss),{' '}
                  <code>BusRdX</code> — also called <strong>RFO (Read-For-Ownership)</strong> — (write miss
                  fetching data while invalidating peers), <code>BusUpgr</code> (upgrade from <code>S → M</code>{' '}
                  by invalidating peers without re-fetching data), and <code>Flush</code> (dirty <code>M</code>{' '}
                  owner puts the full 64-byte line onto the bus to supply the requester and update DRAM).
                </li>
                <li>
                  <strong>The <code>Shared</code> wire:</strong> A physical <em>wired-OR</em> bus line connected
                  to every cache controller. When Core 0 broadcasts <code>BusRd</code>, any peer caching that
                  address pulls the <code>Shared</code> wire high (<code>1</code>), telling Core 0 to enter{' '}
                  <code>S</code>. If the wire stays low (<code>0</code>), Core 0 knows it is the sole copy and
                  enters <code>E</code>!
                </li>
              </ul>
              <h4>Complete MESI State Transition Table</h4>
              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>State</th>
                      <th>Local <code>PrRd</code></th>
                      <th>Local <code>PrWr</code></th>
                      <th>Snoop <code>BusRd</code></th>
                      <th>Snoop <code>BusRdX</code> / <code>BusUpgr</code></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>I (Invalid)</td>
                      <td><code>BusRd</code> → <strong>E</strong> (Sh=0) or <strong>S</strong> (Sh=1)</td>
                      <td><code>BusRdX</code> → <strong>M</strong></td>
                      <td>Stay <strong>I</strong></td>
                      <td>Stay <strong>I</strong></td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>S (Shared)</td>
                      <td>Hit (0 bus tx) → <strong>S</strong></td>
                      <td><code>BusUpgr</code> → <strong>M</strong></td>
                      <td>Assert Shared → <strong>S</strong></td>
                      <td>Invalidate → <strong>I</strong></td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>E (Exclusive)</td>
                      <td>Hit (0 bus tx) → <strong>E</strong></td>
                      <td><strong>Silent (0 bus tx)</strong> → <strong>M</strong></td>
                      <td>Assert Shared → <strong>S</strong></td>
                      <td>Invalidate → <strong>I</strong></td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>M (Modified)</td>
                      <td>Hit (0 bus tx) → <strong>M</strong></td>
                      <td>Hit (0 bus tx) → <strong>M</strong></td>
                      <td><code>Flush</code> → <strong>S</strong></td>
                      <td><code>Flush</code> + Inv → <strong>I</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          ),
        },
        {
          id: 'msi-to-mesi-moesi-mesif',
          title: 'Why MESI Beats MSI: The Private Read-Modify-Write Flaw & Silent E→M Upgrade',
          subtitle:
            'Baseline 3-state MSI wastes an extra bus broadcast on every thread-private read-then-write — MESI’s Exclusive (E) state cuts that bus traffic in half.',
          tag: 'MSI → MESI',
          fragments: 1,
          takeaway:
            'In MSI, reading then writing private data costs 2 bus transactions (BusRd + BusUpgr); MESI adds Exclusive (E) so the write upgrades E → M silently with 0 bus traffic.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title">1. Baseline MSI (3 States: M, S, I)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <strong className="mono">M (Modified)</strong>
                      <span>Dirty, exclusive owner (RW)</span>
                    </div>
                    <div className="kv-row">
                      <strong className="mono">S (Shared)</strong>
                      <span>Clean, ≥1 possible sharers (RO)</span>
                    </div>
                    <div className="kv-row">
                      <strong className="mono">I (Invalid)</strong>
                      <span>Not cached / stale</span>
                    </div>
                  </div>
                  <div className="lab-banner lab-banner--danger" style={{ marginTop: '0.6rem', padding: '0.5rem 0.65rem', fontSize: '0.8rem' }}>
                    <strong>The Private RMW Flaw (2 Bus Tx!):</strong> Even on thread-private stack or heap data,{' '}
                    <code>count++</code> executes:
                    <br />
                    1) <code>PrRd</code> → broadcasts <code>BusRd</code> (<code>I → S</code>)
                    <br />
                    2) <code>PrWr</code> → MUST broadcast <code>BusUpgr</code> (<code>S → M</code>) because{' '}
                    <code>S</code> cannot tell whether a peer also cached the line!
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">2. Illinois MESI — Adds Exclusive (E)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <strong className="mono">E (Exclusive)</strong>
                      <span>Clean, guaranteed sole copy (RW)</span>
                    </div>
                    <div className="kv-row">
                      <strong className="mono">Detection</strong>
                      <span><code>BusRd</code> with Shared wire = 0</span>
                    </div>
                    <div className="kv-row">
                      <strong className="mono">Downgrade</strong>
                      <span>Peer <code>BusRd</code> drops <code>E → S</code></span>
                    </div>
                  </div>
                  <div className="lab-banner lab-banner--ok" style={{ marginTop: '0.6rem', padding: '0.5rem 0.65rem', fontSize: '0.8rem' }}>
                    <strong>Silent Upgrade Win (1 Bus Tx!):</strong> On <code>count++</code>:
                    <br />
                    1) <code>PrRd</code> → <code>BusRd</code> (Shared wire low) installs <code>I → E</code>
                    <br />
                    2) <code>PrWr</code> → transitions <code className="mono">E → M</code> locally with{' '}
                    <strong>zero bus traffic</strong> — cutting bus traffic ~50% on thread-private data!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['MSI', 'MESI', 'Exclusive state', 'silent upgrade', 'Shared wire'],
          notes: (
            <>
              <p>
                Notice how cleanly coherence states factor across three orthogonal hardware properties of a
                64-byte cache line: <strong>Validity</strong> (is data usable?),{' '}
                <strong>Dirtiness / Ownership</strong> (must this cache write back to DRAM on eviction?), and{' '}
                <strong>Exclusivity</strong> (may this cache write without notifying peers?):
              </p>
              <ul>
                <li>
                  <strong><code>M</code> (Modified):</strong> Valid, Dirty/Owner, Exclusive (RW).
                </li>
                <li>
                  <strong><code>E</code> (Exclusive — MESI):</strong> Valid, Clean, Exclusive (RW via silent{' '}
                  <code>E → M</code>). Crucial because most stack variables, loop counters, and thread-local
                  allocations are read before being written and are never shared with another core.
                </li>
                <li>
                  <strong><code>S</code> (Shared):</strong> Valid, Clean, Shared (RO).
                </li>
                <li>
                  <strong><code>I</code> (Invalid):</strong> Absent or invalidated.
                </li>
              </ul>
              <p>
                Introduced by Papamarcos &amp; Patel (ISCA 1984) as the <em>Illinois Protocol</em>, MESI became
                the universal foundation for commercial multiprocessor caches.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Low-Overhead Coherence Solution for Multiprocessors with Private Cache Memories',
              authors: 'Mark S. Papamarcos, Janak H. Patel',
              venue: 'ISCA',
              year: 1984,
              note: 'Introduced the Illinois MESI protocol with Exclusive state and cache-to-cache transfers.',
            },
          ],
        },
        {
          id: 'moesi-mesif-and-transient-states',
          title: 'Server Extensions: MOESI (AMD), MESIF (Intel) & Split-Transaction Transient States',
          subtitle:
            'Real server processors add a 5th state to avoid DRAM writebacks on dirty sharing (O) or clean responder storms across point-to-point links (F).',
          tag: 'MOESI / MESIF & Silicon Reality',
          fragments: 2,
          takeaway:
            'AMD MOESI adds Owned (O) to forward dirty lines without writing DRAM; Intel MESIF adds Forward (F) to elect one clean responder; real controllers also track transient states while awaiting Ack + Data.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title">1. MOESI (AMD Opteron / EPYC) — Adds Owned (O)</div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In strict MESI, when Core 1 reads a line Core 0 holds in <code>M</code>, Core 0 must flush
                      dirty data back to slow DRAM so both drop to clean <code>S</code>.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--purple)' }}>
                      <strong>MOESI fix:</strong> Core 0 transitions <code>M → O</code> (<strong>Owned</strong>:
                      dirty, read-only, responsible for eventual writeback) and forwards the line directly
                      cache-to-cache to Core 1 in <code>S</code> — <strong>zero DRAM writeback</strong>!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title">2. MESIF (Intel QPI / UPI) — Adds Forward (F)</div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      On point-to-point socket links (Intel QuickPath / Ultra Path Interconnect, no shared
                      broadcast bus), if 8 sockets hold a clean line in <code>S</code> and Socket 9 requests a
                      read, who should reply?
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--accent)' }}>
                      <strong>MESIF fix:</strong> Exactly one clean sharer holds <code>F (Forward)</code> — the
                      sole designated responder for fast cache-to-cache clean transfers (migrating <code>F</code>{' '}
                      to the newest requester). Prevents duplicate responder storms and slow DRAM reads!
                    </p>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)', padding: '0.6rem 0.85rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.82rem', color: 'var(--warn)' }}>
                      Split-Transaction Silicon Reality: Transient States Between Stable States
                    </strong>
                    <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
                      I ──(PrWr / send BusRdX)──▶ <strong>IM<sup>AD</sup></strong> (awaiting Ack + Data) ──▶ IM<sup>D</sup> ──▶ M
                    </span>
                  </div>
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Real interconnects split address request and data delivery into separate phases many cycles
                    apart. While waiting for peer acknowledgments (<code>A</code>) and the 64B data block (
                    <code>D</code>), the cache tracks transient states like <code>IM<sup>AD</sup></code> so
                    conflicting snoops are stalled or ordered safely.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['MOESI', 'Owned state', 'MESIF', 'Forward state', 'QPI', 'UPI', 'split-transaction bus', 'transient state'],
          notes: (
            <>
              <p>
                Paul Sweazey &amp; Alan Jay Smith (ISCA 1986) unified the 5-state <strong>MOESI</strong> taxonomy
                across Validity, Ownership (who must write back to DRAM), and Exclusivity:
              </p>
              <ul>
                <li>
                  <strong><code>O</code> (Owned — AMD MOESI):</strong> Valid, <em>Dirty/Owner</em>, Shared (RO).
                  Crucial for producer-consumer pipelines across cores: Core 0 writes a buffer in <code>M</code>,
                  Core 1 reads it, Core 0 moves to <code>O</code> and hands it straight to Core 1 in <code>S</code>{' '}
                  — DRAM bandwidth is never touched unless the line is later evicted!
                </li>
                <li>
                  <strong><code>F</code> (Forward — Intel MESIF):</strong> Valid, Clean, Shared (RO), designated
                  single responder across Intel’s point-to-point socket fabrics — originally{' '}
                  <strong>QPI (QuickPath Interconnect)</strong> and now <strong>UPI (Ultra Path Interconnect)</strong>.
                  Without <code>F</code>, either every <code>S</code> sharer would redundantly send the 64B line
                  (flooding links) or none would (forcing a slow DRAM read).
                </li>
              </ul>
              <Callout kind="invariant" title="Split-Transaction Buses &amp; Transient States (IM^AD)">
                Textbooks draw <code>I → M</code> as one clean arrow, but real pipelined CPUs use{' '}
                <strong>split-transaction interconnects</strong> where issuing an address request (Cycle 0),
                winning arbitration / receiving peer invalidation acknowledgments (<code>A</code>), and receiving
                the 64-byte data response (<code>D</code>) happen dozens of cycles apart. In Sorin, Hill &amp;
                Wood’s standard notation, <code>XY<sup>Z</sup></code> means &ldquo;transitioning from stable state{' '}
                <code>X</code> to <code>Y</code> while awaiting event(s) <code>Z</code>.&rdquo; Thus{' '}
                <code>IM<sup>AD</sup></code> means transitioning <code>I → M</code> while awaiting both the
                address-bus ack (<code>A</code>) and data (<code>D</code>). Formulating and formally verifying
                every transient state × incoming-snoop race is one of the hardest verification challenges in CPU
                architecture.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Class of Compatible Cache Consistency Protocols and Their Support by the IEEE Futurebus',
              authors: 'Paul Sweazey, Alan Jay Smith',
              venue: 'ISCA',
              year: 1986,
              note: 'Unified MOESI 5-state taxonomy.',
            },
            {
              label: 'The MESIF Protocol (Intel QuickPath Interconnect Whitepaper)',
              authors: 'Herbert H. J. Hum, James R. Goodman',
              venue: 'Intel Corporation',
              year: 2005,
            },
          ],
        },
      ],
    },
    {
      id: 'mesi-simulator-and-false-sharing',
      number: '6.1.2',
      title: 'Interactive MESI Lab, False Sharing (64B / 128B) & Hardware Atomics',
      depth: 'mechanism',
      summary:
        'Drive a 3-core snooping MESI cache hierarchy live, engineer 64B/128B padded layouts against false sharing, and connect MESI RFO storms to LOCK CMPXCHG, LL/SC vs. ARMv8.1 LSE, and TTAS/MCS spinlocks.',
      prerequisites: ['Section 6.1.1 (Coherence Invariants & MESI/MOESI Protocols)'],
      terms: [
        'BusRd',
        'BusRdX',
        'RFO',
        'BusUpgr',
        'true sharing',
        'false sharing',
        'adjacent cache-line prefetcher',
        '128-byte padding',
        'hardware_destructive_interference_size',
        'LOCK CMPXCHG',
        'LL/SC',
        'ARMv8.1 LSE',
        'TTAS spinlock',
        'qspinlock',
      ],
      slides: [
        {
          id: 'interactive-mesi-lab',
          title: 'Interactive 3-Core MESI Cache Coherence Protocol Simulator',
          subtitle:
            'Issue reads and writes from Cores 0–2 or launch the False Sharing Ping-Pong preset to watch BusRdX (RFO) traffic explode.',
          tag: 'Flagship Interactive Lab',
          takeaway:
            'Because coherence operates per 64-byte line, two cores writing distinct 8-byte fields on the same line suffer identical RFO ping-pong as writing the same variable.',
          visual: <MesiCoherenceLab />,
          terms: ['BusRd', 'BusRdX', 'RFO', 'BusUpgr', 'Flush', 'false sharing'],
          notes: (
            <>
              <p>Run these four experiments inside the simulator above:</p>
              <ol>
                <li>
                  <strong>Silent Upgrade (<code>I → E → M</code>):</strong> Click <em>Reset</em>, then{' '}
                  <code>Core 0 Read</code> (watch <code>I → E</code> via <code>BusRd</code>), then{' '}
                  <code>Core 0 Write</code>. Notice <strong><code>Bus Tx</code> stays at 1</strong> while{' '}
                  <code>Silent Hits</code> increments! That is the exact reason MESI beats MSI.
                </li>
                <li>
                  <strong>Dirty Intervention (<code>M → S</code>):</strong> From the state above (Core 0 in{' '}
                  <code>M</code>, DRAM marked <code>STALE</code>), click <code>Core 2 Read</code>. Core 0 snoops{' '}
                  <code>BusRd</code>, flushes the dirty line back to DRAM + Core 2, and both settle in{' '}
                  <code>S</code>.
                </li>
                <li>
                  <strong>Ownership Upgrade (<code>S → M</code>):</strong> Now click <code>Core 1 Write</code>{' '}
                  (or <code>Core 2 Write</code>). Observe <code>BusUpgr</code> / <code>BusRdX (RFO)</code>{' '}
                  invalidating every sibling into <code>I</code> before the store commits.
                </li>
                <li>
                  <strong>False Sharing Ping-Pong:</strong> Click <strong>False Sharing Ping-Pong</strong>. Core
                  0 only ever touches <code>arr[0]</code> (+0B) and Core 1 only ever touches <code>arr[1]</code>{' '}
                  (+8B) — zero logical data sharing! Yet because both live inside the same 64-byte line{' '}
                  <code>0x7f00_0040</code>, every single write triggers a full <code>BusRdX (RFO)</code> +{' '}
                  <code>Flush/Writeback</code> + <code>M → I</code> invalidation!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'true-vs-false-sharing-128b',
          title: 'True Sharing vs. False Sharing: 64B Lines & 128B Spatial Prefetcher Padding',
          subtitle:
            'Why high-frequency trading queues, Rust crossbeam, and Linux per-CPU structures align hot atomics to 64B — and frequently 128B.',
          tag: 'Performance Engineering',
          takeaway:
            'Pad hot independent atomics to 64B to stop MESI false sharing — and to 128B on x86-64/ARM64 servers to defeat the L2 adjacent-line spatial prefetcher.',
          visual: <FalseSharingPaddingSvg />,
          terms: [
            'true sharing',
            'false sharing',
            'L2 adjacent cache line prefetcher',
            'CachePadded',
            '____cacheline_aligned_in_smp',
          ],
          notes: (
            <>
              <p>
                Coherence misses fall into two fundamentally different categories:
              </p>
              <ul>
                <li>
                  <strong>True Sharing:</strong> Core 0 writes word <code>X</code> and Core 1 subsequently reads
                  or writes <em>that exact same word</em> <code>X</code> (e.g., an atomic reference count or
                  spinlock). True sharing is intrinsic to the algorithm; eliminating it requires changing the
                  algorithm (e.g., sharded counters, <strong>RCU</strong> [<em>Read-Copy-Update</em>, lock-free
                  read-mostly synchronization], or batching).
                </li>
                <li>
                  <strong>False Sharing:</strong> Core 0 writes word <code>A</code> while Core 1 writes an
                  unrelated word <code>B</code> that merely happens to share the same 64-byte cache line (for
                  example, adjacent entries <code>counters[tid]</code> in a stats array, or the{' '}
                  <code>head</code> and <code>tail</code> indices of a lock-free <strong>SPSC</strong>{' '}
                  [<em>Single-Producer, Single-Consumer</em>] ring buffer). False sharing can degrade multi-core
                  throughput by <strong>5×–40×</strong> and can even make adding cores <em>slower</em> than
                  running single-threaded!
                </li>
              </ul>
              <Callout kind="production" title="Why 128-Byte Padding Beats 64-Byte Padding in HFT &amp; Production Systems">
                Even after padding <code>head</code> and <code>tail</code> to 64 bytes, Intel Xeon/Core CPUs
                include an <strong>L2 Adjacent Cache-Line Prefetcher (Spatial Prefetcher)</strong> that treats
                aligned 128-byte pairs (lines <code>2k</code> and <code>2k+1</code>) as a sector: whenever Core 0
                misses on line <code>2k</code>, the prefetcher speculatively issues a coherence request for
                partner line <code>2k+1</code> — triggering <em>spatial false sharing</em> if Core 1 owns line{' '}
                <code>2k+1</code> in <code>M</code>!
                <br />
                For this exact reason:
                <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>C++17 standard:</strong> Provides{' '}
                    <code>alignas(std::hardware_destructive_interference_size)</code> (typically 64B on x86-64,
                    though portable low-latency codebases often hardcode 128B to defeat spatial prefetchers and
                    avoid ABI drift across compiler flags).
                  </li>
                  <li>
                    <strong>Rust <code>crossbeam_utils::CachePadded&lt;T&gt;</code></strong> aligns to{' '}
                    <strong>128 bytes</strong> on <code>x86_64</code> and <code>aarch64</code> (Apple M-series
                    L2 also uses 128-byte cache lines natively!).
                  </li>
                  <li>
                    <strong>HFT lock-free queues (LMAX Disruptor, Aeron, DPDK</strong> [<em>Data Plane
                    Development Kit</em>, kernel-bypass networking]<strong>)</strong> pad producer/consumer
                    sequence cursors by 128 bytes.
                  </li>
                  <li>
                    <strong>Linux kernel</strong> isolates hot <strong>SMP</strong> (<em>Symmetric
                    Multiprocessing</em>) structures using the macro <code>____cacheline_aligned_in_smp</code>{' '}
                    (pads struct fields to the architecture’s cache-line boundary on multiprocessor builds) and
                    allocates per-core counters via <code>DEFINE_PER_CPU</code> (gives every CPU core its own
                    private cache-line-isolated instance so sibling cores never collide).
                  </li>
                </ul>
              </Callout>
              <p>
                <strong>How to diagnose false sharing in production:</strong> Run{' '}
                <code>perf c2c record -- ./binary</code> followed by <code>perf c2c report</code> on Linux. Look
                for high <strong>HITM (Hit Modified)</strong> snoop counts: mechanically, a <code>HITM</code>{' '}
                event fires whenever one core’s load or RFO snoops another core’s private L1/L2 cache and hits a
                dirty line in state <code>M</code>, forcing a slow dirty cache-to-cache intervention/flush. If
                multiple threads produce heavy <code>HITM</code> traffic on <em>distinct byte offsets</em> inside
                the same 64-byte cacheline address, you have caught false sharing red-handed!
              </p>
            </>
          ),
          references: [
            {
              label: 'Intel 64 and IA-32 Architectures Optimization Reference Manual',
              authors: 'Intel Corporation',
              note: 'Documents the L2 Spatial Prefetcher (128-byte aligned line pairs) and avoiding false sharing.',
            },
            {
              label: 'perf c2c: Cache-to-Cache False Sharing Analysis in Linux',
              authors: 'Joe Mario, Jiri Olsa',
              venue: 'Red Hat / Linux perf tools',
              year: 2016,
            },
          ],
        },
        {
          id: 'hardware-atomics-and-lock-scalability',
          title: 'Hardware Atomics, Herlihy Consensus Hierarchy & Lock Scalability',
          subtitle:
            'Every atomic RMW drives MESI RFO traffic — and Herlihy (1991) proves why CAS / LL-SC unlock universal wait-free consensus while differing sharply on the ABA problem.',
          tag: 'Atomics, Consensus & Scaling',
          fragments: 1,
          takeaway:
            'Naive TAS floods the mesh with BusRdX; TTAS spins in S; qspinlock scales O(1); Herlihy’s consensus hierarchy (R/W=1, TAS=2, CAS/LL-SC=∞) separates CAS (ABA-prone) from LL/SC (granule invalidation detects ABA).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <AtomicsAndLockContentionSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)', padding: '0.45rem 0.65rem', fontSize: '0.75rem' }}>
                    <strong style={{ color: 'var(--purple)' }}>Herlihy Consensus Hierarchy (TOPLAS 1991):</strong>{' '}
                    <span className="mono">R/W = 1</span> · <span className="mono">TAS / Fetch-Add = 2</span> ·{' '}
                    <span className="mono">CAS / LL-SC = ∞</span> (universal). Progress: <strong>Wait-free</strong>{' '}
                    (bounded steps/thread) ⊂ <strong>Lock-free</strong> (system progress) ⊂{' '}
                    <strong>Obstruction-free</strong> (solo progress).
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', padding: '0.45rem 0.65rem', fontSize: '0.75rem' }}>
                    <strong style={{ color: 'var(--warn)' }}>ABA Problem (CAS vs. LL/SC):</strong>{' '}
                    <code>CAS(&amp;head, A, B)</code> blindly succeeds if a peer swaps <code>A → B → A</code>!{' '}
                    <code>LL/SC</code> watches the 64 B cache-line reservation granule — any peer write invalidates the
                    reservation so <code>SC</code> fails and detects ABA.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['LOCK CMPXCHG', 'LL/SC', 'ARMv8.1 LSE', '-moutline-atomics', 'TAS', 'TTAS', 'MCS lock', 'qspinlock', 'Herlihy consensus', 'ABA problem', 'wait-free'],
          notes: (
            <>
              <p>
                Everything we just learned about MESI <code>BusRdX (RFO)</code> and dirty ownership explains why
                naive synchronization collapses on 64–128 core servers:
              </p>
              <ol>
                <li>
                  <strong>TAS (Test-and-Set) vs. TTAS (Test-and-Test-and-Set):</strong> A naive TAS spinlock
                  executes an atomic exchange (<code>XCHG</code> / <code>LOCK CMPXCHG</code>) on every loop
                  iteration. Even while Core 0 holds the lock, 31 waiting cores continuously fire{' '}
                  <code>BusRdX (RFO)</code> to grab the lock’s cache line in <code>M</code> — starving Core 0 of
                  interconnect bandwidth just to release the lock! A <strong>TTAS</strong> spinlock instead spins
                  on a plain read (<code>while (lock == 1) pause();</code>), keeping the line clean in{' '}
                  <code>S</code> across all waiters with <strong>zero bus traffic</strong> until the holder
                  writes <code>lock = 0</code>.
                </li>
                <li>
                  <strong>Why Linux Uses <code>qspinlock</code> (MCS Queued Spinlocks):</strong> TTAS still
                  suffers a <em>thundering herd</em> the instant the holder unlocks: all 31 waiters observe{' '}
                  <code>0</code> and simultaneously fire <code>BusRdX</code>! Mellor-Crummey &amp; Scott’s{' '}
                  <strong>MCS lock</strong> (and Linux’s compact 4-byte <strong><code>qspinlock</code></strong>)
                  links waiting cores into a FIFO queue where each core spins on <em>its own private per-CPU
                  cache line</em> — turning unlock into a single <code>O(1)</code> handoff write!
                </li>
                <li>
                  <strong>x86-64 <code>LOCK CMPXCHG</code> vs. ARMv8.0 LL/SC vs. ARMv8.1 LSE:</strong>
                  <ul>
                    <li>
                      On <strong>x86-64</strong>, <code>LOCK CMPXCHG</code> acquires the 64B line in{' '}
                      <code>M</code> via RFO, drains the core’s Store Buffer (Topic 6.3), and locks the cache
                      line inside L1d for the duration of the RMW (a cheap <em>cache lock</em> — only degrading
                      to a catastrophic global <em>bus/split lock</em> if the operand straddles two 64B cache
                      lines!).
                    </li>
                    <li>
                      On <strong>ARMv8.0 (and RISC-V A-extension)</strong>, atomics use{' '}
                      <strong>LL/SC (Load-Linked / Store-Conditional: <code>LDAXR</code> + <code>STLXR</code>)</strong>.
                      If <em>any</em> other core invalidates that cache line between <code>LDAXR</code> and{' '}
                      <code>STLXR</code>, the store fails and loops. Under high contention across 64 cores, LL/SC
                      degrades into severe retry storms and livelock.
                    </li>
                    <li>
                      <strong>ARMv8.1 LSE (Large System Extensions)</strong> added single-instruction atomics
                      (<code>LDADDAL</code>, <code>CASAL</code>, <code>SWPAL</code>) that the interconnect can
                      even execute directly at the LLC/Home Agent (<em>far atomics</em>) without bouncing the
                      cache line back and forth! Always compile ARM64 server binaries for{' '}
                      <strong>AWS Graviton2/3/4</strong> with <code>-moutline-atomics</code> (default in modern
                      GCC/Clang) or <code>-march=armv8.2-a</code> so contended atomics use LSE instead of LL/SC.
                    </li>
                  </ul>
                </li>
              </ol>
              <Callout kind="research" title="Herlihy’s Consensus Hierarchy (TOPLAS 1991), Progress Guarantees &amp; the ABA Problem">
                <p style={{ margin: '0 0 0.35rem' }}>
                  Maurice Herlihy proved that shared-memory primitives differ fundamentally in synchronization power —
                  measured by their <strong>Wait-Free Consensus Number</strong> (the max threads that can agree on one
                  value using only that primitive + R/W registers):
                </p>
                <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                  <li>
                    <strong>Consensus Hierarchy:</strong> Atomic Read/Write registers have consensus number{' '}
                    <MathFormula tex="1" />; <code>Test-and-Set (TAS)</code>, <code>Swap</code>, and{' '}
                    <code>Fetch-and-Add</code> have consensus number <MathFormula tex="2" /> (cannot build lock-free
                    queues for <MathFormula tex="\ge 3" /> threads!); <code>CAS (Compare-and-Swap)</code> and{' '}
                    <code>LL/SC</code> have consensus number <MathFormula tex="\infty" /> — they are{' '}
                    <strong>universal</strong>!
                  </li>
                  <li>
                    <strong>Progress Guarantees:</strong> <strong>Wait-free</strong> guarantees <em>every</em> thread
                    completes in bounded steps; <strong>Lock-free</strong> guarantees <em>at least one</em> thread
                    makes progress system-wide (preventing deadlock, though individual threads can retry);{' '}
                    <strong>Obstruction-free</strong> guarantees progress only when a thread runs uncontended.
                  </li>
                  <li>
                    <strong>Why <code>CAS</code> Suffers ABA While <code>LL/SC</code> Catches It:</strong>{' '}
                    <code>CAS(addr, A, B)</code> only checks <em>value equality</em>: if Thread 1 reads{' '}
                    <code>head == A</code>, stalls, and Thread 2 pops <code>A</code>, pops <code>B</code>, and
                    re-pushes <code>A</code>, Thread 1’s <code>CAS</code> still sees <code>A</code> and succeeds —
                    corrupting a lock-free stack! (Software fixes this with 64-bit pointer+version tags via{' '}
                    <code>CMPXCHG16B</code>, Hazard Pointers, or epoch reclamation.) By contrast, true hardware{' '}
                    <code>LL/SC</code> monitors the <strong>reservation granule</strong> (64 B cache line): Thread 2’s
                    intervening write sends a coherence invalidation that clears Thread 1’s exclusive monitor, so{' '}
                    <code>SC</code> fails cleanly!
                  </li>
                </ul>
              </Callout>
              <Callout kind="production" title="Real-World AWS Graviton Migration Win: -moutline-atomics">
                When teams first ported MySQL, PostgreSQL, and Go/C++ services to 64-core AWS Graviton2 (Neoverse
                N1) compiled with conservative <code>armv8-a</code> flags, contended spinlocks and atomic refcounts
                fell back to LL/SC loops and lost 2×–5× throughput at high core counts. Recompiling with{' '}
                <code>-moutline-atomics</code> (runtime-dispatched ARMv8.1 LSE instructions) eliminated the LL/SC
                coherence ping-pong overnight.
              </Callout>
              <Callout kind="pitfall" title="x86 Split-Lock Cliff (split_lock_detect): 10 ms Kernel Throttling">
                If an x86 <code>LOCK</code> atomic crosses a 64-byte cache-line boundary (unaligned packed struct),
                hardware issues a global <strong>bus lock</strong> stalling all cores for ~1,000+ cycles! Linux 5.19+
                defaults to <code>split_lock_detect=warn</code>, injecting artificial <strong>10 ms sleeps</strong> on
                offending threads (or killing under <code>fatal</code> / throttling via <code>ratelimit:N</code>).
                Diagnose via <code>dmesg</code> &amp; <code>perf stat -e sq_misc.split_lock</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Algorithms for Scalable Synchronization on Shared-Memory Multiprocessors',
              authors: 'John M. Mellor-Crummey, Michael L. Scott',
              venue: 'ACM Transactions on Computer Systems (TOCS)',
              year: 1991,
              note: 'Introduced the MCS queued spinlock eliminating coherence thundering herds.',
            },
            {
              label: 'Wait-Free Synchronization',
              authors: 'Maurice Herlihy',
              venue: 'ACM Transactions on Programming Languages and Systems (TOPLAS)',
              year: 1991,
              note: 'Established the wait-free consensus hierarchy (R/W=1, TAS=2, CAS/LL-SC=∞) and universality.',
            },
          ],
        },
        {
          id: 'mesi-retrieval-check',
          title: 'Retrieval Check: MESI Transitions & Interconnect Cost',
          subtitle: 'Predict the exact bus transactions without peeking back at the simulator.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Cache line X starts Invalid (I) in all cores and clean in DRAM. Core 0 executes: (1) Load X, then (2) Store X = 99. No other core accesses X."
              prompt="Under MESI vs. baseline MSI, how many coherent bus transactions does Core 0 generate in total for steps (1) + (2)?"
              options={[
                {
                  id: 'a',
                  label: 'MESI: 2 bus tx (BusRd + BusUpgr) · MSI: 2 bus tx (BusRd + BusUpgr)',
                  detail: 'Both protocols require an ownership broadcast before modifying X',
                },
                {
                  id: 'b',
                  label: 'MESI: 1 bus tx (BusRdX) · MSI: 1 bus tx (BusRdX)',
                  detail: 'The initial load speculatively acquires M state in both protocols',
                },
                {
                  id: 'c',
                  label: 'MESI: 0 bus tx (private hit) · MSI: 1 bus tx (BusRd)',
                  detail: 'Thread-private reads bypass the coherent bus completely',
                },
                {
                  id: 'd',
                  label: 'MESI: 1 bus tx (BusRd only) · MSI: 2 bus tx (BusRd + BusUpgr)',
                  detail: 'MESI loads into E and performs a silent E → M upgrade on the store',
                },
              ]}
              correctId="d"
              explanation="On step (1), Core 0 misses and broadcasts BusRd. Because no sibling core asserts the Shared wire, MESI installs line X in Exclusive (E) whereas MSI only has Shared (S). On step (2), MESI upgrades E → M silently with zero bus traffic (1 total bus tx), whereas MSI must broadcast a second BusUpgr transaction to guarantee no other sharers exist (2 total bus tx)."
            />
          ),
          terms: ['MESI', 'MSI', 'Exclusive state', 'silent upgrade', 'BusRd', 'BusUpgr'],
          notes: (
            <p>
              This 2× reduction in bus transactions on private read-modify-write accesses (stack frames, loop
              accumulators, heap allocations) is why practically every commercial snooping processor since the
              late 1980s adopted MESI (or its MOESI/MESIF supersets) over plain MSI.
            </p>
          ),
        },
      ],
    },
  ],
};
