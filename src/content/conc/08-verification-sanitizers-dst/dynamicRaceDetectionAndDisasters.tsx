import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function InterleavingExplosionSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Combinatorial schedule explosion from 2 threads executing 2 steps (6 interleavings) to 3 threads executing 10 steps (5.55 trillion schedules) compared against the concurrency verification pyramid"
    >
      <defs>
        <marker id="ie-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ie-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: 2x2 State Diamond (6 paths, 1 faulty) */}
      <rect x="12" y="10" width="400" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. 2 Threads × 2 Ops = 6 Schedules (1 Buggy Path)
      </text>
      <text x="26" y="47" fontSize="9.5" fill="var(--text-muted)">
        Right = T0 step · Down = T1 step · Red path hits lost-update window
      </text>

      {/* Grid nodes (0,0) to (2,2) */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => {
          const cx = 66 + c * 110;
          const cy = 72 + r * 48;
          const isBug = r === 1 && c === 1;
          return (
            <g key={`nd-${r}-${c}`}>
              {c < 2 && (
                <line
                  x1={cx + 22}
                  y1={cy}
                  x2={cx + 86}
                  y2={cy}
                  stroke={r === 1 && c === 0 ? 'var(--danger)' : 'var(--border-strong)'}
                  strokeWidth={r === 1 && c === 0 ? '2.2' : '1.4'}
                  markerEnd={r === 1 && c === 0 ? 'url(#ie-bad)' : undefined}
                />
              )}
              {r < 2 && (
                <line
                  x1={cx}
                  y1={cy + 14}
                  x2={cx}
                  y2={cy + 33}
                  stroke={c === 0 && r === 0 ? 'var(--danger)' : c === 1 && r === 1 ? 'var(--danger)' : 'var(--border-strong)'}
                  strokeWidth={(c === 0 && r === 0) || (c === 1 && r === 1) ? '2.2' : '1.4'}
                  markerEnd={(c === 0 && r === 0) || (c === 1 && r === 1) ? 'url(#ie-bad)' : undefined}
                />
              )}
              <rect
                x={cx - 24}
                y={cy - 13}
                width="48"
                height="26"
                rx="6"
                fill={isBug ? 'var(--danger-soft)' : r === 2 && c === 2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={isBug ? 'var(--danger)' : r === 2 && c === 2 ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth={isBug ? '1.8' : '1.2'}
              />
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={isBug ? 'var(--danger)' : 'var(--text)'}
              >
                ({c},{r})
              </text>
            </g>
          );
        })
      )}

      <text x="26" y="198" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        3 threads × 10 ops = 30! / (10!)³ ≈ 5.55 × 10¹² schedules!
      </text>

      {/* Right: Verification Pyramid */}
      <rect x="428" y="10" width="400" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="442" y="31" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. The Concurrency Verification Stack
      </text>

      {[
        { y: 46, w: 180, x: 538, lbl: 'TLA+ / PlusCal', sub: 'Protocol invariants', bg: 'var(--purple-soft)', bd: 'var(--purple)' },
        { y: 84, w: 238, x: 509, lbl: 'DPOR (loom) & MIRI', sub: 'Exhaustive small atomics + UB', bg: 'var(--accent-soft)', bd: 'var(--accent)' },
        { y: 122, w: 300, x: 478, lbl: 'Deterministic Sim (Turmoil / MadSim)', sub: 'Seeded virtual clocks & chaos', bg: 'var(--teal-soft)', bd: 'var(--teal)' },
        { y: 160, w: 364, x: 446, lbl: 'Sanitizers (-fsanitize=thread / lockdep)', sub: 'Observed-run race & cycle traps', bg: 'var(--ok-soft)', bd: 'var(--ok)' },
      ].map((tier) => (
        <g key={tier.lbl}>
          <rect x={tier.x} y={tier.y} width={tier.w} height="32" rx="6" fill={tier.bg} stroke={tier.bd} strokeWidth="1.4" />
          <text x="628" y={tier.y + 14} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            {tier.lbl}
          </text>
          <text x="628" y={tier.y + 26} textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {tier.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PostmortemTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Causal failure chains for Knight Capital 2012 flag reuse, Linux CVE-2014-3153 futex dangling stack node, and missing READ_ONCE or smp_mb memory ordering bugs"
    >
      {/* Panel 1: Knight Capital */}
      <rect x="12" y="10" width="264" height="192" rx="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="24" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Knight Capital (2012)
      </text>
      <text x="24" y="47" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        $440M loss in 45 minutes
      </text>
      <rect x="24" y="60" width="240" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="144" y="81" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Server #8 missed new RLP deploy
      </text>
      <text x="144" y="107" textAnchor="middle" fontSize="12" fill="var(--danger)">↓</text>
      <rect x="24" y="114" width="240" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="144" y="135" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Reused flag bit triggers dead code
      </text>
      <text x="144" y="161" textAnchor="middle" fontSize="12" fill="var(--danger)">↓</text>
      <rect x="24" y="166" width="240" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="144" y="183" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        4M unthrottled orders · no kill switch
      </text>

      {/* Panel 2: Linux Futex CVE-2014-3153 */}
      <rect x="288" y="10" width="264" height="192" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="300" y="31" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Futex PI Race (CVE-2014-3153)
      </text>
      <text x="300" y="47" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Linux kernel stack UAF (Towelroot)
      </text>
      <rect x="300" y="60" width="240" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="81" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Waiter puts stack node on PI list
      </text>
      <text x="420" y="107" textAnchor="middle" fontSize="12" fill="var(--warn)">↓</text>
      <rect x="300" y="114" width="240" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="420" y="135" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        futex_requeue leaves node dangling
      </text>
      <text x="420" y="161" textAnchor="middle" fontSize="12" fill="var(--danger)">↓</text>
      <rect x="300" y="166" width="240" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="420" y="183" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Syscall returns → dangling stack ptr!
      </text>

      {/* Panel 3: Kernel Ordering / RCU */}
      <rect x="564" y="10" width="264" height="192" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="576" y="31" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. Missing Barrier / READ_ONCE
      </text>
      <text x="576" y="47" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ARM64 / compiler tearing &amp; RCU bugs
      </text>
      <rect x="576" y="60" width="240" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="696" y="81" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Plain load or missing smp_wmb()
      </text>
      <text x="696" y="107" textAnchor="middle" fontSize="12" fill="var(--purple)">↓</text>
      <rect x="576" y="114" width="240" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="696" y="135" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        Passes x86-TSO CI (stronger order)
      </text>
      <text x="696" y="161" textAnchor="middle" fontSize="12" fill="var(--danger)">↓</text>
      <rect x="576" y="166" width="240" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="696" y="183" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Corrupts pointers on ARM64 / Graviton!
      </text>
    </svg>
  );
}

function FastTrackEpochSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between naive Vector Clock O(T) scan on every memory access and FastTrack O(1) scalar Epoch fast-path with adaptive inflation only on concurrent shared reads"
    >
      <defs>
        <marker id="ft-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Top/Left: Naive Vector Clock */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.3" fontWeight="700" fill="var(--danger)">
        A. Naive Vector Clocks (O(T) per Read/Write)
      </text>
      <text x="26" y="48" fontSize="9.3" fill="var(--text-muted)">
        Every address x stores full arrays Wₓ[0..T−1] and Rₓ[0..T−1]
      </text>

      <rect x="26" y="62" width="360" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="38" y="80" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Wₓ = [T0:4, T1:2, T2:9, T3:1, ... T63:5]
      </text>
      <text x="38" y="96" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        Check Wₓ ⊑ C_t loops over all 64 slots on EVERY store!
      </text>

      <rect x="26" y="116" width="360" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="38" y="134" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Rₓ = [T0:4, T1:8, T2:9, T3:1, ... T63:7]
      </text>
      <text x="38" y="150" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        64× memory amplification &amp; cache thrash in shadow memory
      </text>

      <text x="26" y="186" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Slowdown: 50×–100× → unusable on real servers
      </text>

      {/* Right: FastTrack (PLDI 2009) */}
      <rect x="416" y="10" width="412" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="32" fontSize="11.3" fontWeight="700" fill="var(--ok)">
        B. FastTrack Adaptive Epochs (O(1) Common Case)
      </text>
      <text x="430" y="48" fontSize="9.3" fill="var(--text-muted)">
        Epoch c@t = 1 scalar (clock c, tid t) · O(1) check: c ≤ C_u[t]
      </text>

      <rect x="430" y="62" width="384" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="442" y="80" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Write Epoch Wₓ = 9@T2  (ALWAYS 1 scalar!)
      </text>
      <text x="442" y="96" fontSize="9.1" fill="var(--text-secondary)">
        Race-free writes are totally ordered by ≺_hb → never need a vector
      </text>

      <rect x="430" y="116" width="176" height="48" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="518" y="136" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Exclusive Read: Rₓ = 7@T1
      </text>
      <text x="518" y="153" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        O(1) check &amp; update
      </text>

      <line x1="606" y1="140" x2="634" y2="140" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#ft-arr)" />

      <rect x="638" y="116" width="176" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="726" y="136" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Shared Reads: VC[0..T]
      </text>
      <text x="726" y="153" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Inflates only on overlap!
      </text>

      <text x="430" y="186" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        95%+ checks hit O(1) Epoch fast path → ~5–10× in TSan!
      </text>
    </svg>
  );
}

