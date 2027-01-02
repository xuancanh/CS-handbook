import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { TieredJitAndGcLab } from './labs/TieredJitAndGcLab';

export function LostObjectBugSvg() {
  const panels = [
    {
      title: 'Step 0 · Start of Mark',
      sub: 'Root=Black, A=Gray, C=White',
      x: 18,
      rootTone: 'purple' as const,
      aTone: 'warn' as const,
      cTone: 'default' as const,
      edges: [
        { x1: 100, y1: 101, x2: 61, y2: 147, color: 'var(--text-muted)', dash: false },
        { x1: 86, y1: 165, x2: 139, y2: 165, color: 'var(--ok)', dash: false },
      ],
      caption: 'A -> C keeps C reachable.',
    },
    {
      title: 'Step 1 · Root.extra = C',
      sub: 'Black -> White edge created!',
      x: 222,
      rootTone: 'purple' as const,
      aTone: 'warn' as const,
      cTone: 'default' as const,
      edges: [
        { x1: 304, y1: 101, x2: 265, y2: 147, color: 'var(--text-muted)', dash: false },
        { x1: 290, y1: 165, x2: 343, y2: 165, color: 'var(--ok)', dash: false },
        { x1: 332, y1: 101, x2: 371, y2: 147, color: 'var(--danger)', dash: false },
      ],
      caption: 'Root will NOT be re-scanned.',
    },
    {
      title: 'Step 2 · A.next = null',
      sub: 'Last Gray -> White cut!',
      x: 426,
      rootTone: 'purple' as const,
      aTone: 'warn' as const,
      cTone: 'danger' as const,
      edges: [
        { x1: 508, y1: 101, x2: 469, y2: 147, color: 'var(--text-muted)', dash: false },
        { x1: 494, y1: 165, x2: 547, y2: 165, color: 'var(--danger)', dash: true },
        { x1: 536, y1: 101, x2: 575, y2: 147, color: 'var(--danger)', dash: false },
      ],
      caption: 'No Gray object reaches C!',
    },
    {
      title: 'Step 3 · Sweep Frees C!',
      sub: 'A turns Black; C stays White',
      x: 630,
      rootTone: 'purple' as const,
      aTone: 'purple' as const,
      cTone: 'danger' as const,
      edges: [
        { x1: 712, y1: 101, x2: 673, y2: 147, color: 'var(--text-muted)', dash: false },
        { x1: 740, y1: 101, x2: 779, y2: 147, color: 'var(--danger)', dash: true },
      ],
      caption: 'BUG: Dangling live pointer!',
    },
  ];

  const tone = {
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    default: { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' },
    danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)' },
  };

  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Four-panel trace of the Tri-Color Lost-Object Bug showing Root Black, A Gray, and C White as mutator writes Root.extra = C and A.next = null without a write barrier, causing C to be freed while still live"
    >
      <defs>
        <marker id="lost-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="lost-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="lost-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="216"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="22" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
        The Lost-Object Bug (NO Write Barrier): Why Concurrent GC Needs Barriers
      </text>

      {panels.map((p) => {
        const cx = p.x + 96;
        const rT = tone[p.rootTone];
        const aT = tone[p.aTone];
        const cT = tone[p.cTone];
        return (
          <g key={p.title}>
            <rect
              x={p.x}
              y={40}
              width="192"
              height="172"
              rx="8"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
              strokeWidth="1.2"
            />
            <text x={cx} y={56} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
              {p.title}
            </text>
            <text x={cx} y={69} textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
              {p.sub}
            </text>

            {/* Edges */}
            {p.edges.map((e, i) => {
              const marker =
                e.color === 'var(--danger)'
                  ? 'url(#lost-danger)'
                  : e.color === 'var(--ok)'
                  ? 'url(#lost-ok)'
                  : 'url(#lost-muted)';
              return (
                <line
                  key={i}
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke={e.color}
                  strokeWidth="1.7"
                  strokeDasharray={e.dash ? '4 3' : undefined}
                  markerEnd={marker}
                />
              );
            })}

            {/* Root */}
            <rect x={cx - 32} y={77} width="64" height="24" rx="6" fill={rT.fill} stroke={rT.stroke} strokeWidth="1.4" />
            <text x={cx} y={92.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Root
            </text>

            {/* A */}
            <rect x={p.x + 14} y={150} width="54" height="30" rx="6" fill={aT.fill} stroke={aT.stroke} strokeWidth="1.4" />
            <text x={p.x + 41} y={163} textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Obj A
            </text>
            <text x={p.x + 41} y={175} textAnchor="middle" fontSize="7.8" fill={aT.stroke}>
              {p.aTone === 'purple' ? 'BLACK' : 'GRAY'}
            </text>

            {/* C */}
            <rect x={p.x + 124} y={150} width="54" height="30" rx="6" fill={cT.fill} stroke={cT.stroke} strokeWidth="1.4" />
            <text x={p.x + 151} y={163} textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Obj C
            </text>
            <text x={p.x + 151} y={175} textAnchor="middle" fontSize="7.8" fill={cT.stroke}>
              {p.title.startsWith('Step 3') ? 'FREED!' : 'WHITE'}
            </text>

            <rect x={p.x + 10} y={187} width="172" height="19" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x={cx} y={199.5} textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {p.caption}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ZgcColoredPointerSvg() {
  return (
    <svg
      viewBox="0 0 840 315"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Z Garbage Collector concurrent relocation and self-healing load barrier diagram showing fast path versus slow path Forwarding Table lookup and atomic Compare-And-Swap patching"
    >
      <defs>
        <marker
          id="comp-zgc-ok-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp-zgc-warn-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="comp-zgc-acc-arr"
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
        height="299"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.8" fontWeight="700" fill="var(--text)">
        ZGC Self-Healing Load Barrier: Concurrent Relocation Without Stop-The-World (STW) Pauses
      </text>

      {/* Step 1: Mutator Load */}
      <rect
        x="24"
        y="56"
        width="176"
        height="76"
        rx="8"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="112" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        1. Mutator Reference Load
      </text>
      <text x="112" y="98" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        mov rcx, [obj + 8]
      </text>
      <text x="112" y="116" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [Color | Addr] loaded
      </text>

      <line
        x1="200"
        y1="94"
        x2="246"
        y2="94"
        stroke="var(--accent)"
        strokeWidth="1.8"
        markerEnd="url(#comp-zgc-acc-arr)"
      />

      {/* Step 2: Color Bit Test */}
      <rect
        x="250"
        y="56"
        width="196"
        height="76"
        rx="8"
        fill="var(--purple-soft)"
        stroke="var(--purple)"
        strokeWidth="1.6"
      />
      <text x="348" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        2. Single-Instruction Test
      </text>
      <text x="348" y="98" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        test rcx, bad_color_mask
      </text>
      <text x="348" y="116" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0 memory derefs to check!
      </text>

      {/* Fast path connector right */}
      <line
        x1="446"
        y1="94"
        x2="554"
        y2="94"
        stroke="var(--ok)"
        strokeWidth="2"
        markerEnd="url(#comp-zgc-ok-arr)"
      />
      <rect x="454" y="68" width="92" height="19" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="500" y="81" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        GOOD (== 0)
      </text>

      {/* Step 3A: Fast Path */}
      <rect
        x="558"
        y="56"
        width="256"
        height="76"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="686" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        3A. Fast Path (1 Cycle, ~99% Hits)
      </text>
      <text x="686" y="98" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        fall through -&gt; dereference rcx
      </text>
      <text x="686" y="116" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        No stall · hardware branch predicted
      </text>

      {/* Slow path downward from Step 2 */}
      <line
        x1="348"
        y1="132"
        x2="348"
        y2="180"
        stroke="var(--danger)"
        strokeWidth="2"
        markerEnd="url(#comp-zgc-warn-arr)"
      />
      <rect x="358" y="146" width="110" height="19" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="413" y="159" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        BAD COLOR (!= 0)
      </text>

      {/* Step 3B: Slow Path */}
      <rect
        x="24"
        y="184"
        width="486"
        height="84"
        rx="8"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeWidth="1.6"
      />
      <text x="267" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        3B. Slow Path: Mark / Relocate &amp; Self-Heal Heap Slot
      </text>
      <text x="267" y="226" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1) Lookup old addr in Page Forwarding Table (or copy object now)
      </text>
      <text x="267" y="244" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        2) CAS(&amp;[obj+8], stale_ptr, [Remapped | new_addr]) -&gt; self-heals!
      </text>

      {/* Self-heal arrow back to fast path */}
      <line
        x1="510"
        y1="226"
        x2="554"
        y2="226"
        stroke="var(--ok)"
        strokeWidth="2"
        markerEnd="url(#comp-zgc-ok-arr)"
      />

      <rect
        x="558"
        y="184"
        width="256"
        height="84"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="686" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        4. Shenandoah Comparison
      </text>
      <text x="686" y="226" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Uncolored ptrs + Load-Ref Barrier
      </text>
      <text x="686" y="244" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        Uses SATB write barrier + fwd word
      </text>

      <text
        x="420"
        y="292"
        textAnchor="middle"
        fontSize="10"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Invariant: Every slow-path self-heal upgrades the heap slot with atomic Compare-And-Swap (CAS) so future reads pay zero cost
      </text>
    </svg>
  );
}

export const concurrentGcAndBarriersTopic: Topic = {
  id: 'comp-04-concurrent-gc',
  number: '10.2',
  title: 'Tracing Garbage Collection, Write Barriers & Concurrent Collectors',
  summary:
    'From GC Roots, the Lost-Object Bug, Tri-Color Marking invariants, generational card tables, and Snapshot-At-The-Beginning (SATB) write barriers to ZGC colored pointers, Shenandoah load barriers, and Reference Counting tradeoffs.',
  status: 'ready',
  sections: [
    {
      id: 'comp-04-tricolor-and-barriers',
      number: '10.2.1',
      title: 'Tracing GC, Tri-Color Invariant & Generational Write Barriers',
      depth: 'mechanism',
      summary:
        'Start from reachability basics, see the Lost-Object Bug on a 3-object trace, prove concurrent marking correctness with Dijkstra Tri-Color Invariants, and enforce them via SATB pre-write and card-table post-write barriers.',
      prerequisites: [
        'Basic pointers and graph reachability (atomic CAS, memory fences, safepoints, and GC roots are defined inline).',
      ],
      terms: [
        'GC Roots & Reachability',
        'Tri-Color Marking Abstraction',
        'Strong / Weak Tri-Color Invariant',
        'Generational Card-Table Write Barrier',
        'Snapshot-At-The-Beginning (SATB)',
        'Reference Counting (RC)',
      ],
      slides: [
        {
          id: 'gc-opening-onramp',
          title: 'What Problem Does Garbage Collection Solve?',
          subtitle:
            'Automatic reachability-based reclamation without use-after-free bugs — plus the three core GC families side by side',
          tag: 'On-Ramp · Starting From Zero',
          fragments: 2,
          takeaway:
            'Garbage collectors find unreachable heap objects starting from GC Roots; Mark–Sweep frees in place, Copying/Compacting packs survivors cleanly, and Reference Counting counts incoming pointers (needing help with cycles).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.7rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Mark–Sweep</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Trace everything reachable from <strong>GC Roots</strong> (marking live
                      objects), then walk the heap freeing unmarked slots onto a free list. Simple,
                      zero copying — but leaves <em>fragmentation</em> holes over time.
                    </p>
                  </div>
                  <div
                    className="panel-box"
                    style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}
                  >
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Copying / Compacting
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Copy live objects tightly together into fresh memory and discard the whole old
                      region in <code>O(1)</code>. Allocation becomes a fast bump-pointer, with zero
                      fragmentation — at the cost of updating pointers to moved objects.
                    </p>
                  </div>
                  <div
                    className="panel-box"
                    style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}
                  >
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Reference Counting (RC)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every object stores how many pointers point to it; when the count hits 0,
                      free immediately. Deterministic — <em>except</em> a cycle (<code>A &harr; B</code>)
                      keeps counts at 1 forever without a backup cycle detector!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">
                    Core Runtime &amp; Concurrency Terms for Topic 10.2 (Self-Contained)
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>GC Roots:</strong> Pointers guaranteed alive right now — CPU
                      registers, local stack variables, and global/static fields. Anything reachable
                      from a root by following pointers is <em>live</em>.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Mutator vs. Collector:</strong> The <em>mutator</em> is your
                      application code (it mutates the object graph). The <em>collector</em> is the
                      GC thread(s) finding and freeing unreachable objects.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Stop-The-World (STW):</strong> Pausing all mutator threads at{' '}
                      <strong>safepoints</strong> so the collector sees a frozen heap. Simple to
                      prove correct, but causes latency spikes on large heaps.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Atomic CAS &amp; Memory Fence:</strong> Single indivisible
                      Compare-And-Swap updates shared slots without locks; a fence stops CPU/compiler
                      reordering across cores during concurrent marking or relocation.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In manual languages like C, freeing an object too early creates a dangling pointer
                (use-after-free bug), while forgetting to free leaks memory. Automatic{' '}
                <strong>Garbage Collection (GC)</strong> asks one simple question: <em>can the
                program ever reach this object again?</em> Starting from <strong>GC Roots</strong>{' '}
                (stack variables, registers, globals), every object reachable by following pointers
                must stay alive; everything else is unreachable garbage.
              </p>
              <p>
                <strong>Top row (Step 1):</strong> Every production GC blends these three
                strategies. <strong>Mark–Sweep</strong> never moves objects, so pointers stay valid,
                but free space fragments like Swiss cheese. <strong>Copying / Compacting</strong>{' '}
                solves fragmentation and turns allocation into incrementing one pointer, but moving
                an object requires updating every reference pointing to it.{' '}
                <strong>Reference Counting</strong> avoids global scans, yet pays atomic updates on
                pointer copies and leaks self-referencing cycles (<code>A.next = B; B.next = A;</code>)
                unless paired with a tracing cycle collector.
              </p>
              <p>
                <strong>Bottom box (Step 2):</strong> Classic collectors simply froze every
                application thread (<strong>Stop-The-World</strong>) while tracing. On a 32 GB heap
                that can freeze a web server for seconds! The rest of Chapter 10 teaches how modern
                collectors let the <strong>mutator</strong> and <strong>collector</strong> run at
                the exact same time safely.
              </p>
            </>
          ),
        },
        {
          id: 'gc-vocab-primer',
          title: 'Vocabulary Primer: Tri-Color Marking & Write Barriers',
          subtitle:
            'Every Section 10.2.1 concept in plain English before we trace the Lost-Object Bug and barrier code',
          tag: 'Primer · Vocabulary Card',
          fragments: 0,
          takeaway:
            'Tri-color marking tracks GC progress (White/Gray/Black), write barriers keep concurrent mutators from hiding live objects, and card tables isolate old-to-young references.',
          visual: (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.5rem 0.75rem',
                fontSize: '0.78rem',
                color: 'var(--text-secondary)',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                <strong>Tri-Color Marking:</strong> Color every object: <strong>White</strong> =
                unseen (garbage if still White at end); <strong>Gray</strong> = seen, children not
                scanned yet; <strong>Black</strong> = seen, all children already scanned.
              </div>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                <strong>Strong Tri-Color Invariant:</strong> Strictly forbids any{' '}
                <code>Black &rarr; White</code> pointer edge, since Black objects are never
                re-scanned during the cycle.
              </div>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                <strong>Weak Tri-Color Invariant:</strong> Allows a <code>Black &rarr; White</code>{' '}
                edge <em>only if</em> some Gray object can still reach that White object through a
                chain of White edges.
              </div>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                <strong>Lost-Object Bug:</strong> The concurrency bug where a mutator hides a live
                White object by linking it to Black <em>and</em> unlinking the last Gray path —
                causing GC to free live memory!
              </div>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                <strong>Write Barrier vs. Read/Load Barrier:</strong> Tiny compiler-inserted hook
                around every pointer <em>store</em> (<code>obj.f = x</code>) or pointer{' '}
                <em>load</em> (<code>x = obj.f</code>) so GC observes graph changes in real time.
              </div>
              <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                <strong>Card Table / Remembered Set:</strong> Byte array with 1 byte per 512 bytes
                of Old-gen heap. A post-write barrier marks a byte &ldquo;dirty&rdquo; on an
                Old&rarr;Young store so Minor GC skips scanning clean Old memory.
              </div>
              <div
                className="panel-box"
                style={{ minWidth: 0, padding: '0.55rem 0.75rem', gridColumn: '1 / -1' }}
              >
                <strong>SATB (Snapshot-At-The-Beginning):</strong> Pre-write barrier strategy used
                by G1 and Shenandoah. Whenever a mutator is about to <em>overwrite</em> a pointer,
                it saves the <em>old</em> target onto a queue first — logically preserving a
                snapshot of every object reachable when marking started.
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of these seven terms as your vocabulary card for the rest of Section 10.2.1.
                Read them once quickly — then immediately watch them come alive on the next three
                slides!
              </p>
              <p>
                A helpful everyday analogy for <strong>Tri-Color Marking</strong> is exploring a
                city: <strong>White</strong> houses haven&apos;t been discovered yet,{' '}
                <strong>Gray</strong> houses are on your &ldquo;to-visit&rdquo; checklist, and{' '}
                <strong>Black</strong> houses have already been checked along with every address
                written inside them. When the checklist (Gray set) becomes empty, every house that
                is still White is unreachable garbage.
              </p>
              <p>
                The entire difficulty of <em>concurrent</em> GC is that your application (the
                mutator) keeps rewriting address labels while you are walking the city! A{' '}
                <strong>Write Barrier</strong> makes sure any rewrite notifies the collector; a{' '}
                <strong>Card Table</strong> keeps track of which old-generation neighborhoods got
                pointers to brand-new young-generation objects; and <strong>SATB</strong> saves a
                copy of any address you are about to erase so you never miss a live house.
              </p>
            </>
          ),
        },
        {
          id: 'lost-object-bug-trace',
          title: 'Concrete 3-Object Trace: The Lost-Object Bug',
          subtitle:
            'Watching how just two innocent pointer writes silently free a live object during concurrent marking',
          tag: 'Concept · Concrete Trace',
          fragments: 0,
          takeaway:
            'A live White object is lost only when BOTH conditions happen during concurrent mark: (1) a Black object gains a pointer to it, AND (2) every Gray-to-White path protecting it is deleted.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <LostObjectBugSvg />
              <StateTrace
                title="Exact 3-Object Interleaving Without a Write Barrier"
                columns={['Component', 'State After Step', 'Tri-Color Status']}
                steps={[
                  {
                    label: '0. Initial Snapshot',
                    status: 'ok',
                    summary: 'Root is already scanned (Black), Obj A is queued (Gray), Obj C is unseen (White).',
                    state: {
                      'Pointers': 'Root -> A -> C',
                      'Colors': 'Root=Black, A=Gray, C=White',
                      'Danger?': 'NO — Gray A still reaches C',
                    },
                  },
                  {
                    label: '1. Root.extra = C',
                    status: 'normal',
                    summary: 'Mutator copies reference C into Black Root. Root will NOT be scanned again!',
                    state: {
                      'Pointers': 'Root -> A -> C AND Root -> C',
                      'Colors': 'Root=Black, A=Gray, C=White',
                      'Danger?': 'WARNING — Black->White edge exists!',
                    },
                  },
                  {
                    label: '2. A.next = null',
                    status: 'fault',
                    summary: 'Mutator deletes A -> C. Now NO Gray object can reach C even though Root points to C!',
                    state: {
                      'Pointers': 'Root -> A (null) AND Root -> C',
                      'Colors': 'Root=Black, A=Gray, C=White',
                      'Danger?': 'BROKEN — Both invariants violated!',
                    },
                  },
                  {
                    label: '3. Sweep Reclaims C',
                    status: 'fault',
                    summary: 'GC finishes scanning A (no children), marks A Black, and frees White C while Root.extra still points to it!',
                    state: {
                      'Pointers': 'Root.extra -> FREED MEMORY!',
                      'Colors': 'Root=Black, A=Black, C=FREED',
                      'Danger?': 'CATASTROPHIC — Use-after-free bug',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Read the four-panel SVG across the top from left to right — this single 3-object
                example is the entire reason concurrent GC write barriers exist!
              </p>
              <p>
                <strong>Step 0 (Start):</strong> The collector already scanned <code>Root</code>{' '}
                (so <code>Root</code> is <strong>Black</strong> and won&apos;t be visited again).{' '}
                <code>Obj A</code> is on the collector&apos;s queue (<strong>Gray</strong>), and{' '}
                <code>Obj C</code> has not been seen yet (<strong>White</strong>). Right now{' '}
                <code>C</code> is completely safe because <code>A.next</code> points to{' '}
                <code>C</code>.
              </p>
              <p>
                <strong>Step 1 (<code>Root.extra = C</code>):</strong> Application code stores{' '}
                <code>C</code> into <code>Root.extra</code>. That creates a direct{' '}
                <code>Black &rarr; White</code> edge. Notice <code>C</code> is <em>not</em> lost
                yet — the green edge <code>A &rarr; C</code> still protects it!
              </p>
              <p>
                <strong>Step 2 (<code>A.next = null</code>):</strong> Application code clears{' '}
                <code>A.next</code>. Now the dashed red line is gone, so <em>no Gray object</em>{' '}
                can reach <code>C</code> anymore.
              </p>
              <p>
                <strong>Step 3 (Sweep):</strong> The collector pops <code>A</code>, sees{' '}
                <code>A.next == null</code>, turns <code>A</code> Black, empties the Gray queue, and
                sweeps every remaining White object. <strong><code>Obj C</code> gets freed while{' '}
                <code>Root.extra</code> still points to it!</strong>
              </p>
              <p>
                To prevent this, collectors simply break <em>either</em> condition:
                <strong> Dijkstra&apos;s insertion barrier</strong> (used by Go) catches Step 1 and
                shades <code>C</code> Gray when written into <code>Root.extra</code>;{' '}
                <strong>Yuasa&apos;s SATB deletion barrier</strong> (used by G1 and Shenandoah)
                catches Step 2 and saves <code>C</code> before <code>A.next = null</code> erases
                it!
              </p>
            </>
          ),
        },
        {
          id: 'tracing-gc-tricolor-and-rc',
          title: 'Tracing GC vs. Reference Counting & The Tri-Color Invariant',
          subtitle:
            'Formalizing concurrent Garbage Collection (GC) reachability via White/Grey/Black invariants and contrasting O(L) live tracing against Reference Counting (RC)',
          tag: 'Mechanism · Tri-Color Formalism',
          fragments: 0,
          takeaway:
            'Tracing GC work scales strictly with live heap objects O(L) and handles cycles automatically; concurrent mutators are safe whenever either the Strong or Weak Tri-Color Invariant holds.',
          visual: (
            <Derivation
              title="Tri-Color Marking Invariants & Tracing vs. Reference Counting Complexity"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Tri-Color Heap Partition (White / Grey / Black)',
                  tex: '\\text{Heap} = W \\sqcup G \\sqcup B,\\quad \\text{Roots} \\subseteq G \\cup B',
                  note: 'White = unvisited (garbage if still White at end); Grey = reachable, fields unscanned; Black = reachable, all fields already scanned.',
                },
                {
                  label: '2. Strong Tri-Color Invariant (No Black -> White)',
                  tex: '\\forall b \\in B,\\; \\forall w \\in W:\\; (b \\to w) \\notin E',
                  note: 'Because Black objects are never re-scanned, a direct Black -> White pointer would lose live object w unless prevented or re-greyed.',
                },
                {
                  label: '3. Weak Tri-Color Invariant (Grey Protection Path)',
                  tex: '\\forall (b \\to w) \\in B \\times W:\\; \\exists g \\in G\\text{ such that } g \\rightsquigarrow_W w',
                  note: 'A Black -> White edge is still safe as long as at least one Grey object can reach w through White edges (SATB preserves this path!).',
                },
                {
                  label: '4. Tracing GC O(L) vs. Reference Counting (RC)',
                  tex: 'T_{\\text{trace}} = O(|L|), \\qquad T_{\\text{RC}} = O(\\text{writes}) + \\text{CycleScan}',
                  note: 'Tracing only visits live data L (dead garbage is free to skip!), whereas RC pays atomic inc/dec cache-line contention on pointer writes and needs backup cycle tracing.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Now translate the 3-object bug you just saw into four crisp mathematical rules —
                click through each step and read every symbol in plain English:
              </p>
              <p>
                <strong>Step 1 (Partition):</strong> The disjoint-union symbol <code>⊔</code> says
                every object on the heap is strictly <em>one</em> of White (<code>W</code>), Grey (
                <code>G</code>), or Black (<code>B</code>). All GC Roots start in <code>G ∪ B</code>{' '}
                (either queued to scan or already scanned).
              </p>
              <p>
                <strong>Step 2 (Strong Invariant):</strong> Read <code>∀b ∈ B, ∀w ∈ W: (b → w) ∉ E</code>{' '}
                as: &ldquo;For every Black object <code>b</code> and every White object{' '}
                <code>w</code>, there is NO pointer edge from <code>b</code> to <code>w</code>.&rdquo;
                That blocks Step 1 of the Lost-Object Bug (<code>Root.extra = C</code>) before it
                can happen.
              </p>
              <p>
                <strong>Step 3 (Weak Invariant):</strong> Sometimes blocking{' '}
                <code>Black → White</code> is too strict. The Weak Invariant says a{' '}
                <code>b → w</code> edge <em>is allowed</em> as long as there exists (<code>∃</code>)
                some Grey object <code>g</code> with a path of White objects (
                <code>g ⇝_W w</code>) reaching <code>w</code>. That corresponds to Step 1 of our
                trace (<code>Root → C</code> exists, yet Grey <code>A → C</code> still protects{' '}
                <code>C</code>)!
              </p>
              <p>
                <strong>Step 4 (Complexity Duality):</strong> <code>O(|L|)</code> means tracing GC
                touches only <em>live</em> objects <code>L</code> — if 95% of temporary objects die
                immediately, a copying nursery GC literally never touches them! In contrast,{' '}
                <strong>Reference Counting (RC)</strong> updates a counter on every pointer write
                (causing atomic cache-line bouncing across CPU cores) and still needs a backup cycle
                scanner. Note also that freeing the head of a million-node linked list under RC can
                trigger a recursive deallocation pause unless deferred!
              </p>
              <Callout kind="invariant" title="Bacon–Cheng–Rajan Duality (2004)">
                Tracing GC and Reference Counting are formal duals: tracing traverses{' '}
                <strong>live objects</strong> from roots (<code>O(|L|)</code>), while RC tracks{' '}
                <strong>dead mutations</strong> from decrements. High-throughput systems (JVM, Go,
                V8, .NET) favor generational tracing because dead short-lived allocations cost zero
                reclamation work, whereas Swift/CPython use RC + cycle detectors for deterministic
                destruction and tight memory footprints.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On-the-Fly Garbage Collection: An Exercise in Cooperation',
              authors: 'Dijkstra, E. W., Lamport, L., Martin, A. J., Scholten, C. S., & Steffens, E. F. M.',
              venue: 'Communications of the ACM, 21(11), pp. 966–975',
              year: 1978,
              note: 'Introduced the Tri-Color Marking abstraction for concurrent collectors.',
            },
            {
              label: 'A Unified Theory of Garbage Collection',
              authors: 'Bacon, D. F., Cheng, P., & Rajan, V. T.',
              venue: 'ACM OOPSLA, pp. 50–68',
              year: 2004,
              note: 'Proved Tracing and Reference Counting are duals of a single reachability graph algorithm.',
            },
          ],
          terms: [
            'Tri-Color Marking Abstraction',
            'Strong / Weak Tri-Color Invariant',
            'Reference Counting (RC)',
          ],
        },
        {
          id: 'generational-card-table-and-satb',
          title: 'Generational Card-Table Write Barriers & SATB Snapshots',
          subtitle:
            'How post-write Card Tables isolate Minor Garbage Collection (GC) and how Snapshot-At-The-Beginning (SATB) pre-write barriers preserve concurrent marks',
          tag: 'Mechanism · Write Barriers',
          fragments: 0,
          takeaway:
            'A Card-Table post-write barrier dirties 512-byte old-generation stripes so Minor GC scans only modified cards; an SATB pre-write barrier logs overwritten targets to uphold the Weak Tri-Color Invariant.',
          visual: (
            <CodeWalkthrough
              title="Production GC Write Barriers: Generational Card Table & SATB Pre-Write"
              filename="gc_write_barriers.c"
              language="c"
              code={`// 1. Generational Post-Write Barrier (Remembered Set Card Table)
void post_write_barrier(Obj *src, Obj **slot, Obj *new_val) {
    *slot = new_val;
    if (is_old(src) && is_young(new_val)) {
        uint8_t *card = &card_table[(uintptr_t)src >> 9]; // 1 byte per 512B card
        if (*card != DIRTY_CARD) *card = DIRTY_CARD;       // Conditional avoids cache bounce!
    }
}

// 2. Concurrent Snapshot-At-The-Beginning (SATB) Pre-Write Barrier (Garbage-First G1 / Shenandoah)
void satb_pre_write_barrier(Obj **slot, Obj *new_val) {
    if (gc_concurrent_marking_active) {
        Obj *old_val = *slot;                 // Capture target BEFORE edge is destroyed!
        if (old_val != NULL) {
            satb_thread_buffer_push(old_val); // Keeps old_val Grey in logical snapshot
        }
    }
    *slot = new_val;
}`}
              steps={[
                {
                  title: 'Generational Card-Table Indexing',
                  tag: 'Lines 2–7',
                  lines: [2, 3, 4, 5, 6, 7],
                  explanation:
                    'Under the Weak Generational Hypothesis (80–98% of objects die young), Minor GC collects only the Nursery. To avoid scanning gigabytes of Old-gen objects for Old->Young pointers, every pointer write marks a 1-byte card covering 512 bytes of Old memory.',
                },
                {
                  title: 'Conditional Card Dirtying (No False Sharing)',
                  tag: 'Line 6',
                  lines: [5, 6],
                  explanation:
                    'Writing *card = DIRTY unconditionally invalidates a shared 64-byte CPU cache line across all mutator threads (covering 32 KB of heap!). Checking if (*card != DIRTY_CARD) turns hot repeated writes into read-only shared L1 hits.',
                },
                {
                  title: 'SATB Pre-Write Snapshot Capture',
                  tag: 'Lines 11–18',
                  lines: [11, 12, 13, 14, 15, 16, 17, 18],
                  explanation:
                    'During concurrent marking, a mutator deleting edge A->C while inserting Black_Root->C could hide C. SATB reads old_val = *slot BEFORE overwriting it and pushes C onto a thread-local buffer, guaranteeing every object alive at mark start stays reachable.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the exact timing difference between these two C functions — one runs{' '}
                <em>after</em> the pointer write (<strong>post-write</strong>), and the other runs{' '}
                <em>before</em> the pointer write (<strong>pre-write</strong>):
              </p>
              <p>
                <strong>Function 1 — Generational Post-Write Barrier (lines 2–7):</strong> Most
                objects die young (the <em>Weak Generational Hypothesis</em>), so collectors keep
                brand-new objects in a small <strong>Nursery (Young gen)</strong> and survivors in
                the large <strong>Old gen</strong>. During a fast Minor GC, we want to scan only the
                Nursery — <em>except</em> what if an Old object points to a Young object? Rather than
                scanning gigabytes of Old memory, we divide Old memory into 512-byte chunks
                (&ldquo;cards&rdquo;). Right-shifting the address by 9 (<code>&gt;&gt; 9</code>,
                dividing by <code>2^9 = 512</code>) finds that object&apos;s 1-byte card entry.
              </p>
              <p>
                <strong>Why line 6 checks <code>if (*card != DIRTY_CARD)</code>:</strong> One
                64-byte CPU cache line holds 64 card bytes, covering{' '}
                <code>64 × 512B = 32 KB</code> of heap! Unconditionally writing{' '}
                <code>DIRTY_CARD</code> forces CPU cores to bounce that cache line back and forth on
                every store. Checking first turns repeat writes into harmless read-only L1 cache
                hits.
              </p>
              <p>
                <strong>Function 2 — SATB Pre-Write Barrier (lines 11–18):</strong> When concurrent
                marking is active, look at line 13: <code>Obj *old_val = *slot;</code> executes{' '}
                <em>before</em> line 18 overwrites <code>*slot = new_val;</code>! Remember Step 2 of
                the Lost-Object Bug (<code>A.next = null</code>): pushing <code>old_val</code> (
                <code>C</code>) onto a <strong>thread-local buffer</strong> (no lock contention with
                other threads!) saves <code>C</code> so a GC worker will mark it later.
              </p>
              <Callout kind="pitfall" title="Floating Garbage in SATB">
                Because Snapshot-At-The-Beginning (SATB) preserves every object reachable when
                marking began — even if your app drops its last reference mid-cycle — those newly
                dead objects survive as <em>floating garbage</em> until the next GC cycle. In
                exchange, SATB never has to Stop-The-World to re-scan Black objects!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Real-Time Garbage Collection on General-Purpose Machines',
              authors: 'Yuasa, T.',
              venue: 'Journal of Systems and Software, 11(3), pp. 181–198',
              year: 1990,
              note: 'Origin of the Snapshot-At-The-Beginning (SATB) pre-write barrier.',
            },
            {
              label: 'Garbage-First Garbage Collection',
              authors: 'Detlefs, D., Flood, C., Heller, S., & Printezis, T.',
              venue: 'ACM ISMM, pp. 37–48',
              year: 2004,
              note: 'Combines region-based generational evacuation, card-table remembered sets, and SATB concurrent marking.',
            },
          ],
          terms: ['Generational Card-Table Write Barrier', 'Snapshot-At-The-Beginning (SATB)'],
        },
        {
          id: 'check-tricolor-satb-cardtable',
          title: 'Diagnostic Check: Tri-Color SATB & Card-Table Barriers',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.1',
          fragments: 0,
          takeaway:
            'SATB pre-write barriers log the old target before overwrite to uphold the Weak Tri-Color Invariant, while card tables dirty 512B stripes so Minor GC scans only modified old-gen regions.',
          visual: (
            <CheckQuestion
              scenario="A Garbage-First (G1) collector runs concurrent marking with an SATB barrier while mutators allocate into a generational Nursery backed by a 512-byte Card Table."
              prompt="What exact roles do the SATB pre-write barrier and the Card-Table post-write barrier play on a reference store?"
              options={[
                {
                  id: 'a',
                  label: 'Post-write barrier logs new_val; card table eliminates all SATB buffers',
                  detail: 'Marking new_val guarantees Black objects never reference White objects.',
                },
                {
                  id: 'b',
                  label: 'Pre-write barrier freezes mutator threads; card table stores object sizes',
                  detail: 'Blocking writes during mark avoids White-to-Grey transitions completely.',
                },
                {
                  id: 'c',
                  label: 'Post-write barrier marks Root Grey; card table tracks young-to-old edges',
                  detail: 'Re-scanning Black roots on every store skips generational remembered sets.',
                },
                {
                  id: 'd',
                  label: 'Pre-write SATB logs old target; card table dirties 512B old-to-young slots',
                  detail: 'Enqueueing old *slot preserves reachability; dirty cards bound Minor GC.',
                },
              ]}
              correctId="d"
              explanation="The SATB pre-write barrier reads *slot BEFORE the store overwrites it and pushes the old target to a local mark buffer, preserving the Weak Tri-Color Invariant without re-scanning Black objects. Separately, the generational post-write barrier dirties the 512-byte card covering Old-to-Young stores so Minor GC scans only dirty cards instead of the full Old generation."
            />
          ),
          notes: (
            <>
              <p>
                Review each option against the two C functions above:
              </p>
              <p>
                <strong>Why (a) is wrong:</strong> Logging <code>new_val</code> is a{' '}
                <em>Dijkstra insertion</em> strategy, not SATB — and card tables track generational{' '}
                <code>Old &rarr; Young</code> edges, a completely separate job from SATB&apos;s
                concurrent mark snapshot buffers.
              </p>
              <p>
                <strong>Why (b) is wrong:</strong> SATB specifically avoids freezing mutator threads
                (it just appends a pointer to a thread-local buffer), and card tables store dirty
                flags, not object sizes.
              </p>
              <p>
                <strong>Why (c) is wrong:</strong> The direction is reversed! Minor GC collects the
                Young generation, so it needs to remember <code>Old &rarr; Young</code> edges (not
                Young&rarr;Old).
              </p>
              <p>
                <strong>Why (d) is correct:</strong> The pre-write SATB hook reads the{' '}
                <em>previous</em> value of <code>*slot</code> before it is overwritten, preserving
                the Weak Tri-Color Invariant, while the post-write card-table barrier flags the
                512-byte Old stripe containing a new <code>Old &rarr; Young</code> edge.
              </p>
              <p>
                With concurrent marking and generational isolation solved, one giant pause source
                remains in G1: <strong>evacuating (compacting) objects</strong> still pauses
                mutators while copying live data! That brings us to ZGC and Shenandoah.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'comp-04-zgc-shenandoah-sota',
      number: '10.2.2',
      title: 'Concurrent Compaction: ZGC Colored Pointers, Shenandoah & Interactive Lab',
      depth: 'sota',
      summary:
        'Achieve sub-millisecond (< 1 ms) GC pauses even on multi-terabyte heaps using ZGC 64-bit Colored Pointers, self-healing Load Barriers, and Shenandoah Load-Reference Barriers—followed by our interactive JIT & GC lab.',
      prerequisites: [
        'Section 10.2.1 (Tri-Color Invariants & Barriers); virtual-memory page aliasing and TLB behavior are defined inline.',
      ],
      terms: [
        'Z Garbage Collector (ZGC)',
        'Colored Pointer',
        'Self-Healing Load Barrier',
        'Forwarding Table',
        'Shenandoah Load-Reference Barrier (LRB)',
      ],
      slides: [
        {
          id: 'concurrent-compaction-primer',
          title: 'Concurrent Compaction Primer: ZGC vs. Shenandoah',
          subtitle:
            'How sub-millisecond collectors copy live objects out of fragmented pages while application threads keep reading and writing them',
          tag: 'On-Ramp · Compaction Terms',
          fragments: 0,
          takeaway:
            'ZGC encodes phase color bits inside 64-bit pointers and checks them with a self-healing load barrier; Shenandoah keeps standard uncolored pointers and redirects loads via a Load-Reference Barrier (LRB).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Why Compaction Was the Last Big Pause</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Suppose GC moves an object from address <code>0x1000</code> to <code>0x8000</code>{' '}
                  while your app runs. If Thread B still holds the old pointer <code>0x1000</code>{' '}
                  and writes to it, the update vanishes! Both <strong>ZGC</strong> and{' '}
                  <strong>Shenandoah</strong> intercept pointer <em>reads</em> (a{' '}
                  <strong>load barrier</strong>) so no thread ever dereferences an outdated copy.
                </p>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    ZGC (Z Garbage Collector)
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '1.1rem',
                      fontSize: '0.79rem',
                      lineHeight: 1.55,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <li>
                      <strong>Colored Pointers:</strong> Stores GC phase bits directly inside unused
                      bits of every 64-bit object reference.
                    </li>
                    <li>
                      <strong>Load Barrier Self-Healing:</strong> Tests the color bits in 1 CPU
                      instruction; on a bad color, looks up the new address in an off-page{' '}
                      <em>Forwarding Table</em> and patches the heap slot via atomic CAS so future
                      loads stay fast.
                    </li>
                    <li>
                      <strong>Multi-Mapping &amp; Generational ZGC (JDK 21–24+):</strong> Classic
                      ZGC aliases 3 virtual address windows onto 1 physical RAM page (TLB tradeoff).
                      Generational ZGC (JEP 439, default in JDK 23 JEP 474, sole mode in JDK 24+)
                      adds Young/Old generations and moves metadata to low pointer bits.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Shenandoah GC
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '1.1rem',
                      fontSize: '0.79rem',
                      lineHeight: 1.55,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <li>
                      <strong>Uncolored Pointers:</strong> Keeps normal 32/64-bit addresses — so it
                      supports <em>compressed oops</em> (32-bit object pointers on smaller heaps to
                      save RAM).
                    </li>
                    <li>
                      <strong>Brooks Pointer (Classic):</strong> Added an extra forwarding pointer
                      word at the start of every object pointing either to itself or to its new
                      relocated copy.
                    </li>
                    <li>
                      <strong>Load-Reference Barrier (LRB, Modern):</strong> Replaces the Brooks
                      read-on-every-deref with a barrier on reference <em>load</em>: if an object is
                      in an evacuating region, resolve/copy it via the forwarding word, paired with
                      an SATB write barrier for marking.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every term you need for Section 10.2.2 fits right on this slide. Notice the shared
                breakthrough: both collectors turn &ldquo;is this object moved?&rdquo; into a tiny
                check at the moment a thread <em>loads</em> a reference from the heap into a CPU
                register.
              </p>
              <p>
                Compare the two columns carefully: <strong>ZGC</strong> says, &ldquo;put the GC
                status bits right inside the pointer itself so checking costs zero extra memory
                reads, and keep forwarding tables off-page so objects need zero header bloat.&rdquo;{' '}
                <strong>Shenandoah</strong> says, &ldquo;leave pointers untouched (so smaller JVMs
                can still use 32-bit compressed pointers), keep a forwarding pointer inside the
                object header when relocating, and pair an SATB write barrier with a Load-Reference
                Barrier (LRB).&rdquo;
              </p>
            </>
          ),
        },
        {
          id: 'zgc-colored-pointer-bitfield',
          title: 'ZGC 64-Bit Colored Pointers & Self-Healing Load Barriers',
          subtitle:
            'Encoding Garbage Collection (GC) state inside unused virtual pointer bits so Z Garbage Collector (ZGC) compacts concurrently in < 1 ms',
          tag: 'SOTA · Colored Pointers',
          fragments: 2,
          takeaway:
            'ZGC embeds Remapped / Marked0 / Marked1 metadata bits into 64-bit pointers so mutator load barriers detect relocated objects with one bit-test instruction and self-heal stale heap slots.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BitField
                title="Classic OpenJDK ZGC 64-Bit Colored Pointer Layout (4 TB Addressable Heap)"
                wordWidthLabel="64-bit object reference"
                defaultSelectedId="remapped"
                segments={[
                  {
                    id: 'unused',
                    bits: '63:46',
                    name: 'Unused / Zero',
                    value: '18 bits',
                    widthWeight: 2.2,
                    tone: 'default',
                    description:
                      'Upper 18 bits reserved (0 on x86-64/ARM64 user-space addresses; Generational ZGC repurposes low alignment/tag bits instead of high bits).',
                    hardwareEffect: 'Ignored or masked off before hardware dereference.',
                  },
                  {
                    id: 'finalizable',
                    bits: '45',
                    name: 'Finalizable',
                    value: 'F',
                    widthWeight: 1.0,
                    tone: 'purple',
                    description:
                      'Indicates the object is only reachable through a Java Finalizer / Reference queue.',
                    hardwareEffect: 'Checked by slow-path marking hooks.',
                  },
                  {
                    id: 'remapped',
                    bits: '44',
                    name: 'Remapped',
                    value: 'R',
                    widthWeight: 1.1,
                    tone: 'ok',
                    description:
                      'Indicates the reference is guaranteed NOT to point into the current relocation set (safe after compaction).',
                    hardwareEffect: 'Good color during relocation -> 0 slow-path traps.',
                  },
                  {
                    id: 'marked1',
                    bits: '43',
                    name: 'Marked1',
                    value: 'M1',
                    widthWeight: 1.1,
                    tone: 'warn',
                    description:
                      'Live-mark bit for odd concurrent GC cycles; flips cleanly with Marked0 every cycle so stale marks never need clearing!',
                    hardwareEffect: 'Odd-cycle good mark color.',
                  },
                  {
                    id: 'marked0',
                    bits: '42',
                    name: 'Marked0',
                    value: 'M0',
                    widthWeight: 1.1,
                    tone: 'accent',
                    description:
                      'Live-mark bit for even concurrent GC cycles.',
                    hardwareEffect: 'Even-cycle good mark color.',
                  },
                  {
                    id: 'addr',
                    bits: '41:0',
                    name: 'Object Virtual Address (4 TB)',
                    value: '0x0000_0080_1000',
                    widthWeight: 4.5,
                    tone: 'teal',
                    description:
                      '42-bit object offset supporting up to 4 TB (later extended to 16 TB) of virtual heap space.',
                    hardwareEffect:
                      'Mapped via virtual-memory multi-mapping: M0, M1, and Remapped addresses alias the same physical RAM pages.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Virtual-Memory Multi-Mapping</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Because classic ZGC stores color bits in <code>[45:42]</code>, setting{' '}
                      <code>Marked0</code> vs. <code>Remapped</code> changes the 64-bit virtual
                      address. ZGC maps all three virtual address windows onto the{' '}
                      <strong>exact same physical pages</strong> in the OS page table so a good-color
                      load can dereference directly without masking bits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Generational ZGC &amp; Self-Healing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      To lift multi-mapping virtual-address limits and add Young/Old generations
                      (JDK 21 JEP 439, default in JDK 23 JEP 474), <strong>Generational ZGC</strong>{' '}
                      shifts color metadata to low bits, strips colors on load via a fast shift/mask,
                      and retains <strong>self-healing</strong> atomic Compare-And-Swap (CAS)
                      patching on bad-color references.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <strong>64-bit classic ZGC pointer bitfield</strong> strictly from
                most-significant bit (MSB) <code>63</code> down to least-significant bit (LSB){' '}
                <code>0</code> (click any segment above to inspect it interactively):
              </p>
              <p>
                <strong>Bits 63:46 (18 bits — Unused / Zero):</strong> Current 64-bit CPUs only
                wire up ~48–57 virtual address bits; these upper 18 bits stay zero for user-space
                addresses.
              </p>
              <p>
                <strong>Bit 45 (1 bit — Finalizable, <code>F</code>):</strong> Marks objects
                reachable only via finalizers / special reference queues so the GC knows not to
                treat them as strongly live yet.
              </p>
              <p>
                <strong>Bit 44 (1 bit — Remapped, <code>R</code>):</strong> Means &ldquo;this
                pointer is guaranteed <em>not</em> to point into a page being relocated right
                now.&rdquo; During relocation, <code>R = 1</code> is the <em>good color</em>.
              </p>
              <p>
                <strong>Bits 43 &amp; 42 (2 bits — <code>Marked1</code> / <code>Marked0</code>):</strong>{' '}
                Clever alternation! Even GC cycles mark live pointers with <code>M0 = 1</code>; odd
                cycles mark with <code>M1 = 1</code>. Because the collector flips which bit counts
                as &ldquo;good&rdquo; every cycle, it <em>never</em> has to walk the heap clearing
                old mark bits!
              </p>
              <p>
                <strong>Bits 41:0 (42 bits — Object Address):</strong> Addresses{' '}
                <code>2^42 = 4 TB</code> of heap (later widened to 44 bits / 16 TB in newer JDKs).
                Because classic ZGC flips bits 42–44 inside the actual address, the OS creates{' '}
                <strong>virtual-memory multi-mapping</strong>: three virtual address views (
                <code>M0</code>, <code>M1</code>, <code>R</code>) all alias the <em>same</em>{' '}
                physical RAM frames — letting the CPU dereference a good-color pointer with zero bit
                masking! (The tradeoff is extra page-table / TLB entries, which{' '}
                <strong>Generational ZGC</strong> in JDK 21–24+ removes by shifting metadata into
                low bits and splitting Young/Old generations.)
              </p>
              <Callout kind="production" title="Sub-Millisecond Pause Budget">
                ZGC pauses threads <em>only</em> at safepoints to scan thread stacks and root
                pointers at phase boundaries (typically <strong>0.05–0.3 ms</strong>, independent of
                heap size from 100 MB up to 16 TB). Marking, reference processing, and object
                relocation all run concurrently with application threads.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Deep Dive into ZGC: A Modern Garbage Collector in OpenJDK',
              authors: 'Yang, A. M. & Wrigstad, T.',
              venue: 'ACM TOPLAS, 44(4), Article 22, pp. 1–34',
              year: 2022,
              note: 'Definitive design paper covering colored pointers, multi-mapping, and self-healing load barriers.',
            },
          ],
          terms: ['Z Garbage Collector (ZGC)', 'Colored Pointer', 'Self-Healing Load Barrier'],
        },
        {
          id: 'zgc-shenandoah-concurrent-compaction',
          title: 'Concurrent Compaction: ZGC Load Barriers vs. Shenandoah',
          subtitle:
            'Tracing the fast path versus slow-path Forwarding Table relocation in ZGC and Load-Reference Barriers (LRBs) in Shenandoah',
          tag: 'SOTA · Concurrent Compaction',
          fragments: 0,
          takeaway:
            'Both ZGC and Shenandoah evacuate fragmented regions concurrently without freezing mutators: ZGC tests colored pointers and self-heals via a Forwarding Table, while Shenandoah pairs an SATB write barrier with a Load-Reference Barrier.',
          visual: <ZgcColoredPointerSvg />,
          notes: (
            <>
              <p>
                Follow the numbered flow in the diagram from left to right:
              </p>
              <p>
                <strong>Box 1 (Mutator Reference Load):</strong> Application code loads an object
                reference field from memory into register <code>rcx</code> (
                <code>mov rcx, [obj + 8]</code>). It now holds <code>[Color | Addr]</code>.
              </p>
              <p>
                <strong>Box 2 (Single-Instruction Test):</strong> The barrier runs{' '}
                <code>test rcx, bad_color_mask</code> — literally <em>one</em> CPU instruction with{' '}
                <strong>zero extra memory reads</strong>! Because ZGC updates{' '}
                <code>bad_color_mask</code> per GC phase, this single bitwise AND detects whether
                the pointer is stale.
              </p>
              <p>
                <strong>Box 3A (Fast Path — GOOD <code>== 0</code>):</strong> Roughly 99% of reads
                take this straight-line fallthrough, perfectly predicted by the CPU, and dereference{' '}
                <code>rcx</code> immediately.
              </p>
              <p>
                <strong>Box 3B (Slow Path — BAD <code>!= 0</code>):</strong> On a stale color, the
                barrier checks the page&apos;s off-page <strong>Forwarding Table</strong> (if the
                object hasn&apos;t been copied yet, the mutator copies it right now!), attaches the
                good <code>Remapped</code> color, and runs an <strong>atomic CAS</strong> on{' '}
                <code>&amp;[obj+8]</code> to overwrite the stale slot in place. That is{' '}
                <strong>self-healing</strong>: the <em>next</em> thread reading that slot hits the
                1-cycle fast path!
              </p>
              <p>
                <strong>Box 4 (Shenandoah Comparison):</strong> Instead of coloring pointers,
                Shenandoah keeps standard uncolored addresses (enabling 32-bit compressed pointers
                on smaller heaps) and combines an SATB write barrier with a Load-Reference Barrier
                and a forwarding pointer word.
              </p>
              <Callout kind="invariant" title="Atomic Copy Race Safety">
                If two mutators (or a mutator and a GC worker) simultaneously follow a stale pointer
                to <code>0x1000</code>, both copy to thread-local target space and race an atomic{' '}
                <code>CAS</code> to install the winner in the Forwarding Table — the loser discards
                its duplicate copy, ensuring one unique canonical object address!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Shenandoah: An Open-Source Concurrent Compacting Garbage Collector for OpenJDK',
              authors: 'Flood, C. H., Kennke, R., Dinn, A., Haley, A., & Westrelin, R.',
              venue: 'ACM PPPJ, pp. 13:1–13:9',
              year: 2016,
              note: 'Pioneered open-source concurrent compaction in OpenJDK using forwarding pointers and barriers.',
            },
          ],
          terms: ['Forwarding Table', 'Shenandoah Load-Reference Barrier (LRB)'],
        },
        {
          id: 'gc-pause-vs-throughput-metrics',
          title: 'GC Design Tradeoffs: Pause Latency vs. Throughput & Headroom',
          subtitle:
            'Comparing Stop-The-World (STW) compaction, G1 regional evacuation, Shenandoah, and ZGC on a 32 GB live heap',
          tag: 'SOTA · Latency & Headroom',
          fragments: 0,
          takeaway:
            'Sub-millisecond GC pauses trade ~4–10% peak mutator throughput (for barriers) and extra heap headroom (15–30%) so concurrent relocation finishes before allocation exhausts free pages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical p99 Stop-The-World (STW) Pause Time on 32 GB Heap (Log Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'ZGC (Colored-Pointer Concurrent)',
                    sublabel: 'Root-scan pauses only · heap-size independent',
                    value: 0.25,
                    displayValue: '~0.25 ms',
                    tone: 'ok',
                  },
                  {
                    label: 'Shenandoah (Concurrent LRB)',
                    sublabel: 'Root-scan pauses only · compressed Ordinary Object Pointers (oops) ok',
                    value: 0.6,
                    displayValue: '~0.6 ms',
                    tone: 'teal',
                  },
                  {
                    label: 'G1 (Regional STW Evacuation)',
                    sublabel: 'Pauses during object copy; concurrent mark',
                    value: 25,
                    displayValue: '~25 ms',
                    tone: 'warn',
                  },
                  {
                    label: 'Full STW Mark-Compact',
                    sublabel: 'Highest throughput, linear O(L) pause cliff',
                    value: 1800,
                    displayValue: '~1,800 ms',
                    tone: 'danger',
                  },
                ]}
                footnote="Log scale highlights 3+ orders of magnitude pause reduction between STW Mark-Compact and concurrent ZGC/Shenandoah."
              />
              <Callout kind="research" title="Allocation-Rate Stall Hazard">
                Concurrent collectors fail gracefully only when GC reclamation rate exceeds mutator
                allocation rate. Running ZGC or Shenandoah at 95% heap occupancy causes{' '}
                <strong>allocation stalls</strong> where mutator threads block waiting for free
                pages — always budget 15–30% heap headroom for concurrent compaction!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Here <strong>p99</strong> means the 99th-percentile worst pause (1 out of every 100
                collections is slower than this), plotted on a <strong>log scale</strong> where each
                step is 10x larger:
              </p>
              <p>
                <strong>ZGC (~0.25 ms) &amp; Shenandoah (~0.6 ms):</strong> Both pause mutators only
                at safepoints to scan roots, so pause times stay below 1 millisecond even on huge 32
                GB+ heaps. Notice Shenandoah supports <em>compressed oops</em> (encoding 64-bit
                object pointers as 32-bit offsets on smaller heaps to save RAM).
              </p>
              <p>
                <strong>G1 (~25 ms):</strong> Marks concurrently, yet still pauses mutator threads
                while copying live objects out of selected regions. Fast enough for most web APIs,
                with strong throughput and memory efficiency.
              </p>
              <p>
                <strong>Full STW Mark–Compact (~1,800 ms):</strong> Almost 2 seconds frozen on a
                32 GB live heap because pause time grows linearly with live data <code>O(|L|)</code>{' '}
                — yet it gives the highest raw throughput for offline batch jobs since mutators pay
                zero barrier overhead!
              </p>
              <p>
                Every collector sits on the <strong>Latency–Throughput–Headroom triangle</strong>.
                To run Generational ZGC yourself: on JDK 21 pass{' '}
                <code>java -XX:+UseZGC -XX:+ZGenerational -Xlog:gc* -jar app.jar</code>; JDK 23 (JEP
                474) makes Generational mode the default under <code>-XX:+UseZGC</code>, and JDK
                24+ removes legacy non-generational mode entirely.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Garbage Collection Handbook: The Art of Automatic Memory Management (2nd Edition)',
              authors: 'Jones, R., Hosking, A., & Moss, E.',
              venue: 'Chapman & Hall/CRC',
              year: 2023,
              note: 'Comprehensive reference on generational, concurrent, and barrier-based collectors.',
            },
          ],
        },
        {
          id: 'tiered-jit-and-gc-lab',
          title: 'Interactive Lab: Inline Caches, OSR Deopt & Concurrent GC Barriers',
          subtitle:
            'Predict → Observe → Explain (POE) across V8 Hidden Classes/ICs, TurboFan OSR Deoptimization, SATB Pre-Write Barriers, and ZGC Self-Healing Load Barriers',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Speculative JITs rely on BailoutMetadata to reconstruct bytecode frames on guard failure, just as concurrent GCs rely on SATB write barriers and self-healing load barriers to keep mutators safe without STW freezes.',
          visual: <TieredJitAndGcLab />,
          notes: (
            <>
              <p>
                For each of the 4 presets above, pick an answer at <strong>0. Predict</strong>{' '}
                before clicking <strong>Next</strong>, and use the color legend right below the SVG
                to read active, safe, diverging, and hazard states:
              </p>
              <p>
                <strong>Preset 1 (V8 Inline Cache):</strong> Watch how passing{' '}
                <code>&#123;x, y&#125;</code> specializes slot 0 to Monomorphic{' '}
                <code>Map#1</code>, how swapping key order to <code>&#123;y, x&#125;</code> splits
                to Polymorphic, and how &gt;4 shapes overflows to Megamorphic.
              </p>
              <p>
                <strong>Preset 2 (OSR &amp; Deopt):</strong> Step from Ignition into TurboFan mid-loop
                via OSR, trigger <code>CheckSmi</code> failure on float <code>3.5</code> at{' '}
                <code>i = 900,000</code>, and inspect how <code>BailoutMetadata</code> restores the
                exact accumulator sum (<code>404,999,550,000</code>).
              </p>
              <p>
                <strong>Preset 3 (Tri-Color SATB):</strong> Replay the Lost-Object Bug{' '}
                <em>with</em> an SATB pre-write barrier and verify how logging <code>C</code> before{' '}
                <code>A.next = null</code> keeps <code>C</code> alive with zero Black re-scan.
              </p>
              <p>
                <strong>Preset 4 (ZGC Load Barrier):</strong> Watch <code>test rcx, bad_mask</code>{' '}
                catch stale <code>[Marked0 | 0x1000]</code>, follow the Forwarding Table to{' '}
                <code>0x8000</code>, and self-heal <code>head.next</code> via atomic CAS.
              </p>
            </>
          ),
        },
        {
          id: 'check-zgc-and-gc-synthesis',
          title: 'Diagnostic Check: ZGC Colored Pointers & Concurrent Compaction',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'ZGC embeds color metadata in 64-bit pointers so a single bit-test load barrier catches relocated objects, resolves their new address via the Forwarding Table, and CAS-heals the heap slot in place.',
          visual: (
            <CheckQuestion
              scenario="ZGC concurrently relocates an object from 0x1000 to 0x8000 and updates the page Forwarding Table. A mutator thread then reads a field holding the stale pointer [Marked0 | 0x1000]."
              prompt="How does ZGC resolve this stale pointer with sub-millisecond pause impact and zero future overhead on that slot?"
              options={[
                {
                  id: 'a',
                  label: 'ZGC pauses mutators during relocation; load barriers only trace Grey roots',
                  detail: 'Heap pages remain frozen until every reference slot updates globally.',
                },
                {
                  id: 'b',
                  label: 'ZGC load barrier detects bad color, resolves Forwarding Table, CAS-heals',
                  detail: 'Self-healing patches stale slots once so future loads hit the fast path.',
                },
                {
                  id: 'c',
                  label: 'ZGC stores forwarding pointers inside every object header via write hooks',
                  detail: 'Store barriers intercept every field assignment to move target objects.',
                },
                {
                  id: 'd',
                  label: 'ZGC relies on Reference Counting to reclaim cyclic garbage in < 1 ms',
                  detail: 'Atomic reference decrements compact fragmented pages without tracing.',
                },
              ]}
              correctId="b"
              explanation="ZGC's load barrier runs a single bit-test (test rcx, bad_color_mask) on reference loads. Seeing the stale Marked0 color branches to the slow path, which looks up 0x1000 -> 0x8000 in the Forwarding Table, stamps the Remapped good color, and atomically CAS-patches the heap slot in place (self-healing) so every subsequent read takes the 1-cycle fast path."
            />
          ),
          notes: (
            <>
              <p>
                Walk through every option to verify your understanding of concurrent compaction:
              </p>
              <p>
                <strong>Why (a) is wrong:</strong> Freezing mutators during relocation is G1&apos;s
                STW evacuation model — ZGC specifically avoids pausing threads while moving objects
                across heap pages.
              </p>
              <p>
                <strong>Why (b) is correct:</strong> One bit-test instruction sees that{' '}
                <code>Marked0</code> does not match the current good color (<code>Remapped</code>),
                jumps to the slow path, reads <code>0x1000 &rarr; 0x8000</code> from the off-page
                Forwarding Table, and uses atomic <code>CAS</code> to write{' '}
                <code>[Remapped | 0x8000]</code> back into the heap slot so every future load takes
                the 1-cycle fast path.
              </p>
              <p>
                <strong>Why (c) is wrong:</strong> Classic ZGC stores forwarding mappings in
                off-page Forwarding Tables (not inside every object header) and uses a{' '}
                <em>load</em> barrier rather than write hooks to relocate objects.
              </p>
              <p>
                <strong>Why (d) is wrong:</strong> ZGC is a tracing concurrent compacting collector,
                not a Reference Counting collector — and RC alone cannot reclaim cyclic garbage!
              </p>
              <p>
                With interpreter dispatch, Inline Caches, tiered JITs with OSR/deoptimization, and
                sub-millisecond concurrent GC mastered, you have the complete managed-runtime stack —
                and are ready for{' '}
                <strong>Chapter 11: AI Compilers, MLIR, XLA, Triton &amp; WebAssembly</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
