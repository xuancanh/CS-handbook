import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { SkipListTreapSplayLab } from './labs/SkipListTreapSplayLab';

function SplayThreeCasesSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Splay tree rotation cases: Zig single rotation, Zig-Zig grandparent-first double rotation, and Zig-Zag standard AVL-like double rotation"
    >
      <defs>
        <marker id="ds11-sp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Case 1: Zig */}
      <rect x="12" y="8" width="252" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="10.8" fontWeight="700" fill="var(--text)">
        1. Zig (p is Root)
      </text>
      <text x="26" y="44" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Single rotateRight(p) -&gt; x root
      </text>
      <line x1="92" y1="78" x2="58" y2="122" stroke="var(--border-strong)" strokeWidth="1.6" />
      <circle cx="92" cy="78" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="92" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">p</text>
      <circle cx="58" cy="122" r="13" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="58" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">x</text>

      <line x1="118" y1="100" x2="152" y2="100" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#ds11-sp-arr)" />

      <line x1="195" y1="78" x2="230" y2="122" stroke="var(--ok)" strokeWidth="1.7" />
      <circle cx="195" cy="78" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="195" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">x</text>
      <circle cx="230" cy="122" r="13" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="230" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">p</text>
      <text x="138" y="198" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Terminates splay(x) at root
      </text>

      {/* Case 2: Zig-Zig */}
      <rect x="280" y="8" width="260" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="294" y="29" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Zig-Zig (Same Side)
      </text>
      <text x="294" y="44" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Rotate g FIRST, then p!
      </text>
      <line x1="362" y1="72" x2="334" y2="108" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="334" y1="108" x2="306" y2="144" stroke="var(--border-strong)" strokeWidth="1.6" />
      <circle cx="362" cy="72" r="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="362" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">g</text>
      <circle cx="334" cy="108" r="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="334" y="112" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">p</text>
      <circle cx="306" cy="144" r="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="306" y="148" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">x</text>

      <line x1="384" y1="108" x2="424" y2="108" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#ds11-sp-arr)" />
      <text x="404" y="99" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">R(g),R(p)</text>

      <line x1="454" y1="72" x2="482" y2="108" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="482" y1="108" x2="510" y2="144" stroke="var(--ok)" strokeWidth="1.7" />
      <circle cx="454" cy="72" r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="454" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">x</text>
      <circle cx="482" cy="108" r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="482" y="112" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">p</text>
      <circle cx="510" cy="144" r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="510" y="148" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">g</text>
      <text x="410" y="198" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Halves path depth! (Move-to-root fails!)
      </text>

      {/* Case 3: Zig-Zag */}
      <rect x="556" y="8" width="252" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="570" y="29" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        3. Zig-Zag (Opposite Sides)
      </text>
      <text x="570" y="44" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Rotate p FIRST, then g (like AVL LR)
      </text>
      <line x1="636" y1="72" x2="594" y2="108" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="594" y1="108" x2="626" y2="144" stroke="var(--border-strong)" strokeWidth="1.6" />
      <circle cx="636" cy="72" r="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="636" y="76" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">g</text>
      <circle cx="594" cy="108" r="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="594" y="112" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">p</text>
      <circle cx="626" cy="144" r="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="626" y="148" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">x</text>

      <line x1="658" y1="108" x2="692" y2="108" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#ds11-sp-arr)" />

      <line x1="744" y1="76" x2="714" y2="122" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="744" y1="76" x2="774" y2="122" stroke="var(--ok)" strokeWidth="1.7" />
      <circle cx="744" cy="76" r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="744" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">x</text>
      <circle cx="714" cy="122" r="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="714" y="126" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">p</text>
      <circle cx="774" cy="122" r="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="774" y="126" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">g</text>
      <text x="682" y="198" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Raises x above both p and g
      </text>
    </svg>
  );
}

