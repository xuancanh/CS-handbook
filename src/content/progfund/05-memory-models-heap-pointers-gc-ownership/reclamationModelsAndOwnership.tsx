import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MetricChart } from '@/primitives';
import { HeapGcOwnershipLab } from './labs/HeapGcOwnershipLab';

function MarkSweepSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Tracing Mark-Sweep GC discovering live objects from stack roots while reclaiming an unreachable 2-node cycle"
    >
      <defs>
        <marker id="pf5GcArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="pf5GcDead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Roots */}
      <rect x="26" y="28" width="136" height="168" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="94" y="54" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">GC Roots</text>
      <rect x="44" y="74" width="100" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="94" y="96" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">stack.p</text>
      <rect x="44" y="128" width="100" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="94" y="150" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">global.cfg</text>

      {/* Reachable objects */}
      <rect x="230" y="42" width="110" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="285" y="67" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">A [MARKED]</text>
      <text x="285" y="86" textAnchor="middle" fontSize="10" fill="var(--text-muted)">kept alive</text>

      <rect x="392" y="42" width="110" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="447" y="67" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">B [MARKED]</text>
      <text x="447" y="86" textAnchor="middle" fontSize="10" fill="var(--text-muted)">kept alive</text>

      <rect x="230" y="130" width="110" height="54" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="285" y="153" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">C [MARKED]</text>
      <text x="285" y="172" textAnchor="middle" fontSize="10" fill="var(--text-muted)">kept alive</text>

      {/* Unreachable cycle */}
      <rect x="546" y="34" width="228" height="162" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="660" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Unreachable Cycle (SWEPT!)</text>

      <rect x="568" y="80" width="84" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="610" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">X</text>
      <text x="610" y="125" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">rc = 1</text>

      <rect x="674" y="80" width="84" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="716" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">Y</text>
      <text x="716" y="125" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">rc = 1</text>

      <text x="660" y="174" textAnchor="middle" fontSize="10.2" fill="var(--danger)">RefCount leaks X &amp; Y; Tracing GC frees both!</text>

      {/* Arrows */}
      <path d="M 144 92 L 224 72" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pf5GcArrow)" />
      <path d="M 340 71 L 386 71" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pf5GcArrow)" />
      <path d="M 144 146 L 224 156" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pf5GcArrow)" />

      {/* Cycle edges */}
      <path d="M 652 98 C 660 88, 666 88, 670 98" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#pf5GcDead)" />
      <path d="M 674 126 C 666 136, 660 136, 656 126" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#pf5GcDead)" />
    </svg>
  );
}

