import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function TriangleInequalityAndNegCycleSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Shortest-path triangle inequality and edge relaxation on valid graphs versus negative-weight cycles making shortest paths undefined"
    >
      <defs>
        <marker id="algo05-tri-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="algo05-tri-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo05-tri-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left Panel: Triangle Inequality & Relaxation */}
      <rect x="10" y="8" width="402" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="30" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Triangle Inequality &amp; RELAX(u, v, w)
      </text>
      <text x="26" y="47" fontSize="9.8" fill="var(--text-muted)">
        True shortest distances satisfy delta(s, v) &lt;= delta(s, u) + w(u, v)
      </text>

      <rect x="30" y="92" width="70" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="65" y="117" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s
      </text>

      <rect x="176" y="64" width="84" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="218" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u (d=5)
      </text>
      <text x="218" y="99" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        prefix
      </text>

      <rect x="310" y="112" width="86" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="353" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        v: 9 -&gt; 7
      </text>
      <text x="353" y="147" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        relaxed!
      </text>

      <path d="M 100 105 Q 138 82, 174 84" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#algo05-tri-acc)" />
      <text x="136" y="77" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        d[u]=5
      </text>

      <line x1="260" y1="88" x2="308" y2="120" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo05-tri-ok)" />
      <text x="294" y="93" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w = +2
      </text>

      <path d="M 100 124 Q 204 162, 308 138" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#algo05-tri-acc)" />
      <text x="205" y="160" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        old d[v] = 9
      </text>

      <rect x="26" y="172" width="370" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="211" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        If d[u] + w(u, v) &lt; d[v]: d[v] = 5 + 2 = 7, pred[v] = u
      </text>

      {/* Right Panel: Negative Cycle Breaks Shortest Path */}
      <rect x="428" y="8" width="402" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="444" y="30" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        B. Negative-Weight Cycle: delta(s, v) = -inf
      </text>
      <text x="444" y="47" fontSize="9.8" fill="var(--text-muted)">
        Looping around a negative cycle reduces path cost without bound
      </text>

      <rect x="446" y="94" width="68" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="480" y="118" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s
      </text>

      <rect x="572" y="68" width="76" height="40" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="610" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x
      </text>

      <rect x="724" y="94" width="84" height="40" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="766" y="118" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        y
      </text>

      <line x1="514" y1="108" x2="570" y2="90" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#algo05-tri-acc)" />
      <text x="540" y="90" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        +3
      </text>

      <path d="M 648 82 Q 690 64, 728 92" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#algo05-tri-bad)" />
      <text x="692" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        +2
      </text>

      <path d="M 724 126 Q 668 158, 616 112" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#algo05-tri-bad)" />
      <text x="674" y="154" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        -5 (cycle sum = -3)
      </text>

      <rect x="444" y="172" width="370" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="629" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Each lap x-&gt;y-&gt;x drops total cost by -3 (no min exists!)
      </text>
    </svg>
  );
}

function DijkstraGreedySettlingSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing why Dijkstra greedy settling holds when all edge weights are non-negative and breaks with a negative edge"
    >
      <defs>
        <marker id="algo05-dij-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="algo05-dij-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Non-Negative Proof */}
      <rect x="10" y="8" width="402" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="30" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        A. w(e) &gt;= 0: Why Min-Unsettled Pop Settles u
      </text>
      <text x="26" y="47" fontSize="9.8" fill="var(--text-muted)">
        Any detour through frontier vertex y costs d[y] + rest &gt;= d[u]
      </text>

      <rect x="28" y="64" width="166" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeDasharray="4 3" />
      <text x="111" y="82" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Settled Set S
      </text>
      <rect x="44" y="96" width="56" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="72" y="118" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s
      </text>

      <rect x="228" y="72" width="128" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="292" y="95" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u (min d[u]=4)
      </text>

      <rect x="228" y="126" width="128" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="292" y="149" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        y (d[y]=5 &gt;= 4)
      </text>

      <line x1="100" y1="108" x2="226" y2="92" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo05-dij-ok)" />
      <line x1="100" y1="122" x2="226" y2="142" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#algo05-dij-ok)" />
      <line x1="292" y1="126" x2="292" y2="112" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="3 3" markerEnd="url(#algo05-dij-ok)" />
      <text x="366" y="121" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        w &gt;= 0
      </text>

      <rect x="26" y="174" width="370" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="211" y="194" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        d[y] &gt;= d[u] and w &gt;= 0 =&gt; detour &gt;= d[u] (safe to lock u!)
      </text>

      {/* Right: Negative Edge Breaks Monotonicity */}
      <rect x="428" y="8" width="402" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="444" y="30" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        B. Single Negative Edge Breaks Settling
      </text>
      <text x="444" y="47" fontSize="9.8" fill="var(--text-muted)">
        y pops after u, yet negative edge y -&gt; u undercuts settled d[u]
      </text>

      <rect x="446" y="96" width="60" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="476" y="119" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s
      </text>

      <rect x="582" y="66" width="116" height="38" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="640" y="89" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A (frozen d=4)
      </text>

      <rect x="582" y="130" width="116" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="640" y="153" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        B (popped d=5)
      </text>

      <rect x="738" y="66" width="76" height="38" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="776" y="89" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T: 6!=4
      </text>

      <line x1="506" y1="106" x2="580" y2="86" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo05-dij-ok)" />
      <text x="542" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        +4
      </text>
      <line x1="506" y1="122" x2="580" y2="146" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo05-dij-ok)" />
      <text x="542" y="148" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        +5
      </text>
      <line x1="640" y1="130" x2="640" y2="106" stroke="var(--danger)" strokeWidth="2.1" markerEnd="url(#algo05-dij-bad)" />
      <text x="676" y="121" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        w = -3
      </text>
      <line x1="698" y1="85" x2="736" y2="85" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#algo05-dij-bad)" />
      <text x="717" y="76" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        +2
      </text>

      <rect x="444" y="174" width="370" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="629" y="194" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        5 + (-3) = 2 &lt; 4, yet A is closed (re-open =&gt; exp. cost)
      </text>
    </svg>
  );
}

function JohnsonPotentialReweightingSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Johnson all-pairs shortest path potential reweighting using virtual source q, Bellman-Ford potentials h(v), and telescoping path sums"
    >
      <defs>
        <marker id="algo05-jhn-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo05-jhn-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="algo05-jhn-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Johnson&apos;s All-Pairs Shortest Paths (APSP): Virtual Source Potentials + Non-Negative Reweighting
      </text>

      {/* Step 1: Virtual Source q */}
      <rect x="26" y="48" width="236" height="122" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="144" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        1. Run Bellman-Ford From q
      </text>
      <rect x="44" y="88" width="52" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="70" y="110" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        q
      </text>
      <rect x="156" y="78" width="88" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="200" y="95" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        u: h(u)=0
      </text>
      <rect x="156" y="118" width="88" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="200" y="135" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        v: h(v)=-3
      </text>
      <line x1="96" y1="100" x2="154" y2="91" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#algo05-jhn-pur)" />
      <line x1="96" y1="112" x2="154" y2="131" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#algo05-jhn-pur)" />
      <text x="125" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        0
      </text>
      <text x="125" y="133" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        0
      </text>
      <text x="144" y="160" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        h(v) = delta(q, v) in O(VE)
      </text>

      {/* Step 2: Reweight edges */}
      <rect x="282" y="48" width="268" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="416" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        2. Reweight: w_hat(u,v) &gt;= 0
      </text>
      <rect x="304" y="88" width="70" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="339" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u (0)
      </text>
      <rect x="458" y="88" width="70" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="493" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        v (-3)
      </text>
      <line x1="374" y1="106" x2="456" y2="106" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo05-jhn-acc)" />
      <text x="415" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        w = -3
      </text>
      <text x="415" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w_hat = -3+0-(-3) = 0
      </text>
      <text x="416" y="156" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        h(v) &lt;= h(u) + w(u,v) =&gt; w_hat &gt;= 0
      </text>

      {/* Step 3: V Dijkstras + Telescope */}
      <rect x="570" y="48" width="244" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="692" y="68" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. V Dijkstras &amp; Recover
      </text>
      <text x="692" y="94" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        w_hat(P) = w(P) + h(s) - h(t)
      </text>
      <text x="692" y="116" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All intermediate h(x) cancel!
      </text>
      <rect x="586" y="128" width="212" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="692" y="146" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        delta(s, t) = d_hat(s, t) - h(s) + h(t)
      </text>

      {/* Bottom Summary */}
      <rect x="26" y="180" width="788" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="199" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sparse APSP Runtime: O(V E + V^2 log V) — beats Floyd-Warshall O(V^3) whenever E = o(V^2 / log V)
      </text>
    </svg>
  );
}

