import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { DinicMaxFlowLab } from './labs/DinicMaxFlowLab';

function PushRelabelElevationSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Push-Relabel height elevation diagram showing source s at height V, downhill push along admissible edges h[u] = h[v] + 1, and local relabel when trapped"
    >
      <defs>
        <marker id="algo06-pr-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="algo06-pr-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Push–Relabel Gravity Model: Preflow Excess e(u) &gt; 0 Flows Downhill Only on h(u) = h(v) + 1
      </text>

      {/* Elevation Guide Lines */}
      {[
        { h: 'h = V (Source)', y: 66 },
        { h: 'h = 2', y: 112 },
        { h: 'h = 1', y: 156 },
        { h: 'h = 0 (Sink)', y: 200 },
      ].map((lvl) => (
        <g key={lvl.h}>
          <line x1="28" y1={lvl.y} x2="548" y2={lvl.y} stroke="var(--border)" strokeDasharray="4 4" strokeWidth="1" />
          <text x="28" y={lvl.y - 5} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {lvl.h}
          </text>
        </g>
      ))}

      {/* Edges */}
      <line x1="176" y1="78" x2="292" y2="106" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#algo06-pr-down)" />
      <line x1="336" y1="126" x2="394" y2="148" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#algo06-pr-down)" />
      <line x1="444" y1="168" x2="486" y2="188" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#algo06-pr-down)" />

      {/* Relabel Lift Arrow */}
      <line x1="308" y1="154" x2="308" y2="128" stroke="var(--warn)" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#algo06-pr-up)" />

      {/* Nodes */}
      {[
        { id: 's (h=V)', x: 140, y: 66, tone: 'accent' },
        { id: 'u (e>0, h=2)', x: 308, y: 112, tone: 'warn' },
        { id: 'v (h=1)', x: 420, y: 156, tone: 'purple' },
        { id: 't (h=0)', x: 506, y: 200, tone: 'ok' },
      ].map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - 48}
            y={n.y - 16}
            width="96"
            height="32"
            rx="7"
            fill={`var(--${n.tone}-soft)`}
            stroke={`var(--${n.tone})`}
            strokeWidth="1.7"
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}

      {/* Right Rules Card */}
      <rect x="572" y="48" width="242" height="170" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="588" y="70" fontSize="11" fontWeight="700" fill="var(--text)">
        Local Operations &amp; Invariant
      </text>
      <text x="588" y="92" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Invariant: h(u) &lt;= h(v) + 1
      </text>
      <text x="588" y="108" fontSize="9.2" fill="var(--text-secondary)">
        Holds for every edge (u, v) in G_f.
      </text>
      <text x="588" y="132" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Push(u, v):
      </text>
      <text x="588" y="148" fontSize="9.2" fill="var(--text-secondary)">
        Requires e(u)&gt;0 and h(u)==h(v)+1.
      </text>
      <text x="588" y="172" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        Relabel(u):
      </text>
      <text x="588" y="188" fontSize="9.2" fill="var(--text-secondary)">
        If e(u)&gt;0 &amp; no downhill edge:
      </text>
      <text x="588" y="204" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        h(u) = 1 + min_&#123;E_f&#125; h(v)
      </text>
    </svg>
  );
}

