import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Fragment, MetricChart, SequenceDiagram } from '@/primitives';

function SpinlockLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Spinlock acquire loop using atomic test_and_set / xchg(&lock, 1): returns 0 to enter critical section and unlock with lock = 0, or returns 1 to busy-wait in a loop burning 100% CPU"
    >
      <defs>
        <marker id="slArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="slArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="slArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Entry */}
      <rect x="16" y="76" width="128" height="54" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="80" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Thread Calls</text>
      <text x="80" y="117" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">spin_lock(&amp;L)</text>

      <line x1="144" y1="103" x2="188" y2="103" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#slArrowAccent)" />

      {/* Atomic xchg box */}
      <rect x="190" y="64" width="210" height="78" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="295" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Atomic Test-and-Set
      </text>
      <text x="295" y="108" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        old = xchg(&amp;L, 1)
      </text>
      <text x="295" y="128" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Single indivisible Read + Write!
      </text>

      {/* Busy-wait loop (old == 1) */}
      <path
        d="M 295 142 C 295 190, 200 196, 200 164 C 200 148, 224 146, 240 144"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.2"
        markerEnd="url(#slArrowWarn)"
      />
      <rect x="118" y="168" width="286" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="261" y="184" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        old == 1 (Already Locked) → Busy-Wait!
      </text>
      <text x="261" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Loop stays on CPU burning 100% cycles (no sleep)
      </text>

      {/* Acquired path (old == 0) */}
      <line x1="400" y1="103" x2="478" y2="103" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#slArrowOk)" />
      <text x="439" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        old == 0
      </text>
      <text x="439" y="118" textAnchor="middle" fontSize="9.2" fill="var(--ok)">
        Acquired!
      </text>

      {/* Critical section */}
      <rect x="480" y="64" width="164" height="78" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="562" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Critical Section
      </text>
      <text x="562" y="109" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        L == 1 (Exclusive)
      </text>
      <text x="562" y="127" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Short work (ns – µs)
      </text>

      <line x1="644" y1="103" x2="678" y2="103" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#slArrowAccent)" />

      {/* Unlock box */}
      <rect x="680" y="70" width="124" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="742" y="93" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        spin_unlock(&amp;L)
      </text>
      <text x="742" y="112" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        store_rel(&amp;L, 0)
      </text>
      <text x="742" y="127" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Next spinner sees 0
      </text>

      {/* Top banner note */}
      <rect x="190" y="12" width="614" height="32" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="497" y="32" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Initial L = 0: Only ONE core can observe old == 0 while atomically flipping L: 0 → 1!
      </text>
    </svg>
  );
}

function AbbaDeadlockSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ABBA circular wait deadlock between Thread 1 holding Lock A waiting for Lock B and Thread 2 holding Lock B waiting for Lock A, compared with canonical lock ordering breaking the cycle"
    >
      <defs>
        <marker id="abbaRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="abbaOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="abbaAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: ABBA Deadlock */}
      <rect x="14" y="12" width="444" height="182" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="236" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        AB-BA Circular Wait (Deadlock!)
      </text>

      {/* Thread 1 */}
      <rect x="34" y="54" width="128" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="98" y="73" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Thread 1</text>
      <text x="98" y="89" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">lock(A); lock(B)</text>

      {/* Lock A */}
      <rect x="308" y="54" width="128" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="372" y="73" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Lock A</text>
      <text x="372" y="89" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Held by Thread 1</text>

      {/* Lock B */}
      <rect x="34" y="134" width="128" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="98" y="153" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Lock B</text>
      <text x="98" y="169" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Held by Thread 2</text>

      {/* Thread 2 */}
      <rect x="308" y="134" width="128" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="372" y="153" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">Thread 2</text>
      <text x="372" y="169" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">lock(B); lock(A)</text>

      {/* Cycle arrows: Lock A -> Thread 1 (held by), Thread 1 -> Lock B (waits for), Lock B -> Thread 2 (held by), Thread 2 -> Lock A (waits for) */}
      <line x1="308" y1="76" x2="164" y2="76" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#abbaAccent)" />
      <text x="236" y="69" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">held by</text>

      <line x1="98" y1="98" x2="98" y2="132" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#abbaRed)" />
      <text x="132" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">waits for</text>

      <line x1="162" y1="156" x2="306" y2="156" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#abbaAccent)" />
      <text x="236" y="149" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">held by</text>

      <line x1="372" y1="134" x2="372" y2="100" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#abbaRed)" />
      <text x="336" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">waits for</text>

      {/* Right Panel: Canonical Ordering Fix */}
      <rect x="478" y="12" width="328" height="182" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="642" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Fix: Canonical Lock Ordering (A &lt; B)
      </text>

      <rect x="498" y="52" width="288" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="642" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Both Threads Acquire in Order A → B
      </text>
      <text x="642" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        T1: lock(A) → lock(B)   |   T2: lock(A) → lock(B)
      </text>

      {/* Linear DAG A -> B */}
      <rect x="524" y="114" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="566" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Lock A</text>

      <line x1="608" y1="131" x2="674" y2="131" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#abbaOk)" />
      <text x="641" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">strictly &lt;</text>

      <rect x="676" y="114" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="718" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Lock B</text>

      <text x="642" y="175" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        A DAG has NO cycles → Circular Wait is impossible!
      </text>
    </svg>
  );
}

function LockdepCycleSvg() {
  return (
    <svg
      viewBox="0 0 800 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Lockdep directed lock-class dependency graph detecting an AB-BA cycle between Class A and Class B"
    >
      <defs>
        <marker id="ldArrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ldArrowRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Path 1 */}
      <rect x="16" y="16" width="254" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="143" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Code Path 1 (Observed at t = 1s)
      </text>
      <text x="143" y="57" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        spin_lock(&amp;inode_lock);  // A
      </text>
      <text x="143" y="74" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        spin_lock(&amp;dcache_lock); // B
      </text>

      {/* Path 2 */}
      <rect x="16" y="114" width="254" height="76" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="143" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Code Path 2 (Observed at t = 40s)
      </text>
      <text x="143" y="155" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        spin_lock(&amp;dcache_lock); // B
      </text>
      <text x="143" y="172" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        spin_lock(&amp;inode_lock); // A → SPLAT!
      </text>

      {/* Graph Box */}
      <rect x="292" y="16" width="492" height="174" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="538" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        lockdep Directed Lock-Class Dependency Graph (Runtime BFS)
      </text>

      {/* Node A */}
      <rect x="330" y="78" width="145" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="402" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Class A
      </text>
      <text x="402" y="121" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        &amp;inode-&gt;i_lock
      </text>

      {/* Node B */}
      <rect x="595" y="78" width="145" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <text x="667" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Class B
      </text>
      <text x="667" y="121" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        &amp;dentry-&gt;d_lock
      </text>

      {/* Edge A -> B */}
      <path d="M 475 94 C 520 68, 550 68, 593 94" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#ldArrowBlue)" />
      <text x="535" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Edge A → B (recorded)
      </text>

      {/* Edge B -> A */}
      <path d="M 595 120 C 550 148, 520 148, 477 120" fill="none" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="6 3" markerEnd="url(#ldArrowRed)" />
      <text x="535" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Edge B → A (CYCLE! Deadlock possible!)
      </text>

      <text x="535" y="180" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Caught immediately even if Path 1 &amp; Path 2 NEVER ran concurrently!
      </text>
    </svg>
  );
}