export const singleSourceAndAllPairsTopic: Topic = {
  id: 'single-source-and-all-pairs',
  number: '6.1',
  title: 'Single-Source & All-Pairs Shortest Paths',
  summary:
    'Edge relaxation invariants, unweighted Breadth-First Search (BFS) and 0–1 Double-Ended Queue (Deque) BFS, Dijkstra priority-queue trade-offs, Bellman–Ford negative-cycle detection, Shortest Path Faster Algorithm (SPFA) worst-case pitfalls, and Johnson’s potential reweighting.',
  status: 'ready',
  sections: [
    {
      id: 'relaxation-bfs-zero-one',
      number: '6.1.1',
      title: 'Relaxation Invariants, Breadth-First Search (BFS) & 0–1 Deque BFS',
      depth: 'concept',
      summary:
        'Derive shortest-path optimal substructure and the triangle inequality, then exploit unit or binary edge weights to achieve O(V + E) shortest paths without a heap.',
      prerequisites: ['Chapter 2 (Loop Invariants)', 'Chapter 1 (Adjacency-list graph traversal & BFS)'],
      terms: ['Edge Relaxation', 'Triangle Inequality', '0–1 BFS', 'Double-Ended Queue (Deque)'],
      slides: [
        {
          id: 'triangle-inequality-and-relaxation',
          title: 'Shortest-Path Optimal Substructure & Edge Relaxation',
          subtitle: 'Upper-bound distance estimates, the triangle inequality, and why negative cycles break optimality',
          tag: 'Concept · Relaxation Invariant',
          fragments: 2,
          takeaway:
            'Every shortest-path algorithm maintains upper bounds d[v] >= delta(s, v) and converges via edge relaxations whenever no negative-weight cycle is reachable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TriangleInequalityAndNegCycleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Optimal Substructure &amp; Triangle Inequality</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Any subpath of a shortest path is itself shortest. Across every directed edge{' '}
                      <MathFormula tex="(u, v)" /> of weight <MathFormula tex="w(u, v)" />, true shortest-path distances{' '}
                      <MathFormula tex="\delta(s, \cdot)" /> satisfy <MathFormula tex="\delta(s, v) \le \delta(s, u) + w(u, v)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Upper-Bound &amp; Convergence Invariants
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Initializing <MathFormula tex="d[s] = 0" /> and <MathFormula tex="d[v] = +\infty" /> preserves{' '}
                      <MathFormula tex="d[v] \ge \delta(s, v)" /> after any sequence of relaxations. Once{' '}
                      <MathFormula tex="d[u] = \delta(s, u)" /> along an optimal path, relaxing{' '}
                      <MathFormula tex="(u, v)" /> locks <MathFormula tex="d[v] = \delta(s, v)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that shortest-path algorithms differ only in <em>which order</em> they pick edges to relax. When a
                negative-weight cycle is reachable from <MathFormula tex="s" />, <MathFormula tex="\delta(s, v)" /> is{' '}
                <MathFormula tex="-\infty" /> for vertices reachable from the cycle, so no finite shortest path exists
                unless paths are restricted to be simple (which is Nondeterministic Polynomial-time hard, or NP-hard).
              </p>
            </>
          ),
          terms: ['Edge Relaxation', 'Triangle Inequality'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.), Ch. 22: Single-Source Shortest Paths',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'bfs-and-zero-one-deque',
          title: 'Unweighted BFS & 0–1 Double-Ended Queue (Deque) BFS in O(V + E)',
          subtitle: 'Replacing an O(log V) priority queue with an O(1) front/back deque when edge weights are in {0, 1}',
          tag: 'Concept · Queue-Ordered Relaxation',
          takeaway:
            'When edge weights belong to {0, 1}, pushing 0-weight relaxations to the front and 1-weight relaxations to the back preserves sorted queue order in O(V + E) time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="0–1 Double-Ended Queue (Deque) Breadth-First Search (BFS)"
                filename="zero_one_bfs.c"
                language="c"
                code={`void bfs_zero_one(int n, const EdgeList *adj, int src, int *dist) {
    for (int i = 0; i < n; i++) dist[i] = INF;
    Deque dq = deque_with_capacity(2 * n); // circular ring buffer
    dist[src] = 0;
    deque_push_front(&dq, src);

    while (!deque_empty(&dq)) {
        int u = deque_pop_front(&dq);
        for (int i = 0; i < adj[u].len; i++) {
            int v = adj[u].edges[i].to, w = adj[u].edges[i].weight; // w in {0, 1}
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (w == 0) deque_push_front(&dq, v);
                else        deque_push_back(&dq, v);
            }
        }
    }
}`}
                steps={[
                  {
                    title: '1. Standard Unweighted BFS Is the w = 1 Special Case',
                    lines: [1, 2, 3, 4, 5],
                    tag: 'Baseline',
                    explanation:
                      'When every edge has weight 1, every newly discovered node has distance dist[u] + 1 and goes to the back of a First-In, First-Out (FIFO) queue. Distances in the queue stay monotonically sorted.',
                  },
                  {
                    title: '2. Zero-Weight Edges Stay at the Current Distance Layer',
                    lines: [11, 12, 13],
                    tag: 'Front Push',
                    explanation:
                      'If w == 0, then dist[v] == dist[u]. Pushing v to the front keeps all nodes of distance d ahead of all nodes of distance d + 1 inside the deque.',
                  },
                  {
                    title: '3. Unit-Weight Edges Advance to Layer d + 1',
                    lines: [14],
                    tag: 'Back Push',
                    explanation:
                      'If w == 1, dist[v] == dist[u] + 1, which belongs at the tail of the deque. Every node can improve at most once after its final pop, bounding work to O(V + E).',
                  },
                  {
                    title: '4. Dial’s Bucket Generalization for Small Integer Weights {0..W}',
                    lines: [3, 8],
                    tag: 'Extension',
                    explanation:
                      'For integer weights in {0..W}, replacing the deque with W + 1 circular buckets (Dial’s algorithm) achieves O(V * W + E) time—and Dial’s radix/bucket idea scales to O(E + V log C) with multi-level buckets.',
                  },
                ]}
              />
              <Callout kind="invariant" title="Monotone Deque Invariant (At Most Two Distinct Distances)">
                At every loop iteration of 0–1 Breadth-First Search (BFS), the deque contains vertices ordered by
                non-decreasing <MathFormula tex="d[\cdot]" /> spanning at most two values: <MathFormula tex="k" /> at the
                front and <MathFormula tex="k + 1" /> at the back. Popping the front therefore always yields a globally
                minimum unsettled vertex—matching Dijkstra without a <MathFormula tex="\log V" /> heap!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle implementation detail in line 8: a node <code>v</code> may be pushed to the back (with
                distance <MathFormula tex="k+1" />) and later relaxed via a 0-weight edge to distance{' '}
                <MathFormula tex="k" /> and pushed to the front. Thus <code>v</code> can enter the deque up to twice
                (if only pushed on strict improvement, or skip stale pops via{' '}
                <code>if (popped_d &gt; dist[u]) continue;</code>), so allocate capacity at least <MathFormula tex="2|V|" />{' '}
                or <MathFormula tex="|E|" /> for the ring buffer.
              </p>
            </>
          ),
          terms: ['0–1 BFS', 'Double-Ended Queue (Deque)'],
        },
        {
          id: 'check-zero-one-deque-bfs',
          title: 'Diagnostic Check: 0–1 Deque Breadth-First Search (BFS) Invariant',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.1',
          takeaway:
            'A standard First-In, First-Out (FIFO) queue visits nodes by hop count rather than {0, 1} cost; pushing w = 0 edges to the front restores monotonic distance order.',
          visual: (
            <CheckQuestion
              scenario="A network router models tunnel hops with cost 0 and physical links with cost 1. An engineer replaces a Double-Ended Queue (deque) with a standard First-In, First-Out (FIFO) queue and skips nodes already marked visited on discovery."
              prompt="Why does a standard First-In, First-Out (FIFO) queue with first-discovery visited marking fail on {0, 1} weights?"
              options={[
                {
                  id: 'a',
                  label: 'A FIFO queue runs in O(V^2) time when 0-weight cycles exist',
                  detail: 'Repeatedly relaxing zero-cost edges forces quadratic queue growth.',
                },
                {
                  id: 'b',
                  label: 'A 1-hop path can mark v visited before a longer 0-cost path arrives',
                  detail: 'FIFO orders by hop count instead of keeping d at front and d+1 at back.',
                },
                {
                  id: 'c',
                  label: 'Edge relaxation violates the triangle inequality for w = 0 edges',
                  detail: 'Zero-weight edges break the upper-bound invariant d[v] >= delta(s, v).',
                },
                {
                  id: 'd',
                  label: 'A FIFO queue requires negative-cycle checks on every back push',
                  detail: 'Binary weights cannot guarantee simple paths without Bellman-Ford.',
                },
              ]}
              correctId="b"
              explanation="A standard First-In, First-Out (FIFO) queue orders vertices by edge hop count rather than cumulative weight. A 1-edge path of cost 1 can reach v before a 3-edge path of cost 0 + 0 + 0 = 0, locking a suboptimal distance if v is marked visited on discovery. Pushing w = 0 edges to the front of a deque (and relaxing on strict improvement) keeps all distance-k vertices ahead of distance-(k+1) vertices."
            />
          ),
          notes: (
            <>
              <p>
                Real-world example: minimum wall-breaking / grid maze problems and packet-forwarding graphs with free
                local-loopback edges (<MathFormula tex="w=0" />) vs. metered Wide-Area Network (WAN) links (<MathFormula tex="w=1" />).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dijkstra-and-priority-queues',
      number: '6.1.2',
      title: "Dijkstra's Algorithm & Priority-Queue Trade-Offs",
      depth: 'mechanism',
      summary:
        'Prove why non-negative weights justify greedy permanent settling, compare Binary, d-ary, and Fibonacci heaps, and implement lazy-deletion Dijkstra.',
      prerequisites: ['Section 6.1.1 (Relaxation Invariants)', 'Chapter 2 (Potential Method)'],
      terms: ["Dijkstra's Algorithm", 'd-ary Heap', 'Fibonacci Heap', 'Lazy Deletion'],
      slides: [
        {
          id: 'dijkstra-greedy-invariant-and-neg-trap',
          title: "Dijkstra's Greedy Settling Invariant & The Negative-Edge Trap",
          subtitle: 'Why extracting minimum unsettled d[u] settles delta(s, u) permanently if and only if all weights w >= 0',
          tag: 'Mechanism · Greedy Prefix Settling',
          fragments: 2,
          takeaway:
            'Non-negative weights ensure path costs never decrease along extensions, so the minimum unsettled vertex u cannot be undercut by any remaining frontier path.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DijkstraGreedySettlingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Settled-Set Loop Invariant (w &gt;= 0)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Maintain settled set <MathFormula tex="S" /> where <MathFormula tex="d[x] = \delta(s, x)" /> for
                      all <MathFormula tex="x \in S" />. When popping minimum unsettled <MathFormula tex="u" />, the
                      first vertex <MathFormula tex="y \notin S" /> on any alternative path has{' '}
                      <MathFormula tex="d[y] \ge d[u]" /> and suffix weight <MathFormula tex="\ge 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Re-Opening Breaks Worst-Case Time
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Allowing popped nodes to re-enter the priority queue handles negative edges without cycles, but
                      adversarial chains with exponentially decaying negative shortcuts can force{' '}
                      <MathFormula tex="\Omega(2^{V/2})" /> re-relaxations!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this connects to Chapter 5 (Greedy Algorithms): Dijkstra is a greedy algorithm whose
                irrevocable choice (&ldquo;lock <MathFormula tex="u" /> in <MathFormula tex="S" />&rdquo;) is valid
                precisely because edge weights are non-negative.
              </p>
            </>
          ),
          terms: ["Dijkstra's Algorithm"],
          references: [
            {
              label: 'A note on two problems in connexion with graphs',
              authors: 'Dijkstra, E. W.',
              venue: 'Numerische Mathematik, 1(1), pp. 269–271',
              year: 1959,
            },
          ],
        },
        {
          id: 'dijkstra-heap-tradeoffs',
          title: 'Priority-Queue Trade-Offs: Binary vs. d-ary vs. Fibonacci Heaps',
          subtitle: 'Asymptotic decrease-key bounds versus CPU L1/L2 cache-line locality in real graph engines',
          tag: 'Mechanism · Priority Queues',
          takeaway:
            'While Fibonacci heaps achieve O(E + V log V) asymptotically via amortized potential, cache-compact 4-ary heaps and lazy-deletion binary heaps dominate modern CPUs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Representative Dijkstra Operation Cost on Sparse/Dense Graphs (V = 10^6, E = 8*10^6)"
                defaultScale="linear"
                items={[
                  {
                    label: '4-ary Heap (decrease-key)',
                    sublabel: 'O((E + V*4) log_4 V) — cache-line aligned',
                    value: 14,
                    displayValue: '1.0x (fastest in memory)',
                    tone: 'ok',
                  },
                  {
                    label: 'Lazy Binary Heap (no handles)',
                    sublabel: 'O(E log E) — push duplicates, skip stale pops',
                    value: 17,
                    displayValue: '1.2x (minimal memory)',
                    tone: 'accent',
                  },
                  {
                    label: 'Binary Heap (indexed handle)',
                    sublabel: 'O((V + E) log V) — extra pos[v] indirection',
                    value: 22,
                    displayValue: '1.5x (handle writes)',
                    tone: 'purple',
                  },
                  {
                    label: 'Fibonacci Heap (pointer tree)',
                    sublabel: 'O(E + V log V) amortized — 4 pointers/node',
                    value: 48,
                    displayValue: '3.4x (cache misses)',
                    tone: 'warn',
                  },
                ]}
                footnote="Relative runtime multipliers illustrate cache-locality trade-offs: Fibonacci heaps win asymptotically on dense graphs (E = Theta(V^2)), whereas 4-ary / lazy binary heaps win on sparse road & web graphs."
              />
              <Callout kind="production" title="Why d-ary Heaps (d = 4 or 8) Beat Fibonacci Heaps in Production">
                A <MathFormula tex="d" />-ary heap stores children contiguously in an array: checking{' '}
                <MathFormula tex="d = 4" /> children during sift-down touches one 64-byte Central Processing Unit (CPU)
                cache line while cutting tree height by <MathFormula tex="\log_2 d" /> (halving sift-up{' '}
                <code>decrease-key</code> swaps). Fibonacci heaps maintain <MathFormula tex="O(1)" /> amortized{' '}
                <code>decrease-key</code> via potential <MathFormula tex="\Phi = t + 2m" />, yet suffer pointer chasing
                and 32–48 bytes of metadata per node.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Optimal branching factor balances <MathFormula tex="E" /> sift-ups (cost{' '}
                <MathFormula tex="\log_d V" /> each) against <MathFormula tex="V" /> pop-mins (cost{' '}
                <MathFormula tex="d \log_d V" /> each): setting <MathFormula tex="d = \max(2, \lceil E / V \rceil)" />{' '}
                yields <MathFormula tex="O(E \log_{2 + E/V} V)" /> total time—reaching <MathFormula tex="O(E)" /> when{' '}
                <MathFormula tex="E = \Theta(V^{1+\varepsilon})" /> without any Fibonacci pointers!
              </p>
            </>
          ),
          terms: ['d-ary Heap', 'Fibonacci Heap'],
          references: [
            {
              label: 'Fibonacci heaps and their uses in improved network optimization algorithms',
              authors: 'Fredman, M. L., & Tarjan, R. E.',
              venue: 'Journal of the ACM (JACM), 34(3), pp. 596–615',
              year: 1987,
            },
          ],
        },
        {
          id: 'dijkstra-lazy-deletion-rust',
          title: 'Implementation Pattern: Handle-Free Lazy-Deletion Dijkstra',
          subtitle: 'Eliminating pos[v] handle arrays by pushing duplicate (dist, v) pairs and filtering stale pops',
          tag: 'Mechanism · Lazy Deletion',
          takeaway:
            'Pushing a new (dist, v) entry per improvement and discarding pops with d > dist[u] eliminates decrease-key bookkeeping while staying O(E log V) on sparse graphs.',
          visual: (
            <CodeWalkthrough
              title="Handle-Free Lazy-Deletion Dijkstra in Rust"
              filename="dijkstra.rs"
              language="rust"
              code={`use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn dijkstra(adj: &[Vec<(usize, u64)>], src: usize) -> Vec<u64> {
    let mut dist = vec![u64::MAX; adj.len()];
    let mut pq: BinaryHeap<Reverse<(u64, usize)>> = BinaryHeap::new();
    dist[src] = 0;
    pq.push(Reverse((0, src)));

    while let Some(Reverse((d, u))) = pq.pop() {
        if d > dist[u] {
            continue; // stale entry superseded by an earlier shorter relaxation
        }
        for &(v, w) in &adj[u] {
            let cand = d.saturating_add(w);
            if cand < dist[v] {
                dist[v] = cand;
                pq.push(Reverse((cand, v)));
            }
        }
    }
    dist
}`}
              steps={[
                {
                  title: '1. Min-Heap via Reverse<(u64, usize)>',
                  lines: [1, 6, 8],
                  tag: 'Min-Order',
                  explanation:
                    'Rust’s BinaryHeap is a max-heap; wrapping (dist, vertex) in Reverse orders pops by smallest distance first without extra pointer indirection.',
                },
                {
                  title: '2. Stale-Entry Check Replaces decrease-key',
                  lines: [10, 11, 12],
                  tag: 'Lazy Filter',
                  explanation:
                    'If vertex u was relaxed multiple times before being popped, older larger entries remain in pq. Checking d > dist[u] skips every stale entry in O(1) after pop.',
                },
                {
                  title: '3. Overflow-Safe Relaxation (saturating_add)',
                  lines: [15, 16, 17, 18],
                  tag: 'Correctness',
                  explanation:
                    'Using d.saturating_add(w) guarantees d + w never wraps modulo 2^64 when edges have large weights near u64::MAX.',
                },
                {
                  title: '4. Space & Time Trade-Off: O(E) Heap Size',
                  lines: [18],
                  tag: 'Complexity',
                  explanation:
                    'Since at most one entry is pushed per edge relaxation, heap size is <= E and runtime is O((V + E) log E) = O((V + E) log V) for simple graphs.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Lazy deletion is the standard choice in Rust, C++ (<code>std::priority_queue</code>), and Go when graphs
                are sparse (<MathFormula tex="|E| = O(|V|)" />). Only on very dense graphs or memory-tight embedded
                targets where <MathFormula tex="|E| \gg |V|" /> does an indexed <MathFormula tex="d" />-ary heap pay for
                its extra <code>pos[v]</code> array.
              </p>
            </>
          ),
          terms: ['Lazy Deletion'],
        },
        {
          id: 'check-dijkstra-heaps-and-negatives',
          title: 'Diagnostic Check: Dijkstra Heap Complexity & Negative Edges',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.2',
          takeaway:
            'Choosing d approx E/V optimizes d-ary heap work on dense graphs without Fibonacci pointer overhead, while any negative edge still requires Bellman–Ford.',
          visual: (
            <CheckQuestion
              scenario="A routing engine runs Dijkstra on a dense graph with V = 10,000 vertices and E = 20,000,000 non-negative edges (E/V = 2,000) under tight L1/L2 CPU cache budgets."
              prompt="Which priority-queue strategy gives the strongest asymptotic and cache-friendly balance here?"
              options={[
                {
                  id: 'a',
                  label: 'Indexed d-ary heap with d approx E/V (or 8..32) to cut sift-ups',
                  detail: 'Reduces decrease-key depth to O(log_d V) in a flat contiguous array.',
                },
                {
                  id: 'b',
                  label: 'Unweighted 0–1 deque BFS by splitting edges into unit chains',
                  detail: 'Converts weighted edges into O(V) zero-one hops without a heap.',
                },
                {
                  id: 'c',
                  label: 'Lazy-deletion binary heap pushing up to E duplicate entries',
                  detail: 'Avoids decrease-key swaps while shrinking peak heap memory to O(V).',
                },
                {
                  id: 'd',
                  label: 'Standard Fibonacci heap using O(1) linked-list node pointers',
                  detail: 'Eliminates all cache misses during cascading cuts and sifting.',
                },
              ]}
              correctId="a"
              explanation="When E >> V, decrease-key operations outnumber extract-min operations by E/V = 2,000x. A flat indexed d-ary heap lowers decrease-key height to O(log_d V) while keeping children contiguous in CPU cache lines. Lazy deletion (C) would bloat heap memory to O(E), and Fibonacci heaps (D) incur heavy pointer-chasing cache misses."
            />
          ),
          notes: (
            <>
              <p>
                Note that on ultra-dense graphs with <MathFormula tex="E = \Theta(V^2)" />, even an unweighted{' '}
                <MathFormula tex="O(V^2)" /> array-scan Dijkstra (scanning all <MathFormula tex="V" /> vertices to pick
                the minimum unsettled one) avoids heap overhead entirely and runs in <MathFormula tex="O(V^2)" /> time!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bellman-ford-spfa-johnson',
      number: '6.1.3',
      title: "Bellman–Ford, SPFA Pitfalls & Johnson's Potential Reweighting",
      depth: 'internals',
      summary:
        'Handle negative edge weights and detect negative cycles via Bellman–Ford, dissect Shortest Path Faster Algorithm (SPFA) worst-case bottlenecks, and derive Johnson’s All-Pairs Shortest Paths (APSP) reweighting.',
      prerequisites: ['Section 6.1.1 (Triangle Inequality)', 'Section 6.1.2 (Dijkstra)'],
      terms: [
        'Bellman–Ford Algorithm',
        'Shortest Path Faster Algorithm (SPFA)',
        "Johnson's Algorithm",
        'All-Pairs Shortest Paths (APSP)',
      ],
      slides: [
        {
          id: 'bellman-ford-derivation',
          title: 'Bellman–Ford Convergence & Negative-Cycle Witness',
          subtitle: 'Proving |V| - 1 global relaxation passes suffice—and why pass |V| detects negative cycles',
          tag: 'Internals · Negative Weights',
          takeaway:
            'After k full passes over all E edges, every shortest path using at most k edges is settled; any improvement on pass |V| proves a reachable negative cycle.',
          visual: (
            <Derivation
              title="Bellman–Ford Path-Length Induction & Negative-Cycle Detection"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Base Case (Pass 0): 0-Edge Paths',
                  tex: 'd^{(0)}[s] = 0 = \\delta_0(s, s), \\qquad d^{(0)}[v] = +\\infty \\text{ for } v \\neq s',
                  note: 'Initially, every path of at most 0 edges has exact shortest-path upper bound.',
                },
                {
                  label: 'Inductive Step (Pass k): Paths of <= k Edges',
                  tex: 'P = (v_0 \\to \\dots \\to v_{k-1} \\to v_k) \\implies d^{(k)}[v_k] \\le d^{(k-1)}[v_{k-1}] + w(v_{k-1}, v_k) = \\delta(s, v_k)',
                  note: 'Because pass k relaxes every edge in E, any optimal path of <= k edges extends a settled (k-1)-edge prefix.',
                },
                {
                  label: 'Simple Path Bound (|V| - 1 Passes)',
                  tex: '\\text{No negative cycle} \\implies \\text{shortest path has } \\le |V| - 1 \\text{ edges} \\implies d^{(|V|-1)}[v] = \\delta(s, v)',
                  note: 'Total runtime is O(V * E). Stopping early if a pass makes zero updates preserves correctness.',
                },
                {
                  label: 'Pass |V| Negative-Cycle Witness',
                  tex: '\\exists (u, v) \\in E : d^{(|V|-1)}[u] + w(u, v) < d^{(|V|-1)}[v] \\iff \\text{reachable negative cycle exists}',
                  note: 'By the Pigeonhole Principle, a path improving at |V| edges repeats at least one vertex, forming a cycle of strictly negative total weight.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                To recover the actual negative cycle rather than just a boolean flag: on pass <MathFormula tex="|V|" />,
                grab any updated vertex <MathFormula tex="v" />, walk backward via <code>pred[]</code>{' '}
                <MathFormula tex="|V|" /> times so you are guaranteed to land inside the cycle, and trace{' '}
                <code>pred[]</code> until the vertex repeats.
              </p>
            </>
          ),
          terms: ['Bellman–Ford Algorithm'],
          references: [
            {
              label: 'On a routing problem',
              authors: 'Bellman, R.',
              venue: 'Quarterly of Applied Mathematics, 16(1), pp. 87–90',
              year: 1958,
            },
            {
              label: 'Network Flow Theory',
              authors: 'Ford, L. R., Jr.',
              venue: 'RAND Corporation Report P-923',
              year: 1956,
            },
          ],
        },
        {
          id: 'spfa-state-trace-and-pitfalls',
          title: 'Shortest Path Faster Algorithm (SPFA) & Adversarial Worst-Case Traps',
          subtitle: 'Queue-based Moore–Bellman–Ford speedups vs. Theta(VE) grid/lollipop blowups',
          tag: 'Internals · Queue Relaxation & Pitfalls',
          fragments: 2,
          takeaway:
            'Shortest Path Faster Algorithm (SPFA) accelerates sparse random graphs by queueing only updated vertices, yet remains Theta(VE) against adversarial chains and grids.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Shortest Path Faster Algorithm (SPFA) Re-Queueing & Negative-Cycle Count Trace"
                columns={['State Field', 'Snapshot', 'Transition']}
                steps={[
                  {
                    label: 'Init (s=0)',
                    summary: 'Queue starts with source 0; relax_cnt tracks how many times each vertex relaxes.',
                    state: {
                      'queue': '[0]',
                      'dist[0..3]': '[0, inf, inf, inf]',
                      'in_queue': '{0}',
                      'relax_cnt[0..3]': '[0, 0, 0, 0]',
                    },
                  },
                  {
                    label: 'Pop 0 -> Push 1, 2',
                    summary: 'Edges 0->1 (+4) and 0->2 (+2) enqueue nodes 1 and 2.',
                    state: {
                      'queue': '[1, 2]',
                      'dist[0..3]': '[0, 4, 2, inf]',
                      'in_queue': '{1, 2}',
                      'relax_cnt[0..3]': '[0, 1, 1, 0]',
                    },
                  },
                  {
                    label: 'Pop 1, Pop 2 (2->1 w=-1)',
                    summary: 'Node 2 relaxes 2->1 (-1), improving dist[1] from 4 to 1 and re-queueing node 1!',
                    status: 'fault',
                    state: {
                      'queue': '[1]',
                      'dist[0..3]': '[0, 1, 2, inf]',
                      'in_queue': '{1}',
                      'relax_cnt[0..3]': '[0, 2, 1, 0]',
                    },
                  },
                  {
                    label: 'Pop 1 -> Settle 3 (1->3 w=+3)',
                    summary: 'Re-queued node 1 propagates improved distance 1 + 3 = 4 to node 3 (instead of stale 7).',
                    status: 'ok',
                    state: {
                      'queue': '[]',
                      'dist[0..3]': '[0, 1, 2, 4]',
                      'in_queue': '{}',
                      'relax_cnt[0..3]': '[0, 2, 1, 1]',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Small Label First (SLF) &amp; Large Label Last (LLL)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Moore (1959) / Shortest Path Faster Algorithm (SPFA) averages <MathFormula tex="O(kE)" /> on random
                      graphs; <strong>Small Label First (SLF)</strong> pushes to front if{' '}
                      <MathFormula tex="d[v] &lt; d[\text{front}]" /> and <strong>Large Label Last (LLL)</strong>{' '}
                      rotates elements above queue mean to the back.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Production Routers Avoid Unbounded SPFA
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Adversarial grid graphs, backward-chain shortcuts, or missing cycle counters (
                      <code>relax_cnt[v] &gt;= V</code>) trigger <MathFormula tex="\Theta(VE)" /> queue thrashing. Use
                      Dijkstra whenever weights are non-negative or Johnson-reweighted.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>in_queue[v]</code> is essential: without preventing duplicate entries in the queue,
                redundant updates explode memory. Even with <code>in_queue[v]</code>, grid graphs cause cascading
                wavefronts that re-enqueue downstream vertices <MathFormula tex="\Omega(V)" /> times.
              </p>
            </>
          ),
          terms: ['Shortest Path Faster Algorithm (SPFA)'],
          references: [
            {
              label: 'The shortest path through a maze',
              authors: 'Moore, E. F.',
              venue: 'Proc. International Symposium on the Theory of Switching, Harvard University Press, pp. 285–292',
              year: 1959,
            },
          ],
        },
        {
          id: 'johnsons-all-pairs-reweighting',
          title: "Johnson's All-Pairs Shortest Paths (APSP) via Potential Reweighting",
          subtitle: 'Turning negative weights non-negative once in O(VE), then running V independent Dijkstras',
          tag: 'Internals · Potential Reweighting',
          takeaway:
            'By setting vertex potential h(v) = delta(q, v) from a virtual zero-edge source q, reweighted edges w_hat = w + h(u) - h(v) are >= 0 and preserve every shortest path.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <JohnsonPotentialReweightingSvg />
              <Callout kind="invariant" title="Telescoping Path Weight Invariance">
                For any path <MathFormula tex="P = (v_0 \to v_1 \to \dots \to v_k)" />, summing reweighted edges yields{' '}
                <MathFormula tex="\hat{w}(P) = \sum_{i=1}^k \bigl(w(v_{i-1}, v_i) + h(v_{i-1}) - h(v_i)\bigr) = w(P) + h(v_0) - h(v_k)" />
                . Because <MathFormula tex="h(v_0) - h(v_k)" /> depends only on the endpoints, minimizing{' '}
                <MathFormula tex="\hat{w}(P)" /> minimizes <MathFormula tex="w(P)" />—and the triangle inequality on{' '}
                <MathFormula tex="q" /> guarantees <MathFormula tex="\hat{w}(u, v) \ge 0" />!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Johnson&apos;s algorithm echoes Chapter 2&apos;s Potential Method (<MathFormula tex="\Phi" />
                ): adding a potential difference <MathFormula tex="h(u) - h(v)" /> shifts individual edge costs into a
                non-negative regime while telescoping cleanly across whole paths. On sparse graphs with negative edges
                (such as currency-arbitrage / difference-constraint systems), Johnson&apos;s{' '}
                <MathFormula tex="O(VE + V^2 \log V)" /> beats Floyd–Warshall&apos;s <MathFormula tex="O(V^3)" />{' '}
                handily.
              </p>
            </>
          ),
          terms: ["Johnson's Algorithm", 'All-Pairs Shortest Paths (APSP)'],
          references: [
            {
              label: 'Efficient algorithms for shortest paths in sparse networks',
              authors: 'Johnson, D. B.',
              venue: 'Journal of the ACM (JACM), 24(1), pp. 1–13',
              year: 1977,
            },
          ],
        },
        {
          id: 'check-bellman-spfa-johnson',
          title: 'Diagnostic Check: Bellman–Ford, SPFA & Johnson Reweighting',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 6.1.3',
          takeaway:
            'Johnson’s reweighting w_hat = w + h(u) - h(v) ensures non-negativity via the triangle inequality while telescoping to preserve shortest paths across endpoints.',
          visual: (
            <CheckQuestion
              scenario="A sparse directed graph (V = 5,000, E = 20,000) contains negative edge weights but no negative cycles. An engineer computes h(v) from virtual source q using Bellman–Ford, then tries reweighting as w_hat(u, v) = w(u, v) + h(v) - h(u) (with signs flipped)."
              prompt="What happens if the engineer accidentally flips the potential sign to w_hat(u, v) = w(u, v) + h(v) - h(u)?"
              options={[
                {
                  id: 'a',
                  label: 'Potentials fail to telescope, changing which s-to-t path is shortest',
                  detail: 'Intermediate h(x) terms double instead of canceling along paths.',
                },
                {
                  id: 'b',
                  label: 'Bellman-Ford still succeeds, but Floyd-Warshall becomes faster',
                  detail: 'Sign flipping increases edge density from sparse O(E) to O(V^2).',
                },
                {
                  id: 'c',
                  label: 'Potentials still telescope, yet negative edges can remain negative',
                  detail: 'Triangle inequality gives h(u)+w >= h(v), not h(v)+w >= h(u), breaking Dijkstra.',
                },
                {
                  id: 'd',
                  label: 'Virtual source q must connect into v with weight -1 instead of 0',
                  detail: 'Negative initial weights offset the reversed potential sign cleanly.',
                },
              ]}
              correctId="c"
              explanation="With the flipped sign w_hat(u, v) = w(u, v) + h(v) - h(u), consecutive terms still telescope to w(P) - h(s) + h(t). However, Bellman–Ford's triangle inequality guarantees h(v) <= h(u) + w(u, v), which makes w(u, v) + h(u) - h(v) >= 0—NOT w(u, v) + h(v) - h(u) >= 0! Negative reweighted edges remain, breaking Dijkstra."
            />
          ),
          notes: (
            <>
              <p>
                Notice how Option A is a clever distractor: telescoping still works for <em>any</em> node potential with
                opposite signs (<MathFormula tex="+h(v) - h(u)" /> telescopes to <MathFormula tex="h(t) - h(s)" />),
                which is why checking the inequality direction <MathFormula tex="h(v) \le h(u) + w(u,v)" /> is the
                crucial sanity check!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
