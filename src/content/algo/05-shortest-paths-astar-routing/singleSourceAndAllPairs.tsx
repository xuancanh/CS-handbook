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

function FourIntersectionMapSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="A 4-intersection city map showing home s, park a, market b, and library t with travel times in minutes and a shorter detour s to b to t"
    >
      <defs>
        <marker id="algo05-map-norm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
        <marker id="algo05-map-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Fastest Route on a 4-Intersection Map (Edge Weights = Travel Time in Minutes)
      </text>
      <text x="26" y="47" fontSize="9.8" fill="var(--text-muted)">
        Fewer roads does not always mean faster: s -&gt; a -&gt; t takes 11 min, while s -&gt; b -&gt; t takes only 7 min
      </text>

      {/* Direct upper path s -> a -> t (11 min) */}
      <line x1="150" y1="100" x2="342" y2="78" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#algo05-map-norm)" />
      <rect x="218" y="68" width="60" height="19" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="248" y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        w = 6m
      </text>

      <line x1="482" y1="78" x2="674" y2="100" stroke="var(--border-strong)" strokeWidth="1.8" markerEnd="url(#algo05-map-norm)" />
      <rect x="548" y="68" width="60" height="19" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="578" y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        w = 5m
      </text>

      {/* Cross street b -> a (2 min) */}
      <line x1="412" y1="126" x2="412" y2="102" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#algo05-map-norm)" />
      <rect x="424" y="105" width="56" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="452" y="117.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        w = 2m
      </text>

      {/* Faster lower path s -> b -> t (7 min) */}
      <line x1="150" y1="124" x2="342" y2="146" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#algo05-map-ok)" />
      <rect x="218" y="138" width="60" height="19" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="248" y="151" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w = 3m
      </text>

      <line x1="482" y1="146" x2="674" y2="124" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#algo05-map-ok)" />
      <rect x="548" y="138" width="60" height="19" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="578" y="151" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w = 4m
      </text>

      {/* Nodes */}
      <rect x="34" y="88" width="114" height="46" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="91" y="107" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s · Home
      </text>
      <text x="91" y="123" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        d=0, prev=none
      </text>

      <rect x="344" y="54" width="136" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="412" y="73" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a · Park
      </text>
      <text x="412" y="89" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        d: 6 -&gt; 5, prev=b
      </text>

      <rect x="344" y="126" width="136" height="46" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="412" y="145" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        b · Market
      </text>
      <text x="412" y="161" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        d=3, prev=s
      </text>

      <rect x="676" y="88" width="130" height="46" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="741" y="107" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        t · Library
      </text>
      <text x="741" y="123" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        d=7, prev=b
      </text>

      {/* Bottom Summary */}
      <rect x="26" y="178" width="788" height="24" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="194" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Relaxing edge (b, a): d[b] + w(b, a) = 3 + 2 = 5 &lt; d[a] = 6  =&gt;  update d[a] = 5, prev[a] = b
      </text>
    </svg>
  );
}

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
      <text x="26" y="30" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Triangle Inequality &amp; RELAX(u, v, w)
      </text>
      <text x="26" y="47" fontSize="9.6" fill="var(--text-muted)">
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
      <text x="211" y="194" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        If d[u] + w(u, v) &lt; d[v]: d[v] = 5 + 2 = 7, prev[v] = u
      </text>

      {/* Right Panel: Negative Cycle Breaks Shortest Path */}
      <rect x="428" y="8" width="402" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="444" y="30" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        B. Negative-Weight Cycle: delta(s, v) = -inf
      </text>
      <text x="444" y="47" fontSize="9.6" fill="var(--text-muted)">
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
      <text x="629" y="194" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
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
      <text x="26" y="30" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        A. w(e) &gt;= 0: Why Min-Unsettled Pop Settles u
      </text>
      <text x="26" y="47" fontSize="9.6" fill="var(--text-muted)">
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
      <text x="292" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u (min d[u]=4)
      </text>

      <rect x="228" y="126" width="128" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="292" y="149" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        y (d[y]=5 &gt;= 4)
      </text>

      <line x1="100" y1="108" x2="226" y2="92" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo05-dij-ok)" />
      <line x1="100" y1="122" x2="226" y2="142" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#algo05-dij-ok)" />
      <line x1="292" y1="126" x2="292" y2="112" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="3 3" markerEnd="url(#algo05-dij-ok)" />
      <text x="382" y="121" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        w &gt;= 0
      </text>

      <rect x="26" y="174" width="370" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="211" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        d[y] &gt;= d[u] and w &gt;= 0 =&gt; detour &gt;= d[u] (safe to lock u!)
      </text>

      {/* Right: Negative Edge Breaks Monotonicity */}
      <rect x="428" y="8" width="402" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="444" y="30" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        B. Single Negative Edge Breaks Settling
      </text>
      <text x="444" y="47" fontSize="9.6" fill="var(--text-muted)">
        y pops after u, yet negative edge y -&gt; u undercuts settled d[u]
      </text>

      <rect x="446" y="96" width="58" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="475" y="119" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s
      </text>

      <rect x="576" y="66" width="120" height="38" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="636" y="89" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A (frozen d=4)
      </text>

      <rect x="576" y="130" width="120" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="636" y="153" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B (popped d=5)
      </text>

      <rect x="734" y="66" width="80" height="38" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="774" y="89" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T: 6!=4
      </text>

      <line x1="504" y1="106" x2="574" y2="86" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo05-dij-ok)" />
      <text x="539" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        +4
      </text>
      <line x1="504" y1="122" x2="574" y2="146" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo05-dij-ok)" />
      <text x="539" y="148" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        +5
      </text>
      <line x1="636" y1="130" x2="636" y2="106" stroke="var(--danger)" strokeWidth="2.1" markerEnd="url(#algo05-dij-bad)" />
      <text x="676" y="121" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        w = -3
      </text>
      <line x1="696" y1="85" x2="732" y2="85" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#algo05-dij-bad)" />
      <text x="714" y="76" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        +2
      </text>

      <rect x="444" y="174" width="370" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="629" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        5 + (-3) = 2 &lt; 4, yet A is closed (re-open =&gt; exp. cost)
      </text>
    </svg>
  );
}

function JohnsonPotentialReweightingSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Johnson all-pairs shortest path potential reweighting using virtual source q, Bellman-Ford potentials h(v), and telescoping path sums"
    >
      <defs>
        <marker id="algo05-jhn-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo05-jhn-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="algo05-jhn-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Johnson&apos;s All-Pairs Shortest Paths (APSP): Virtual Source Potentials + Non-Negative Reweighting
      </text>

      {/* Step 1: Virtual Source q (width 228: x=24..252) */}
      <rect x="24" y="48" width="228" height="126" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="138" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        1. Run Bellman-Ford From q
      </text>
      <rect x="38" y="92" width="46" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="61" y="113" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        q
      </text>
      <rect x="142" y="78" width="96" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="190" y="94" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        u: h(u) = 0
      </text>
      <rect x="142" y="122" width="96" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="190" y="138" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        v: h(v) = -3
      </text>
      <line x1="84" y1="103" x2="140" y2="90" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#algo05-jhn-pur)" />
      <line x1="84" y1="115" x2="140" y2="133" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#algo05-jhn-pur)" />
      <line x1="190" y1="102" x2="190" y2="120" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#algo05-jhn-bad)" />
      <text x="112" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        0
      </text>
      <text x="112" y="135" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        0
      </text>
      <text x="208" y="114" textAnchor="start" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        -3
      </text>
      <text x="138" y="164" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        h(v) = delta(q, v) in O(VE)
      </text>

      {/* Step 2: Reweight edges (width 244: x=268..512) */}
      <rect x="268" y="48" width="244" height="126" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="390" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        2. Reweight: w_hat(u, v) &gt;= 0
      </text>
      <rect x="284" y="92" width="66" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="317" y="113" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u (0)
      </text>
      <rect x="430" y="92" width="66" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="463" y="113" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        v (-3)
      </text>
      <line x1="350" y1="109" x2="428" y2="109" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo05-jhn-acc)" />
      <text x="389" y="99" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        w = -3
      </text>
      <text x="389" y="141" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w_hat = -3 + 0 - (-3) = 0
      </text>
      <text x="390" y="164" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        h(v) &lt;= h(u) + w =&gt; w_hat &gt;= 0
      </text>

      {/* Step 3: V Dijkstras + Telescope (width 288: x=528..816) */}
      <rect x="528" y="48" width="288" height="126" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="672" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        3. V Dijkstras &amp; Recover True Cost
      </text>
      <text x="672" y="94" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        w_hat(P) = w(P) + h(s) - h(t)
      </text>
      <text x="672" y="114" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All intermediate h(x) terms cancel!
      </text>
      <rect x="544" y="128" width="256" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="672" y="148" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        delta(s, t) = d_hat(s, t) - h(s) + h(t)
      </text>

      {/* Bottom Summary */}
      <rect x="24" y="186" width="792" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="205" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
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
        'Start from a 4-intersection map to define distance estimates and edge relaxation, derive the triangle inequality, then exploit unit or {0, 1} edge weights to achieve O(V + E) shortest paths without a heap.',
      prerequisites: ['Chapter 2 (Loop Invariants)', 'Chapter 1 (Adjacency-list graph traversal & BFS)'],
      terms: ['Edge Relaxation', 'Triangle Inequality', '0–1 BFS', 'Double-Ended Queue (Deque)'],
      slides: [
        {
          id: 'shortest-path-problem-and-vocabulary',
          title: 'The Shortest-Path Problem: A 4-Intersection Map Primer',
          subtitle: 'Plain-English vocabulary before proofs: edge weight w(u, v), best distance d[v], predecessor prev[v], and relaxation',
          tag: 'Primer · Core Vocabulary',
          takeaway:
            'Every shortest-path algorithm maintains a best-known distance d[v] and predecessor prev[v] for each node, repeatedly testing whether a road (u, v) offers a faster route.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FourIntersectionMapSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.6rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Edge Weight &amp; Distance Estimate</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Edge weight</strong> <MathFormula tex="w(u, v)" /> is the cost of crossing directed road{' '}
                    <MathFormula tex="u \to v" /> (minutes, dollars, or hops). <strong>Distance</strong>{' '}
                    <MathFormula tex="d[v]" /> stores the shortest travel time discovered so far from start{' '}
                    <MathFormula tex="s" /> to <MathFormula tex="v" /> (initialized to <MathFormula tex="\infty" />).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Predecessor &amp; Relaxation Step</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Predecessor</strong> <MathFormula tex="\text{prev}[v]" /> remembers the intersection right
                    before <MathFormula tex="v" /> so you can reconstruct the winning route backward.{' '}
                    <strong>Relaxation</strong> tests <MathFormula tex="d[u] + w(u, v) &lt; d[v]" />; if true, it
                    tightens <MathFormula tex="d[v]" /> and sets <MathFormula tex="\text{prev}[v] = u" />.
                  </p>
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title">Double-Ended Queue (Deque) for 0–1 Weights</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  When every edge costs either <strong>0</strong> (a free tunnel) or <strong>1</strong> (a regular road),
                  a <strong>deque</strong>—a queue that supports <MathFormula tex="O(1)" /> pushes at both its front and
                  its back—lets us keep cheaper nodes at the front without paying for a sorting heap.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                On the four-intersection map above, counting blocks makes both routes from home (
                <MathFormula tex="s" />) to the library (<MathFormula tex="t" />) tie at two hops—yet the lower route
                through the market saves four minutes because edge weights measure travel time, not hop count. Even
                better, cutting north from the market reaches the park in 5 minutes, beating the direct 6-minute road.
              </p>
              <p>
                Every algorithm in this chapter tracks two arrays: best-known distance <MathFormula tex="d[v]" /> and
                predecessor breadcrumb <MathFormula tex="\text{prev}[v]" />. Checking{' '}
                <MathFormula tex="d[u] + w(u, v) &lt; d[v]" /> is <strong>edge relaxation</strong>—tightening our best
                estimate whenever a detour beats it. Add an <MathFormula tex="O(1)" /> deque for binary 0/1 weights, and
                we have all the vocabulary needed to formalize the triangle inequality next.
              </p>
            </>
          ),
          terms: ['Edge Relaxation', 'Double-Ended Queue (Deque)'],
        },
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
                Panel A captures the single rule underlying every algorithm in this chapter: the{' '}
                <strong>triangle inequality</strong>. Let <MathFormula tex="\delta(s, v)" /> denote the true shortest
                distance from <MathFormula tex="s" /> to <MathFormula tex="v" />. Walking along a shortest path to{' '}
                <MathFormula tex="u" /> and then taking edge <MathFormula tex="(u, v)" /> is one valid route to{' '}
                <MathFormula tex="v" />, so the true optimum cannot possibly be worse than{' '}
                <MathFormula tex="\delta(s, u) + w(u, v)" />. Because we start with <MathFormula tex="d[s] = 0" /> and
                every other vertex at <MathFormula tex="+\infty" />, each relaxation only lowers an estimate to the
                length of a real path, preserving the upper-bound invariant <MathFormula tex="d[v] \ge \delta(s, v)" />.
              </p>
              <p>
                Panel B shows the one situation where no finite minimum exists at all. In the loop{' '}
                <MathFormula tex="x \to y \to x" />, traveling forward costs <MathFormula tex="+2" /> and returning
                costs <MathFormula tex="-5" />, so every lap subtracts 3 from the total cost. If a negative-weight cycle
                is reachable from <MathFormula tex="s" />, walking around it repeatedly drives{' '}
                <MathFormula tex="\delta(s, v)" /> to <MathFormula tex="-\infty" />. That is why every shortest-path
                algorithm differs mainly in the <em>order</em> it picks edges to relax—and whether it expects negative
                weights. When weights are restricted to <MathFormula tex="\{0, 1\}" />, a remarkably fast ordering
                emerges without any heap.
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
                Think of why standard Breadth-First Search (BFS) works on unweighted graphs: when every edge costs 1,
                popping a vertex at distance <MathFormula tex="k" /> only ever discovers neighbors at distance{' '}
                <MathFormula tex="k + 1" />, so appending them to the back of a normal queue keeps the entire queue
                sorted by distance automatically. Allowing weight-0 edges threatens that order only slightly—a neighbor
                reached over a free edge stays at distance <MathFormula tex="k" />, not <MathFormula tex="k + 1" />.
              </p>
              <p>
                Look at lines 13–14 in the C walkthrough: pushing <MathFormula tex="w = 0" /> relaxations to the{' '}
                <em>front</em> and <MathFormula tex="w = 1" /> relaxations to the <em>back</em> restores sorted order in{' '}
                <MathFormula tex="O(1)" /> time, so the deque holds at most two distance levels at any instant. One
                practical detail to watch: a node <code>v</code> may be pushed to the back with distance{' '}
                <MathFormula tex="k + 1" /> and later improved over a 0-weight edge to distance <MathFormula tex="k" />{' '}
                and pushed to the front. Sizing the ring buffer to <MathFormula tex="2|V|" /> (or skipping stale pops)
                keeps the algorithm strictly linear at <MathFormula tex="O(V + E)" />. Let us check your intuition with a
                quick diagnostic question next.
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
                Pause and compare two ways of reaching the same vertex <code>v</code>: a single direct link with cost 1
                versus a chain of free tunnel hops with total cost 0. Ask yourself which path a plain FIFO queue notices
                first, and what goes wrong if <code>v</code> is locked on first sight.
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
        'Build greedy settling intuition on a tiny weighted map, prove why non-negative weights justify permanent settling, compare Binary, d-ary, and Fibonacci heaps, and implement lazy-deletion Dijkstra.',
      prerequisites: ['Section 6.1.1 (Relaxation Invariants)', 'Chapter 2 (Potential Method)'],
      terms: ["Dijkstra's Algorithm", 'd-ary Heap', 'Fibonacci Heap', 'Lazy Deletion'],
      slides: [
        {
          id: 'dijkstra-greedy-intuition',
          title: "Dijkstra's Core Idea: Expanding Ripples of Known-Best Distance",
          subtitle: 'Popping the closest unsettled node, relaxing its outgoing edges, and tracking settled set S',
          tag: 'Primer · Greedy Settling',
          takeaway:
            'When edge weights are arbitrary non-negative numbers, a priority queue replaces the 0–1 deque so we always settle the globally closest unvisited node next.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Tiny 4-Node Trace (s->b: 3, s->a: 6, b->a: 2, b->t: 4, a->t: 1)"
                columns={['Step', 'Popped u', 'State Snapshot']}
                steps={[
                  {
                    label: '0. Initialize',
                    summary: 'Start at s with d[s] = 0; every other node starts at infinity. Settled set S is empty.',
                    state: {
                      'Settled S': '{}',
                      'Min-Heap PQ': '[(0, s)]',
                      'd[s, b, a, t]': '[0, inf, inf, inf]',
                    },
                  },
                  {
                    label: '1. Pop s (d=0)',
                    summary: 'Lock s in S. Relax s->b (3) and s->a (6) into the priority queue.',
                    state: {
                      'Settled S': '{s}',
                      'Min-Heap PQ': '[(3, b), (6, a)]',
                      'd[s, b, a, t]': '[0, 3, 6, inf]',
                    },
                  },
                  {
                    label: '2. Pop b (d=3)',
                    summary: 'b is closest unsettled node, so lock b. Relax b->a (3+2=5 < 6!) and b->t (3+4=7).',
                    status: 'ok',
                    state: {
                      'Settled S': '{s, b}',
                      'Min-Heap PQ': '[(5, a), (7, t)]',
                      'd[s, b, a, t]': '[0, 3, 5, 7]',
                    },
                  },
                  {
                    label: '3. Pop a (d=5)',
                    summary: 'Lock a. Relax a->t (5+1=6 < 7!), shrinking t from 7 down to optimal 6.',
                    status: 'ok',
                    state: {
                      'Settled S': '{s, b, a}',
                      'Min-Heap PQ': '[(6, t)]',
                      'd[s, b, a, t]': '[0, 3, 5, 6]',
                    },
                  },
                ]}
              />
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title">Why a Priority Queue Replaces the Deque</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  With 0–1 weights, distances fell into at most two buckets so a deque stayed sorted in{' '}
                  <MathFormula tex="O(1)" />. With general non-negative weights (like 1, 2, 3, 6 above), newly discovered
                  distances can arrive in any order—so we store frontier pairs <MathFormula tex="(d[v], v)" /> in a{' '}
                  <strong>min-priority queue (min-heap)</strong> that always hands back the smallest{' '}
                  <MathFormula tex="d[u]" /> next.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the trace row by row before looking at any proof. At step 1, standing at{' '}
                <MathFormula tex="s" />, we learn that <MathFormula tex="b" /> is 3 minutes away and{' '}
                <MathFormula tex="a" /> is 6 minutes away. Notice that we do <em>not</em> lock{' '}
                <MathFormula tex="a" /> yet—we only lock <MathFormula tex="b" />, the closest unsettled node on the
                frontier. That patience pays off immediately at step 2: from <MathFormula tex="b" />, the shortcut{' '}
                <MathFormula tex="b \to a" /> reaches <MathFormula tex="a" /> in <MathFormula tex="3 + 2 = 5" /> minutes,
                beating the direct 6-minute road.
              </p>
              <p>
                At step 3, <MathFormula tex="a" /> is now the smallest entry in the priority queue at 5, so we lock{' '}
                <MathFormula tex="a" /> and discover <MathFormula tex="a \to t" /> for a total of 6 minutes—beating the
                7-minute route through <MathFormula tex="b" />. Imagine water pouring out from <MathFormula tex="s" />{' '}
                at constant speed: whichever intersection the rising ripple touches first is guaranteed to be reached by
                the shortest path, as long as no road can teleport you backward in time. Next, let us prove that rule
                rigorously—and see the exact counterexample when a negative weight sneaks in.
              </p>
            </>
          ),
          terms: ["Dijkstra's Algorithm"],
        },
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
                Panel A turns our rising-water intuition into a proof by contradiction. Suppose every vertex in settled
                set <MathFormula tex="S" /> holds its true shortest distance. When Dijkstra pops the minimum unsettled
                vertex <MathFormula tex="u" />, any rival path must leave <MathFormula tex="S" /> at some frontier
                vertex <MathFormula tex="y" /> with <MathFormula tex="d[y] \ge d[u]" />. Because all remaining edges are
                non-negative, that detour can never beat <MathFormula tex="d[u]" />.
              </p>
              <p>
                Panel B shows how a single negative edge breaks this guarantee: <code>A</code> locks at{' '}
                <code>d = 4</code> before <code>B</code> pops at <code>d = 5</code> and reveals{' '}
                <code>B -&gt; A (-3)</code> giving total cost <code>2</code>, leaving target <code>T</code> stuck at{' '}
                <code>6</code> instead of <code>4</code>. Simply re-opening locked nodes risks exponential blowup on
                adversarial chains. With non-negative weights, however, Dijkstra is airtight—so performance depends on
                the priority queue we choose next.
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
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.55rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Binary Heap (d = 2)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    2 children per node in a flat array. Height <MathFormula tex="\log_2 V" />. Simple, compact, and
                    runs in <MathFormula tex="O((V + E)\log V)" />.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    d-ary Heap (d = 4 or 8)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <MathFormula tex="d" /> contiguous children fit one 64-byte cache line. Shorter tree cuts{' '}
                    <code>decrease-key</code> swaps by <MathFormula tex="\log_2 d" />; best speed in RAM.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Fibonacci Heap</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Linked pointer trees give <MathFormula tex="O(1)" /> amortized <code>decrease-key</code> and{' '}
                    <MathFormula tex="O(E + V\log V)" /> theory—but heavy cache misses in practice.
                  </p>
                </div>
              </div>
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
                During Dijkstra, the priority queue handles two very different workloads: up to <MathFormula tex="V" />{' '}
                <code>pop-min</code> operations and up to <MathFormula tex="E" /> key reductions (whenever an edge
                relaxation improves a neighbor already inside the frontier). Because real graphs usually have more edges
                than vertices, optimizing key reductions pays off disproportionately. A textbook binary heap has height{' '}
                <MathFormula tex="\log_2 V" />, whereas widening each parent to 4 contiguous children cuts the tree
                height in half while keeping all 4 children inside a single 64-byte CPU cache line during sift-down.
              </p>
              <p>
                That hardware symmetry explains the chart: even though a Fibonacci heap wins on paper at{' '}
                <MathFormula tex="O(E + V \log V)" /> via Chapter 2&apos;s potential method, chasing four heap pointers
                per node destroys cache locality and runs more than 3x slower on a million-node road graph. Balancing{' '}
                <MathFormula tex="E" /> sift-ups (<MathFormula tex="\log_d V" />) against <MathFormula tex="V" />{' '}
                pop-mins (<MathFormula tex="d \log_d V" />) gives the optimal branching factor{' '}
                <MathFormula tex="d = \max(2, \lceil E/V \rceil)" />. Next, let us see how most engineers avoid writing
                decrease-key handles altogether.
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
                Standard libraries in Rust, C++, and Go do not expose an indexed <code>decrease-key</code> method
                because updating a vertex&apos;s priority in place forces you to maintain a separate <code>pos[v]</code>{' '}
                array synchronized on every heap swap. <strong>Lazy deletion</strong> sidesteps that bookkeeping
                completely: whenever relaxation discovers a shorter path to <code>v</code>, you simply push the new
                smaller pair <code>(cand, v)</code> and leave the older, larger copy sitting harmlessly inside the heap.
              </p>
              <p>
                Line 11 is the entire trick that keeps correctness intact: because the min-heap hands back the smallest
                copy of <code>u</code> first, every older copy popped later satisfies <code>d &gt; dist[u]</code> and
                gets discarded immediately. On sparse graphs where <MathFormula tex="|E| = O(|V|)" />, the heap holds
                only a small multiple of <MathFormula tex="|V|" /> elements and the code is both shorter and often
                faster than an indexed binary heap. Only on ultra-dense graphs where duplicate pushes bloat memory does
                an indexed <MathFormula tex="d" />-ary heap earn back its complexity.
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
                Notice the extreme ratio <MathFormula tex="E/V = 2{,}000" />: key reductions vastly outnumber{' '}
                <code>pop-min</code> calls, and CPU cache locality matters. Weigh both asymptotic height and memory
                footprint before choosing among the four structures.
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
        'See how repeated full passes solve negative edges on a tiny graph, prove Bellman–Ford convergence and negative-cycle detection, dissect SPFA worst-case traps, and derive Johnson’s All-Pairs Shortest Paths (APSP) reweighting.',
      prerequisites: ['Section 6.1.1 (Triangle Inequality)', 'Section 6.1.2 (Dijkstra)'],
      terms: [
        'Bellman–Ford Algorithm',
        'Shortest Path Faster Algorithm (SPFA)',
        "Johnson's Algorithm",
        'All-Pairs Shortest Paths (APSP)',
      ],
      slides: [
        {
          id: 'bellman-ford-plain-english-and-cycle',
          title: 'Handling Negative Edges: Why Repeated Full Passes Work',
          subtitle: 'Plain-English preview of Bellman–Ford, negative-cycle detection, and Johnson’s vertex potential h(v)',
          tag: 'Primer · Negative Weights',
          takeaway:
            'Because negative edges forbid locking any vertex early, Bellman–Ford relaxes every edge |V| - 1 times so even the longest possible simple path settles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Bellman–Ford on the Negative-Edge Trap (S->A: +4, S->B: +5, B->A: -3, A->T: +2)"
                columns={['Pass', 'Edges Checked', 'Distances']}
                steps={[
                  {
                    label: 'Pass 0 (Init)',
                    summary: 'Only S is reachable in 0 edges; every other vertex starts at infinity.',
                    state: {
                      'd[S, A, B, T]': '[0, inf, inf, inf]',
                      'changed?': 'initial',
                    },
                  },
                  {
                    label: 'Pass 1 (<= 1 edge)',
                    summary: 'Relaxing all 4 edges in order S->A, S->B, B->A, A->T fixes A=2 right away (or by Pass 2 in worst order).',
                    state: {
                      'd[S, A, B, T]': '[0, 2, 5, 4]',
                      'changed?': 'yes (A: 4->2, T: 4)',
                    },
                  },
                  {
                    label: 'Pass 2 (Worst order)',
                    summary: 'Even if edges were ordered backward (A->T, B->A, S->B, S->A), pass 2 propagates S->B->A and pass 3 reaches T=4.',
                    status: 'ok',
                    state: {
                      'd[S, A, B, T]': '[0, 2, 5, 4]',
                      'changed?': 'no (early stop!)',
                    },
                  },
                  {
                    label: 'Pass |V| Check',
                    summary: 'If any edge can STILL relax on pass |V| (= 4), a reachable negative cycle must exist!',
                    status: 'ok',
                    state: {
                      'd[S, A, B, T]': '[0, 2, 5, 4]',
                      'negative cycle?': 'none (valid)',
                    },
                  },
                ]}
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.6rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Negative-Cycle Detection &amp; SPFA</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A <strong>negative-weight cycle</strong> lets you loop forever to shrink cost. Checking one extra pass
                    catches it cleanly. <strong>SPFA</strong> speeds up Bellman–Ford on random graphs by queueing only
                    vertices whose <MathFormula tex="d[v]" /> just improved.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Johnson&apos;s Vertex Potential h(v)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    To run fast Dijkstra on <em>all pairs</em> despite negative edges, Johnson assigns each vertex a
                    height offset <MathFormula tex="h(v)" /> computed by one Bellman–Ford pass—shifting every edge
                    weight to <MathFormula tex="\ge 0" /> while keeping the same winning paths.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Back in Section 6.1.2, Dijkstra failed on <code>S -&gt; B -&gt; A -&gt; T</code> because it locked{' '}
                <code>A</code> at <code>4</code> before seeing the negative edge <code>B -&gt; A (-3)</code>.
                Bellman–Ford fixes that problem with stubborn simplicity: it <em>never</em> locks any vertex early.
                Instead, it sweeps through every edge in the graph and runs relaxation over and over.
              </p>
              <p>
                Notice why edge order determines how fast information travels: if you happen to relax edges in forward
                order, <code>S -&gt; B -&gt; A -&gt; T</code> settles in a single pass; in the worst reversed order, a
                3-edge shortest path advances by just one edge per pass, needing 3 full passes. For a graph with{' '}
                <MathFormula tex="|V|" /> vertices and no negative cycles, no shortest path needs more than{' '}
                <MathFormula tex="|V| - 1" /> edges—so <MathFormula tex="|V| - 1" /> passes always finish the job. On the
                next slide, let us turn that concrete observation into a tight inductive proof.
              </p>
            </>
          ),
          terms: ['Bellman–Ford Algorithm'],
        },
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
                This induction runs on <em>hop count</em> <MathFormula tex="k" />, not distance: after pass{' '}
                <MathFormula tex="k" />, every shortest path using at most <MathFormula tex="k" /> edges is settled
                regardless of edge order, because relaxing all edges extends every optimal <MathFormula tex="(k-1)" />
                -edge prefix by one more hop.
              </p>
              <p>
                Without negative cycles, no shortest path repeats a vertex, so <MathFormula tex="|V| - 1" /> passes
                always finish. If any edge still relaxes on pass <MathFormula tex="|V|" />, a path gained lower cost by
                revisiting a vertex—proving a reachable negative cycle. To extract that exact cycle, walk backward via{' '}
                <code>prev[]</code> <MathFormula tex="|V|" /> times from the updated vertex and trace until a node
                repeats. Next, we try skipping idle edges with a queue in SPFA.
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
                Plain Bellman–Ford wastes effort relaxing edges whose starting vertex <code>u</code> did not change
                since the previous pass. Moore&apos;s queue optimization—widely known as{' '}
                <strong>Shortest Path Faster Algorithm (SPFA)</strong>—keeps a plain FIFO queue containing only vertices
                whose distance just improved, guarded by an <code>in_queue[]</code> boolean array so no vertex sits in
                the queue twice at once.
              </p>
              <p>
                Watch the trace at step 3: vertex <code>1</code> was already popped at distance 4, then node{' '}
                <code>2</code> arrived with edge <code>2 -&gt; 1 (-1)</code>, dropping <code>dist[1]</code> to 1 and
                re-queueing node <code>1</code> so it can propagate the improvement to node <code>3</code>. On random
                sparse graphs this feels blazingly fast, which tempts engineers to replace Dijkstra with SPFA. Do not
                fall for that trap on untrusted inputs: carefully crafted grid graphs and backward chains cause waves
                of re-queueing that degrade straight back to <MathFormula tex="\Theta(VE)" />. Counting relaxations per
                node catches negative cycles via <code>relax_cnt[v] &gt;= V</code>, and when we need{' '}
                <em>all-pairs</em> distances, Johnson&apos;s trick avoids running SPFA or Bellman–Ford more than once.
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
                Suppose you need shortest paths between <em>every</em> pair of vertices on a sparse graph with negative
                edges (for example, arbitrage checks or difference constraints). Running Bellman–Ford{' '}
                <MathFormula tex="V" /> times would cost <MathFormula tex="O(V^2 E)" />, and Floyd–Warshall takes{' '}
                <MathFormula tex="O(V^3)" />. Johnson&apos;s insight is to pay for negative edges just{' '}
                <strong>once</strong>: add a pretend source <MathFormula tex="q" /> with a zero-weight edge to every
                node, then run Bellman–Ford from <MathFormula tex="q" /> to compute each node&apos;s potential{' '}
                <MathFormula tex="h(v) = \delta(q, v)" />. In Step 1 of the diagram, the dashed edge{' '}
                <code>u -&gt; v (-3)</code> is why <code>h(v)</code> drops to <code>-3</code> while{' '}
                <code>h(u)</code> stays <code>0</code>.
              </p>
              <p>
                Step 2 shifts every edge weight to <MathFormula tex="\hat{w}(u, v) = w(u, v) + h(u) - h(v)" />. Because
                the triangle inequality guarantees <MathFormula tex="h(v) \le h(u) + w(u, v)" />, every reweighted edge
                is guaranteed to be non-negative—for our example edge, <MathFormula tex="-3 + 0 - (-3) = 0" />. Even
                better, along any path from <MathFormula tex="s" /> to <MathFormula tex="t" />, every intermediate{' '}
                <MathFormula tex="-h(x) + h(x)" /> cancels out (telescopes), leaving only{' '}
                <MathFormula tex="+h(s) - h(t)" />. We can therefore run fast Dijkstra from every source and subtract{' '}
                <MathFormula tex="h(s) - h(t)" /> at the end to recover exact original distances in{' '}
                <MathFormula tex="O(VE + V^2 \log V)" /> time.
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
                Check the two separate jobs of potential reweighting: (1) do intermediate terms cancel along a path, and
                (2) does Bellman–Ford&apos;s triangle inequality guarantee every new edge weight is non-negative? Test
                both properties with our example edge <code>u(0) -&gt; v(-3)</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