function BipartiteMatchingReductionSvg() {
  return (
    <svg
      viewBox="0 0 840 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Reduction from Bipartite Matching to unit-capacity s-t flow showing super-source s, left partition L, right partition R, super-sink t, and an augmenting path"
    >
      <defs>
        <marker id="algo06-bm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
        <marker id="algo06-bm-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="algo06-bm-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="214" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Bipartite Matching as a Simple Unit-Capacity Flow Network (All Capacities c(e) = 1)
      </text>

      {/* Source & Sink Edges */}
      {[72, 124, 176].map((y, idx) => (
        <g key={`st-${idx}`}>
          <line
            x1="126"
            y1="124"
            x2="254"
            y2={y}
            stroke={idx === 1 ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={idx === 1 ? 2.1 : 1.5}
            markerEnd={idx === 1 ? 'url(#algo06-bm-ok)' : 'url(#algo06-bm-arr)'}
          />
          <line
            x1="546"
            y1={y}
            x2="674"
            y2="124"
            stroke={idx === 1 ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={idx === 1 ? 2.1 : 1.5}
            markerEnd={idx === 1 ? 'url(#algo06-bm-ok)' : 'url(#algo06-bm-arr)'}
          />
        </g>
      ))}

      {/* Bipartite edges L -> R & alternating back-edge */}
      <line x1="334" y1="72" x2="466" y2="72" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo06-bm-arr)" />
      <line x1="334" y1="124" x2="466" y2="72" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#algo06-bm-ok)" />
      <line x1="466" y1="72" x2="334" y2="72" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#algo06-bm-warn)" />
      <line x1="334" y1="72" x2="466" y2="124" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#algo06-bm-ok)" />
      <line x1="334" y1="176" x2="466" y2="176" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo06-bm-arr)" />

      {/* Pill for augmenting path */}
      <rect x="342" y="188" width="236" height="19" rx="5" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="460" y="201" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Augmenting path flips unmatched &lt;-&gt; matched
      </text>

      {/* Nodes */}
      <rect x="50" y="102" width="76" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="88" y="122" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s
      </text>
      <text x="88" y="138" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        cap=1 out
      </text>

      <rect x="678" y="102" width="76" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="716" y="122" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        t
      </text>
      <text x="716" y="138" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        cap=1 in
      </text>

      {['u0', 'u1', 'u2'].map((lbl, idx) => (
        <g key={lbl}>
          <rect x="254" y={54 + idx * 52} width="80" height="36" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
          <text x="294" y={76 + idx * 52} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            L:{lbl}
          </text>
        </g>
      ))}
      {['v0', 'v1', 'v2'].map((lbl, idx) => (
        <g key={lbl}>
          <rect x="466" y={54 + idx * 52} width="80" height="36" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
          <text x="506" y={76 + idx * 52} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            R:{lbl}
          </text>
        </g>
      ))}
    </svg>
  );
}

