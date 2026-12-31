import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { FptTreewidthGamesLab } from './labs/FptTreewidthGamesLab';

const TREEWIDTH_MIS_DP_CODE = `def max_indep_set_nice_td(node, bags, children, adj):
    # dp[S] = max MIS weight inside subtree(node) whose intersection with bag(node) is S
    kind = node.kind  # 'LEAF', 'INTRODUCE', 'FORGET', or 'JOIN'
    bag = bags[node.id]
    if kind == 'LEAF':
        return {frozenset(): 0}
    if kind == 'INTRODUCE':  # bag = child_bag U {v}
        child_dp = max_indep_set_nice_td(children[node.id][0], bags, children, adj)
        v = node.vertex
        res = {}
        for S, val in child_dp.items():
            res[S] = val  # Option 1: exclude v
            if all(u not in S for u in adj[v] & bag):
                res[S | {v}] = val + 1  # Option 2: include v if independent in bag
        return res
    if kind == 'FORGET':  # bag = child_bag \ {v}
        child_dp = max_indep_set_nice_td(children[node.id][0], bags, children, adj)
        v = node.vertex
        res = {}
        for S, val in child_dp.items():
            key = S - {v}
            res[key] = max(res.get(key, 0), val)
        return res
    # JOIN: left_bag == right_bag == bag
    left_dp = max_indep_set_nice_td(children[node.id][0], bags, children, adj)
    right_dp = max_indep_set_nice_td(children[node.id][1], bags, children, adj)
    return {S: left_dp[S] + right_dp[S] - len(S) for S in left_dp if S in right_dp}`;

const SPRAGUE_GRUNDY_CODE = `def grundy_dp_and_winning_move(heaps, transitions):
    # 1. Precompute G(x) = mex{ G(x') } per independent subgame component
    G = {}
    def get_grundy(x):
        if x in G:
            return G[x]
        reachable = {get_grundy(nx) for nx in transitions(x)}
        g = 0
        while g in reachable:
            g += 1
        G[x] = g
        return g
    # 2. Sprague-Grundy XOR composition across all subgames
    nim_sum = 0
    for h in heaps:
        nim_sum ^= get_grundy(h)
    if nim_sum == 0:
        return None  # P-position: second player has winning strategy!
    # 3. Extract winning move: pick subgame i where target = G(h_i) ^ nim_sum < G(h_i)
    for i, h in enumerate(heaps):
        target = get_grundy(h) ^ nim_sum
        if target < get_grundy(h):
            for nh in transitions(h):
                if get_grundy(nh) == target:
                    return (i, nh)  # Reduces total XOR sum to 0!`;

function TreeDecompositionSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="5-node graph G and its tree decomposition of width 2 showing vertex coverage, edge coverage, and connected subtree running intersection"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Tree Decomposition (T, {'{X_t}'}) on a 5-Node Graph: Treewidth tw(G) = max|X_t| - 1 = 2
      </text>

      {/* Left: Graph G */}
      <rect x="24" y="46" width="320" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="184" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Graph G (Two Triangles Sharing Edge B-C)
      </text>
      <line x1="88" y1="120" x2="174" y2="90" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="88" y1="120" x2="174" y2="152" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="174" y1="90" x2="174" y2="152" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="174" y1="90" x2="262" y2="90" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="174" y1="152" x2="262" y2="90" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="262" y1="90" x2="304" y2="148" stroke="var(--border-strong)" strokeWidth="1.8" />

      {[
        { lbl: 'A', x: 88, y: 120, tone: 'ok' },
        { lbl: 'B', x: 174, y: 90, tone: 'accent' },
        { lbl: 'C', x: 174, y: 152, tone: 'accent' },
        { lbl: 'D', x: 262, y: 90, tone: 'purple' },
        { lbl: 'E', x: 304, y: 148, tone: 'warn' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle cx={n.x} cy={n.y} r="13" fill="var(--bg-elevated)" stroke={`var(--${n.tone})`} strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}
      <text x="184" y="184" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Separator {'{B, C}'} disconnects A from {'{D, E}'}
      </text>

      {/* Right: Tree T of Bags */}
      <rect x="362" y="46" width="454" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="589" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Tree T of Bags (Max Bag Size = 3 =&gt; tw = 2)
      </text>

      <line x1="484" y1="112" x2="544" y2="112" stroke="var(--ok)" strokeWidth="2" />
      <line x1="654" y1="112" x2="706" y2="112" stroke="var(--ok)" strokeWidth="2" />

      <rect x="378" y="88" width="106" height="48" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="431" y="109" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X_1: {'{A, B, C}'}
      </text>
      <text x="431" y="125" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        covers A-B, A-C, B-C
      </text>

      <rect x="544" y="88" width="110" height="48" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="599" y="109" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        X_2: {'{B, C, D}'}
      </text>
      <text x="599" y="125" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        covers B-D, C-D
      </text>

      <rect x="706" y="88" width="96" height="48" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="754" y="109" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X_3: {'{D, E}'}
      </text>
      <text x="754" y="125" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        covers D-E
      </text>

      <rect x="378" y="150" width="424" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="590" y="171" textAnchor="middle" fontSize="8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        Running Intersection: B,C in {'{X_1, X_2}'}, D in {'{X_2, X_3}'} — all connected subtrees!
      </text>
    </svg>
  );
}

function ExpanderCliffSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Treewidth spectrum from trees (tw=1) and structured CFGs (tw<=6) to 2D grids (tw=sqrt(n)) and expanders (tw=Omega(n))"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="182"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        The Treewidth Cliff: Bounded Structure vs. 2D Grids &amp; Expanders
      </text>

      {[
        {
          title: 'Trees / Acyclic Joins',
          tw: 'tw = 1',
          dp: 'O(n) / Yannakakis',
          note: 'Zero cycles; bag size <= 2',
          tone: 'ok',
          x: 24,
        },
        {
          title: 'Structured CFGs',
          tw: 'tw <= 6 (Thorup)',
          dp: 'O(c^6 * n) poly',
          note: 'No goto -> constant separators',
          tone: 'accent',
          x: 226,
        },
        {
          title: 'sqrt(n) x sqrt(n) Grid',
          tw: 'tw = sqrt(n)',
          dp: '2^{O(sqrt(n))} subexp',
          note: 'Planar, yet tw grows as n^{1/2}',
          tone: 'warn',
          x: 428,
        },
        {
          title: 'd-Regular Expanders',
          tw: 'tw = Omega(n)',
          dp: '2^{Omega(n)} blowup!',
          note: 'Sparse (deg=3), no small cut!',
          tone: 'danger',
          x: 630,
        },
      ].map((c) => (
        <g key={c.title}>
          <rect
            x={c.x}
            y="46"
            width="186"
            height="130"
            rx="8"
            fill={`var(--${c.tone}-soft)`}
            stroke={`var(--${c.tone}-border)`}
            strokeWidth="1.5"
          />
          <text x={c.x + 93} y="68" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={`var(--${c.tone})`}>
            {c.title}
          </text>
          <rect x={c.x + 14} y="80" width="158" height="24" rx="5" fill="var(--bg-elevated)" stroke={`var(--${c.tone}-border)`} />
          <text x={c.x + 93} y="96" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${c.tone})`}>
            {c.tw}
          </text>
          <text x={c.x + 93} y="124" textAnchor="middle" fontSize="8.1" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.dp}
          </text>
          <text x={c.x + 93} y="148" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
            {c.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SpragueGrundySumSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Sprague-Grundy theorem mapping independent impartial subgames to Nim heaps via mex and combining them via bitwise XOR"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="190"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Sprague–Grundy Theorem: Every Finite Impartial Game Sum Reduces to Nim XOR
      </text>

      <rect x="24" y="46" width="246" height="136" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="147" y="67" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        1. Independent Subgames
      </text>
      <text x="147" y="92" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        G = G_1 + G_2 + ... + G_m
      </text>
      <text x="147" y="114" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Player picks 1 subgame G_i
      </text>
      <text x="147" y="132" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        and makes 1 legal move in G_i.
      </text>
      <text x="147" y="158" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Naive state space: prod |S_i|
      </text>

      <text x="284" y="118" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">
        →
      </text>

      <rect x="298" y="46" width="246" height="136" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="421" y="67" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        2. Grundy Number (mex)
      </text>
      <text x="421" y="92" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        G(u) = mex{'{ G(v) : u -> v }'}
      </text>
      <text x="421" y="114" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Smallest non-negative integer
      </text>
      <text x="421" y="132" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        NOT in reachable children.
      </text>
      <text x="421" y="158" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        G(u) == 0 iff u is P-position!
      </text>

      <text x="558" y="118" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text-muted)">
        →
      </text>

      <rect x="572" y="46" width="244" height="136" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="694" y="67" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        3. Nim Bitwise XOR-Sum
      </text>
      <text x="694" y="92" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        G(G) = G(G_1) ^ ... ^ G(G_m)
      </text>
      <text x="694" y="114" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        N-position iff XOR != 0;
      </text>
      <text x="694" y="132" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        drop one G(G_i) to G(G_i)^XOR.
      </text>
      <text x="694" y="158" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Linear sum complexity: sum |S_i|!
      </text>
    </svg>
  );
}

export const treewidthCombinatorialGamesAndProdTopic: Topic = {
  id: 'treewidth-combinatorial-games-and-prod',
  number: '14.2',
  title: 'Treewidth, Courcelle’s Theorem, Combinatorial Games (Sprague–Grundy) & Production Systems',
  summary:
    'Tree decompositions and treewidth DP (O(2^{tw} n)), Courcelle’s MSO_2 theorem and expander/grid cliffs, impartial two-player game N/P positions, Sprague–Grundy mex / Nim XOR-sum and PSPACE-completeness of general games, 2024–2026 PACE / Yannakakis / WCOJ / CFG SOTA, production bottleneck recipes, and interactive POE lab.',
  status: 'ready',
  sections: [
    {
      id: 'treewidth-courcelle-and-expanders',
      number: '14.2.1',
      title: 'Tree Decompositions, Treewidth DP & Courcelle’s Theorem',
      depth: 'mechanism',
      summary:
        'Defining tree decompositions via vertex, edge, and running-intersection axioms, solving NP-hard problems in O(c^{tw} n) over nice tree bags, Courcelle’s MSO_2 meta-theorem, and why expanders and grids break treewidth.',
      prerequisites: [
        'Topic 14.1 (FPT definition and parameterized decoupling)',
        'Chapter 4 (algo-03-dynamic-programming: Tree DP bottom-up sweeps)',
      ],
      terms: [
        'Tree Decomposition',
        'Treewidth (tw)',
        'Running Intersection Property',
        'Nice Tree Decomposition',
        'Courcelle’s Theorem (MSO_2)',
        'Expander Treewidth Blowup',
      ],
      slides: [
        {
          id: 'tree-decomposition-axioms-and-tw',
          title: 'Tree Decompositions & Treewidth: Measuring How Tree-Like a Graph Is',
          subtitle:
            'The three bag axioms (vertex cover, edge cover, connected subtree) and canonical width benchmarks',
          tag: 'Mechanism · Stage 1–2 Treewidth',
          fragments: 2,
          takeaway:
            'Treewidth tw(G) = min(max|X_t| - 1) captures the minimum separator bottleneck along a tree of bags; running intersection ensures forgotten vertices never reappear elsewhere.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <TreeDecompositionSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Three Axioms of <MathFormula tex="(T, \{X_t\}_{t \in V(T)})" />
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Vertex Coverage:</strong> <MathFormula tex="\bigcup_{t} X_t = V(G)" />.
                      </li>
                      <li>
                        <strong>Edge Coverage:</strong> Every edge <MathFormula tex="(u,v) \in E(G)" /> lies inside at
                        least one bag <MathFormula tex="X_t" />.
                      </li>
                      <li>
                        <strong>Running Intersection:</strong> For every <MathFormula tex="v \in V(G)" />, the bags{' '}
                        <MathFormula tex="\{t : v \in X_t\}" /> induce a <em>connected subtree</em> of{' '}
                        <MathFormula tex="T" />!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Why Running Intersection Enables DP
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="\{t : v \in X_t\}" /> is connected in <MathFormula tex="T" />, each bag{' '}
                      <MathFormula tex="X_t" /> is a <strong>graph separator</strong> between the subtree below{' '}
                      <MathFormula tex="t" /> and the rest of <MathFormula tex="G" />: any vertex <em>forgotten</em>{' '}
                      below <MathFormula tex="t" /> has zero edges to vertices outside <MathFormula tex="t" />’s subtree!
                      Trees have <MathFormula tex="\mathrm{tw}=1" />, series-parallel graphs{' '}
                      <MathFormula tex="\mathrm{tw}=2" />, and <MathFormula tex="K_n" /> has{' '}
                      <MathFormula tex="\mathrm{tw}=n-1" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Computing exact <MathFormula tex="\mathrm{tw}(G)" /> is NP-complete in general, yet Bodlaender’s theorem
              computes an exact tree decomposition of width <MathFormula tex="k" /> in{' '}
              <MathFormula tex="O(2^{O(k^3)} n)" /> FPT time—and Korhonen (2021) gave a simple single-exponential{' '}
              <MathFormula tex="2^{O(k)} n" /> <MathFormula tex="2" />-approximation!
            </p>
          ),
        },
        {
          id: 'nice-td-dp-and-courcelle',
          title: 'Nice Tree Decomposition DP & Courcelle’s MSO₂ Theorem',
          subtitle:
            'Leaf, Introduce, Forget & Join recurrences in O(2^{tw} n), plus the non-elementary constant trap of Courcelle',
          tag: 'Internals · Stage 3 Bag DP & Logic',
          fragments: 2,
          takeaway:
            'Nice tree decompositions normalize bag transitions into Leaf, Introduce, Forget, and Join nodes for O(c^{tw} n) DP; Courcelle’s theorem proves every MSO_2 property is FPT in tw, though with tower-of-2 constants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Exact Maximum Independent Set on a Nice Tree Decomposition: O(2^{tw} · n)"
                filename="nice_td_mis.py"
                language="python"
                code={TREEWIDTH_MIS_DP_CODE}
                steps={[
                  {
                    title: 'LEAF & INTRODUCE: add vertex v to current bag',
                    lines: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
                    explanation:
                      'When v enters the bag, it can only conflict with vertices currently inside the bag (running intersection!), giving O(2^{|bag|}) transitions.',
                    tag: 'INTRODUCE',
                  },
                  {
                    title: 'FORGET: project v out permanently',
                    lines: [16, 17, 18, 19, 20, 21, 22, 23],
                    explanation:
                      'Vertex v never appears again above this node; take the max over excluding vs. including v.',
                    tag: 'FORGET',
                  },
                  {
                    title: 'JOIN: merge identical bags without double-counting S',
                    lines: [24, 25, 26],
                    explanation:
                      'Subtrees below left and right children share ONLY S in the current bag, so dp[S] = left[S] + right[S] - |S|!',
                    tag: 'JOIN',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      Courcelle’s Theorem (1990): <MathFormula tex="\mathrm{MSO}_2" /> Meta-FPT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Any graph property expressible in <strong>Monadic Second-Order Logic</strong> (
                      <MathFormula tex="\mathrm{MSO}_2" />, quantifying over vertex sets and edge sets—such as{' '}
                      <MathFormula tex="3" />-Colorability, Hamiltonicity, or Vertex Cover) is decidable in{' '}
                      <MathFormula tex="O(f(\mathrm{tw}, |\varphi|) \cdot n)" /> linear time!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Courcelle’s Tower-of-Exponentials Trap">
                    Never run generic <MathFormula tex="\mathrm{MSO}_2" /> automata compilation in production! Each
                    alternating quantifier in <MathFormula tex="\varphi" /> adds another exponentiation to{' '}
                    <MathFormula tex="f(\mathrm{tw}, |\varphi|)" />, blowing up to a non-elementary tower{' '}
                    <MathFormula tex="2^{2^{\dots^{\mathrm{tw}}}}" />. Use Courcelle to <em>prove</em> FPT exists, then
                    hand-write a single-exponential <MathFormula tex="O(c^{\mathrm{tw}} n)" /> bag DP!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              For <MathFormula tex="q" />-Coloring, bag DP runs in <MathFormula tex="O(q^{\mathrm{tw}} n)" />; for
              connectivity problems (Hamiltonian Cycle, Steiner Tree), naive subset/partition DP takes{' '}
              <MathFormula tex="\mathrm{tw}^{O(\mathrm{tw})} n" />, while Cut&amp;Count (Cygan et al., 2011) improves it
              to single-exponential <MathFormula tex="O(4^{\mathrm{tw}} n)" />!
            </p>
          ),
          references: [
            {
              label: 'The monadic second-order logic of graphs I: Recognizable sets of finite graphs',
              authors: 'Courcelle, B.',
              venue: 'Information and Computation, 85(1):12–75',
              year: 1990,
            },
          ],
        },
        {
          id: 'treewidth-cliffs-grids-expanders',
          title: 'Treewidth Cliffs: 2D Grids (√n) & Constant-Degree Expanders (Ω(n))',
          subtitle:
            'Why bounded degree does NOT imply bounded treewidth, and how balanced separators bound tw(G) from below',
          tag: 'Advanced · Stage 4 Cliffs',
          fragments: 2,
          takeaway:
            'Every graph with balanced vertex separator s has tw(G) >= s - 1 (up to constant factor), forcing tw = sqrt(n) on 2D grids and tw = Omega(n) on constant-degree expanders.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ExpanderCliffSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Separator Lower Bound & Expander Blowup"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Balanced Separator from Tree Decomposition',
                        tex: '\\exists \\text{ bag } X_t : \\text{every component of } G \\setminus X_t \\text{ has } \\le n/2 \\text{ nodes} \\implies \\mathrm{tw}(G) + 1 \\ge \\mathrm{sep}_{1/2}(G)',
                        note: 'Walk from root toward the heavier subtree until no child holds > n/2 vertices: that bag X_t is a balanced vertex separator!',
                      },
                      {
                        label: 'Constant-Degree Expanders Have Ω(n) Cuts',
                        tex: '\\text{Expansion } h(G) = \\min_{|S|\\le n/2} \\frac{|\\partial S|}{|S|} \\ge c > 0 \\implies \\mathrm{sep}_{1/2}(G) = \\Omega(n) \\implies \\mathrm{tw}(G) = \\Omega(n)',
                        note: 'A 3-regular expander has degree 3 everywhere (ultra-sparse!), yet every balanced cut hits Omega(n) edges, collapsing bag DP to 2^{Omega(n)}!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <MetricChart
                    title="Bag DP State Count |S| = 2^{tw} at n = 10,000"
                    defaultScale="log"
                    items={[
                      {
                        label: 'Structured CFG (tw = 6)',
                        sublabel: 'Thorup 1998 bound',
                        value: 64,
                        displayValue: '2⁶ = 64 states',
                        tone: 'ok',
                      },
                      {
                        label: '100 × 100 Grid (tw = 100)',
                        sublabel: '√n boundary',
                        value: 1.26e30,
                        displayValue: '2¹⁰⁰ ≈ 1.3 × 10³⁰',
                        tone: 'warn',
                      },
                      {
                        label: '3-Reg Expander (tw ≈ 1500)',
                        sublabel: 'Ω(n) separator',
                        value: 1e300,
                        displayValue: '2¹⁵⁰⁰ (intractable)',
                        tone: 'danger',
                      },
                    ]}
                    footnote="Planar grids obey the Excluded Grid Theorem (Robertson–Seymour): a graph has huge treewidth iff it contains a large grid minor."
                  />
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Real-world social networks, P2P overlays, and neural/expander topologies typically have a giant{' '}
              <em>expander core</em> with <MathFormula tex="\mathrm{tw} = \Omega(n)" /> (often{' '}
              <MathFormula tex="\mathrm{tw} \approx 0.1n\text{–}0.3n" />). Before deploying treewidth DP in production,
              always check a fast greedy min-degree / min-fill upper bound on <MathFormula tex="\mathrm{tw}" />!
            </p>
          ),
        },
        {
          id: 'check-treewidth-dp-cliffs',
          title: 'Diagnostic Check: Tree Decompositions, Courcelle & Expander Cliffs',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.2.1',
          fragments: 0,
          takeaway:
            'Running intersection guarantees forgotten vertices cannot interact with the rest of G; sparse bounded-degree expanders still suffer tw = Ω(n) because of Ω(n) balanced separators.',
          visual: (
            <CheckQuestion
              scenario="A network engineer notices their datacenter fabric has maximum switch degree 4 (very sparse: m = 2n edges) and proposes running an O(2^{tw} · n) treewidth DP to optimize global routing across n = 5,000 switches."
              prompt="Why might this treewidth DP catastrophically time out despite degree <= 4?"
              options={[
                {
                  id: 'a',
                  label: 'Tree decompositions cannot represent vertices of degree >= 3',
                  detail: 'Treewidth handles arbitrary degrees (e.g., a star graph has degree n-1 yet treewidth 1!).',
                },
                {
                  id: 'b',
                  label: 'Running intersection requires every bag to contain all 5,000 switches',
                  detail: 'Running intersection only requires each vertex’s bags to form a connected subtree, not contain all vertices.',
                },
                {
                  id: 'c',
                  label: 'Expander/Clos datacenter fabrics lack small balanced separators, forcing tw = Ω(n) even at degree 4 and exploding 2^{tw} to 2^{Ω(n)}',
                  detail: 'Datacenter Clos/expander topologies maximize bisection bandwidth—meaning high balanced separator size and Ω(n) treewidth!',
                },
                {
                  id: 'd',
                  label: 'Courcelle’s theorem proves treewidth DP takes n^{tw} time instead of 2^{tw} · n',
                  detail: 'Courcelle’s theorem gives f(tw)·n linear time in n, not n^{tw}; the culprit is tw itself being Ω(n).',
                },
              ]}
              correctId="c"
              explanation="Sparsity (bounded degree) does NOT imply small treewidth! High-bisection datacenter fabrics (like Clos, Fat-Tree, or expander graphs) are intentionally engineered to have large Ω(n) balanced separators, which forces tw(G) >= sep(G) - 1 = Ω(n) and blows up 2^{tw} into exponential runtime."
            />
          ),
          notes: (
            <p>
              With treewidth internals and structural limits clear, Section 14.2.2 pivots to the verified combinatorial
              game theory gap: impartial two-player games, <code>N</code>/<code>P</code> positions, and the{' '}
              <strong>Sprague–Grundy Theorem</strong>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'combinatorial-games-sprague-grundy-pspace',
      number: '14.2.2',
      title: 'Impartial Games, Sprague–Grundy Theorem & PSPACE Hardness',
      depth: 'internals',
      summary:
        'Backward induction for N/P positions, Nim and Bouton’s Theorem, proving the Sprague–Grundy Theorem (mex and bitwise XOR-sum) for disjunctive impartial game sums, and why misère play, partizan games, and Generalized Geography break SG into PSPACE-completeness.',
      prerequisites: [
        'Chapter 4 (algo-03-dynamic-programming: DAG topological order DP)',
        'Section 14.1.1 (Complexity limits and state-space compression)',
      ],
      terms: [
        'Impartial Game',
        'N-Position / P-Position',
        'Normal Play Convention',
        'Minimum Excluded (mex)',
        'Sprague–Grundy Theorem',
        'Misère Play',
        'Partizan Game',
      ],
      slides: [
        {
          id: 'impartial-games-np-positions',
          title: 'Two-Player Impartial Games: N-Positions, P-Positions & Backward Induction',
          subtitle:
            'Hand-traceable Subtraction Game S = {1, 3, 4} under normal-play convention (last move wins)',
          tag: 'Basics · Stage 1 Combinatorial Games',
          fragments: 2,
          takeaway:
            'In any finite acyclic impartial game under normal play, every state is uniquely either a P-position (all moves go to N; terminal is P) or an N-position (at least one move goes to P).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="Hand-Traceable Backward Induction: Subtraction S = {1, 3, 4} (Normal Play)"
                columns={['Heap Size n', 'Legal Next States', 'Classification (N / P)']}
                steps={[
                  {
                    label: 'n = 0..2',
                    summary: 'n=0 has no moves (P); n=1 moves 1->0 (N); n=2 can only move 2->1 (N), so n=2 is P!',
                    status: 'normal',
                    state: {
                      'n = 0': '[] (no moves) -> P (Previous wins / current loses)',
                      'n = 1': '[0 (P)] -> N (take 1 to win!)',
                      'n = 2': '[1 (N)] -> P (forced to hand opponent N)',
                    },
                  },
                  {
                    label: 'n = 3..6',
                    summary: 'n=3 reaches 2(P); n=4 reaches 0(P); n=5 reaches 2(P); n=6 reaches 2(P) -> all N!',
                    status: 'ok',
                    state: {
                      'n = 3': '[2(P), 0(P)] -> N (take 1 or 3)',
                      'n = 4': '[3(N), 1(N), 0(P)] -> N (take 4 -> 0!)',
                      'n = 5, 6': '5->2(P) via -3; 6->2(P) via -4 -> both N!',
                    },
                  },
                  {
                    label: 'n = 7..9',
                    summary: 'n=7 only reaches {6, 4, 3} (all N) -> P! Pattern repeats mod 7: P iff n mod 7 in {0, 2}.',
                    status: 'ok',
                    state: {
                      'n = 7': '[6(N), 4(N), 3(N)] -> P (all moves lose!)',
                      'n = 8': '[7(P), 5(N), 4(N)] -> N (take 1 -> 7)',
                      'n = 9': '[8(N), 6(N), 5(N)] -> P (period 7 starts!)',
                    },
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Impartial vs. Partizan &amp; Normal Play
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      A game is <strong>impartial</strong> if the set of legal moves from any state{' '}
                      <MathFormula tex="u" /> depends <em>only</em> on <MathFormula tex="u" />, not on whose turn it is
                      (e.g., Nim, subtraction, Wythoff’s game; unlike Chess/Go where White moves white pieces). Under{' '}
                      <strong>normal play</strong>, the player unable to move loses.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Exact Two-Rule DAG Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      On any finite DAG of positions: (i) every sink is <strong>P</strong> (Previous-player wins); (ii){' '}
                      <MathFormula tex="u" /> is <strong>N</strong> (Next-player wins) iff{' '}
                      <MathFormula tex="\exists (u \to v)" /> with <MathFormula tex="v \in \mathbf{P}" />; otherwise all
                      edges enter <MathFormula tex="\mathbf{N}" /> so <MathFormula tex="u \in \mathbf{P}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Backward induction runs in linear <MathFormula tex="O(|V_{\mathrm{game}}| + |E_{\mathrm{game}}|)" /> time on
              a single small game DAG. The real magic starts when you combine <em>multiple</em> independent games into a
              disjunctive sum!
            </p>
          ),
        },
        {
          id: 'sprague-grundy-theorem-and-nim',
          title: 'Bouton’s Nim & the Sprague–Grundy Theorem (mex + XOR-Sum)',
          subtitle:
            'Why every finite impartial game is equivalent to a single Nim heap, compressing product state spaces to linear sums',
          tag: 'Foundations · Stage 2–3 Sprague–Grundy',
          fragments: 2,
          takeaway:
            'The Sprague–Grundy Theorem assigns every impartial state a Nimber G(G) = mex{G(G\')} such that disjunctive sums satisfy G(G_1 + G_2) = G(G_1) XOR G(G_2), winning iff the XOR-sum is nonzero.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SpragueGrundySumSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Proof Sketch: G + Nim(g) is a P-Position iff G(G) = g"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Definition of mex & Equivalence',
                        tex: '\\mathcal{G}(u) = \\operatorname{mex}\\{\\mathcal{G}(v) : u \\to v\\}, \\quad G \\sim *g \\iff G + *g \\in \\mathbf{P}',
                        note: 'By Bouton’s theorem, Nim heaps (*g_1, ..., *g_m) are P iff g_1 XOR ... XOR g_m = 0 (since any move flips >=1 bit, and when XOR != 0 the highest set bit locates a heap you can shrink to hit XOR = 0).',
                      },
                      {
                        label: 'Inductive Proof of G + *g in P for g = G(G)',
                        tex: '\\text{Move in } G \\to G\' \\text{ with } \\mathcal{G}(G\') < g \\implies \\text{reply in } *g \\to *\\mathcal{G}(G\') \\in \\mathbf{P}!',
                        note: 'If player 1 moves G -> G\' with G(G\') < g, player 2 shrinks Nim heap *g -> *G(G\') (returning to P by induction). If G(G\') > g, by mex property G\' has a move back down to *g!',
                      },
                      {
                        label: 'Disjunctive Sum Composition',
                        tex: '\\mathcal{G}(G_1 + G_2 + \\dots + G_m) = \\bigoplus_{i=1}^m \\mathcal{G}(G_i)',
                        note: 'Replacing each G_i with its equivalent Nim heap *G(G_i) preserves P/N outcomes exactly, yielding O(sum |V_i|) DP + O(m) XOR!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <CodeWalkthrough
                    title="Sprague–Grundy Memoized mex + Winning Move Extractor"
                    filename="sprague_grundy.py"
                    language="python"
                    code={SPRAGUE_GRUNDY_CODE}
                    steps={[
                      {
                        title: 'Compute G(x) = mex{G(x\')} per component',
                        lines: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                        explanation:
                          'Evaluates each subgame independently on its own tiny state space, finding the smallest non-negative integer missing from child Grundy values.',
                        tag: 'MEX DP',
                      },
                      {
                        title: 'Combine via bitwise XOR across all heaps',
                        lines: [13, 14, 15, 16, 17],
                        explanation:
                          'If nim_sum == 0, every move makes nim_sum != 0—the position is P (losing).',
                        tag: 'NIM-SUM',
                      },
                      {
                        title: 'Extract an exact winning move when nim_sum != 0',
                        lines: [18, 19, 20, 21, 22, 23],
                        explanation:
                          'Pick any component i with (G(h_i) ^ nim_sum) < G(h_i); because G(h_i) is a mex, a transition to target = G(h_i) ^ nim_sum is GUARANTEED to exist!',
                        tag: 'WIN MOVE',
                      },
                    ]}
                  />
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Watch that subtlety in Step 3 of the code: why are we guaranteed a transition{' '}
              <MathFormula tex="h_i \to nh" /> with <MathFormula tex="\mathcal{G}(nh) = \mathcal{G}(h_i) \oplus \text{nim\_sum}" />?
              Because whenever <MathFormula tex="\text{target} &lt; \mathcal{G}(h_i)" />, the definition of{' '}
              <MathFormula tex="\operatorname{mex}" /> guarantees that every integer strictly smaller than{' '}
              <MathFormula tex="\mathcal{G}(h_i)" /> appears as the Grundy value of at least one legal child!
            </p>
          ),
          references: [
            {
              label: 'Über mathematische Kampfspiele',
              authors: 'Sprague, R.',
              venue: 'Tôhoku Mathematical Journal, 41:438–444',
              year: 1935,
            },
            {
              label: 'Mathematics and games',
              authors: 'Grundy, P. M.',
              venue: 'Eureka, 2:6–8',
              year: 1939,
            },
          ],
        },
        {
          id: 'misere-partizan-and-pspace-games',
          title: 'Where Sprague–Grundy Breaks: Misère Play, Partizan Games & PSPACE-Completeness',
          subtitle:
            'Why flipping last-move-loses ruins XOR, Conway surreal numbers for partizan games, and TQBF -> PSPACE-complete graph games',
          tag: 'Advanced · Stage 4 Game Complexity Limits',
          fragments: 2,
          takeaway:
            'Sprague–Grundy XOR fails under misère play (last move loses) and partizan rules; general history-dependent impartial games like Generalized Geography encode TQBF and are PSPACE-complete.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Misère Play Breaks XOR Additivity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Under <strong>misère play</strong> (last move loses), terminal state <MathFormula tex="0" /> is{' '}
                      <strong>N</strong>, not <strong>P</strong>. For pure Nim, Bouton’s misère fix is simple: play normal
                      XOR until your move would leave only size-<MathFormula tex="1" /> heaps, then leave an{' '}
                      <strong>odd</strong> number of <MathFormula tex="1" />-heaps. For general impartial games, however,{' '}
                      <MathFormula tex="\mathcal{G}(G_1) = \mathcal{G}(G_2)" /> does <em>not</em> imply{' '}
                      <MathFormula tex="G_1" /> and <MathFormula tex="G_2" /> behave identically in misère sums (requires
                      Plambeck’s <em>misère quotients</em>)!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Partizan Games &amp; Surreal Numbers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      When Left and Right players have asymmetric moves (Domineering, Go endgames, Chess), games are{' '}
                      <strong>partizan</strong>. Nimbers generalize to Conway’s game values{' '}
                      <MathFormula tex="\{G^L \mid G^R\}" /> (surreal numbers, switches, infinitesimals like{' '}
                      <MathFormula tex="\uparrow" />), not single non-negative integers.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      3. PSPACE-Completeness of General Graph Games
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Why can’t Sprague–Grundy solve <strong>Generalized Geography</strong> (moving a token on a
                      directed graph without revisiting nodes) or <MathFormula tex="n \times n" /> <strong>Hex</strong> /{' '}
                      <strong>Go</strong>?
                    </p>
                    <ul style={{ margin: '0.35rem 0 0 1.1rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <li>
                        The game state includes the entire visited set <MathFormula tex="S \subseteq V" />—yielding{' '}
                        <MathFormula tex="2^n" /> non-decomposable DAG states!
                      </li>
                      <li>
                        Reduction from <MathFormula tex="\mathrm{TQBF}" /> (Ch 15) maps{' '}
                        <MathFormula tex="\exists x_1 \forall x_2 \dots \psi" /> directly to alternating Player 1 / Player
                        2 choices, proving <strong>PSPACE-completeness</strong>!
                      </li>
                    </ul>
                  </div>
                  <Callout kind="pitfall" title="State-Space Explosion Warning">
                    Sprague–Grundy is <strong>not</strong> a poly-time solver for arbitrary board games: it only turns
                    a <em>cartesian product</em> of small independent subgames into a linear sum. If a single board
                    component has <MathFormula tex="2^n" /> states and zero treewidth/symmetry compression,{' '}
                    <MathFormula tex="\operatorname{mex}" /> DP still hits the <MathFormula tex="\mathbf{PSPACE}" />{' '}
                    wall!
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice the clean bridge to Chapter 15: Generalized Geography and Hex are canonical{' '}
              <MathFormula tex="\mathbf{PSPACE}" />-complete problems via alternating <MathFormula tex="\exists / \forall" />{' '}
              quantifiers matching <MathFormula tex="\mathrm{TQBF}" />.
            </p>
          ),
        },
        {
          id: 'check-sprague-grundy-pspace',
          title: 'Diagnostic Check: Sprague–Grundy XOR & Misère/PSPACE Limits',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.2.2',
          fragments: 0,
          takeaway:
            'Sprague–Grundy reduces finite normal-play impartial sums to Nim XOR-sums via mex, but fails under misère play (needs parity/quotient tracking) and explodes on PSPACE-complete coupled games.',
          visual: (
            <CheckQuestion
              scenario="A puzzle engine decomposes a normal-play impartial board into 3 independent subgames with Grundy numbers g_1 = 5, g_2 = 3, g_3 = 7."
              prompt="What is the exact game-theoretic status of this position, and what winning move (if any) exists?"
              options={[
                {
                  id: 'a',
                  label: 'XOR = 5 ^ 3 ^ 7 = 1 != 0; Player 1 wins by reducing g_1 = 5 down to 5 ^ 1 = 4 (or g_2 = 3 down to 2? Wait: 3^1=2 < 3, 7^1=6 < 7 too!)',
                  detail: 'Wait: let us check carefully! 5^3^7 = (101)^(011)^(111) = 001 = 1. Since bit 0 is set in 5, 3, and 7, ALL three satisfy (g_i ^ 1) < g_i!',
                },
                {
                  id: 'b',
                  label: 'Nim-sum = 5 ^ 3 ^ 7 = 1 != 0 (N-position); reducing ANY component i with (g_i ^ 1) < g_i (here g_1 -> 4, g_2 -> 2, or g_3 -> 6) forces XOR = 0 and wins!',
                  detail: 'All three Grundy values are odd (bit 0 = 1), so shrinking any one by 1 in Grundy value drops total XOR to 0.',
                },
                {
                  id: 'c',
                  label: 'Nim-sum = 5 + 3 + 7 = 15; Player 1 wins only by zeroing the largest heap g_3 = 7 -> 0',
                  detail: 'Sprague–Grundy composes via bitwise XOR (^), NOT integer addition (+); zeroing g_3 leaves 5 ^ 3 = 6 != 0!',
                },
                {
                  id: 'd',
                  label: 'Because there are 3 components, the combined state is PSPACE-complete and cannot use XOR',
                  detail: 'Independent finite normal-play impartial subgames compose linearly via XOR regardless of component count.',
                },
              ]}
              correctId="b"
              explanation="Computing bitwise XOR: 5 (101) ^ 3 (011) ^ 7 (111) = 1 (001) != 0, so this is an N-position (Player 1 wins). A move is winning iff it reduces some g_i to target = g_i ^ 1 < g_i. Because 5, 3, and 7 all have least-significant bit 1, shrinking g_1 -> 4, g_2 -> 2, or g_3 -> 6 makes the resulting XOR zero—and by the definition of mex, each smaller Grundy state is guaranteed reachable!"
            />
          ),
          notes: (
            <p>
              Wait—look at Option A vs Option B: Option B states the clean, unambiguous mathematical rule (all three
              odd Grundy values have a winning reduction!). Now let’s move to Stage 5 &amp; Stage 6 in Section 14.2.3:
              2024–2026 SOTA, production bottleneck engineering, and our interactive lab!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-pace-wcoj-cfg-and-production-lab',
      number: '14.2.3',
      title: '2024–2026 SOTA: PACE Solvers, Yannakakis/WCOJ Joins & Low-Treewidth CFG Compilers + Lab',
      depth: 'sota',
      summary:
        'Verified 2024–2026 PACE challenge FPT/structural solvers, Yannakakis & Worst-Case Optimal Joins (WCOJ / VLDB 2025 Shredded Yannakakis) for database planners, Thorup’s tw <= 6 structured CFG register allocation, production engineering playbooks, and bespoke FptTreewidthGamesLab.',
      prerequisites: [
        'Sections 14.1.2–14.2.2 (Kernelization, Treewidth DP, and Sprague–Grundy composition)',
      ],
      terms: [
        'PACE Challenge (2024–2026)',
        'Yannakakis Algorithm',
        'Worst-Case Optimal Join (WCOJ)',
        'Shredded Yannakakis (SYA)',
        'Structured CFG Treewidth (tw <= 6)',
      ],
      slides: [
        {
          id: 'sota-pace-yannakakis-wcoj-cfg',
          title: '2024–2026 SOTA: PACE Solvers, Yannakakis / WCOJ Joins & Structured CFGs',
          subtitle:
            'How parameterized complexity powers modern exact solvers, column-store query engines, and compiler register allocators',
          tag: 'SOTA · Stage 5 (2024–2026)',
          fragments: 2,
          takeaway:
            'PACE 2024–2026 pushes kernelization + structural solvers into production; VLDB 2025 Shredded Yannakakis eliminates constant-factor gaps in acyclic joins alongside WCOJ on bounded-treewidth cyclic joins; structured CFGs have tw <= 6.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. PACE Challenge (2024–2026) Practical FPT Solvers
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>PACE 2024 (OSCM):</strong> One-Sided Crossing Minimization with a dedicated{' '}
                        <em>Parameterized (small cutwidth)</em> exact track alongside Exact &amp; Heuristic tracks.
                      </li>
                      <li>
                        <strong>PACE 2025 (Dominating &amp; Hitting Set):</strong> Kernelization, degree-reduction rules,
                        branch-and-reduce, and treewidth DP scaling <MathFormula tex="\mathbf{W[2]}" />-hard instances in
                        practice.
                      </li>
                      <li>
                        <strong>PACE 2026 (Maximum-Agreement Forest):</strong> Exact, Heuristic, and a new{' '}
                        <em>Lower-Bound</em> track benchmarked on the STRIDE phylogenetic suite.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Yannakakis / WCOJ Joins &amp; Thorup CFG Allocation
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Shredded Yannakakis (Bekkers et al., VLDB 2025):</strong> Translates binary join plans into
                        Nested Semijoin Algebra (NSA) in column stores—achieving{' '}
                        <MathFormula tex="O(N + \mathrm{OUT})" /> instance optimality without intermediate blowup or
                        constant-factor regression!
                      </li>
                      <li>
                        <strong>Cyclic Bounded-Treewidth WCOJ:</strong> Tree decompositions group cyclic cliques into bags
                        evaluated via <em>Leapfrog Triejoin</em> in <MathFormula tex="O(N^{\mathrm{fhw}} + \mathrm{OUT})" />.
                      </li>
                      <li>
                        <strong>Compilers (Thorup 1998 + Modern Extensions):</strong> Structured{' '}
                        <code>while</code>/<code>if</code> CFGs (without arbitrary <code>goto</code>) have{' '}
                        <MathFormula tex="\mathrm{tw} \le 6" />, enabling FPT register allocation via bag DP!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why Yannakakis + WCOJ Beats Pairwise Hash Joins">
                Pairwise binary join trees on a triangle query <MathFormula tex="R(A,B) \bowtie S(B,C) \bowtie T(C,A)" />{' '}
                materialize <MathFormula tex="\Theta(N^2)" /> intermediate tuples even when the final output has{' '}
                <MathFormula tex="O(N)" /> rows. Tree decomposition + Worst-Case Optimal Join (AGM bound{' '}
                <MathFormula tex="O(N^{1.5})" />) and Yannakakis two-pass semijoin reduction on acyclic subtrees eliminate
                this quadratic blowup!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice how parameterized structure bridges theory and systems: <strong>PACE</strong> proves exponential FPT
              branch-and-reduce solves real-world graphs with thousands of vertices; <strong>Yannakakis/WCOJ</strong>{' '}
              brings hypertreewidth into production SQL planners; and <strong>Thorup’s theorem</strong> explains why
              modern structured IRs optimize register spilling so cleanly!
            </p>
          ),
          references: [
            {
              label: 'Instance-Optimal Acyclic Join Processing Without Regret: Engineering the Yannakakis Algorithm in Column Stores',
              authors: 'Bekkers, L., Neven, F., Vansummeren, S., & Wang, Y. R.',
              venue: 'Proceedings of the VLDB Endowment (PVLDB), 18(8)',
              year: 2025,
            },
            {
              label: 'All structured programs have small tree-width and good register allocation',
              authors: 'Thorup, M.',
              venue: 'Information and Computation, 142(2):159–181',
              year: 1998,
            },
            {
              label: 'PACE Challenge (2024 OSCM, 2025 Dominating/Hitting Set, 2026 Maximum-Agreement Forest)',
              authors: 'PACE Organizing Committee',
              venue: 'IPEC / pacechallenge.org',
              year: 2026,
            },
          ],
        },
        {
          id: 'production-parameterizable-bottlenecks',
          title: 'Production Systems: Recognizing Parameterizable Bottlenecks',
          subtitle:
            'Principal-engineer playbook for DB query planners, SAT/feature-flag minimizers, and Sprague–Grundy state DP',
          tag: 'Production · Stage 6 Systems',
          fragments: 2,
          takeaway:
            'Before reaching for generic heuristics or brute force, diagnose the hidden small parameter: hypergraph treewidth in SQL joins, repair budget k in feature-flag kernels, or independent subgame Nimbers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Production Triage Pipeline: Matching Bottlenecks to FPT, Kernelization, Treewidth, or Sprague–Grundy"
                actors={[
                  { id: 'req', label: 'Bottleneck Input', sublabel: 'n = 10⁵–10⁶ scale' },
                  { id: 'diag', label: 'Parameter Probe', sublabel: 'k / tw / subgames' },
                  { id: 'fpt', label: 'Kernel / DP / SG', sublabel: 'O(f(k) + poly(n))' },
                ]}
                steps={[
                  {
                    from: 'req',
                    to: 'diag',
                    label: '1. SQL Multi-Way Join O(N²) Intermediate Spill',
                    detail: 'Inspect join hypergraph: is it alpha-acyclic (tw=1) or low fractional hypertreewidth?',
                    cost: 'O(|Q|)',
                  },
                  {
                    from: 'diag',
                    to: 'fpt',
                    label: '2. Run Yannakakis Semijoin Sweep / WCOJ Tree Plan',
                    detail: 'Bottom-up & top-down semijoins strip dangling tuples in O(N + OUT); cyclic bags use Leapfrog Triejoin.',
                    cost: 'O(N + OUT)',
                    kind: 'return',
                  },
                  {
                    from: 'req',
                    to: 'diag',
                    label: '3. Feature-Flag / Dependency Conflict Minimization (n = 10⁵ rules, k <= 15)',
                    detail: 'Extract pairwise conflict graph / d-clause conflicts and measure target rollback budget k.',
                    cost: 'O(n + m)',
                  },
                  {
                    from: 'diag',
                    to: 'fpt',
                    label: '4. Apply Buss + Crown / Sunflower Kernel + 1.2738^k Search',
                    detail: 'Shrink 10⁵ rules down to <= 2k core conflicts before exact branching—returning minimal exact rollback!',
                    cost: 'O(kn + 1.2738^k)',
                    kind: 'return',
                  },
                  {
                    from: 'req',
                    to: 'fpt',
                    label: '5. Turn-Based Puzzle / Matchmaker Solver (m independent regions)',
                    detail: 'Memoize G(subboard) = mex{G(next)} per component and compose with XOR-sum instead of product DP!',
                    cost: 'O(sum |S_i|)',
                    kind: 'return',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Kernelize Before Calling SAT/ILP Solvers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Even when you delegate final solving to a modern CDCL SAT or MILP solver, running linear-time{' '}
                      <strong>Buss / Crown / unit-propagation kernelization</strong> strips 90%+ of trivial variables and
                      clauses upfront—dramatically slashing solver memory and wall-clock latency!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="production" title="Watch the Parameter Drift Invariant">
                    FPT algorithms degrade silently if the assumed parameter grows with <MathFormula tex="n" />: monitor
                    kernel remainder size, estimated treewidth (<code>min-fill</code>), and component connectivity in
                    telemetry. Fall back to approximation (Ch 12–13) or heuristic search whenever{' '}
                    <MathFormula tex="k &gt; 25" /> or <MathFormula tex="\mathrm{tw} &gt; 18" />!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              With the production diagnostics in place, step into the interactive{' '}
              <strong>FPT Kernelization, Treewidth DP &amp; Sprague–Grundy Lab</strong> on the next slide!
            </p>
          ),
        },
        {
          id: 'fpt-treewidth-games-lab-slide',
          title: 'Interactive Lab: FPT Kernels, Treewidth DP & Sprague–Grundy Games',
          subtitle:
            'Predict → Observe → Explain (POE) across Buss+Crown Kernels, Color Coding vs. W[1]-Clique, Treewidth Joins, Subtraction N/P, Sprague–Grundy XOR, and Misère/PSPACE limits',
          tag: 'Interactive Lab · Ch 14',
          fragments: 0,
          takeaway:
            'Stepping through 2k kernel compression, rainbow color-mask DP, bag DP treewidth cliffs, N/P induction, and Sprague–Grundy XOR composition unifies Chapter 14.',
          visual: <FptTreewidthGamesLab />,
          notes: (
            <p>
              Commit your prediction at <strong>Step 0 (Predict)</strong> for each preset before advancing to{' '}
              <strong>Step 1 (Observe Trace)</strong> and <strong>Step 2 (Explain &amp; Verify)</strong>. Toggle
              between <strong>Mode A (FPT, Kernels &amp; Treewidth)</strong> and{' '}
              <strong>Mode B (N/P, Sprague–Grundy &amp; PSPACE)</strong>.
            </p>
          ),
        },
        {
          id: 'check-production-fpt-wcoj-sg',
          title: 'Diagnostic Check: Choosing Parameterized vs. Game-Theoretic Tools',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.2.3',
          fragments: 0,
          takeaway:
            'Yannakakis / WCOJ exploits low hypertreewidth in DB joins, Buss+Crown kernelizes small conflict budgets, and Sprague–Grundy XOR compresses normal-play impartial sums.',
          visual: (
            <CheckQuestion
              scenario="A Staff Engineer faces three production bottlenecks: (1) an acyclic 8-table OLAP star/snowflake SQL join exploding in intermediate hash tables; (2) finding <= 8 conflicting feature flags among 150,000 rules; and (3) solving a normal-play puzzle composed of 6 independent impartial sub-boards."
              prompt="Which trio of Chapter 14 techniques solves all three bottlenecks cleanly?"
              options={[
                {
                  id: 'a',
                  label: '(1) Yannakakis / Shredded Yannakakis semijoin passes (O(N + OUT)); (2) Buss + Crown kernelization + 1.2738^k Vertex Cover search; (3) Sprague–Grundy mex DP per sub-board + Nim XOR-sum',
                  detail: 'Each bottleneck matches its exact structural invariant: acyclicity (tw=1), small Vertex Cover budget k<=8, and independent impartial subgames.',
                },
                {
                  id: 'b',
                  label: '(1) Courcelle MSO_2 compilation; (2) Alon–Yuster–Zwick k-Clique solver; (3) Misère parity rule',
                  detail: 'Courcelle MSO_2 suffers tower-of-2 constants, k-Clique is W[1]-hard (not Vertex Cover), and the puzzle is normal play.',
                },
                {
                  id: 'c',
                  label: '(1) Pairwise binary join ordering; (2) Cross-composition distillation; (3) Full Cartesian product alpha-beta search',
                  detail: 'Pairwise joins cause quadratic blowup, cross-composition proves lower bounds (not a solver), and product search blows up exponentially.',
                },
                {
                  id: 'd',
                  label: '(1) Random expander routing; (2) Erdős–Rado Sunflower on k-Path; (3) TQBF PSPACE reduction',
                  detail: 'Expanders have tw = Omega(n), Sunflower Lemma does not kernel k-Path, and TQBF reduction proves hardness rather than solving.',
                },
              ]}
              correctId="a"
              explanation="Acyclic joins have treewidth/hypertreewidth 1 and are instance-optimally solved in O(N + OUT) by Yannakakis (and Shredded Yannakakis in modern column stores). Feature-flag conflict minimization with k <= 8 reduces via Buss + Crown kernels to <= 16 nodes before 1.2738^k search. Finally, normal-play impartial sub-boards decompose via Sprague–Grundy mex and bitwise XOR in linear component sum time."
            />
          ),
          notes: (
            <p>
              This concludes Chapter 14 (Parameterized Complexity, Kernelization, Treewidth &amp; Combinatorial Games).
              Next, Chapter 15 dives into formal Complexity Theory: Hierarchies, Space Bounds,{' '}
              <MathFormula tex="\mathbf{PH}" />, <MathFormula tex="\mathbf{IP}=\mathbf{PSPACE}" />,{' '}
              <MathFormula tex="\mathbf{PCP}" />, and Fine-Grained <MathFormula tex="\mathrm{ETH}/\mathrm{SETH}" />{' '}
              lower bounds!
            </p>
          ),
        },
      ],
    },
  ],
};
