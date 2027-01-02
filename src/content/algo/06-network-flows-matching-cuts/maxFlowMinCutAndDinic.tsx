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

function WaterPipesPrimerSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Everyday 4-node water pipe network from pumping station s to reservoir t illustrating flow, pipe capacity, and a bottleneck cut"
    >
      <defs>
        <marker id="algo06-wp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo06-wp-full" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
        Everyday Analogy: Pumping Maximum Water from Station s to Reservoir t
      </text>
      <text x="814" y="31" textAnchor="end" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Delivered = 9 gal/s (Cut = 9)
      </text>

      {/* Bottleneck Cut Line */}
      <line x1="504" y1="44" x2="504" y2="190" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="6 4" />
      <rect x="432" y="44" width="144" height="20" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="504" y="57.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        s-t Cut (cap 4+5=9)
      </text>

      {/* Pipes */}
      <line x1="168" y1="106" x2="310" y2="78" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#algo06-wp-arr)" />
      <line x1="168" y1="128" x2="310" y2="162" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#algo06-wp-full)" />
      <line x1="428" y1="78" x2="626" y2="108" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#algo06-wp-full)" />
      <line x1="428" y1="162" x2="626" y2="128" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#algo06-wp-full)" />

      {/* Pipe Labels */}
      {[
        { x: 238, y: 72, txt: '4 of 6 gal/s', w: 98, tone: 'accent' },
        { x: 238, y: 164, txt: '5 of 5 full', w: 96, tone: 'ok' },
        { x: 584, y: 80, txt: '4 of 4 full', w: 94, tone: 'ok' },
        { x: 584, y: 164, txt: '5 of 5 full', w: 94, tone: 'ok' },
      ].map((p) => (
        <g key={`${p.x}-${p.y}`}>
          <rect
            x={p.x - p.w / 2}
            y={p.y - 11}
            width={p.w}
            height="20"
            rx="5"
            fill="var(--bg-subtle)"
            stroke={`var(--${p.tone})`}
            strokeWidth="1.2"
          />
          <text
            x={p.x}
            y={p.y + 3}
            textAnchor="middle"
            fontSize="9.3"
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
        { title: 'Source s', sub: 'pumps 9 gal/s', x: 108, y: 118, tone: 'accent' },
        { title: 'Junction A', sub: '4 in = 4 out', x: 372, y: 78, tone: 'purple' },
        { title: 'Junction B', sub: '5 in = 5 out', x: 372, y: 162, tone: 'purple' },
        { title: 'Sink t', sub: 'receives 9 gal/s', x: 696, y: 118, tone: 'ok' },
      ].map((n) => (
        <g key={n.title}>
          <rect
            x={n.x - 62}
            y={n.y - 24}
            width="124"
            height="48"
            rx="8"
            fill={`var(--${n.tone}-soft)`}
            stroke={`var(--${n.tone})`}
            strokeWidth="1.8"
          />
          <text x={n.x} y={n.y - 3} textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.title}
          </text>
          <text x={n.x} y={n.y + 13} textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.sub}
          </text>
        </g>
      ))}

      <text x="420" y="209" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Even though s-&gt;A has 2 gal/s spare room, the red cut across A-&gt;t (4) and B-&gt;t (5) caps total delivery at 9 gal/s.
      </text>
    </svg>
  );
}