function FlowAlgorithmsLandscapeSvg() {
  const paradigms = [
    {
      title: '1. Blocking Flows (Dinic)',
      bound: 'O(V^2 E) | O(E sqrt(V)) unit',
      tone: 'accent' as const,
      detail1: 'BFS level graph + DFS',
      detail2: 'current-arc ptr[u] batching.',
      detail3: 'Fastest on sparse/bipartite.',
    },
    {
      title: '2. Preflow-Push (HLPP)',
      bound: 'O(V^2 sqrt(E)) worst-case',
      tone: 'purple' as const,
      detail1: 'Highest-Label Preflow-Push',
      detail2: '+ Gap & Global Relabeling.',
      detail3: 'Excels on dense graphs.',
    },
    {
      title: '3. Almost-Linear (IPM)',
      bound: 'O(E^(1 + o(1))) theoretical',
      tone: 'ok' as const,
      detail1: 'Interior-Point Method (IPM)',
      detail2: '+ dynamic min-ratio cycles.',
      detail3: 'Chen et al. FOCS 2022 SOTA.',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of three maximum flow paradigms: Dinic blocking flows, Highest-Label Preflow-Push, and almost-linear Interior-Point Method"
    >
      <rect x="10" y="8" width="820" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        State of the Art (SOTA) Max-Flow Landscape: Combinatorial Practicality vs. O(E^(1+o(1))) Theory
      </text>

      {paradigms.map((p, idx) => {
        const x = 24 + idx * 268;
        const color = `var(--${p.tone})`;
        const soft = `var(--${p.tone}-soft)`;
        const border = `var(--${p.tone}-border)`;
        return (
          <g key={p.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="254" height="118" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x="14" y="22" fontSize="11.2" fontWeight="700" fill={color}>
              {p.title}
            </text>
            <rect x="12" y="31" width="230" height="22" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x="127" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {p.bound}
            </text>
            <text x="14" y="72" fontSize="10" fill="var(--text-secondary)">
              {p.detail1}
            </text>
            <text x="14" y="88" fontSize="10" fill="var(--text-secondary)">
              {p.detail2}
            </text>
            <text x="14" y="104" fontSize="10" fill="var(--text-secondary)">
              {p.detail3}
            </text>
          </g>
        );
      })}

      <text x="420" y="184" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        In practice, O(V^2 E) Dinic and O(V^2 sqrt(E)) HLPP beat heavy polylog data structures for graphs up to ~10^7 edges.
      </text>
    </svg>
  );
}

const MCMF_PYTHON_CODE = `def min_cost_max_flow(n, adj, s, t):
    # 1. Init Johnson potentials pi[v] (Bellman-Ford / SPFA if w < 0)
    pi = bellman_ford(n, adj, s)
    total_flow = total_cost = 0

    while True:
        # 2. Dijkstra on non-negative reduced costs w_pi >= 0
        dist, pv, pe = [INF]*n, [-1]*n, [-1]*n
        dist[s] = 0
        pq = [(0, s)]
        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]: continue
            for idx, e in enumerate(adj[u]):
                rc = e.cost + pi[u] - pi[e.to]
                if e.cap > e.flow and dist[u] + rc < dist[e.to]:
                    dist[e.to] = dist[u] + rc
                    pv[e.to], pe[e.to] = u, idx
                    heapq.heappush(pq, (dist[e.to], e.to))
        if dist[t] == INF: break

        # 3. Update potentials: keeps all residual reduced costs >= 0
        for v in range(n):
            if dist[v] < INF: pi[v] += dist[v]

        # 4. Push bottleneck along shortest path at true price pi[t] - pi[s]
        add = INF; v = t
        while v != s:
            add = min(add, adj[pv[v]][pe[v]].cap - adj[pv[v]][pe[v]].flow)
            v = pv[v]
        total_flow += add
        total_cost += add * (pi[t] - pi[s])
        augment_path(adj, pv, pe, s, t, add)
    return total_flow, total_cost`;

export const pushRelabelMatchingAndMinCostTopic: Topic = {
  id: 'push-relabel-matching-and-min-cost',
  number: '6.2',
  title: 'Push–Relabel, Bipartite Matching, Min-Cost Flow & SOTA Frontier',
  summary:
    'Replace global path searches with local Push–Relabel height labels, reduce maximum bipartite matching to Hopcroft–Karp O(E sqrt(V)) unit flows, solve Min-Cost Max-Flow via Johnson potentials, and evaluate Dinic interactively.',
  status: 'ready',
  sections: [
    {
      id: 'push-relabel-matching-and-mcmf',
      number: '6.2.1',
      title: 'Push–Relabel Preflows, Hopcroft–Karp Matching & Min-Cost Max-Flow',
      depth: 'mechanism',
      summary:
        'Operate locally on excess reservoirs using valid height labels, connect Hopcroft–Karp bipartite matching to unit-capacity blocking flows, and eliminate negative residual edges via Johnson potentials.',
      prerequisites: ['Section 6.1.2 (Dinic’s Algorithm & Unit Bounds)', 'Chapter 5 (Johnson Reweighting Potentials)'],
      terms: ['Push–Relabel', 'Highest-Label Preflow-Push', 'Hopcroft–Karp', 'Min-Cost Max-Flow'],
      slides: [
        {
          id: 'push-relabel-preflow-heights',
          title: 'Push–Relabel (Preflow–Push): Local Excess & Height Labels',
          subtitle: 'Relax conservation temporarily so nodes push excess downhill without global s–t searches',
          tag: 'Mechanism · Preflow–Push',
          fragments: 2,
          takeaway:
            'Maintaining valid height labels h(u) <= h(v) + 1 across every residual edge forbids s–t paths at termination (since h(s) = V and h(t) = 0) while keeping operations strictly local.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PushRelabelElevationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Preflow Excess &amp; Downhill Pushes</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Init saturates every edge leaving <MathFormula tex="s" /> with <MathFormula tex="h(s) = V" />{' '}
                      and <MathFormula tex="h(v) = 0" /> elsewhere. An active vertex (<MathFormula tex="e(u) &gt; 0" />)
                      pushes <MathFormula tex="\min(e(u), c_f(u,v))" /> across any residual edge satisfying{' '}
                      <MathFormula tex="h(u) = h(v) + 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Valid Heights Imply Optimality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Whenever no vertex in <MathFormula tex="V \setminus \{s, t\}" /> holds excess, the preflow is
                      a true flow. Because <MathFormula tex="h(u) \le h(v) + 1" /> along any{' '}
                      <MathFormula tex="k" />-edge residual path gives <MathFormula tex="h(s) - h(t) \le k" />,{' '}
                      <MathFormula tex="h(s) = V" /> makes any simple <MathFormula tex="s\text{--}t" /> path in{' '}
                      <MathFormula tex="G_f" /> impossible!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the height bound: a vertex <MathFormula tex="u" /> only relabels when{' '}
                <MathFormula tex="e(u) &gt; 0" />, which implies <MathFormula tex="u" /> still has a residual path back
                to <MathFormula tex="s" />! Thus <MathFormula tex="h(u) \le 2V - 1" /> holds forever, bounding total
                relabels to <MathFormula tex="O(V^2)" /> and saturating pushes to <MathFormula tex="O(VE)" />.
              </p>
            </>
          ),
          terms: ['Push–Relabel', 'Preflow'],
          references: [
            {
              label: 'A New Approach to the Maximum-Flow Problem',
              authors: 'Goldberg, A. V., & Tarjan, R. E.',
              venue: 'Journal of the ACM (JACM), 35(4), pp. 921–940',
              year: 1988,
            },
          ],
        },
        {
          id: 'push-relabel-complexity-and-heuristics',
          title: 'Push–Relabel Schedules: FIFO O(V^3), HLPP O(V^2 sqrt(E)) & Gap Heuristic',
          subtitle: 'How First-In, First-Out (FIFO) vs. Highest-Label Preflow-Push (HLPP) active-node ordering and global relabeling turn non-saturating pushes into fast code',
          tag: 'Mechanism · Scaling & Heuristics',
          fragments: 2,
          takeaway:
            'Choosing the active vertex with Highest-Label Preflow-Push (HLPP) shrinks non-saturating pushes from O(V^2 E) to O(V^2 sqrt(E)), while Gap & Global Relabeling prune unreachable excess.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Worst-Case Asymptotic Scaling (Relative Cost on V = 1,000, E = 20,000 Dense Network)"
                defaultScale="log"
                items={[
                  {
                    label: 'Edmonds–Karp (BFS)',
                    sublabel: 'O(V E^2)',
                    value: 4e11,
                    displayValue: '4.0e11 ops',
                    tone: 'danger',
                  },
                  {
                    label: 'Generic Push–Relabel',
                    sublabel: 'O(V^2 E)',
                    value: 2e10,
                    displayValue: '2.0e10 ops',
                    tone: 'warn',
                  },
                  {
                    label: 'Dinic Blocking Flow',
                    sublabel: 'O(V^2 E) worst / much lower typical',
                    value: 2e10,
                    displayValue: 'O(V^2 E) [fast sparse]',
                    tone: 'accent',
                  },
                  {
                    label: 'FIFO Push–Relabel',
                    sublabel: 'First-In, First-Out queue: O(V^3)',
                    value: 1e9,
                    displayValue: '1.0e9 ops',
                    tone: 'purple',
                  },
                  {
                    label: 'HLPP (Highest-Label)',
                    sublabel: 'Highest-Label Preflow-Push: O(V^2 sqrt(E))',
                    value: 1.4e8,
                    displayValue: '1.4e8 ops',
                    tone: 'ok',
                  },
                ]}
                footnote="On dense graphs (E ~ V^2), O(V^2 sqrt(E)) = O(V^3), while on sparse unit-capacity graphs Dinic achieves O(E sqrt(V))."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Gap Heuristic (Instant Cut Detection)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If relabeling vacates height <MathFormula tex="k" /> (zero vertices remain at height{' '}
                      <MathFormula tex="k" />
                      ), no vertex with <MathFormula tex="h(u) &gt; k" /> can ever reach <MathFormula tex="t" />.
                      Immediately lifting all such vertices to <MathFormula tex="V + 1" /> shortcuts excess straight
                      back to <MathFormula tex="s" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Global Relabeling (Reverse BFS from t)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Periodically running a backward Breadth-First Search (BFS) from <MathFormula tex="t" /> over
                      reverse residual edges resets every reachable <MathFormula tex="h(u)" /> to its exact shortest
                      hop distance to <MathFormula tex="t" />, eliminating slow unit-by-unit relabel climbs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Without the Gap Heuristic and periodic Global Relabeling, Push–Relabel wastes millions of steps slowly
                bouncing stranded excess up one height unit at a time until <MathFormula tex="h(u) \ge V" />.
                Cherkassky &amp; Goldberg (1997) showed both heuristics together give orders-of-magnitude speedups.
              </p>
            </>
          ),
          terms: ['Highest-Label Preflow-Push', 'Gap Heuristic'],
          references: [
            {
              label: 'On Implementing the Push-Relabel Method for the Maximum Flow Problem',
              authors: 'Cherkassky, B. V., & Goldberg, A. V.',
              venue: 'Algorithmica, 19(4), pp. 390–410',
              year: 1997,
            },
          ],
        },
        {
          id: 'bipartite-matching-hopcroft-karp',
          title: 'Maximum Bipartite Matching & Hopcroft–Karp O(E sqrt(V))',
          subtitle: 'Every matching augmenting path corresponds to a unit s–t augmenting path in Dinic’s level graph',
          tag: 'Mechanism · Bipartite Matching',
          fragments: 2,
          takeaway:
            'Modeling bipartite matching as a simple unit-capacity flow network makes Dinic’s blocking-flow phases execute the exact Hopcroft–Karp O(E sqrt(V)) algorithm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BipartiteMatchingReductionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Unit-Flow Reduction &amp; König’s Theorem</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Add super-source <MathFormula tex="s \to L" />, directed bipartite edges{' '}
                      <MathFormula tex="L \to R" />, and <MathFormula tex="R \to t" /> all with capacity{' '}
                      <MathFormula tex="1" />. By the Integrality Theorem, max flow equals maximum matching size{' '}
                      <MathFormula tex="|M^*|" />, and the min <MathFormula tex="s\text{--}t" /> cut yields König’s
                      minimum vertex cover!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Hopcroft–Karp Phase Equivalence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In each phase, <strong>Hopcroft–Karp</strong> runs Breadth-First Search (BFS) to layer
                      alternating unmatched/matched edges and Depth-First Search (DFS) to extract a maximal set of
                      vertex-disjoint shortest augmenting paths—identical to Dinic’s blocking flow in{' '}
                      <MathFormula tex="O(E \sqrt{V})" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why every vertex in <MathFormula tex="L" /> has in-degree 1 (only from <MathFormula tex="s" />)
                and every vertex in <MathFormula tex="R" /> has out-degree 1 (only to <MathFormula tex="t" />): that
                makes the bipartite flow network a <strong>simple</strong> unit-capacity graph, directly triggering
                Even–Tarjan’s <MathFormula tex="O(E \sqrt{V})" /> bound!
              </p>
            </>
          ),
          terms: ['Hopcroft–Karp', 'König Theorem'],
          references: [
            {
              label: 'An n^{5/2} Algorithm for Maximum Matchings in Bipartite Graphs',
              authors: 'Hopcroft, J. E., & Karp, R. M.',
              venue: 'SIAM Journal on Computing, 2(4), pp. 225–231',
              year: 1973,
            },
          ],
        },
        {
          id: 'min-cost-max-flow-johnson',
          title: 'Min-Cost Max-Flow (MCMF) & Johnson Node Potentials pi(v)',
          subtitle: 'Keeping reduced residual edge costs non-negative so O(E log V) Dijkstra replaces O(VE) Bellman–Ford',
          tag: 'Mechanism · Code Walkthrough',
          takeaway:
            'Pushing along negative-cost backward residual edges creates negative edge weights; updating Johnson potentials pi(v) += dist(v) preserves non-negative reduced costs w_pi >= 0 across every Dijkstra pass.',
          visual: (
            <CodeWalkthrough
              title="Min-Cost Max-Flow (MCMF): Successive Shortest Augmenting Paths with Johnson Potentials"
              filename="mcmf_johnson.py"
              language="python"
              code={MCMF_PYTHON_CODE}
              steps={[
                {
                  title: 'Initialize Potentials via Bellman–Ford / SPFA',
                  lines: [1, 2, 3, 4],
                  tag: 'Init O(VE)',
                  explanation:
                    'If initial edges have negative costs (with no negative cycles), one initial Bellman–Ford or Shortest Path Faster Algorithm (SPFA) pass computes shortest distances pi[v]. If all initial costs >= 0, pi starts at all zeros in O(V).',
                },
                {
                  title: 'Run Dijkstra on Non-Negative Reduced Costs',
                  lines: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
                  tag: 'O(E log V)',
                  explanation:
                    'Even though backward residual edges carry cost -e.cost < 0, the reduced weight rc = e.cost + pi[u] - pi[e.to] is guaranteed >= 0 by triangle inequality, making priority-queue Dijkstra valid.',
                },
                {
                  title: 'Update Potentials After Shortest-Path Tree',
                  lines: [21, 22, 23],
                  tag: 'Invariant',
                  explanation:
                    'For any edge (u, v) on the shortest path, dist[v] = dist[u] + w_pi(u, v), so after pi[v] += dist[v], the newly unlocked backward edge (v, u) has reduced cost -w(u,v) + pi[v] - pi[u] = 0 >= 0!',
                },
                {
                  title: 'Augment Bottleneck & Charge True Path Cost',
                  lines: [25, 26, 27, 28, 29, 30, 31, 32],
                  tag: 'Price pi[t]-pi[s]',
                  explanation:
                    'Telescoping reduced costs along any s-t path proves the actual per-unit path cost equals pi[t] - pi[s]. Augmenting the bottleneck add flow yields total cost in O(|f*| * E log V).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how Chapter 5’s Johnson reweighting potentials reappear verbatim inside Min-Cost Max-Flow! Each
                augmentation preserves the invariant that <MathFormula tex="G_f" /> contains no negative-cost cycles,
                guaranteeing optimality of the current flow value at every intermediate step.
              </p>
              <Callout kind="invariant" title="No Negative-Cycle Invariant">
                By complementary slackness, a flow <MathFormula tex="f" /> is minimum-cost for its value{' '}
                <MathFormula tex="|f|" /> if and only if <MathFormula tex="G_f" /> has no negative-cost directed cycle.
                Augmenting strictly along a shortest path preserves this invariant inductively.
              </Callout>
            </>
          ),
          terms: ['Min-Cost Max-Flow', 'Johnson Potentials'],
          references: [
            {
              label: 'Efficient Algorithms for Shortest Paths in Sparse Networks',
              authors: 'Johnson, D. B.',
              venue: 'Journal of the ACM (JACM), 24(1), pp. 1–13',
              year: 1977,
            },
          ],
        },
        {
          id: 'check-push-relabel-and-mcmf',
          title: 'Diagnostic Check: Push–Relabel Height Invariant & Johnson Potentials',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.2.1',
          takeaway:
            'Valid Push–Relabel heights satisfy h(u) <= h(v) + 1 on every residual edge, and Johnson potentials update via pi[v] += dist[v] so backward residual edges remain >= 0.',
          visual: (
            <CheckQuestion
              scenario="In Min-Cost Max-Flow (MCMF), an edge (u -> v) with positive cost +5 just carried flow on the shortest augmenting path, unlocking backward residual edge (v -> u) with cost -5."
              prompt="After updating pi[x] += dist[x] for all reachable vertices, what is the reduced cost rc(v, u) on the new backward edge (v -> u)?"
              options={[
                {
                  id: 'a',
                  label: 'Zero (0), because (u -> v) was tight on the shortest path',
                  detail: 'Reduced costs on reverse shortest-path edges stay non-negative.',
                },
                {
                  id: 'b',
                  label: 'Negative (-5), forcing one Bellman–Ford pass before Dijkstra',
                  detail: 'Backward flow cancellations always re-introduce negative cycles.',
                },
                {
                  id: 'c',
                  label: 'Positive (+10), because reversing an edge doubles its potential',
                  detail: 'Potential differences amplify reverse penalties to discourage loops.',
                },
                {
                  id: 'd',
                  label: 'Unchanged (+5), because Dijkstra ignores backward residual edges',
                  detail: 'Only forward edges are reweighted during potential updates.',
                },
              ]}
              correctId="a"
              explanation="Since (u -> v) lay on the shortest path under prior potentials pi, dist[v] = dist[u] + (w(u,v) + pi[u] - pi[v]). Updating pi'[x] = pi[x] + dist[x] yields pi'[v] - pi'[u] = w(u,v), so the newly created backward edge (v -> u) with true cost -w(u,v) gets reduced cost -w(u,v) + pi'[v] - pi'[u] = 0 >= 0!"
            />
          ),
          notes: (
            <>
              <p>
                Zero reduced cost on the reverse edge means Dijkstra can safely explore flow cancellation paths in
                subsequent iterations without ever encountering negative weights or breaking its greedy priority queue.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-flows-and-dinic-lab',
      number: '6.2.2',
      title: 'Production Flow Modeling, Interactive Dinic Lab & SOTA Frontier',
      depth: 'sota',
      summary:
        'Contrast combinatorial Dinic/HLPP solvers with the O(m^{1+o(1)}) Interior-Point Method breakthrough, model real-world cuts and circulations, and test your intuition in the Step-0 POE Dinic Lab.',
      prerequisites: ['Section 6.1.2 (Dinic’s Blocking Flows)', 'Section 6.2.1 (Push–Relabel & Matching)'],
      terms: ['Almost-Linear Max-Flow', 'Interior-Point Method', 'Project Selection Closure'],
      slides: [
        {
          id: 'sota-almost-linear-max-flow',
          title: 'State of the Art (SOTA): O(E^(1+o(1))) Interior-Point Methods vs. Production Solvers',
          subtitle: 'Bridging Chen–Kyng–Liu–Peng–Probst Gutenberg–Sachdeva theory with production graph cuts',
          tag: 'SOTA · Frontier & Modeling',
          fragments: 2,
          takeaway:
            'While Interior-Point Methods (IPMs) solved Min-Cost Max-Flow in O(E^(1+o(1))) almost-linear time theoretically, Dinic and HLPP with Gap/Global heuristics remain dominant in production.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FlowAlgorithmsLandscapeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The 2022 Almost-Linear Breakthrough</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Chen, Kyng, Liu, Peng, Probst Gutenberg, and Sachdeva (2022) solved both Max-Flow and Min-Cost
                      Flow in <MathFormula tex="O(E^{1+o(1)})" /> time using an{' '}
                      <strong>Interior-Point Method (IPM)</strong> that maintains approximate minimum-ratio residual
                      cycles inside dynamic data structures—bypassing augmenting-path barriers completely.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Production Graph Cuts &amp; Lower Bounds
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In production, combinatorial solvers power Boykov–Kolmogorov vision segmentation (2D/3D grid
                      min-cuts), circulation networks with edge lower bounds{' '}
                      <MathFormula tex="[l, u]" /> via super-source demand balancing, and Project Selection
                      max-weight closure reductions.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why don’t standard libraries like OR-Tools or Boost Graph swap Dinic for <MathFormula tex="O(E^{1+o(1)})" />{' '}
                IPMs? The <MathFormula tex="E^{o(1)}" /> sub-polynomial factor hides massive constant overhead from
                dynamic tree decompositions and <MathFormula tex="\ell_1" />-oblivious routing—making Dinic and HLPP
                faster on practical graphs with millions of edges.
              </p>
              <Callout kind="production" title="Project Selection / Maximum Closure Reduction">
                To maximize profit over tasks with prerequisites (<MathFormula tex="u" /> requires{' '}
                <MathFormula tex="v" />), connect <MathFormula tex="s \to u" /> (cap <MathFormula tex="p_u" /> if{' '}
                <MathFormula tex="p_u &gt; 0" />), <MathFormula tex="u \to t" /> (cap <MathFormula tex="-p_u" /> if{' '}
                <MathFormula tex="p_u &lt; 0" />), and dependency edges <MathFormula tex="u \to v" /> with capacity{' '}
                <MathFormula tex="\infty" />. Maximum profit equals <MathFormula tex="\sum_{p_u &gt; 0} p_u - \text{MinCut}" />.
              </Callout>
            </>
          ),
          terms: ['Almost-Linear Max-Flow', 'Interior-Point Method', 'Project Selection Closure'],
          references: [
            {
              label: 'Maximum Flow and Minimum-Cost Flow in Almost-Linear Time',
              authors: 'Chen, L., Kyng, R., Liu, Y. P., Peng, R., Probst Gutenberg, M., & Sachdeva, S.',
              venue: 'IEEE 63rd Annual Symposium on Foundations of Computer Science (FOCS)',
              year: 2022,
            },
            {
              label: 'An Experimental Comparison of Min-Cut/Max-Flow Algorithms for Energy Minimization in Vision',
              authors: 'Boykov, Y., & Kolmogorov, V.',
              venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI), 26(9), pp. 1124–1137',
              year: 2004,
            },
          ],
        },
        {
          id: 'dinic-max-flow-lab-slide',
          title: 'Interactive Lab: Network Flow & Dinic Level-Graph Analyzer',
          subtitle: 'Predict at Step 0, then trace Ford–Fulkerson traps, Dinic phases, ptr[u] pruning, and Push–Relabel',
          tag: 'Interactive Lab · Max-Flow POE',
          takeaway:
            'BFS shortest-path layering prevents Ford–Fulkerson capacity traps, ptr[u] eliminates dead-end rescans within a phase, and Push–Relabel routes excess strictly downhill via h[u] = h[v] + 1.',
          visual: <DinicMaxFlowLab />,
          notes: (
            <>
              <p>
                Walk through all four presets starting from Step 0 (Predict first, then step forward):
              </p>
              <ol>
                <li>
                  <strong>Ford–Fulkerson Trap:</strong> Watch adversarial Depth-First Search (DFS) ping-pong across the
                  unit bridge <code>u -&gt; v</code> 200 times while Breadth-First Search (BFS) solves it in 2 passes.
                </li>
                <li>
                  <strong>Dinic Blocking Flow:</strong> See same-level edge <code>d -&gt; c</code> stay excluded during
                  Phase 1 (<code>L[t]=3</code>, +14), then unlock Phase 2 (<code>L[t]=4</code>, +5) to reach 19.
                </li>
                <li>
                  <strong>Current-Arc Pruning:</strong> Observe <code>ptr[u]</code> advancing from 0 to 1 once on the
                  dead-end edge <code>u -&gt; x</code> so later arrivals at <code>u</code> skip it in{' '}
                  <MathFormula tex="O(1)" />.
                </li>
                <li>
                  <strong>Push–Relabel Preflow:</strong> Trace local relabeling lifting <code>h[u]</code> to 1 and
                  returning stranded excess at <code>v</code> back to source <code>s</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-flow-selection',
          title: 'Diagnostic Check: Algorithm Selection, Unit Bounds & Min-Cut Duals',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.2.2',
          takeaway:
            'Simple unit-capacity bipartite matching hits O(E sqrt(V)) under Dinic/Hopcroft–Karp, whereas dense general graphs favor HLPP and negative-cost routing requires Johnson potentials.',
          visual: (
            <CheckQuestion
              scenario="A ride-hailing dispatch engine matches 15,000 drivers to 15,000 riders over a sparse compatibility graph (E = 120,000 unweighted edges, max 1 ride per driver/rider) every 2 seconds."
              prompt="Which network flow formulation delivers the tightest practical & worst-case bound—and why?"
              options={[
                {
                  id: 'a',
                  label: 'Ford–Fulkerson DFS over unit edges, taking O(E) time',
                  detail: 'Unit capacities prevent adversarial back-edge ping-pong.',
                },
                {
                  id: 'b',
                  label: 'Edmonds–Karp BFS shortest paths, taking O(V E^2) time',
                  detail: 'Single-path BFS updates avoid level-graph construction.',
                },
                {
                  id: 'c',
                  label: 'Successive Bellman–Ford MCMF, taking O(V^2 E) time',
                  detail: 'Negative backward costs require Bellman–Ford each step.',
                },
                {
                  id: 'd',
                  label: 'Dinic / Hopcroft–Karp unit flow, taking O(E sqrt(V)) time',
                  detail: 'Simple unit phases cap remaining flow at V/k after k steps.',
                },
              ]}
              correctId="d"
              explanation="Reducing unweighted bipartite matching to a simple unit-capacity s-t network gives every non-terminal vertex in-degree 1 (L) or out-degree 1 (R). Each Dinic / Hopcroft–Karp blocking-flow phase runs in O(E) and enforces vertex-disjoint shortest paths, capping the phase count at O(sqrt(V)) for O(E sqrt(V)) total—roughly ~10^7 fast array ops versus >10^14 for O(V E^2) Edmonds–Karp."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option A is false: even on unit graphs, arbitrary Depth-First Search (DFS) augmenting paths
                can take <MathFormula tex="\Theta(V \cdot E)" /> time without Breadth-First Search (BFS) layering.
                With Chapter 6 complete, you can model cuts, matchings, circulations, and minimum-cost routing across
                both combinatorial and optimization frameworks.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