export const splayTreesAndSotaTopic: Topic = {
  id: 'splay-trees-concurrency-and-sota',
  number: '6.2',
  title: 'Splay Trees, Concurrency Cliffs & Production SOTA',
  summary:
    'Self-adjusting Splay Trees (Zig/Zig-Zig/Zig-Zag), Sleator-Tarjan potential proofs (Access, Static Optimality, Working-Set), cache-locality & MESI reader contention cliffs, RocksDB InlineSkipList, crossbeam-skiplist, Redis zskiplist, and Staff telemetry.',
  status: 'ready',
  sections: [
    {
      id: 'splay-trees-and-sleator-tarjan',
      number: '6.2.1',
      title: 'Splay Trees: Zig-Zig Rotations & Sleator-Tarjan Potential Proof',
      depth: 'mechanism',
      summary:
        'Move-to-root self-adjustment via Zig, Zig-Zig, and Zig-Zag rotations, plus the Sleator-Tarjan potential Phi = sum log s(x) proving Balance, Static Optimality, and Working-Set Theorems.',
      prerequisites: ['BST rotations (rotating parent-child edges while preserving in-order key sorting)'],
      terms: [
        'Splay Tree',
        'Zig / Zig-Zig / Zig-Zag',
        'Sleator-Tarjan Access Lemma',
        'Static Optimality Theorem',
        'Working-Set Theorem',
        'Dynamic Optimality Conjecture',
      ],
      slides: [
        {
          id: 'splay-move-to-root-and-cases',
          title: 'Self-Adjusting Caching: Why Zig-Zig Beats Naive Move-to-Root',
          subtitle:
            'Zero balance bits, zero random coins—every access splays the target node to the root using three local rotation shapes',
          tag: 'Basics + Mechanism · Splay Cases',
          fragments: 2,
          takeaway:
            'Rotating the grandparent-parent edge BEFORE parent-child in the Zig-Zig case is the crucial structural trick that halves deep paths.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <SplayThreeCasesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Naive Move-to-Root Fails (<MathFormula tex="\Theta(n)" />/op)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If you naively pull node <code>x</code> up by rotating <code>(p, x)</code>{' '}
                      one single step at a time, a skewed chain{' '}
                      <code>[1 -&gt; 2 -&gt; ... -&gt; n]</code> stays a linear chain of depth{' '}
                      <code>n - 1</code>! An adversary querying the deepest leaf keeps paying{' '}
                      <MathFormula tex="\Theta(n)" /> per lookup forever.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Zig-Zig Halves Path Depth
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When <code>x</code> and parent <code>p</code> lean the same way (left-left or
                      right-right), <strong>Zig-Zig</strong> rotates grandparent <code>g</code>{' '}
                      <em>first</em>, then <code>p</code>. Every pair of nodes along the accessed
                      spine folds off into side branches—turning a chain of length{' '}
                      <code>k</code> into depth roughly <code>k / 2</code> in a single pass!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A Splay Tree stores <strong>zero extra metadata</strong> per node—no height integer,
                no color bit, no random priority, and no tower array. Every search, insert, or
                delete pulls the accessed node (or its last visited neighbor) up to the root, acting
                simultaneously as a balanced search tree and a recency cache.
              </p>
              <p>
                Naive single-step move-to-root fails on skewed chains because pulling a leaf up one
                edge at a time pushes the old chain straight down behind the new root. In Case 2 (
                <strong>Zig-Zig</strong>), rotating grandparent <code>g</code> <em>before</em> parent{' '}
                <code>p</code> folds pairs of spine nodes out to the side, cutting deep chains
                roughly in half on every pass.
              </p>
            </>
          ),
          references: [
            {
              label: 'Self-Adjusting Binary Search Trees',
              authors: 'Daniel D. Sleator and Robert E. Tarjan',
              venue: 'Journal of the ACM (JACM), 32(3):652–686',
              year: 1985,
              note: 'Introduces Splay Trees and proves the Access, Balance, Static Optimality, and Working-Set theorems.',
            },
          ],
        },
        {
          id: 'sleator-tarjan-potential-proof',
          title: 'Sleator-Tarjan Potential Proof: Access Lemma, Entropy & Working-Set Bounds',
          subtitle:
            'Proving amortized O(log n) worst-case, information-theoretic entropy optimality, and recency-sensitive Working-Set bounds from one potential function',
          tag: 'Theory · Canonical Potential Proof',
          fragments: 1,
          takeaway:
            'Defining Phi = sum log2(s(x)) proves the Access Lemma <= 3(r\'(x) - r(x)) + 1, immediately yielding Balance, Static Optimality, and Working-Set Theorems.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--accent-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.5rem 0.7rem',
                  fontSize: '0.78rem',
                  lineHeight: 1.45,
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Variable Glossary &amp; Concrete 5-Node Example:</strong>{' '}
                <code>w(y) &gt; 0</code> = positive node weight (proof-only, set <code>w=1</code> here);{' '}
                <code>s(x)</code> = sum of weights in <code>x</code>&apos;s subtree;{' '}
                <code>W</code> = total weight of all nodes (<code>W=5</code>);{' '}
                <code>r(x) = log₂ s(x)</code> = node rank;{' '}
                <code>Φ(T) = ∑ r(x)</code> = tree potential (stored credit).
                <br />
                On left-chain <code>50 → 40 → 30 → 20 → 10</code>: sizes are{' '}
                <code>s = [5, 4, 3, 2, 1]</code>, so{' '}
                <code>Φ = 2.32 + 2.00 + 1.58 + 1.00 + 0 = 6.91</code>. Splaying <code>10</code> to
                root with 2 Zig-Zigs (<code>C = 4</code> rotations) produces{' '}
                <code>10(s=5) → 40(4) → [20(2)→30(1), 50(1)]</code>:{' '}
                <code>Φ&apos; = 2.32 + 2.00 + 1.00 + 0 + 0 = 5.32</code>! Potential drops{' '}
                <code>ΔΦ = −1.58</code>, so amortized cost{' '}
                <code>Ĉ = C + ΔΦ = 4 − 1.58 = 2.42 ≤ 3(2.32 − 0) + 1 = 7.97</code>.
              </div>
              <Derivation
                title="Sleator–Tarjan (1985) Splay Potential & Access Lemma"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Subtree Weight, Rank & Tree Potential',
                    tex: 's(x) = \\sum_{y \\in \\text{subtree}(x)} w(y), \\quad r(x) = \\log_2 s(x), \\quad \\Phi(T) = \\sum_{x \\in T} r(x)',
                    note: 'Assign positive weights w(y) > 0 (e.g., w(y)=1 for Balance, w(y)=q_y/m for Static Optimality). Rank r(x) measures log2 subtree weight; Φ sums all ranks.',
                  },
                  {
                    label: '2. Zig-Zig Key Inequality (Concavity of log)',
                    tex: 'r(x) + r\'(g) \\le 2 r\'(x) - 2 \\implies \\Delta \\Phi_{\\text{zig-zig}} + 2 \\le 3(r\'(x) - r(x))',
                    note: 'Prime (′) denotes after the step. Because s(x) + s′(g) ≤ s′(x), concavity of log2 implies log2(a) + log2(b) ≤ 2 log2((a+b)/2) ≤ 2 r′(x) − 2, absorbing the 2 rotations cleanly.',
                  },
                  {
                    label: '3. Access Lemma (Telescoping Over Splay Path)',
                    tex: '\\widehat{C}(\\text{splay}(x)) = C + \\Phi(T\') - \\Phi(T) \\le 3\\bigl(r\'(x) - r(x)\\bigr) + 1 = 3\\log_2 \\frac{W}{s(x)} + 1',
                    note: 'C = actual rotations; Ĉ = amortized cost. Intermediate ranks telescope from initial r(x) to final root rank r′(root) = log2(W); +1 absorbs at most one final Zig step.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Three Corollaries From Weight Choices w(y)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Balance (<MathFormula tex="w_i = 1" />):</strong>{' '}
                      <MathFormula tex="O(m \log n)" /> total for <MathFormula tex="m" /> ops.{' '}
                      <strong>Static Optimality (<MathFormula tex="w_i = q_i / m" />):</strong>{' '}
                      <MathFormula tex="O\!\left(m + \sum q_i \log \frac{m}{q_i}\right)" />{' '}
                      (matches optimal static BST / Shannon entropy!).{' '}
                      <strong>Working-Set:</strong> accessing an item with{' '}
                      <MathFormula tex="t_j" /> distinct items touched since its last access costs{' '}
                      <MathFormula tex="O(\log(t_j + 1))" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Open Problem: Dynamic Optimality Conjecture
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Sleator &amp; Tarjan conjectured (1985) that Splay Trees are{' '}
                      <MathFormula tex="O(1)" />-competitive against <em>any</em> offline dynamic
                      BST algorithm on every access sequence. Still unproved after 40+ years
                      (Tango Trees achieve <MathFormula tex="O(\log \log n)" />-competitiveness)!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <MathFormula tex="\Phi(T)" /> as a bank account storing imbalance credit.
                In the concrete 5-node example above, splaying <code>10</code> up via 4 rotations
                lowers <MathFormula tex="\Phi" /> from <code>6.91</code> to <code>5.32</code>,
                releasing <code>1.58</code> bits of credit that help pay for those rotations.
              </p>
              <p>
                Across the whole climb, each intermediate step charges at most three times the gain
                in <code>x</code>&apos;s rank. Those middle ranks telescope cleanly away, leaving
                only the final root rank minus initial <code>r(x)</code> plus <code>1</code> for at
                most one finishing Zig step.
              </p>
              <p>
                Remarkably, weights <MathFormula tex="w(y)" /> exist purely in our proof and never
                appear in code—plugging in query frequencies <MathFormula tex="q_y / m" />{' '}
                automatically proves entropy optimality without storing any frequency counters.
              </p>
            </>
          ),
        },
        {
          id: 'check-splay-potential',
          title: 'Diagnostic Check: Splay Access Lemma & Working-Set Bound',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Under skewed Zipfian or temporal-locality workloads, Splay Trees achieve O(log t_j) amortized cost per access where t_j is the number of distinct keys accessed since the previous touch.',
          visual: (
            <CheckQuestion
              scenario="An in-memory compiler symbol table contains 1,000,000 identifiers, but inside each function body only t = 16 local variables are repeatedly queried in a tight loop."
              prompt="What amortized per-lookup cost does the Working-Set Theorem guarantee for a Splay Tree inside that loop, and why?"
              options={[
                {
                  id: 'a',
                  label: 'O(n) per lookup because repeated accesses to the same 16 keys force a skewed 16-node spine',
                  detail: 'Splaying the same subset creates a linear path of depth 16.',
                },
                {
                  id: 'b',
                  label: 'O(log 1,000,000) ≈ 20 comparisons because tree height cannot adapt below log2(n)',
                  detail: 'All BST lookups must descend through the global 1M-node height.',
                },
                {
                  id: 'c',
                  label: 'O(1) per lookup only if the programmer manually supplies query probabilities q_i ahead of time',
                  detail: 'Static Optimality requires precomputed node weights stored in each node.',
                },
                {
                  id: 'd',
                  label: 'O(log t) = O(log 16) amortized comparisons, because recently touched keys stay near the root',
                  detail: 'Setting dynamic recency weights in the Sleator-Tarjan proof bounds amortized access cost by O(log(t_j + 1)).',
                },
              ]}
              correctId="d"
              explanation="The Working-Set Theorem (Sleator & Tarjan 1985) proves that if t_j distinct items were accessed since item j was last accessed, splaying item j costs O(1 + log(t_j + 1)) amortized time. Even with 1,000,000 cold symbols in the tree, the 16 active local variables stay clustered right near the root at ~O(log 16) depth—automatically and without storing any frequency counters!"
            />
          ),
          notes: (
            <>
              <p>
                That automatic adaptation to temporal locality is why Splay Trees shine inside
                single-threaded caches, Link-Cut Trees, and GNU <code>libiberty</code> symbol
                tables—even when millions of cold keys sit idle deep in the tree.
              </p>
              <p>
                Next, however, we see the dark side of mutating the tree on every lookup: under
                multi-core read-heavy workloads, Splay Trees crash straight into a severe cache
                coherence wall.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cache-locality-and-concurrency-cliffs',
      number: '6.2.2',
      title: 'Trade-Offs: Cache Locality, Reader Contention & Tail Cliffs',
      depth: 'internals',
      summary:
        'Pointer-chasing cache misses vs. cache-line-packed in-RAM B-Trees, read-mostly Splay MESI invalidation traps, O(n) single-op latency spikes, and epoch reclamation for lock-free Skip Lists.',
      prerequisites: [
        '64 B cache lines & MESI cache coherence basics',
        'Section 6.1.3 (Arena Skip Lists)',
        'Section 6.2.1 (Splay Trees)',
      ],
      terms: [
        'MESI Modified (M) Bounce',
        'Read-Path Mutability',
        'Tail Latency Cliff',
        'Epoch-Based Reclamation (EBR)',
      ],
      slides: [
        {
          id: 'splay-read-contention-and-cache',
          title: 'Concurrency Cliff: Read-Path Mutability in Splay Trees vs. Skip Lists',
          subtitle:
            'Why Splay Trees destroy multi-core read throughput via MESI cache-line invalidation—and why Skip Lists pointer-chase against cache-packed in-RAM B-Trees',
          tag: 'Trade-Offs · Concurrency & Cache',
          fragments: 1,
          takeaway:
            'Splay find() mutates pointers on every lookup, forcing exclusive locking and MESI Modified cache-line bouncing across cores; lock-free Skip Lists keep reads write-free.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="16-Core Read-Mostly find(k) Trace: Splay Tree vs. Lock-Free Skip List"
                columns={['Property / Metric', 'Splay Tree (find mutates)', 'Lock-Free Skip List (Acquire)']}
                steps={[
                  {
                    label: 'Read-Path Memory Writes',
                    status: 'fault',
                    summary: 'Splay rotates accessed path up to root; Skip List only reads next[] pointers.',
                    state: {
                      'Writes per find(k)': 'Splay: 2-60 ptr writes | SkipList: 0 writes',
                      'Lock required': 'Splay: Exclusive Mutex | SkipList: Lock-free',
                    },
                  },
                  {
                    label: 'L1D Cache Coherence State',
                    status: 'fault',
                    summary: 'Writing root invalidates every other core\'s L1D cache line (MESI Modified bounce).',
                    state: {
                      'Root CL MESI state': 'Splay: Ping-pongs (M)->(I) | SkipList: Shared (S)',
                      'Read scaling (1 -> 16 cores)': 'Splay: Degrades (<1x) | SkipList: Near-linear',
                    },
                  },
                  {
                    label: 'Cache Locality vs. In-RAM B-Tree',
                    status: 'normal',
                    summary: 'Binary trees and Skip Lists chase scattered 64 B lines compared to multi-way packed B-Tree nodes.',
                    state: {
                      'Keys per 64 B line': 'SkipList: ~1-2 keys | B-Tree (multi-way): 7-15 keys',
                      'Serial LLC hops (N=10^6)': 'SkipList: ~18-24 hops | B-Tree (multi-way): ~4-5 hops',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Never Drop a Splay Tree Behind a Reader-Writer Lock!">
                  Developers often wrap a Splay Tree in a <code>std::shared_mutex</code> thinking{' '}
                  <code>find()</code> is a read operation. Because <code>splay()</code> mutates{' '}
                  <code>left/right/root</code> pointers, every lookup actually requires{' '}
                  <code>unique_lock</code> (exclusive write lock)—turning 64 reader threads into
                  serialized single-threaded execution!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two separate hardware bottlenecks appear in the trace above. On the{' '}
                <strong>concurrency axis</strong>, Splay lookups write child and root pointers on
                every access—flipping the root cache line to MESI <strong>Modified (M)</strong> and
                immediately invalidating every other core&apos;s copy. Lock-free Skip Lists use
                read-only <code>acquire</code> loads so hot upper lanes remain{' '}
                <strong>Shared (S)</strong> and scale smoothly across cores.
              </p>
              <p>
                On the <strong>cache-density axis</strong>, Skip Lists still store only 1–2 keys per
                64-byte cache line and chase scattered arena pointers (~18–24 LLC misses at one
                million keys). Multi-way <strong>In-RAM B-Trees</strong> pack 7–15 sorted keys per
                node, cutting serial misses down to just 4–5 per lookup.
              </p>
            </>
          ),
        },
        {
          id: 'worst-case-cliffs-and-reclamation',
          title: 'Adversarial Worst-Case Cliffs & Lock-Free Reclamation Hazards',
          subtitle:
            'Single-op O(n) Splay latency spikes, deterministic vs. keyed Skip List PRNG attacks, and safe memory reclamation (EBR/Hazard Pointers)',
          tag: 'Trade-Offs · Failure Modes',
          fragments: 2,
          takeaway:
            'Splay Trees only guarantee amortized bounds (a single cold lookup can hit O(n) p999 latency), while lock-free Skip Lists require Epoch-Based Reclamation before freeing deleted towers.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Splay Single-Op O(n) Tail Cliff &amp; PRNG Attacks
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Splay Tail Spike:</strong> Inserting <MathFormula tex="n" /> sorted keys
                    into a Splay Tree creates an <MathFormula tex="O(n)" /> spine; the very next
                    query on the oldest key incurs <MathFormula tex="\Theta(n)" /> worst-case work
                    in a single request—violating strict p99/p999 SLOs even though amortized cost is{' '}
                    <MathFormula tex="O(\log n)" />!
                    <br />
                    <br />
                    <strong>Weak Seed Risk:</strong> If a Skip List or Treap exposes its PRNG state
                    (or hashes keys deterministically without a secret salt), an attacker can craft
                    keys that never promote above <code>L0</code>, degrading search to{' '}
                    <MathFormula tex="O(n)" />.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Lock-Free Deletion &amp; Epoch-Based Reclamation (EBR)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In a lock-free Skip List, you <strong>cannot</strong> simply unlink a deleted
                    tower and call <code>free()</code>: a concurrent reader paused right before
                    dereferencing <code>curr-&gt;next[0]</code> would trigger a{' '}
                    <strong>Use-After-Free (UAF)</strong> segfault!
                    <br />
                    <br />
                    Production engines solve this two ways: (1) <strong>Logical mark-bit</strong> on
                    the bottom bit of <code>next[i]</code> before physical CAS unlinking +{' '}
                    <strong>Epoch-Based Reclamation</strong> (<code>crossbeam-epoch</code>), or (2){' '}
                    <strong>Append-Only Arena</strong> with tombstones (RocksDB{' '}
                    <code>InlineSkipList</code> never frees individual MemTable nodes until the
                    entire MemTable flushes to SST!).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Two subtle production hazards often catch engineers migrating from textbook trees to
                live services. First, never confuse <em>amortized</em> bounds with{' '}
                <em>single-operation</em> latency bounds. A Splay Tree guarantees fast average cost
                across a long sequence, yet one cold lookup right after a monotonic burst can walk
                all the way down an <MathFormula tex="O(n)" /> spine and blow your p99.9 SLO budget
                in a single request.
              </p>
              <p>
                Second, lock-free deletion requires careful memory lifetime rules. Even after you
                swing a predecessor&apos;s forward pointer around a deleted Skip List node, another
                thread might have loaded that old pointer microseconds earlier and paused before
                dereferencing it. Calling <code>free()</code> immediately creates a Use-After-Free
                crash.
              </p>
              <p>
                Epoch-Based Reclamation fixes that by waiting until every active reader thread has
                finished its current epoch before reusing freed nodes. And RocksDB sidesteps
                per-node freeing completely: its MemTables are append-only until frozen and flushed
                as immutable disk SSTables, so the entire arena is reclaimed in one single bulk
                sweep.
              </p>
            </>
          ),
        },
        {
          id: 'check-concurrency-tradeoffs',
          title: 'Diagnostic Check: Multi-Core Contention & Tail-Latency Trade-Offs',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Splay trees fail both read-heavy multi-core scaling (mutating reads) and strict single-operation p999 latency guarantees (O(n) worst-case spike).',
          visual: (
            <CheckQuestion
              scenario="A high-frequency telemetry router handles 95% concurrent reads across 32 CPU cores and enforces a strict 50-microsecond p99.9 single-request latency SLO over 5 million sorted keys."
              prompt="Why is a Splay Tree disqualified for this workload, and which property breaks first?"
              options={[
                {
                  id: 'a',
                  label: 'Splay Trees cannot store more than 65,536 keys without exceeding 32-bit height counters',
                  detail: 'Balance-factor metadata overflows when tree depth exceeds 16.',
                },
                {
                  id: 'b',
                  label: 'Every find() mutates pointers (serializing 32 reader cores with MESI bounce) AND a single cold lookup can hit an O(n) worst-case tail spike',
                  detail: 'Splay Trees lack read-only concurrency and only bound amortized—not worst-case single-op—latency.',
                },
                {
                  id: 'c',
                  label: 'Splay Trees require O(n) rebuilds during every key deletion, violating 50 us SLOs',
                  detail: 'Removing a node copies the entire subtree into a fresh array.',
                },
                {
                  id: 'd',
                  label: 'Splay Trees use p = 1/2 towers that waste 64 B per node on forward pointers',
                  detail: 'Tower pointer arrays cause excessive memory fragmentation on 32 cores.',
                },
              ]}
              correctId="b"
              explanation="Two independent cliffs disqualify Splay Trees here: (1) Splay lookups mutate tree pointers on every access, preventing lock-free or shared-lock reads and causing severe MESI cache-line bouncing across 32 cores; (2) Splay guarantees O(log n) only amortized over m operations—an individual lookup after a long monotonic sequence can take Theta(n) steps, blowing a 50 us p99.9 SLO."
            />
          ),
          notes: (
            <>
              <p>
                Strict tail-latency SLOs paired with dozens of concurrent readers rule out Splay
                Trees immediately. Prefer lock-free Skip Lists when concurrent writes are frequent,
                or Optimistic Lock-Coupled In-RAM B-Trees (multi-way cache-aligned trees where
                readers verify version counters without holding write locks) when read-only cache
                efficiency dominates.
              </p>
              <p>
                Save Splay Trees for single-threaded or strictly thread-local skewed caches where
                zero metadata overhead and amortized throughput matter most.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-production-skiplists-and-lab',
      number: '6.2.3',
      title: '2024-2026 Production SOTA, Staff Sizing & Interactive POE Lab',
      depth: 'sota',
      summary:
        'RocksDB InlineSkipList, Rust crossbeam-skiplist, Redis zskiplist, concurrent finger-search skip lists, LSM MemTable vs. ART tradeoffs, Redis zset sizing math, perf stat L1/LLC telemetry, and interactive lab.',
      prerequisites: [
        'Section 6.1.3 (Arena Skip Lists & p=1/4)',
        'Section 6.2.2 (Concurrency & Cache Walls)',
      ],
      terms: [
        'RocksDB InlineSkipList',
        'crossbeam-skiplist',
        'Redis zskiplist',
        'Finger Search',
        'perf stat L1D / LLC Misses',
      ],
      slides: [
        {
          id: 'sota-production-skiplist-engines',
          title: '2024-2026 Production SOTA: RocksDB InlineSkipList, crossbeam-skiplist & Redis zskiplist',
          subtitle:
            'How modern storage engines, Rust concurrent maps, and in-memory key-value stores engineer lock-free, arena-packed, and rank-augmented Skip Lists',
          tag: 'SOTA · Production Engines',
          fragments: 2,
          takeaway:
            'RocksDB InlineSkipList enables lock-free concurrent MemTable writes via bottom-up CAS; crossbeam-skiplist pairs Fraser logical deletion with epoch reclamation; Redis zskiplist adds level spans for O(log n) ZRANK.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. RocksDB <code>InlineSkipList</code> (LSM MemTable)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Allocates variable-height towers inline inside a lock-free bump arena.{' '}
                      <code>InsertConcurrently()</code> links level <code>0</code> first via atomic{' '}
                      <code>CAS</code> (linearization point!), then stitches levels{' '}
                      <code>1..h-1</code> bottom-up. Uses a thread-local <code>Splice</code> cache
                      (<strong>finger search</strong>) so sequential/clustered batches skip top-down
                      root traversal!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Rust <code>crossbeam-skiplist</code> (<code>SkipMap</code>)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Implements Fraser/Herlihy-Shavit lock-free concurrent deletion: writers first
                      set the LSB <strong>mark bit</strong> on each tower&apos;s{' '}
                      <code>next[i]</code> pointer top-down (preventing concurrent inserts after a
                      dying node), physically unlink via <code>CAS</code>, and defer{' '}
                      <code>free()</code> safely via <code>crossbeam-epoch</code> EBR!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Redis <code>zskiplist</code> (Sorted Sets) &amp; Concurrent Finger Search
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Redis uses <code>ZSKIPLIST_P = 0.25</code> and <code>ZSKIPLIST_MAXLEVEL = 32</code>{' '}
                    (supports <MathFormula tex="4^{32} = 2^{64}" /> elements). Every{' '}
                    <code>zskiplistLevel</code> stores <code>forward*</code> plus a{' '}
                    <code>span</code> count (number of L0 nodes skipped) for{' '}
                    <MathFormula tex="O(\log n)" /> <code>ZRANK</code> / <code>ZRANGEBYRANK</code>
                    , plus a level-0 <code>backward*</code> pointer for reverse scans (<code>ZREVRANGE</code>).
                    Modern concurrent finger-search skip lists keep per-thread finger hints to achieve{' '}
                    <MathFormula tex="O(\log d)" /> when consecutive keys lie distance{' '}
                    <MathFormula tex="d" /> apart.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Skip Lists remain the default MemTable across LevelDB, RocksDB, Pebble,
                and BadgerDB in modern production storage engines. Unlike multi-way In-RAM B-Trees
                (which must split full cache-line nodes) or Adaptive Radix Trees (which promote
                <code>Node4 -&gt; Node16</code> under contention), RocksDB&apos;s{' '}
                <code>InlineSkipList</code> never restructures existing neighbors. Multiple writer
                threads commit simultaneously with minimal retry traffic using atomic compare-and-swap
                (<code>CAS</code>) directly on <code>next[0]</code>.
              </p>
              <p>
                In Rust, <code>crossbeam-skiplist</code> generalizes the same tower layout to full
                concurrent deletions. Setting the bottom bit of each forward pointer top-down marks
                a dying node logically dead before physical unlinking, while epoch-based reclamation
                ensures no reader thread ever touches freed memory.
              </p>
              <p>
                Redis takes the single-threaded path with <code>zskiplist</code>: adding an integer{' '}
                <code>span</code> count alongside every <code>forward*</code> pointer tracks how
                many base-level nodes each express jump skips over. Updating those spans along the
                search path takes roughly 15 lines of C and powers logarithmic{' '}
                <code>ZRANK</code> and <code>ZRANGEBYRANK</code> queries cleanly.
              </p>
            </>
          ),
          references: [
            {
              label: 'RocksDB InlineSkipList & Concurrent MemTable Architecture',
              authors: 'Facebook / Meta RocksDB Engineering',
              venue: 'GitHub facebook/rocksdb (memtable/inlineskiplist.h)',
              year: 2024,
              note: 'Lock-free arena-packed Skip List with Splice finger hints for concurrent LSM inserts.',
            },
            {
              label: 'The Art of Multiprocessor Programming (Ch. 14: Skiplists and Balanced Search)',
              authors: 'Maurice Herlihy, Nir Shavit, Victor Luchangco, and Michael Spear',
              venue: 'Morgan Kaufmann (2nd ed.)',
              year: 2020,
              note: 'Canonical specification of lock-free Skip Lists with logical mark bits and EBR.',
            },
            {
              label: 'Redis Sorted Set Internals (zskiplist)',
              authors: 'Salvatore Sanfilippo and Redis Contributors',
              venue: 'Redis Source (src/t_zset.c, src/server.h)',
              year: 2024,
              note: 'Uses p=0.25, ZSKIPLIST_MAXLEVEL=32, level span counters, and L0 backward pointer.',
            },
          ],
        },
        {
          id: 'staff-sizing-perf-stat-telemetry',
          title: 'Staff Production Sizing: MemTable vs. ART, Redis RAM Math & perf stat Telemetry',
          subtitle:
            'Quantifying Redis zset byte budgets, RocksDB MemTable ingestion vs. ART point lookups, and hardware L1D / LLC cache-miss profiles across trees',
          tag: 'Staff Prod · Sizing & perf stat',
          fragments: 2,
          takeaway:
            'At N = 10^6 keys, In-RAM B-Trees suffer ~3-4x fewer LLC cache misses than Skip Lists or RBTs, while RocksDB InlineSkipList trades slightly slower reads for higher multi-writer MemTable ingestion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Measured Hardware Cache Misses per Random Lookup (N = 10^6 8-Byte Keys, 64 B Lines)"
                defaultScale="linear"
                items={[
                  {
                    label: 'In-RAM B-Tree (cache-packed multi-way, B=11)',
                    sublabel: '~4-5 serial LLC misses/lookup · 7-15 keys packed per cache line',
                    value: 4.5,
                    displayValue: '~4.5 LLC misses/op',
                    tone: 'ok',
                  },
                  {
                    label: 'Red-Black Tree (std::map / rb_node)',
                    sublabel: '~17-20 serial LLC misses/lookup · 1 key per 48 B heap node',
                    value: 18.5,
                    displayValue: '~18.5 LLC misses/op',
                    tone: 'warn',
                  },
                  {
                    label: 'Arena Skip List (p = 1/4, 1.33 ptrs/node)',
                    sublabel: '~22-28 serial LLC misses/lookup · horizontal + vertical pointer steps',
                    value: 25,
                    displayValue: '~25.0 LLC misses/op',
                    tone: 'danger',
                  },
                ]}
                footnote="Command: perf stat -e cycles,instructions,L1-dcache-load-misses,LLC-load-misses,branch-misses ./bench_lookup"
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Redis <code>zset</code> Memory Sizing (10M Members)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Each Redis sorted-set entry allocates BOTH a hash table <code>dictEntry</code>{' '}
                      (for <MathFormula tex="O(1)" /> <code>ZSCORE</code>, ~24 B + bucket) AND a{' '}
                      <code>zskiplistNode</code> (<code>sds</code> ptr 8 B + double score 8 B +{' '}
                      <code>backward*</code> 8 B + avg <code>1.33 * 16 B</code> level array{' '}
                      <code>(forward*, span)</code> = ~45 B + jemalloc rounding &rarr; <strong>48–64 B</strong>).
                      Total overhead per entry excluding member string: <strong>~80–96 B</strong>{' '}
                      (&rarr; <strong>~800–960 MiB</strong> for 10M leaderboard entries!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. LSM MemTable: <code>InlineSkipList</code> vs. <code>ART</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Write-heavy LSM ingestion:</strong> RocksDB <code>InlineSkipList</code>{' '}
                      wins multi-threaded writes (zero node promotion locks, lock-free{' '}
                      <code>CAS</code> + <code>Splice</code> finger search).{' '}
                      <strong>Read-heavy / shared-prefix MemTable:</strong> an{' '}
                      <strong>Adaptive Radix Tree (ART)</strong>—a radix tree that dynamically sizes
                      per-byte child nodes to match fanout—cuts L1D/LLC misses by 2–3× on skewed or
                      prefix-heavy keys, which is why DuckDB and Umbra use ART while LSM engines
                      default to <code>InlineSkipList</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Hardware counters tell the whole story behind the chart above. Every Skip List hop
                jumps to an independent arena address, forcing roughly 25 serial Last-Level Cache
                (LLC) misses per lookup at one million random keys. Multi-way In-RAM B-Trees pack
                11 keys into a cache-aligned node and drop that count to roughly 4.5 misses—why
                Skip Lists rarely replace B-Trees or ART for read-dominated analytics.
              </p>
              <p>
                On the memory-sizing side, remember that Redis sorted sets actually maintain{' '}
                <em>two</em> paired structures per member: a hash table entry for constant-time{' '}
                <code>ZSCORE</code> plus a Skip List node with forward pointers and integer spans.
                Before you even add the string payload bytes, ten million leaderboard members
                already consume nearly a full gigabyte of metadata RAM.
              </p>
              <Callout kind="production" title="perf stat Forensics Checklist">
                When diagnosing ordered-index latency spikes: (1) check{' '}
                <code>LLC-load-misses / op</code> (Skip Lists pay ~25 pointer hops vs. ~4–5 for
                B-Trees); (2) check <code>branch-misses</code> (upper-level key comparisons
                mispredict ~50% of the time); (3) for Redis <code>zset</code> OOM incidents, budget
                ~80–96 B overhead per key before payload strings.
              </Callout>
            </>
          ),
        },
        {
          id: 'skiplist-treap-splay-lab-slide',
          title: 'Interactive Lab: Skip Lists, Treap Split/Merge & Splay Zig-Zig',
          subtitle:
            'Predict -> Observe -> Explain (POE) across express-lane search, rotation-free Treap split(k), Splay Zig-Zig path halving, and 16-core read contention',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Interactive stepping connects express-lane probabilities, Cartesian split/merge invariants, Splay potential halving, and multi-core MESI coherence behavior.',
          visual: <SkipListTreapSplayLab />,
          notes: (
            <>
              <p>
                Step through all four presets in Predict-Observe-Explain order. Start with{' '}
                <strong>1. Skip List Express</strong> to watch how express-lane pointers bypass
                unneeded keys, then move to <strong>2. Treap split(k)</strong> to see a clean cut
                along a single spine keep both BST and Min-Heap invariants alive without rotations.
              </p>
              <p>
                Next, test your intuition on <strong>3. Splay Zig-Zig</strong> (watching how
                rotating the grandparent first folds pairs off a deep chain) and finish with{' '}
                <strong>4. Read Contention</strong> to contrast Splay write-on-read cache invalidation
                against lock-free Shared reads on an arena Skip List.
              </p>
            </>
          ),
        },
        {
          id: 'check-sota-production-synthesis',
          title: 'Diagnostic Check: Production MemTable, Redis zset & Concurrency Selection',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 6.2.3',
          fragments: 0,
          takeaway:
            'Choose RocksDB InlineSkipList for lock-free concurrent LSM writes, Redis zskiplist when O(log n) ZRANK spans are needed alongside O(1) ZSCORE dicts, and cache-packed In-RAM B-Trees or ART for read-heavy LLC efficiency.',
          visual: (
            <CheckQuestion
              scenario="A staff engineer designs a multi-writer LSM-Tree MemTable supporting 16 concurrent writer threads, range scans, and zero per-node free() during active reads before flushing the MemTable to an SSTable."
              prompt="Which structure and engineering pattern best fits this MemTable requirement?"
              options={[
                {
                  id: 'a',
                  label: 'A global mutex-guarded Splay Tree so hot keys stay near the root for fast reads',
                  detail: 'Move-to-root caching accelerates skewed key writes across 16 writer threads.',
                },
                {
                  id: 'b',
                  label: 'A plain unbalanced BST with Hibbard deletion to avoid balancing overhead',
                  detail: 'Skipping rebalancing prevents rotation conflicts across concurrent writers.',
                },
                {
                  id: 'c',
                  label: 'An arena-packed lock-free Skip List (RocksDB InlineSkipList pattern) with p=1/4, bottom-up CAS on next[0], and Splice finger caching',
                  detail: 'Bump-arena towers need zero per-node free() until MemTable flush, and CAS on next[0] serializes without node-split locks.',
                },
                {
                  id: 'd',
                  label: 'A Redis zskiplist wrapped in a single-threaded event loop with 16 threads polling an MPSC ring',
                  detail: 'Serializing all 16 writers onto 1 core eliminates atomic CAS instructions.',
                },
              ]}
              correctId="c"
              explanation="This is the exact architecture of RocksDB's InlineSkipList: (1) tower nodes are bump-allocated from a MemTable arena and freed in bulk only when the entire immutable MemTable finishes flushing—eliminating per-node UAF/EBR overhead; (2) inserts linearize with an atomic CAS on next[0] bottom-up without splitting multi-key nodes; (3) Splice finger hints accelerate clustered/sequential writes, and p=1/4 saves 33% pointer RAM."
            />
          ),
          notes: (
            <>
              <p>
                RocksDB&apos;s <code>InlineSkipList</code> succeeds because it aligns every piece of
                its design with the LSM MemTable lifecycle: append-only bump allocation avoids
                per-node freeing, bottom-up <code>CAS</code> on level 0 avoids node-split locks, and
                thread-local finger hints speed up clustered writes.
              </p>
              <p>
                From here, the natural next step is cache-aligned multi-way In-RAM B-Trees,
                branchless Eytzinger layouts, and Adaptive Radix Trees—structures specifically built
                to cut those ~25 Skip List LLC cache misses down to ~4–5 misses per lookup.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
