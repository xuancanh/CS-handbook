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
import { HnswAndApproxLab } from './labs/HnswAndApproxLab';

function ChristofidesPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Four-stage Christofides-Serdyukov 1.5-approximation pipeline for Metric Traveling Salesperson Problem: Minimum Spanning Tree, odd-degree vertices, Minimum-Weight Perfect Matching, and Eulerian tour shortcutting"
    >
      <defs>
        <marker
          id="algo10-chr-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="190"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Christofides–Serdyukov 1.5-Approximation Pipeline for Metric Traveling Salesperson Problem (TSP)
      </text>

      {[
        {
          step: '1. Minimum Spanning',
          step2: 'Tree (MST) T',
          bound: 'w(T) ≤ OPT',
          detail: 'Remove 1 edge from OPT',
          tone: 'accent',
          x: 24,
        },
        {
          step: '2. Odd-Degree Set O',
          step2: 'in Tree T',
          bound: '|O| is ALWAYS even',
          detail: 'Handshaking Lemma',
          tone: 'warn',
          x: 224,
        },
        {
          step: '3. Minimum-Weight',
          step2: 'Perfect Matching M',
          bound: 'w(M) ≤ 0.5·OPT',
          detail: 'Alternating OPT cycles',
          tone: 'ok',
          x: 424,
        },
        {
          step: '4. Eulerian Tour on',
          step2: 'T ∪ M + Shortcut',
          bound: 'Cost ≤ 1.5·OPT',
          detail: 'Triangle inequality',
          tone: 'ok',
          x: 624,
        },
      ].map((box, idx) => (
        <g key={box.step}>
          <rect
            x={box.x}
            y="48"
            width="180"
            height="130"
            rx="8"
            fill={`var(--${box.tone}-soft)`}
            stroke={`var(--${box.tone}-border)`}
            strokeWidth="1.5"
          />
          <text x={box.x + 90} y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill={`var(--${box.tone})`}>
            {box.step}
          </text>
          <text x={box.x + 90} y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill={`var(--${box.tone})`}>
            {box.step2}
          </text>
          <rect x={box.x + 12} y="102" width="156" height="30" rx="5" fill="var(--bg-elevated)" stroke={`var(--${box.tone})`} />
          <text x={box.x + 90} y="121" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {box.bound}
          </text>
          <text x={box.x + 90} y="156" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {box.detail}
          </text>
          {idx < 3 && (
            <line
              x1={box.x + 180}
              y1="113"
              x2={box.x + 200}
              y2="113"
              stroke="var(--ok)"
              strokeWidth="2"
              markerEnd="url(#algo10-chr-arr)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

function KnapsackFptasSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Polynomial-Time Approximation Scheme versus Fully Polynomial-Time Approximation Scheme via 0/1 Knapsack profit scaling"
    >
      <defs>
        <marker
          id="algo10-knap-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="190"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        PTAS vs. FPTAS: Turning Pseudo-Polynomial O(n²·V_max) Dynamic Programming into O(n³/ε)
      </text>

      {/* Left: Raw DP */}
      <rect x="26" y="48" width="246" height="134" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="149" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Exact Value-Indexed DP
      </text>
      <text x="149" y="92" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        State: dp[i][v] = min weight
      </text>
      <text x="149" y="112" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Time: O(n² · V_max)
      </text>
      <rect x="42" y="128" width="214" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="149" y="145" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        64-bit profits V_max ≈ 2⁶⁴
      </text>
      <text x="149" y="160" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ⇒ Exponential in input bits!
      </text>

      <line x1="272" y1="115" x2="326" y2="115" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo10-knap-arr)" />
      <rect x="272" y="80" width="54" height="22" rx="11" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="299" y="95" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ÷ K
      </text>

      {/* Right: Scaled DP */}
      <rect x="332" y="48" width="482" height="134" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="573" y="70" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Scaled DP with K = ε · V_max / n (FPTAS: Poly in both n and 1/ε)
      </text>
      <rect x="350" y="84" width="212" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="456" y="105" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        v′ᵢ = ⌊vᵢ / K⌋ ≤ n / ε
      </text>
      <text x="456" y="125" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Max total scaled value ≤ n²/ε
      </text>
      <text x="456" y="145" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--ok)">
        Runtime = O(n · n² / ε) = O(n³/ε)
      </text>

      <rect x="578" y="84" width="218" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="687" y="105" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Approximation Guarantee
      </text>
      <text x="687" y="125" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Each item loses ≤ K profit
      </text>
      <text x="687" y="145" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--ok)">
        Profit ≥ OPT − n·K ≥ (1−ε)OPT
      </text>
    </svg>
  );
}