function CoherenceStormSvg() {
  return (
    <svg
      viewBox="0 0 820 148"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Cache-line RFO invalidation traffic on one shared 64-byte lock cache line across 4 cores comparing TAS constant RFO storm, TTAS unlock stampede, and Ticket O(N) unlock broadcast"
    >
      <defs>
        <marker id="csDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="csWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="csAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Panel 1: TAS */}
      <rect x="10" y="8" width="258" height="132" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="139" y="27" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">TAS: Continuous RFO Ping-Pong</text>
      <rect x="85" y="38" width="108" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="139" y="54" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">64B [lock=1]</text>
      {[34, 108, 182].map((x, idx) => (
        <g key={x}>
          <line x1={x + 28} y1="96" x2="139" y2="64" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#csDanger)" />
          <rect x={x} y="96" width="56" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x={x + 28} y="112" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">C{idx + 1} xchg</text>
        </g>
      ))}
      <text x="139" y="134" textAnchor="middle" fontSize="8.8" fill="var(--danger)">Every spin iteration steals M → saturates bus!</text>

      {/* Panel 2: TTAS */}
      <rect x="281" y="8" width="258" height="132" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="410" y="27" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">TTAS: Unlock Thundering Herd</text>
      <rect x="352" y="38" width="116" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="410" y="54" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">unlock: lock←0</text>
      {[305, 379, 453].map((x, idx) => (
        <g key={x}>
          <line x1={x + 28} y1="96" x2="410" y2="64" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#csWarn)" />
          <rect x={x} y="96" width="56" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x={x + 28} y="112" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">C{idx + 1} RFO!</text>
        </g>
      ))}
      <text x="410" y="134" textAnchor="middle" fontSize="8.8" fill="var(--warn)">Quiet while locked, then O(N²) stampede on unlock!</text>

      {/* Panel 3: Ticket */}
      <rect x="552" y="8" width="258" height="132" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="681" y="27" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">Ticket: O(N) Broadcast on head++</text>
      <rect x="615" y="38" width="132" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="681" y="54" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">64B [head++ | next]</text>
      {[576, 650, 724].map((x, idx) => (
        <g key={x}>
          <line x1="681" y1="62" x2={x + 28} y2="94" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#csAccent)" />
          <rect x={x} y="96" width="56" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x={x + 28} y="112" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">C{idx + 1} S→I</text>
        </g>
      ))}
      <text x="681" y="134" textAnchor="middle" fontSize="8.8" fill="var(--accent)">FIFO fair, yet ALL N cores invalidate on every unlock!</text>
    </svg>
  );
}

function McsQueueChainSvg() {
  return (
    <svg
      viewBox="0 0 820 132"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="MCS linked-list pointer chain showing global lock tail pointing to Node N2 while N0 points to N1 and N1 points to N2, each on its own private 64-byte cache line"
    >
      <defs>
        <marker id="mcsBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mcsOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="mcsPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Global lock->tail */}
      <rect x="14" y="14" width="126" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="77" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">lock-&gt;tail</text>
      <text x="77" y="49" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">points to &amp;N2</text>

      {/* Curved pointer lock->tail -> N2 */}
      <path d="M 140 24 C 320 2, 540 2, 680 34" fill="none" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="5 3" markerEnd="url(#mcsPurple)" />

      {/* Node N0 */}
      <rect x="164" y="38" width="180" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="254" y="57" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">N0 — Core 0 (HOLDER)</text>
      <text x="254" y="74" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">locked: 0 | next: &amp;N1</text>
      <text x="254" y="92" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Core 0 L1 line</text>
      <text x="254" y="106" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Unlock writes N1.locked←0</text>

      {/* Arrow N0 -> N1 */}
      <line x1="344" y1="74" x2="398" y2="74" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#mcsOk)" />
      <text x="371" y="65" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">O(1)</text>

      {/* Node N1 */}
      <rect x="400" y="38" width="180" height="78" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="490" y="57" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">N1 — Core 1 (Waiter 1)</text>
      <text x="490" y="74" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">locked: 1 | next: &amp;N2</text>
      <text x="490" y="92" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Core 1 L1 line</text>
      <text x="490" y="106" textAnchor="middle" fontSize="8.8" fill="var(--accent)">Spins locally (0 bus traffic)</text>

      {/* Arrow N1 -> N2 */}
      <line x1="580" y1="74" x2="624" y2="74" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mcsBlue)" />
      <text x="602" y="65" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">next</text>

      {/* Node N2 */}
      <rect x="626" y="38" width="180" height="78" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="716" y="57" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">N2 — Core 2 (Waiter 2)</text>
      <text x="716" y="74" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">locked: 1 | next: NULL</text>
      <text x="716" y="92" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Core 2 L1 line</text>
      <text x="716" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Untouched on unlock</text>
    </svg>
  );
}

function RagCycleCounterexampleSvg() {
  return (
    <svg
      viewBox="0 0 820 148"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Multi-instance Resource Allocation Graph counterexample showing a cycle P1 to R2 to P2 to R1 to P1 without deadlock because R1 has two instances and P3 releases the second instance"
    >
      <defs>
        <marker id="ragReq" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="ragHold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="796" height="132" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="27" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Multi-Instance RAG Counterexample: Cycle P1 → R2 → P2 → R1 → P1 Exists — Yet NO Deadlock!
      </text>

      {/* P1 */}
      <circle cx="135" cy="78" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="135" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">P1</text>

      {/* R1 (2 instances) */}
      <rect x="278" y="48" width="108" height="60" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="332" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">R1 (2 inst)</text>
      <circle cx="312" cy="88" r="7" fill="var(--ok)" />
      <circle cx="352" cy="88" r="7" fill="var(--ok)" />

      {/* P2 */}
      <circle cx="495" cy="78" r="24" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="495" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">P2</text>

      {/* R2 (1 instance) */}
      <rect x="615" y="48" width="96" height="60" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="663" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">R2 (1 inst)</text>
      <circle cx="663" cy="88" r="7" fill="var(--ok)" />

      {/* P3 (releases R1) */}
      <circle cx="242" cy="116" r="19" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="242" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">P3</text>

      {/* Assignment R1 -> P1 (top dot) */}
      <line x1="278" y1="68" x2="161" y2="74" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ragHold)" />
      {/* Assignment R1 -> P3 */}
      <line x1="308" y1="95" x2="262" y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ragHold)" />
      <text x="165" y="124" fontSize="8.8" fontWeight="700" fill="var(--ok)">P3 finishes &amp; frees R1 → unblocks P2!</text>

      {/* Request P2 -> R1 */}
      <line x1="471" y1="78" x2="389" y2="78" stroke="var(--warn)" strokeWidth="1.9" strokeDasharray="4 2" markerEnd="url(#ragReq)" />
      <text x="430" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">requests</text>

      {/* Assignment R2 -> P2 */}
      <line x1="615" y1="78" x2="521" y2="78" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ragHold)" />
      <text x="568" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">holds</text>

      {/* Request P1 -> R2 (arc across top) */}
      <path d="M 150 57 C 260 32, 540 32, 615 56" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#ragReq)" />
    </svg>
  );
}

