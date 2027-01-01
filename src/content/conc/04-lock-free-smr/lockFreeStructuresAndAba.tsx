import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { AbaAndReclamationLab } from './labs/AbaAndReclamationLab';

function LockVsLockFreeSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Blocking mutex convoy stall when a lock holder is preempted versus lock-free CAS where active threads still complete operations"
    >
      <defs>
        <marker id="lf-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="lf-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Blocking Mutex */}
      <rect x="12" y="10" width="400" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Blocking Mutex (Scheduler Preemption Stalls Everyone)
      </text>

      <text x="26" y="60" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">T1</text>
      <rect x="54" y="45" width="76" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="92" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">lock()</text>
      <rect x="134" y="45" width="166" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="217" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">PREEMPTED (CFS quota!)</text>
      <rect x="304" y="45" width="92" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="350" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">unlock()</text>

      <text x="26" y="104" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">T2</text>
      <rect x="86" y="89" width="214" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="193" y="104" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--warn)">BLOCKED in futex_wait() ...</text>
      <rect x="308" y="89" width="88" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="352" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">runs late</text>

      <text x="26" y="146" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">T3</text>
      <rect x="106" y="131" width="194" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="203" y="146" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--warn)">BLOCKED (Lock Convoy)</text>

      <rect x="26" y="166" width="370" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="211" y="187" textAnchor="middle" fontSize="10" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--danger)">
        Zero global progress while T1 sleeps holding the lock
      </text>

      {/* Right: Lock-Free CAS */}
      <rect x="428" y="10" width="400" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="442" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Lock-Free (System-Wide Progress Despite T1 Stall)
      </text>

      <text x="442" y="60" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">T1</text>
      <rect x="470" y="45" width="84" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="512" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">read head</text>
      <rect x="558" y="45" width="144" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="4 2" />
      <text x="630" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">PREEMPTED pre-CAS</text>
      <rect x="706" y="45" width="106" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="759" y="60" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--text-secondary)">CAS fails → retry</text>

      <text x="442" y="104" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">T2</text>
      <rect x="502" y="89" width="112" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="558" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">CAS wins! ✓</text>
      <rect x="624" y="89" width="112" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="680" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">CAS wins! ✓</text>

      <text x="442" y="146" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">T3</text>
      <rect x="528" y="131" width="76" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="566" y="146" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">CAS retry</text>
      <rect x="612" y="131" width="112" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="668" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">CAS wins! ✓</text>

      <rect x="442" y="166" width="370" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="627" y="187" textAnchor="middle" fontSize="10" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        T1’s stall only harms T1: CAS failure means another thread won
      </text>
    </svg>
  );
}

function SpscCacheLineSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Wait-free SPSC ring buffer separating producer and consumer indices onto separate 64-byte cache lines with cached shadow indices to eliminate cross-core RFO invalidations"
    >
      <defs>
        <marker id="spsc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Cache Line 0: Producer */}
      <rect x="14" y="12" width="396" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        Cache Line 0 (64 B · alignas(64)) — Producer Core
      </text>
      <rect x="28" y="42" width="174" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="115" y="61" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        tail = 14 (atomic)
      </text>
      <text x="115" y="79" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        store(release) by P only
      </text>

      <rect x="214" y="42" width="182" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="305" y="61" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        cached_head = 8
      </text>
      <text x="305" y="79" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        L1 hit! Refreshed only if full
      </text>

      {/* Cache Line 1: Consumer */}
      <rect x="430" y="12" width="396" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="444" y="31" fontSize="11" fontWeight="700" fill="var(--teal)">
        Cache Line 1 (64 B · alignas(64)) — Consumer Core
      </text>
      <rect x="444" y="42" width="174" height="48" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="531" y="61" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        head = 10 (atomic)
      </text>
      <text x="531" y="79" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        store(release) by C only
      </text>

      <rect x="630" y="42" width="182" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="721" y="61" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        cached_tail = 14
      </text>
      <text x="721" y="79" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        L1 hit! Refreshed if empty
      </text>

      {/* Ring Slots */}
      <rect x="14" y="120" width="812" height="86" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="139" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        RING BUFFER SLOTS[0..7] (N = 8, mask = idx &amp; 7) — Zero CAS · Zero False Sharing!
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
        const slotNum = idx + 8; // indices 8..15 mapped
        const occupied = slotNum >= 10 && slotNum < 14;
        const isHead = slotNum === 10;
        const isTail = slotNum === 14;
        return (
          <g key={idx} transform={`translate(${28 + idx * 98}, 148)`}>
            <rect
              x="0"
              y="0"
              width="88"
              height="46"
              rx="6"
              fill={occupied ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
              stroke={isHead ? 'var(--teal)' : isTail ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={isHead || isTail ? '2' : '1.2'}
            />
            <text x="44" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              slot[{idx}]
            </text>
            <text x="44" y="36" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={isHead ? 'var(--teal)' : isTail ? 'var(--accent)' : 'var(--text-muted)'}>
              {isHead ? 'HEAD (10)' : isTail ? 'TAIL (14)' : occupied ? 'filled' : 'free'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function HarrisLogicalMarkSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Harris lock-free linked list logical mark bit on LSB preventing lost insertion when delete and insert run concurrently"
    >
      <defs>
        <marker id="h-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="h-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top: Broken Naive Unlink */}
      <rect x="12" y="10" width="816" height="98" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Broken Naive 2-Node CAS: T1 Deletes B While T2 Inserts D After B → D Is Silently Lost!
      </text>

      {[
        { x: 30, label: 'Node A', sub: 'next → C', tone: 'accent' },
        { x: 220, label: 'Node B (deleted)', sub: 'next → D', tone: 'danger' },
        { x: 420, label: 'Node D (LOST!)', sub: 'next → C', tone: 'warn' },
        { x: 630, label: 'Node C', sub: 'next → NULL', tone: 'accent' },
      ].map((n) => (
        <g key={n.label} transform={`translate(${n.x}, 42)`}>
          <rect
            x="0"
            y="0"
            width="148"
            height="48"
            rx="6"
            fill={n.tone === 'danger' ? 'var(--danger-soft)' : n.tone === 'warn' ? 'var(--warn-soft)' : 'var(--accent-soft)'}
            stroke={n.tone === 'danger' ? 'var(--danger)' : n.tone === 'warn' ? 'var(--warn)' : 'var(--accent-border)'}
          />
          <text x="74" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">{n.label}</text>
          <text x="74" y="38" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{n.sub}</text>
        </g>
      ))}
      <path d="M 104 90 Q 400 108 704 90" fill="none" stroke="var(--danger)" strokeWidth="1.9" markerEnd="url(#h-arr-bad)" />
      <text x="410" y="102" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T1 swings A.next: B → C, bypassing newly inserted D!
      </text>

      {/* Bottom: Harris Mark Bit */}
      <rect x="12" y="118" width="816" height="98" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="138" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Harris (2001) Two-Phase Delete: Mark B.next LSB = 1 First, Then Swing A.next
      </text>

      <g transform="translate(30, 150)">
        <rect x="0" y="0" width="156" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="78" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Node A</text>
        <text x="78" y="38" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">Step 2: CAS A.next → C</text>
      </g>

      <g transform="translate(230, 150)">
        <rect x="0" y="0" width="218" height="50" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
        <text x="109" y="19" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">Node B (Logically Deleted)</text>
        <text x="109" y="38" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Step 1: B.next = 0x3000 | 1 (MARKED)
        </text>
      </g>

      <g transform="translate(490, 150)">
        <rect x="0" y="0" width="164" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="82" y="19" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">T2 Insert After B</text>
        <text x="82" y="38" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
          CAS(B.next, C, D) FAILS!
        </text>
      </g>

      <g transform="translate(682, 150)">
        <rect x="0" y="0" width="128" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
        <text x="64" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Node C</text>
        <text x="64" y="38" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">0x3000 (even)</text>
      </g>
    </svg>
  );
}

function TaggedPointerLayoutSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between 64-bit packed pointer tags using top 16 bits and 128-bit double-width CAS CMPXCHG16B with explicit Use-After-Free warning"
    >
      {/* Top: 64-bit Packed Tag */}
      <rect x="12" y="10" width="816" height="90" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Option 1: 64-bit Packed Tagged Pointer (Uses Unused Upper Virtual Address Bits on 48-bit VA)
      </text>
      <rect x="26" y="42" width="210" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="131" y="58" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        [63:48] 16-bit Tag
      </text>
      <text x="131" y="72" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        wraps after 65,536 pops!
      </text>

      <rect x="242" y="42" width="570" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="527" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [47:0] 48-bit Canonical Virtual Address (sign-extended bit 47 on dereference)
      </text>
      <text x="527" y="72" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        Fragile on 5-level paging (LA57: 57-bit VA) or ARM TBI / MTE tags!
      </text>

      {/* Bottom: 128-bit DWCAS */}
      <rect x="12" y="110" width="816" height="98" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="26" y="130" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        Option 2: 128-bit Double-Width CAS (x86-64 LOCK CMPXCHG16B · ARMv8.1 CASP)
      </text>
      <rect x="26" y="142" width="380" height="36" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="216" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Word 0 (64 b): void* ptr
      </text>
      <text x="216" y="172" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        16-byte aligned (alignas(16))
      </text>

      <rect x="414" y="142" width="398" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="613" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Word 1 (64 b): uint64_t version_tag
      </text>
      <text x="613" y="172" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2^64 ops (~584 yrs at 1B ops/s) — stops ABA, NOT Use-After-Free!
      </text>

      <text x="420" y="198" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CRITICAL LIMIT: If T2 calls free(node) while T1 reads node-&gt;next before DWCAS, T1 still hits Use-After-Free!
      </text>
    </svg>
  );
}