function CurseOfDimensionalitySvg() {
  return (
    <svg
      viewBox="0 0 840 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of high-dimensional k-d tree backtracking visiting nearly all leaves versus Navigable Small World proximity graph routing"
    >
      <defs>
        <marker
          id="algo10-nsw-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="198"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        High-Dimensional Embeddings (d = 768–1536): Why k-d Trees Collapse &amp; Proximity Graphs Win
      </text>

      {/* Left: k-d Tree Collapse */}
      <rect x="26" y="48" width="384" height="142" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="218" y="69" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        A. k-dimensional (k-d) Tree Exact Search Failure
      </text>
      <rect x="44" y="82" width="348" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="218" y="100" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2^d orthants surround query q when d ≥ 128
      </text>
      <text x="218" y="116" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Distance concentration: (d_max − d_min) / d_min → 0
      </text>
      <rect x="44" y="136" width="348" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="218" y="153" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hypersphere intersects almost EVERY split plane
      </text>
      <text x="218" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ⇒ Backtracking degenerates to Θ(N) brute-force scan!
      </text>

      {/* Right: NSW Graph */}
      <rect x="430" y="48" width="384" height="142" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="622" y="69" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        B. Navigable Small-World (NSW) Proximity Graph
      </text>
      <path
        d="M 476 132 Q 596 74 714 132"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="5 3"
        markerEnd="url(#algo10-nsw-arr)"
      />
      <line x1="714" y1="132" x2="758" y2="132" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo10-nsw-arr)" />
      {[
        { lbl: 'ep', x: 472, y: 132, tone: 'accent' },
        { lbl: 'v₂', x: 560, y: 132, tone: 'border-strong' },
        { lbl: 'v₅', x: 636, y: 132, tone: 'border-strong' },
        { lbl: 'v₈', x: 714, y: 132, tone: 'ok' },
        { lbl: 'q*', x: 774, y: 132, tone: 'ok' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle
            cx={n.x}
            cy={n.y}
            r="14"
            fill="var(--bg-elevated)"
            stroke={`var(--${n.tone})`}
            strokeWidth="1.7"
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}
      <text x="622" y="172" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Long shortcuts cross space fast; short links refine near q*
      </text>
    </svg>
  );
}

function HnswHierarchySvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Hierarchical Navigable Small World multi-layer skip-list graph showing ef=1 greedy descent across upper layers and efSearch beam expansion on Layer 0"
    >
      <defs>
        <marker
          id="algo10-hnsw-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="212"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Hierarchical Navigable Small World (HNSW): Logarithmic Layer Descent + Layer-0 Beam Search
      </text>

      {[
        { title: 'Layer 2 (p = 1/M²)', y: 46, nodes: [250, 680], note: 'ef = 1 greedy hop', tone: 'accent' },
        { title: 'Layer 1 (p = 1/M)', y: 102, nodes: [250, 465, 680], note: 'ef = 1 greedy hop', tone: 'accent' },
        { title: 'Layer 0 (All N Nodes)', y: 158, nodes: [250, 358, 465, 572, 680, 772], note: 'beam efSearch ≥ k', tone: 'ok' },
      ].map((layer) => (
        <g key={layer.title}>
          <rect x="24" y={layer.y} width="792" height="44" rx="7" fill="var(--bg-subtle)" stroke={`var(--${layer.tone}-border)`} strokeWidth="1.3" />
          <text x="38" y={layer.y + 18} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${layer.tone})`}>
            {layer.title}
          </text>
          <text x="38" y={layer.y + 34} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {layer.note}
          </text>
          {layer.nodes.map((nx, idx) => (
            <g key={`${layer.title}-${nx}`}>
              {idx > 0 && (
                <line
                  x1={layer.nodes[idx - 1] + 11}
                  y1={layer.y + 22}
                  x2={nx - 11}
                  y2={layer.y + 22}
                  stroke={`var(--${layer.tone})`}
                  strokeWidth="1.8"
                />
              )}
              <circle
                cx={nx}
                cy={layer.y + 22}
                r="11"
                fill={nx >= 680 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                stroke={nx >= 680 ? 'var(--ok)' : `var(--${layer.tone})`}
                strokeWidth="1.6"
              />
              <text x={nx} y={layer.y + 26} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {idx === 0 ? 'ep' : nx === 772 ? 'q*' : `v${idx}`}
              </text>
            </g>
          ))}
        </g>
      ))}

      <line x1="680" y1="80" x2="680" y2="112" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo10-hnsw-arr)" />
      <line x1="680" y1="136" x2="680" y2="168" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo10-hnsw-arr)" />
    </svg>
  );
}

function DiskAnnArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="DiskANN and Vamana architecture splitting compressed Product Quantization codes in RAM from a single-layer Vamana graph stored in 4 KiB blocks on NVMe Solid-State Drive"
    >
      <defs>
        <marker
          id="algo10-disk-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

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
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        DiskANN / Vamana (NeurIPS 2019): Product Quantization (PQ) in RAM + 1-Layer Graph on NVMe SSD
      </text>

      {/* Left: DRAM */}
      <rect x="24" y="48" width="320" height="146" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="184" y="70" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Random-Access Memory (RAM) Tier
      </text>
      <rect x="40" y="84" width="288" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="184" y="103" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Product Quantization (PQ) Codes
      </text>
      <text x="184" y="119" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1B vectors × ~64 B ≈ 64 GiB (vs 6+ TB FP32)
      </text>
      <rect x="40" y="138" width="288" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="184" y="156" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Graph Medoid + Top-Hop Cache
      </text>
      <text x="184" y="171" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Avoids cold SSD reads on first hops
      </text>

      {/* Bridge */}
      <line x1="344" y1="121" x2="432" y2="121" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#algo10-disk-arr)" />
      <rect x="348" y="84" width="80" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="388" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Beam W
      </text>

      {/* Right: NVMe SSD */}
      <rect x="438" y="48" width="376" height="146" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="626" y="70" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Non-Volatile Memory Express (NVMe) SSD Tier
      </text>
      <rect x="454" y="84" width="344" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="626" y="103" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4 KiB Page = [Full FP32 Vector | Neighbor IDs]
      </text>
      <text x="626" y="119" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 page fetch loads exact coords + outgoing edges
      </text>
      <rect x="454" y="138" width="344" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="626" y="156" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Single-Layer Vamana (RobustPrune α ≥ 1.2)
      </text>
      <text x="626" y="171" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Low diameter + exact rerank over visited nodes
      </text>
    </svg>
  );
}

const VC_APPROX_CODE = `def approx_vertex_cover(vertices, edges):
    cover = set()
    remaining_edges = list(edges)
    for (u, v) in remaining_edges:
        if u not in cover and v not in cover:
            # Pick BOTH endpoints of disjoint matching edge (u, v)
            cover.add(u)
            cover.add(v)
    return cover  # |cover| = 2 * |M| <= 2 * OPT`;

const HNSW_SEARCH_CODE = `def search_layer(q, entry, ef, level, graph, dist):
    visited = {entry}
    candidates = [(dist(q, entry), entry)]   # min-heap by distance
    results = [(-dist(q, entry), entry)]     # max-heap capped at ef
    while candidates:
        d_cur, cur = heapq.heappop(candidates)
        d_worst = -results[0][0]
        if d_cur > d_worst and len(results) >= ef:
            break
        for nb in graph[level][cur]:
            if nb not in visited:
                visited.add(nb)
                d_nb = dist(q, nb)
                if len(results) < ef or d_nb < -results[0][0]:
                    heapq.heappush(candidates, (d_nb, nb))
                    heapq.heappush(results, (-d_nb, nb))
                    if len(results) > ef:
                        heapq.heappop(results)
    return sorted((-d, node) for d, node in results)`;

export const approximationAndVectorAnnTopic: Topic = {
  id: 'approximation-and-vector-ann',
  number: '11.2',
  title: 'Approximation Algorithms & High-Dimensional Vector ANN (HNSW / DiskANN)',
  summary:
    'Provable polynomial-time approximations for NP-Hard optimization (2-approx Vertex Cover, Christofides 1.5-approx Metric TSP, 0/1 Knapsack FPTAS) and proximity-graph Approximate Nearest Neighbor search (HNSW & DiskANN / Vamana).',
  status: 'ready',
  sections: [
    {
      id: 'approximation-algorithms-ratios',
      number: '11.2.1',
      title: 'Approximation Ratios: 2-Approx Vertex Cover, Christofides & Knapsack FPTAS',
      depth: 'mechanism',
      summary:
        'Bounding approximation ratios against Optimal Solution Cost (OPT) using matching duals, Minimum Spanning Trees (MSTs) + Minimum-Weight Perfect Matchings (MWPMs), and profit-scaling Dynamic Programming (DP).',
      prerequisites: [
        'Section 11.1.2 (Vertex Cover & Metric vs. General TSP)',
        'Chapters 4 & 5 (algo-03-dp & algo-04-greedy-matroids: Knapsack DP & MST)',
      ],
      terms: [
        'Approximation Ratio (ρ)',
        'Maximal Matching',
        'Minimum-Weight Perfect Matching (MWPM)',
        'Polynomial-Time Approximation Scheme (PTAS)',
        'Fully Polynomial-Time Approximation Scheme (FPTAS)',
      ],
      slides: [
        {
          id: 'vertex-cover-2-approx',
          title: '2-Approximation for Vertex Cover via Maximal Matching',
          subtitle:
            'Why picking BOTH endpoints of a maximal matching guarantees |C| ≤ 2·OPT while greedy max-degree fails at Θ(log n)',
          tag: 'Mechanism · Primal-Dual Bound',
          fragments: 2,
          takeaway:
            'Without knowing OPT, any maximal matching M provides a built-in lower bound OPT ≥ |M|, certifying that outputting all 2|M| matching endpoints achieves a strict 2-approximation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Linear-Time O(V + E) 2-Approximation for Vertex Cover"
                filename="vertex_cover_2approx.py"
                language="python"
                code={VC_APPROX_CODE}
                steps={[
                  {
                    title: 'Initialize empty cover C and scan edge stream',
                    lines: [1, 2, 3],
                    explanation: 'Every edge (u, v) is examined once in O(V + E) time without computing OPT.',
                    tag: 'INIT',
                  },
                  {
                    title: 'Select an uncovered edge into implicit matching M',
                    lines: [4, 5],
                    explanation: 'If neither u nor v is in cover yet, edge (u, v) is vertex-disjoint from all previously selected edges.',
                    tag: 'MATCH',
                  },
                  {
                    title: 'Add BOTH endpoints u and v to cover C',
                    lines: [6, 7, 8],
                    explanation: 'Adds 2 vertices per matching edge, guaranteeing every edge is covered and |C| = 2|M| ≤ 2·OPT.',
                    tag: '2-APPROX',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Lower-Bound Proof Without Knowing OPT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because selected edges <MathFormula tex="M" /> share <strong>no endpoints</strong>, any valid
                      Vertex Cover <MathFormula tex="C^*" /> must pick at least one endpoint from each edge in{' '}
                      <MathFormula tex="M" />. Hence <MathFormula tex="\mathrm{OPT} \ge |M|" />, while our algorithm
                      outputs <MathFormula tex="|C| = 2|M| \le 2\,\mathrm{OPT}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Greedy Max-Degree Fails (Θ(log n))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Repeatedly picking the highest-degree vertex can be tricked by a bipartite graph whose{' '}
                      <MathFormula tex="k" /> left nodes cover all edges while right-side degree-<MathFormula tex="k, k/2, \dots" />{' '}
                      distractors lure greedy into picking <MathFormula tex="\Theta(k \ln k)" /> vertices!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="research" title="Unique Games Conjecture & 2 − ε Hardness">
              Under the Unique Games Conjecture (Khot &amp; Regev 2008), Vertex Cover cannot be approximated better than{' '}
              <MathFormula tex="2 - \varepsilon" /> in polynomial time—meaning this 8-line matching algorithm may be
              essentially optimal!
            </Callout>
          ),
          references: [
            {
              label: 'Computers and Intractability: A Guide to the Theory of NP-Completeness',
              authors: 'Garey, M. R., & Johnson, D. S.',
              venue: 'W. H. Freeman',
              year: 1979,
            },
          ],
        },
        {
          id: 'christofides-metric-tsp',
          title: 'Christofides–Serdyukov 1.5-Approximation for Metric TSP',
          subtitle:
            'Combining a Minimum Spanning Tree (MST) with a Minimum-Weight Perfect Matching (MWPM) on odd-degree vertices',
          tag: 'Mechanism · Metric Graph Approximation',
          fragments: 2,
          takeaway:
            'Under the triangle inequality, merging an MST (≤ OPT) with a Minimum-Weight Perfect Matching on its odd-degree vertices (≤ 0.5·OPT) produces a shortcuttable Eulerian tour of cost ≤ 1.5·OPT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <ChristofidesPipelineSvg />
              <Derivation
                title="Christofides–Serdyukov Proof: Why Cost ≤ 1.5 · OPT"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Bound the Minimum Spanning Tree (MST) weight',
                    tex: 'w(T) \\le \\mathrm{OPT}',
                    note: 'Deleting any single edge from an optimal TSP tour leaves a spanning tree, so the minimum spanning tree T costs at most OPT.',
                  },
                  {
                    label: 'Shortcut OPT onto odd-degree vertices O (|O| is even)',
                    tex: 'w(\\mathrm{OPT}_O) \\le \\mathrm{OPT}',
                    note: 'By the Handshaking Lemma, any graph has an even number of odd-degree vertices. By triangle inequality, skipping even-degree vertices never increases cycle length.',
                  },
                  {
                    label: 'Partition OPT_O into two disjoint matchings M₁ and M₂',
                    tex: 'w(M_{\\mathrm{MWPM}}) \\le \\min(w(M_1), w(M_2)) \\le \\tfrac{1}{2}\\,w(\\mathrm{OPT}_O) \\le \\tfrac{1}{2}\\,\\mathrm{OPT}',
                    note: 'Alternating edges along the even-length cycle OPT_O yield two perfect matchings on O; the lighter one is at most half the cycle.',
                  },
                  {
                    label: 'Form Eulerian multigraph T ∪ M and shortcut repeated cities',
                    tex: 'w(\\mathrm{Tour}) \\le w(T \\cup M) = w(T) + w(M) \\le 1.5\\,\\mathrm{OPT}',
                    note: 'Adding M makes every vertex degree even, guaranteeing an Eulerian circuit; triangle-inequality shortcutting turns it into a Hamiltonian cycle.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. 45-Year Record &amp; Karlin et al. (2021)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Christofides (1976) and Serdyukov (1978) stood unchallenged for 45 years until Karlin, Klein, and
                      Oveis Gharan (STOC 2021) achieved <MathFormula tex="1.5 - 10^{-36}" /> via random spanning trees
                      from Linear Programming relaxations.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Edmonds’ Blossom Algorithm Cost
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Finding the Minimum-Weight Perfect Matching on general non-bipartite graphs uses Edmonds’ Blossom
                      algorithm in <MathFormula tex="O(|O|^3)" /> time (vs. <MathFormula tex="O(E \log V)" /> for a
                      simpler factor-2 doubled-MST walk).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              In practical logistics routers, the 2-opt / Lin–Kernighan local search heuristic starts from a Christofides
              or greedy tour and swaps crossing pairs until no improving 2- or 3-edge swap remains.
            </p>
          ),
          references: [
            {
              label: 'Worst-case analysis of a new heuristic for the travelling salesman problem',
              authors: 'Christofides, N.',
              venue: 'Report 388, Graduate School of Industrial Administration, Carnegie Mellon University',
              year: 1976,
            },
            {
              label: 'A (slightly) improved approximation algorithm for metric TSP',
              authors: 'Karlin, A. R., Klein, N., & Oveis Gharan, S.',
              venue: 'Proceedings of the 53rd Annual ACM Symposium on Theory of Computing (STOC)',
              year: 2021,
            },
          ],
        },
        {
          id: 'knapsack-fptas-scaling',
          title: 'PTAS vs. FPTAS: 0/1 Knapsack Profit Scaling in O(n³ / ε)',
          subtitle:
            'Trading ε profit accuracy to collapse pseudo-polynomial Dynamic Programming (DP) states from V_max down to n² / ε',
          tag: 'Mechanism · Scaling & Strong NP-Hardness',
          fragments: 2,
          takeaway:
            'Scaling 0/1 Knapsack profits by K = ε·V_max / n bounds rounding loss by ε·OPT while shrinking DP state space to n² / ε—yielding an FPTAS in O(n³ / ε) time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <KnapsackFptasSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. PTAS vs. FPTAS Complexity Split
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A <strong>Polynomial-Time Approximation Scheme (PTAS)</strong> runs in poly(<MathFormula tex="n" />)
                      for fixed <MathFormula tex="\varepsilon" /> (e.g. <MathFormula tex="O(n^{1/\varepsilon})" />). A{' '}
                      <strong>Fully Polynomial-Time Approximation Scheme (FPTAS)</strong> is polynomial in{' '}
                      <em>both</em> <MathFormula tex="n" /> and <MathFormula tex="1/\varepsilon" />—like Knapsack’s{' '}
                      <MathFormula tex="O(n^3/\varepsilon)" /> scaling DP!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Strong NP-Hardness Rules Out FPTAS
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Any integer-valued problem admitting an FPTAS with <MathFormula tex="\varepsilon = 1/(\mathrm{OPT}+1)" />{' '}
                      solves exact instances in time poly(<MathFormula tex="n, \mathrm{OPT}" />). Thus{' '}
                      <strong>strongly NP-Hard</strong> problems (e.g., TSP, Clique, 3-Partition) have{' '}
                      <em>no</em> FPTAS unless <MathFormula tex="\mathrm{P} = \mathrm{NP}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Wait—before running profit scaling, always discard items heavier than capacity <MathFormula tex="W" /> so
              that <MathFormula tex="V_{\max} = \max_{w_i \le W} v_i \le \mathrm{OPT}" /> holds strictly!
            </p>
          ),
          references: [
            {
              label: 'Fast approximation algorithms for the knapsack and sum of subset problems',
              authors: 'Ibarra, O. H., & Kim, C. E.',
              venue: 'Journal of the ACM (JACM), 22(4):463–468',
              year: 1975,
            },
          ],
        },
        {
          id: 'check-approximation-algorithms',
          title: 'Diagnostic Check: Matching Duals, Christofides & Knapsack FPTAS',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.2.1',
          fragments: 0,
          takeaway:
            'Every approximation proof pairs a polynomial-time constructive algorithm with a tractable lower or upper bound on OPT (matching size, MST + half-cycle, or profit rounding).',
          visual: (
            <CheckQuestion
              scenario="A team replaces Edmonds' Blossom Minimum-Weight Perfect Matching (MWPM) in Christofides' Metric TSP algorithm with a simpler doubled Minimum Spanning Tree (MST) walk, and separately attempts to design an FPTAS for General Clique size maximization."
              prompt="What happens to the Metric TSP approximation guarantee and the General Clique FPTAS attempt?"
              options={[
                {
                  id: 'a',
                  label: 'Doubled MST loosens Metric TSP to a 2-approx, and Clique has no FPTAS unless P = NP',
                  detail: 'Two copies of T cost 2·w(T) ≤ 2·OPT, while Clique’s unit weights rule out pseudo-polynomial DP.',
                },
                {
                  id: 'b',
                  label: 'Doubled MST stays 1.5-approx, and Clique admits an O(n³/ε) FPTAS via scaling',
                  detail: 'Shortcutting any tree walk preserves 1.5·OPT, and vertex counts scale like Knapsack profits.',
                },
                {
                  id: 'c',
                  label: 'Doubled MST breaks the triangle inequality, and Clique admits a 2-approx via matching',
                  detail: 'Duplicating tree edges creates negative-weight cycles that matchings cannot shortcut.',
                },
                {
                  id: 'd',
                  label: 'Doubled MST drops to 1.25-approx, and Clique is weakly NP-Complete like Knapsack',
                  detail: 'Tree duplication removes odd-degree vertices without paying extra edge weight.',
                },
              ]}
              correctId="a"
              explanation="Doubling every edge of an MST T makes all degrees even at cost 2·w(T) ≤ 2·OPT; shortcutting gives a 2-approximation (looser than Christofides' 1.5-approx). Meanwhile, Maximum Clique has optimal value bounded by n (not exponential in bit-length), so an FPTAS with ε = 1/(n+1) would solve Clique exactly in polynomial time—impossible unless P = NP."
            />
          ),
          notes: (
            <p>
              This contrast explains why Knapsack is <em>weakly</em> NP-Complete (pseudo-polynomial DP exists) while
              Clique and TSP are <em>strongly</em> NP-Complete.
            </p>
          ),
        },
      ],
    },
    {
      id: 'hnsw-proximity-graph-internals',
      number: '11.2.2',
      title: 'High-Dimensional Vector ANN: HNSW Multi-Layer Navigable Small Worlds',
      depth: 'internals',
      summary:
        'Why exact k-d trees collapse under distance concentration, how Navigable Small-World (NSW) proximity graphs route in high dimensions, and HNSW skip-list layers, efSearch beam control, and RNG diversity pruning.',
      prerequisites: [
        'Chapters 6 & 9 (algo-05-shortest-paths & algo-08-randomized) — Priority-queue graph search and LSH contrast',
      ],
      terms: [
        'Approximate Nearest Neighbor (ANN)',
        'Navigable Small World (NSW)',
        'Hierarchical Navigable Small World (HNSW)',
        'Relative Neighborhood Graph (RNG) Heuristic',
        'efSearch Beam Width',
      ],
      slides: [
        {
          id: 'curse-of-dimensionality-ann',
          title: 'Why Exact Nearest Neighbor Fails in High Dimensions: Curse of Dimensionality & ANN',
          subtitle:
            'Distance concentration turns k-dimensional (k-d) trees into full scans, motivating Approximate Nearest Neighbor (ANN) graphs',
          tag: 'Internals · High-Dimensional Geometry',
          fragments: 2,
          takeaway:
            'In 768-D to 1536-D embedding spaces, orthogonal partitioning trees visit nearly 100% of leaves; Navigable Small-World (NSW) proximity graphs trade negligible recall for 100×–1,000× higher Queries Per Second (QPS).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CurseOfDimensionalitySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Distance Concentration &amp; Orthant Explosion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For random <MathFormula tex="d" />-dimensional vectors,{' '}
                      <MathFormula tex="(d_{\max} - d_{\min}) / d_{\min} \to 0" /> as <MathFormula tex="d \to \infty" />.
                      Bounding-box pruning inside <code>k-d</code> trees or R-trees fails because a query hypersphere
                      touches virtually every hyperrectangle—degrading to <MathFormula tex="\Theta(N)" /> latency.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Proximity Graphs &amp; Recall@k vs. QPS
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Navigable Small World (NSW)</strong> graphs keep both short-range Delaunay-like edges (for
                      exact local neighborhood coverage) and long-range shortcuts (for polylogarithmic greedy routing),
                      achieving <MathFormula tex="> 95\%" /> Recall@10 at thousands of Queries Per Second (QPS).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Recall from Chapter 9 that Locality-Sensitive Hashing (LSH) offers theoretical sublinear guarantees, yet in
              practice on real skewed embeddings, proximity graphs like HNSW dominate LSH by 5×–20× on the Recall–QPS
              Pareto frontier.
            </p>
          ),
          references: [
            {
              label: 'Approximate nearest neighbor algorithm based on navigable small world graphs',
              authors: 'Malkov, Y., Ponomarenko, A., Logvinov, A., & Krylov, V.',
              venue: 'Information Systems, 45:61–68',
              year: 2014,
            },
          ],
        },
        {
          id: 'hnsw-layered-skip-list-internals',
          title: 'HNSW Internals: Skip-List Layers, efSearch Beam & RNG Diversity Pruning',
          subtitle:
            'Hierarchical Navigable Small World (HNSW) logarithmic layer descent, dynamic beam queue, and Relative Neighborhood Graph (RNG) angular pruning',
          tag: 'Internals · Malkov & Yashunin (2018)',
          fragments: 2,
          takeaway:
            'HNSW separates O(log N) coarse navigation (ef = 1 on exponentially sparse upper layers) from high-recall local search (efSearch beam on Layer 0) while RNG pruning keeps cross-cluster bridges intact.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <HnswHierarchySvg />
              <CodeWalkthrough
                title="HNSW Layer-0 Beam Search (efSearch Priority Queues)"
                filename="hnsw_search_layer.py"
                language="python"
                code={HNSW_SEARCH_CODE}
                steps={[
                  {
                    title: 'Initialize visited set, min-heap candidates, and bounded max-heap results',
                    lines: [1, 2, 3, 4],
                    explanation: 'Upper layers call this same routine with ef = 1; Layer 0 passes user-configured efSearch ≥ k.',
                    tag: 'HEAPS',
                  },
                  {
                    title: 'Early stop once closest unexplored candidate beats worst result',
                    lines: [5, 6, 7, 8, 9],
                    explanation: 'Once d_cur > worst distance inside the ef-sized result set, further hops cannot improve top-ef.',
                    tag: 'STOP',
                  },
                  {
                    title: 'Expand neighbors & prune results heap to size ef',
                    lines: [10, 11, 12, 13, 14, 15, 16, 17],
                    explanation: 'Every unvisited neighbor closer than the current ef-th best enters both candidates and results.',
                    tag: 'BEAM',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Exponential Skip-List Layer Assignment
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Each inserted vector draws max layer{' '}
                      <MathFormula tex="\ell = \lfloor -\ln(\mathrm{Uniform}(0,1)) \cdot m_L \rfloor" /> with{' '}
                      <MathFormula tex="m_L = 1/\ln M" />. Upper layers hold exponentially fewer hubs, capping
                      per-node degree at <MathFormula tex="M" /> (<MathFormula tex="2M" /> at Layer 0) for{' '}
                      <MathFormula tex="O(\log N)" /> descent hops.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. RNG Diversity Heuristic (Algorithm 4)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Connecting purely to the closest <MathFormula tex="M" /> neighbors traps greedy search inside dense
                      clusters. HNSW’s <strong>Relative Neighborhood Graph (RNG)</strong> heuristic drops candidate{' '}
                      <MathFormula tex="u" /> if an already-kept neighbor <MathFormula tex="v" /> satisfies{' '}
                      <MathFormula tex="\mathrm{dist}(u, v) < \mathrm{dist}(p, u)" />—preserving angular bridges!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Tuning knobs in production engines (Faiss, hnswlib, Qdrant, pgvector): <code>M</code> (16–64, RAM vs.
              graph connectivity), <code>efConstruction</code> (build-time beam width, typically 100–400), and{' '}
              <code>efSearch</code> (query-time recall/QPS dial).
            </p>
          ),
          references: [
            {
              label: 'Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs',
              authors: 'Malkov, Y. A., & Yashunin, D. A.',
              venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI), 42(4):824–836',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-hnsw-internals',
          title: 'Diagnostic Check: HNSW Layer Assignment, efSearch & RNG Pruning',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.2.2',
          fragments: 0,
          takeaway:
            'HNSW relies on RNG angular neighbor diversity to avoid clustered local minima and widens search from ef = 1 greedy descent above Layer 0 to efSearch beam search at Layer 0.',
          visual: (
            <CheckQuestion
              scenario="A search team sets HNSW M = 16 on clustered 1536-D embeddings and replaces Algorithm 4 (the RNG diversity heuristic) with naive closest-M neighbor selection to speed up index construction. Recall@10 drops sharply on cross-cluster queries even when efSearch is doubled."
              prompt="Why does switching from RNG diversity pruning to naive closest-M selection degrade cross-cluster recall?"
              options={[
                {
                  id: 'a',
                  label: 'Closest-M forces Layer 0 nodes to hold efSearch pointers instead of 2M pointers',
                  detail: 'Query-time beam width permanently shrinks adjacency capacity during construction.',
                },
                {
                  id: 'b',
                  label: 'Naive closest-M assigns every inserted vector to the top layer instead of m_L scaling',
                  detail: 'Skip-list layer probability depends directly on the Euclidean distance heuristic.',
                },
                {
                  id: 'c',
                  label: 'Closest-M turns Layer 0 into an exact k-d tree that triggers distance concentration',
                  detail: 'Axis-aligned splits replace cosine distance edges on every vector cluster.',
                },
                {
                  id: 'd',
                  label: 'Closest-M spends all M edges inside one dense cluster, starving bridge edges across gaps',
                  detail: 'Without RNG angular occlusion checks, greedy search stalls inside disconnected local clusters.',
                },
              ]}
              correctId="d"
              explanation="In clustered high-dimensional data, a node's M nearest Euclidean neighbors almost always lie inside its own dense cluster. Naive closest-M exhausts all M out-edges locally and fails to keep long bridge edges to neighboring clusters. HNSW's RNG heuristic (rejecting u if dist(u, v) < dist(p, u) for an already-selected neighbor v) enforces angular diversity so bridges survive."
            />
          ),
          notes: (
            <p>
              In addition, when filtered metadata predicates eliminate 95% of nodes in a cluster, naive post-filtering
              also starves HNSW—requiring ACORN-style predicate-aware traversal or hybrid pre-filtering.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-diskann-and-ann-lab',
      number: '11.2.3',
      title: 'DiskANN / Vamana SSD Graphs, Production Vector Trade-Offs & Interactive Lab',
      depth: 'sota',
      summary:
        'Scaling billion-vector ANN beyond DRAM budgets using DiskANN / Vamana single-layer SSD graphs, Product Quantization (PQ), and asynchronous NVMe beam search, followed by the interactive POE lab.',
      prerequisites: [
        'Section 11.2.1 (Approximation bounds)',
        'Section 11.2.2 (HNSW layers, efSearch & RNG pruning)',
      ],
      terms: [
        'DiskANN / Vamana',
        'Product Quantization (PQ)',
        'RobustPrune (α-RNG)',
        'Asynchronous NVMe Beam Search',
      ],
      slides: [
        {
          id: 'diskann-vamana-ssd-beam-search',
          title: 'State of the Art: DiskANN / Vamana Single-Layer SSD Graphs & Product Quantization',
          subtitle:
            'Breaking HNSW’s multi-terabyte Random-Access Memory (RAM) wall with RAM Product Quantization (PQ) and 4 KiB Non-Volatile Memory Express (NVMe) Solid-State Drive (SSD) blocks',
          tag: 'SOTA · Billion-Scale Vector Search',
          fragments: 2,
          takeaway:
            'DiskANN replaces HNSW’s multi-layer RAM graph with a single α-pruned Vamana graph on NVMe SSD—guided by RAM-resident PQ codes and W-wide async block reads of co-located [vector + neighbors].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="1-Billion 128-D FP32 Vector Index Footprint & Search Latency (Conceptual Scale Comparison)"
                defaultScale="log"
                items={[
                  {
                    label: 'In-Memory HNSW (Full FP32 + Multi-Layer Graph)',
                    sublabel: '~512 GiB vectors + ~150 GiB graph adjacency in DRAM (~1 ms QPS leader)',
                    value: 660,
                    displayValue: '~660 GiB RAM',
                    tone: 'warn',
                  },
                  {
                    label: 'DiskANN / Vamana (RAM PQ + 1-Layer NVMe SSD)',
                    sublabel: '~64 GiB PQ codes in RAM + SSD co-located 4 KiB blocks (~5 ms, >95% Recall@10)',
                    value: 64,
                    displayValue: '~64 GiB RAM + SSD',
                    tone: 'ok',
                  },
                  {
                    label: 'IVF-PQ (Inverted File + PQ, Pure RAM, No Rerank)',
                    sublabel: 'Low RAM (~64 GiB), but quantization error caps Recall@10 without exact vectors',
                    value: 64,
                    displayValue: '~64 GiB (lower recall)',
                    tone: 'accent',
                  },
                  {
                    label: 'Exact Brute-Force Flat Scan (FP32)',
                    sublabel: '100% recall, ~512 GiB RAM or >100 ms full NVMe bandwidth bottleneck per query',
                    value: 1000,
                    displayValue: 'O(N·d) scan stall',
                    tone: 'danger',
                  },
                ]}
                footnote="At 1536-D OpenAI/LLM FP32 embeddings, 1B vectors require >6 TB raw RAM—making SSD-backed DiskANN / Vamana essential for single-node cost efficiency."
              />
              <DiskAnnArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Why Vamana Drops Upper Layers &amp; Uses α ≥ 1.2
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Paging HNSW’s upper layers onto an SSD triggers random ~100 µs reads before Layer 0 even starts.
                      <strong>Vamana</strong> builds a <strong>single flat graph</strong> (initialized randomly, refined
                      in two passes via <strong>RobustPrune</strong> with stretch <MathFormula tex="\alpha \ge 1.2" />),
                      creating long-range hops with bounded graph diameter and starting from the dataset medoid!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Co-Located 4 KiB SSD Pages &amp; Async Beam W
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Each 4 KiB NVMe page packs a node’s <strong>exact FP32/int8 vector AND its adjacency list</strong>.
                      RAM-resident <strong>Product Quantization (PQ)</strong> ranks neighbors without disk I/O, while
                      issuing <MathFormula tex="W" /> parallel async reads (<code>io_uring</code> /{' '}
                      <code>O_DIRECT</code>) hides SSD latency before an exact final rerank!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Chapter 10’s <code>(M, B)</code> I/O model directly with DiskANN: co-locating a node’s vector and
                outgoing neighbor IDs inside one <MathFormula tex="B = 4\text{ KiB}" /> block ensures each graph hop
                consumes <strong>one</strong> NVMe I/O instead of two separate pointer chases!
              </p>
              <Callout kind="production" title="When HNSW Still Wins Over DiskANN">
                If your entire dataset fits comfortably in DRAM (e.g., 10M–50M quantized vectors on a 128 GiB server),
                in-memory <strong>HNSW</strong> with <code>int8</code>/binary quantization + exact reranking delivers
                sub-millisecond p99 latency and higher QPS than NVMe-backed DiskANN.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'DiskANN: Fast Accurate Billion-point Nearest Neighbor Search on a Single Node',
              authors: 'Subramanya, S. J., Devvrit, F., Simhadri, H. V., Krishnawamy, R., & Kadekodi, R.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 32)',
              year: 2019,
            },
            {
              label: 'Product Quantization for Nearest Neighbor Search',
              authors: 'Jégou, H., Douze, M., & Schmid, C.',
              venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI), 33(1):117–128',
              year: 2011,
            },
          ],
        },
        {
          id: 'hnsw-and-approx-lab',
          title: 'Interactive Lab: NP Approximation Ratios & Vector ANN (HNSW / DiskANN)',
          subtitle:
            'Predict → Observe → Explain (POE) across 2-Approx Vertex Cover, Christofides 1.5-TSP, Knapsack FPTAS, HNSW layers/RNG, and DiskANN SSD beam search',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through matching lower bounds, Christofides odd-vertex matchings, Knapsack scaling, HNSW skip-list beams, RNG diversity pruning, and DiskANN 4 KiB SSD pages unifies Chapter 11.',
          visual: <HnswAndApproxLab />,
          notes: (
            <p>
              Start every preset at <strong>Step 0 (Predict)</strong> and commit an answer before advancing to{' '}
              <strong>Step 1 (Observe Trace)</strong> and <strong>Step 2 (Explain)</strong>. Switch between{' '}
              <strong>Mode A (NP Approximation Bounds)</strong> and{' '}
              <strong>Mode B (Vector ANN: HNSW &amp; DiskANN)</strong>.
            </p>
          ),
        },
        {
          id: 'check-sota-diskann-vs-hnsw',
          title: 'Diagnostic Check: HNSW vs. DiskANN / Vamana Memory & SSD I/O',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.2.3',
          fragments: 0,
          takeaway:
            'DiskANN / Vamana scales billion-vector ANN onto a single NVMe node by ranking hops with RAM PQ codes, collapsing to one α-pruned Vamana layer, and packing vector + neighbors in 4 KiB SSD pages.',
          visual: (
            <CheckQuestion
              scenario="An engineering team must serve 1 billion 1536-D FP32 vectors (> 6 TB raw) on a single 256 GiB RAM + 8 TB Non-Volatile Memory Express (NVMe) Solid-State Drive (SSD) server at > 95% Recall@10 and low tail latency."
              prompt="Why does DiskANN / Vamana dramatically outperform swapping standard multi-layer HNSW onto the NVMe SSD?"
              options={[
                {
                  id: 'a',
                  label: 'DiskANN keeps all FP32 vectors in RAM and moves only PQ distance tables to SSD',
                  detail: 'Compressed Product Quantization tables exceed 6 TB and require sequential SSD streaming.',
                },
                {
                  id: 'b',
                  label: 'DiskANN uses RAM PQ codes, a 1-layer Vamana graph, and 4 KiB vector+neighbor pages',
                  detail: 'Eliminates upper-layer SSD hops, ranks neighbors in RAM, and batches W parallel 4 KiB NVMe reads.',
                },
                {
                  id: 'c',
                  label: 'DiskANN replaces graph traversal with a deterministic k-d tree stored on SSD',
                  detail: 'High-dimensional k-d tree splits avoid distance concentration whenever stored on 4 KiB NVMe blocks.',
                },
                {
                  id: 'd',
                  label: 'DiskANN removes all neighbor edges and performs an exact O(N) scan per query',
                  detail: 'NVMe SSD sequential bandwidth scans 6 TB of raw FP32 vectors in under 5 milliseconds.',
                },
              ]}
              correctId="b"
              explanation="6 TB of FP32 vectors cannot fit in 256 GiB RAM, and OS page-swapping multi-layer HNSW triggers excessive random 4 KiB SSD faults across upper layers plus separate pointer chases for vectors vs. adjacency lists. DiskANN / Vamana fits compressed PQ codes in RAM to score candidates without I/O, uses a single α-pruned Vamana graph (no upper-layer disk hops), and co-locates each node's full vector + neighbor IDs on one 4 KiB SSD page fetched via W-wide asynchronous NVMe beam reads."
            />
          ),
          notes: (
            <p>
              Notice how the Ch 1–11 algorithmic arc comes full circle: from NP-Hard worst-case intractability and
              provable approximation algorithms to hardware-aware I/O layouts for billion-scale geometric search!
            </p>
          ),
        },
      ],
    },
  ],
};
