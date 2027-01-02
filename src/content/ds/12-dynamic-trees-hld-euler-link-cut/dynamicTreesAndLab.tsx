import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { DynamicTreesRangeLab } from './labs/DynamicTreesRangeLab';

function EttSequenceSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Euler-Tour Tree storing directed edge occurrences in an Implicit Treap so cut(u, v) reduces to two splits and one merge"
    >
      <rect x="12" y="8" width="376" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        A. Euler Tour of Tree (Directed Edge Occurrences)
      </text>
      <text x="26" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cut edge (1, 3): split out open (1-&gt;3) and close (3-&gt;1) tokens
      </text>

      {/* Small tree */}
      <line x1="120" y1="84" x2="72" y2="132" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="120" y1="84" x2="178" y2="132" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="4 3" />
      <line x1="178" y1="132" x2="146" y2="180" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="178" y1="132" x2="218" y2="180" stroke="var(--ok)" strokeWidth="1.8" />

      {[
        { id: '1', x: 120, y: 84, tone: 'accent' },
        { id: '2', x: 72, y: 132, tone: 'neutral' },
        { id: '3', x: 178, y: 132, tone: 'ok' },
        { id: '4', x: 146, y: 180, tone: 'ok' },
        { id: '5', x: 218, y: 180, tone: 'ok' },
      ].map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r="13"
            fill={n.tone === 'ok' ? 'var(--ok-soft)' : n.tone === 'accent' ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.6"
          />
          <text
            x={n.x}
            y={n.y + 3.5}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--text)'}
          >
            {n.id}
          </text>
        </g>
      ))}
      <text x="164" y="106" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        cut(1,3)
      </text>
      <rect x="248" y="88" width="126" height="92" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="311" y="108" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Balanced BST
      </text>
      <text x="311" y="126" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Implicit Treap /
      </text>
      <text x="311" y="140" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Splay / Skip List
      </text>
      <text x="311" y="164" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        O(log n) split/merge
      </text>

      {/* Right Panel: Sequence Splice */}
      <rect x="404" y="8" width="404" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="418" y="29" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Treap Sequence Split: Component {'{1,2}'} &amp; Subtree {'{3,4,5}'}
      </text>
      <text x="418" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Tour = [A: 1, (1,2), 2, (2,1)] + [(1,3)] + [B: 3..5] + [(3,1)] + [C: 1]
      </text>

      {[
        { label: 'A: 1..2', x: 422, w: 72, tone: 'accent' },
        { label: '(1->3)', x: 500, w: 48, tone: 'danger' },
        { label: 'B: 3,4,5', x: 554, w: 108, tone: 'ok' },
        { label: '(3->1)', x: 668, w: 48, tone: 'danger' },
        { label: 'C: 1', x: 722, w: 68, tone: 'accent' },
      ].map((seg) => (
        <g key={seg.label}>
          <rect
            x={seg.x}
            y="72"
            width={seg.w}
            height="30"
            rx="5"
            fill={seg.tone === 'ok' ? 'var(--ok-soft)' : seg.tone === 'danger' ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={seg.tone === 'ok' ? 'var(--ok)' : seg.tone === 'danger' ? 'var(--danger)' : 'var(--accent)'}
            strokeWidth="1.4"
          />
          <text
            x={seg.x + seg.w / 2}
            y="91"
            textAnchor="middle"
            fontSize="8.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={seg.tone === 'ok' ? 'var(--ok)' : seg.tone === 'danger' ? 'var(--danger)' : 'var(--accent)'}
          >
            {seg.label}
          </text>
        </g>
      ))}

      <rect x="422" y="120" width="174" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="509" y="141" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        merge(A, C) -&gt; Tree {'{1, 2}'}
      </text>

      <rect x="614" y="120" width="176" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="702" y="141" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        B alone -&gt; Tree {'{3, 4, 5}'}
      </text>

      <text x="606" y="180" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Subtree sum / min / lazy-add on component B is a 1-node Treap root read!
      </text>
      <text x="606" y="196" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--warn)">
        Trade-off: ETT handles subtrees &amp; rerooting natively, NOT arbitrary u-&gt;v paths!
      </text>
    </svg>
  );
}

function LctAccessSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Link-Cut Tree decomposing a dynamic forest into solid Splay auxiliary trees connected by dashed path_parent pointers"
    >
      <rect x="12" y="8" width="388" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        A. Represented Tree (Solid Preferred + Dashed)
      </text>
      <text x="26" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Each node has &lt;= 1 solid preferred child; others link via dashed path_parent
      </text>

      {/* Solid path 0-1-3-5 */}
      <line x1="156" y1="74" x2="112" y2="116" stroke="var(--accent)" strokeWidth="2.8" />
      <line x1="112" y1="116" x2="84" y2="158" stroke="var(--accent)" strokeWidth="2.8" />
      <line x1="84" y1="158" x2="58" y2="196" stroke="var(--accent)" strokeWidth="2.8" />

      {/* Dashed path_parents */}
      <line x1="156" y1="74" x2="256" y2="116" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="112" y1="116" x2="178" y2="158" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="84" y1="158" x2="122" y2="196" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" />

      {[
        { id: '0', x: 156, y: 74, solid: true },
        { id: '1', x: 112, y: 116, solid: true },
        { id: '2', x: 256, y: 116, solid: false },
        { id: '3', x: 84, y: 158, solid: true },
        { id: '4', x: 178, y: 158, solid: false },
        { id: '5', x: 58, y: 196, solid: true },
        { id: '6', x: 122, y: 196, solid: false },
      ].map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r="13"
            fill={n.id === '6' ? 'var(--ok-soft)' : n.solid ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={n.id === '6' ? 'var(--ok)' : n.solid ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.6"
          />
          <text
            x={n.x}
            y={n.y + 3.5}
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.id === '6' ? 'var(--ok)' : n.solid ? 'var(--accent)' : 'var(--text)'}
          >
            {n.id}
          </text>
        </g>
      ))}

      <rect x="214" y="148" width="172" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="300" y="168" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Keyed by Tree Depth
      </text>
      <text x="300" y="185" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ch[0]=shallower, ch[1]=deeper
      </text>

      {/* Right Panel: Auxiliary Splay Forest */}
      <rect x="416" y="8" width="392" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="430" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
        B. Auxiliary Splay Forest (is_root(x) == true at Path Top)
      </text>
      <text x="430" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        access(6): splay(x), set ch[1]=prev, follow parent/path_parent up!
      </text>

      {/* Splay(3) inside Aux tree */}
      <rect x="436" y="64" width="166" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="519" y="82" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Aux Splay: {'{0, 1, 3, 5}'}
      </text>
      <text x="519" y="102" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        splay(3) -&gt; ch[1] = 5
      </text>
      <text x="519" y="120" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        set ch[1] = 6 (cuts 5!)
      </text>
      <text x="519" y="136" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        5.parent == 3, 3.ch[1] != 5
      </text>

      {/* Aux node 6 */}
      <rect x="646" y="76" width="140" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="716" y="96" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Aux Splay: {'{6}'}
      </text>
      <text x="716" y="111" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        6.parent = 3 (dashed!)
      </text>

      <line x1="646" y1="98" x2="604" y2="98" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 3" />

      <rect x="436" y="160" width="350" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="611" y="177" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        is_root(x): (p = parent[x]) == 0 || (ch[0][p] != x &amp;&amp; ch[1][p] != x)
      </text>
      <text x="611" y="192" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        One single field parent[x] encodes BOTH Splay parent AND dashed path_parent!
      </text>
    </svg>
  );
}

function LctSubtreeCliffSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of standard Link-Cut Tree failing on subtree min versus virtual-subtree accumulator and Top Trees"
    >
      <rect x="12" y="8" width="390" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Why Standard LCT Fails Subtree Aggregates
      </text>
      <text x="26" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        pull(u) only reads ch[0] &amp; ch[1] — dashed children are invisible!
      </text>

      <circle cx="132" cy="86" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="132" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        u
      </text>
      <line x1="120" y1="96" x2="78" y2="140" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="144" y1="96" x2="188" y2="140" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="146" y1="86" x2="256" y2="112" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />

      <rect x="44" y="140" width="66" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="77" y="157" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ch[0] (solid)
      </text>
      <rect x="154" y="140" width="66" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="187" y="157" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ch[1] (solid)
      </text>

      <rect x="242" y="94" width="144" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="314" y="113" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Dashed Subtrees (N/A)
      </text>
      <text x="314" y="128" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Invisible to pull(u)!
      </text>

      <text x="206" y="190" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Wait: ch[1] holds DEEPER preferred nodes, NOT u&apos;s light children!
      </text>

      {/* Right Panel: Fixes */}
      <rect x="418" y="8" width="390" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="432" y="29" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Virtual-Subtree Tracking vs. Top Trees
      </text>
      <text x="432" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Two exact mechanisms when dynamic trees need BOTH paths &amp; subtrees
      </text>

      <rect x="434" y="64" width="358" height="60" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="448" y="82" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Virtual Subtree Field (vir[u]) — Group Ops (+, XOR)
      </text>
      <text x="448" y="99" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        In access(x): vir[x] += sum[ch[1]] - sum[y]. Non-invertible min/max
      </text>
      <text x="448" y="113" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--warn)">
        needs a per-node auxiliary BST/multiset (O(log^2 n) or Splay-of-Splays).
      </text>

      <rect x="434" y="136" width="358" height="60" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="448" y="154" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Top Trees (Alstrup–Holm–de Lichtenberg–Thorup 2005)
      </text>
      <text x="448" y="171" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cluster edges via Rake (leaf fold) + Compress (path merge) into
      </text>
      <text x="448" y="185" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        a balanced ternary tree: O(log n) path + subtree + diameter + center!
      </text>
    </svg>
  );
}

