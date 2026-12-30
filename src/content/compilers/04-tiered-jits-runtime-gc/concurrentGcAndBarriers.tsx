import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';
import { TieredJitAndGcLab } from './labs/TieredJitAndGcLab';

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
    'From Tri-Color Marking invariants, generational card tables, and Snapshot-At-The-Beginning (SATB) write barriers to ZGC colored pointers, Shenandoah load barriers, and Reference Counting tradeoffs.',
  status: 'ready',
  sections: [
    {
      id: 'comp-04-tricolor-and-barriers',
      number: '10.2.1',
      title: 'Tracing GC, Tri-Color Invariant & Generational Write Barriers',
      depth: 'mechanism',
      summary:
        'Prove concurrent marking correctness with Dijkstra Tri-Color Invariants, enforce them via SATB pre-write barriers and generational card-table post-write barriers, and contrast Tracing GC against Reference Counting.',
      prerequisites: ['Concurrency basics (CAS, store buffers)', 'Graph reachability & heap pointers'],
      terms: [
        'Tri-Color Marking Abstraction',
        'Strong / Weak Tri-Color Invariant',
        'Generational Card-Table Write Barrier',
        'Snapshot-At-The-Beginning (SATB)',
        'Reference Counting (RC)',
      ],
      slides: [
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
                A common misconception is that Reference Counting (RC) is &ldquo;pause-free.&rdquo;
                Freeing the root of a million-node linked list triggers a cascading recursive
                deallocation pause unless deferred to a background queue, and shared pointers across
                threads suffer atomic cache-line bouncing on every reference copy.
              </p>
              <Callout kind="invariant" title="Bacon–Cheng–Rajan Duality (2004)">
                Tracing GC and Reference Counting are formal duals: tracing traverses{' '}
                <strong>live objects</strong> from roots (<code>O(L)</code>), while RC tracks{' '}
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
                Notice the polarity difference between the two barriers: generational collectors need
                a <strong>post-write</strong> barrier (tracking the <em>newly written</em> young
                pointer inside an old container), whereas SATB concurrent marking needs a{' '}
                <strong>pre-write</strong> barrier (saving the <em>overwritten</em> old pointer
                before it vanishes).
              </p>
              <Callout kind="pitfall" title="Floating Garbage in SATB">
                Because Snapshot-At-The-Beginning (SATB) preserves every object reachable when
                marking began—even if a mutator overwrites its last reference mid-cycle—those newly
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
            <p>
              With concurrent marking and generational isolation solved, one giant pause source
              remains in G1: <strong>evacuating (compacting) objects</strong> still pauses mutators
              while copying live data! That brings us to ZGC and Shenandoah.
            </p>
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
      prerequisites: ['Section 10.2.1 (Tri-Color Invariants & Barriers)', 'Virtual memory page tables'],
      terms: [
        'Z Garbage Collector (ZGC)',
        'Colored Pointer',
        'Self-Healing Load Barrier',
        'Forwarding Table',
        'Shenandoah Load-Reference Barrier (LRB)',
      ],
      slides: [
        {
          id: 'zgc-colored-pointer-bitfield',
          title: 'ZGC 64-Bit Colored Pointers & Self-Healing Load Barriers',
          subtitle:
            'Encoding Garbage Collection (GC) state inside unused virtual pointer bits so Z Garbage Collector (ZGC) compacts concurrently in &lt; 1 ms',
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
                  <div className="panel-box">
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Generational ZGC &amp; Self-Healing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      To lift multi-mapping virtual-address limits and add Young/Old generations
                      (JDK Enhancement Proposal, JEP 439), <strong>Generational ZGC</strong> shifts color metadata to low
                      bits, strips colors on load via a fast shift/mask, and retains{' '}
                      <strong>self-healing</strong> atomic Compare-And-Swap (CAS) patching on bad-color references.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why ZGC requires <strong>zero object-header space</strong> for GC forwarding
                words during normal execution: the Forwarding Table lives off-page per relocating
                region, and the pointer&apos;s own color bits tell the CPU in a single{' '}
                <code>test</code> instruction whether that heap edge has already been remapped!
              </p>
              <Callout kind="production" title="Sub-Millisecond Pause Budget">
                ZGC pauses threads <em>only</em> to scan thread stacks / root pointers at phase
                boundaries (typically <strong>0.05–0.3 ms</strong>, independent of heap size from
                100 MB up to 16 TB). Marking, reference processing, and object relocation all run
                concurrently with application threads.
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
                Why did OpenJDK develop two sub-millisecond collectors? <strong>ZGC</strong> moves
                barrier cost almost exclusively onto reference <em>loads</em> (using 64-bit colored
                pointers + external Forwarding Tables), whereas <strong>Shenandoah</strong> keeps
                standard uncolored 32/64-bit pointers (supporting compressed Ordinary Object Pointers
                (oops) on smaller heaps) and uses a <strong>Load-Reference Barrier (LRB)</strong>{' '}
                plus an SATB write barrier and an in-object forwarding pointer word.
              </p>
              <Callout kind="invariant" title="Atomic Copy Race Safety">
                If two mutators (or a mutator and a GC worker) simultaneously follow a stale pointer
                to <code>0x1000</code>, both copy to thread-local target space and race an atomic{' '}
                <code>CAS</code> to install the winner in the Forwarding Table—the loser discards its
                duplicate copy, ensuring a unique canonical object address!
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
            'Sub-millisecond GC pauses trade ~4–10% peak mutator throughput (for barriers) and extra heap headroom (15–25%) so concurrent relocation finishes before allocation exhausts free pages.',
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
                pages—always budget 15–30% heap headroom for concurrent compaction!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Every Garbage Collector occupies a vertex on the{' '}
                <strong>Latency–Throughput–Footprint triangle</strong>: batch jobs maximize raw
                throughput with Parallel/STW GC; balanced microservices use G1; latency-critical
                p99.9 services (trading engines, real-time APIs) choose Generational ZGC or
                Shenandoah. Enable and log Generational ZGC with{' '}
                <code>java -XX:+UseZGC -XX:+ZGenerational -Xlog:gc* -jar app.jar</code> (JDK 23
                JEP 474 makes Generational mode the default under <code>-XX:+UseZGC</code>).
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
            <p>
              Start every preset at <strong>Step 0 (0. Predict)</strong> before stepping forward:
              inspect how key order splits V8 Maps inside Inline Caches (Preset 1), how OSR and
              <code>BailoutMetadata</code> transition between Ignition and TurboFan (Preset 2), how
              SATB preserves overwritten white targets (Preset 3), and how ZGC&apos;s load barrier
              self-heals stale colored pointers via atomic <code>CAS</code> (Preset 4).
            </p>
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
            <p>
              With interpreter dispatch, Inline Caches, tiered JITs with OSR/deoptimization, and
              sub-millisecond concurrent GC mastered, you have the complete managed-runtime stack—and
              are ready for <strong>Chapter 11: AI Compilers, MLIR, XLA, Triton &amp; WebAssembly</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