function LockdepGraphSvg() {
  return (
    <svg
      viewBox="0 0 840 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linux lockdep maintaining a directed graph of lock-class acquisition order edges and detecting a transitive AB-BA cycle or HARDIRQ inversion on the very first run without blocking"
    >
      <defs>
        <marker id="ld-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ld-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Lock Class Graph */}
      <rect x="12" y="10" width="440" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.3" fontWeight="700" fill="var(--accent)">
        A. Lock-Class Directed Graph (Catches Potential Cycles Early)
      </text>
      <text x="26" y="47" fontSize="9.2" fill="var(--text-muted)">
        Groups all instances (e.g. every inode-&gt;i_lock) into one Lock Class
      </text>

      {/* Nodes A, B, C */}
      <rect x="36" y="76" width="112" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="92" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Class A</text>
      <text x="92" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">inode-&gt;i_lock</text>

      <rect x="196" y="76" width="112" height="42" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="252" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">Class B</text>
      <text x="252" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">dcache_lock</text>

      <rect x="342" y="76" width="96" height="42" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="390" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Class C</text>
      <text x="390" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">lru_lock</text>

      {/* Forward edges A->B, B->C */}
      <line x1="148" y1="97" x2="192" y2="97" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ld-ok)" />
      <text x="170" y="88" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">T1</text>
      <line x1="308" y1="97" x2="338" y2="97" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ld-ok)" />
      <text x="323" y="88" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">T1</text>

      {/* Cycle back edge C->A */}
      <path d="M 390 118 C 390 154, 92 154, 92 122" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#ld-bad)" />
      <rect x="130" y="142" width="224" height="20" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="242" y="155.5" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T2 acquires C → A: CYCLE SPLAT (Zero Deadlock Needed!)
      </text>

      <text x="26" y="186" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Single-thread execution of both orders triggers warning immediately
      </text>

      {/* Right: IRQ Safety State */}
      <rect x="468" y="10" width="360" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="482" y="31" fontSize="11.3" fontWeight="700" fill="var(--warn)">
        B. IRQ-Context Inversion (HardIRQ Deadlock)
      </text>
      <rect x="482" y="48" width="332" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="494" y="66" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Process ctx: spin_lock(&amp;L)  (IRQs ON!)
      </text>
      <text x="494" y="82" fontSize="9" fill="var(--text-muted)">
        lockdep marks L as USED-IN-SOFTIRQ / HARDIRQ-UNSAFE
      </text>

      <rect x="482" y="102" width="332" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="494" y="120" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2. HardIRQ ctx: spin_lock(&amp;L) on SAME CPU!
      </text>
      <text x="494" y="136" fontSize="9" fill="var(--danger)">
        CPU spins forever waiting for itself to unlock L!
      </text>

      <rect x="482" y="156" width="332" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="648" y="176" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fix: spin_lock_irqsave(&amp;L, flags) disables local IRQs
      </text>
    </svg>
  );
}

