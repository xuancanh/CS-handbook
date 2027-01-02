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

function ApproxRatioSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Number-line visualization of approximation ratios showing minimization bounds at 1.5x and 2x OPT and maximization bounds at (1 minus epsilon) times OPT"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="196"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Approximation Ratio (ρ): Measuring Worst-Case Distance From the Unknown Optimum (OPT)
      </text>

      {/* Top: Minimization */}
      <rect x="26" y="46" width="788" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="64" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Minimization (Lower is Better):  ALG ≤ ρ · OPT
      </text>
      <line x1="70" y1="98" x2="770" y2="98" stroke="var(--border-strong)" strokeWidth="2" />
      <circle cx="150" cy="98" r="7" fill="var(--ok)" />
      <text x="150" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1.0 · OPT (Best)
      </text>
      <circle cx="435" cy="98" r="7" fill="var(--accent)" />
      <text x="435" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1.5 · OPT (Christofides)
      </text>
      <circle cx="695" cy="98" r="7" fill="var(--warn)" />
      <text x="695" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        2.0 · OPT (Vertex Cover)
      </text>

      {/* Bottom: Maximization */}
      <rect x="26" y="124" width="788" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="42" y="142" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Maximization (Higher is Better):  ALG ≥ (1 − ε) · OPT
      </text>
      <line x1="70" y1="176" x2="770" y2="176" stroke="var(--border-strong)" strokeWidth="2" />
      <circle cx="475" cy="176" r="7" fill="var(--accent)" />
      <text x="475" y="162" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        (1 − ε) · OPT (Knapsack FPTAS)
      </text>
      <circle cx="695" cy="176" r="7" fill="var(--ok)" />
      <text x="695" y="162" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1.0 · OPT (Best)
      </text>
    </svg>
  );
}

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

function VectorSimilaritySvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="2D unit circle comparing Euclidean distance and cosine similarity alongside a plain-English illustration of the high-dimensional curse of dimensionality hollow shell"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="182"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Plain-English Geometry: Vector Similarity (2D Example) &amp; Why High Dimensions Break Boxes
      </text>

      {/* Left: 2D Cosine vs L2 */}
      <rect x="24" y="46" width="388" height="130" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="218" y="65" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        A. Measuring Closeness (2D Unit Vectors)
      </text>
      {/* Axes */}
      <line x1="70" y1="156" x2="176" y2="156" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="70" y1="156" x2="70" y2="76" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="70" y1="156" x2="158" y2="156" stroke="var(--ok)" strokeWidth="2.3" />
      <line x1="70" y1="156" x2="140" y2="103" stroke="var(--accent)" strokeWidth="2.3" />
      <line x1="70" y1="156" x2="70" y2="86" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="158" cy="156" r="4" fill="var(--ok)" />
      <circle cx="140" cy="103" r="4" fill="var(--accent)" />
      <circle cx="70" cy="86" r="4" fill="var(--danger)" />
      <text x="150" y="169" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">a(1,0)</text>
      <text x="136" y="96" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b(0.8,0.6)</text>
      <text x="76" y="84" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">c(0,1)</text>

      <rect x="210" y="76" width="186" height="86" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="222" y="96" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        cos(a,b) = 0.80 (close!)
      </text>
      <text x="222" y="114" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        L2 ‖a−b‖ = 0.63
      </text>
      <text x="222" y="136" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        cos(a,c) = 0.00 (far)
      </text>
      <text x="222" y="152" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L2 ‖a−c‖ = 1.41
      </text>

      {/* Right: Curse of dimensionality */}
      <rect x="428" y="46" width="388" height="130" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="622" y="65" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        B. Curse of Dimensionality in Plain English
      </text>
      <rect x="444" y="76" width="166" height="86" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="527" y="96" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Low Dim (d = 2 or 3)
      </text>
      <text x="527" y="116" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Neighbors are clearly
      </text>
      <text x="527" y="132" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        closer than strangers;
      </text>
      <text x="527" y="148" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        grid boxes prune fast
      </text>

      <rect x="626" y="76" width="174" height="86" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="713" y="96" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        High Dim (d = 1000+)
      </text>
      <text x="713" y="116" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Random points sit at
      </text>
      <text x="713" y="132" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        nearly the same radius;
      </text>
      <text x="713" y="148" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        boxes prune almost 0%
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
  number: '12.2',
  title: 'Approximation Algorithms & High-Dimensional Vector ANN (HNSW / DiskANN)',
  summary:
    'Provable polynomial-time approximations for NP-Hard optimization (2-approx Vertex Cover, Christofides 1.5-approx Metric TSP, 0/1 Knapsack FPTAS) and proximity-graph Approximate Nearest Neighbor search (HNSW & DiskANN / Vamana).',
  status: 'ready',
  sections: [
    {
      id: 'approximation-algorithms-ratios',
      number: '12.2.1',
      title: 'Approximation Ratios: 2-Approx Vertex Cover, Christofides & Knapsack FPTAS',
      depth: 'mechanism',
      summary:
        'Bounding approximation ratios against Optimal Solution Cost (OPT) using matching duals, Minimum Spanning Trees (MSTs) + Minimum-Weight Perfect Matchings (MWPMs), and profit-scaling Dynamic Programming (DP).',
      prerequisites: [
        'Section 12.1.2 (Vertex Cover & Metric vs. General TSP)',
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
          id: 'approximation-ratio-primer',
          title: 'Approximation Ratios (ρ): Provable Quality Without Computing OPT',
          subtitle:
            'Plain-English meaning of worst-case guarantees before deriving Vertex Cover, Christofides, and Knapsack FPTAS',
          tag: 'Primer · Zero-Jargon On-Ramp',
          fragments: 2,
          takeaway:
            'An approximation algorithm runs in fast polynomial time and carries an ironclad worst-case promise comparing its answer to the unknown optimal answer OPT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ApproxRatioSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. How to Read an Approximation Ratio (ρ)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Let <MathFormula tex="\mathrm{OPT}" /> be the true (unknown) best cost or profit. For{' '}
                      <strong>minimization</strong>, a <MathFormula tex="\rho" />-approximation guarantees{' '}
                      <MathFormula tex="\mathrm{ALG} \le \rho \cdot \mathrm{OPT}" /> (so{' '}
                      <MathFormula tex="\rho = 2" /> means &ldquo;never worse than double optimal cost&rdquo;). For{' '}
                      <strong>maximization</strong>, a <MathFormula tex="(1 - \varepsilon)" />-scheme guarantees at
                      least <MathFormula tex="(1 - \varepsilon)\,\mathrm{OPT}" /> (e.g.,{' '}
                      <MathFormula tex="\varepsilon = 0.1 \Rightarrow \ge 90\%" /> of best profit!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. How Can We Bound OPT Without Computing It?
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Vertex Cover (2-approx):</strong> Disjoint matching edges force <MathFormula tex="\mathrm{OPT} \ge |M|" />.
                      </li>
                      <li>
                        <strong>Metric TSP (1.5-approx):</strong> A Minimum Spanning Tree costs <MathFormula tex="\le \mathrm{OPT}" /> and odd-vertex matching costs <MathFormula tex="\le 0.5\,\mathrm{OPT}" />.
                      </li>
                      <li>
                        <strong>0/1 Knapsack (FPTAS):</strong> Rounding profits down loses at most <MathFormula tex="\varepsilon\,\mathrm{OPT}" /> while shrinking the DP table.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Topic 12.1 delivered sobering news: if <MathFormula tex="\mathrm{P} \neq \mathrm{NP}" />, we should not
                expect fast exact solvers for NP-Hard problems like Vertex Cover, TSP, or 0/1 Knapsack. Fortunately, in
                real engineering, &ldquo;provably close to optimal in milliseconds&rdquo; almost always beats
                &ldquo;exact after the heat death of the universe.&rdquo;
              </p>
              <p>
                The number line above shows how approximation guarantees are written. When minimizing cost (like tour
                length or cover size), smaller is better, so a <MathFormula tex="\rho" />-approximation promises our
                answer sits at or below <MathFormula tex="\rho \cdot \mathrm{OPT}" />. When maximizing profit (like
                Knapsack value), bigger is better, so a <MathFormula tex="(1 - \varepsilon)" />-scheme lets you pick
                any tiny error budget <MathFormula tex="\varepsilon" /> and keep at least{' '}
                <MathFormula tex="(1 - \varepsilon)" /> of the best possible profit.
              </p>
              <p>
                You might wonder: how can we prove <MathFormula tex="\mathrm{ALG} \le 2\,\mathrm{OPT}" /> if we never
                compute <MathFormula tex="\mathrm{OPT}" />? Every proof uses a fast, easy-to-compute stand-in bound
                (a matching, a spanning tree, or a rounding error cap) that sandwiches <MathFormula tex="\mathrm{OPT}" />{' '}
                automatically. Let us apply the first trick—a matching—to Vertex Cover.
              </p>
            </>
          ),
        },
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
              <div
                style={{
                  padding: '0.45rem 0.75rem',
                  borderRadius: 8,
                  background: 'var(--ok-soft)',
                  border: '1px solid var(--ok-border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Tiny Path Trace (1 — 2 — 3 — 4):</strong> Pick edge{' '}
                <MathFormula tex="(1,2)" /> → add both 1, 2. Edge <MathFormula tex="(2,3)" /> is now covered, so skip
                it. Pick edge <MathFormula tex="(3,4)" /> → add both 3, 4. Result: <MathFormula tex="|M| = 2" />{' '}
                disjoint edges (<MathFormula tex="\Rightarrow \mathrm{OPT} \ge 2" />) and{' '}
                <MathFormula tex="|C| = 4 = 2\,\mathrm{OPT}" /> (true OPT is <MathFormula tex="\{2, 3\}" />!).
              </div>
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
            <>
              <p>
                Walk through the 8-line Python function above with our tiny 4-vertex path{' '}
                <code>1 — 2 — 3 — 4</code>. The algorithm inspects edge <code>(1, 2)</code>, sees neither vertex is in{' '}
                <code>cover</code>, and adds <em>both</em> 1 and 2. That automatically covers edge <code>(2, 3)</code>,
                so we skip it, then pick <code>(3, 4)</code> and add both 3 and 4. Adding both endpoints looks wildly
                wasteful—we picked all 4 vertices when the true optimum <code>{`{2, 3}`}</code> only needed 2!
              </p>
              <p>
                Yet that seemingly wasteful choice gives us an airtight proof in two lines. Because the edges we picked
                into our implicit matching <MathFormula tex="M = \{(1,2), (3,4)\}" /> share <em>no</em> endpoints, any
                valid cover—even the mythical optimal cover—must pick at least one vertex from each edge in{' '}
                <MathFormula tex="M" />. Thus <MathFormula tex="\mathrm{OPT} \ge |M|" />, while our cover has size{' '}
                <MathFormula tex="2|M| \le 2\,\mathrm{OPT}" />.
              </p>
              <p>
                Compare that to the intuitive greedy max-degree heuristic: on clever bipartite traps, greedy can be
                lured into picking <MathFormula tex="\Theta(\log n)" /> times too many vertices. Next, we upgrade our
                bounding toolkit from matchings to spanning trees and Eulerian tours for Metric TSP.
              </p>
              <Callout kind="research" title="Unique Games Conjecture & 2 − ε Hardness">
                Under the Unique Games Conjecture (Khot &amp; Regev 2008), Vertex Cover cannot be approximated better than{' '}
                <MathFormula tex="2 - \varepsilon" /> in polynomial time—meaning this 8-line matching algorithm may be
                essentially optimal!
              </Callout>
            </>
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
              <div
                style={{
                  padding: '0.45rem 0.75rem',
                  borderRadius: 8,
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent-border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.48,
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Plain-English Prerequisites &amp; Numeric Check:</strong>{' '}
                <strong>Triangle Inequality</strong> means direct hops never cost more than detours:{' '}
                <MathFormula tex="w(u,v) \le w(u,x) + w(x,v)" />. An <strong>Euler Tour</strong> crosses every{' '}
                <em>edge</em> once and exists iff every vertex has <em>even</em> degree. Example:{' '}
                <MathFormula tex="w(T) = 40,\ \mathrm{OPT} = 44 \Rightarrow w(M) \le 22 \Rightarrow \text{Tour} \le 62 \le 66 = 1.5\,\mathrm{OPT}" />.
              </div>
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
            <>
              <p>
                Remember why non-metric TSP was completely inapproximable in Section 12.1.2? Restoring the{' '}
                <strong>triangle inequality</strong> unlocks a famous 4-stage recipe invented independently by
                Christofides (1976) and Serdyukov (1978). Start by computing a Minimum Spanning Tree (MST){' '}
                <MathFormula tex="T" />. Because deleting any single edge from an optimal tour leaves a spanning tree,
                we know immediately that <MathFormula tex="w(T) \le \mathrm{OPT}" />.
              </p>
              <p>
                A tree is not a loop yet—some vertices have odd degree. By the Handshaking Lemma, the number of
                odd-degree vertices <MathFormula tex="|O|" /> is always even, so we can pair them up with a
                Minimum-Weight Perfect Matching <MathFormula tex="M" />. Why is <MathFormula tex="w(M) \le 0.5\,\mathrm{OPT}" />?
                Imagine tracing the optimal tour but skipping even-degree vertices (the triangle inequality guarantees
                shortcuts never add length). Alternating edges of that cycle split into two matchings whose sum is at
                most <MathFormula tex="\mathrm{OPT}" />, so the cheaper one costs at most half!
              </p>
              <p>
                Adding <MathFormula tex="M" /> to <MathFormula tex="T" /> makes every degree even, creating an{' '}
                <strong>Euler tour</strong> (in our numeric example: <MathFormula tex="40 + 22 = 62 \le 66" />).
                Shortcutting repeated cities yields a valid TSP tour within <MathFormula tex="1.5\,\mathrm{OPT}" />.
                Real logistics routers often follow this with 2-opt or Lin–Kernighan swaps.
              </p>
            </>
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
              <div
                style={{
                  padding: '0.45rem 0.75rem',
                  borderRadius: 8,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Tiny Scaling Check (n = 3, V_max = 1,000, ε = 0.3):</strong>{' '}
                Set <MathFormula tex="K = (0.3 \times 1000) / 3 = 100" />. Raw profits{' '}
                <code>[1000, 640, 390]</code> round down to <code>[10, 6, 3]</code>. Each item loses{' '}
                <MathFormula tex="< 100" />, so total loss <MathFormula tex="\le 3 \times 100 = 300 \le \varepsilon\,\mathrm{OPT}" />,
                while max DP table sum shrinks from <code>2,030</code> to <MathFormula tex="\le n^2/\varepsilon = 30" />!
              </div>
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
            <>
              <p>
                Value-indexed 0/1 Knapsack Dynamic Programming (DP) looks polynomial at a glance—
                <MathFormula tex="O(n^2 \cdot V_{\max})" />—until you remember how input size is measured in bits. If
                profits are 64-bit numbers around <MathFormula tex="2^{64}" />, a DP table indexed by raw profit is
                exponentially huge. That is why Knapsack is called <em>weakly</em> NP-Complete: it is only hard when
                profit numbers have many digits.
              </p>
              <p>
                The FPTAS trick chops off the insignificant low-order digits! Before scaling, discard any item heavier
                than the bag capacity <MathFormula tex="W" /> so that <MathFormula tex="V_{\max} \le \mathrm{OPT}" />{' '}
                strictly (because you could always pack just that single most valuable item). Then divide every profit
                by <MathFormula tex="K = \varepsilon V_{\max} / n" /> and round down. In our 3-item check above,{' '}
                <MathFormula tex="K = 100" /> shrinks <code>[1000, 640, 390]</code> to <code>[10, 6, 3]</code>.
              </p>
              <p>
                Rounding down loses less than <MathFormula tex="K" /> per item, so across at most <MathFormula tex="n" />{' '}
                chosen items the total error is capped at <MathFormula tex="nK = \varepsilon V_{\max} \le \varepsilon\,\mathrm{OPT}" />.
                Meanwhile, every scaled profit is at most <MathFormula tex="n/\varepsilon" />, crushing the runtime to{' '}
                <MathFormula tex="O(n^3/\varepsilon)" />—polynomial in both <MathFormula tex="n" /> and{' '}
                <MathFormula tex="1/\varepsilon" />!
              </p>
            </>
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
          tag: 'Retrieval Check · Section 12.2.1',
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
              Compare the total weight of two copies of an MST against Christofides&apos; MST + matching sum, then ask
              how large the optimal Clique answer can possibly be—if <MathFormula tex="\mathrm{OPT} \le n" />, what
              happens when you set <MathFormula tex="\varepsilon = 1 / (n + 1)" />?
            </p>
          ),
        },
      ],
    },
    {
      id: 'hnsw-proximity-graph-internals',
      number: '12.2.2',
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
          id: 'vector-distance-and-ann-primer',
          title: 'Vector Embeddings, Distance & The Curse of Dimensionality',
          subtitle:
            'Plain-English on-ramp to cosine similarity, L2 distance, greedy graph hops, and HNSW tuning knobs',
          tag: 'Primer · Zero-Jargon On-Ramp',
          fragments: 2,
          takeaway:
            'Semantic search turns data into high-dimensional coordinates where nearby vectors mean similar items; proximity graphs navigate those coordinates in milliseconds using a few intuitive knobs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <VectorSimilaritySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Embeddings &amp; Greedy Graph Search
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Modern AI models encode a sentence, image, or product as a list of <MathFormula tex="d" />{' '}
                      numbers (e.g., <MathFormula tex="d = 768" /> or <MathFormula tex="1536" />).{' '}
                      <strong>Cosine similarity</strong> measures the angle (<MathFormula tex="1" /> = same direction);{' '}
                      <strong>Euclidean (L2) distance</strong> measures straight-line gap. In{' '}
                      <strong>greedy graph search</strong>, we start at an entry node and keep hopping to whichever
                      neighbor is closest to the query <MathFormula tex="q" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Plain-English HNSW Knobs (M, efConstruction, efSearch)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong><code>M</code>:</strong> Max outgoing links per node (higher = better connected, more RAM).
                      </li>
                      <li>
                        <strong><code>efConstruction</code>:</strong> Shortlist width while <em>building</em> the index (higher = cleaner edges, slower build).
                      </li>
                      <li>
                        <strong><code>efSearch</code>:</strong> Shortlist beam width at <em>query time</em> (higher = better recall, slightly slower queries).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you run a search engine for docs or images. Instead of matching exact keywords, an embedding
                model maps every item to a point in <MathFormula tex="d" />-dimensional space so similar items land
                near each other. Panel A shows the two standard rulers on a tiny 2D example: dot product /{' '}
                <strong>cosine similarity</strong> (<MathFormula tex="1 \cdot 0.8 + 0 \cdot 0.6 = 0.80" /> means{' '}
                <code>a</code> and <code>b</code> point almost the same way, whereas <code>c</code> is perpendicular at{' '}
                <code>0.00</code>), and straight-line <strong>Euclidean (L2) distance</strong> (<code>0.63</code> vs.{' '}
                <code>1.41</code>).
              </p>
              <p>
                In 2D or 3D, slicing the map into grid squares finds nearest neighbors effortlessly. In 1,000
                dimensions, however, volume explodes outward like a hollow shell—random vectors all end up at almost
                the exact same distance from a query. That is the <strong>curse of dimensionality</strong> in plain
                English: box-based pruning stops eliminating candidates.
              </p>
              <p>
                Proximity graphs solve this by connecting nearby points (plus a few long shortcuts) and walking greedily
                toward the query. Before we look inside HNSW&apos;s code, glance at its three everyday knobs on the
                right—<code>M</code>, <code>efConstruction</code>, and <code>efSearch</code>—so they feel completely
                familiar on the next slides.
              </p>
            </>
          ),
        },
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
            <>
              <p>
                Panel A zooms in on the exact technical reason classic spatial trees fail once embeddings grow past
                roughly 128 dimensions. A <code>k-d</code> tree splits space with axis-aligned walls and skips any box
                farther away than the current best candidate. Under distance concentration—when the ratio{' '}
                <MathFormula tex="(d_{\max} - d_{\min}) / d_{\min}" /> shrinks toward zero—the query hypersphere
                intersects almost every wall simultaneously. Backtracking degenerates into reading nearly the whole
                dataset.
              </p>
              <p>
                Rather than spending 100 milliseconds per query chasing 100% perfection, production systems adopt{' '}
                <strong>Approximate Nearest Neighbor (ANN)</strong> search, measuring accuracy by{' '}
                <strong>Recall@k</strong> (what fraction of the true top-<MathFormula tex="k" /> results we returned)
                and speed by <strong>QPS</strong> (Queries Per Second). Panel B shows the key insight of{' '}
                <strong>Navigable Small World (NSW)</strong> graphs: keep a few long-range shortcuts to sprint across
                the dataset in big leaps, then switch to short local links to refine near <MathFormula tex="q^*" />.
              </p>
              <p>
                You saw Locality-Sensitive Hashing (LSH) in Chapter 9, which offers clean theoretical bounds. On real,
                clustered neural embeddings, however, NSW-family proximity graphs beat LSH by 5×–20× on the Recall–QPS
                curve. Next, we see how HNSW organizes those shortcuts into express lanes.
              </p>
            </>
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
              <div
                style={{
                  padding: '0.42rem 0.75rem',
                  borderRadius: 8,
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent-border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Subway Express-Lane Analogy:</strong> Layer 2 is the sparse
                express train crossing the whole city in 2 stops; Layer 1 stops at major hubs; Layer 0 is the local
                line containing every vector in the dataset!
              </div>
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
            <>
              <p>
                A flat NSW graph mixes long shortcuts and short hops inside the same tangled layer, so greedy search
                still checks plenty of high-degree hub edges early on. <strong>HNSW</strong> borrows the exact idea of
                a skip list: place every vector on the bottom line (Layer 0), flip a weighted coin so only{' '}
                <MathFormula tex="1/M" /> nodes also appear on Layer 1, <MathFormula tex="1/M^2" /> on Layer 2, and so
                on. Starting at the top entry point <code>ep</code>, search takes fast, greedy 1-neighbor hops (
                <code>ef = 1</code>) downward—zooming across space in <MathFormula tex="O(\log N)" /> steps.
              </p>
              <p>
                Only when you reach Layer 0 does HNSW widen its beam using the Python routine above. Keep two priority
                queues: <code>candidates</code> (a min-heap always popping the closest unexplored node) and{' '}
                <code>results</code> (a max-heap holding the best <code>efSearch</code> answers seen so far). The loop
                terminates cleanly once even the closest remaining candidate is farther than our worst top-
                <code>efSearch</code> answer.
              </p>
              <p>
                Finally, look at Fragment 2: during construction, HNSW does <em>not</em> blindly connect each node to
                its closest <MathFormula tex="M" /> neighbors. Instead, the Relative Neighborhood Graph (RNG) heuristic
                drops redundant points lying in the same direction, keeping bridge edges to neighboring clusters intact.
                Engines like Faiss, hnswlib, Qdrant, and pgvector all expose <code>M</code>,{' '}
                <code>efConstruction</code>, and <code>efSearch</code> directly from this exact design.
              </p>
            </>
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
          tag: 'Retrieval Check · Section 12.2.2',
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
              Picture a pivot node sitting inside a crowded cluster with another cluster across an empty gap. If you
              only have <MathFormula tex="M = 16" /> outgoing edges and grab the 16 closest Euclidean neighbors, where
              do all 16 arrows end up pointing?
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-diskann-and-ann-lab',
      number: '12.2.3',
      title: 'DiskANN / Vamana SSD Graphs, Production Vector Trade-Offs & Interactive Lab',
      depth: 'sota',
      summary:
        'Scaling billion-vector ANN beyond DRAM budgets using DiskANN / Vamana single-layer SSD graphs, Product Quantization (PQ), and asynchronous NVMe beam search, followed by the interactive POE lab.',
      prerequisites: [
        'Section 12.2.1 (Approximation bounds)',
        'Section 12.2.2 (HNSW layers, efSearch & RNG pruning)',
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
                HNSW is hard to beat when your entire index fits inside DRAM—typically tens of millions of vectors on a
                single beefy server. Now look at the metric chart above for <em>billion</em>-scale embeddings. At 128-D
                FP32, 1 billion vectors plus graph edges already consume ~660 GiB of RAM; at 1536-D LLM embeddings, raw
                vectors alone cross 6 terabytes!
              </p>
              <p>
                Simply letting the operating system swap HNSW&apos;s multi-layer graph onto an NVMe SSD destroys
                latency: every upper-layer hop triggers a random ~100 µs page fault, and vectors live separately from
                their neighbor lists, doubling random reads. <strong>DiskANN / Vamana</strong> fixes all three problems
                at once. First, it keeps tiny compressed <strong>Product Quantization (PQ)</strong> codes in RAM so
                neighbor ranking needs zero disk reads. Second, it collapses the hierarchy into a <em>single</em>{' '}
                flat Vamana graph (with <MathFormula tex="\alpha \ge 1.2" /> stretch pruning) so queries never waste I/O
                on upper layers.
              </p>
              <p>
                Third, notice the Chapter 11 external-memory mindset in action: each 4 KiB SSD page packs a node&apos;s
                full vector <em>and</em> its outgoing neighbor IDs side by side, turning one hop into exactly one SSD
                fetch. Issuing <MathFormula tex="W" /> reads asynchronously in parallel hides NVMe latency before a
                final exact rerank delivers &gt;95% Recall@10.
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
            'Stepping through matching lower bounds, Christofides odd-vertex matchings, Knapsack scaling, HNSW skip-list beams, RNG diversity pruning, and DiskANN 4 KiB SSD pages unifies Chapter 12.',
          visual: <HnswAndApproxLab />,
          notes: (
            <p>
              Work through at least two presets in <strong>Mode A (NP Approximation Bounds)</strong> and two in{' '}
              <strong>Mode B (Vector ANN)</strong>. On each preset, read the prompt stem and commit a{' '}
              <strong>Step 0 (Predict)</strong> choice first. Advance to <strong>Step 1 (Observe Trace)</strong> to
              inspect the highlighted matching, rounding, layer, or SSD block trace, then open{' '}
              <strong>Step 2 (Explain)</strong> to verify the proof or design rationale.
            </p>
          ),
        },
        {
          id: 'check-sota-diskann-vs-hnsw',
          title: 'Diagnostic Check: HNSW vs. DiskANN / Vamana Memory & SSD I/O',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 12.2.3',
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
              Compare the 6 TB raw vector footprint against the 256 GiB DRAM budget, then trace how many random 4 KiB
              NVMe reads each graph hop requires when upper layers, neighbor vectors, and adjacency lists are stored
              separately versus bundled together.
            </p>
          ),
        },
      ],
    },
  ],
};