function FlowNetworkAxiomsSvg() {
  return (
    <svg
      viewBox="0 0 840 234"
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
        height="218"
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
      <line x1="150" y1="106" x2="286" y2="76" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo06-fn-sat)" />
      <line x1="150" y1="128" x2="286" y2="164" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo06-fn-arr)" />
      <line x1="346" y1="98" x2="346" y2="142" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo06-fn-arr)" />
      <line x1="404" y1="76" x2="538" y2="106" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo06-fn-arr)" />
      <line x1="404" y1="168" x2="538" y2="128" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo06-fn-sat)" />

      {/* Edge Pills */}
      {[
        { x: 218, y: 72, txt: '10/10 (sat)', w: 94, tone: 'ok' },
        { x: 218, y: 166, txt: '5/8', w: 58, tone: 'accent' },
        { x: 392, y: 120, txt: '4/6', w: 58, tone: 'accent' },
        { x: 472, y: 72, txt: '6/9', w: 58, tone: 'accent' },
        { x: 472, y: 168, txt: '9/9 (sat)', w: 88, tone: 'ok' },
      ].map((p) => (
        <g key={p.txt}>
          <rect
            x={p.x - p.w / 2}
            y={p.y - 10}
            width={p.w}
            height="19"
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
        { id: 's', sub: 'out = 15', x: 92, y: 118, w: 112, tone: 'accent' },
        { id: 'u', sub: '10 in = 4+6 out', x: 346, y: 74, w: 116, tone: 'purple' },
        { id: 'v', sub: '5+4 in = 9 out', x: 346, y: 168, w: 116, tone: 'purple' },
        { id: 't', sub: 'in = 15', x: 596, y: 118, w: 112, tone: 'ok' },
      ].map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - n.w / 2}
            y={n.y - 23}
            width={n.w}
            height="46"
            rx="8"
            fill={`var(--${n.tone}-soft)`}
            stroke={`var(--${n.tone})`}
            strokeWidth="1.8"
          />
          <text x={n.x} y={n.y - 3} textAnchor="middle" fontSize="11.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            node {n.id}
          </text>
          <text x={n.x} y={n.y + 13} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.sub}
          </text>
        </g>
      ))}

      {/* Right Summary Box */}
      <rect x="668" y="54" width="146" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="682" y="76" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Three Flow Axioms
      </text>
      <text x="682" y="98" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. 0 &lt;= f(e) &lt;= c(e)
      </text>
      <text x="682" y="118" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Sum_in = Sum_out
      </text>
      <text x="682" y="135" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        for all v != s, t
      </text>
      <text x="682" y="158" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. |f| = Sum f(s, v)
      </text>

      <text x="420" y="211" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Conservation guarantees flow never vanishes inside V \ &#123;s, t&#125;: total flow leaving s equals total flow entering t.
      </text>
    </svg>
  );
}

function ResidualUndoSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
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

      <rect x="10" y="8" width="820" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Why Residual Back-Edges (f(u,v) &gt; 0 =&gt; c_f(v,u) = f(u,v)) Are Essential
      </text>

      {/* Left: Greedy Without Undo */}
      <rect x="24" y="44" width="386" height="160" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="40" y="65" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Greedy Forward-Only (No Undo) -&gt; Stuck at |f| = 1
      </text>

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
      <text x="217" y="191" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        Commits s-&gt;u-&gt;v-&gt;t (1/1); s-&gt;v &amp; u-&gt;t stay stranded!
      </text>

      {/* Right: Residual Back-Edge Undo */}
      <rect x="430" y="44" width="386" height="160" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="446" y="65" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Residual Graph G_f Uses v -&gt; u Undo -&gt; Reaches |f| = 2
      </text>

      {[
        { id: 's', x: 470, y: 122 },
        { id: 'u', x: 604, y: 86 },
        { id: 'v', x: 604, y: 158 },
        { id: 't', x: 774, y: 122 },
      ].map((n) => (
        <g key={`R-${n.id}`}>
          <rect x={n.x - 20} y={n.y - 16} width="40" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}
      <line x1="490" y1="130" x2="580" y2="154" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#algo06-res-ok)" />
      <line x1="604" y1="142" x2="604" y2="106" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="4 2" markerEnd="url(#algo06-res-back)" />
      <line x1="624" y1="90" x2="750" y2="114" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#algo06-res-ok)" />
      <rect x="624" y="113" width="116" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="682" y="127" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        v-&gt;u undo (1)
      </text>
      <text x="623" y="191" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Push s-&gt;v-&gt;u-&gt;t (+1): cancels u-&gt;v, unlocks flow 2!
      </text>
    </svg>
  );
}

function DinicIntuitionSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dinic level graph layering showing L=0 source s, L=1 nodes a and b, L=2 nodes c and d, L=3 sink t, and a same-level edge d to c paused until Phase 2"
    >
      <defs>
        <marker id="algo06-di-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo06-di-skip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Dinic Phase 1 Level Graph (L[v] = L[u] + 1): Forward-Only Stripes Eliminate Cycles
      </text>

      {/* Level Stripes */}
      {[
        { lbl: 'Level 0', x: 52, w: 120 },
        { lbl: 'Level 1', x: 226, w: 140 },
        { lbl: 'Level 2', x: 430, w: 140 },
        { lbl: 'Level 3', x: 642, w: 136 },
      ].map((s) => (
        <g key={s.lbl}>
          <rect x={s.x} y="44" width={s.w} height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="4 3" />
          <text x={s.x + s.w / 2} y="60" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {s.lbl}
          </text>
        </g>
      ))}

      {/* Allowed Level Edges */}
      <line x1="146" y1="114" x2="262" y2="92" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#algo06-di-ok)" />
      <line x1="146" y1="130" x2="262" y2="156" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#algo06-di-ok)" />
      <line x1="330" y1="90" x2="466" y2="90" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#algo06-di-ok)" />
      <line x1="330" y1="96" x2="466" y2="154" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo06-di-ok)" />
      <line x1="330" y1="158" x2="466" y2="158" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#algo06-di-ok)" />
      <line x1="534" y1="92" x2="676" y2="114" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#algo06-di-ok)" />
      <line x1="534" y1="156" x2="676" y2="130" stroke="var(--accent)" strokeWidth="2.1" markerEnd="url(#algo06-di-ok)" />

      {/* Same-level edge skipped in Phase 1 */}
      <line x1="500" y1="140" x2="500" y2="110" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#algo06-di-skip)" />
      <rect x="514" y="114" width="128" height="20" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.1" />
      <text x="578" y="128" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        d-&gt;c: wait Phase 2
      </text>

      {/* Edge Cap Pills */}
      {[
        { x: 202, y: 84, txt: 'cap 10' },
        { x: 202, y: 158, txt: 'cap 10' },
        { x: 398, y: 74, txt: 'cap 4' },
        { x: 398, y: 176, txt: 'cap 9' },
        { x: 604, y: 82, txt: 'cap 10' },
        { x: 604, y: 162, txt: 'cap 10' },
      ].map((p) => (
        <g key={`${p.x}-${p.y}`}>
          <rect x={p.x - 32} y={p.y - 9} width="64" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
          <text x={p.x} y={p.y + 3} textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {p.txt}
          </text>
        </g>
      ))}

      {/* Nodes */}
      {[
        { id: 's', x: 112, y: 122, tone: 'accent' },
        { id: 'a', x: 296, y: 90, tone: 'purple' },
        { id: 'b', x: 296, y: 158, tone: 'purple' },
        { id: 'c', x: 500, y: 90, tone: 'purple' },
        { id: 'd', x: 500, y: 158, tone: 'purple' },
        { id: 't', x: 710, y: 122, tone: 'ok' },
      ].map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - 32}
            y={n.y - 18}
            width="64"
            height="36"
            rx="7"
            fill={`var(--${n.tone}-soft)`}
            stroke={`var(--${n.tone})`}
            strokeWidth="1.7"
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}

      <text x="420" y="213" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Phase 1 pushes +14 along L=0-&gt;1-&gt;2-&gt;3 paths; only after no 3-hop path remains does Phase 2 unlock d-&gt;c at L[t]=4.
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
  number: '7.1',
  title: 'Flow Conservation, Max-Flow Min-Cut & Dinic’s Algorithm',
  summary:
    'Formalize s–t flow networks and residual back-edges, prove Ford–Fulkerson Max-Flow Min-Cut duality, eliminate capacity-dependent loops with Edmonds–Karp O(V E^2), and accelerate to Dinic blocking flows in O(V^2 E) and O(E sqrt(V)) on unit networks.',
  status: 'ready',
  sections: [
    {
      id: 'flow-conservation-and-duality',
      number: '7.1.1',
      title: 'Flow Networks, Residual Graphs & Max-Flow Min-Cut Duality',
      depth: 'concept',
      summary:
        'Start from a plain-English pipe-network model, formalize Kirchhoff conservation and residual undo edges, and prove strong duality between maximum s–t flow and minimum s–t cut.',
      prerequisites: ['Chapter 6 (algo-05-shortest-paths): Directed graphs and Breadth-First Search (BFS)'],
      terms: ['Residual Graph', 'Augmenting Path', 'Max-Flow Min-Cut Theorem'],
      slides: [
        {
          id: 'flow-water-pipes-primer',
          title: 'First Principles: Pumping Water Through a Pipe Network',
          subtitle: 'Plain-English vocabulary before equations: capacity, flow, undo edges, and bottlenecks',
          tag: 'Primer · Everyday Analogy',
          fragments: 2,
          takeaway:
            'Every network-flow algorithm simply looks for a pipe route with spare room (an augmenting path) until a bottleneck cut completely separates source s from sink t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <WaterPipesPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Core Pipe Vocabulary</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Source s</strong> supplies water; <strong>sink t</strong> receives it. Each one-way
                      pipe has a <strong>capacity c(u, v)</strong> (max gallons/sec) and a current{' '}
                      <strong>flow f(u, v)</strong> (gallons/sec actually sent). At every middle junction,{' '}
                      <strong>conservation</strong> says water cannot pile up or vanish: inflow must equal outflow.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Undo Edges, Paths &amp; Bottleneck Cuts
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>residual graph</strong> tracks spare room left in each pipe <em>plus</em> a reverse
                      &ldquo;undo&rdquo; edge letting us take back water we sent earlier. An{' '}
                      <strong>augmenting path</strong> is any route from s to t with room left in that residual map.
                      An <strong>s–t cut</strong> splits the network so s and t sit on opposite sides; its capacity is
                      the sum of pipes crossing from s&rsquo;s side to t&rsquo;s side.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a city water engineer wants to pump as many gallons per second as possible from a pumping
                station <em>s</em> to a reservoir <em>t</em> through a web of one-way pipes. Unlike Chapter 6, where we
                cared about finding one fastest path for a single packet, here we want maximum combined throughput
                across all pipes running at the same time.
              </p>
              <p>
                Look at the four-node network above. Pipe <em>s → A</em> can carry 6 gal/s, yet only 4 gal/s flow
                through it because <em>A → t</em> tops out at 4 gal/s. Meanwhile, the lower route sends 5 gal/s, giving
                a total delivery of 9 gal/s. The dashed red line slices across <em>A → t</em> and <em>B → t</em>,
                showing why no clever routing can beat 9 gal/s: every drop entering <em>t</em> must cross those two full
                pipes.
              </p>
              <p>
                Keep the six plain-English terms in the two panels below close at hand. In the next slide, we translate
                this exact pipe intuition into the three crisp mathematical axioms that govern every flow algorithm in
                this chapter.
              </p>
            </>
          ),
          terms: ['Flow Conservation', 's-t Cut', 'Residual Graph', 'Augmenting Path'],
        },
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
                Translating our water-pipe analogy into algebra gives the three rules summarized on the right side of
                the diagram. Every pipe respects its capacity ceiling, every intermediate junction obeys Kirchhoff
                conservation (just like electric current in a circuit), and the value of the flow{' '}
                <MathFormula tex="|f|" /> is simply the total rate leaving source <MathFormula tex="s" />.
              </p>
              <p>
                Trace the numbers in the graph to see conservation in action. Source <MathFormula tex="s" /> emits 10
                units toward <MathFormula tex="u" /> and 5 units toward <MathFormula tex="v" />, totaling 15. Junction{' '}
                <MathFormula tex="u" /> receives 10 and immediately splits them into 4 along the middle pipe{' '}
                <MathFormula tex="u \to v" /> and 6 toward <MathFormula tex="t" />. Junction <MathFormula tex="v" />{' '}
                combines its 5 direct units with the 4 from <MathFormula tex="u" /> and delivers all 9 to{' '}
                <MathFormula tex="t" />. No water appears or disappears anywhere in between, so{' '}
                <MathFormula tex="t" /> receives exactly 6 + 9 = 15.
              </p>
              <p>
                Notice why this immediately bounds the best possible flow: draw any dividing line separating{' '}
                <MathFormula tex="s" /> from <MathFormula tex="t" />, and every unit of flow must cross from{' '}
                <MathFormula tex="S" /> to <MathFormula tex="T" />. Next, we discover the clever &ldquo;undo&rdquo;
                mechanism that lets a greedy algorithm revise early routing choices so it actually achieves that upper
                bound.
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
                A natural first instinct for maximizing flow is purely greedy: pick any path with spare room from{' '}
                <MathFormula tex="s" /> to <MathFormula tex="t" />, push as much as possible, and repeat. Panel A on
                the left shows why that fails on even a tiny four-node diamond where every pipe has capacity 1. If the
                first path happens to zig-zag down the middle bridge <MathFormula tex="s \to u \to v \to t" />, it
                consumes the only route out of <MathFormula tex="s \to u" /> and the only route into{' '}
                <MathFormula tex="v \to t" />. Both <MathFormula tex="s \to v" /> and <MathFormula tex="u \to t" />{' '}
                sit completely unused, leaving us stuck at flow 1 when the true answer is 2.
              </p>
              <p>
                Panel B fixes this without throwing away previous work. Whenever we send 1 unit along{' '}
                <MathFormula tex="u \to v" />, the residual graph creates a dashed amber reverse edge{' '}
                <MathFormula tex="v \to u" /> with capacity 1. Think of it not as pumping water backward, but as an
                &ldquo;undo coupon&rdquo;: sending 1 unit along <MathFormula tex="s \to v \to u \to t" /> cancels the
                middle assignment so <MathFormula tex="s \to u" /> feeds <MathFormula tex="u \to t" /> directly and{' '}
                <MathFormula tex="s \to v" /> feeds <MathFormula tex="v \to t" /> directly, doubling total flow to 2.
              </p>
              <p>
                This undo mechanism raises a deeper question: once no augmenting path remains anywhere in{' '}
                <MathFormula tex="G_f" />, can we be 100% certain we didn&rsquo;t miss a cleverer arrangement? The next
                slide proves the answer is always yes.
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
                Walk through the four proof steps slowly, revealing each step only after you see why the previous one
                forces it. Step 1 establishes <em>weak duality</em>: no matter how clever your routing is, you can never
                push more water than the narrowest wall separating <MathFormula tex="s" /> from <MathFormula tex="t" />.
                That means if we ever produce a flow and a cut whose numbers match exactly, both must be optimal at
                once.
              </p>
              <p>
                Steps 2 through 4 construct that matching cut automatically when the algorithm stops. Run one Breadth-First
                Search (BFS) from <MathFormula tex="s" /> inside the residual graph <MathFormula tex="G_f" /> and put
                every reachable vertex in <MathFormula tex="S" />. Any edge leaving <MathFormula tex="S" /> into{' '}
                <MathFormula tex="T" /> must be completely full—otherwise BFS would have stepped across it. Any edge
                pointing back from <MathFormula tex="T" /> into <MathFormula tex="S" /> must carry zero flow—otherwise
                its residual undo edge would have pulled that node into <MathFormula tex="S" />.
              </p>
              <p>
                That gives us a practical bonus too: finding a minimum cut takes only one extra{' '}
                <MathFormula tex="O(V + E)" /> BFS after max-flow finishes. Test your grasp of the direction of those
                cut edges on the next slide before we look at fast algorithms.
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
          tag: 'Retrieval Check · Section 7.1.1',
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
                Pause and trace which direction BFS can walk in <MathFormula tex="G_f" /> starting from{' '}
                <MathFormula tex="a \in S" /> and <MathFormula tex="b \in S" />. Check both forward slack and reverse
                undo capacity for each boundary edge: if either edge left a positive arrow pointing into{' '}
                <MathFormula tex="T" />, vertex <MathFormula tex="c" /> or <MathFormula tex="d" /> would belong in{' '}
                <MathFormula tex="S" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'augmenting-paths-and-dinic',
      number: '7.1.2',
      title: 'Ford–Fulkerson vs. Edmonds–Karp & Dinic’s Blocking Flows',
      depth: 'mechanism',
      summary:
        'Contrast pseudo-polynomial Ford–Fulkerson with shortest-augmenting-path Edmonds–Karp O(V E^2), explain Dinic’s level graphs and current-arc pointers plainly, then derive O(V^2 E) and O(E sqrt(V)) bounds.',
      prerequisites: ['Section 7.1.1 (Residual Graphs & Max-Flow Min-Cut)'],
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
                Ford–Fulkerson is really a <em>method</em>, not a single path-picking strategy—and choosing paths carelessly
                can hurt badly. Step through the first two rows of the trace: on a diamond whose four outer pipes hold{' '}
                <MathFormula tex="10^9" /> and whose middle bridge holds just 1, Depth-First Search (DFS) can ping-pong
                forward and backward across that tiny bridge two billion times, adding only 1 unit of flow per round.
                With irrational capacities (Zwick, 1995), careless choices can even loop forever!
              </p>
              <p>
                Edmonds–Karp (1972) fixes that with one tiny rule: always pick the augmenting path with the{' '}
                <em>fewest hops</em> using Breadth-First Search (BFS). Now the algorithm ignores the 3-hop detour across
                the bridge, immediately pushes <MathFormula tex="10^9" /> down <MathFormula tex="s \to u \to t" />, and
                finishes in two steps. More broadly, shortest-path distances never shrink, capping total augmentations at{' '}
                <MathFormula tex="V E / 2" /> regardless of capacity size.
              </p>
              <p>
                Still, throwing away the entire BFS scan after pushing a single path wastes work when many paths share
                the same shortest hop count. In the next slide, Dinic&rsquo;s algorithm keeps that BFS layering and
                drains all shortest paths together in one batch.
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
          id: 'dinic-blocking-flow-intuition',
          title: 'Dinic’s Big Idea: Layering the Graph, Blocking Flows & Dead-End Bookmarks',
          subtitle: 'Understanding level graphs, blocking flows, and current-arc pointer ptr[u] with small numbers first',
          tag: 'Primer · Dinic Intuition',
          fragments: 2,
          takeaway:
            'Dinic builds one BFS layer map per distance tier, pushes a blocking flow that fills every path in that map, and uses ptr[u] as a bookmark to skip dead ends in O(1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DinicIntuitionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Level Graph &amp; Blocking Flow</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      BFS labels each node with its hop distance from <MathFormula tex="s" />. Keeping only edges
                      that step strictly one layer right (<code>L[v] = L[u] + 1</code>) forms a cycle-free{' '}
                      <strong>level graph</strong>. A <strong>blocking flow</strong> pushes water until every route
                      inside <em>this</em> layer map hits at least one full pipe—even if paused side-edges like{' '}
                      <code>d -&gt; c</code> still have room for Phase 2.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Current-Arc Bookmark ptr[u]
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose node <code>u</code> has 10 outgoing pipes and the first 4 lead to dead ends. Without a
                      bookmark, every new DFS arrival at <code>u</code> would re-check those 4 useless pipes! The{' '}
                      <strong>current-arc pointer</strong> <code>ptr[u]</code> stays parked at pipe #5 for the rest
                      of the phase, so dead ends are only tested once.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of Dinic&rsquo;s algorithm as a smart shift manager who runs one map-making survey (BFS) and then
                sends dozens of small trucks (DFS) down every shortest route before surveying again. Look at the diagram
                above: every node sits in a numbered column representing its fewest-hop distance from{' '}
                <MathFormula tex="s" />. Only blue arrows stepping strictly one column rightward belong to Phase 1, so
                a truck can never wander in a loop.
              </p>
              <p>
                Watch the small numbers carefully. Phase 1 sends 4 along <MathFormula tex="s \to a \to c \to t" />, 6
                along <MathFormula tex="s \to a \to d \to t" /> (filling <MathFormula tex="s \to a" /> to 10/10), and 4
                along <MathFormula tex="s \to b \to d \to t" /> (filling <MathFormula tex="d \to t" /> to 10/10), for
                +14 total. At that moment Phase 1 holds a <em>blocking flow</em>: no 3-hop path remains. Yet max flow is
                not finished! In Phase 2, a fresh BFS discovers the paused amber edge <MathFormula tex="d \to c" />,
                places <MathFormula tex="c" /> at Level 3 and <MathFormula tex="t" /> at Level 4, and routes the final
                +5 along <MathFormula tex="s \to b \to d \to c \to t" />.
              </p>
              <p>
                With this visual model in mind—strict layers, blocking flows, and the dead-end bookmark{' '}
                <code>ptr[u]</code>—the C implementation on the next slide reads almost like plain English.
              </p>
            </>
          ),
          terms: ['Level Graph', 'Blocking Flow', 'Current-Arc Optimization'],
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
                Notice how compact real-world Dinic code is—under thirty lines of C! Function <code>bfs_levels</code>{' '}
                resets <code>level[]</code> to <code>-1</code> and expands only edges with positive slack{' '}
                <code>e-&gt;cap - e-&gt;flow &gt; 0</code>. The instant sink <MathFormula tex="t" /> stays unreachable
                (<code>level[t] &lt; 0</code>), the Max-Flow Min-Cut Theorem guarantees we are completely done.
              </p>
              <p>
                Inside <code>dfs_push</code>, line 19 is the heart of Dinic&rsquo;s speed: instead of starting a fresh
                loop variable at 0, <code>cid</code> aliases the vertex&rsquo;s persistent bookmark <code>ptr[u]</code>.
                Line 21 filters strictly to forward-layer edges so DFS marches downhill without ever needing a{' '}
                <code>visited</code> array. When a recursive call succeeds and returns <code>tr &gt; 0</code>, lines
                24–25 add <code>tr</code> forward and subtract <code>tr</code> on the reverse undo dart.
              </p>
              <p>
                Now that you see how cleanly the two functions cooperate, let&rsquo;s pin down exact worst-case runtime
                bounds—both for general capacities and for the special unit-capacity graphs that power bipartite
                matching.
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
                Steps 1 and 2 build the general bound directly from what we just coded. Because every blocking flow
                seals off all shortest paths of the current length, the sink&rsquo;s level must climb by at least 1 in
                every new phase—limiting us to at most <MathFormula tex="V - 1" /> phases. Within a single phase,
                failed edge checks move <code>ptr[u]</code> forward at most <MathFormula tex="E" /> times total, and each
                successful path saturates at least one edge in at most <MathFormula tex="V" /> steps, yielding{' '}
                <MathFormula tex="O(VE)" /> per phase and <MathFormula tex="O(V^2 E)" /> overall.
              </p>
              <p>
                Steps 3 and 4 explain why Dinic shines even brighter on unit-capacity networks (every pipe has capacity
                1). Pushing 1 unit fills <em>every</em> edge along the path at once, dropping phase cost from{' '}
                <MathFormula tex="O(VE)" /> straight to <MathFormula tex="O(E)" />. On <em>simple</em> unit networks
                (every middle node has at most one edge in or one edge out, as in bipartite matching), any remaining
                flow decomposes into vertex-disjoint paths of length at least <MathFormula tex="\sqrt{V}" /> after{' '}
                <MathFormula tex="\sqrt{V}" /> phases—so at most <MathFormula tex="\sqrt{V}" /> units of flow remain!
              </p>
              <p>
                That Even–Tarjan (1975) balancing trick gives <MathFormula tex="O(E\sqrt{V})" /> total time (general
                unit graphs without the degree-1 property hit <MathFormula tex="O(\min(V^{2/3}, E^{1/2}) E)" />). Let&rsquo;s
                check one crucial detail of <code>ptr[u]</code> before moving to Push–Relabel in Section 7.2.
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
          tag: 'Retrieval Check · Section 7.1.2',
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
                Imagine arriving at vertex <MathFormula tex="u" /> from the first of those 500 incoming paths and
                discovering a branch leads nowhere. Ask yourself whether correctness changes—or only how many times
                DFS knocks on that same useless branch before the phase ends.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
