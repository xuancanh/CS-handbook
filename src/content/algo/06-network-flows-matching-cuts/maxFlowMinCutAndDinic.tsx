import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function FlowNetworkAxiomsSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Directed flow network from source s to sink t showing edge flow over capacity labels and Kirchhoff conservation at intermediate nodes"
    >
      <defs>
        <marker id="algo06-fn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo06-fn-sat" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        s–t Flow Network G = (V, E, c): Capacity Bounds &amp; Kirchhoff Flow Conservation
      </text>
      <text x="814" y="31" textAnchor="end" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |f| = out(s) = in(t) = 15
      </text>

      {/* Edges */}
      <line x1="142" y1="106" x2="294" y2="76" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo06-fn-sat)" />
      <line x1="142" y1="126" x2="294" y2="164" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo06-fn-arr)" />
      <line x1="346" y1="94" x2="346" y2="146" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo06-fn-arr)" />
      <line x1="398" y1="74" x2="548" y2="104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo06-fn-arr)" />
      <line x1="398" y1="168" x2="548" y2="128" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo06-fn-sat)" />

      {/* Edge Pills */}
      {[
        { x: 214, y: 74, txt: '10/10 (sat)', tone: 'ok' },
        { x: 214, y: 164, txt: '5/8', tone: 'accent' },
        { x: 396, y: 120, txt: '4/6', tone: 'accent' },
        { x: 478, y: 72, txt: '6/9', tone: 'accent' },
        { x: 478, y: 168, txt: '9/9 (sat)', tone: 'ok' },
      ].map((p) => (
        <g key={p.txt}>
          <rect
            x={p.x - 40}
            y={p.y - 10}
            width="80"
            height="18"
            rx="5"
            fill="var(--bg-subtle)"
            stroke={`var(--${p.tone})`}
            strokeWidth="1.1"
          />
          <text
            x={p.x}
            y={p.y + 3}
            textAnchor="middle"
            fontSize="9.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={`var(--${p.tone})`}
          >
            {p.txt}
          </text>
        </g>
      ))}

      {/* Nodes */}
      {[
        { id: 's', sub: 'out = 15', x: 96, y: 116, tone: 'accent' },
        { id: 'u', sub: '10 in = 4+6 out', x: 346, y: 74, tone: 'purple' },
        { id: 'v', sub: '5+4 in = 9 out', x: 346, y: 168, tone: 'purple' },
        { id: 't', sub: 'in = 15', x: 600, y: 116, tone: 'ok' },
      ].map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - 46}
            y={n.y - 22}
            width="92"
            height="44"
            rx="8"
            fill={`var(--${n.tone}-soft)`}
            stroke={`var(--${n.tone})`}
            strokeWidth="1.8"
          />
          <text x={n.x} y={n.y - 2} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            node {n.id}
          </text>
          <text x={n.x} y={n.y + 14} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.sub}
          </text>
        </g>
      ))}

      {/* Right Summary Box */}
      <rect x="668" y="54" width="146" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="680" y="76" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Three Flow Axioms
      </text>
      <text x="680" y="98" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. 0 &lt;= f(e) &lt;= c(e)
      </text>
      <text x="680" y="118" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Sum_in = Sum_out
      </text>
      <text x="680" y="135" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        for all v != s, t
      </text>
      <text x="680" y="158" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. |f| = Sum f(s, v)
      </text>

      <text x="420" y="209" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Conservation guarantees flow never vanishes inside V \ &#123;s, t&#125;: total flow leaving s equals total flow entering t.
      </text>
    </svg>
  );
}

function ResidualUndoSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of greedy augmenting paths stuck without back-edges versus residual graph backward edges cancelling committed flow to reach optimal flow 2"
    >
      <defs>
        <marker id="algo06-res-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="algo06-res-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="algo06-res-back" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Why Residual Back-Edges (f(u,v) &gt; 0 =&gt; c_f(v,u) = f(u,v)) Are Essential
      </text>

      {/* Left: Greedy Without Undo */}
      <rect x="24" y="44" width="386" height="158" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="38" y="64" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Greedy Forward-Only (No Undo) -&gt; Stuck at |f| = 1
      </text>

      {/* Nodes Left */}
      {[
        { id: 's', x: 64, y: 122 },
        { id: 'u', x: 214, y: 86 },
        { id: 'v', x: 214, y: 158 },
        { id: 't', x: 368, y: 122 },
      ].map((n) => (
        <g key={`L-${n.id}`}>
          <rect x={n.x - 20} y={n.y - 16} width="40" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <line x1="84" y1="115" x2="190" y2="90" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#algo06-res-bad)" />
      <line x1="214" y1="102" x2="214" y2="138" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#algo06-res-bad)" />
      <line x1="234" y1="152" x2="344" y2="128" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#algo06-res-bad)" />
      <line x1="84" y1="130" x2="190" y2="154" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="234" y1="90" x2="344" y2="114" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="214" y="191" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Greedy commits s-&gt;u-&gt;v-&gt;t (1/1); s-&gt;v and u-&gt;t stay stranded!
      </text>

      {/* Right: Residual Back-Edge Undo */}
      <rect x="430" y="44" width="386" height="158" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="444" y="64" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Residual Graph G_f Uses v -&gt; u Undo -&gt; Reaches |f| = 2
      </text>

      {[
        { id: 's', x: 470, y: 122 },
        { id: 'u', x: 620, y: 86 },
        { id: 'v', x: 620, y: 158 },
        { id: 't', x: 774, y: 122 },
      ].map((n) => (
        <g key={`R-${n.id}`}>
          <rect x={n.x - 20} y={n.y - 16} width="40" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <line x1="490" y1="130" x2="596" y2="154" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#algo06-res-ok)" />
      <line x1="620" y1="142" x2="620" y2="106" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="4 2" markerEnd="url(#algo06-res-back)" />
      <line x1="640" y1="90" x2="750" y2="114" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#algo06-res-ok)" />
      <rect x="646" y="114" width="76" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="684" y="126" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        v-&gt;u undo (1)
      </text>
      <text x="623" y="191" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Augment s-&gt;v-&gt;u-&gt;t (+1): cancels u-&gt;v, unlocks s-&gt;u-&gt;t &amp; s-&gt;v-&gt;t!
      </text>
    </svg>
  );
}

const DINIC_C_CODE = `int bfs_levels(int s, int t) {
  memset(level, -1, sizeof(level));
  level[s] = 0; q[head = tail = 0] = s;
  while (head <= tail) {
    int u = q[head++];
    for (int i = 0; i < deg[u]; i++) {
      Edge *e = &adj[u][i];
      if (e->cap - e->flow > 0 && level[e->to] < 0) {
        level[e->to] = level[u] + 1;
        q[++tail] = e->to;
      }
    }
  }
  return level[t] >= 0;
}

int dfs_push(int u, int t, int pushed) {
  if (pushed == 0 || u == t) return pushed;
  for (int *cid = &ptr[u]; *cid < deg[u]; (*cid)++) {
    Edge *e = &adj[u][*cid];
    if (level[e->to] != level[u] + 1 || e->cap == e->flow) continue;
    int tr = dfs_push(e->to, t, min(pushed, e->cap - e->flow));
    if (tr == 0) continue;
    e->flow += tr;
    adj[e->to][e->rev].flow -= tr;
    return tr;
  }
  return 0;
}`;

export const maxFlowMinCutAndDinicTopic: Topic = {
  id: 'max-flow-min-cut-and-dinic',
  number: '6.1',
  title: 'Flow Conservation, Max-Flow Min-Cut & Dinic’s Algorithm',
  summary:
    'Formalize s–t flow networks and residual back-edges, prove Ford–Fulkerson Max-Flow Min-Cut duality, eliminate capacity-dependent loops with Edmonds–Karp O(V E^2), and accelerate to Dinic blocking flows in O(V^2 E) and O(E sqrt(V)) on unit networks.',
  status: 'ready',
  sections: [
    {
      id: 'flow-conservation-and-duality',
      number: '6.1.1',
      title: 'Flow Networks, Residual Graphs & Max-Flow Min-Cut Duality',
      depth: 'concept',
      summary:
        'Model capacity-constrained routing via Kirchhoff conservation, construct residual networks G_f with backward undo edges, and prove strong duality between maximum s–t flow and minimum s–t cut.',
      prerequisites: ['Chapter 5 (algo-05-shortest-paths): Directed graphs and Breadth-First Search (BFS)'],
      terms: ['Residual Graph', 'Augmenting Path', 'Max-Flow Min-Cut Theorem'],
      slides: [
        {
          id: 'flow-conservation-axioms',
          title: 'Flow Networks & Kirchhoff Conservation Axioms',
          subtitle: 'Formalizing directed routing from source s to sink t under edge capacity limits',
          tag: 'Concept · Flow Axioms',
          fragments: 2,
          takeaway:
            'A valid s–t flow obeys 0 <= f(e) <= c(e) on every edge and exact flow conservation at every intermediate vertex, equating net outflow of s to net inflow of t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FlowNetworkAxiomsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Capacity &amp; Conservation Constraints</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Given a directed graph <MathFormula tex="G = (V, E)" /> with capacities{' '}
                      <MathFormula tex="c(u, v) \ge 0" />, source <MathFormula tex="s" />, and sink{' '}
                      <MathFormula tex="t" />, a flow <MathFormula tex="f" /> satisfies{' '}
                      <MathFormula tex="0 \le f(u, v) \le c(u, v)" /> and{' '}
                      <MathFormula tex="\sum_{u} f(u, v) = \sum_{w} f(v, w)" /> for every{' '}
                      <MathFormula tex="v \in V \setminus \{s, t\}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Cut Capacity Upper Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Any partition <MathFormula tex="(S, T)" /> with <MathFormula tex="s \in S" /> and{' '}
                      <MathFormula tex="t \in T" /> forms an <MathFormula tex="s\text{--}t" />{' '}
                      <strong>cut</strong> of capacity{' '}
                      <MathFormula tex="c(S, T) = \sum_{u \in S, v \in T} c(u, v)" />. Summing conservation over{' '}
                      <MathFormula tex="S" /> proves <MathFormula tex="|f| = f(S, T) - f(T, S) \le c(S, T)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly network flow generalizes shortest paths from Chapter 5: instead of routing a single
                unit packet along one path, we route maximum aggregate throughput across parallel, capacity-bounded
                links simultaneously.
              </p>
              <Callout kind="invariant" title="Skew-Symmetry Representation">
                Many implementations store pairs of directed darts <MathFormula tex="(u \to v)" /> and{' '}
                <MathFormula tex="(v \to u)" /> where <MathFormula tex="f(v, u) = -f(u, v)" />. Anti-symmetry folds
                forward addition and backward cancellation into one uniform update:{' '}
                <code>e.flow += tr; rev.flow -= tr;</code>.
              </Callout>
            </>
          ),
          terms: ['Flow Conservation', 's-t Cut'],
        },
        {
          id: 'residual-graph-back-edges',
          title: 'Residual Graphs G_f & Backward Edges: Why Greedy Fails Without Undo',
          subtitle: 'Every unit of forward flow creates a unit of backward residual capacity to reroute mistakes',
          tag: 'Concept · Residual Undo',
          fragments: 2,
          takeaway:
            'Residual back-edges c_f(v, u) = f(u, v) let augmenting paths cancel suboptimal greedy commitments without resetting the flow from scratch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ResidualUndoSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Forward vs. Backward Residual Capacity</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In the <strong>residual graph</strong> <MathFormula tex="G_f = (V, E_f)" />, each original
                      edge <MathFormula tex="(u, v)" /> exposes forward slack{' '}
                      <MathFormula tex="c_f(u, v) = c(u, v) - f(u, v)" /> and a reverse edge{' '}
                      <MathFormula tex="(v, u)" /> with capacity <MathFormula tex="c_f(v, u) = f(u, v)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Rerouting Preserves Conservation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pushing <MathFormula tex="\Delta &gt; 0" /> along an <MathFormula tex="s\text{--}t" />{' '}
                      <strong>augmenting path</strong> in <MathFormula tex="G_f" /> subtracts{' '}
                      <MathFormula tex="\Delta" /> from <MathFormula tex="f(u, v)" /> whenever it traverses{' '}
                      <MathFormula tex="(v, u)" />, strictly increasing <MathFormula tex="|f|" /> by{' '}
                      <MathFormula tex="\Delta" /> while keeping every node balanced.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a residual back-edge <MathFormula tex="(v, u)" /> not as sending physical packets backward,
                but as cancelling a previous flow assignment on <MathFormula tex="(u, v)" /> so upstream capacity at{' '}
                <MathFormula tex="u" /> can serve <MathFormula tex="u \to t" /> while <MathFormula tex="s \to v" />{' '}
                feeds <MathFormula tex="v \to t" /> directly.
              </p>
              <Callout kind="pitfall" title="Forgetting Reverse Edges in Adjacency Lists">
                If you forget to insert a zero-capacity reverse edge <MathFormula tex="(v, u)" /> with{' '}
                <code>c(v, u) = 0</code> alongside <MathFormula tex="(u, v)" />, augmenting paths cannot cancel greedy
                branches and will return strictly suboptimal flows on diamond graphs.
              </Callout>
            </>
          ),
          terms: ['Residual Graph', 'Augmenting Path'],
        },
        {
          id: 'max-flow-min-cut-duality',
          title: 'Max-Flow Min-Cut Theorem (Ford–Fulkerson Strong Duality)',
          subtitle: 'Proving optimality when no augmenting path remains in G_f',
          tag: 'Concept · Duality Proof',
          takeaway:
            'Absence of an s–t path in G_f partitions V into reachable S and unreachable T = V \\ S with |f| = c(S, T), proving max |f| = min c(S, T).',
          visual: (
            <Derivation
              title="Ford–Fulkerson Max-Flow Min-Cut Equivalence Proof"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Weak Duality: Any Flow <= Any Cut',
                  tex: '|f| = f(S, T) - f(T, S) \\le \\sum_{u \\in S, v \\in T} c(u, v) = c(S, T)',
                  note: 'Since f(u,v) <= c(u,v) and f(v,u) >= 0, every feasible flow value is bounded above by every s-t cut capacity.',
                },
                {
                  label: 'Termination Condition: No s-t Path in G_f',
                  tex: 'S = \\{v \\in V : s \\rightsquigarrow_{G_f} v\\}, \\quad T = V \\setminus S \\quad (s \\in S,\\; t \\in T)',
                  note: 'Run Breadth-First Search (BFS) from s in G_f. If t is unreachable, T is non-empty and (S, T) is a valid s-t cut.',
                },
                {
                  label: 'Every Forward Cut Edge Is Saturated',
                  tex: '\\forall u \\in S, v \\in T: \\; c_f(u, v) = 0 \\implies f(u, v) = c(u, v)',
                  note: 'If any forward edge had c(u,v) - f(u,v) > 0, BFS from u in S would have reached v, contradicting v in T.',
                },
                {
                  label: 'Every Backward Cut Edge Carries Zero Flow & Equality Holds',
                  tex: '\\forall v \\in T, u \\in S: \\; f(v, u) = 0 \\implies |f| = c(S, T) = \\min \\text{cut}',
                  note: 'Zero backward flow f(v, u) = 0 (otherwise residual u -> v > 0 puts v in S) gives |f| = c(S, T), proving Strong Duality!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This theorem is a constructive special case of Linear Program (LP) strong duality. Even better, the
                proof immediately gives an <MathFormula tex="O(V + E)" /> algorithm to extract a minimum cut after any
                max-flow solver finishes: run one final Breadth-First Search (BFS) in <MathFormula tex="G_f" /> from{' '}
                <MathFormula tex="s" /> to collect <MathFormula tex="S" />.
              </p>
              <Callout kind="invariant" title="Integrality Theorem">
                When all edge capacities <MathFormula tex="c(e) \in \mathbb{Z}_{\ge 0}" /> are integers, every
                augmenting bottleneck <MathFormula tex="\Delta" /> is a positive integer, guaranteeing an integral
                maximum flow—critical for bipartite matching and discrete scheduling reductions.
              </Callout>
            </>
          ),
          terms: ['Max-Flow Min-Cut Theorem', 'Integrality Theorem'],
          references: [
            {
              label: 'Maximal Flow Through a Network',
              authors: 'Ford, L. R., & Fulkerson, D. R.',
              venue: 'Canadian Journal of Mathematics, 8, pp. 399–404',
              year: 1956,
            },
          ],
        },
        {
          id: 'check-residual-min-cut',
          title: 'Diagnostic Check: Residual Back-Edges & Min-Cut Extraction',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.1',
          takeaway:
            'After max-flow terminates, vertices reachable from s in G_f form S; edges from S to T are saturated, while T to S edges carry zero flow.',
          visual: (
            <CheckQuestion
              scenario="A max-flow solver terminates on network G with |f*| = 24. Running Breadth-First Search (BFS) from s in residual graph G_f reaches S = {s, a, b} and leaves T = {c, d, t} unreachable. Original edge (c -> a) has capacity 7, and original edge (b -> d) has capacity 12."
              prompt="What MUST hold for flows f(b, d) and f(c, a) across the boundary between S and T?"
              options={[
                {
                  id: 'a',
                  label: 'f(b, d) = 12 and f(c, a) = 7',
                  detail: 'Both edges are saturated to block all paths across S and T.',
                },
                {
                  id: 'b',
                  label: 'f(b, d) = 12 and f(c, a) = 0',
                  detail: 'Forward S->T edge is full; T->S edge carries zero flow.',
                },
                {
                  id: 'c',
                  label: 'f(b, d) = 0 and f(c, a) = 7',
                  detail: 'Residual back-edges keep T->S saturated to balance excess.',
                },
                {
                  id: 'd',
                  label: 'f(b, d) < 12 and f(c, a) > 0',
                  detail: 'Remaining slack allows residual rerouting without reaching t.',
                },
              ]}
              correctId="b"
              explanation="Because b is in S (reachable from s in G_f) and d is in T (unreachable), forward edge (b -> d) must have zero residual capacity, so f(b, d) = c(b, d) = 12. Conversely, if T->S edge (c -> a) had positive flow f(c, a) > 0, residual back-edge (a -> c) would have c_f(a, c) > 0, making c reachable from a in S—contradiction! Thus f(c, a) = 0."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option A is a classic trap: an edge directed <em>from</em> <MathFormula tex="T" /> back{' '}
                <em>into</em> <MathFormula tex="S" /> does not contribute capacity to <MathFormula tex="c(S, T)" />,
                and must carry zero flow so <MathFormula tex="|f| = f(S, T) - f(T, S) = c(S, T) - 0" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'augmenting-paths-and-dinic',
      number: '6.1.2',
      title: 'Ford–Fulkerson vs. Edmonds–Karp & Dinic’s Blocking Flows',
      depth: 'mechanism',
      summary:
        'Contrast pseudo-polynomial Ford–Fulkerson with shortest-augmenting-path Edmonds–Karp O(V E^2), then build Dinic’s level graphs, current-arc pointers, and O(E sqrt(V)) unit-capacity bounds.',
      prerequisites: ['Section 6.1.1 (Residual Graphs & Max-Flow Min-Cut)'],
      terms: ['Edmonds–Karp Algorithm', 'Level Graph', 'Blocking Flow', 'Current-Arc Optimization'],
      slides: [
        {
          id: 'ford-fulkerson-vs-edmonds-karp',
          title: 'Ford–Fulkerson O(E |f*|) Trap vs. Edmonds–Karp O(V E^2)',
          subtitle: 'Choosing shortest augmenting paths via Breadth-First Search (BFS) guarantees polynomial time',
          tag: 'Mechanism · Augmenting Paths',
          fragments: 2,
          takeaway:
            'Shortest augmenting paths never decrease residual distances d_f(s, v), capping total augmentations at <= V*E/2 and bounding runtime to O(V E^2) independent of capacity U.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Ford–Fulkerson Adversarial Depth-First Search (DFS) vs. Edmonds–Karp BFS on Diamond (Cap U = 10^9)"
                columns={['Algorithm / Step', 'Chosen Augmenting Path & Delta', 'Residual Distance & Progress']}
                steps={[
                  {
                    label: 'FF Trap #1 (DFS)',
                    summary: 'DFS crosses tiny bridge (u -> v, cap 1) along s -> u -> v -> t.',
                    status: 'fault',
                    state: {
                      'Path & bottleneck': 's -> u -> v -> t (+1)',
                      'u -> v residual': 'forward 0, backward v->u = 1',
                      'Total augmentations': '1 (needs 2 * 10^9 steps!)',
                    },
                  },
                  {
                    label: 'FF Trap #2 (Ping-Pong)',
                    summary: 'Next DFS cancels u->v using back-edge v -> u along s -> v -> u -> t.',
                    status: 'fault',
                    state: {
                      'Path & bottleneck': 's -> v -> u -> t (+1)',
                      'u -> v residual': 'reset to forward 1, back 0',
                      'Total augmentations': '2 (runtime O(E * |f*|))',
                    },
                  },
                  {
                    label: 'Edmonds–Karp #1 (BFS)',
                    summary: 'BFS picks shortest 2-hop path s -> u -> t (ignores 3-hop detour).',
                    status: 'ok',
                    state: {
                      'Path & bottleneck': 's -> u -> t (+10^9)',
                      'Distance d_f(s, t)': '2 hops -> remains >= 2',
                      'Total augmentations': '1 (10^9 routed immediately)',
                    },
                  },
                  {
                    label: 'Edmonds–Karp #2 (BFS)',
                    summary: 'Second BFS routes +10^9 along s -> v -> t, finishing at max flow 2*10^9.',
                    status: 'ok',
                    state: {
                      'Path & bottleneck': 's -> v -> t (+10^9)',
                      'Total augmentations': '2 total (worst case <= V*E/2)',
                      'Complexity': 'O(V E^2) strongly polynomial',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Monotonic Level Lemma</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <strong>Edmonds–Karp</strong>, augmenting along a shortest Breadth-First Search (BFS) path
                      never shrinks <MathFormula tex="d_f(s, v)" /> for any vertex <MathFormula tex="v" />. Each
                      edge <MathFormula tex="(u, v)" /> can become the bottleneck at most <MathFormula tex="V/2" />{' '}
                      times because <MathFormula tex="d_f(s, u)" /> rises by <MathFormula tex="\ge 2" /> between
                      consecutive saturations of <MathFormula tex="(u, v)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why O(V E^2) Still Wastes Work
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Edmonds–Karp runs an entire <MathFormula tex="O(E)" /> BFS from scratch after pushing just{' '}
                      <strong>one</strong> path, paying <MathFormula tex="O(E)" /> per augmentation even when
                      hundreds of shortest paths exist at the same distance <MathFormula tex="d_f(s, t)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Ford–Fulkerson with irrational capacities (Zwick, 1995) can even fail to terminate and converge to less
                than the maximum flow! Shortest-path selection (Edmonds–Karp, 1972; Dinic, 1970) completely eliminates
                capacity dependence.
              </p>
            </>
          ),
          terms: ['Edmonds–Karp Algorithm'],
          references: [
            {
              label: 'Theoretical Improvements in Algorithmic Efficiency for Network Flow Problems',
              authors: 'Edmonds, J., & Karp, R. M.',
              venue: 'Journal of the ACM (JACM), 19(2), pp. 248–264',
              year: 1972,
            },
          ],
        },
        {
          id: 'dinic-level-graph-code',
          title: 'Dinic’s Algorithm: Level Graphs & Current-Arc Blocking Flows',
          subtitle: 'Batch all shortest augmenting paths of length L[t] in one phase via Breadth-First Search (BFS) + Depth-First Search (DFS) with ptr[u]',
          tag: 'Mechanism · Code Walkthrough',
          takeaway:
            'Dinic builds a BFS level graph L_f once per distance tier and uses DFS with a non-resetting current-arc pointer ptr[u] to compute a blocking flow in O(V E).',
          visual: (
            <CodeWalkthrough
              title="Dinic’s Phase: BFS Level Graph + DFS Blocking Flow with Current-Arc Pointer"
              filename="dinic.c"
              language="c"
              code={DINIC_C_CODE}
              steps={[
                {
                  title: 'BFS Builds Shortest-Path Level Graph',
                  lines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
                  tag: 'O(V + E)',
                  explanation:
                    'Breadth-First Search (BFS) computes shortest hop distances level[v] in the residual graph. If sink t is unreachable (level[t] < 0), max flow is achieved and the outer loop terminates.',
                },
                {
                  title: 'Current-Arc Pointer ptr[u] Skips Dead Edges',
                  lines: [17, 18, 19, 20],
                  tag: 'Amortized O(E)',
                  explanation:
                    'Depth-First Search (DFS) iterates using pointer *cid = &ptr[u] rather than restarting at index 0. Any edge returning tr == 0 cannot reach t in this level graph, so (*cid)++ permanently prunes it for the entire phase.',
                },
                {
                  title: 'Enforce Strict Level DAG Progression',
                  lines: [21],
                  tag: 'DAG Filter',
                  explanation:
                    'Restricting traversal to edges with level[e->to] == level[u] + 1 turns the active subgraph into a Layered Directed Acyclic Graph (DAG), guaranteeing every DFS path has length level[t] with zero cycles.',
                },
                {
                  title: 'Recurse & Update Skew-Symmetric Reverse Dart',
                  lines: [22, 23, 24, 25, 26],
                  tag: 'Blocking Flow',
                  explanation:
                    'When tr > 0 returns from t, flow updates both e->flow += tr and the paired reverse edge flow -= tr. Repeating dfs_push(s, t, INF) until it returns 0 saturates at least one edge on every s-t path in the level graph.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A <strong>blocking flow</strong> does <em>not</em> mean no flow can ever reach <MathFormula tex="t" />{' '}
                again—it means every <MathFormula tex="s\text{--}t" /> path inside the <em>current</em> level graph{' '}
                <MathFormula tex="L_f" /> has at least one saturated edge. Same-level or backward edges excluded from{' '}
                <MathFormula tex="L_f" /> become eligible in the next phase at a strictly larger{' '}
                <code>level[t]</code>.
              </p>
              <Callout kind="pitfall" title="Forgetting to Advance ptr[u] Only on Failure">
                Notice line 19: if <code>tr &gt; 0</code> returns immediately on line 26, <code>(*cid)++</code> does{' '}
                <strong>not</strong> execute for the edge that just carried flow! That is deliberate—if{' '}
                <code>e</code> was only partially saturated, the next DFS call can reuse it; only dead or saturated
                edges get skipped.
              </Callout>
            </>
          ),
          terms: ['Level Graph', 'Blocking Flow', 'Current-Arc Optimization'],
          references: [
            {
              label: 'Algorithm for Solution of a Problem of Maximum Flow in a Network with Power Estimation',
              authors: 'Dinic, E. A.',
              venue: 'Soviet Mathematics Doklady, 11, pp. 1277–1280',
              year: 1970,
            },
          ],
        },
        {
          id: 'dinic-complexity-and-unit-graphs',
          title: 'Proving Dinic’s O(V^2 E) General & O(E sqrt(V)) Unit Bounds',
          subtitle: 'Why phase counts collapse from V to O(sqrt(V)) on simple unit-capacity networks',
          tag: 'Mechanism · Complexity Proof',
          takeaway:
            'Each Dinic phase costs O(VE) via current-arc pruning across <= V phases for O(V^2 E); on simple unit-capacity graphs, blocking flows cap remaining flow at V / k, yielding O(E sqrt(V)).',
          visual: (
            <Derivation
              title="Dinic Time Complexity: General O(V^2 E) vs. Unit-Capacity O(E sqrt(V))"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Phase Count Bound (Strict Distance Increase)',
                  tex: '\\text{level}_{k+1}(t) \\ge \\text{level}_k(t) + 1 \\implies \\le V - 1 \\text{ phases}',
                  note: 'A blocking flow saturates every shortest path of length L[t]. Any remaining s-t path in G_f must use a non-level edge, raising L[t] by >= 1.',
                },
                {
                  label: '2. Cost Per Phase with Current-Arc Pointer ptr[u]',
                  tex: 'T_{\\text{phase}} = O(E_{\\text{dead}} + \\text{saturations} \\cdot V) = O(V E) \\implies O(V^2 E)',
                  note: 'Each failed edge advances ptr[u]++ once (O(E) total), and each of <= E path augmentations saturates >= 1 edge in <= V steps (O(VE)).',
                },
                {
                  label: '3. Unit-Capacity Phase Cost Drops to O(E)',
                  tex: 'c(e) = 1 \\implies \\text{every path saturates all } L[t] \\text{ edges} \\implies T_{\\text{phase}} = O(E)',
                  note: 'In unit-capacity networks, pushing 1 unit saturates every edge on the path immediately, so DFS touches each edge at most once per phase!',
                },
                {
                  label: '4. Simple Unit Graphs (Even–Tarjan): O(E sqrt(V))',
                  tex: '\\text{After } k = \\sqrt{V} \\text{ phases, } d_f(s, t) \\ge \\sqrt{V} \\implies \\text{rem flow } \\le \\sqrt{V} \\implies O(E\\sqrt{V})',
                  note: 'When non-s/t vertices have in-deg <= 1 or out-deg <= 1 (e.g. bipartite matching), vertex-disjoint paths in a level graph of depth >= k cap remaining flow at <= V / k. Balancing k + V/k gives O(E sqrt(V))!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle Even–Tarjan (1975) distinction: on <em>general</em> unit-capacity graphs (where
                vertices may have multiple unit inputs and outputs), Dinic runs in{' '}
                <MathFormula tex="O(\min(V^{2/3}, E^{1/2}) \cdot E)" />. On <em>simple</em> unit networks (every
                intermediate vertex has in-degree <MathFormula tex="\le 1" /> or out-degree{' '}
                <MathFormula tex="\le 1" />, such as unit bipartite matching), paths are vertex-disjoint, sharpening
                the bound to <MathFormula tex="O(E \sqrt{V})" />.
              </p>
            </>
          ),
          terms: ['Unit-Capacity Network'],
          references: [
            {
              label: 'Network Flow and Testing Graph Connectivity',
              authors: 'Even, S., & Tarjan, R. E.',
              venue: 'SIAM Journal on Computing, 4(4), pp. 507–518',
              year: 1975,
            },
          ],
        },
        {
          id: 'check-dinic-level-current-arc',
          title: 'Diagnostic Check: Dinic Level Graph & Current-Arc Pointer',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.2',
          takeaway:
            'Without ptr[u], a diamond chain of dead-end paths lets DFS revisit failed edges exponentially or quadratically; ptr[u] locks dead edges out for the whole phase.',
          visual: (
            <CheckQuestion
              scenario="During one phase of Dinic’s algorithm on a graph with V = 1,000 vertices and E = 50,000 edges (arbitrary large integer capacities), DFS encounters a dead-end subgraph reachable via 500 distinct valid paths from s."
              prompt="Why is resetting ptr[u] = 0 inside dfs_push (instead of once per BFS phase) fatal to Dinic’s O(V^2 E) bound?"
              options={[
                {
                  id: 'a',
                  label: 'It violates Kirchhoff flow conservation at dead-end nodes',
                  detail: 'Zero-flow paths still alter reverse residual edge capacities.',
                },
                {
                  id: 'b',
                  label: 'It breaks the strict level[v] = level[u] + 1 DAG check',
                  detail: 'Re-scanning edges lets DFS traverse backward residual cycles.',
                },
                {
                  id: 'c',
                  label: 'It re-scans pruned dead edges on every visit to u',
                  detail: 'Dead-end exploration blows up per-phase work beyond O(VE).',
                },
                {
                  id: 'd',
                  label: 'It freezes level[t] so Breadth-First Search never terminates',
                  detail: 'Blocking flows fail to saturate shortest paths in the phase.',
                },
              ]}
              correctId="c"
              explanation="If ptr[u] is reset per DFS call instead of once per Breadth-First Search (BFS) phase, every arrival at u re-explores the exact same dead-end edges that already returned 0 flow. Keeping ptr[u] monotonic across the entire phase ensures each edge fails at most once per phase, bounding failed edge advances to O(E) per phase and total runtime to O(V^2 E)."
            />
          ),
          notes: (
            <>
              <p>
                Another helpful optimization in competitive and production Dinic solvers is setting{' '}
                <code>level[u] = -1</code> immediately when <code>dfs_push(u, ...)</code> returns <code>0</code> on
                all remaining arcs, pruning dead vertices even earlier.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