export const dynamicTreesAndLabTopic: Topic = {
  id: 'dynamic-trees-ett-lct-sota',
  number: '10.2',
  title: 'Dynamic Trees (ETT, LCT, Top Trees), SOTA & Interactive Lab',
  summary:
    'Euler-Tour Trees (ETT), Link-Cut Trees (LCT) with access/makeroot/link/cut, Sleator-Tarjan preferred-path O(log n) amortized proof, Top Trees, Holm-de Lichtenberg-Thorup O(log^2 n) dynamic connectivity, batch-parallel RC-Trees, and DynamicTreesRangeLab.',
  status: 'ready',
  sections: [
    {
      id: 'ett-and-lct-internals',
      number: '10.2.1',
      title: 'Euler-Tour Trees (ETT), Link-Cut Trees (LCT) & Sleator–Tarjan Potential',
      depth: 'internals',
      summary:
        'Dynamic forest operations (link, cut, reroot, path & subtree aggregates) in O(log n) via Implicit Treaps over Euler tours and Splay-backed Link-Cut Trees.',
      prerequisites: [
        'Ch 6 (ds-11-skiplists-treaps-splay): Implicit Treaps & Splay Tree Access Lemma',
        'Section 10.1.2 (Light-Edge Lemma & HLD)',
      ],
      terms: [
        'Euler-Tour Tree (ETT)',
        'Link-Cut Tree (LCT)',
        'Preferred Path',
        'Path-Parent Pointer',
        'access / makeroot / link / cut',
      ],
      slides: [
        {
          id: 'euler-tour-trees',
          title: 'Euler-Tour Trees (ETT): Dynamic Subtrees via Treap Split & Merge',
          subtitle:
            'Representing directed-edge Euler tours in an Implicit Treap turns dynamic cut(u, v) and link(u, v) into O(log n) sequence splices',
          tag: 'Internals · Dynamic Subtree Forests',
          fragments: 1,
          takeaway:
            'Euler-Tour Trees store a dynamic forest as balanced BST sequences of vertex/edge occurrences, supporting O(log n) link, cut, reroot, and arbitrary subtree aggregates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  padding: '0.45rem 0.7rem',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                  <strong>Quick refresher — Implicit Treap:</strong> a randomized balanced binary
                  search tree keyed by <em>array position</em> rather than explicit key values.
                  Every element&apos;s index is implied by subtree sizes, so you can cut a sequence
                  in two (<code>split</code>) or glue two sequences together (<code>merge</code>) in{' '}
                  <MathFormula tex="O(\log n)" /> expected time while maintaining subtree sums or
                  minima at each node.
                </p>
              </div>
              <EttSequenceSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Rerooting an Euler Tour by Cyclic Rotation">
                  An Euler tour of an unrooted tree is a cyclic sequence! To <code>reroot(r)</code>{' '}
                  in <MathFormula tex="O(\log n)" />, simply <code>split</code> the Treap right
                  before any occurrence of <code>r</code> into <code>[L, R]</code> and{' '}
                  <code>merge(R, L)</code>. Then <code>link(u, v)</code> reroots both components,
                  inserts directed edges <code>(u-&gt;v)</code> and <code>(v-&gt;u)</code>, and
                  merges in 4 Treap operations!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panel A and Panel B as a ribbon-cutting trick. Write down the full
                directed walk around the tree, recording an open token <code>(1-&gt;3)</code> when
                you cross edge <code>(1, 3)</code> into subtree <code>3</code> and a matching close
                token <code>(3-&gt;1)</code> when you walk back out. Everything visited between
                those two tokens is exactly the entire subtree <code>{'{3, 4, 5}'}</code>.
              </p>
              <p>
                To delete edge <code>(1, 3)</code>, you never rebuild arrays or re-run DFS: locate
                those two edge tokens in the Implicit Treap (usually via a hash map or direct edge
                pointer for <MathFormula tex="O(1)" /> lookup plus an <MathFormula tex="O(\log n)" />{' '}
                climb to find their positions), split the ribbon into pieces <code>A</code>,{' '}
                <code>B</code>, and <code>C</code>, discard the two edge tokens, and call{' '}
                <code>merge(A, C)</code>. Subtree <code>B</code> stays intact as its own Treap, so
                reading its component sum or minimum is a single root lookup. That is why
                dynamic-graph algorithms like Holm–de Lichtenberg–Thorup rely on ETTs—they need to
                inspect entire components, whereas Link-Cut Trees specialize in root-to-node paths.
              </p>
            </>
          ),
        },
        {
          id: 'link-cut-trees-mechanics',
          title: 'Link-Cut Trees (LCT): Preferred Paths, Splay Auxiliary Trees & access()',
          subtitle:
            'Sleator–Tarjan (1983) replaces static HLD chains with dynamic preferred paths stored in Splay Trees keyed by depth',
          tag: 'Internals · Dynamic Path Forests',
          fragments: 1,
          takeaway:
            'Every Link-Cut Tree operation (findroot, makeroot, link, cut, path_query) reduces to access(v), which promotes the root-to-v path into one solid auxiliary Splay Tree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <LctAccessSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.6rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none', marginBottom: '0.25rem' }}>
                    Core Terms (Example: Tree Above)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    <strong>Preferred child &amp; edge:</strong> each node marks at most one child
                    (the most recently accessed branch) with a <em>solid</em> edge—above,{' '}
                    <code>5</code> is the preferred child of <code>3</code> via preferred edge{' '}
                    <code>3→5</code>. Maximal chains of solid edges form a{' '}
                    <strong>preferred path</strong> (<code>0-1-3-5</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none', marginBottom: '0.25rem' }}>
                    Auxiliary Splay, path-parent &amp; access(v)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Each preferred path lives in an <strong>auxiliary Splay Tree</strong> (a
                    self-adjusting BST rotating accessed nodes to its root in{' '}
                    <MathFormula tex="O(\log n)" /> amortized time) ordered by depth (left =
                    shallower, right = deeper). Its root holds a dashed{' '}
                    <strong>path-parent</strong> pointer to the parent path (e.g.,{' '}
                    <code>pa[6]=3</code>). <strong><code>access(6)</code></strong> walks up dashed
                    links, detaches <code>5</code>, and splices <code>6</code> so{' '}
                    <code>0-1-3-6</code> becomes one solid Splay Tree.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <CodeWalkthrough
                  title="Link-Cut Tree Core Primitives (C)"
                  filename="link_cut_tree.c"
                  language="c"
                  code={`int is_root(int x) { int p = pa[x]; return ch[p][0] != x && ch[p][1] != x; }

void push(int x) {
    if (!rev[x]) return;
    int t = ch[x][0]; ch[x][0] = ch[x][1]; ch[x][1] = t;
    if (ch[x][0]) rev[ch[x][0]] ^= 1;
    if (ch[x][1]) rev[ch[x][1]] ^= 1;
    rev[x] = 0;
}

void access(int x) {
    for (int y = 0; x; y = x, x = pa[x]) {
        splay(x);
        ch[x][1] = y;   // detach old deeper preferred child into dashed path_parent
        pull(x);
    }
}

void makeroot(int x) { access(x); splay(x); rev[x] ^= 1; }
void link(int u, int v) { makeroot(u); pa[u] = v; }
void cut(int u, int v) { makeroot(u); access(v); splay(v); ch[v][0] = pa[u] = 0; pull(v); }`}
                  steps={[
                    {
                      title: 'is_root(x) Encodes Dashed Edges Without Extra Pointers',
                      lines: [1],
                      tag: 'Invariant',
                      explanation:
                        'If x is the root of its auxiliary Splay Tree, pa[x] holds the dashed path_parent (so neither ch[pa[x]][0] nor ch[pa[x]][1] points back to x!). That single condition separates solid Splay edges from dashed cross-path links.',
                    },
                    {
                      title: 'Lazy Path Reversal in push(x)',
                      lines: [3, 4, 5, 6, 7, 8, 9],
                      tag: 'makeroot helper',
                      explanation:
                        'Flipping ch[x][0] and ch[x][1] reverses depth order along the solid path! Push rev down top-down along the Splay ancestor stack before calling rotate(x).',
                    },
                    {
                      title: 'access(x): Bottom-Up Preferred-Path Splice',
                      lines: [11, 12, 13, 14, 15, 16, 17],
                      tag: 'Core Primitive',
                      explanation:
                        'Splay x to the top of its auxiliary tree, overwrite ch[x][1] = y (demoting old ch[x][1] to dashed status automatically since its pa[] stays x), recompute pull(x), and climb via dashed pa[x].',
                    },
                    {
                      title: 'makeroot, link & cut in 3 Lines',
                      lines: [19, 20, 21],
                      tag: 'Forest API',
                      explanation:
                        'makeroot(x) exposes root->x and flips its depth order. link(u, v) sets dashed parent pa[u] = v (assuming disconnected). cut(u, v) makes u root, accesses v so u is v’s immediate left Splay child, and severs both pointers.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a Link-Cut Tree as self-rewiring HLD. One field <code>pa[x]</code> stores{' '}
                <em>both</em> solid Splay-parent links and dashed <code>path_parent</code> links:
                whenever neither child pointer of <code>pa[x]</code> points back to <code>x</code>,{' '}
                <code>x</code> is the root of its auxiliary Splay Tree and <code>pa[x]</code> is a
                dashed jump upward.
              </p>
              <p>
                Trace <code>access(6)</code> line by line. First (<code>x=6, y=0</code>), splay{' '}
                <code>6</code>, clear <code>ch[6][1] = 0</code>, and hop up dashed{' '}
                <code>pa[6] = 3</code>. Next (<code>x=3, y=6</code>), splay <code>3</code> inside{' '}
                <code>{'{0, 1, 3, 5}'}</code> and set <code>ch[3][1] = 6</code>. Node <code>5</code>{' '}
                keeps <code>pa[5] = 3</code>, so it automatically demotes to a dashed child instead
                of being deleted. In production, always guard <code>link</code> with{' '}
                <code>findroot(u) != findroot(v)</code> and guard <code>cut</code> by checking{' '}
                <code>ch[v][0] == u &amp;&amp; !ch[u][1]</code>.
              </p>
            </>
          ),
        },
        {
          id: 'sleator-tarjan-lct-proof',
          title: 'Sleator–Tarjan Preferred-Path Potential: Amortized O(log n) Proof',
          subtitle:
            'Why splicing k dashed edges inside access(v) does NOT cost O(k log n), collapsing instead to O(log n) amortized across any sequence of operations',
          tag: 'Theory · Amortized Complexity',
          fragments: 1,
          takeaway:
            'Combining Splay Tree potential Phi_splay = sum log2 s(x) with the <= floor(log2 n) heavy-edge preference cap bounds access(v) at O(log n) amortized.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Sleator–Tarjan (1983) Amortized O(log n) Link-Cut Proof"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Virtual + Solid Subtree Size & Auxiliary Rank',
                    tex: 's(x) = \\text{total represented subtree size under } x \\text{ in LCT}, \\quad r(x) = \\lfloor \\log_2 s(x) \\rfloor',
                    note: 'Define global potential Phi = sum_{x in T} r(x), counting BOTH solid and dashed descendants in the auxiliary forest!',
                  },
                  {
                    label: '2. Splay Access Lemma Across Auxiliary Tree Boundaries',
                    tex: '\\widehat{C}(\\text{splay}(x)) \\le 3\\bigl(r(t) - r(x)\\bigr) + 1',
                    note: 'By the Splay Tree Access Lemma (assigning rank r(x) = floor(log2 s(x)) from subtree size s(x)), splaying x to the root t of its current auxiliary tree telescopes cleanly against r(t) - r(x).',
                  },
                  {
                    label: '3. Telescoping Across k Dashed Splices in access(v)',
                    tex: '\\sum_{i=1}^{k} \\Bigl(3\\bigl(r(p_i) - r(x_i)\\bigr) + 1\\Bigr) \\le 3\\bigl(r(\\text{root}) - r(v)\\bigr) + k \\le 3\\log_2 n + k',
                    note: 'Here p_i is the root of the parent auxiliary tree above x_i, so r(x_i) <= r(p_i) <= r(x_{i+1}) telescopes across the entire root-to-v climb—except for the +1 per dashed hop (k)!',
                  },
                  {
                    label: '4. Bounding k via Heavy-Light Edge Potential',
                    tex: 'k = k_{\\text{heavy}} + k_{\\text{light}}, \\quad k_{\\text{heavy}} \\le \\lfloor \\log_2 n \\rfloor, \\quad \\Phi_{\\text{light}} = \\#\\{\\text{preferred light edges}\\}',
                    note: 'Define an edge (p, c) as heavy iff s_rep(c) > s_rep(p)/2. At most floor(log2 n) heavy edges exist on any root-to-v path! Every light edge promoted to preferred increases Phi_light by 1, while each heavy edge promoted destroys at most 1 preferred light sibling—yielding O(log n) amortized per access()!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why link() & cut() Preserve O(log n) Amortized Cost">
                  Because <code>cut</code> decreases subtree sizes <MathFormula tex="s(x)" /> along
                  at most one exposed path (decreasing <MathFormula tex="\Phi" />) and{' '}
                  <code>link</code> increases <MathFormula tex="s(x)" /> only on ancestors of the
                  root (<MathFormula tex="\Delta \Phi \le \log_2 n" />), every topology mutation
                  inherits the exact <MathFormula tex="O(\log n)" /> amortized bound!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                If <code>access(v)</code> crosses <MathFormula tex="k" /> dashed links and splays at
                each one, why isn&apos;t it <MathFormula tex="O(k \log n)" />? Steps 2 and 3 show
                the telescoping cancel-out: because rank <code>r(x)</code> counts both solid and
                dashed descendants, every auxiliary root&apos;s rank is bounded by the next
                tree&apos;s starting node, collapsing all <MathFormula tex="k" /> splays to{' '}
                <MathFormula tex="3 \log_2 n + k" />.
              </p>
              <p>
                Step 4 handles the remaining <MathFormula tex="+k" /> with a proof-only ruler—just
                like the virtual node weights <MathFormula tex="w(y)" /> in Splay optimality proofs
                that never appear in code. At most <MathFormula tex="\lfloor \log_2 n \rfloor" />{' '}
                heavy edges lie on any path; each light edge flipped to preferred adds credit to{' '}
                <MathFormula tex="\Phi_{\text{light}}" />, later released when a heavy splice knocks
                it dashed. Thus <code>access(v)</code> amortizes to{' '}
                <MathFormula tex="O(\log n)" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Data Structure for Dynamic Trees',
              authors: 'Daniel D. Sleator, Robert E. Tarjan',
              venue: 'Journal of Computer and System Sciences 26(3), pp. 362–391',
              year: 1983,
              note: 'Introduces Link-Cut Trees and proves the O(log n) amortized access/link/cut bound.',
            },
          ],
        },
      ],
    },
    {
      id: 'lct-limitations-top-trees-hdt',
      number: '10.2.2',
      title: 'Algorithmic Cliffs: LCT Subtree Limits, Top Trees & HDT Dynamic Connectivity',
      depth: 'internals',
      summary:
        'Why standard LCT fails subtree aggregates without virtual-subtree invariants, Top Trees via rake/compress clusters, and Holm-de Lichtenberg-Thorup O(log^2 n) dynamic connectivity.',
      prerequisites: ['Section 10.2.1 (Euler-Tour Trees & Link-Cut Trees)'],
      terms: [
        'Virtual Subtree Invariant',
        'Top Trees (Rake / Compress)',
        'Holm-de Lichtenberg-Thorup (HDT)',
        'Dynamic Connectivity',
      ],
      slides: [
        {
          id: 'lct-subtree-cliff-and-top-trees',
          title: 'Why Standard LCT Breaks on Subtrees (Virtual Augmentation & Top Trees)',
          subtitle:
            'In an LCT auxiliary Splay Tree, ch[1] holds deeper nodes on the preferred path—NOT the off-path dashed subtrees hanging off u',
          tag: 'Trade-Off · Path vs. Subtree Cliff',
          fragments: 1,
          takeaway:
            'Standard LCT only aggregates preferred paths; subtree sums need vir[u] updated on every dashed splice, while non-invertible subtree min/diameter needs ETT or Top Trees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LctSubtreeCliffSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      Virtual-Subtree Sum (Invertible Only)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Maintain <code>vir[x]</code> = sum of all <em>dashed</em> child subtrees.
                      Inside <code>access(x)</code>, when swapping <code>ch[x][1]</code> for{' '}
                      <code>y</code>, execute <code>vir[x] += sub[ch[x][1]] - sub[y]</code>! Works
                      for <code>+</code> and <code>XOR</code>, <strong>fails</strong> for{' '}
                      <code>min</code>/<code>max</code> (subtraction does not exist!).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Top Trees (Alstrup et al. 2005)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Recursively contracts a tree into edge-clusters via <strong>Rake</strong>{' '}
                      (fold degree-1 leaf edge onto adjacent edge) and <strong>Compress</strong>{' '}
                      (merge degree-2 path node). Handles <em>both</em> path and non-invertible
                      subtree/diameter/median queries in <MathFormula tex="O(\log n)" />!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Do not mistake an LCT auxiliary Splay Tree for the original rooted tree. As Panel A
                shows, <code>ch[0]</code> and <code>ch[1]</code> only hold shallower and deeper
                nodes along the preferred path—every off-path dashed subtree is invisible to{' '}
                <code>pull(u)</code>.
              </p>
              <p>
                Panel B contrasts the two fixes. For invertible operations like sum or XOR, track a
                virtual field <code>vir[u]</code> for all dashed children and update{' '}
                <code>vir[x] += sub[ch[x][1]] - sub[y]</code> during each <code>access(x)</code>{' '}
                swap. That fails for <code>min</code> and <code>max</code> because subtraction does
                not exist to undo a minimum. For non-invertible dynamic subtree queries alongside
                paths, attach a secondary ordered BST at each node or switch to a{' '}
                <strong>Top Tree</strong>, which clusters edges via Rake and Compress in{' '}
                <MathFormula tex="O(\log n)" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Maintaining Information in Fully Dynamic Trees with Top Trees',
              authors: 'Stephen Alstrup, Jacob Holm, Kristian de Lichtenberg, Mikkel Thorup',
              venue: 'ACM Transactions on Algorithms (TALG) 1(2), pp. 243–262',
              year: 2005,
              note: 'Unifies path, subtree, diameter, and center queries via Rake & Compress edge clusters.',
            },
          ],
        },
        {
          id: 'hdt-dynamic-connectivity',
          title: 'Dynamic Graph Connectivity: Holm–de Lichtenberg–Thorup vs. LCT & ETT',
          subtitle:
            'LCT and ETT only maintain acyclic forests; general dynamic graphs with cycles require level-indexed ETT spanning forests to find replacement edges on cut()',
          tag: 'Internals · General Graph Connectivity',
          fragments: 1,
          takeaway:
            'Holm-de Lichtenberg-Thorup (2001) maintains O(log n) leveled Euler-Tour spanning forests, charging replacement-edge scans to edge level promotions for O(log^2 n) amortized updates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="HDT Level-Indexed Spanning Forest Delete(u, v) Sketch (Python)"
                filename="hdt_connectivity.py"
                language="python"
                code={`# Invariant: F_0 >= F_1 >= ... >= F_L spanning forests; every edge has level in [0..L]
# Size invariant: every tree component in F_i has <= floor(n / 2^i) vertices!
def delete_edge(u, v):
    if not is_tree_edge(u, v):
        remove_non_tree_edge(u, v)
        return
    lvl = edge_level(u, v)
    for i in range(lvl, -1, -1):
        ett[i].cut(u, v)                  # Remove (u, v) from F_0..F_lvl
    for i in range(lvl, -1, -1):
        Tu, Tv = ett[i].comp(u), ett[i].comp(v)
        small = Tu if Tu.size <= Tv.size else Tv
        ett[i].promote_all_tree_edges(small, i + 1)  # size(small) <= n / 2^(i+1)!
        rep = ett[i].scan_non_tree_edges(small)      # First edge bridging Tu <-> Tv wins
        if rep is not None:
            for j in range(i, -1, -1): ett[j].link(*rep)
            return
        # Failed edges are demoted/promoted to level i+1 -> paid once per level!`}
                steps={[
                  {
                    title: 'Component Size Invariant Across O(log n) Levels',
                    lines: [1, 2],
                    tag: 'Level Invariant',
                    explanation:
                      'Maintaining L = floor(log2 n) Euler-Tour spanning forests guarantees that any tree component at level i has at most n / 2^i nodes. An edge promoted from level i to i+1 halves its maximum future component budget.',
                  },
                  {
                    title: 'Cut Tree Edge Across F_0 .. F_lvl',
                    lines: [7, 8, 9],
                    tag: 'Forest Cut',
                    explanation:
                      'When a spanning-tree edge at level lvl is deleted, it disappears from every forest F_0 .. F_lvl (O(log^2 n) ETT cuts total). We must now search for a replacement non-tree edge.',
                  },
                  {
                    title: 'Smaller-Half Promotion + Amortized Scan',
                    lines: [10, 11, 12, 13, 14, 15, 16, 17],
                    tag: 'O(log^2 n) Bound',
                    explanation:
                      'Pick the smaller split half small (size <= size(comp)/2 <= n / 2^(i+1)), promote its level-i tree edges to F_{i+1}, and scan incident non-tree edges via ETT augmentation. Every failed non-tree edge moves to level i+1—happening at most L = floor(log2 n) times in its entire lifetime!',
                  },
                ]}
              />
              <Fragment index={1}>
                <CheckQuestion
                  scenario="You need to maintain a dynamic undirected graph (with cycles) under arbitrary insert_edge(u, v), delete_edge(u, v), and connected(u, v), AND also query the minimum vertex weight inside u's connected component."
                  prompt="Why does a standalone Link-Cut Tree fail here, and what architecture solves both requirements?"
                  options={[
                    {
                      id: 'a',
                      label: 'LCT supports cycles natively via makeroot(), so no ETT or replacement-edge search is needed',
                      detail: 'LCT path_parent pointers turn cycles into valid Splay rings.',
                    },
                    {
                      id: 'b',
                      label: 'Standard LCT handles subtree min natively in O(1), failing only on insert_edge',
                      detail: 'LCT pull() already covers all dashed subtrees.',
                    },
                    {
                      id: 'c',
                      label: 'LCT rejects cycles AND misses dashed subtree minima; Holm-de Lichtenberg-Thorup (using ETT spanning forests) tracks replacement edges in O(log^2 n) and supports component min natively',
                      detail: 'ETT augments each Euler-tour Treap node with subtree/component min in O(log n), while HDT handles cyclic deletions.',
                    },
                    {
                      id: 'd',
                      label: 'Heavy-Light Decomposition solves dynamic edge insertions and deletions in O(log^2 n) without rebuilding',
                      detail: 'HLD arrays dynamically resize on arbitrary graph cuts.',
                    },
                  ]}
                  correctId="c"
                  explanation="Link-Cut Trees require the graph to stay acyclic (linking two nodes in the same component corrupts the Splay forest) and do not aggregate dashed off-path subtrees without extra per-node structures. Holm–de Lichtenberg–Thorup (2001) maintains leveled Euler-Tour Trees (ETTs) for O(log^2 n) amortized cyclic connectivity, and each ETT Treap root maintains the component's minimum vertex weight in O(log n) automatically!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The Python sketch shows why Holm–de Lichtenberg–Thorup (HDT) achieves deterministic{' '}
                <MathFormula tex="O(\log^2 n)" /> amortized edge deletion on arbitrary graphs with
                cycles. It stacks <MathFormula tex="\lfloor \log_2 n \rfloor" /> nested Euler-Tour
                spanning forests so that every connected component at level <code>i</code> holds at
                most <MathFormula tex="n / 2^i" /> vertices. When a tree edge breaks at level{' '}
                <code>lvl</code>, we cut it from all forests up to <code>lvl</code> and search
                upward for a replacement non-tree edge that reconnects the two halves. Scanning the{' '}
                <em>smaller</em> half ensures every promoted edge lands in a component at most half
                its previous size, so each edge can be scanned and promoted at most{' '}
                <MathFormula tex="\log_2 n" /> times over its entire lifetime.
              </p>
              <p>
                Before implementing HDT, check whether your problem actually needs online deletions.
                If edges are only ever inserted (incremental-only), a classic{' '}
                <strong>Disjoint-Set Union (DSU)</strong>—parent-pointer trees using path
                compression and union-by-rank—answers connectivity in effectively constant{' '}
                <MathFormula tex="O(\alpha(n))" /> time. If all insertions and deletions are known
                ahead of time (offline), pairing rollback DSU with a Segment Tree over the query
                timeline solves connectivity in <MathFormula tex="O(q \log q \log n)" /> with far
                less code.
              </p>
            </>
          ),
          references: [
            {
              label: 'Poly-Logarithmic Deterministic Fully-Dynamic Algorithms for Connectivity',
              authors: 'Jacob Holm, Kristian de Lichtenberg, Mikkel Thorup',
              venue: 'Journal of the ACM 48(4), pp. 723–760',
              year: 2001,
              note: 'Proves O(log^2 n) amortized dynamic connectivity via leveled Euler-Tour spanning forests.',
            },
          ],
        },
        {
          id: 'check-dynamic-tree-selection',
          title: 'Diagnostic Check: LCT vs. ETT vs. Top Trees vs. HDT Connectivity',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'Use LCT (+vir[]) for invertible dynamic subtree sums and path ops, ETT for dynamic subtree min/max, Top Trees for both path and non-invertible subtree ops, and HDT when graphs contain cycles.',
          visual: (
            <CheckQuestion
              scenario="A team wants to track a dynamic forest (no cycles) with arbitrary link(u, v) and cut(u, v) operations, plus TWO online query types: (1) minimum vertex weight on the path between u and v, and (2) minimum vertex weight inside the entire subtree rooted at u."
              prompt="Why does adding a single vir[u] field to a standard Link-Cut Tree fail requirement (2), and which structure cleanly solves BOTH requirements in O(log n)?"
              options={[
                {
                  id: 'a',
                  label: 'vir[u] works for subtree min too because min(a, b) is associative; plain LCT already handles both in O(log n)',
                  detail: 'Associativity allows combining two ranges, not removing an old branch when ch[x][1] is replaced.',
                },
                {
                  id: 'b',
                  label: 'Adding vir[u] fails because min has no inverse (you cannot subtract a newly promoted preferred child from the old dashed minimum); Top Trees handle both path min and non-invertible subtree min in O(log n)',
                  detail: 'Invertible ops (+, XOR) work with vir[u], whereas non-invertible ops (min, max) require a per-node secondary BST/multiset or Rake-Compress Top Trees.',
                },
                {
                  id: 'c',
                  label: 'Holm-de Lichtenberg-Thorup dynamic connectivity is required whenever a query asks for minimum weight',
                  detail: 'HDT only adds overhead for cycles and replacement-edge search; the graph here is already a forest.',
                },
                {
                  id: 'd',
                  label: 'Standard Euler-Tour Trees support both arbitrary u->v path min and subtree min natively in O(log n)',
                  detail: 'ETT supports subtree/component min cleanly, NOT arbitrary u->v path queries.',
                },
              ]}
              correctId="b"
              explanation="When access(x) replaces ch[x][1] with a newly promoted child y, a virtual-subtree sum simply adds sub[old] and subtracts sub[y]. Minimum has no subtraction inverse, so vir[x] cannot drop y's old contribution without scanning or storing all dashed children in a secondary balanced structure! Plain ETT solves subtree min cleanly but cannot query arbitrary u->v paths; HDT is only needed when graphs contain cycles. Top Trees (via Rake and Compress clusters) support both path min and non-invertible subtree min natively in O(log n)."
            />
          ),
          notes: (
            <p>
              Keep a crisp mental checklist before picking a dynamic tree. Ask two questions first:
              can the graph form cycles (if yes, you need HDT or offline rollback DSU, not LCT)?
              Second, do you need path queries, subtree queries, or both—and if both, is the
              operator invertible like sum/XOR or non-invertible like min/max? That two-step filter
              immediately separates LCT, virtual-augmented LCT, ETT, and Top Trees.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-production-and-lab',
      number: '10.2.3',
      title: '2024–2026 SOTA, Production Routing/Hierarchy Trade-Offs & Interactive Lab',
      depth: 'sota',
      summary:
        'Batch-parallel Euler-Tour & RC-Trees in Aspen/ParlayLib, incremental build/DOM tree invalidation, production trade-offs across Sparse Table / Fenwick / HLD / LCT, and DynamicTreesRangeLab.',
      prerequisites: ['Section 10.2.1 (ETT & LCT)', 'Section 10.2.2 (Top Trees & HDT)'],
      terms: [
        'Batch-Parallel Euler-Tour Trees',
        'Parallel RC-Trees (ParlayLib)',
        'Incremental Build / DOM Invalidation',
        'DynamicTreesRangeLab',
      ],
      slides: [
        {
          id: 'sota-parallel-dynamic-trees',
          title: '2024–2026 SOTA: Batch-Parallel ETT, RC-Trees & Incremental Build/DOM Trees',
          subtitle:
            'Modern multi-core graph engines replace sequential Splay pointer-chasing with batch-parallel skip-list Euler tours, Rake-Compress trees, and flat dirty-interval invalidation',
          tag: 'SOTA · 2024–2026 Parallel & Incremental Engines',
          fragments: 2,
          takeaway:
            'Batch-parallel ETTs and RC-Trees (ParlayLib/Aspen) ingest k links/cuts simultaneously in O(k log(1 + n/k)) work and polylogarithmic span, while incremental build/DOM engines favor flat tin/tout dirty intervals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Batch-Parallel ETT &amp; RC-Trees (ParlayLib / Aspen)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Sequential LCTs serialize every rotation behind a single root lock.{' '}
                      <strong>Batch-Parallel Euler-Tour Trees</strong> (Tseng, Dhulipala &amp;
                      Blelloch) use parallel skip-list sequences to apply{' '}
                      <MathFormula tex="k" /> cuts/links concurrently in{' '}
                      <MathFormula tex="O(k \log(1 + n/k))" /> expected work and{' '}
                      <MathFormula tex="O(\log n \log^* n)" /> span.{' '}
                      <strong>Batch-Parallel RC-Trees</strong> (Anderson &amp; Blelloch,{' '}
                      <code>ParlayLib</code>) parallelize Rake-Compress clustering for arbitrary
                      path/subtree/LCA queries!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Incremental Build &amp; Browser DOM Invalidation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Incremental compilers (Rust <code>salsa</code>, Bazel Skyframe) and browser
                      DOM/layout engines (Blink, Servo) see 1000x more attribute reads/dirty-bit
                      propagations than structural reparenting. They pair{' '}
                      <strong>flat arena trees + DFS <code>tin/tout</code> intervals</strong> with
                      epoch-versioned dirty flags—recomputing <code>tin/tout</code> only on rare
                      structural edits rather than paying pointer-heavy LCT splay overhead on reads.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why LCTs Lose to Batch-Parallel Trees on Multi-Core CPUs">
                Every <code>splay(x)</code> in a Link-Cut Tree mutates parent/child pointers even on
                read-only queries, bouncing shared cache lines between CPU cores (the same
                read-mutation contention that plagues self-adjusting Splay Trees). Parallel dynamic
                graph frameworks (<code>Aspen</code> / <code>ParlayLib</code>) therefore favor
                read-mostly <strong>functional C-trees</strong> and{' '}
                <strong>batch-parallel ETT/RC-Trees</strong>.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Sequential Link-Cut Trees were designed for a single-core RAM model where mutating
                pointers during reads looked free. On modern multi-core machines, every{' '}
                <code>splay()</code> turns a harmless lookup into a cache-line write, triggering
                MESI invalidation storms across cores and forcing heavy global locking.
              </p>
              <p>
                That hardware shift explains the two dominant modern designs shown above. In
                high-churn graph analytics, <strong>batch-parallel ETTs</strong> and{' '}
                <strong>RC-Trees</strong> collect <MathFormula tex="k" /> links or cuts into one
                parallel batch, achieving <MathFormula tex="O(k \log(1 + n/k))" /> expected work:
                when <MathFormula tex="k = 1" /> it matches sequential <MathFormula tex="O(\log n)" />,
                and when <MathFormula tex="k = \Omega(n)" /> it compresses down to linear{' '}
                <MathFormula tex="O(n)" /> work across all cores. Meanwhile, read-heavy incremental
                compilers and browser DOM engines avoid pointer-heavy dynamic trees altogether,
                storing flat arena arrays with <code>tin/tout</code> intervals and rebuilding only
                after rare structural edits.
              </p>
            </>
          ),
          references: [
            {
              label: 'Batch-Parallel Euler Tour Trees',
              authors: 'Thomas Tseng, Laxman Dhulipala, Guy E. Blelloch',
              venue: 'ALENEX (SIAM) 2019 & ParlayLib dynamic tree suite',
              year: 2019,
              note: 'Achieves O(k log(1 + n/k)) expected work and polylog span for batch link/cut.',
            },
            {
              label: 'Deterministic Parallel Rake-Compress Trees (RC-Trees)',
              authors: 'Daniel Anderson, Guy E. Blelloch',
              venue: 'ACM SPAA / ParlayLib',
              year: 2023,
              note: 'Supports parallel batch topology updates plus path, subtree, and LCA queries.',
            },
          ],
        },
        {
          id: 'production-routing-hierarchy-choice',
          title: 'Production Decision Matrix: Sparse Table vs. Fenwick vs. HLD vs. LCT',
          subtitle:
            'Matching workload mutability, topology churn, and operator algebra (idempotent vs. invertible vs. monoid) for N = 1,000,000 nodes',
          tag: 'Production · Staff Engineering Trade-Offs',
          fragments: 1,
          takeaway:
            'Choose the simplest contiguous-array primitive that matches your mutation pattern: Sparse Table (static), tin/tout Fenwick (mutable subtree/path), HLD (static topology + arbitrary path ops), LCT/ETT (dynamic links/cuts).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Estimated Query Latency & Footprint at N = 1,000,000 Nodes (Single-Thread C++/Rust)"
                defaultScale="log"
                items={[
                  {
                    label: 'Sparse Table (Euler +/-1 RMQ LCA)',
                    sublabel: 'Static topology & weights · O(1) idempotent query · ~160 MB (20 x N x 8 B)',
                    value: 4,
                    displayValue: '~4 ns (O(1))',
                    tone: 'ok',
                  },
                  {
                    label: 'tin/tout Fenwick Tree (Subtree Sum)',
                    sublabel: 'Static topology, point weight updates · O(log n) · 8 MB contiguous (fits L3!)',
                    value: 28,
                    displayValue: '~28 ns (O(log n))',
                    tone: 'accent',
                  },
                  {
                    label: 'HLD + Iterative Segment Tree (Path Max)',
                    sublabel: 'Static topology, path updates · <=20 chains · 24 MB flat arrays',
                    value: 140,
                    displayValue: '~140 ns (O(log^2 n))',
                    tone: 'purple',
                  },
                  {
                    label: 'Link-Cut Tree (Dynamic link/cut Path Max)',
                    sublabel: 'Dynamic forest · Splay pointer chasing · 40 MB AoS structs',
                    value: 620,
                    displayValue: '~620 ns (amortized O(log n))',
                    tone: 'warn',
                  },
                ]}
                footnote="Illustrative analytical model at N = 10^6: contiguous array Fenwick/HLD exploit hardware L2/L3 prefetching, whereas LCT pointer chasing incurs random LLC/DRAM misses on every splay step."
              />
              <Fragment index={1}>
                <CheckQuestion
                  scenario="You are designing an enterprise cloud IAM / RBAC permission engine with 800,000 org-hierarchy nodes. Most traffic (99.9%) checks effective inherited policy along root-to-node paths or updates a node's policy weight; team reparenting (link/cut) happens once every few minutes in background batch syncs."
                  prompt="Which data-structure architecture delivers the lowest tail latency and highest read concurrency?"
                  options={[
                    {
                      id: 'a',
                      label: 'Single-threaded Link-Cut Tree with splay() on every read request',
                      detail: 'Mutates tree pointers during read queries under a global mutex.',
                    },
                    {
                      id: 'b',
                      label: "Offline Mo's Algorithm re-sorting the 800,000 nodes on every live RPC request",
                      detail: 'Mo requires offline batches and cannot serve single low-latency RPCs.',
                    },
                    {
                      id: 'c',
                      label: 'Holm-de Lichtenberg-Thorup dynamic connectivity with 20 ETT levels',
                      detail: 'Org hierarchies are trees (acyclic), and HDT adds 20x forest overhead.',
                    },
                    {
                      id: 'd',
                      label: 'Double-buffered flat tin/tout + HLD Fenwick/Segment snapshot rebuilt off-thread on rare reparenting',
                      detail: 'Zero-lock contiguous reads (RCU swap on topology change) + O(log n) in-place policy weight updates.',
                    },
                  ]}
                  correctId="d"
                  explanation="Because structural reparenting is rare (minutes apart) while path/policy reads dominate (99.9%) across many CPU cores, a Link-Cut Tree would serialize reads behind splay pointer mutations and suffer LLC misses. Double-buffering flat HLD or tin/tout Fenwick arrays with RCU/epoch pointer swaps lets reads run lock-free in cache-warm contiguous memory while background rebuilds absorb rare topology edits."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the horizontal bars on the log scale carefully: asymptotic big-O rarely
                tells the whole wall-clock story. At one million nodes, HLD&apos;s worst-case{' '}
                <MathFormula tex="O(\log^2 n)" /> path max beats a Link-Cut Tree&apos;s amortized{' '}
                <MathFormula tex="O(\log n)" /> by roughly 4x in latency because flat, contiguous
                arrays stream cleanly through hardware prefetchers and fit in L3 cache. Every LCT
                splay step chases heap-allocated pointers across random memory addresses, stalling
                on DRAM misses.
              </p>
              <p>
                In practice, treat Link-Cut Trees as a specialized tool you reach for only when
                topology edits happen constantly—such as dynamic minimum spanning trees checking the
                heaviest edge on a cycle before swapping, online blocking-flow algorithms like Dinic
                with dynamic trees, or interactive scene graphs that reparent subtrees every frame.
                For immutable compiler dominator trees or routing tables, Binary Lifting and Sparse
                Tables win easily; for org charts and policy hierarchies with rare reparenting,
                double-buffered flat HLD arrays deliver lock-free read scaling.
              </p>
            </>
          ),
        },
        {
          id: 'dynamic-trees-range-lab-slide',
          title: 'Interactive Lab: Dynamic Trees, HLD & Static Range Queries',
          subtitle:
            'Predict -> Observe -> Explain across Sparse Table overlap, tin/tout Binary Lifting, HLD chain climbs, and Link-Cut access() rewiring',
          tag: 'Interactive Lab · Chapter 10',
          fragments: 0,
          takeaway:
            'Toggle between all 4 regimes to verify how static precomputation, DFS flattening, heavy-chain partitioning, and preferred-path splay splices trade memory for O(1) to O(log n) bounds.',
          visual: <DynamicTreesRangeLab />,
          notes: (
            <p>
              Work through all four presets in order using the Predict → Observe → Explain buttons.
              Start with <strong>Sparse Table &amp; Mo</strong> to see why two overlapping length-4
              windows answer idempotent RMQ in two reads. Next, compare{' '}
              <strong>Flattening &amp; Lift</strong> against <strong>HLD Heavy Chains</strong>:
              watch how DFS timestamps bound subtrees in <MathFormula tex="O(1)" /> while heavy-first
              ordering packs the entire path(6, 2) into three contiguous Segment Tree slices. Finish
              with <strong>Link-Cut access()</strong> to verify that node <code>5</code> is demoted
              to a dashed pointer rather than deleted.
            </p>
          ),
        },
      ],
    },
  ],
};