export const reclamationModelsAndOwnershipTopic: Topic = {
  id: 'reclamation-models-and-ownership',
  number: '5.2',
  title: 'Reclamation Models: Manual, GC, RC & Ownership',
  summary:
    'Comparing manual free(), Tracing GC, Reference Counting, and Rust RAII/ownership — cycle leaks, pause trade-offs, interactive lab, and 2024–2026 SOTA.',
  status: 'ready',
  sections: [
    {
      id: 'manual-gc-rc',
      number: '5.2.1',
      title: 'Manual free, Tracing GC & Reference Counting',
      depth: 'mechanism',
      summary: 'How runtimes automatically decide when a heap block is dead — and why reference cycles defeat naive refcounting.',
      terms: ['Mark-Sweep GC', 'GC root', 'Reference counting', 'Reference cycle', 'Weak pointer', 'Stop-the-world pause'],
      slides: [
        {
          id: 'pf5-reclaim-primer',
          title: 'The Fundamental Trade-Off: Who Frees the Heap?',
          subtitle: 'Every language picks a point on the safety, determinism, and throughput triangle',
          tag: 'Concept Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Manual (C / Zig / C++ raw)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    Programmer calls <code className="mono">malloc</code> and <code className="mono">free</code>. Minimal memory overhead and deterministic timing, but one missed or duplicated <code className="mono">free</code> creates leaks, UAF, or double-free.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Tracing GC (Java / Go / JS / C#)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    Runtime scans from <strong>GC roots</strong> (stack, globals, registers) to mark reachable objects, then sweeps everything else. Handles cycles automatically, at the cost of extra RAM headroom and periodic pause/barrier work.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">3. Reference Counting (Python / Swift / Rc)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                      Each object stores an integer counter <code className="mono">rc</code> of incoming pointers. Cloning increments <code className="mono">rc</code>; dropping decrements it. At <code className="mono">rc == 0</code>, the object is freed immediately!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">4. Ownership &amp; Borrowing (Rust / C++ RAII)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                      Compile-time proof that each value has exactly one owner. Exiting scope triggers deterministic <code className="mono">Drop</code>/<code className="mono">~T()</code> with zero GC pauses and zero runtime refcount updates.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Dual Cost Model">
                  <strong>Tracing GC</strong> cost scales with <em>live</em> objects (must trace what survives). <strong>Reference Counting</strong> cost scales with <em>pointer mutations &amp; dead</em> objects (must update counters and cascade drops).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>No single reclamation strategy dominates every workload. Real languages often blend them: CPython uses reference counting for instant cleanup plus a cyclic tracing GC to break cycles; Rust uses ownership by default and offers <code className="mono">Rc</code>/<code className="mono">Arc</code> + <code className="mono">Weak</code> only when shared ownership is truly required.</p>
          ),
        },
        {
          id: 'pf5-mark-sweep-svg',
          title: 'Tracing GC vs. Reference Counting on a 2-Node Cycle',
          subtitle: 'Local pointer counts cannot see global unreachability',
          tag: 'Visual Comparison',
          visual: <MarkSweepSvg />,
          notes: (
            <div>
              <p>Walk both halves of the diagram:</p>
              <ul>
                <li><strong>Left (Live Graph):</strong> Tracing starts from <code className="mono">stack.p</code> and <code className="mono">global.cfg</code>, marking <code className="mono">A → B</code> and <code className="mono">C</code>. Only <em>live</em> objects are visited.</li>
                <li><strong>Right (Dead Cycle):</strong> Objects <code className="mono">X</code> and <code className="mono">Y</code> point to each other, so each has <code className="mono">rc = 1</code> even though NO stack root can reach them. Pure reference counting sees <code className="mono">rc &gt; 0</code> and leaks both forever. Tracing GC never reaches them from roots, so Sweep reclaims both automatically!</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'pf5-cost-chart',
          title: 'Typical Runtime Overhead & Memory Multiplier',
          subtitle: 'Representative rule-of-thumb heap footprint multiplier vs. minimum live data (1.0×)',
          tag: 'Trade-Off Chart',
          visual: (
            <MetricChart
              title="Typical Total Heap Footprint Multiplier (Lower = Tighter RAM)"
              defaultScale="linear"
              allowScaleToggle={true}
              items={[
                { label: 'Manual C / Rust Ownership', sublabel: 'Payload + allocator header', value: 1.15, displayValue: '1.1–1.2×', tone: 'ok' },
                { label: 'Atomic RefCount (Arc / Swift)', sublabel: 'Extra 8B counter + atomic cache traffic', value: 1.35, displayValue: '1.2–1.5×', tone: 'teal' },
                { label: 'Generational Tracing GC (JVM/Go)', sublabel: 'Needs headroom to avoid frequent collections', value: 2.5, displayValue: '2.0–3.0×', tone: 'warn' },
                { label: 'Naive Semi-Space Copying GC', sublabel: 'Classic 2× space split (to-space + from-space)', value: 2.0, displayValue: '2.0× min (3–5× practical)', tone: 'purple' },
              ]}
              footnote="Exact numbers depend on object size, allocation rate, and tuning flags (e.g., Go GOGC=100 targets ~2× live heap)."
            />
          ),
          notes: (
            <p>Tracing GC is often <em>faster in allocation throughput</em> than <code className="mono">malloc</code> because a copying collector allocates by bumping a single pointer (just like a stack!). Its main trade-off is extra RAM headroom — if you starve a tracing GC of memory, it spends CPU collecting nonstop (GC thrashing).</p>
          ),
        },
      ],
    },
    {
      id: 'raii-ownership-lab',
      number: '5.2.2',
      title: 'RAII, Ownership, Move/Borrow & Interactive Lab',
      depth: 'internals',
      summary: 'How Rust enforces memory safety at compile time with aliasing XOR mutability, hands-on simulation lab, formal overhead formula, and 2024–2026 SOTA.',
      terms: ['RAII', 'Move semantics', 'Borrow checker', 'Aliasing XOR mutability', 'Perceus', 'Generational ZGC'],
      slides: [
        {
          id: 'pf5-ownership-code',
          title: 'Code Walkthrough: Ownership, Move & Borrow in Rust',
          subtitle: 'Preventing UAF and double-free before the binary even runs',
          tag: 'Code Trace',
          visual: (
            <CodeWalkthrough
              title="Compile-Time Lifetime Proof (Zero Runtime GC)"
              filename="ownership.rs"
              language="rust"
              code={`fn consume(s: String) {
    println!("len = {}", s.len());
} // s is dropped here -> heap buffer freed!

fn main() {
    let a = String::from("hello");
    let b = a;             // MOVE: a is now invalid!
    // println!("{}", a);  // COMPILE ERROR: use of moved value

    let r1 = &b;           // shared immutable borrow
    let r2 = &b;           // OK: many readers allowed
    println!("{r1} {r2}");

    consume(b);            // b moved into consume() -> freed on return
    // println!("{b}");    // COMPILE ERROR: borrow after move
}`}
              steps={[
                {
                  title: 'Single Owner Created',
                  lines: [6],
                  tag: 'OWNER',
                  explanation: 'Variable a uniquely owns the heap bytes for "hello". Only one variable can hold ownership at any time.',
                },
                {
                  title: 'Move Invalidates Previous Name',
                  lines: [7, 8],
                  tag: 'MOVE',
                  explanation: 'Assigning b = a copies only the 24-byte stack fat pointer (ptr, len, cap) and marks a as moved in the compiler. No deep copy and zero chance of double-free!',
                },
                {
                  title: 'Shared Borrows (&T) Allow Aliasing Without Mutation',
                  lines: [10, 11, 12],
                  tag: 'BORROW',
                  explanation: 'Aliasing XOR Mutability rule: you may have ANY number of &T readers OR exactly ONE &mut T writer — never both at the same time.',
                },
                {
                  title: 'Deterministic Drop at Scope Exit',
                  lines: [1, 3, 14, 15],
                  tag: 'DROP',
                  explanation: 'Passing b by value transfers ownership into consume(). At the closing brace, the compiler inserts free() automatically — guaranteeing zero leaks and zero UAF.',
                },
              ]}
            />
          ),
          notes: (
            <p>Notice the beauty of the <strong>Aliasing XOR Mutability</strong> invariant: the UAF bug in Section 5.1.2 needed both an alias (<code className="mono">q</code>) AND a mutation/free (<code className="mono">free(p)</code>) simultaneously. By banning simultaneous aliasing and mutation at compile time, Rust eliminates UAF, double-free, and data races with zero runtime cost.</p>
          ),
        },
        {
          id: 'pf5-interactive-lab',
          title: 'Interactive Lab: Manual vs. RefCount vs. GC vs. Ownership',
          subtitle: 'Trigger leaks, dangling pointers, UAF, double-free, and reference cycles live',
          tag: 'Hands-On Lab',
          visual: <HeapGcOwnershipLab />,
          notes: (
            <div>
              <p><strong>Suggested 3-minute experiment:</strong></p>
              <ol>
                <li>In <strong>Manual C</strong>: Allocate → Create Alias → <code className="mono">free()</code> → click <code className="mono">*deref</code> on the dangling alias to trigger UAF, then click <code className="mono">free() again</code> for Double-Free.</li>
                <li>Switch to <strong>RefCount (Rc)</strong>: Allocate twice → <strong>Wire 2-Node Cycle</strong> → drop both roots. Watch leaked bytes climb even though rc = 1!</li>
                <li>Switch to <strong>Tracing GC</strong>: Repeat the cycle, drop both roots, then press <strong>Run Mark-Sweep GC</strong> to watch the entire cycle vanish.</li>
                <li>Switch to <strong>Ownership (Rust)</strong>: Try <strong>Move Owner</strong> and drop the owner to verify deterministic Drop with zero leaks.</li>
              </ol>
            </div>
          ),
        },
        {
          id: 'pf5-gc-math',
          title: 'Formal Model: GC Collection Frequency & Overhead Bound',
          subtitle: 'Why giving a tracing GC more headroom lowers CPU time spent collecting',
          tag: 'Formal Bound',
          visual: (
            <Derivation
              title="Tracing GC Throughput vs. Heap Headroom"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define Variables',
                  tex: 'L = \\text{live bytes}, \\quad H = \\text{heap cap}, \\quad R = \\text{alloc rate (B/s)}, \\quad c = \\text{mark cost per live B}',
                  note: 'Where H > L. The surplus headroom H - L is the free space available before the next collection triggers.',
                },
                {
                  label: 'Time Between Collections',
                  tex: 'T_{\\text{run}} = \\frac{H - L}{R}',
                  note: 'How many seconds the application runs between collections before filling the remaining headroom.',
                },
                {
                  label: 'CPU Fraction Spent in GC',
                  tex: 'f_{\\text{GC}} = \\frac{c \\cdot L}{T_{\\text{run}} + c \\cdot L} = \\frac{c \\cdot L \\cdot R}{(H - L) + c \\cdot L \\cdot R}',
                  note: 'Classic space-time trade-off! If H approaches L (heap nearly full), H - L → 0 and f_GC → 100% (GC thrashing). Doubling H cuts GC frequency dramatically.',
                },
              ]}
            />
          ),
          notes: (
            <p>This single formula explains the most common JVM/Go outage: a service works great at 60% RAM, creeps up to 92% live data (<code className="mono">H - L</code> shrinks near zero), and suddenly burns 95% of CPU running back-to-back GC cycles even before hitting OOMKilled.</p>
          ),
        },
        {
          id: 'pf5-sota-check',
          title: '2024–2026 SOTA & Quick Retrieval Check',
          subtitle: 'Modern production memory managers and Staff triage heuristics',
          tag: 'SOTA + Check',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="research" title="2024–2026 State of the Art">
                <strong>Generational ZGC</strong> (JDK 21–23+) and <strong>Shenandoah</strong> achieve sub-millisecond GC pauses on multi-hundred-GB heaps using colored pointers and load barriers. <strong>mimalloc / jemalloc</strong> cut fragmentation in C/Rust/C++ via sharded thread-local free lists. <strong>Perceus / Lean 4 / Swift</strong> use compiler-guided reference count elision and in-place reuse (<code className="mono">FBIP</code>) to match manual C speed without a tracing GC.
              </Callout>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="Two objects A and B hold strong reference-counted pointers to each other (A -> B, B -> A), and all stack roots pointing to them are dropped. What happens in a pure Reference Counting system (no cycle collector)?"
                  options={[
                    { id: 'a', label: 'Both are immediately freed in LIFO order' },
                    { id: 'b', label: 'A is freed, then B triggers a Use-After-Free' },
                    { id: 'c', label: 'A runtime panic aborts the process at scope exit' },
                    { id: 'd', label: 'Both stay leaked at rc = 1 forever until broken with a Weak pointer or cycle collector' },
                  ]}
                  correctId="d"
                  explanation="Because A keeps B's rc = 1 and B keeps A's rc = 1, neither counter ever hits zero even though no stack root can reach either object. Breaking one edge with a non-owning Weak pointer (or running a backup cycle detector like CPython's gc) resolves the leak."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p><strong>Staff triage rule:</strong> If a service&apos;s RSS climbs monotonically during steady traffic, suspect a leak or forgotten cache bound. If RSS saws cleanly up and down while CPU pins on GC threads, check heap headroom (<code className="mono">H - L</code>) and allocation churn.</p>
          ),
        },
      ],
    },
  ],
};
