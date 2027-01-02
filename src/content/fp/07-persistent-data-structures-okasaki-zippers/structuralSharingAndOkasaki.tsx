import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { BankersQueueZipperLab } from './labs/BankersQueueZipperLab';

function PathCopyingBstSvg() {
  return (
    <svg
      viewBox="0 0 800 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Persistent BST path copying showing old root 4 and new root 4 prime sharing the entire left subtree rooted at 2 while copying only 3 spine nodes"
    >
      {/* Left: Shared subtree */}
      <line x1="250" y1="68" x2="155" y2="128" stroke="var(--text-faint)" strokeWidth="1.5" />
      <line x1="155" y1="128" x2="95" y2="192" stroke="var(--text-faint)" strokeWidth="1.5" />
      <line x1="155" y1="128" x2="215" y2="192" stroke="var(--text-faint)" strokeWidth="1.5" />

      {/* Old right spine */}
      <line x1="250" y1="68" x2="345" y2="128" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="345" y1="128" x2="305" y2="192" stroke="var(--text-faint)" strokeWidth="1.5" />
      <line x1="345" y1="128" x2="395" y2="192" stroke="var(--accent)" strokeWidth="1.5" />

      {/* New right spine (path copy) */}
      <line x1="560" y1="68" x2="155" y2="128" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="5 3" />
      <line x1="560" y1="68" x2="635" y2="128" stroke="var(--purple)" strokeWidth="2" />
      <line x1="635" y1="128" x2="305" y2="192" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="5 3" />
      <line x1="635" y1="128" x2="685" y2="192" stroke="var(--purple)" strokeWidth="2" />

      {/* Labels */}
      <text x="250" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Version v1 (intact)</text>
      <text x="560" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Version v2 (update 7 -&gt; 9)</text>

      {/* Nodes: Old root */}
      <circle cx="250" cy="56" r="21" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="250" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">4</text>

      {/* Shared left subtree */}
      <circle cx="155" cy="128" r="21" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="155" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">2</text>
      <circle cx="95" cy="192" r="19" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="95" y="196" textAnchor="middle" fontSize="12.5" fontFamily="var(--font-mono)" fill="var(--ok)">1</text>
      <circle cx="215" cy="192" r="19" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="215" y="196" textAnchor="middle" fontSize="12.5" fontFamily="var(--font-mono)" fill="var(--ok)">3</text>

      {/* Old right nodes */}
      <circle cx="345" cy="128" r="21" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="345" y="132" textAnchor="middle" fontSize="13" fontFamily="var(--font-mono)" fill="var(--accent)">6</text>
      <circle cx="305" cy="192" r="19" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="305" y="196" textAnchor="middle" fontSize="12.5" fontFamily="var(--font-mono)" fill="var(--ok)">5</text>
      <circle cx="395" cy="192" r="19" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="395" y="196" textAnchor="middle" fontSize="12.5" fontFamily="var(--font-mono)" fill="var(--accent)">7</text>

      {/* New copied nodes */}
      <circle cx="560" cy="56" r="21" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="560" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">4&apos;</text>
      <circle cx="635" cy="128" r="21" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="635" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">6&apos;</text>
      <circle cx="685" cy="192" r="19" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="685" y="196" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">9</text>

      {/* Legend */}
      <rect x="445" y="218" width="335" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="612" y="234" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Green dashed = shared (0 copies) | Purple = 3 new nodes allocated
      </text>
    </svg>
  );
}