function ExecutionContextsSvg() {
  const levels = [
    {
      y: 14,
      slot: 'qnodes[3]',
      name: 'Level 3: NMI (Non-Maskable Interrupt)',
      examples: 'Hardware error, perf NMI profiler, lockup watchdog',
      mask: 'UNMASKABLE (even cli cannot stop!)',
      sleep: 'NO',
      fill: 'var(--danger-soft)',
      stroke: 'var(--danger)',
      color: 'var(--danger)',
    },
    {
      y: 66,
      slot: 'qnodes[2]',
      name: 'Level 2: Hardirq / Top-Half (ISR)',
      examples: 'NIC packet arrival, NVMe completion, timer IRQ',
      mask: 'RFLAGS.IF = 0 (cli / spin_lock_irqsave)',
      sleep: 'NO',
      fill: 'var(--warn-soft)',
      stroke: 'var(--warn)',
      color: 'var(--warn)',
    },
    {
      y: 118,
      slot: 'qnodes[1]',
      name: 'Level 1: Softirq / Bottom-Half (BH)',
      examples: 'Deferred TCP/IP (NET_RX), RCU (Read-Copy-Update), timers',
      mask: 'local_bh_disable() / spin_lock_bh()',
      sleep: 'NO',
      fill: 'var(--accent-soft)',
      stroke: 'var(--accent-border)',
      color: 'var(--accent)',
    },
    {
      y: 170,
      slot: 'qnodes[0]',
      name: 'Level 0: Process / Task Context',
      examples: 'User threads running syscalls, kernel threads (kthreads)',
      mask: 'preempt_disable() / spin_lock()',
      sleep: 'YES (has task_struct)',
      fill: 'var(--ok-soft)',
      stroke: 'var(--ok-border)',
      color: 'var(--ok)',
    },
  ];
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux 4-level execution context hierarchy on a single CPU: Process context preempted by Softirq, preempted by Hardirq, preempted by NMI, mapping 1-to-1 to per-CPU qnodes[0..3]"
    >
      <defs>
        <marker id="ecUp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left preemption priority arrow */}
      <line x1="28" y1="205" x2="28" y2="26" stroke="var(--purple)" strokeWidth="2.4" markerEnd="url(#ecUp)" />
      <text x="16" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)" transform="rotate(-90 16 122)">
        Higher Preemption Priority
      </text>

      {levels.map((lvl) => (
        <g key={lvl.slot}>
          <rect x="46" y={lvl.y} width="760" height="44" rx="7" fill={lvl.fill} stroke={lvl.stroke} strokeWidth="1.5" />
          <rect x="56" y={lvl.y + 9} width="76" height="26" rx="5" fill="var(--bg-elevated)" stroke={lvl.stroke} />
          <text x="94" y={lvl.y + 26} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={lvl.color}>
            {lvl.slot}
          </text>
          <text x="146" y={lvl.y + 19} fontSize="11" fontWeight="700" fill={lvl.color}>
            {lvl.name}
          </text>
          <text x="146" y={lvl.y + 35} fontSize="9.2" fill="var(--text-secondary)">
            {lvl.examples}
          </text>
          <text x="645" y={lvl.y + 19} textAnchor="end" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
            Mask: {lvl.mask}
          </text>
          <rect x="660" y={lvl.y + 9} width="136" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="728" y={lvl.y + 26} textAnchor="middle" fontSize="9.2" fontWeight="700" fill={lvl.sleep.startsWith('YES') ? 'var(--ok)' : 'var(--danger)'}>
            May Sleep? {lvl.sleep}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const spinlocksAndIrqSafetyTopic: Topic = {
  id: 'spinlocks-and-irq-safety',
  number: '5.2',
  title: 'Spinlocks & Interrupt-Safe Locking',
  summary:
    'Why disabling interrupts fails on SMP, how TAS/TTAS/Ticket cache-line invalidation storms motivated MCS O(1) local-spin queues, and deep Linux internals: 32-bit qspinlock, IRQ-safe locking rules, and lockdep.',
  status: 'ready',
  sections: [
    {
      id: 'why-spinlocks-exist',
      number: '5.2.1',
      title: 'Spinlock Basics, SMP/Preemption Invariants & Deadlock Theory',
      depth: 'concept',
      summary:
        'How a spinlock implements mutual exclusion via atomic test-and-set busy-waiting, why SMP and preemption create fatal kernel hazards, and the four Coffman conditions behind deadlocks.',
      prerequisites: ['Topic 5.1 (Threads, Atomics & Memory Ordering)', 'Chapter 2 (Interrupts & Traps)'],
      terms: ['spinlock', 'test_and_set', 'xchg', 'busy-waiting', 'SMP', 'cli', 'local_irq_disable', 'preempt_disable', 'scheduling while atomic', 'self-deadlock', 'Coffman conditions', 'deadlock', 'circular wait', 'lock ordering'],
      slides: [
        {
          id: 'what-is-a-spinlock-tas',
          title: 'What Is a Spinlock? (From test_and_set to Mutual Exclusion)',
          subtitle: 'Combine a single hardware atomic swap (xchg) with a tight retry loop: the simplest lock in systems programming.',
          tag: 'Core Mechanism',
          takeaway: 'A spinlock achieves ultra-low-latency mutual exclusion via atomic xchg(&lock, 1), trading 100% CPU busy-waiting for zero context-switch overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SpinlockLoopSvg />
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Why It Works</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Unlike a plain <code>if (!L) L = 1;</code>, hardware <code>xchg(&amp;L, 1)</code> (<code>test_and_set</code>)
                    reads the old value and writes <code>1</code> atomically — guaranteeing <strong>at most one</strong>{' '}
                    thread gets <code>0</code> and enters!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Strength: Ultra-Low Latency</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Acquiring an uncontended spinlock takes <strong>~5–15 ns</strong> with zero kernel sleep queues,
                    zero context switches, and safe execution inside interrupt handlers.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Cost: 100% CPU While Waiting</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Every waiting core burns 100% CPU polling the lock. Great for nanoseconds-long critical sections;
                    disastrous if the holder is blocked on I/O or runs on the <em>same</em> core!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['spinlock', 'test_and_set', 'xchg', 'busy-waiting', 'critical section', 'mutual exclusion'],
          notes: (
            <>
              <p>
                Walk step-by-step through the spinlock cycle shown above starting from an unlocked state (<code>L = 0</code>):
              </p>
              <ol>
                <li>
                  <strong>Enter <code>spin_lock(&amp;L)</code>:</strong> The thread executes a single hardware atomic swap{' '}
                  <code>old = xchg(&amp;L, 1)</code>, which reads the old value and writes <code>1</code> as one
                  indivisible cache-line operation.
                </li>
                <li>
                  <strong>Contention check:</strong> If two cores execute <code>xchg(&amp;L, 1)</code> at the exact
                  same clock cycle, cache coherence strictly orders one first (observing <code>old == 0</code> and
                  flipping <code>L: 0 → 1</code> to enter the Critical Section) and the second immediately after
                  (observing <code>old == 1</code>).
                </li>
                <li>
                  <strong>Busy-wait loop (<code>old == 1</code>):</strong> Any losing core loops right on the CPU burning
                  100% cycles without sleeping until the holder finishes.
                </li>
                <li>
                  <strong>Exit <code>spin_unlock(&amp;L)</code>:</strong> The holder releases the lock via{' '}
                  <code>store_rel(&amp;L, 0)</code>, making all critical-section writes visible to the next core that
                  observes <code>old == 0</code>.
                </li>
              </ol>
              <p>
                To satisfy memory ordering on weakly ordered CPUs (ARM64, RISC-V), the acquire swap uses{' '}
                <strong>Acquire</strong> semantics and <code>spin_unlock()</code> uses a <strong>Release</strong> store
                (<code>smp_store_release(&amp;lock, 0)</code>) so all writes inside the critical section are visible to
                the next holder before the lock turns <code>0</code>.
              </p>
            </>
          ),
        },
        {
          id: 'cli-smp-and-preemption-deadlock',
          title: 'Two Fatal Kernel Mistakes: CLI-Only on SMP & Preemptible Spinning',
          subtitle: 'Before designing fast spinlocks, understand the exact two invariants every kernel spinlock must uphold.',
          tag: 'Core Invariants',
          fragments: 2,
          takeaway: 'On SMP, spinlocks synchronize across cores via atomics AND disable local preemption (plus IRQs if shared with interrupt handlers).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Why cli Alone Fails on SMP
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    On a 1990s single-CPU machine, <code>local_irq_disable()</code> (x86 <code>cli</code> = Clear
                    Interrupt Flag) stopped the timer and all Interrupt Service Routines (ISRs) — making the running
                    thread uninterruptible.
                  </p>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    On a multi-core Symmetric Multiprocessing (SMP) server, <code>cli</code> masks interrupts ONLY on{' '}
                    <strong>Core 0</strong>. <strong>Core 1</strong> keeps running right into the same shared kernel
                    list and corrupts it!
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Why Preemption While Spinning Deadlocks
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Suppose Thread A acquires spinlock <code>L</code> on Core 0, then gets preempted by higher-priority
                    Thread B on Core 0.
                  </p>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    Thread B tries to acquire <code>L</code> and spins at 100% CPU forever — Thread A can never get
                    Core 0 back to release <code>L</code>! Therefore, Linux <code>spin_lock()</code>{' '}
                    <strong>always calls <code>preempt_disable()</code></strong>.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Never Sleep Holding a Spinlock
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Inside a spinlock critical section, calling sleeping functions like{' '}
                    <code>kmalloc(GFP_KERNEL)</code> (may sleep to reclaim RAM; use non-sleeping{' '}
                    <code>GFP_ATOMIC</code> instead!), <code>copy_from_user()</code> (may page-fault!), or{' '}
                    <code>mutex_lock()</code> is forbidden.
                  </p>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    Linux immediately flags <code>BUG: scheduling while atomic</code>: sleeping while spinning cores
                    burn cycles wastes millions of CPU cycles and can deadlock the scheduler/reclaimer itself.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['local_irq_disable', 'preempt_disable', 'GFP_ATOMIC', 'scheduling while atomic', 'priority inversion'],
          notes: (
            <>
              <p>
                These three rules explain why kernel code uses two distinct lock families:
              </p>
              <ul>
                <li>
                  <strong>Spinlocks (<code>spinlock_t</code>):</strong> Non-sleeping, preemption-disabled, ultra-short
                  critical sections (nanoseconds to a few microseconds), usable inside interrupt handlers (where
                  there is no <code>task_struct</code> that can be put to sleep on a wait queue!).
                </li>
                <li>
                  <strong>Sleeping locks (<code>struct mutex</code>, <code>rw_semaphore</code>):</strong> Allowed only
                  in process context; holders may call blocking allocations or disk I/O (Topic 5.3).
                </li>
              </ul>
              <Callout kind="production" title="What About PREEMPT_RT (Real-Time Linux)?">
                In mainline Linux with <code>CONFIG_PREEMPT_RT</code> (merged into upstream Linux 6.12), standard{' '}
                <code>spinlock_t</code> is converted into a <strong>sleeping, priority-inheriting <code>rt_mutex</code></strong>{' '}
                (a mutex that temporarily boosts a low-priority holder’s priority when a high-priority thread blocks on
                it — detailed in Section 5.3.3) so real-time threads are never delayed by long kernel critical sections.
                Locks that truly must spin in atomic/IRQ/scheduler context use <code>raw_spinlock_t</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'deadlock-four-coffman-conditions',
          title: 'Deadlock Theory: The Four Coffman Conditions',
          subtitle: 'All four Coffman conditions are strictly NECESSARY (breaking one prevents deadlock); they are sufficient ONLY for single-instance resources.',
          tag: 'Formal Theory',
          fragments: 1,
          takeaway: 'Coffman’s four conditions are necessary for any deadlock and sufficient only for single-instance locks (Wait-For cycle); enforcing canonical lock order breaks Circular Wait.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AbbaDeadlockSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Four Necessary Conditions (Coffman, Elphick, &amp; Shoshani 1971)
                    </div>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li><strong>Mutual Exclusion:</strong> Each lock can be held by at most one thread at a time.</li>
                      <li><strong>Hold-and-Wait:</strong> A thread holds at least one lock while waiting to acquire another.</li>
                      <li><strong>No Preemption:</strong> Locks cannot be forcibly stripped from a holder; only the holder releases them.</li>
                      <li><strong>Circular Wait:</strong> A closed cycle exists (<code>T1 → B → T2 → A → T1</code>) where each thread waits for a lock held by the next.</li>
                    </ol>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How Production Systems Break Each Condition
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li><strong>Break Circular Wait (Primary!):</strong> Define a canonical total order on locks (e.g., by subsystem hierarchy or ascending pointer address <code>&amp;a &lt; &amp;b</code>).</li>
                      <li><strong>Break Hold-and-Wait:</strong> Acquire locks via <code>trylock()</code> — if acquiring <code>B</code> fails, release <code>A</code>, back off, and retry!</li>
                      <li><strong>Break Mutual Exclusion:</strong> Use lock-free atomics, Seqlocks, or RCU (Read-Copy-Update — lock-free reads, taught in Topic 5.4).</li>
                      <li><strong>Verify Automatically:</strong> Linux <code>lockdep</code> (Section 5.2.3) proves acyclicity at runtime!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Failure Mode</th>
                      <th>Deadlock</th>
                      <th>Livelock</th>
                      <th>Starvation</th>
                      <th>Lock Convoy</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 650 }}>Symptom &amp; Cause</td>
                      <td style={{ fontSize: '0.74rem' }}>Threads frozen forever in a cycle (0% progress)</td>
                      <td style={{ fontSize: '0.74rem' }}>Threads actively retry/yield in lockstep (100% CPU, 0% progress)</td>
                      <td style={{ fontSize: '0.74rem' }}>System progresses, but one thread never wins the lock (unfair)</td>
                      <td style={{ fontSize: '0.74rem' }}>Waiters repeatedly sleep/wake in lockstep behind a slow handoff</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          terms: ['Coffman conditions', 'mutual exclusion', 'hold-and-wait', 'no preemption', 'circular wait', 'AB-BA deadlock', 'canonical lock ordering', 'trylock'],
          notes: (
            <>
              <p>
                A concrete real-world example of canonical lock ordering is <strong>bank account transfer</strong>{' '}
                (<code>transfer(from, to, amount)</code>) or <strong>Linux VFS <code>rename(dir1, dir2)</code></strong>:
              </p>
              <ul>
                <li>
                  If Thread 1 runs <code>transfer(acctA, acctB)</code> and Thread 2 runs{' '}
                  <code>transfer(acctB, acctA)</code> concurrently, locking <code>from</code> then <code>to</code>{' '}
                  creates an instant <strong>AB-BA deadlock</strong>!
                </li>
                <li>
                  <strong>The 3-line fix:</strong> Compare addresses (or unique IDs) and always lock{' '}
                  <code>min(from, to)</code> first, then <code>max(from, to)</code>! Because every thread traverses
                  the lock graph strictly in ascending order, a cycle is mathematically impossible.
                </li>
                <li>
                  <strong>Watch out for livelock with <code>trylock</code> backoff:</strong> If both threads release
                  their first lock and retry in exact lockstep, they can spin forever without progressing
                  (<em>livelock</em>) unless randomized exponential backoff is added.
                </li>
              </ul>
              <Callout kind="invariant" title="Necessary vs. Sufficient Conditions (Single- vs. Multi-Instance)">
                Coffman’s four conditions are <strong>strictly necessary</strong>: eliminating any single condition
                guarantees deadlock freedom. However, for <strong>multi-instance resource classes</strong> (e.g., 2
                identical pool slots), a cycle is <strong>NOT sufficient</strong> for deadlock (next slide); they
                are necessary <em>and</em> sufficient only when every resource has <strong>single-instance</strong>{' '}
                multiplicity (Wait-For Graph cycle ⇔ deadlock).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'System Deadlocks',
              authors: 'E. G. Coffman, Jr., M. J. Elphick, & A. Shoshani',
              venue: 'ACM Computing Surveys',
              year: 1971,
            },
          ],
        },
        {
          id: 'rag-multi-instance-and-bankers',
          title: 'Resource Allocation Graphs (RAGs) & Dijkstra’s Banker’s Algorithm',
          subtitle: 'Why a multi-instance RAG cycle does not prove deadlock — and how Banker’s safety check avoids unsafe states before granting resources.',
          tag: 'Formal Avoidance',
          fragments: 1,
          takeaway: 'In multi-instance RAGs, a cycle is necessary but not sufficient (deadlock requires an unshrinkable knot); Banker’s Algorithm grants requests only if a safe completion sequence remains.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <RagCycleCounterexampleSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      RAGs vs. Wait-For Graphs (Multi-Instance Theory)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <li><strong>Single-instance resources:</strong> Collapse resource nodes into a <em>Wait-For Graph</em> (<span className="mono">P_i → P_j</span>); cycle ⇔ deadlock.</li>
                      <li><strong>Multi-instance resources:</strong> A cycle is <em>necessary, not sufficient</em> — deadlock requires an unshrinkable <strong>knot</strong> (detected via graph reduction / availability simulation).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Dijkstra’s Banker’s Algorithm (Deadlock Avoidance)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <li>Track <span className="mono">Need = Max − Allocation</span> and <span className="mono">Work = Available</span>; grant a request only if a <strong>safe sequence</strong> finishes all tasks (<span className="mono">Need_i ≤ Work</span>, then <span className="mono">Work += Alloc_i</span>).</li>
                      <li><strong>Safe ⇒ deadlock-free;</strong> <strong>Unsafe ≠ deadlocked</strong> (merely lacks a guarantee if all tasks demand <code>Max</code> at once).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Resource Allocation Graph', 'Wait-For Graph', 'knot', 'Banker’s Algorithm', 'safe state', 'unsafe state'],
          notes: (
            <>
              <p>
                <strong>Why kernels mostly avoid Banker’s Algorithm in practice:</strong> Dijkstra’s Banker’s
                Algorithm (1965) requires every process to declare its worst-case <code>Max</code> resource claims
                up front and runs an <span className="mono">O(m · n²)</span> safety check on every allocation.
                General-purpose OSes cannot predict arbitrary dynamic <code>malloc()</code> or file-lock needs in
                advance, so they use <strong>prevention</strong> (lock ordering) + <strong>runtime detection</strong>{' '}
                (<code>lockdep</code>) instead — while admission controllers in cluster schedulers and GPU quotas
                use Banker-style reservations!
              </p>
            </>
          ),
          references: [
            {
              label: 'Cooperating Sequential Processes (Banker’s Algorithm)',
              authors: 'Edsger W. Dijkstra',
              venue: 'EWD-123, TU Eindhoven',
              year: 1965,
            },
            {
              label: 'Some Deadlock Properties of Computer Systems',
              authors: 'Richard C. Holt',
              venue: 'ACM Computing Surveys',
              year: 1972,
              note: 'Formalizes multi-instance RAG reduction and knot conditions.',
            },
          ],
        },
      ],
    },
    {
      id: 'spinlock-evolution-tas-to-mcs',
      number: '5.2.2',
      title: 'Cache-Line Storms to O(1) Queues: TAS → TTAS → Ticket → MCS',
      depth: 'mechanism',
      summary:
        'How MESI cache-coherence traffic destroys naive spinlocks at 32–128 cores, why FIFO Ticket locks still suffer O(N) unlock storms, and how MCS queues achieve O(1) interconnect traffic per handoff.',
      prerequisites: ['Section 5.1.2 (Hardware Atomics & MESI)', 'Section 5.2.1 (Why Spinlocks Exist)'],
      terms: ['TAS', 'TTAS', 'MESI invalidation storm', 'RFO', 'Ticket lock', 'MCS lock', 'local spinning', 'O(1) handoff'],
      slides: [
        {
          id: 'tas-ttas-ticket-storms',
          title: 'TAS, TTAS & Ticket Locks: Coherence Storms Under Contention',
          subtitle: 'Under MESI cache coherence, every atomic write broadcasts a Read-For-Ownership (RFO) invalidation across peer cores caching that 64-byte line.',
          tag: 'Cache-Coherence Cost',
          fragments: 2,
          takeaway: 'Even FIFO Ticket locks force all N waiting cores to poll one shared cache line — causing an O(N) coherence invalidation burst on every unlock.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CoherenceStormSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Test-and-Set (TAS)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.4rem' }}>
                      while (xchg(&amp;lock, 1) == 1) ;
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Every iteration issues an <strong>atomic write</strong> (RFO), stealing MESI <strong>Modified</strong>{' '}
                      ownership even while locked! Saturates the multi-socket interconnect (Intel UPI [Ultra Path Interconnect] / AMD Infinity
                      Fabric) and starves the actual holder trying to unlock.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Test-and-Test-and-Set (TTAS)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.4rem' }}>
                      while (READ_ONCE(lock) ||<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;xchg(&amp;lock, 1)) cpu_relax();
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Waiters spin quietly in MESI <strong>Shared</strong> state while locked. <em>Problem:</em> on
                      unlock, all <em>N</em> waiters miss L1 simultaneously and stampede with <em>N</em>{' '}
                      <code>xchg</code> RFOs (<strong>O(N²) total traffic</strong> +{' '}
                      <strong>NUMA (Non-Uniform Memory Access) starvation</strong>, where local-socket cores keep beating
                      remote-socket cores!).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Ticket Lock (Linux 2.6.25–4.1)
                    </div>
                    <div className="mono" style={{ background: 'var(--bg-code)', padding: '0.35rem 0.5rem', borderRadius: 5, fontSize: '0.73rem', marginBottom: '0.4rem' }}>
                      my = atomic_fetch_inc(&amp;next);<br />
                      while (READ_ONCE(head) != my) ;
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Guarantees strict <strong>FIFO fairness</strong> (zero starvation). <em>Remaining flaw:</em> all{' '}
                      <em>N</em> cores still poll the single <code>head</code> cache line, so every{' '}
                      <code>head++</code> invalidates all <em>N</em> caches — <strong>O(N) invalidations/handoff</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['TAS', 'TTAS', 'RFO', 'UPI', 'Infinity Fabric', 'Ticket lock', 'thundering herd', 'NUMA starvation'],
          notes: (
            <>
              <p>
                Notice how each design removes one flaw only to expose the next hardware bottleneck on multi-socket
                servers connected via <strong>Intel UPI (Ultra Path Interconnect)</strong> or{' '}
                <strong>AMD Infinity Fabric</strong> (where crossing sockets costs ~150–300 ns vs. ~15 ns within one
                socket):
              </p>
              <ul>
                <li>
                  <strong>TAS:</strong> Generates continuous RFO invalidation storms even while the lock is held.
                </li>
                <li>
                  <strong>TTAS:</strong> Quiet while locked, but unfair: when the holder on Socket 0 unlocks, another
                  core on Socket 0 wins the cache line in ~15 ns while a waiting core on Socket 1 takes ~150 ns —
                  causing <strong>NUMA starvation</strong> where Socket 1 waits indefinitely!
                </li>
                <li>
                  <strong>Ticket Lock:</strong> Fixes fairness with FIFO tickets, yet because every waiter polls the
                  exact same 64-byte cache line containing <code>head</code>, every unlock broadcasts an invalidation to
                  all <em>N</em> waiting cores.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'multicore-collapse-and-cpu-relax',
          title: 'Multi-Core Collapse Benchmark & Why PAUSE / cpu_relax() Matters',
          subtitle: 'Non-scalable O(N) spinlocks do not merely plateau at 48–64 cores — they suffer catastrophic throughput collapse.',
          tag: 'Benchmarks & Silicon',
          takeaway: 'Always emit cpu_relax() (PAUSE/YIELD) inside spin loops to avoid 100-cycle pipeline flushes — and use O(1) local-spin queues to prevent collapse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Coherence Interconnect Transactions per Lock Handoff (N = 64 Contending Cores)"
                defaultScale="log"
                items={[
                  { label: 'TAS Spinlock', sublabel: 'Continuous RFO storm during entire hold', value: 4096, displayValue: 'O(N·T) ~4,000+ RFOs', tone: 'danger' },
                  { label: 'TTAS Spinlock', sublabel: 'Thundering herd of N RFOs on unlock', value: 2048, displayValue: 'O(N²) ~2,000 msgs', tone: 'warn' },
                  { label: 'Ticket Spinlock', sublabel: 'FIFO fair, but broadcasts unlock to all N', value: 64, displayValue: 'O(N) = 64 invalidations', tone: 'accent' },
                  { label: 'MCS / Linux qspinlock (Queued Spinlock)', sublabel: 'Each waiter spins on its own private cache line', value: 2, displayValue: 'O(1) = 1–2 cache transfers', tone: 'ok' },
                ]}
              />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why cpu_relax() (x86 PAUSE / ARM64 YIELD &amp; WFE) Is Mandatory
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Without <code>PAUSE</code>, out-of-order CPUs speculatively issue dozens of back-to-back loads of{' '}
                    <code>lock</code>; when the holder unlocks, a memory-order violation triggers a{' '}
                    <strong>~100+ cycle pipeline flush</strong>! <code>PAUSE</code> / ARM64 <code>YIELD</code> (or{' '}
                    <code>WFE</code> = Wait-For-Event) also yields execution slots to the sibling{' '}
                    <strong>SMT hyperthread</strong> (Simultaneous Multithreading) and cuts power draw.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Boyd-Wickizer et al. (USENIX ATC 2012): Lock Collapse
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    On 48-core servers, Linux’s Ticket spinlock experienced a positive-feedback{' '}
                    <strong>throughput collapse</strong>: as more cores queued, the O(N) coherence storm on every{' '}
                    <code>head++</code> delayed the <em>next holder</em> from acquiring the cache line, lengthening
                    effective hold time and driving system throughput toward zero!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['cpu_relax', 'PAUSE', 'YIELD', 'WFE', 'SMT hyperthread', 'lock collapse', 'Boyd-Wickizer'],
          notes: (
            <>
              <p>
                On Intel Skylake and newer CPUs, the <code>PAUSE</code> instruction latency was increased from ~10
                cycles to ~140 cycles specifically to reduce memory-bus polling pressure and give sibling SMT threads
                (two logical CPUs sharing one physical core’s execution units) more throughput. On ARM64,{' '}
                <code>WFE</code> (Wait-For-Event) can even put the spinning core into a low-power wait until a peer’s
                unlock write clears the cache-line reservation monitor and wakes it automatically!
              </p>
              <p>
                Boyd-Wickizer et al. (USENIX ATC 2012, <em>Non-scalable locks are dangerous</em>) proved that{' '}
                <code>PAUSE</code> alone cannot rescue an O(N) broadcast lock at 48–128 cores — fixing collapse
                requires giving each waiter its <strong>own private cache line</strong> to spin on (MCS queues, next
                slide!).
              </p>
            </>
          ),
          references: [
            {
              label: 'Non-scalable locks are dangerous',
              authors: 'Silas Boyd-Wickizer, M. Frans Kaashoek, Robert Morris, & Nickolai Zeldovich',
              venue: 'USENIX ATC',
              year: 2012,
            },
          ],
        },
        {
          id: 'mcs-local-spin-queue',
          title: 'Mellor-Crummey & Scott (MCS, TOCS 1991): O(1) Local-Spin Queue Lock',
          subtitle: 'Eliminate broadcast invalidations completely by giving every waiting core its own cache-line-aligned queue node to spin on.',
          tag: 'Scalable Algorithm',
          takeaway: 'In MCS, each waiter spins on its own private node->locked cache line (0 bus traffic); unlock notifies ONLY the immediate successor in O(1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <McsQueueChainSvg />
              <SequenceDiagram
                title="MCS Queue Lock Acquisition & O(1) Targeted Handoff (Core 0 → Core 1 → Core 2)"
                actors={[
                  { id: 'c0', label: 'Core 0 (Holder)', sublabel: 'Node N0' },
                  { id: 'tail', label: 'Global lock->tail', sublabel: 'Single Atomic Ptr' },
                  { id: 'c1', label: 'Core 1 (Waiter 1)', sublabel: 'Private Node N1' },
                  { id: 'c2', label: 'Core 2 (Waiter 2)', sublabel: 'Private Node N2' },
                ]}
                steps={[
                  {
                    from: 'c0',
                    to: 'tail',
                    label: 'xchg(&lock->tail, &N0) → returns NULL',
                    detail:
                      'Core 0 swaps N0 into lock->tail; NULL means the queue was empty so Core 0 takes ownership immediately.',
                    cost: '1 XCHG',
                  },
                  {
                    from: 'c1',
                    to: 'tail',
                    label: 'xchg(&lock->tail, &N1) → returns &N0',
                    detail:
                      'Core 1 prepares N1={next:NULL, locked:1} on its cache line and swaps &N1 into tail behind N0.',
                    cost: '1 XCHG',
                  },
                  {
                    from: 'c1',
                    to: 'c0',
                    label: 'WRITE_ONCE(N0.next, &N1); spin on N1.locked',
                    detail:
                      'Core 1 links behind N0 and spins strictly on its own local N1.locked in L1 cache.',
                    cost: '0 bus traffic',
                  },
                  {
                    from: 'c2',
                    to: 'tail',
                    label: 'xchg(&lock->tail, &N2) → &N1; links N1.next=&N2',
                    detail:
                      'Core 2 appends N2 behind Core 1 and spins privately on N2.locked.',
                    cost: '0 bus traffic',
                  },
                  {
                    from: 'c0',
                    to: 'c1',
                    label: 'Unlock: smp_store_release(&N1.locked, 0)',
                    detail:
                      'Core 0 writes ONLY N1.locked — waking Core 1 while Core 2’s cache stays untouched (O(1)).',
                    kind: 'return',
                    cost: 'O(1) handoff',
                  },
                ]}
              />
            </div>
          ),
          terms: ['MCS lock', 'Mellor-Crummey and Scott', 'local spinning', 'FIFO queue', 'lock->tail', 'O(1) handoff'],
          notes: (
            <>
              <p>
                Notice the subtle corner case during <strong>MCS unlock</strong> when <code>my_node-&gt;next == NULL</code>:
                either there really are no waiters, OR a new waiter (Core 1) has just completed{' '}
                <code>xchg(&amp;lock-&gt;tail, &amp;N1)</code> but has not yet executed{' '}
                <code>N0.next = &amp;N1</code>!
              </p>
              <p>
                MCS handles this cleanly with one <code>cmpxchg(&amp;lock-&gt;tail, &amp;N0, NULL)</code>:
              </p>
              <ul>
                <li>
                  If the CAS succeeds, the queue is genuinely empty and the lock is now unlocked.
                </li>
                <li>
                  If the CAS fails, a successor has already claimed the tail; Core 0 simply spins briefly until{' '}
                  <code>READ_ONCE(N0.next) != NULL</code>, then passes ownership directly to <code>N0.next</code>!
                </li>
              </ul>
              <Callout kind="invariant" title="Why Raw MCS Could Not Directly Replace Linux spinlock_t">
                MCS solved scalability completely, yet Linux could not drop it straight into <code>spinlock_t</code>{' '}
                for two practical reasons: (1) an MCS lock holds an 8-byte pointer, doubling <code>spinlock_t</code>{' '}
                from 4 bytes to 8 bytes inside millions of <code>struct page</code>, <code>struct dentry</code>, and{' '}
                <code>struct inode</code> objects; and (2) standard <code>spin_lock(lock)</code> /{' '}
                <code>spin_unlock(lock)</code> APIs do not pass a caller-allocated <code>mcs_node</code> parameter.
                Solving both constraints inside 32 bits gave birth to Linux <strong><code>qspinlock</code></strong>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Algorithms for Scalable Synchronization on Shared-Memory Multiprocessors',
              authors: 'John M. Mellor-Crummey & Michael L. Scott',
              venue: 'ACM Transactions on Computer Systems (TOCS)',
              year: 1991,
            },
          ],
        },
      ],
    },
    {
      id: 'qspinlock-irq-and-lockdep',
      number: '5.2.3',
      title: 'Execution Contexts, Linux qspinlock, IRQ-Safe Locking & lockdep',
      depth: 'internals',
      summary:
        'Linux’s 4-level execution hierarchy (Process, Softirq, Hardirq, NMI), how qspinlock packs an MCS queue into 32 bits with per-CPU qnodes[4] and PV-qspinlock, the IRQ-safety locking matrix, and lockdep runtime cycle detection.',
      prerequisites: ['Section 5.2.2 (MCS Local-Spin Queues)'],
      terms: ['execution contexts', 'Process context', 'Softirq', 'Hardirq', 'NMI', 'RFLAGS.IF', 'qspinlock', 'pending bit', 'tail_idx', 'tail_cpu', 'qnodes', 'PV-qspinlock', 'spin_lock_irqsave', 'spin_lock_bh', 'lockdep', 'lock class'],
      slides: [
        {
          id: 'linux-execution-contexts-hierarchy',
          title: 'Linux Execution Contexts: Process, Softirq (BH), Hardirq & NMI',
          subtitle: 'Before unpacking qspinlock’s 4-slot qnodes[4] or IRQ-safe spinlocks, understand the four nested execution levels that can preempt a single CPU core.',
          tag: 'Kernel Foundations',
          takeaway: 'Higher interrupt levels asynchronously preempt lower ones on the same CPU and CANNOT sleep — yielding at most 4 nested spinlocks per core (qnodes[4]).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ExecutionContextsSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Interrupt Contexts (Softirq / Hardirq / NMI) Cannot Sleep
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    An interrupt handler has <strong>no owning <code>task_struct</code></strong> — it borrows the
                    interrupted CPU and stack of whichever innocent process happened to be running! Calling{' '}
                    <code>schedule()</code> or <code>mutex_lock()</code> inside an IRQ would deschedule an unrelated
                    task and crash the kernel (<code>BUG: scheduling while atomic</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Top-Half (Hardirq) vs. Bottom-Half (Softirq) &amp; RFLAGS.IF
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Hardware interrupts (<strong>Top-Half</strong>) do minimal urgent work (ack device, queue packet)
                    with local interrupts off (x86 <code>RFLAGS.IF = 0</code> via <code>cli</code>; re-enabled by{' '}
                    <code>sti</code>), deferring heavy work (TCP/IP) to a <strong>Bottom-Half (Softirq)</strong> that
                    runs with Hardirqs enabled! (Interrupt hardware is covered in full in Chapter 7.)
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['Process context', 'Softirq', 'Bottom Half', 'Hardirq', 'Top Half', 'NMI', 'RFLAGS.IF', 'cli', 'sti', 'local_bh_disable', 'qnodes[4]'],
          notes: (
            <>
              <p>
                This 4-level preemption stack on a single CPU directly explains <strong>two</strong> core Linux locking
                mechanisms coming up on the next two slides:
              </p>
              <ol>
                <li>
                  <strong>Why <code>qspinlock</code> allocates exactly 4 per-CPU MCS nodes (<code>qnodes[4]</code>):</strong>{' '}
                  A Process thread spinning on Lock A can be preempted by a Softirq spinning on Lock B, which can be
                  preempted by a Hardirq spinning on Lock C, which can be preempted by an NMI spinning on Lock D — at
                  most <strong>4 concurrent spinlock waits on one CPU</strong>!
                </li>
                <li>
                  <strong>Why <code>spin_lock_bh()</code> and <code>spin_lock_irqsave()</code> exist:</strong> Because a
                  Softirq or Hardirq can preempt a Process thread <em>on the exact same CPU</em>, holding a lock shared
                  with an interrupt handler without masking that interrupt level guarantees instant same-CPU
                  self-deadlock!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'linux-qspinlock-bitfield',
          title: 'Linux 32-Bit qspinlock: MCS Scalability Inside Four Bytes',
          subtitle: 'Click any bit range in struct qspinlock (Queued Spinlock — atomic_t val) to inspect how Linux encodes locked state, 1-waiter pending fast path, and a per-CPU MCS tail pointer.',
          tag: 'Kernel Bitfield',
          takeaway: 'qspinlock packs locked[7:0], pending[8], tail_idx[17:16], and tail_cpu[31:18] into 32 bits — using per-CPU qnodes[4] instead of 64-bit pointers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <BitField
                title="Linux struct qspinlock (val: 32-bit atomic_t, CONFIG_NR_CPUS < 16384)"
                wordWidthLabel="32-bit qspinlock"
                defaultSelectedId="pending"
                segments={[
                  {
                    id: 'tail_cpu',
                    bits: '31:18',
                    name: 'tail_cpu',
                    value: 'cpu + 1',
                    widthWeight: 3.1,
                    tone: 'purple',
                    description:
                      '14-bit CPU index (+1 so 0 means empty queue) identifying which CPU owns the tail MCS node. Supports up to 16,383 CPUs! (For CONFIG_NR_CPUS >= 16384, pending shrinks to 1 bit and tail_cpu expands to 21 bits [31:11].)',
                    hardwareEffect: 'Replaces a 64-bit pointer with a 14-bit index into per-CPU qnodes[] — keeping spinlock_t at 4 bytes!',
                  },
                  {
                    id: 'tail_idx',
                    bits: '17:16',
                    name: 'tail_idx',
                    value: '0..3',
                    widthWeight: 1.1,
                    tone: 'teal',
                    description:
                      '2-bit nesting depth index into this CPU’s private 4-element per-CPU array DEFINE_PER_CPU(struct qnode[4]). One slot each for: (0) Task, (1) Softirq, (2) Hardirq, (3) NMI!',
                    hardwareEffect: 'A CPU can spin on at most one lock per execution nesting level simultaneously.',
                  },
                  {
                    id: 'pad',
                    bits: '15:9',
                    name: '0 (pad)',
                    value: '0',
                    widthWeight: 1.0,
                    tone: 'default',
                    description:
                      '7 zero bits aligning pending to its own byte [15:8] so x86/ARM64 can update locked [7:0] and pending [15:8] independently with byte/16-bit operations without corrupting tail.',
                  },
                  {
                    id: 'pending',
                    bits: '8',
                    name: 'pending',
                    value: '0/1',
                    widthWeight: 1.0,
                    tone: 'warn',
                    description:
                      'Optimistic 1-waiter fast path! When only ONE thread contends on a held lock (the 99% contention case), it sets pending=1 and spins directly on locked[7:0] — completely avoiding touching the per-CPU MCS qnode cache line!',
                    hardwareEffect: 'Eliminates an extra cache miss for 2-CPU contention; 3rd contender falls back to MCS queue.',
                  },
                  {
                    id: 'locked',
                    bits: '7:0',
                    name: 'locked',
                    value: '0x00/0x01',
                    widthWeight: 1.3,
                    tone: 'ok',
                    description:
                      'Locked byte (0 = unlocked, 1 = held). Giving locked its own full byte lets spin_unlock() execute a single non-atomic smp_store_release(&lock->locked, 0) without any LOCK prefix or touching tail!',
                    hardwareEffect: 'Fast-path lock: cmpxchg(0 → 1). Unlock: plain byte store (MOV on x86, STLRB on ARM64)!',
                  },
                ]}
              />

              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Path 1: Uncontended (0 → 1)</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Single <code>cmpxchg(0, 1)</code> acquires lock; unlock is a single release byte store{' '}
                    <code>locked = 0</code>. Zero queue overhead.
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Path 2: Pending (1 Waiter)</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    2nd core sets <code>pending=1</code>, spins on <code>locked</code>, then atomically flips{' '}
                    <code>(pending=0, locked=1)</code> — saves touching a second cache line!
                  </div>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Path 3: Queued MCS (2+ Waiters)</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    3rd+ core claims <code>per_cpu(qnodes)[idx]</code>, encodes <code>(tail_cpu, tail_idx)</code>,
                    and spins locally in O(1). Head of queue waits for <code>locked==0 &amp;&amp; pending==0</code>.
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['qspinlock', 'locked byte', 'pending bit', 'qnodes[4]', 'PV-qspinlock', 'lock-holder preemption', 'vCPU'],
          notes: (
            <>
              <p>
                Authored by Waiman Long and Peter Zijlstra and merged into Linux 4.2 (2015), <strong><code>qspinlock</code></strong>{' '}
                is a masterclass in systems engineering: it delivers MCS O(1) multi-socket scalability while keeping{' '}
                <code>sizeof(spinlock_t) == 4 bytes</code> and preserving uncontended / 2-way fast paths.
              </p>
              <Callout kind="production" title="Paravirtualized PV-qspinlock for Virtual Machines (KVM / Xen / Hyper-V)">
                In a virtualized cloud VM with overcommitted physical CPUs, spinlocks suffer from{' '}
                <strong>Lock-Holder Preemption (LHP)</strong>: the hypervisor may deschedule vCPU 0 while it holds a
                spinlock, causing vCPU 1..15 to burn their entire time slices spinning uselessly! With{' '}
                <code>CONFIG_PARAVIRT_SPINLOCKS</code> (<strong>PV-qspinlock</strong>), after spinning for a short
                threshold (<code>_Q_SPIN_THRESHOLD</code>), a queued vCPU transitions its MCS node to halted state
                and invokes a <strong>hypercall (<code>pv_wait</code>)</strong> to yield its physical CPU back to the
                hypervisor. When vCPU 0 unlocks, it sees the successor is halted and issues a{' '}
                <strong><code>pv_kick()</code></strong> hypercall to wake it immediately!
              </Callout>
              <Callout kind="production" title="Kubernetes & cgroup CPU Throttling: The Container Analogue of VM LHP">
                Never use pure user-space spinlocks (<code>pthread_spin_lock</code>, custom atomic spin loops) inside
                Kubernetes pods with CPU <code>limits</code> (cgroup v2 <code>cpu.max</code>)! When a pod exhausts its
                100 ms CFS/EEVDF quota, the kernel can throttle Thread A <em>while it holds a user-space spinlock</em>{' '}
                for the rest of the quota period — meanwhile sibling threads (or an overly aggressive adaptive mutex)
                burn the pod’s remaining CPU quota spinning uselessly, triggering a cascading tail-latency death spiral!
                Prefer standard sleeping mutexes/futexes (Topic 5.3) or remove tight CPU limits on latency-critical
                spin-heavy workloads.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Source: kernel/locking/qspinlock.c & kernel/locking/qspinlock_paravirt.h',
              authors: 'Waiman Long & Peter Zijlstra',
              year: 2015,
              note: 'Production 32-bit queued spinlock and paravirtualized VM halt/kick extension.',
            },
          ],
        },
        {
          id: 'irq-safe-locking-matrix',
          title: 'Interrupt-Safe Locking Matrix: Choosing the Exact spin_lock Variant',
          subtitle: 'If an interrupt handler acquires a lock that process context also uses, a plain spin_lock() on the same CPU causes instant self-deadlock!',
          tag: 'Concurrency Safety',
          fragments: 2,
          takeaway: 'Disable every asynchronous execution context (Bottom Half or Hard IRQ) that can preempt your holder and acquire the same lock.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div style={{ overflowX: 'auto' }}>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Contexts Sharing the Lock</th>
                        <th>Process Context Uses</th>
                        <th>Softirq / BH Uses</th>
                        <th>Hardirq Handler Uses</th>
                        <th>Why?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 650 }}>Process + Process only</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>spin_lock()</td>
                        <td style={{ color: 'var(--text-faint)' }}>N/A</td>
                        <td style={{ color: 'var(--text-faint)' }}>N/A</td>
                        <td style={{ fontSize: '0.78rem' }}>Disables local preemption; IRQs never touch this lock.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 650 }}>Process + Softirq (BH)</td>
                        <td className="mono" style={{ color: 'var(--accent)' }}>spin_lock_bh()</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>spin_lock()</td>
                        <td style={{ color: 'var(--text-faint)' }}>N/A</td>
                        <td style={{ fontSize: '0.78rem' }}>Masks local softirqs so BH cannot preempt process holder on same CPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 650 }}>Process + Hardirq</td>
                        <td className="mono" style={{ color: 'var(--warn)', fontWeight: 700 }}>spin_lock_irqsave()</td>
                        <td className="mono" style={{ color: 'var(--warn)' }}>spin_lock_irqsave()</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>spin_lock()</td>
                        <td style={{ fontSize: '0.78rem' }}>Masks local hard IRQs (RFLAGS.IF=0) so ISR cannot interrupt holder &amp; self-deadlock!</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 650 }}>Hardirq + Hardirq (nested/shared)</td>
                        <td style={{ color: 'var(--text-faint)' }}>N/A</td>
                        <td style={{ color: 'var(--text-faint)' }}>N/A</td>
                        <td className="mono" style={{ color: 'var(--warn)' }}>spin_lock_irqsave()</td>
                        <td style={{ fontSize: '0.78rem' }}>Preserves prior IRQ state safely across helper functions called from any context.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why spin_lock_irq() Is Dangerous in Helpers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <code>spin_unlock_irq()</code> <strong>unconditionally enables IRQs</strong> (<code>sti</code>).
                      If a caller already had IRQs disabled before calling your helper function,{' '}
                      <code>spin_unlock_irq()</code> silently re-enables interrupts prematurely and breaks the caller’s
                      atomicity!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why spin_lock_irqsave(&amp;lock, flags) Is Safe
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Saves the current CPU’s <code>RFLAGS</code> register onto the local stack variable{' '}
                      <code>unsigned long flags</code>, clears <code>IF</code>, acquires the lock, and restores the exact
                      previous <code>IF</code> state on <code>spin_unlock_irqrestore(&amp;lock, flags)</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['spin_lock_irqsave', 'spin_lock_irq', 'spin_lock_bh', 'softirq', 'hardirq', 'RFLAGS.IF', 'self-deadlock'],
          notes: (
            <>
              <p>
                Walk cleanly down each row of the multi-context matrix by asking: <em>“Which asynchronous handler could
                interrupt my core while I hold this lock and try to grab the exact same lock?”</em>
              </p>
              <ul>
                <li>
                  <strong>Process + Process only → <code>spin_lock()</code>:</strong> Only another task (on another
                  core or via preemption on this core) touches the lock. Disabling local preemption prevents same-CPU
                  preemption deadlock while leaving interrupts fast.
                </li>
                <li>
                  <strong>Process + Softirq (Bottom Half) → <code>spin_lock_bh()</code>:</strong> Process context masks
                  local softirqs (<code>local_bh_disable()</code>) so a deferred network/timer softirq cannot preempt
                  the process holder on the same CPU; inside the softirq itself, plain <code>spin_lock()</code> suffices
                  because softirqs never preempt other softirqs on the same CPU.
                </li>
                <li>
                  <strong>Process / Softirq + Hardirq → <code>spin_lock_irqsave(&amp;lock, flags)</code>:</strong>{' '}
                  Hardware IRQs preempt both process and softirq contexts! Consider the exact <strong>IRQ
                  self-deadlock</strong>: (1) Process thread on Core 0 calls plain <code>spin_lock(&amp;dev-&gt;lock)</code>{' '}
                  (IRQs stay enabled); (2) mid-critical-section, the NIC raises a hardware IRQ on Core 0; (3) Core 0
                  jumps to the NIC ISR; (4) the ISR calls <code>spin_lock(&amp;dev-&gt;lock)</code> and spins forever
                  waiting for Core 0’s interrupted thread to unlock — which can NEVER resume until the ISR returns!
                </li>
                <li>
                  <strong>Hardirq + Hardirq (or shared helper functions) → <code>spin_lock_irqsave()</code>:</strong>{' '}
                  Since Linux 2.6.35, hardirq handlers already execute with local IRQs disabled so plain{' '}
                  <code>spin_lock()</code> works inside a top-level ISR, yet any shared helper callable from both
                  process and IRQ context must use <code>spin_lock_irqsave()</code> rather than{' '}
                  <code>spin_lock_irq()</code> so it restores the caller’s exact prior <code>RFLAGS.IF</code> state.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'lockdep-cycle-detection',
          title: 'Linux lockdep: Proving Deadlock Freedom Before a Deadlock Ever Happens',
          subtitle: 'Waiting for two threads to actually hit an AB-BA race in testing can take years. lockdep mathematically catches lock-order inversions on the very first run.',
          tag: 'Verification Internals',
          takeaway: 'lockdep tracks a directed graph of lock CLASSES (not instances) + IRQ usage bitmasks, flagging any cycle or IRQ-inversion immediately.',
          visual: <LockdepCycleSvg />,
          terms: ['lockdep', 'lock class', 'AB-BA deadlock', 'IRQ inversion', 'HARDIRQ-ON-W', 'IN-HARDIRQ-W', 'CONFIG_PROVE_LOCKING'],
          notes: (
            <>
              <p>
                Implemented by Ingo Molnar and Arjan van de Ven (Linux 2.6.18), <strong><code>lockdep</code></strong>{' '}
                (<code>CONFIG_PROVE_LOCKING</code>) is one of the highest-leverage concurrency tools ever built into an
                OS kernel. Three design insights make it practical:
              </p>
              <ol>
                <li>
                  <strong>Lock classes, not lock instances:</strong> A server may have 10 million{' '}
                  <code>struct inode</code> instances. Tracking every individual lock would explode memory. Instead,
                  each <code>spin_lock_init()</code> site gets a static <strong>lock class key</strong> (so all{' '}
                  <code>inode-&gt;i_lock</code> instances share one graph vertex!).
                </li>
                <li>
                  <strong>Chain hashing for O(1) fast path:</strong> Every task maintains a stack of currently held
                  locks and an incremental 64-bit hash (<code>curr_chain_key</code>). If a lock-acquisition chain has
                  already been validated and cached in the global chain hash table, <code>lockdep</code> skips graph
                  traversal completely!
                </li>
                <li>
                  <strong>IRQ-safety inversion detection:</strong> Each lock class tracks 4 state bits per IRQ context
                  (e.g., <code>IN-HARDIRQ-W</code>: taken inside a hardirq handler; <code>HARDIRQ-ON-W</code>: taken
                  with hardirqs enabled!). The instant any path holds class <code>L</code> with IRQs enabled and
                  another path (even minutes later!) takes <code>L</code> inside a hardirq handler,{' '}
                  <code>lockdep</code> prints an exact stack-trace splat proving the self-deadlock bug!
                </li>
              </ol>
              <Callout kind="invariant" title="Security & Reliability: Deadlock and Data-Race Prevention in Production">
                Concurrency bugs are not just crashes — they are <strong>high-severity security &amp; availability
                vulnerabilities</strong>. An unprivileged user triggering an AB-BA or IRQ lock inversion can hard-lock
                an entire multi-tenant host (local Denial-of-Service), while missing locks or unsynchronized shared
                accesses create <strong>Use-After-Free (UAF)</strong> and <strong>TOCTOU</strong> privilege-escalation
                exploits (e.g., Dirty COW / socket race CVEs). Production kernel CI combines <code>lockdep</code>{' '}
                (proving deadlock freedom) with <strong>KCSAN</strong> (Kernel Concurrency Sanitizer, watchpoint-based
                data-race detector) and user-space <strong>ThreadSanitizer (TSan)</strong> to catch races before they
                reach production.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Runtime locking correctness validator (Documentation/locking/lockdep-design.rst)',
              authors: 'Ingo Molnar & Arjan van de Ven',
              note: 'Official Linux kernel specification of lock classes, chain caching, and IRQ-safe state transitions.',
            },
          ],
        },
        {
          id: 'spinlock-irq-check',
          title: 'Retrieval Check: Diagnosing a Driver Hang on a Single Core',
          subtitle: 'Apply the IRQ-safety matrix to a real kernel driver bug.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A network driver protects its TX ring buffer with dev->tx_lock. In process context (xmit), it calls spin_lock(&dev->tx_lock). When the NIC finishes DMA, its hardirq handler on the SAME CPU also calls spin_lock(&dev->tx_lock). Under heavy load, the core hangs permanently."
              prompt="What caused the hang, and which fix is BOTH correct and safe if xmit() may be called with IRQs already disabled?"
              options={[
                {
                  id: 'a',
                  label: 'Cache-line ping-pong between cores — switch to an MCS lock',
                  detail: 'Hardware contention livelocked the spinlock',
                },
                {
                  id: 'b',
                  label: 'IRQ self-deadlock on the same CPU — use spin_lock_irqsave(&dev->tx_lock, flags) in process context',
                  detail: 'Masking local hard IRQs while preserving prior RFLAGS.IF prevents the ISR from preempting the holder on the same CPU',
                },
                {
                  id: 'c',
                  label: 'Preemption deadlock — add preempt_disable() before spin_lock()',
                  detail: 'Prevent the scheduler from preempting the holder',
                },
                {
                  id: 'd',
                  label: 'Use spin_lock_irq() in xmit() because it safely restores the caller’s prior RFLAGS.IF state',
                  detail: 'spin_unlock_irq() remembers whether IRQs were off beforehand',
                },
              ]}
              correctId="b"
              explanation="spin_lock() disables preemption, NOT hardware interrupts! When the NIC hardirq fires on the same core currently holding dev->tx_lock, the ISR spins forever waiting for the interrupted process context that can never resume until the ISR returns. spin_lock_irqsave() saves RFLAGS.IF and disables local IRQs, safely restoring the caller’s exact prior IRQ state on unlock (unlike spin_lock_irq(), which unconditionally enables IRQs)."
            />
          ),
          terms: ['IRQ self-deadlock', 'spin_lock_irqsave', 'spin_lock_irq'],
          notes: (
            <p>
              With <code>CONFIG_PROVE_LOCKING=y</code> enabled in CI/staging, <code>lockdep</code> catches this bug
              immediately on the very first packet transmission as an{' '}
              <code>IN-HARDIRQ-W</code> / <code>HARDIRQ-ON-W</code> state conflict — without ever needing the ISR to
              win the timing race!
            </p>
          ),
        },
      ],
    },
  ],
};
