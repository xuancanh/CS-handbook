import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function ZipperTreeSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Huet Zipper showing focus subtree alongside reversed left and right breadcrumb contexts"
    >
      {/* Breadcrumb trail box */}
      <rect x="24" y="24" width="380" height="170" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="214" y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        One-Hole Context (Breadcrumbs to Root)
      </text>

      <rect x="52" y="68" width="324" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="214" y="94" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        Step 1 (parent): Went RIGHT; saved left = Tree(2)
      </text>

      <rect x="52" y="124" width="324" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="214" y="150" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Step 2 (root): Went LEFT; saved right = Tree(9)
      </text>

      {/* Connector */}
      <line x1="404" y1="108" x2="462" y2="108" stroke="var(--ok)" strokeWidth="2.5" />
      <polygon points="462,102 476,108 462,114" fill="var(--ok)" />
      <text x="436" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">plug</text>

      {/* Focus box */}
      <rect x="480" y="42" width="296" height="134" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="628" y="70" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Current Focus (O(1) Edit)
      </text>
      <circle cx="628" cy="122" r="28" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="628" y="127" textAnchor="middle" fontSize="15" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">
        42
      </text>
      <text x="628" y="164" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Edit to 43 without walking from root!
      </text>
    </svg>
  );
}

function FingerTreeSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="2-3 Finger Tree anatomy showing left digit of 1 to 4 items, deep recursive spine of 2-3 nodes with cached monoidal sums, and right digit of 1 to 4 items"
    >
      {/* Left digit */}
      <rect x="20" y="34" width="175" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="107" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Left Digit (1–4)</text>
      <text x="107" y="84" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--text)">[ a, b ]</text>
      <text x="107" y="114" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">O(1) push/pop left</text>

      {/* Deep spine */}
      <rect x="220" y="22" width="360" height="130" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="400" y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        Deep Spine: FingerTree (Node23 v a)
      </text>
      <rect x="248" y="64" width="142" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.2" />
      <text x="319" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Node3(c, d, e)</text>
      <text x="319" y="100" textAnchor="middle" fontSize="10" fill="var(--ok)">sum = 18 chars</text>

      <rect x="410" y="64" width="142" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.2" />
      <text x="481" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Node2(f, g)</text>
      <text x="481" y="100" textAnchor="middle" fontSize="10" fill="var(--ok)">sum = 11 chars</text>

      <text x="400" y="136" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Cached monoid measure enables O(log n) split &amp; concat!
      </text>

      {/* Right digit */}
      <rect x="605" y="34" width="175" height="106" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="692" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">Right Digit (1–4)</text>
      <text x="692" y="84" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--text)">[ h, i, j ]</text>
      <text x="692" y="114" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">O(1) push/pop right</text>
    </svg>
  );
}