export const structuralSharingAndOkasakiTopic: Topic = {
  id: 'structural-sharing-okasaki',
  number: '7.1',
  title: 'Structural Sharing & Okasaki Banker\'s Queues',
  summary:
    'Why immutability does NOT mean copying the whole universe, how path copying achieves O(log n) persistent updates, why naive amortized queues fail under persistence, and how Okasaki\'s lazy Banker\'s Queue restores O(1) persistent amortized cost.',
  status: 'ready',
  sections: [
    {
      id: 'sec-7-1-1-persistence-sharing',
      number: '7.1.1',
      title: 'Persistence, Immutability & Structural Sharing',
      depth: 'concept',
      summary:
        'Start from the undo-history and concurrent-snapshot problem, learn persistent vs. ephemeral vocabulary, visualize BST path copying, and count exact node allocations.',
      terms: ['persistent data structure', 'ephemeral', 'structural sharing', 'path copying', 'cons cell'],
      slides: [
        {
          id: 's-7-1-1-motivation',
          title: 'Immutability Without O(n) Copying: Vocabulary Primer',
          subtitle: 'Keeping every old version alive sounds wildly expensive — until you share every untouched subtree.',
          fragments: 2,
          takeaway: 'Because immutable nodes never change, two versions can safely point to the exact same child nodes forever.',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Motivating Problem: Snapshots, Undo &amp; Lock-Free Reads</div>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Imagine keeping an undo history in a code editor or letting reader threads inspect a cache while
                    writers update it. Mutating in place corrupts snapshots and requires locks. Naive cloning copies
                    all <MathFormula tex="n" /> elements on every edit (<MathFormula tex="O(n)" /> time and memory).
                    How can we keep <em>both</em> old and new versions alive cheaply?
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Version Semantics</div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
                      <li><strong>Ephemeral:</strong> updates destroy the old version (classic mutable arrays/trees).</li>
                      <li><strong>Persistent:</strong> every update returns a new version while older versions remain valid and unchanged.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Sharing Mechanics</div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
                      <li><strong>Structural sharing:</strong> reusing unchanged nodes/tails across versions via immutable pointers.</li>
                      <li><strong>Path copying:</strong> cloning only the nodes on the root-to-leaf path (<MathFormula tex="O(\log n)" /> in a balanced tree).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This single insight powers Git commits, React/Redux immutable state, Clojure vectors (HAMTs), and
              copy-on-write filesystems like ZFS and Btrfs. Immutability turns pointer aliasing from a dangerous bug
              into a superpower.
            </p>
          ),
        },
        {
          id: 's-7-1-1-diagram',
          title: 'Visualizing Path Copying in a 7-Node Binary Search Tree',
          subtitle: 'Updating leaf 7 to 9 allocates only 3 new nodes (4\', 6\', 9) and shares the other 4 untouched nodes.',
          visual: <PathCopyingBstSvg />,
          notes: (
            <div>
              <p>
                Trace the dashed green arrows carefully:
              </p>
              <ol>
                <li>
                  To replace leaf <code>7</code> with <code>9</code> without mutating <code>v1</code>, we allocate{' '}
                  <code>9</code>, then a new parent <code>6&apos;</code> whose left pointer still aims at the old node{' '}
                  <code>5</code>, and finally a new root <code>4&apos;</code> whose left pointer still aims at the
                  entire untouched subtree <code>2 (1, 3)</code>.
                </li>
                <li>
                  In a balanced tree of <strong>1,000,000 nodes</strong> (height ~20), updating one key allocates only
                  ~20 tiny nodes instead of copying a million — a <strong>50,000× savings</strong>!
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 's-7-1-1-check',
          title: 'Quick Check: Allocation Cost of Path Copying',
          subtitle: 'Count how many new nodes a balanced persistent BST update allocates.',
          visual: (
            <CheckQuestion
              prompt="You have a balanced immutable BST containing N = 1,048,576 (2^20) nodes. Roughly how many new nodes does updating one leaf allocate with path copying?"
              options={[
                { id: 'a', label: '1 node (only the leaf)', detail: 'Parents still need new pointers to the new leaf.' },
                { id: 'b', label: '~524,288 nodes (half the tree)', detail: 'Only nodes on the search path change.' },
                { id: 'c', label: '~20 nodes (the root-to-leaf path)', detail: 'Height is log2(2^20) = 20.' },
                { id: 'd', label: '1,048,576 nodes (full copy)', detail: 'Structural sharing avoids cloning untouched subtrees.' },
              ]}
              correctId="c"
              explanation="Path copying only clones nodes along the path from the root to the modified leaf. For a balanced tree of height h = log2(N) ≈ 20, only ~20 nodes are allocated; all remaining 1,048,556 nodes are shared verbatim."
            />
          ),
          notes: (
            <p>
              In practice, production persistent maps (Clojure HAMT, Rust <code>im</code>, Immer) use branching factor
              32 instead of 2, shrinking the height for 1 million entries from 20 down to just <strong>4 hops</strong>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-7-1-2-okasaki-bankers',
      number: '7.1.2',
      title: 'Okasaki\'s Banker\'s Queue & Lazy Amortization',
      depth: 'mechanism',
      summary:
        'See why classic two-stack amortized queues collapse to O(n) when persisted, learn the Banker\'s Method with memoized lazy streams, derive the O(1) bound, and test rotations live.',
      terms: ['Banker\'s Queue', 'memoized thunk', 'debit', 'invariant', 'persistent amortization'],
      slides: [
        {
          id: 's-7-1-2-problem',
          title: 'Why Classic Amortized Queues Break Under Persistence',
          subtitle: 'Replaying an expensive snapshot ten times destroys traditional amortized bounds.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Classic Two-List Queue (Ephemeral)</div>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Keep <code>front</code> (dequeue head) and <code>rear</code> (enqueue reversed). When{' '}
                  <code>front</code> empties, compute <code>front = reverse(rear)</code>. In a linear history, each
                  element is reversed once, so amortized cost is <MathFormula tex="O(1)" />.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Persistent Attack: Branching Replay</div>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Hold onto snapshot <code>q_bad</code> right before <code>front</code> empties (<code>rear</code> has{' '}
                  <MathFormula tex="n" /> items). Now call <code>dequeue(q_bad)</code> <MathFormula tex="k" /> times:
                  without memoization, you re-run <code>reverse(rear)</code> every single time — total{' '}
                  <MathFormula tex="O(k \cdot n)" />!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Chris Okasaki&apos;s landmark 1998 book <em>Purely Functional Data Structures</em> proved how to fix this
              using <strong>laziness with memoization</strong> (call-by-need streams). Once a suspended rotation step
              is forced, its result is cached in place — so branching callers all share the already-computed work!
            </p>
          ),
        },
        {
          id: 's-7-1-2-bankers-math',
          title: 'The Banker\'s Queue Invariant & Debit Accounting',
          subtitle: 'Every variable defined inline: lenF = |front|, lenR = |rear|, d(i) = debits owed on stream node i.',
          visual: (
            <Derivation
              title="Banker's Queue: O(1) Persistent Amortized Cost"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Balance Invariant',
                  tex: '|F| \\ge |R| \\qquad (F\\text{: lazy stream, } R\\text{: reversed lazy stream})',
                  note: 'We track integer lengths lenF = |F| and lenR = |R|. Whenever lenR > lenF, we schedule the lazy concatenation F\' = F ++ reverse(R) and reset R\' = [].',
                },
                {
                  label: '2. Debit Invariant (Banker\'s Method)',
                  tex: 'D(i) \\le \\min(2i,\\; |F| - |R|)',
                  note: 'D(i) is the cumulative unforced work (debits) on the first i nodes of F. At rotation, lenR = lenF + 1, so reverse(R) creates lenR debits right at the front suspension.',
                },
                {
                  label: '3. Discharging Debits',
                  tex: '\\text{Each } \\texttt{snoc} / \\texttt{tail} \\text{ pays } 1 \\text{ debit} \\implies O(1) \\text{ amortized}',
                  note: 'Because lenF - lenR starts at lenF + lenR after rotation and shrinks by 1 per enqueue/dequeue, every debit is fully paid off BEFORE the suspension at the tail is ever forced — even across branched snapshots!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice the magic difference between the <strong>Physicist&apos;s Method</strong> and the{' '}
                <strong>Banker&apos;s Method</strong>: because lazy streams evaluate <em>one element at a time</em>{' '}
                (incremental suspension) and memoize each forced cons cell, paying 1 debit per operation keeps the
                amortized cost strictly <MathFormula tex="O(1)" /> even when users fork arbitrary snapshots!
              </p>
              <p>
                And if you even want <strong>worst-case</strong> (non-amortized) <MathFormula tex="O(1)" /> on every
                single operation, Okasaki&apos;s <em>Real-Time Queue</em> adds a third schedule stream that forces 1
                step eagerly on every call.
              </p>
            </div>
          ),
        },
        {
          id: 's-7-1-2-lab',
          title: 'Interactive Lab: Banker\'s Queue & Huet List Zipper',
          subtitle: 'Enqueue and dequeue to watch lenF >= lenR trigger lazy rotation — or switch tabs to play with a Zipper.',
          visual: <BankersQueueZipperLab />,
          notes: (
            <p>
              Start pressing <strong>Enqueue</strong> repeatedly and watch <code>lenR</code> catch up to{' '}
              <code>lenF</code>. The moment <code>lenR &gt; lenF</code>, the queue triggers{' '}
              <code>front ++ reverse(rear)</code> and resets <code>rear</code> to empty. Then try the{' '}
              <strong>Huet List Zipper</strong> tab (introduced in Section 7.2.1)!
            </p>
          ),
        },
        {
          id: 's-7-1-2-trace',
          title: 'Worked Trace: Five Enqueues & Rotations',
          subtitle: 'Step through how lenF >= lenR schedules rotations right on schedule.',
          visual: (
            <StateTrace
              title="Banker's Queue State Trace"
              columns={['Field', 'Value', 'Transition']}
              steps={[
                { label: 'Start', summary: 'Queue holds [10, 20] in front and [30] in rear.', status: 'normal', state: { front: '[10, 20]', rear_rev: '[30]', invariant: '2 >= 1 (OK)' } },
                { label: 'snoc(40)', summary: 'lenR becomes 2, still <= lenF (2). No rotation yet.', status: 'ok', state: { front: '[10, 20]', rear_rev: '[40, 30]', invariant: '2 >= 2 (OK)' } },
                { label: 'snoc(50) -> ROTATE!', summary: 'lenR (3) > lenF (2) schedules lazy front ++ reverse(rear).', status: 'normal', state: { front: '[10, 20, 30, 40, 50]', rear_rev: '[]', invariant: '5 >= 0 (OK)' } },
                { label: 'tail() -> 10', summary: 'Pops 10 from front in O(1); rear stays empty.', status: 'ok', state: { front: '[20, 30, 40, 50]', rear_rev: '[]', invariant: '4 >= 0 (OK)' } },
              ]}
            />
          ),
          notes: (
            <p>
              Because the rotation is wrapped in a lazy memoized stream, <code>snoc(50)</code> does not even finish
              reversing all 3 rear items immediately — it schedules them incrementally as future calls peel nodes off
              the front.
            </p>
          ),
        },
        {
          id: 's-7-1-2-check',
          title: 'Quick Check: Why Memoization Is Essential',
          subtitle: 'Confirm what prevents the persistent replay attack on a Banker\'s Queue.',
          visual: (
            <CheckQuestion
              prompt="What crucial property stops a branching caller from paying O(n) repeatedly when calling dequeue on the same old snapshot of an Okasaki Banker's Queue?"
              options={[
                { id: 'a', label: 'Memoized lazy streams (call-by-need) cache each forced rotation step', detail: 'Every subsequent branch reads the already-computed result in O(1).' },
                { id: 'b', label: 'Disabling garbage collection', detail: 'GC does not reduce work per call.' },
                { id: 'c', label: 'Using a global mutex lock', detail: 'Pure functional queues have no locks.' },
                { id: 'd', label: 'Reversing rear eagerly on every enqueue', detail: 'That would make enqueue O(n) every time.' },
              ]}
              correctId="a"
              explanation="Call-by-need memoization turns an expensive suspension into a one-time cost shared across all snapshots pointing to that stream node. Call-by-name (unmemoized thunks) would recompute the work on every replay."
            />
          ),
          notes: (
            <p>
              In strict languages (Rust, OCaml, Scala, TypeScript), you get this exact behavior by wrapping the tail
              in a thread-safe <code>Lazy</code> / <code>OnceCell</code> thunk.
            </p>
          ),
        },
      ],
    },
  ],
};