export const lockFreeStructuresAndAbaTopic: Topic = {
  id: 'lock-free-structures-and-aba',
  number: '5.1',
  title: 'Lock-Free Data Structures & The ABA Hazard',
  summary:
    'From blocking lock convoys to linearizable lock-free primitives: Treiber Stack, wait-free SPSC rings with cached shadow indices, Michael–Scott helping queues, Harris pointer-marked lists, and the ABA / Use-After-Free hazard.',
  status: 'ready',
  sections: [
    {
      id: 'treiber-stack-and-wait-free-rings',
      number: '5.1.1',
      title: 'Lock-Free Progress, Treiber Stack & Wait-Free Rings',
      depth: 'concept',
      summary:
        'Explicit asynchronous model hypotheses, Treiber’s CAS stack with acq_rel linearization points, and wait-free SPSC / bounded MPMC rings avoiding RFO cache-line bouncing.',
      prerequisites: [
        'Chapter 1: Linearizability, Lock-Free vs. Wait-Free progress, and CAS (Consensus Number ∞)',
        'Chapter 2: acquire/release Happens-Before ordering and weak-memory fences',
        'Chapter 3: 64-byte cache lines, false sharing, and Read-For-Ownership (RFO) bouncing',
      ],
      terms: [
        'Treiber Stack',
        'Linearization Point',
        'SPSC Ring Buffer',
        'Cached Shadow Index',
        'Vyukov MPMC Queue',
      ],
      slides: [
        {
          id: 'why-lock-free-and-model-hypotheses',
          title: 'Why Lock-Free Structures? Progress & Model Hypotheses',
          subtitle: 'Separating system-wide progress under arbitrary thread stalls from manual memory reclamation',
          tag: 'Concept · Progress & Model',
          fragments: 3,
          takeaway:
            'A lock-free object guarantees system-wide progress even if threads freeze mid-operation—assuming the underlying CAS hardware is atomic and memory reclamation is safe.',
          visual: (
            <div className="lab-card">
              <LockVsLockFreeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">1. Asynchronous Scheduler</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Any thread may pause arbitrarily long at any instruction (OS preemption, page fault, Linux CFS
                      container quota freeze). Blocking locks stall all waiters; lock-free objects keep advancing.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">2. Hardware RMW &amp; Memory Order</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      We assume hardware atomic <code>CAS</code> (Consensus Number <span className="mono">∞</span>, Ch 1)
                      paired with <code>acquire</code>/<code>release</code> ordering (Ch 2) so payload writes become
                      visible before pointers publish.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Reclamation Assumption (Trap!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      First we assume garbage collection (no immediate <code>free()</code>). Section 5.1.2 &amp; Topic
                      5.2 expose what breaks in C/C++/Rust when nodes are freed manually!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Recall from Chapter 1 that <strong>Lock-Free</strong> is a <em>system-wide</em> liveness property: in
                every infinite execution, infinitely many operations complete—if Thread <code>T1</code> loses its
                <code>CAS</code> race, that only happens because some other thread <code>T2</code> succeeded and
                advanced the data structure state.
              </p>
              <Callout kind="invariant" title="Principle vs. Runtime Implementation">
                <ul>
                  <li>
                    <strong>Established Principle:</strong> Lock-freedom protects against scheduler preemption, lock
                    convoys, priority inversion, and async-signal-handler deadlocks (a signal handler interrupting a
                    mutex holder deadlocks on self-reentry; a lock-free retry loop simply fails <code>CAS</code> or
                    completes).
                  </li>
                  <li>
                    <strong>Not Automatically Faster:</strong> Under high contention on a single cache line, unthrottled
                    <code>CAS</code> retry loops burn interconnect bandwidth via repeated Read-For-Ownership (RFO) cache
                    line transfers—often performing <em>worse</em> than an MCS queue lock or Flat Combining (Ch 3) until
                    replaced with <code>Fetch-and-Add</code> rings (Section 5.2.2).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Wait-Free Synchronization',
              authors: 'Maurice Herlihy',
              venue: 'ACM TOPLAS',
              year: 1991,
              note: 'Establishes Consensus Numbers (CAS = ∞) and wait-free / lock-free hierarchy.',
            },
          ],
        },
        {
          id: 'treiber-stack-code-walkthrough',
          title: 'Treiber Lock-Free Stack (1986): Single-CAS Linearization',
          subtitle: 'Tracing exact memory orders (release on push, acquire on pop) and linearization points in C11/C20',
          tag: 'Concept → Mechanism · Stack',
          takeaway:
            'In Treiber’s stack, the winning CAS on top is both the linearization point and the Synchronizes-With edge—requiring release on push and acquire on pop.',
          visual: (
            <CodeWalkthrough
              title="Treiber Lock-Free Stack (C11 / C20 <stdatomic.h>)"
              filename="treiber_stack.c"
              language="c"
              code={`typedef struct Node { int val; struct Node *next; } Node;
_Atomic(Node *) top = NULL;

void push(Node *n) {
  Node *old = atomic_load_explicit(&top, memory_order_relaxed);
  do {
    n->next = old;
  } while (!atomic_compare_exchange_weak_explicit(
      &top, &old, n,
      memory_order_release,  // publish n->val & n->next
      memory_order_relaxed));
}

Node *pop_leaky(void) {    // Assumes GC; unsafe if caller frees!
  Node *old = atomic_load_explicit(&top, memory_order_acquire);
  while (old != NULL) {
    Node *next = old->next; // <-- DANGER without SMR!
    if (atomic_compare_exchange_weak_explicit(
            &top, &old, next,
            memory_order_acquire, memory_order_acquire))
      return old;
  }
  return NULL;
}`}
              steps={[
                {
                  title: 'Prepare node link locally',
                  lines: [5, 6, 7],
                  tag: 'Local prep',
                  explanation:
                    'push() loads current top with relaxed order and writes n->next = old into unshared node n. No other thread can reach n yet.',
                },
                {
                  title: 'Linearization point of push()',
                  lines: [8, 9, 10, 11],
                  tag: 'Release CAS',
                  explanation:
                    'Winning compare_exchange_weak atomically swings top from old to n. memory_order_release ensures n->val and n->next are visible before top updates.',
                },
                {
                  title: 'Read old->next before pop CAS',
                  lines: [15, 16, 17],
                  tag: 'UAF window',
                  explanation:
                    'pop_leaky() loads top with acquire (synchronizing with push’s release) and reads old->next. Without SMR, another thread popping and freeing old here causes Use-After-Free!',
                },
                {
                  title: 'Linearization point of pop()',
                  lines: [18, 19, 20, 21],
                  tag: 'Acquire CAS',
                  explanation:
                    'Winning CAS atomically advances top to next. Note compare_exchange_weak updates old automatically on failure and avoids extra LL/SC loops on ARMv8.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <code>pop_leaky</code> needs <code>memory_order_acquire</code> on the initial load of{' '}
                <code>top</code> (and on reload when CAS fails): reading <code>old-&gt;next</code> on line 17 is a
                non-atomic load of memory written by the thread that called <code>push(old)</code>. Without{' '}
                <code>acquire</code> pairing with <code>push</code>’s <code>release</code>, ARM64/RISC-V could speculate
                or read stale <code>old-&gt;next</code> (violating SC-DRF from Chapter 2!).
              </p>
              <Callout kind="pitfall" title="Why compare_exchange_weak Instead of Strong?">
                Inside a retry loop, <code>compare_exchange_weak</code> is preferred on LL/SC architectures (pre-LSE
                ARMv8 <code>LDXR</code>/<code>STXR</code>, PowerPC, RISC-V <code>LR</code>/<code>SC</code>) because a
                spurious LL/SC failure simply re-runs the outer <code>while</code> loop instead of compiling a nested
                hardware retry loop inside an outer retry loop. On x86-64, both compile to <code>LOCK CMPXCHG</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Systems Programming: Coping with Parallelism',
              authors: 'R. Kent Treiber',
              venue: 'IBM Almaden Research Report RJ 5118',
              year: 1986,
              note: 'Original CAS-based lock-free stack (and early discussion of ABA with version counts).',
            },
          ],
        },
        {
          id: 'spsc-and-bounded-mpmc-rings',
          title: 'Wait-Free SPSC & Bounded MPMC Ring Buffers',
          subtitle: 'Eliminating CAS entirely via disjoint ownership—and cutting RFO cache traffic with cached shadow indices',
          tag: 'Mechanism · Bounded Rings',
          fragments: 3,
          takeaway:
            'Disjoint producer/consumer writes make SPSC rings wait-free with zero CAS, while cached shadow indices + 64 B padding eliminate cross-core RFO invalidations on the fast path.',
          visual: (
            <div className="lab-card">
              <SpscCacheLineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Wait-Free SPSC (No CAS!)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Producer is sole writer of <code>tail</code>; consumer is sole writer of <code>head</code>.
                      Disjoint ownership removes all RMWs: only <code>store(release)</code> and{' '}
                      <code>load(acquire)</code> are needed (Lamport 1977).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Cached Shadow Indices</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Reading the remote <code>head</code> on every push forces cross-core cache invalidation (RFO/Shared
                      bouncing). Keeping a local <code>cached_head</code> refreshes <code>head.load(acquire)</code> only
                      when the local ring budget appears full.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Vyukov Bounded MPMC</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Multiple writers/readers cannot share bare <code>head</code>/<code>tail</code> without overwriting
                      slots mid-write. Vyukov’s bounded MPMC adds a per-slot monotonic <code>sequence</code> counter
                      checked via <code>CAS</code> on <code>enqueue_pos</code>/<code>dequeue_pos</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why RFO (Read-For-Ownership) Matters:</strong> On cache-coherent multicore CPUs (MESI/MOESI),
                when Core 0 modifies <code>tail</code> and Core 1 modifies <code>head</code> on the <em>same</em> 64-byte
                cache line (false sharing), every store sends a hardware invalidation across the mesh/ring interconnect.
                Aligning each index to <code>alignas(64)</code> (or Rust <code>crossbeam_utils::CachePadded</code>, Ch
                3) isolates writes, and caching <code>cached_head</code> / <code>cached_tail</code> turns most
                ring operations into pure L1 cache hits (~1 ns vs. ~40–100 ns cross-socket transfers).
              </p>
              <Callout kind="production" title="HFT, Kernel & Thread-per-Core Usage">
                Wait-free SPSC rings with shadow-cached indices power DPDK <code>rte_ring</code> (single-producer mode),
                Linux <code>io_uring</code> submission/completion queues (Ch 9), LMAX Disruptor / Aeron IPC, and
                thread-per-core inter-shard mailboxes (Seastar, Redpanda, ScyllaDB). Remember to use unsigned wrap-around
                subtraction (<code>tail - head &gt;= N</code>) with power-of-two capacity <code>N</code>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Proving the Correctness of Multiprocess Programs',
              authors: 'Leslie Lamport',
              venue: 'IEEE Transactions on Software Engineering',
              year: 1977,
              note: 'Formalizes wait-free single-writer/single-reader ring invariants.',
            },
          ],
        },
        {
          id: 'check-treiber-and-spsc',
          title: 'Diagnostic Check: SPSC Ordering & Cache-Line Placement',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          takeaway:
            'Disjoint writes let SPSC skip CAS, but it still requires release/acquire ordering for slot payload visibility and 64 B alignment to stop false-sharing stalls.',
          visual: (
            <CheckQuestion
              scenario="An engineer builds a 1-producer, 1-consumer ring buffer with atomic head and tail in adjacent uint64_t struct fields (no padding). Because there is only one producer and one consumer, they replace all CAS calls with atomic load/store using memory_order_relaxed."
              prompt="Which two failures will this ring buffer exhibit on a multi-core ARM64 server?"
              options={[
                {
                  id: 'a',
                  label: 'Treiber ABA pointer corruption and mutex priority inversion',
                  detail: 'Relaxed stores reuse slot pointers before CAS validates them.',
                },
                {
                  id: 'b',
                  label: 'Stale slot payload reads (missing release/acquire) and false sharing',
                  detail: 'Consumer can see new tail before payload data; adjacent fields bounce 1 line.',
                },
                {
                  id: 'c',
                  label: 'LL/SC livelock between producers and unbounded epoch heap OOM',
                  detail: 'Without CAS retry throttling, two producers spin forever on tail.',
                },
                {
                  id: 'd',
                  label: 'Zero functional bugs because SPSC has disjoint index ownership',
                  detail: 'Hardware cache coherence guarantees store order without any fences.',
                },
              ]}
              correctId="b"
              explanation="Removing CAS is valid in SPSC because only the producer writes tail and only the consumer writes head. However, using memory_order_relaxed for tail.store() and tail.load() breaks the Message Passing (MP) Synchronizes-With edge: on weakly ordered ARM64, the consumer can observe the updated tail and read uninitialized/stale ring slot data! In addition, placing head and tail in the same 64-byte cache line causes continuous cross-core RFO invalidations (false sharing)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of Why Both Failures Happen:</strong> First, notice why removing <code>CAS</code> is
                safe here: in a Single-Producer Single-Consumer ring, only the producer updates <code>tail</code> and
                only the consumer updates <code>head</code>, so there is never a read-modify-write race between writers
                (eliminating Option C).
              </p>
              <p>
                However, as Chapter 2’s Message Passing (MP) litmus test proved, cache coherence (MESI) only orders a
                single address—never cross-address writes. Using <code>memory_order_relaxed</code> lets ARM64 reorder{' '}
                <code>slot[idx] = payload</code> after <code>tail = idx + 1</code>, delivering garbage payloads to the
                consumer. Meanwhile, storing <code>head</code> and <code>tail</code> in adjacent <code>uint64_t</code>{' '}
                fields places both on the same 64-byte cache line, creating continuous cross-core false-sharing RFOs.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'michael-scott-harris-and-aba',
      number: '5.1.2',
      title: 'Michael–Scott Queue, Harris List & The ABA Hazard',
      depth: 'mechanism',
      summary:
        'Multi-location updates via cooperative helping (Michael–Scott 1996) and LSB pointer marking (Harris 2001), followed by step-by-step ABA stack corruption and the limits of 128-bit DWCAS.',
      prerequisites: [
        'Section 5.1.1: Treiber Stack, linearization points, and CAS retry loops',
      ],
      terms: [
        'Michael–Scott Queue',
        'Sentinel Node',
        'Cooperative Helping',
        'Harris Linked List',
        'Logical Deletion (Mark Bit)',
        'ABA Problem',
        'CMPXCHG16B / DWCAS',
      ],
      slides: [
        {
          id: 'michael-scott-queue-helping',
          title: 'Michael–Scott Queue (PODC 1996): Sentinel & Tail-Lag Helping',
          subtitle: 'How cooperative helping keeps enqueue lock-free even when updating next and tail takes two CASes',
          tag: 'Mechanism · FIFO Queue',
          takeaway:
            'Because a single CAS cannot update both tail->next and Q->tail atomically, M&S lets any thread observing tail->next != NULL help swing Q->tail forward.',
          visual: (
            <SequenceDiagram
              title="Michael–Scott Queue: T1 Stalls Mid-Enqueue, T2 Cooperatively Helps Advance Tail"
              actors={[
                { id: 't1', label: 'Thread T1', sublabel: 'enqueue(N1), stalls' },
                { id: 'mem', label: 'Shared Queue Q', sublabel: 'head=S, tail=S (S.next=NULL)' },
                { id: 't2', label: 'Thread T2', sublabel: 'enqueue(N2)' },
              ]}
              steps={[
                {
                  from: 't1',
                  to: 'mem',
                  label: 'Step 1a: CAS(&S.next, NULL, N1)',
                  detail: 'T1 links N1 after sentinel S. This is the linearization point of enqueue(N1), even though Q->tail still lags at S!',
                  cost: '1 CAS',
                },
                {
                  from: 't1',
                  to: 't1',
                  label: 'T1 PREEMPTED before Step 1b!',
                  detail: 'OS suspends T1 right before CAS(&Q->tail, S, N1). Q->tail now lags one hop behind the true last node N1.',
                  kind: 'fault',
                },
                {
                  from: 't2',
                  to: 'mem',
                  label: 'T2 reads tail=S, observes S.next == N1 (!= NULL)',
                  detail: 'T2 sees tail is lagging behind another enqueuer. Instead of spinning or blocking on T1, T2 enters the helping branch.',
                  cost: 'acquire load',
                },
                {
                  from: 't2',
                  to: 'mem',
                  label: 'Helping: CAS(&Q->tail, S, N1)',
                  detail: 'T2 advances Q->tail on T1’s behalf! When T1 later wakes up and tries CAS(&Q->tail, S, N1), T1’s CAS harmlessly fails and returns.',
                  cost: '1 CAS (helps T1)',
                },
                {
                  from: 't2',
                  to: 'mem',
                  label: 'Step 2a+2b: Link N2 & swing Q->tail → N2',
                  detail: 'Now T2 reads tail=N1 (N1.next==NULL), links N1.next = N2 via CAS, and swings Q->tail → N2. Both enqueues completed lock-free!',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why the Sentinel (Dummy) Node Is Essential:</strong> Without an immutable sentinel node at{' '}
                <code>head</code>, an empty queue has <code>head == tail == NULL</code>, forcing enqueue and dequeue on
                an empty/1-element queue to coordinate across <em>two</em> separate pointers simultaneously. With a
                sentinel <code>S</code>, an empty queue always satisfies <code>head == tail == S</code> and{' '}
                <code>S-&gt;next == NULL</code>: <code>enqueue</code> only touches <code>tail</code> and{' '}
                <code>tail-&gt;next</code>, while <code>dequeue</code> advances <code>head</code> to{' '}
                <code>head-&gt;next</code> (reading the value from <code>next</code> and treating the old{' '}
                <code>next</code> as the new sentinel!).
              </p>
              <Callout kind="invariant" title="Tail-Lag Invariant (Michael & Scott 1996)">
                <code>Q-&gt;tail</code> is always either the true last node or at most <strong>one node behind</strong>{' '}
                the true last node. Because any thread encountering <code>next != NULL</code> helps advance{' '}
                <code>Q-&gt;tail</code> before retrying, no thread can ever wait for a stalled enqueuer. (Note:
                <code>dequeue</code> must also check if <code>head == tail</code> and <code>next != NULL</code>—if so, it
                helps advance <code>tail</code> first so <code>tail</code> never points to a dequeued/freed node!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Simple, Fast, and Practical Non-Blocking and Blocking Concurrent Queue Algorithms',
              authors: 'Maged M. Michael & Michael L. Scott',
              venue: 'ACM PODC',
              year: 1996,
              note: 'Canonical two-lock and lock-free FIFO queue used in Java ConcurrentLinkedQueue.',
            },
          ],
        },
        {
          id: 'harris-linked-list-logical-deletion',
          title: 'Harris Lock-Free Linked List (DISC 2001): Pointer Marking',
          subtitle: 'Stealing the unused alignment LSB to prevent the unlink-insert lost-node race',
          tag: 'Mechanism · Linked List',
          fragments: 3,
          takeaway:
            'Stealing bit 0 of next (mark bit) freezes a node’s outgoing pointer before physical unlinking, preventing concurrent insertions from grafting onto a deleted node.',
          visual: (
            <div className="lab-card">
              <HarrisLogicalMarkSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Why Bit 0 Is Free</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Heap nodes aligned to <span className="mono">≥ 2</span> bytes (typically 8 or 16 B) always have
                      addresses with bit 0 equal to <code>0</code>. Setting <code>ptr | 0x1</code> encodes a deleted
                      state directly inside the atomic pointer word.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Phase 1 &amp; Phase 2 Protocol</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>1. Logical delete:</strong> <code>CAS(&amp;B.next, C, C | 1)</code> freezes{' '}
                      <code>B.next</code>—all future CAS insertions expecting an unmarked <code>B.next</code> fail!{' '}
                      <strong>2. Physical unlink:</strong> <code>CAS(&amp;A.next, B, C)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Michael (2002) SMR Refinement</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Any thread traversing a marked node helps physically unlink it during <code>search()</code>.
                      Always mask <code>unmark(p) = (Node*)((uintptr_t)p &amp; ~1ULL)</code> before dereferencing, and
                      pair with Hazard Pointers / EBR before freeing <code>B</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In a sorted lock-free linked list (<code>A → B → C</code>), deleting <code>B</code> must atomically
                verify two invariants: (1) <code>A</code> still points to <code>B</code> and <code>A</code> itself is not
                deleted, and (2) <code>B.next</code> has not acquired a newly inserted successor <code>D</code>. Because
                hardware <code>CAS</code> only updates a single word, Harris splits deletion into two linearizable
                single-word steps: the <strong>logical deletion CAS</strong> on <code>B.next</code> (the linearization
                point of <code>remove(B)</code>!) followed by physical unlinking on <code>A.next</code>.
              </p>
              <Callout kind="research" title="Harris (DISC 2001) & Java ConcurrentSkipListMap">
                Tim Harris introduced pointer-marking at DISC 2001; Maged Michael (SPAA 2002) refined the traversal loop
                to integrate cleanly with Hazard Pointers so marked nodes are never traversed unboundedly after unlink.
                Modern concurrent skip-lists (e.g., Doug Lea’s <code>ConcurrentSkipListMap</code>) adapt the same
                logical-marker invariant (using marker nodes in GC languages where bit-stealing isn’t permitted), and
                <strong>Split-Ordered Lists</strong> (Shalev &amp; Shavit, JACM 2006) layer a resizable lock-free hash
                table directly onto a single Harris-style sorted list using bit-reversed keys.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Pragmatic Implementation of Non-Blocking Linked-Lists',
              authors: 'Timothy L. Harris',
              venue: 'DISC (LNCS 2180)',
              year: 2001,
              note: 'Introduces LSB logical deletion marking for lock-free sorted linked lists.',
            },
          ],
        },
        {
          id: 'aba-hazard-step-by-step',
          title: 'The ABA Problem: Step-by-Step Stack Corruption',
          subtitle: 'Why comparing pointer equality (old_head == top) lies when an allocator reuses freed addresses',
          tag: 'Mechanism · ABA Trace',
          takeaway:
            'CAS tests bit-pattern equality, not node identity: if A is freed and reallocated at the same address 0x1000, CAS(&top, 0x1000, 0x2000) succeeds and swings top to freed memory.',
          visual: (
            <StateTrace
              title="Treiber Stack ABA Interleaving Trace (Hex Addresses)"
              columns={['State Variable', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Init',
                  summary: 'Stack holds three live nodes: A (0x1000) → B (0x2000) → C (0x3000).',
                  state: {
                    top: '0x1000 (A)',
                    'Stack Chain': 'A(0x1000) → B(0x2000) → C(0x3000)',
                    'T1 Registers': 'idle',
                    'Allocator Free List': '[]',
                  },
                },
                {
                  label: 'T1 Reads & Pauses',
                  summary: 'T1 loads old_head=0x1000 and next=0x2000, then OS preempts T1 before CAS.',
                  state: {
                    top: '0x1000 (A)',
                    'Stack Chain': 'A(0x1000) → B(0x2000) → C(0x3000)',
                    'T1 Registers': 'old=0x1000, next=0x2000 (PAUSED)',
                    'Allocator Free List': '[]',
                  },
                },
                {
                  label: 'T2 Pops A & B',
                  summary: 'T2 pops A and B and immediately calls free(A) and free(B).',
                  status: 'normal',
                  state: {
                    top: '0x3000 (C)',
                    'Stack Chain': 'C(0x3000) → NULL',
                    'T1 Registers': 'old=0x1000, next=0x2000 (PAUSED)',
                    'Allocator Free List': '[0x1000, 0x2000] (LIFO tcache)',
                  },
                },
                {
                  label: 'T2 Reuses 0x1000',
                  summary: 'T2 allocates new Node D; LIFO tcache returns 0x1000! T2 pushes D → C.',
                  status: 'normal',
                  state: {
                    top: '0x1000 (D!)',
                    'Stack Chain': 'D(0x1000) → C(0x3000) → NULL',
                    'T1 Registers': 'old=0x1000, next=0x2000 (PAUSED)',
                    'Allocator Free List': '[0x2000] (0x1000 reused as D)',
                  },
                },
                {
                  label: 'T1 Wakes & Runs CAS',
                  summary: 'T1 runs CAS(&top, 0x1000, 0x2000). top IS 0x1000, so CAS falsely SUCCEEDS!',
                  status: 'fault',
                  state: {
                    top: '0x2000 (FREED B!)',
                    'Stack Chain': 'DANGLING 0x2000 (D & C leaked!)',
                    'T1 Registers': 'pop() returned stale A; CAS won!',
                    'Allocator Free List': '[0x2000 (now top!)]',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Every production memory allocator (glibc <code>ptmalloc2</code>, <code>jemalloc</code>,{' '}
                <code>tcmalloc</code>) maintains per-thread LIFO free lists (<code>tcache</code>) specifically to keep
                recently freed objects hot in L1 cache. That exact optimization maximizes the probability that{' '}
                <code>malloc()</code> hands back <code>0x1000</code> immediately after <code>free(0x1000)</code>!
              </p>
              <Callout kind="pitfall" title="Why ABA Is Not Just for Stacks">
                ABA strikes any CAS-based structure where an atomic word can revert to a previously observed bit pattern:
                Michael–Scott queue <code>head</code>/<code>tail</code> pointers, Harris list <code>next</code> pointers,
                or even integer capacity counters that wrap or decrement-then-increment back to the same value.
              </Callout>
            </>
          ),
        },
        {
          id: 'tagged-pointers-and-cmpxchg16b',
          title: 'Tagged Pointers & Double-Width CAS (CMPXCHG16B): Partial Relief',
          subtitle: 'Why monotonic version counters stop CAS spoofing—yet still fail without Safe Memory Reclamation',
          tag: 'Mechanism · Tagged CAS',
          fragments: 3,
          takeaway:
            '128-bit {ptr, tag} DWCAS prevents ABA address aliasing, but cannot make pop() memory-safe if another thread frees the node while a reader dereferences node->next.',
          visual: (
            <div className="lab-card">
              <TaggedPointerLayoutSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">64-bit Tag Packing Traps</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Packing a 16-bit tag into bits <code>[63:48]</code> collides with 5-level paging (Intel{' '}
                      <code>LA57</code> 57-bit VAs), ARMv8 Top-Byte Ignore (<code>TBI</code>), and HWASan/MTE pointer
                      tags—and wraps in <code>65,536</code> ops.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">128-bit DWCAS Reality</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>LOCK CMPXCHG16B</code> (x86-64) and <code>CASP</code> (ARMv8.1 LSE) atomically swap a 16-byte{' '}
                      <code>{'{ptr, uint64_t tag}'}</code> pair. Note: on x86-64, even a read-only atomic load of 16
                      bytes may compile to <code>CMPXCHG16B</code> (or <code>VMOVDQA</code> only on guaranteed
                      single-copy-atomic AVX silicon).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why DWCAS Alone Is NOT Enough
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Before T1 executes <code>DWCAS</code>, T1 must read <code>old-&gt;next</code>! If T2 popped{' '}
                      <code>old</code> and called <code>free(old)</code> right before T1 dereferences{' '}
                      <code>old-&gt;next</code>, T1 reads freed/unmapped memory (Use-After-Free / <code>SIGSEGV</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>When Does Tagged CAS Suffice Without SMR?</strong> Only when nodes are{' '}
                <strong>never returned to the OS or general allocator</strong>—for instance, in a fixed-size{' '}
                <strong>type-stable free-list pool</strong> (preallocated array of <code>Node</code>s where popped nodes
                stay readable as valid <code>Node</code> structs forever, so reading <code>old-&gt;next</code> on a
                recycled slot never faults and the subsequent <code>DWCAS</code> fails cleanly due to the mismatched
                version tag).
              </p>
              <Callout kind="production" title="C++20 std::atomic<TaggedPtr>::is_lock_free()">
                Never assume <code>std::atomic&lt;struct{'{Node* p; uint64_t tag;}'}&gt;</code> is lock-free! Without{' '}
                <code>-mcx16</code> (GCC/Clang on x86-64), the compiler silently lowers 16-byte atomics to a{' '}
                <strong>sharded internal mutex table inside libatomic</strong>—destroying lock-freedom! Always assert{' '}
                <code>static_assert(std::atomic&lt;TaggedPtr&gt;::is_always_lock_free)</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'aba-and-smr-interactive-lab',
          title: 'Interactive Lab: ABA Corruption vs. Tagged CAS & SMR',
          subtitle: 'Predict → Observe → Explain across Raw CAS, 128-bit DWCAS, Hazard Pointers, and 3-Epoch EBR',
          tag: 'Interactive Lab · Step-by-Step',
          takeaway:
            'Stepping from Raw CAS to Hazard Pointers and EBR proves how deferring free() eliminates both Use-After-Free and address-reuse ABA simultaneously.',
          visual: <AbaAndReclamationLab />,
          notes: (
            <>
              <p>
                Try this Predict–Observe–Explain experiment inside the simulator:
              </p>
              <ol>
                <li>
                  Start in <strong>Untagged CAS (Buggy)</strong> with <em>Allocator LIFO Reuse 0x1000: ON</em>. Step from
                  1 → 5 and observe how <code>CAS(&amp;Top, 0x1000, 0x2000)</code> falsely succeeds and points{' '}
                  <code>Top</code> to freed <code>0x2000</code>.
                </li>
                <li>
                  Switch to <strong>Tagged DWCAS (Partial)</strong> and step through: DWCAS catches the tag mismatch
                  (<code>tag 3 ≠ 0</code>), yet <code>0x1000</code> was already freed at Step 3!
                </li>
                <li>
                  Switch to <strong>Hazard Pointers (Safe)</strong> and <strong>Epoch SMR (EBR)</strong>: notice how
                  blocking reclamation of <code>0x1000</code> forces T2’s new node <code>D</code> onto{' '}
                  <code>0x4000</code>—eliminating both UAF and ABA at the root.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-aba-and-harris',
          title: 'Diagnostic Check: DWCAS Limits vs. Safe Reclamation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          takeaway:
            '128-bit DWCAS stops pointer-reuse ABA on CAS, but does not prevent Use-After-Free when a reader dereferences old->next concurrently with free(old).',
          visual: (
            <CheckQuestion
              scenario="A C++20 team fixes Treiber stack ABA by upgrading top to alignas(16) struct { Node* ptr; uint64_t tag; } using LOCK CMPXCHG16B (-mcx16), and pop() calls free(old) immediately after winning CAS so memory stays low."
              prompt="Under heavy concurrency with glibc/jemalloc, why can pop() still crash with SIGSEGV or read garbage?"
              options={[
                {
                  id: 'a',
                  label: 'CMPXCHG16B is not atomic for 16-byte aligned structs on x86-64',
                  detail: 'Hardware 128-bit CAS splits into two non-atomic 64-bit stores.',
                },
                {
                  id: 'b',
                  label: 'The 64-bit version tag overflows after roughly 65,536 operations',
                  detail: 'Counter wrap-around lets old tags match new allocations quickly.',
                },
                {
                  id: 'c',
                  label: 'The sentinel node in Treiber stack cannot be tagged safely',
                  detail: 'Empty stacks force head and tail to share one 64-bit CAS word.',
                },
                {
                  id: 'd',
                  label: 'Reader T1 may dereference old->next right after T2 calls free(old)',
                  detail: 'DWCAS validates CAS later, but cannot guard the prior pointer load.',
                },
              ]}
              correctId="d"
              explanation="128-bit CMPXCHG16B is lock-free and a 64-bit tag practically never wraps, so it prevents ABA false matches on CAS. However, pop() must read old->next BEFORE executing DWCAS! If Thread T1 loads old = top and pauses before reading old->next while Thread T2 pops old and calls free(old) (or the allocator returns that page via madvise(MADV_DONTNEED)), T1 dereferences freed or unmapped memory—causing Use-After-Free / SIGSEGV. Topic 5.2 solves this with Safe Memory Reclamation."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Tagged Pointers Never Replace SMR:</strong> This is the single most common misconception when
                engineers &ldquo;fix ABA&rdquo; with 128-bit <code>CMPXCHG16B</code>: a 64-bit monotonic version tag
                prevents <em>value aliasing inside CAS</em> (Options A and B are false because <code>CMPXCHG16B</code> is
                atomic and <code>2⁶⁴</code> never wraps in practice), yet it cannot guard the instruction <em>before</em>{' '}
                CAS.
              </p>
              <p>
                To prepare the Treiber <code>CAS(&amp;top, old, old-&gt;next)</code>, Thread 1 must first dereference{' '}
                <code>old-&gt;next</code>. If Thread 2 already popped <code>old</code> and freed (or{' '}
                <code>MADV_DONTNEED</code>-unmapped) that node, Thread 1 hits a Use-After-Free crash before ever
                reaching the 128-bit DWCAS instruction. Topic 5.2 resolves this with Safe Memory Reclamation.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