export const zippersFingerTreesRopesTopic: Topic = {
  id: 'zippers-finger-trees-ropes',
  number: '7.2',
  title: 'Huet Zippers, Finger Trees & Ropes',
  summary:
    'Turn any immutable tree or list inside-out for O(1) cursor edits using Huet Zippers, understand 2-3 Finger Trees and cached monoidal measures, and survey modern 2024–2026 text buffer architectures like Ropey and Zed\'s SumTree.',
  status: 'ready',
  sections: [
    {
      id: 'sec-7-2-1-huet-zippers',
      number: '7.2.1',
      title: 'Huet Zippers: One-Hole Contexts & O(1) Cursor Edits',
      depth: 'mechanism',
      summary:
        'Solve repeated deep immutable edits without walking from the root, see the connection to formal derivatives of algebraic data types, and hand-trace cursor movement.',
      terms: ['Huet Zipper', 'one-hole context', 'focus', 'breadcrumb', 'datatype derivative'],
      slides: [
        {
          id: 's-7-2-1-motivation',
          title: 'What Is a Huet Zipper? Plain-English Vocabulary Primer',
          subtitle: 'If you edit next to your cursor 1,000 times, stop walking down from the root every single time.',
          fragments: 2,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Problem &amp; The Trick</div>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Gérard Huet (1997) noticed that if you pair the subtree currently under your cursor (the{' '}
                    <strong>focus</strong>) with an inside-out stack of everything you walked past to get there (the{' '}
                    <strong>one-hole context</strong>), moving one step or editing the focus takes{' '}
                    <strong><MathFormula tex="O(1)" /></strong> — purely functionally!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Surprise Connection to Calculus</div>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Conor McBride proved that the one-hole context of a data type <MathFormula tex="T" /> is literally
                    its formal derivative <MathFormula tex="\partial T" />! For example, a list satisfies{' '}
                    <MathFormula tex="L(x) = 1 + x \cdot L(x)" />, whose derivative gives a pair of lists (reversed
                    prefix and normal suffix) around the focused hole.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of a physical zipper on a jacket: the teeth above the slider are already unzipped (your reversed{' '}
              <code>left</code> breadcrumb list), the slider itself is the <strong>focus</strong>, and the teeth below
              are untouched (<code>right</code>). Moving left or right transfers just one tooth across the slider!
            </p>
          ),
        },
        {
          id: 's-7-2-1-diagram',
          title: 'Visualizing a Binary Tree Zipper',
          subtitle: 'Every parent step records which side you took and keeps a shared pointer to the sibling subtree.',
          visual: <ZipperTreeSvg />,
          notes: (
            <p>
              When you finish editing the focused node (<code>42 -&gt; 43</code>), calling <code>zipUp</code> pops
              breadcrumbs one by one, allocating fresh parent nodes along the path back to the root while keeping every
              sibling subtree (<code>Tree(2)</code>, <code>Tree(9)</code>) 100% structurally shared.
            </p>
          ),
        },
        {
          id: 's-7-2-1-check',
          title: 'Quick Check: Zipper Cursor Cost',
          subtitle: 'Confirm why Zippers beat repeated root-based tree updates for local editing.',
          visual: (
            <CheckQuestion
              prompt="You are using a Huet List Zipper on a 1,000,000-element immutable list. What is the time complexity of stepping one element to the right and replacing the focused element?"
              options={[
                { id: 'a', label: 'O(n) because the entire left prefix must be reversed', detail: 'Left is stored reversed specifically to avoid reversing!' },
                { id: 'b', label: 'O(log n) because of binary search', detail: 'No tree search is needed at the cursor.' },
                { id: 'c', label: 'O(n log n)', detail: 'No sorting occurs.' },
                { id: 'd', label: 'O(1) time and O(1) newly allocated cons cells', detail: 'Just pops head of right and conses old focus onto left.' },
              ]}
              correctId="d"
              explanation="Because the left prefix is stored in reverse order, moving right is just pushing focus onto the front of left and popping the head of right — both O(1) cons/uncons operations!"
            />
          ),
          notes: (
            <p>
              Reconstructing the whole plain list from scratch is <MathFormula tex="O(\text{cursorPos})" />, which
              you only do once when exiting the editing session.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-7-2-2-finger-trees-ropes',
      number: '7.2.2',
      title: 'Finger Trees, Ropes & Production Text Buffers',
      depth: 'sota',
      summary:
        'Explore Hinze & Paterson 2-3 Finger Trees, monoidal annotations for O(log n) split/index, benchmark trade-offs vs. arrays and lists, and 2024–2026 editors like Zed and Ropey.',
      terms: ['Finger Tree', 'monoidal measure', 'Rope', 'SumTree', 'cache locality'],
      slides: [
        {
          id: 's-7-2-2-anatomy',
          title: '2-3 Finger Trees: The Swiss-Army Knife of Persistent Sequences',
          subtitle: 'Fast O(1) access at BOTH ends plus O(log n) concatenation, splitting, and indexed lookup.',
          visual: <FingerTreeSvg />,
          notes: (
            <div>
              <p>
                Introduced by Hinze &amp; Paterson (2006), a <strong>Finger Tree</strong> wraps a deeper recursive
                Finger Tree of 2–3 nodes between two tiny buffers (<em>digits</em> of 1–4 elements) at the left and
                right ends. That gives Haskell&apos;s <code>Data.Sequence</code>:
              </p>
              <ul>
                <li><MathFormula tex="O(1)" /> amortized push/pop at <strong>both</strong> ends (deque).</li>
                <li><MathFormula tex="O(\log(\min(n_1, n_2)))" /> concatenation and split at any position.</li>
                <li>
                  By caching any associative summary (a <strong>monoid</strong> — byte length, line count, max priority,
                  UTF-16 offset), one single tree doubles as a sequence, priority queue, or interval tree!
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 's-7-2-2-metrics',
          title: 'Choosing the Right Sequence Structure in Production',
          subtitle: 'Comparing structural complexity across Arrays, Linked Lists, Ropes, and Finger Trees.',
          visual: (
            <MetricChart
              title="Relative Cost Score for 100k-Element Mid-Buffer Edit + Snapshot (lower = better)"
              defaultScale="log"
              items={[
                { label: 'B-Tree Rope (Ropey / Zed SumTree)', sublabel: 'Chunked leaves fit L1/L2 cache lines', value: 4, displayValue: 'O(log n), cache-friendly', tone: 'ok' },
                { label: '2-3 Finger Tree (Data.Sequence)', sublabel: 'Pointer-rich, great asymptotically', value: 12, displayValue: 'O(log n), more indirection', tone: 'accent' },
                { label: 'Huet Zipper (at cursor)', sublabel: 'O(1) local, O(n) random jump', value: 2, displayValue: 'O(1) at cursor only', tone: 'teal' },
                { label: 'Contiguous Immutable Array', sublabel: 'Copies all 100k bytes per snapshot', value: 95, displayValue: 'O(n) copy', tone: 'danger' },
              ]}
              footnote="Illustrative engineering comparison: pointer chasing dominates modern CPU cost, which is why production editors use wide B-tree chunked ropes."
            />
          ),
          notes: (
            <p>
              On modern CPUs, cache misses dwarf big-O constants. A classic linked Finger Tree chases small heap-allocated
              2–3 nodes across RAM. Production systems keep the exact same <strong>monoidal-summary B-tree</strong>{' '}
              idea, except each leaf is a contiguous 512 B–1 KB chunk!
            </p>
          ),
        },
        {
          id: 's-7-2-2-sota',
          title: '2024–2026 SOTA & Staff Production Triage',
          subtitle: 'How real editors, runtimes, and databases adopt persistent trees cleanly.',
          visual: (
            <div style={{ display: 'grid', gap: 10 }}>
              <StateTrace
                title="Production Persistent Structures in the Wild"
                columns={['System', 'Data Structure', 'Why It Won']}
                steps={[
                  {
                    label: 'Zed Editor (Rust)',
                    summary: 'SumTree — persistent B-tree parameterized by monoidal summaries.',
                    status: 'ok',
                    state: {
                      structure: 'SumTree<Chunk>',
                      metrics: 'byte offset, line/col, UTF-16, CRDT clocks',
                      benefit: 'Instant undo + background syntax highlight snapshots',
                    },
                  },
                  {
                    label: 'Ropey / Xi-Editor (Rust)',
                    summary: 'B-tree Rope with ~1 KB UTF-8 leaf chunks.',
                    status: 'ok',
                    state: {
                      structure: 'Rope (B-tree)',
                      metrics: 'O(log n) line/char seek',
                      benefit: 'Opens multi-GB logs with tiny memory overhead',
                    },
                  },
                  {
                    label: 'Clojure / Immer / Lean 4',
                    summary: '32-way HAMT / Reference-Counted FBIP arrays.',
                    status: 'normal',
                    state: {
                      structure: 'HAMT / COW array',
                      metrics: 'depth <= 5 for millions of keys',
                      benefit: 'Mutates in place when refcount == 1!',
                    },
                  },
                ]}
              />
              <Callout kind="production" title="Staff Tip: In-Place Fast Path via Reference Counting">
                If a persistent node has reference count <strong>1</strong> (nobody else holds an older snapshot), you
                can mutate it in place safely! Rust&apos;s <code>Arc::make_mut</code>, Lean 4, and Koka&apos;s Perceus
                all use this trick to get immutable semantics at mutable speed.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              That bridges Chapter 7 directly into the allocation profiling techniques in Chapter 9: pure semantics
              plus uniqueness/refcount reuse gives you the best of both worlds.
            </p>
          ),
        },
        {
          id: 's-7-2-2-check',
          title: 'Quick Check: Why Cached Monoidal Measures Matter',
          subtitle: 'Identify what lets a Rope or Finger Tree jump straight to line 42,000.',
          visual: (
            <CheckQuestion
              prompt="How does a persistent Rope (like Ropey) or Zed's SumTree jump to byte offset 500,000 or line 42,000 in O(log n) time?"
              options={[
                { id: 'a', label: 'It scans linearly from byte 0 using SIMD', detail: 'Still O(n) for multi-GB files.' },
                { id: 'b', label: 'Each internal node caches a monoidal summary (bytes, lines) of its subtree', detail: 'Binary/B-tree descent skips whole subtrees in O(log n).' },
                { id: 'c', label: 'It keeps a flat hash map from line number to pointer', detail: 'Inserting one newline would invalidate every subsequent line.' },
                { id: 'd', label: 'It converts the rope into a plain array before seeking', detail: 'Copying costs O(n) time and memory.' },
              ]}
              correctId="b"
              explanation="Because byte length and newline count are associative (monoids), each internal node stores the combined summary of its children. Seeking compares the target offset against child summaries to descend directly in O(log n)."
            />
          ),
          notes: (
            <p>
              Whenever you combine immutable trees with associative summaries (counts, min/max, CRDT timestamps), you
              unlock instant snapshots <em>and</em> logarithmic queries simultaneously.
            </p>
          ),
        },
      ],
    },
  ],
};