export const dynamicRaceDetectionAndDisastersTopic: Topic = {
  id: 'dynamic-race-detection-and-disasters',
  number: '10.1',
  title: 'Dynamic Race Detection, Static Deadlocks & Historic Failures',
  summary:
    'Why stress tests miss exponential interleavings, dissected concurrency postmortems (Therac-25, Knight Capital, Linux futex/RCU CVEs), Vector Clocks, FastTrack O(1) epochs, Happens-Before false negatives, and Linux lockdep cycle detection.',
  status: 'ready',
  sections: [
    {
      id: 'concurrency-disasters-and-why-testing-fails',
      number: '10.1.1',
      title: 'Why Concurrency Testing Fails & Historic Failures',
      depth: 'concept',
      summary:
        'Combinatorial interleaving explosion, Heisenbugs, and causal postmortems of Therac-25 (1985), Knight Capital (2012), and Linux kernel concurrency CVEs.',
      prerequisites: [
        'Chapters 1–3 (Lost updates, Critical Sections, Atomics, Memory Reordering)',
        'Chapters 8–9 (OS preemption and async runtime scheduling)',
      ],
      terms: [
        'Heisenbug',
        'Schedule Space Explosion',
        'Therac-25 Race',
        'Knight Capital Flag Reuse',
        'CVE-2014-3153 (futex)',
      ],
      slides: [
        {
          id: 'heisenbug-interleaving-explosion',
          title: 'The Combinatorial Trap: Why Stress Tests Miss Rare Races',
          subtitle: 'Schedule space grows factorially with thread steps, while timing changes erase Heisenbugs',
          tag: 'Concept · Motivation',
          fragments: 3,
          takeaway:
            'With n threads of k steps each, total interleavings grow as (nk)! / (k!)ⁿ—so unguided CI stress runs explore a vanishingly tiny slice of behavior.',
          visual: (
            <div className="lab-card">
              <InterleavingExplosionSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">1. Factorial Schedule Growth</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Even 3 threads running 10 instructions each produce{' '}
                      <span className="mono">30! / (10!)³ ≈ 5.55 × 10¹²</span> interleavings. One million random CI
                      runs inspect less than <span className="mono">0.00002%</span> of the tree.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">2. Heisenbug Timing Shift</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>Heisenbug</strong> vanishes when observed: adding <code>printf</code>, logging, or a
                      debugger inserts syscalls and locks that alter thread timing, moving execution away from the
                      narrow race window.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">3. Weak Hardware Amplifies It</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      As Chapter 2 showed, x86-TSO forbids Load–Store reordering that ARM64 permits. Code tested on x86
                      laptops can pass 100% of CI runs yet silently corrupt memory on ARM64 servers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Principle vs. Testing Illusion:</strong> Traditional unit tests verify a single deterministic
                control-flow path. Concurrent programs do not fail on inputs alone—they fail on the cross-product of{' '}
                <em>inputs × thread schedules × weak-memory visibility orders</em>.
              </p>
              <Callout kind="invariant" title="Four-Layer Verification Defense">
                Because no single tool covers every defect class at acceptable cost, production teams layer four
                mechanisms: (1) dynamic sanitizers (TSan, <code>lockdep</code>) on integration suites, (2) systematic
                DPOR model checking (<code>loom</code>) + UB interpreters (<code>MIRI</code>) on core primitives, (3){' '}
                <code>TLA+</code> on protocol invariants, and (4) deterministic simulation (<code>Turmoil</code> /{' '}
                <code>MadSim</code>) on end-to-end distributed clusters.
              </Callout>
            </>
          ),
        },
        {
          id: 'therac-25-1985-race-postmortem',
          title: 'Postmortem 1: Therac-25 (1985–1987) — UI Race & 8-Bit Overflow',
          subtitle: 'Replacing physical hardware interlocks with unsynchronized shared memory cost six patients’ lives',
          tag: 'Concept · Historic Postmortem',
          takeaway:
            'Never share unsynchronized state between UI/control tasks and safety actuators, and never let an 8-bit fault counter wrap silently to zero.',
          visual: (
            <SequenceDiagram
              title="Therac-25 PDP-11 Concurrent Task Race (Leveson & Turner, 1993)"
              actors={[
                { id: 'ui', label: 'Operator / UI Task', sublabel: 'Treat Edit Loop' },
                { id: 'ram', label: 'Shared RAM', sublabel: 'Mode & Class3 Byte' },
                { id: 'hw', label: 'Magnet / Beam Task', sublabel: '8s Tphase Ramp' },
              ]}
              steps={[
                {
                  from: 'ui',
                  to: 'ram',
                  label: 'Operator types X (25 MeV X-ray) → Mode = X',
                  cost: 't = 0.0 s',
                  detail:
                    'UI writes X-ray mode to shared memory and starts magnet setup. In X-ray mode, a metal target/flattener must sit in the beam path to attenuate 25 MeV electrons.',
                },
                {
                  from: 'ram',
                  to: 'hw',
                  label: 'Magnet task reads Mode = X, begins 8 s magnet ramp',
                  cost: 't = 0.1 s',
                  detail:
                    'Magnet routine enters an 8-second Tphase loop to set bending magnets. It relies on a countdown flag rather than re-checking Mode continuously.',
                },
                {
                  from: 'ui',
                  to: 'ram',
                  label: 'Operator spots typo, hits ↑ + E (25 MeV Electron) in < 8 s!',
                  kind: 'fault',
                  cost: 't = 4.2 s',
                  detail:
                    'A fast typist edits the screen to Electron mode within the 8-second Tphase window. Shared Mode flips to E (retracting the attenuator target!), while the magnet countdown finishes unchecked.',
                },
                {
                  from: 'ram',
                  to: 'hw',
                  label: 'Class3 8-bit fault counter wraps 0xFF + 1 → 0x00 (Malfunction 54!)',
                  kind: 'fault',
                  cost: '256th pass',
                  detail:
                    'In a second concurrency/arithmetic defect, the shared 1-byte safety check variable Class3 incremented on every setup loop and overflowed from 255 to 0—which the beam interlock interpreted as "zero errors, safe to fire"!',
                },
                {
                  from: 'hw',
                  to: 'ram',
                  label: 'Fires raw 25 MeV electron beam WITHOUT target (~100× lethal dose)',
                  kind: 'fault',
                  cost: 'Catastrophic',
                  detail:
                    'Because physical hardware interlocks from Therac-20 had been removed in favor of software checks, the race delivered massive radiation overdoses across six accidents.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Canonical Software Safety Lesson (Leveson &amp; Turner, IEEE Computer 1993):</strong> Earlier
                Therac-20 machines had the exact same PDP-11 assembly race bug—but independent hardware interlocks blew a
                fuse before the beam could fire! Removing physical safety barriers and trusting ad-hoc shared variables
                turned a rare 8-second operator typing race into lethal physical harm.
              </p>
              <Callout kind="pitfall" title="Why Manual Testing Never Found Therac-25’s Race">
                Factory test operators took more than 8 seconds to verify and edit screens; only seasoned hospital
                technicians who memorized keystrokes typed <code>X → ↑ → E</code> fast enough to hit the race window.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'An Investigation of the Therac-25 Accidents',
              authors: 'Nancy G. Leveson & Clark S. Turner',
              venue: 'IEEE Computer (Vol. 26, No. 7)',
              year: 1993,
              note: 'Definitive root-cause analysis of the PDP-11 UI race and Class3 byte overflow.',
            },
          ],
        },
        {
          id: 'knight-capital-and-kernel-cves',
          title: 'Postmortem 2: Knight Capital (2012) & Linux Kernel Ordering CVEs',
          subtitle: 'From dead-flag reuse in distributed rollouts to dangling kernel stack waiters and missing barriers',
          tag: 'Concept · Production Incidents',
          fragments: 3,
          takeaway:
            'Flag-bit reuse, un-atomic rollout state, dangling stack pointers across futex requeue, and missing compiler/hardware barriers all manifest as silent production corruption.',
          visual: (
            <div className="lab-card">
              <PostmortemTaxonomySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Knight Capital (Aug 2012)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Config deployed to 8 servers, binary updated on only 7. Server #8 saw a repurposed{' '}
                      <code>Power Peg</code> bit flag and fired 4M unthrottled orders in 45 min—losing $440M.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Linux Futex &amp; TTY Races</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>CVE-2014-3153</strong> let <code>futex_requeue</code> leave a thread’s stack-allocated{' '}
                      <code>rt_mutex_waiter</code> linked after return (UAF privilege escalation);{' '}
                      <strong>CVE-2014-0196</strong> raced concurrent <code>n_tty_write</code> buffer edits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Memory-Ordering Regressions</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Replacing <code>READ_ONCE</code>/<code>smp_load_acquire</code> with plain loads lets compilers
                      hoist or tear pointer reads—passing x86 CI and breaking only on weakly ordered ARM64/POWER.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Theory-to-Practice Causal Bridge:</strong> Notice how CVE-2014-3153 connects directly to Chapter 5’s
                Safe Memory Reclamation rule: an object whose lifetime ends on function return (a stack variable) MUST
                NOT remain reachable from a shared concurrent structure! Linux kernel engineers pair{' '}
                <code>KCSAN</code> (Kernel Concurrency Sanitizer) and <code>LKMM</code> (Linux Kernel Memory Model,
                checked via <code>herd7</code> litmus tests) to catch missing <code>READ_ONCE</code>/<code>WRITE_ONCE</code>{' '}
                and barrier bugs before merge.
              </p>
            </>
          ),
        },
        {
          id: 'check-testing-and-disasters',
          title: 'Diagnostic Check: Why Stress Tests Miss Concurrency Bugs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.1',
          takeaway:
            'Unguided stress testing samples a negligible slice of (nk)!/(k!)ⁿ schedules and skews timing away from narrow race windows.',
          visual: (
            <CheckQuestion
              scenario="A lock-free queue passes 10,000 iterations of a 4-thread unit stress test in x86-64 CI for six months, then corrupts pointers once a week in production on 64-core ARM64 servers."
              prompt="Which root cause best explains why repeated CI stress tests missed this concurrency defect?"
              options={[
                {
                  id: 'a',
                  label: 'The compiler optimizes away non-atomic reads unless volatile is set',
                  detail: 'Adding volatile disables register caching and forces every race to appear.',
                },
                {
                  id: 'b',
                  label: 'Uncontended threads hit only a tiny fraction of the schedule space',
                  detail: 'Random timing leaves exponential interleaving branches and rare races untested.',
                },
                {
                  id: 'c',
                  label: 'Modern x86-64 hardware automatically serializes uncontended mutexes',
                  detail: 'Hardware store buffers hide data races until a second socket is connected.',
                },
                {
                  id: 'd',
                  label: 'Unit test assertions execute synchronously on a single OS thread',
                  detail: 'Test runners disable preemptive scheduling unless a debugger is attached.',
                },
              ]}
              correctId="b"
              explanation="With n threads and k steps, total schedules grow factorially as (nk)!/(k!)ⁿ, and uncontended runs hit almost identical timings—missing narrow preemption windows and ARM64 weak-memory reorderings that x86-TSO forbids."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Both Stress Tests and Naive Fixes Fail:</strong> Even 10,000 unit stress runs explore a
                tiny fraction of the factorial <code>(nk)! / (k!)ⁿ</code> interleaving tree—and on x86-64, hardware Total
                Store Order (TSO) preserves Store–Store and Load–Load order so missing <code>release/acquire</code>{' '}
                barriers stay masked until deployed on ARM64 (Option B).
              </p>
              <p>
                Review Chapter 2 for Option A: C/C++ <code>volatile</code> does <em>not</em> synchronize threads or emit
                hardware memory barriers; it only prevents compiler register caching for MMIO/signal registers. Options C
                and D also misstate hardware/test-runner behavior.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'vector-clocks-fasttrack-and-lockdep',
      number: '10.1.2',
      title: 'Vector Clocks, FastTrack & Static Lock-Graph Detectors',
      depth: 'mechanism',
      summary:
        'Tracking Happens-Before with Fidge–Mattern Vector Clocks, FastTrack O(1) scalar epochs, ThreadSanitizer shadow memory & false-negative blind spots, and Linux lockdep lock-class cycle graphs.',
      prerequisites: [
        'Section 10.1.1: Why stress testing misses rare schedules',
        'Chapter 2: Happens-Before (→hb), Sequenced-Before, Synchronizes-With',
        'Chapter 3: AB–BA circular wait deadlocks',
      ],
      terms: [
        'Vector Clock',
        'Epoch (c@t)',
        'FastTrack',
        'ThreadSanitizer (TSan)',
        'Eraser Lockset',
        'Linux lockdep',
      ],
      slides: [
        {
          id: 'happens-before-race-definition',
          title: 'Vector Clocks (Mattern / Fidge 1988): Computing Happens-Before',
          subtitle: 'Isomorphism between partial-order causality and element-wise vector comparison',
          tag: 'Mechanism · Formal Algorithm',
          takeaway:
            'Two conflicting accesses (at least one write) are a data race iff neither event’s Vector Clock dominates the other (V₁ ⋢ V₂ and V₂ ⋢ V₁).',
          visual: (
            <Derivation
              title="Vector Clock Rules & Worked 2-Thread Trace [T0, T1]"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Per-Thread & Per-Lock Clocks',
                  tex: 'C_t \\in \\mathbb{N}^T, \\quad L_m \\in \\mathbb{N}^T, \\quad V_1 \\sqsubseteq V_2 \\iff \\forall u: V_1[u] \\le V_2[u]',
                  note: 'Initially T0=[1,0], T1=[0,1], Lock m=[0,0]. Element-wise ≤ exactly captures Happens-Before (e₁ ≺_hb e₂ ⟺ V(e₁) ⊑ V(e₂)).',
                },
                {
                  label: 'T0 Writes x, Releases Mutex m',
                  tex: 'W_x \\leftarrow C_{T0} = [1, 0], \\quad L_m \\leftarrow C_{T0} = [1, 0], \\quad C_{T0}[0]\\mathord{++} \\Rightarrow [2, 0]',
                  note: 'Release snapshots T0’s vector into lock m (L_m = [1, 0]) and advances T0’s own clock component.',
                },
                {
                  label: 'T1 Acquires Mutex m (Synchronizes-With Join)',
                  tex: 'C_{T1} \\leftarrow C_{T1} \\sqcup L_m = [0, 1] \\sqcup [1, 0] = [\\max(0,1), \\max(1,0)] = [1, 1]',
                  note: 'Join (⊔) takes component-wise max, transferring T0’s causal knowledge [1, _] into T1!',
                },
                {
                  label: 'T1 Writes x (Race Check: Is Wₓ ⊑ C_T1?)',
                  tex: 'W_x = [1, 0] \\sqsubseteq [1, 1] = C_{T1} \\implies \\text{SAFE (No Race)}; \\quad \\text{else } W_x \\not\\sqsubseteq C_{T1} \\implies \\text{DATA RACE!}',
                  note: 'If T1 had skipped lock(m), C_T1 would remain [0, 1]; since 1 ≰ 0, W_x ⋢ C_T1 flags an instant race!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Formal Theorem (Fidge 1988; Mattern 1989):</strong> For any execution trace with program order
                and synchronization edges, <span className="mono">e₁ ≺_hb e₂</span> if and only if{' '}
                <span className="mono">V(e₁) ⊑ V(e₂)</span>. Moreover, if <span className="mono">e₁</span> and{' '}
                <span className="mono">e₂</span> live on threads <span className="mono">t₁ ≠ t₂</span>, checking{' '}
                <span className="mono">V(e₁)[t₁] ≤ V(e₂)[t₁]</span> alone suffices once <span className="mono">V(e₁)</span>{' '}
                is known to be <span className="mono">t₁</span>’s clock at <span className="mono">e₁</span>—the exact
                observation that enables FastTrack!
              </p>
            </>
          ),
          references: [
            {
              label: 'Virtual Time and Global States of Distributed Systems',
              authors: 'Friedemann Mattern',
              venue: 'Parallel and Distributed Algorithms (North-Holland)',
              year: 1989,
              note: 'Independent concurrent discovery with Colin Fidge (ACSC 1988) of Vector Clock partial-order isomorphism.',
            },
          ],
        },
        {
          id: 'fasttrack-epoch-optimization',
          title: 'FastTrack (PLDI 2009): Collapsing O(T) Vectors to O(1) Epochs',
          subtitle: 'Replacing per-variable thread arrays with a single scalar c@t on 95%+ of memory accesses',
          tag: 'Mechanism · Optimization',
          fragments: 3,
          takeaway:
            'Because race-free writes are totally ordered and most reads are thread-exclusive, FastTrack replaces O(T) vector scans with a single integer comparison c ≤ C_u[t].',
          visual: (
            <div className="lab-card">
              <FastTrackEpochSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Why Writes Need Only 1 Epoch</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Any two writes without <code>≺_hb</code> are already a race. Thus all prior writes in a race-free
                      run are totally ordered, so storing only the latest writer’s epoch <code>Wₓ = c@t</code> loses
                      zero information!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Adaptive Read Inflation</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>Rₓ</code> starts as one epoch <code>c@t</code>. If thread <code>u</code> reads concurrently
                      without ordering after <code>t</code>, FastTrack promotes <code>Rₓ</code> to a vector clock—then
                      collapses it back to a scalar on the next write!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">ThreadSanitizer Shadow Words</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      LLVM <code>TSan</code> / Go <code>-race</code> packs <code>(tid, epoch, size, is_write)</code> into
                      64-bit shadow cells per 8 B word—achieving ~5–10× CPU overhead instead of 100×.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Production CLI Usage (Compile &amp; Run):</strong>
              </p>
              <ul>
                <li>
                  <strong>C/C++:</strong> <code>clang++ -fsanitize=thread -g -O2 app.cpp -o app &amp;&amp; ./app</code>
                </li>
                <li>
                  <strong>Go:</strong> <code>go test -race ./...</code> (compiles with LLVM ThreadSanitizer runtime)
                </li>
                <li>
                  <strong>Rust:</strong> <code>RUSTFLAGS="-Z sanitizer=thread" cargo +nightly test --target x86_64-unknown-linux-gnu</code>
                </li>
              </ul>
              <Callout kind="production" title="TSan Shadow Memory Layout & Overhead">
                TSan maps each 8-byte aligned application memory word to a fixed number of 64-bit shadow slots (commonly
                4 slots = 32 B of shadow per 8 B of app RAM, ~4×–9× memory footprint) at a high virtual address range.
                Because updating shadow words is lock-free racy itself (benignly racing between shadow slots), TSan
                avoids taking a global lock on every load/store!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'FastTrack: Efficient and Precise Dynamic Race Detection',
              authors: 'Cormac Flanagan & Stephen N. Freund',
              venue: 'ACM SIGPLAN PLDI',
              year: 2009,
              note: 'Proved scalar epoch representation matches full Vector Clock precision at O(1) fast-path cost.',
            },
            {
              label: 'ThreadSanitizer: Data Race Detection in Practice',
              authors: 'Konstantin Serebryany & Timur Iskhodzhanov',
              venue: 'ACM WBIA (MICRO)',
              year: 2009,
              note: 'Foundation of LLVM/GCC -fsanitize=thread and Go’s -race detector.',
            },
          ],
        },
        {
          id: 'tsan-false-negatives-vs-lockset',
          title: 'Happens-Before Blind Spots vs. Eraser Locksets',
          subtitle: 'Why -fsanitize=thread reports ZERO false positives on modeled sync—but can miss real bugs!',
          tag: 'Mechanism · Soundness vs. Completeness',
          takeaway:
            'Happens-Before detectors suffer false negatives when incidental synchronization (or unexecuted branches) masks a missing lock in the observed trace.',
          visual: (
            <StateTrace
              title="Incidental Happens-Before Masking a Real Missing-Lock Race"
              columns={['Tracked State', 'Current Value', 'Detector Verdict']}
              steps={[
                {
                  label: 'T0 Writes x Under mu',
                  summary: 'T0 locks mu, writes x = 42, unlocks mu, then sends on channel done <- 1.',
                  status: 'normal',
                  state: {
                    'T0 Vector Clock': '[2, 0]',
                    'Wₓ (Write Epoch)': '1@T0',
                    'L_done (Channel)': '[2, 0]',
                    'Lockset C(x)': '{mu}',
                  },
                },
                {
                  label: 'T1 Reads x WITHOUT mu',
                  summary: 'BUGGY CODE: T1 forgets mu.Lock(), but happens to wait on <-done first in this run!',
                  status: 'normal',
                  state: {
                    'T0 Vector Clock': '[2, 0]',
                    'Wₓ (Write Epoch)': '1@T0',
                    'L_done (Channel)': '[2, 0]',
                    'Lockset C(x)': '{mu} ∩ ∅ = ∅!',
                  },
                },
                {
                  label: 'HB Join via <-done',
                  summary: '<-done joins L_done=[2,0] into T1’s clock → C_T1 = [2, 1].',
                  status: 'ok',
                  state: {
                    'T0 Vector Clock': '[2, 0]',
                    'Wₓ (Write Epoch)': '1@T0',
                    'C_T1 (after join)': '[2, 1]',
                    'Lockset C(x)': '∅ (VIOLATION!)',
                  },
                },
                {
                  label: 'TSan vs. Eraser Verdict',
                  summary: 'TSan checks 1 ≤ C_T1[0] (1 ≤ 2 → SAFE, FALSE NEGATIVE!). Eraser Lockset flags C(x) = ∅!',
                  status: 'fault',
                  state: {
                    'TSan (HB) Check': '1 ≤ 2 → PASS (MISSED!)',
                    'Eraser Lockset': 'C(x) = ∅ → BUG CAUGHT',
                    'If T1 runs before done': 'C_T1=[0,1] → 1 ≰ 0 RACE!',
                    'Lesson': 'HB only verifies observed schedule',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Eraser Lockset (Savage et al., SOSP 1997) vs. Happens-Before:</strong>
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Happens-Before (TSan / FastTrack)</th>
                    <th>Lockset (Eraser)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>False Positives</td>
                    <td>Zero (if all sync primitives are instrumented)</td>
                    <td>High on lock-free queues, fork/join, or signal handoffs</td>
                  </tr>
                  <tr>
                    <td>False Negatives</td>
                    <td>Yes — misses unexecuted paths &amp; incidental sync</td>
                    <td>Low — catches missing locks on any run touching both accesses</td>
                  </tr>
                  <tr>
                    <td>Modern Use</td>
                    <td><code>-fsanitize=thread</code>, <code>go test -race</code></td>
                    <td>Static analyzers / hybrid lockset+HB checkers</td>
                  </tr>
                </tbody>
              </table>
            </>
          ),
          references: [
            {
              label: 'Eraser: A Dynamic Data Race Detector for Multithreaded Programs',
              authors: 'Stefan Savage, Michael Burrows, Greg Nelson, Patrick Sobalvarro, Thomas Anderson',
              venue: 'ACM TOCS / SOSP',
              year: 1997,
              note: 'Introduced lockset intersection C(v) for catching missing-lock races across schedules.',
            },
          ],
        },
        {
          id: 'linux-lockdep-static-cycle-graphs',
          title: 'Deadlock Verification Without Deadlocking: Linux lockdep',
          subtitle: 'Maintaining a transitive lock-class graph and IRQ safety state across every acquisition',
          tag: 'Mechanism · Deadlock Graphs',
          fragments: 2,
          takeaway:
            'Linux lockdep proves deadlock-freedom across lock classes on the very first run of reversed lock orders—before two threads ever collide.',
          visual: (
            <div className="lab-card">
              <LockdepGraphSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Lock Classes Beat Per-Object Explosion</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Checking edges per individual <code>struct inode</code> would track millions of nodes.{' '}
                      <code>lockdep</code> keys vertices by static initialization site (<strong>Lock Class</strong>),
                      catching <code>A → B</code> then <code>B → A</code> even on completely different instances!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Transitive Closure + Nested Subclasses</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Valid hand-over-hand locking (Chapter 3) acquires two locks of the <em>same</em> class in parent →
                      child order—requiring explicit <code>spin_lock_nested(child, SINGLE_DEPTH_NESTING)</code>{' '}
                      annotations so <code>lockdep</code> does not flag a false self-cycle.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking Through Both Halves of the lockdep Diagram:</strong> Panel A shows how{' '}
                <code>lockdep</code> builds a directed graph over <em>Lock Classes</em> (grouping all{' '}
                <code>inode-&gt;i_lock</code> instances into one node so it never explodes with object count). As soon
                as any thread runs <code>C → A</code> after an earlier thread ran <code>A → B → C</code>,{' '}
                <code>lockdep</code> flags the transitive cycle immediately—without ever needing two threads to deadlock
                simultaneously! Panel B shows how <code>lockdep</code> also catches IRQ-context inversions (acquiring a
                lock with IRQs enabled and then re-acquiring it inside a HardIRQ handler on the same CPU).
              </p>
              <p>
                <strong>Kernel Practitioner Habit:</strong> Enable <code>CONFIG_PROVE_LOCKING=y</code> and{' '}
                <code>CONFIG_LOCKDEP=y</code> in staging/CI kernels (never in latency-critical prod, as{' '}
                <code>lockdep</code> adds ~2–5× lock overhead and disables itself after the first splat). In userspace
                Rust/C++, similar cycle checks exist via <code>parking_lot::deadlock</code> background thread scanning
                or clang <code>-Wthread-safety</code> (<code>GUARDED_BY</code> / <code>ACQUIRED_AFTER</code> static
                capability annotations!).
              </p>
            </>
          ),
        },
        {
          id: 'check-fasttrack-and-lockdep',
          title: 'Diagnostic Check: FastTrack & Happens-Before Blind Spots',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.2',
          takeaway:
            'Dynamic Happens-Before sanitizers only analyze causal edges present in the observed run; incidental channel or lock ordering can hide real missing-lock bugs.',
          visual: (
            <CheckQuestion
              scenario="A Go engineer writes cache[k] = v inside mu.Lock(); ... mu.Unlock() in Goroutine A, and forgets to acquire mu in Goroutine B before reading cache[k]. On CI, go test -race passes 100% because Goroutine A always sends ready <- true right before Goroutine B reads."
              prompt="Why does go test -race fail to report the missing-mutex data race during CI?"
              options={[
                {
                  id: 'a',
                  label: 'FastTrack collapses shared reads to one scalar and drops old writes',
                  detail: 'Epoch compression discards read history whenever two cores share a cache line.',
                },
                {
                  id: 'b',
                  label: 'Shadow memory only instruments heap allocations larger than 64 B',
                  detail: 'Stack variables and inline structs bypass ThreadSanitizer vector clocks.',
                },
                {
                  id: 'c',
                  label: 'The channel send creates an incidental Happens-Before edge in this run',
                  detail: 'Happens-Before detectors only report races unobserved along synced paths.',
                },
                {
                  id: 'd',
                  label: 'The Go race detector suppresses warnings on variables guarded by mutex',
                  detail: 'go test -race requires explicit memory barriers around unlocked reads.',
                },
              ]}
              correctId="c"
              explanation="Because Goroutine A executes ready <- true and Goroutine B receives <-ready in every CI run, the channel Synchronizes-With edge establishes write →hb read in Goroutine B's Vector Clock—masking the missing mutex until a later request reads cache[k] concurrently without waiting on ready."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why go test -race Stays Silent Until Production:</strong> Go’s race detector (backed by
                FastTrack/TSan) builds Vector Clocks purely from the synchronization edges observed in that run. Because
                Goroutine A’s send on <code>ready</code> happens-before Goroutine B’s receive, TSan sees{' '}
                <code>write ≺_hb read</code> (Option C) and passes—even though Goroutine B forgot <code>mu.Lock()</code>!
                Option A is false (FastTrack preserves full precision for writes), Option B is false (TSan instruments
                all accesses), and Option D is false (Go’s race detector flags unlocked reads whenever no HB edge exists).
              </p>
              <p>
                Contrast this with <strong>Eraser Locksets</strong> or systematic model checkers (<code>loom</code> /{' '}
                <code>shuttle</code>) covered next in Topic 10.2, which explore schedules where Goroutine B runs{' '}
                <em>without</em> waiting on the incidental path!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
