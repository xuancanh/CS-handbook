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

const MPNN_PYTORCH_CODE = `def mpnn_layer_scatter(h, edge_index, W_self, W_msg, mode='gcn', eps=0.0):
    # h: (N, d_in) node embeddings; edge_index: (2, E) directed [src, dst]
    N, _ = h.shape
    src, dst = edge_index[0], edge_index[1]

    # 1. Compute degree vector d_i = |N(i)| (include self-loops for GCN)
    deg = torch.zeros(N, device=h.device, dtype=h.dtype)
    deg.scatter_add_(0, dst, torch.ones_like(dst, dtype=h.dtype))

    if mode == 'gcn':
        # Symmetric normalized Laplacian weight: 1 / sqrt(d_u * d_v)
        norm = (deg[src].clamp(min=1) * deg[dst].clamp(min=1)).pow(-0.5)
        h_proj = h @ W_msg                                  # (N, d_out) before scatter
        msg = h_proj[src] * norm.unsqueeze(-1)              # (E, d_out)
        agg = torch.zeros(N, msg.size(-1), device=h.device, dtype=h.dtype)
        agg.scatter_add_(0, dst.unsqueeze(-1).expand_as(msg), msg)
        return F.silu(agg)

    elif mode == 'sage':
        # Inductive GraphSAGE: separate self vs. mean-neighbor channels
        msg = h[src]                                        # (E, d_in)
        agg = torch.zeros(N, h.size(-1), device=h.device, dtype=h.dtype)
        agg.scatter_add_(0, dst.unsqueeze(-1).expand_as(msg), msg)
        agg = agg / deg.clamp(min=1).unsqueeze(-1)          # (N, d_in)
        out = h @ W_self + agg @ W_msg                      # (N, d_out)
        return F.normalize(F.silu(out), p=2, dim=-1)

    elif mode == 'gin':
        # Injective multiset SUM + learnable (1 + eps) self weight
        agg = torch.zeros_like(h)
        agg.scatter_add_(0, dst.unsqueeze(-1).expand_as(h[src]), h[src])
        return mlp((1.0 + eps) * h + agg)                   # (N, d_out)`;

function DomainsBlueprintSvg() {
  const panels = [
    {
      title: '1. Grid (CNN)',
      group: 'ℤ² Translation',
      sub: 'Fixed neighbors & order',
      color: 'var(--accent)',
      x: 12,
      kind: 'grid',
    },
    {
      title: '2. Set (DeepSets)',
      group: 'Sₙ Permutation',
      sub: 'Zero edges, arbitrary order',
      color: 'var(--teal)',
      x: 214,
      kind: 'set',
    },
    {
      title: '3. Graph (MPNN)',
      group: 'Sₙ + Topology',
      sub: 'Variable degree |N(v)|',
      color: 'var(--purple)',
      x: 416,
      kind: 'graph',
    },
    {
      title: '4. 3D Point Cloud',
      group: 'E(3) / SE(3)',
      sub: 'Rotations + translations',
      color: 'var(--ok)',
      x: 618,
      kind: 'cloud',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Euclidean grids, unordered sets, irregular graphs, and 3D geometric point clouds with their symmetry groups"
    >
      {panels.map((p) => (
        <g key={p.kind}>
          <rect x={p.x} y="10" width="190" height="182" rx="10" fill="var(--bg-elevated)" stroke={p.color} strokeWidth="1.4" />
          <text x={p.x + 95} y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={p.color}>
            {p.title}
          </text>
          <rect x={p.x + 16} y="38" width="158" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={p.x + 95} y="51" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {p.group}
          </text>

          {p.kind === 'grid' &&
            [0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={p.x + 56 + c * 27}
                  y={74 + r * 27}
                  width="23"
                  height="23"
                  rx="3"
                  fill={r === 1 && c === 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                  stroke={r === 1 && c === 1 ? 'var(--accent)' : 'var(--border-strong)'}
                />
              ))
            )}

          {p.kind === 'set' &&
            [
              [55, 88],
              [132, 82],
              [82, 130],
              [136, 132],
              [48, 128],
            ].map(([dx, dy], i) => (
              <circle key={`s-${i}`} cx={p.x + dx} cy={dy} r="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
            ))}

          {p.kind === 'graph' && (
            <>
              <line x1={p.x + 52} y1="88" x2={p.x + 102} y2="112" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={p.x + 102} y1="112" x2={p.x + 144} y2="82" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={p.x + 102} y1="112" x2={p.x + 132} y2="146" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={p.x + 52} y1="88" x2={p.x + 58} y2="142" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1={p.x + 58} y1="142" x2={p.x + 102} y2="112" stroke="var(--border-strong)" strokeWidth="1.8" />
              {[
                [52, 88],
                [102, 112],
                [144, 82],
                [132, 146],
                [58, 142],
              ].map(([dx, dy], i) => (
                <circle key={`g-${i}`} cx={p.x + dx} cy={dy} r="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
              ))}
            </>
          )}

          {p.kind === 'cloud' && (
            <>
              <line x1={p.x + 96} y1="112" x2={p.x + 96} y2="76" stroke="var(--ok)" strokeWidth="2" />
              <line x1={p.x + 96} y1="112" x2={p.x + 136} y2="128" stroke="var(--ok)" strokeWidth="2" />
              <line x1={p.x + 96} y1="112" x2={p.x + 56} y2="128" stroke="var(--ok)" strokeWidth="2" />
              <line x1={p.x + 96} y1="112" x2={p.x + 114} y2="144" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="3 2" />
              {[
                [96, 112, 10],
                [96, 76, 8],
                [136, 128, 8],
                [56, 128, 8],
                [114, 144, 7],
              ].map(([dx, dy, r], i) => (
                <circle key={`c-${i}`} cx={p.x + dx} cy={dy} r={r} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
              ))}
            </>
          )}

          <text x={p.x + 95} y="176" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {p.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SymmetryTaxonomySvg() {
  const rows = [
    { name: 'Grids (CNNs)', sym: 'Translation group (ℤ², +)', op: 'Shared kernel sliding', inv: 'Shift-equivariant map' },
    { name: 'Groups (G-CNNs)', sym: 'SO(2), C₄, E(3), SE(3)', op: 'Group conv / CG tensor', inv: 'Exact orbit equivariance' },
    { name: 'Graphs (MPNNs)', sym: 'Permutation Sₙ (PA Pᵀ)', op: 'Neighborhood aggregate', inv: 'Index-free node/graph' },
    { name: 'Geodesics (Mesh)', sym: 'Isometries / diffeomorphisms', op: 'Tangent / Laplace–Beltrami', inv: 'Intrinsic metric-based' },
    { name: 'Gauges (Manifolds)', sym: 'Local frame rotations SO(2)', op: 'Parallel transport conv', inv: 'Coordinate-free tangent' },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="The 5G Geometric Deep Learning blueprint table mapping domain to symmetry group and operator"
    >
      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="12" y="10" width="796" height="30" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="28" y="29" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">5G DOMAIN</text>
      <text x="184" y="29" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">SYMMETRY GROUP G</text>
      <text x="410" y="29" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">LINEAR EQUIVARIANT OP</text>
      <text x="618" y="29" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">INDUCTIVE INVARIANT</text>

      {rows.map((r, i) => {
        const y = 52 + i * 28;
        return (
          <g key={r.name}>
            {i % 2 === 1 && <rect x="18" y={y - 11} width="784" height="26" rx="4" fill="var(--bg-subtle)" />}
            <text x="28" y={y + 6} fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{r.name}</text>
            <text x="184" y={y + 6} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--purple)">{r.sym}</text>
            <text x="410" y={y + 6} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.op}</text>
            <text x="618" y={y + 6} fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">{r.inv}</text>
          </g>
        );
      })}
    </svg>
  );
}

function MpnnHandTraceSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Worked 4-node graph message passing numerical trace comparing GCN normalized sum and GIN raw sum"
    >
      {/* Left: Graph */}
      <rect x="12" y="10" width="320" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        4-Node Graph (Self-Loops Added: d̃ = [3,3,4,2])
      </text>
      <line x1="76" y1="68" x2="76" y2="148" stroke="var(--border-strong)" strokeWidth="2.2" />
      <line x1="76" y1="68" x2="178" y2="108" stroke="var(--accent)" strokeWidth="2.2" />
      <line x1="76" y1="148" x2="178" y2="108" stroke="var(--accent)" strokeWidth="2.2" />
      <line x1="178" y1="108" x2="274" y2="108" stroke="var(--warn)" strokeWidth="2.2" />
      {[
        { id: 0, x: 76, y: 68, h: 'h₀=2', d: 'd̃=3' },
        { id: 1, x: 76, y: 148, h: 'h₁=2', d: 'd̃=3' },
        { id: 2, x: 178, y: 108, h: 'h₂=4', d: 'd̃=4' },
        { id: 3, x: 274, y: 108, h: 'h₃=0', d: 'd̃=2' },
      ].map((n) => (
        <g key={`n-${n.id}`}>
          <circle cx={n.x} cy={n.y} r="22" fill={n.id === 2 ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={n.id === 2 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.8" />
          <text x={n.x} y={n.y - 2} textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{n.h}</text>
          <text x={n.x} y={n.y + 10} textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">{n.d}</text>
        </g>
      ))}
      <text x="172" y="185" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Edges: (0,1), (0,2), (1,2), (2,3) · target node v = 2
      </text>

      {/* Right: Message arithmetic */}
      <rect x="348" y="10" width="460" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="362" y="30" fontSize="9.8" fontWeight="700" fill="var(--text)">
        One-Layer Message Pass at Node 2 (W = 1, before activation)
      </text>

      <rect x="362" y="46" width="432" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="374" y="63" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        GCN Normalized Sum:  Σ (1 / √(d̃_u · d̃_2)) · h_u⁽⁰⁾
      </text>
      <text x="374" y="79" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        2/√12 + 2/√12 + 4/√16 + 0/√8 = 0.577 + 0.577 + 1.000 + 0
      </text>
      <text x="374" y="95" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ⇒ h₂⁽¹⁾ = 2.155   (h₀⁽¹⁾ = h₁⁽¹⁾ = 2.488, h₃⁽¹⁾ = 1.414)
      </text>

      <rect x="362" y="114" width="432" height="68" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="374" y="131" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        GIN Unweighted Sum (ε=0): h₂⁽¹⁾ = 2 + 2 + 4 + 0 = 8.000
      </text>
      <text x="374" y="148" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        GraphSAGE Mean (excl. self): (2 + 2 + 0)/3 = 1.333 || h₂=4
      </text>
      <text x="374" y="166" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Notice node 3 pulls value 1.414 from hub 2 even though h₃⁽⁰⁾ = 0!
      </text>
    </svg>
  );
}

function GatVsGatV2Svg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of isotropic GCN weights, static GAT attention ordering, and dynamic GATv2 query-dependent attention"
    >
      {[
        {
          title: 'GCN (Isotropic)',
          x: 12,
          color: 'var(--text-muted)',
          eq: 'α_ij = 1 / √(d̃_i d̃_j)',
          note1: 'Structure only — ignores features',
          note2: 'Cannot down-weight noisy edge',
          rank: 'Fixed by degree',
          soft: 'var(--bg-subtle)',
          border: 'var(--border-strong)',
        },
        {
          title: 'GAT (Static, 2018)',
          x: 282,
          color: 'var(--warn)',
          eq: 'LeakyReLU(a₁ᵀWh_i + a₂ᵀWh_j)',
          note1: 'Linear layers collapse before act!',
          note2: 'argmax_j α_ij independent of i',
          rank: 'Static global key rank',
          soft: 'var(--warn-soft)',
          border: 'var(--warn-border)',
        },
        {
          title: 'GATv2 (Dynamic, 2022)',
          x: 552,
          color: 'var(--ok)',
          eq: 'aᵀ LeakyReLU(W [h_i || h_j])',
          note1: 'Nonlinearity sits between a and W',
          note2: 'Query i changes neighbor ranking',
          rank: 'True dynamic attention',
          soft: 'var(--ok-soft)',
          border: 'var(--ok-border)',
        },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="12" width="256" height="174" rx="10" fill="var(--bg-elevated)" stroke={c.color} strokeWidth="1.5" />
          <text x={c.x + 128} y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill={c.color}>
            {c.title}
          </text>
          <rect x={c.x + 16} y="48" width="224" height="36" rx="6" fill={c.soft} stroke={c.border} />
          <text x={c.x + 128} y="70" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.eq}
          </text>
          <text x={c.x + 22} y="106" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {c.note1}
          </text>
          <text x={c.x + 22} y="126" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {c.note2}
          </text>
          <rect x={c.x + 16} y="144" width="224" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={c.x + 128} y="162" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill={c.color}>
            {c.rank}
          </text>
        </g>
      ))}
    </svg>
  );
}

function GraphGpsBlockSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="GraphGPS hybrid layer combining local MPNN branch, global attention branch, and positional/structural encodings"
    >
      <rect x="14" y="10" width="792" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="30" y="30" fontSize="10" fontWeight="700" fill="var(--accent)">
        GraphGPS Hybrid Layer:  X⁽ˡ⁺¹⁾ = MLP( LN(H_M⁽ˡ⁾ + H_T⁽ˡ⁾) )
      </text>

      {/* Input */}
      <rect x="30" y="78" width="136" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="98" y="101" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h_v⁽ˡ⁾ || PE/SE
      </text>
      <text x="98" y="119" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        LapPE / RWSE (N, d)
      </text>

      {/* Arrows split */}
      <path d="M166 107 L206 72" stroke="var(--accent)" strokeWidth="1.8" fill="none" />
      <path d="M166 107 L206 142" stroke="var(--purple)" strokeWidth="1.8" fill="none" />

      {/* Local MPNN */}
      <rect x="208" y="46" width="236" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="326" y="68" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Local Branch: MPNN (GINE / PNA)
      </text>
      <text x="326" y="84" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        O(|E|·d) · exact bond/edge bias e_ij
      </text>

      {/* Global Attention */}
      <rect x="208" y="116" width="236" height="52" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="326" y="138" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Global Branch: Attn / Exphormer
      </text>
      <text x="326" y="154" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        O(N²) dense or O(N+E) expander sparse
      </text>

      {/* Merge arrows */}
      <path d="M444 72 L488 107" stroke="var(--accent)" strokeWidth="1.8" fill="none" />
      <path d="M444 142 L488 107" stroke="var(--purple)" strokeWidth="1.8" fill="none" />

      {/* Sum + Norm */}
      <rect x="490" y="78" width="128" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="554" y="101" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sum + Res + LN
      </text>
      <text x="554" y="119" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        H_M + H_T
      </text>

      <line x1="618" y1="107" x2="648" y2="107" stroke="var(--text-muted)" strokeWidth="1.8" />

      {/* FFN */}
      <rect x="650" y="78" width="138" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="719" y="101" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        FFN → X⁽ˡ⁺¹⁾
      </text>
      <text x="719" y="119" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1-hop exact + global
      </text>
    </svg>
  );
}

export const geometricBlueprintAndMpnnTopic: Topic = {
  id: 'dl-07-gdl-mpnn',
  number: '7.1',
  title: 'Geometric Deep Learning Blueprint, DeepSets & Message-Passing Neural Networks',
  summary:
    'Klein/Bronstein 5G symmetry blueprint, DeepSets universal permutation invariance, MPNN paradigm (GCN normalized Laplacian, GraphSAGE inductive sampling, GAT/GATv2 dynamic attention), Graph Transformers (LapPE/RWSE, Graphormer, GraphGPS, Exphormer), and linear-time Graph-Mamba.',
  status: 'ready',
  sections: [
    {
      id: 'dl-07-klein-blueprint-deepsets',
      number: '7.1.1',
      title: 'Klein/Bronstein Symmetry Blueprint & Sets (DeepSets)',
      depth: 'concept',
      summary:
        'Why Euclidean CNNs break on non-grid data, the formal 5G Geometric Deep Learning blueprint (group invariance vs. equivariance), Zaheer et al. DeepSets universal characterization, and multiset pooling counterexamples.',
      prerequisites: ['Chapter 4 (CNNs & Translation Equivariance)', 'Chapter 6 (Self-Attention)'],
      terms: [
        'Geometric Deep Learning',
        'Erlangen Program',
        'Permutation Equivariance',
        'Permutation Invariance',
        'DeepSets',
        'Multiset',
      ],
      slides: [
        {
          id: 'why-grids-fail-irregular-domains',
          title: 'Why Euclidean Grids Fail on Sets, Graphs & Molecules',
          subtitle: 'Permuting node indices scrambles the adjacency matrix without changing the object',
          tag: 'Stage 1 · Intuition',
          fragments: 2,
          takeaway:
            'A molecule or social network has no canonical "top-left pixel" — changing node numbering permutes A to PAPᵀ while leaving the graph physically identical.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DomainsBlueprintSvg />
              <Fragment index={1}>
                <div className="panel-grid-2">
                  <div className="panel-box">
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Worked Example: Permuting a 3-Node Path P₃
                    </div>
                    <MathFormula
                      tex="A = \begin{bmatrix}0&1&0\\1&0&1\\0&1&0\end{bmatrix} \xrightarrow{\text{swap } 0 \leftrightarrow 1} PAP^\top = \begin{bmatrix}0&1&1\\1&0&0\\1&0&0\end{bmatrix}"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Both matrices represent the exact same 2-edge chain — yet flattening <code>A</code> into an MLP produces completely different activations.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--danger)' }}>
                      Two Breakdowns of Standard 2D Convolutions
                    </div>
                    <ul style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', paddingLeft: '1.1rem' }}>
                      <li><strong>Adjacency matrix A ∈ {'{'}0,1{'}'}<sup>N×N</sup>:</strong> <code>A_ij = 1</code> iff an edge links nodes <code>i</code> and <code>j</code>; a permutation matrix <code>P</code> swaps node labels via <code>PAPᵀ</code> and reorders node features <code>X ∈ ℝ<sup>N×d</sup></code> via <code>PX</code>.</li>
                      <li><strong>Variable degree &amp; no order:</strong> pixels have 8 ordered neighbors; a graph hub may have 5,000 unordered ones with no “left” or “up” filter slot.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Curse of Dimensionality Without Symmetry">
                  On N nodes there are <strong>N!</strong> equivalent indexings (at N = 20, 20! ≈ 2.4 × 10¹⁸). Baking permutation symmetry directly into the layer shares weights across all N! orderings instead of burning sample complexity memorizing them.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk across the four panels above from left to right. Images live on regular Euclidean lattices (Panel 1) where every pixel has a fixed directional stencil — left, right, up, down — so a 3×3 convolution can safely learn distinct weights per slot. Unordered sets (Panel 2), irregular graphs (Panel 3), and 3D molecular point clouds (Panel 4) lose that canonical layout: they have variable neighborhood sizes and no natural “top-left” starting point.
              </p>
              <p>
                In the worked 3-node path <code>P₃</code>, swapping node IDs 0 and 1 transforms the adjacency matrix <code>A</code> (where <code>A_ij = 1</code> marks an edge) into <code>PAPᵀ</code>. Both matrices describe the exact same physical chain, yet flattening <code>A</code> into a dense MLP (Chapter 1) scrambles the input columns and triggers completely different weights. Baking the symmetry group into the layer shares weights across all <code>N!</code> re-labelings automatically.
              </p>
            </div>
          ),
          references: [
            { label: 'Geometric Deep Learning: Grids, Groups, Graphs, Geodesics, and Gauges', authors: 'Bronstein, Bruna, Cohen, Veličković', venue: 'arXiv', year: 2021 },
          ],
        },
        {
          id: 'klein-bronstein-gdl-blueprint',
          title: 'Klein’s Erlangen Program & the 5G Geometric Blueprint',
          subtitle: 'Formalizing invariance, equivariance, and scale separation across symmetry groups',
          tag: 'Stage 2 · Formal Theory',
          fragments: 2,
          takeaway:
            'Every geometric architecture pairs a symmetry group G with equivariant linear/local layers, pointwise nonlinearities, and an invariant global readout.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SymmetryTaxonomySvg />
              <Fragment index={1}>
                <div className="panel-grid-2">
                  <div className="panel-box">
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Group Invariance (Output Unchanged)
                    </div>
                    <MathFormula tex="f(\rho(g)\,x) = f(x) \qquad \forall g \in G" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A scalar graph/molecule label (toxicity, formation energy, total charge) stays fixed when we permute nodes (<code>P ∈ Sₙ</code>) or rotate the molecule (<code>R ∈ SO(3)</code>).
                    </div>
                  </div>
                  <div className="panel-box">
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--purple)' }}>
                      Group Equivariance (Output Transforms Identically)
                    </div>
                    <MathFormula tex="f(\rho_{\text{in}}(g)\,x) = \rho_{\text{out}}(g)\,f(x) \qquad \forall g \in G" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Per-node embeddings permute identically (<code>PF(X)</code>), and 3D atomic forces rotate identically (<code>RF(x)</code>) with the input frame.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Composition Recipe (Bronstein et al., 2021)">
                  Stacking <strong>equivariant</strong> layers <code>F = F_L ∘ ⋯ ∘ F_1</code> preserves equivariance by closure: <code>F_2(F_1(gx)) = F_2(gF_1(x)) = gF_2(F_1(x))</code>. Apply a global invariant readout <strong>only at the end</strong> (or inject invariant scalars into equivariant gates) so spatial structure is never destroyed prematurely.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Inspired by Felix Klein’s 1872 Erlangen Program — which classified geometries by their transformation groups — Bronstein et al. (2021) unify deep learning across five domains shown in the table above (the “5Gs”): Grids (translations <code>ℤ²</code>), Groups (rotations like <code>SO(2)</code>, <code>E(3)</code>, <code>SE(3)</code>), Graphs (node permutations <code>Sₙ</code>), Geodesics (isometries on curved meshes), and Gauges (local tangent-frame rotations).
              </p>
              <p>
                Keep the two symmetry equations razor-sharp: <strong>invariance</strong> means transforming the input leaves the output unchanged (e.g., a molecule’s total energy scalar); <strong>equivariance</strong> means transforming the input transforms the output the exact same way (e.g., rotating a molecule rotates its predicted force vectors). Crucially, pointwise activations like ReLU commute with permutations (<code>ReLU(PX) = P ReLU(X)</code>) but <em>not</em> with arbitrary 3D rotations — which is why 3D equivariant layers must apply nonlinearities only to invariant norms or scalars.
              </p>
            </div>
          ),
        },
        {
          id: 'deepsets-theorem-and-derivation',
          title: 'DeepSets: Universal Characterization of Permutation-Invariant Functions',
          subtitle: 'Sets as edgeless graphs — proving the sum-decomposition theorem (Zaheer et al., 2017)',
          tag: 'Stage 2 · Theorem & Proof',
          fragments: 1,
          takeaway:
            'Every continuous permutation-invariant set function on countable or compact domains decomposes into ρ(∑ᵢ φ(xᵢ)) — the theoretical spine of GNN neighborhood aggregation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', background: 'var(--bg-subtle)', padding: '0.45rem 0.7rem', borderRadius: 6, border: '1px solid var(--border-strong)' }}>
                <strong>Definition — DeepSets:</strong> Treat an unordered set <code>X = {'{'}x₁, …, xₙ{'}'}</code> (<code>xᵢ ∈ ℝ<sup>d_x</sup></code>) as an edgeless graph. Encode each element independently with <code>φ: ℝ<sup>d_x</sup> → ℝ<sup>d_φ</sup></code>, <strong>sum</strong> across elements, and apply readout MLP <code>ρ: ℝ<sup>d_φ</sup> → ℝ<sup>d_out</sup></code>. A <em>multiset</em> keeps duplicates (so <code>{'{'}{'{'}a, a{'}'}{'}'} ≠ {'{'}{'{'}a{'}'}{'}'}</code>) while ignoring order.
              </div>
              <Derivation
                title="DeepSets Universal Representation Proof Sketch (Zaheer et al., NeurIPS 2017)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Target Symmetry Condition',
                    tex: 'f(\\{x_1, \\dots, x_n\\}) = f(x_{\\pi(1)}, \\dots, x_{\\pi(n)}) \\quad \\forall \\pi \\in S_n',
                    note: 'The output depends only on the multiset of elements — multiplicity matters, order does not.',
                  },
                  {
                    label: '2. Countable Universe Encoding (Exact Injectivity)',
                    tex: 'X \\subset \\mathfrak{X} \\text{ countable} \\implies \\exists\\, c: \\mathfrak{X} \\to \\mathbb{N},\\quad \\phi(x) = 4^{-c(x)}',
                    note: 'For sets of fixed bounded size (or base-N digits for multisets), each distinct multiset maps to a unique base-expansion real number Σᵢ φ(xᵢ).',
                  },
                  {
                    label: '3. Continuous Case on Compact [0, 1]ⁿ (Symmetric Polynomials)',
                    tex: 'p_k(X) = \\sum_{i=1}^n x_i^k,\\quad \\phi(x) = [x, x^2, \\dots, x^n]^\\top \\in \\mathbb{R}^n',
                    note: 'By Newton’s identities, the first n power-sum polynomials uniquely determine the elementary symmetric polynomials and hence the roots (the multiset X).',
                  },
                  {
                    label: '4. Readout Recovery via ρ',
                    tex: 'f(X) = \\rho\\!\\left(\\sum_{i=1}^n \\phi(x_i)\\right), \\qquad \\text{embedding dim } d_\\phi \\ge n \\text{ for exact continuity}',
                    note: 'By Stone–Weierstrass, any continuous symmetric function is approximated arbitrarily well by ρ(Σᵢ φ(xᵢ)) — proving sum pooling is universally expressive.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Latent Dimension Catch (Wagstaff et al., 2019)">
                  In continuous domains of size n, exact universal representation with continuous φ and ρ requires latent dimension <strong>d_φ ≥ n</strong> (or n·d_x for vector elements). Compressing a set of 100 atoms through a 16-dim DeepSets sum bottleneck creates provable collisions.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                A set is simply a graph with zero edges. Walk through the four derivation steps: Step 1 states the permutation-invariance target (any reordering <code>π ∈ Sₙ</code> gives the same output). Step 2 proves exact injectivity on countable domains by assigning each unique element a distinct digit power <code>4⁻ᶜ⁽ˣ⁾</code> so no two multisets sum to the same number (for multiplicities above 3, simply raise the base beyond max multiplicity). Step 3 handles continuous real values via Newton’s power-sum polynomials <code>∑ xᵢᵏ</code>, and Step 4 wraps the sum in a readout MLP <code>ρ</code>.
              </p>
              <p>
                Why does this anchor all of Chapter 7? Because every node’s neighborhood <code>𝒩(v)</code> is a <strong>multiset</strong> of neighbor feature vectors. DeepSets directly proves why summing transformed neighbors preserves full neighborhood structure — and watch the latent-width pitfall (<code>d_φ ≥ n</code>) when compressing large continuous sets!
              </p>
            </div>
          ),
          references: [
            { label: 'Deep Sets', authors: 'Zaheer, Kottur, Ravanbakhsh, Poczos, Salakhutdinov, Smola', venue: 'NeurIPS', year: 2017 },
          ],
        },
        {
          id: 'deepsets-to-self-attention-and-pooling',
          title: 'Multiset Pooling Collisions & Connection to Self-Attention',
          subtitle: 'Hand-tracing SUM vs. MEAN vs. MAX, and viewing Transformers as complete-graph GNNs',
          tag: 'Stage 3 · Mechanism',
          fragments: 1,
          takeaway:
            'MEAN forgets set cardinality, MAX forgets multiplicity, while SUM preserves full multiset counts — and positional-encoding-free Self-Attention is an equivariant set operator.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Pooling Expressivity Trace on Distinct Multisets (1-hot: a=[1,0], b=[0,1])"
                columns={['Multiset / Aggregator', 'Pooled Output', 'Multiplicity Preserved?']}
                steps={[
                  {
                    label: 'Equal-Ratio Test',
                    summary: 'Compare S₁ = {a, b} (size 2) vs. S₂ = {a, a, b, b} (size 4). Notice MEAN collapses them identically!',
                    status: 'fault',
                    state: {
                      'SUM(S₁) vs SUM(S₂)': '[1, 1]  vs.  [2, 2]   (DISTINGUISHED)',
                      'MEAN(S₁) vs MEAN(S₂)': '[0.5, 0.5]  vs.  [0.5, 0.5]   (COLLISION!)',
                      'MAX(S₁) vs MAX(S₂)': '[1, 1]  vs.  [1, 1]   (COLLISION!)',
                      'Size |S₁| vs |S₂|': '2  vs.  4   (lost by MEAN & MAX)',
                    },
                  },
                  {
                    label: 'Skewed-Count Test',
                    summary: 'Compare S₁ = {a, b} vs. S₃ = {a, a, b}. MEAN distinguishes them, but MAX still collapses to the unique support set.',
                    status: 'normal',
                    state: {
                      'SUM(S₁) vs SUM(S₃)': '[1, 1]  vs.  [2, 1]   (DISTINGUISHED)',
                      'MEAN(S₁) vs MEAN(S₃)': '[0.5, 0.5]  vs.  [0.67, 0.33]   (DISTINGUISHED)',
                      'MAX(S₁) vs MAX(S₃)': '[1, 1]  vs.  [1, 1]   (COLLISION!)',
                      'Support set unique(S)': '{a, b} for both S₁ and S₃',
                    },
                  },
                  {
                    label: 'Self-Attention View',
                    summary: 'Remove RoPE/PE from Chapter 6 Self-Attention: softmax(QKᵀ/√d)V becomes a pairwise permutation-equivariant GNN on the complete graph Kₙ.',
                    status: 'ok',
                    state: {
                      'Symmetry of Attn(PX)': 'P · Attn(X)   (exact Sₙ equivariance!)',
                      'Graph equivalent': 'Weighted message passing on complete graph Kₙ',
                      'Edge weight α_ij': 'softmax_j(q_i · k_j / √d_k)   (feature-adaptive)',
                      'Missing ingredient': 'No explicit edge topology A (unless biased/masked)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="DeepSets → GNN → Transformer Unification">
                  <strong>DeepSets</strong> (global pool, zero edges) → <strong>MPNN / GAT</strong> (sparse edges E) → <strong>Self-Attention</strong> (complete graph Kₙ with learned soft edges α_ij). Adding positional encodings breaks Sₙ symmetry intentionally for 1D text sequences (Chapter 6).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the striking duality with Chapter 6: a Transformer without positional encoding is strictly permutation-equivariant because <code>softmax((PX)(PX)ᵀ)PV = P softmax(XXᵀ)V</code>. In geometric terms, it is simply a message-passing network running on the fully connected graph Kₙ.
              </p>
              <p>
                For pure set pooling, MEAN throws away total cardinality (two identical copies look like one), and MAX throws away counts entirely (keeping only the presence indicator of each feature). SUM keeps both count and proportion — which is why chemical property prediction (e.g., total energy scales with atom count!) relies heavily on sum readout.
              </p>
            </div>
          ),
        },
        {
          id: 'check-gdl-deepsets-equivariance',
          title: 'Retrieval Check: Symmetry Groups & DeepSets',
          subtitle: 'Verify invariance vs. equivariance and pooling injectivity',
          tag: 'Check 7.1.1',
          visual: (
            <CheckQuestion
              scenario="A DeepSets model predicts molecular solvation energy (scalar) from N unordered atoms, replacing SUM pooling with MEAN pooling."
              prompt="Which statement accurately describes BOTH its symmetry class and the failure mode introduced by MEAN pooling?"
              options={[
                { id: 'a', label: 'The layer is permutation-equivariant, and MEAN pooling loses information only when the atom count N is an odd prime integer.' },
                { id: 'b', label: 'The model is permutation-invariant, and MEAN pooling merges multisets with identical ratios (e.g., {a, b} vs. {a, a, b, b}).' },
                { id: 'c', label: 'The model is E(3)-equivariant, and MEAN pooling preserves exact total atom counts whenever input vectors are normalized.' },
                { id: 'd', label: 'Replacing SUM with MEAN breaks permutation symmetry completely because dividing by N depends on the node index ordering.' },
              ]}
              correctId="b"
              explanation="A scalar readout over a set is permutation-invariant: f(PX) = f(X). MEAN pooling remains permutation-invariant, yet it destroys cardinality — {a, b} and {a, a, b, b} both average to [0.5, 0.5], making it impossible to distinguish dimers from monomers without feeding N explicitly."
            />
          ),
          notes: (
            <p>
              Remember the quick rule: scalar graph outputs are invariant, node/vector outputs are equivariant. MEAN pooling stays invariant but loses multiplicity ratios (monomer vs. dimer collision).
            </p>
          ),
        },
      ],
    },
    {
      id: 'dl-07-mpnn-gcn-sage-gat',
      number: '7.1.2',
      title: 'Message-Passing Neural Networks: GCN, GraphSAGE & GAT',
      depth: 'mechanism',
      summary:
        'General MPNN equations with a hand-traceable 4-node pass, Kipf & Welling GCN normalized-Laplacian derivation, GraphSAGE inductive sampling, PyTorch scatter-add implementation, GAT vs. GATv2 dynamic attention, and neighbor explosion metrics.',
      prerequisites: ['Section 7.1.1 (DeepSets)', 'Linear Algebra (Symmetric Eigenvalues & Laplacians)'],
      terms: [
        'MPNN',
        'GCN',
        'Normalized Laplacian',
        'Renormalization Trick',
        'GraphSAGE',
        'GAT',
        'GATv2',
        'Neighbor Explosion',
      ],
      slides: [
        {
          id: 'mpnn-general-paradigm-hand-trace',
          title: 'The MPNN Paradigm: Hand-Traceable 1-Hop Numerical Pass',
          subtitle: 'Unifying local graph layers via MSG, AGG, and UPD (Gilmer et al., ICML 2017)',
          tag: 'Stage 1 · Intuition',
          fragments: 2,
          takeaway:
            'One MPNN layer exchanges messages strictly across incident edges — depth L expands every node’s receptive field to its L-hop neighborhood.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MpnnHandTraceSvg />
              <Fragment index={1}>
                <div className="panel-box">
                  <MathFormula
                    tex="m_v^{(l)} = \bigoplus_{u \in \mathcal{N}(v)} \mathrm{MSG}^{(l)}\!\left(h_v^{(l-1)}, h_u^{(l-1)}, e_{uv}\right), \qquad h_v^{(l)} = \mathrm{UPD}^{(l)}\!\left(h_v^{(l-1)}, m_v^{(l)}\right)"
                    display
                  />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                    <strong>MPNN (Message-Passing Neural Network):</strong> <code>h_v⁽ˡ⁾ ∈ ℝ<sup>d_l</sup></code> is node <code>v</code>’s embedding at layer <code>l</code>, <code>𝒩(v)</code> is its 1-hop neighbor set, <code>e_uv ∈ ℝ<sup>d_e</sup></code> is the optional edge feature, and <code>⊕</code> is a permutation-invariant aggregator (SUM, MEAN, MAX, or softmax-weighted sum).
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Three Specializations of One Template">
                  <strong>GCN</strong> (Graph Convolutional Network) sets isotropic weight <code>1/√(d̃_u d̃_v)</code> with self-loop; <strong>GraphSAGE</strong> separates self <code>h_v</code> from sampled neighbor <code>AGG</code>; <strong>GAT/GATv2</strong> learns anisotropic edge attention <code>α_uv</code> from node/edge features.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Gilmer et al. (ICML 2017) showed that nearly all modern GNNs share the exact same three-stage Message Passing Neural Network (MPNN) loop: <strong>MSG</strong> builds a vector along each edge <code>(u → v)</code>, <strong>AGG (⊕)</strong> pools incoming messages at destination <code>v</code> in an order-independent way, and <strong>UPD</strong> combines that summary with <code>v</code>’s previous state.
              </p>
              <p>
                Trace the 4-node graph on the left panel by hand. Adding self-loops gives degrees <code>d̃ = [3, 3, 4, 2]</code>. At hub node 2 (<code>h₂⁽⁰⁾ = 4</code>), the GCN panel on the right multiplies each neighbor (including self) by <code>1/√(d̃_u · d̃₂)</code>: <code>2/√12 + 2/√12 + 4/√16 + 0/√8 = 2.155</code>. Compare that to GIN’s raw sum (<code>8.000</code>) and GraphSAGE’s neighbor-only mean (<code>1.333</code>, kept separate from self <code>h₂ = 4</code>). Meanwhile, leaf node 3 started at <code>0</code> yet pulls <code>4/√8 ≈ 1.414</code> from node 2 in just one hop!
              </p>
            </div>
          ),
          references: [
            { label: 'Neural Message Passing for Quantum Chemistry', authors: 'Gilmer, Schoenholz, Riley, Vinyals, Dahl', venue: 'ICML', year: 2017 },
          ],
        },
        {
          id: 'gcn-spectral-laplacian-derivation',
          title: 'GCN Derivation: From Spectral Laplacian Filtering to Spatial Propagation',
          subtitle: 'Chebyshev 1st-order truncation & the renormalization trick (Kipf & Welling, ICLR 2017)',
          tag: 'Stage 2 · Formal Derivation',
          fragments: 1,
          takeaway:
            'Kipf & Welling GCN is a 1st-order low-pass spectral filter on the symmetrically normalized graph Laplacian — cheap at O(|E|d + |V|d²), no eigendecomposition needed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', background: 'var(--bg-subtle)', padding: '0.45rem 0.7rem', borderRadius: 6, border: '1px solid var(--border-strong)' }}>
                <strong>Symbol &amp; Shape Key:</strong> <strong>Degree matrix</strong> <code>D = diag(d₁,…,d_N) ∈ ℝ<sup>N×N</sup></code> with <code>d_i = Σ_j A_ij</code>; <strong>normalized Laplacian</strong> <code>ℒ = I_N − D⁻¹/²AD⁻¹/²</code> measures how strongly each node differs from its degree-normalized neighbors; layer state <code>H⁽ˡ⁾ ∈ ℝ<sup>N×d_in</sup></code> and weight <code>W⁽ˡ⁾ ∈ ℝ<sup>d_in×d_out</sup></code>.
              </div>
              <Derivation
                title="Deriving the GCN Layer from Graph Fourier Filtering"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Normalized Graph Laplacian & Eigendecomposition',
                    tex: '\\mathcal{L} = I_N - D^{-1/2} A D^{-1/2} = U \\Lambda U^\\top, \\qquad 0 = \\lambda_1 \\le \\dots \\le \\lambda_N \\le 2',
                    note: 'The eigenvectors U form the graph Fourier basis; small λ correspond to smooth low-frequency signals across connected communities.',
                  },
                  {
                    label: '2. Truncated K=1 Chebyshev Polynomial Filter',
                    tex: 'g_\\theta \\star x \\approx \\theta_0 x + \\theta_1 (\\mathcal{L} - I_N) x = \\theta_0 x - \\theta_1 D^{-1/2} A D^{-1/2} x',
                    note: 'Approximating spectral filter g_θ(Λ) avoids O(N³) eigendecomposition and guarantees strictly 1-hop spatial locality.',
                  },
                  {
                    label: '3. Parameter Sharing (θ = θ₀ = −θ₁)',
                    tex: 'g_\\theta \\star x \\approx \\theta \\left(I_N + D^{-1/2} A D^{-1/2}\\right) x',
                    note: 'Reduces overfitting on small graphs, but eigenvalues now lie in [0, 2] — causing exploding gradients when stacked!',
                  },
                  {
                    label: '4. Renormalization Trick (Self-Loops)',
                    tex: 'I_N + D^{-1/2} A D^{-1/2} \\;\longrightarrow\\; \\tilde{D}^{-1/2} \\tilde{A} \\tilde{D}^{-1/2}, \\quad \\tilde{A} = A + I_N,\\; \\tilde{D}_{ii} = \\sum_j \\tilde{A}_{ij}',
                    note: 'Pulls eigenvalues strictly inside (−1, 1], giving the final GCN layer: H⁽ˡ⁺¹⁾ = σ(D̃⁻¹/²ÂD̃⁻¹/² H⁽ˡ⁾ W⁽ˡ⁾).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Low-Pass Inductive Bias (Great for Homophily, Fatal for Heterophily)">
                  Because <code>D̃⁻¹/²ÂD̃⁻¹/²</code> shrinks high-frequency modes (large λ ≈ 2) faster than smooth modes (λ ≈ 0), GCN acts as a smoothing filter: ideal when neighbors share labels (<strong>homophily</strong>), poor when edges connect opposite labels (<strong>heterophily</strong>, e.g., fraudsters calling benign users).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through the four derivation steps in order. Step 1 defines the symmetrically normalized graph Laplacian <code>ℒ = I_N − D⁻¹/²AD⁻¹/²</code>, whose eigenvectors act like sine/cosine frequencies on a graph and whose eigenvalues sit neatly in <code>[0, 2]</code>. Step 2 truncates a spectral graph filter to a <code>K=1</code> Chebyshev polynomial so you never pay <code>O(N³)</code> eigendecomposition — only 1-hop neighbor messages!
              </p>
              <p>
                Step 3 ties <code>θ₀ = −θ₁</code> to cut parameters, leaving <code>I_N + D⁻¹/²AD⁻¹/²</code>, whose top eigenvalue hits <code>2</code> (causing exploding norms across depth). Step 4 applies Kipf &amp; Welling’s <strong>renormalization trick</strong>: fold the identity inside as self-loops <code>Â = A + I_N</code> and recompute degrees <code>D̃</code>, clamping eigenvalues inside <code>(−1, 1]</code>. Note that assuming the entire <code>Â</code> fits in memory makes vanilla GCN <strong>transductive</strong> unless paired with sampling.
              </p>
            </div>
          ),
          references: [
            { label: 'Semi-Supervised Classification with Graph Convolutional Networks', authors: 'Kipf, Welling', venue: 'ICLR', year: 2017 },
          ],
        },
        {
          id: 'graphsage-inductive-sampling-code',
          title: 'Inductive GraphSAGE & Sparse Tensor Implementation',
          subtitle: 'Separating ego/neighbor channels + scatter-add PyTorch MPNN kernel (N, d) & (2, E)',
          tag: 'Stage 3 · Code & Shapes',
          fragments: 1,
          takeaway:
            'Real GNNs never materialize an N×N dense matrix (O(N²) OOM at N=10M): sparse COO edge_index (2, E) with scatter_add_ runs in O(|E|d) memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Sparse COO Scatter-Add MPNN: GCN vs. GraphSAGE vs. GIN"
                filename="mpnn_layers.py"
                language="python"
                code={MPNN_PYTORCH_CODE}
                steps={[
                  {
                    title: 'Unpack Sparse Graph Tensors',
                    lines: [1, 2, 3, 4],
                    tag: 'O(|E|) memory',
                    explanation: 'h has shape (N, d_in) and edge_index has shape (2, E) storing [src, dst] integer indices. At N = 1M nodes, a dense adjacency matrix would eat 4 TB in FP32; COO edge_index takes only ~80 MB for 10M edges.',
                  },
                  {
                    title: 'Compute In-Degrees via scatter_add_',
                    lines: [7, 8],
                    tag: 'Degree norm',
                    explanation: 'Count incoming edges per destination node dst with a single vectorized scatter_add_ pass. Clamp at min=1 so isolated degree-0 nodes never divide by zero (NaN!).',
                  },
                  {
                    title: 'GCN Symmetric Laplacian Branch',
                    lines: [10, 11, 12, 13, 14, 15, 16, 17],
                    tag: 'Isotropic',
                    explanation: 'Note we apply the linear projection h @ W_msg BEFORE indexing [src] when d_out <= d_in (saves memory on edge tensors!). Weight each edge by 1/√(d_u d_v) and sum into dst.',
                  },
                  {
                    title: 'GraphSAGE Inductive Concat/Sum Branch',
                    lines: [19, 20, 21, 22, 23, 24, 25, 26],
                    tag: 'Heterophily-friendly',
                    explanation: 'Crucial difference from GCN: self-features h @ W_self and mean-neighbor features agg @ W_msg use SEPARATE weights (equivalent to concatenation [h_v || agg_v] W), enabling inductive generalization to unseen nodes and better heterophily handling.',
                  },
                  {
                    title: 'GIN Injective Multiset Sum',
                    lines: [28, 29, 30, 31, 32],
                    tag: '1-WL max',
                    explanation: 'Drops degree normalization completely so multiplicity is preserved, weights the center node by (1 + eps), and passes through a multi-layer MLP (at least 2 layers, not a single linear map!) per Xu et al. (2019).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="GraphSAGE (SAmple and aggreGatE — Hamilton et al., NeurIPS 2017)">
                  Unlike transductive GCN, GraphSAGE learns <strong>inductive</strong> aggregator weights that generalize to unseen nodes. To train on billion-edge graphs, it samples a fixed fanout <code>S_l</code> of neighbors per hop (e.g., <code>S_1=25, S_2=10</code>) instead of expanding full adjacency rows — bounding per-node compute independent of hub degree.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through the five code steps of <code>mpnn_layer_scatter</code>. First, we unpack sparse node features <code>h: (N, d_in)</code> and COO edges <code>edge_index: (2, E)</code> — avoiding an <code>N×N</code> dense adjacency matrix that would OOM instantly at <code>N = 1M</code>. Second, <code>scatter_add_</code> computes in-degrees in one vectorized pass; notice <code>deg.clamp(min=1)</code> guards against isolated cold-start nodes that would otherwise divide by zero and inject silent <code>NaN</code>s across the whole batch.
              </p>
              <p>
                In the GCN branch, applying <code>h @ W_msg</code> <em>before</em> indexing <code>[src]</code> (when <code>d_out ≤ d_in</code>) avoids multiplying a huge edge-materialized tensor. In GraphSAGE, separate <code>W_self</code> and <code>W_msg</code> matrices preserve each node’s own identity (great for heterophily and inductive generalization), while GIN drops degree normalization completely to keep multiset sums injective.
              </p>
            </div>
          ),
          references: [
            { label: 'Inductive Representation Learning on Large Graphs', authors: 'Hamilton, Ying, Leskovec', venue: 'NeurIPS', year: 2017 },
          ],
        },
        {
          id: 'gat-and-gatv2-dynamic-attention',
          title: 'GAT vs. GATv2: Static vs. Dynamic Anisotropic Attention',
          subtitle: 'Why moving LeakyReLU before aᵀ unlocks query-dependent ranking (Brody et al., ICLR 2022)',
          tag: 'Stage 3 · Internals',
          fragments: 2,
          takeaway:
            'Original GAT applies two consecutive linear transforms before LeakyReLU, freezing neighbor rankings independent of the query node — GATv2 fixes this with zero extra FLOPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GatVsGatV2Svg />
              <Fragment index={1}>
                <div className="panel-box">
                  <MathFormula
                    tex="\text{GAT: } e(h_i, h_j) = \mathrm{LeakyReLU}\!\left(a^\top [W h_i \| W h_j]\right) = \mathrm{LeakyReLU}\!\left(\underbrace{a_1^\top W h_i}_{\text{shift!}} + a_2^\top W h_j\right)"
                    display
                  />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                    <strong>GAT (Graph Attention Network):</strong> Projects <code>h_i, h_j ∈ ℝ<sup>d</sup></code> via <code>W ∈ ℝ<sup>d′×d</sup></code>, scores edge <code>(i,j)</code> with <code>a ∈ ℝ<sup>2d′</sup></code>, and normalizes weights via <code>α_ij = softmax<sub>j∈𝒩(i)</sub>(e(h_i, h_j))</code>. Because <code>LeakyReLU</code> is monotonic, adding constant <code>a₁ᵀWh_i</code> cannot swap which neighbor <code>j</code> ranks highest!
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Static Attention Fails Bipartite Matching & Heterophily">
                  Suppose node A wants to attend to its matching color and node B wants the opposite. Original GAT cannot flip the ranking of keys based on the query! Always default to <strong>GATv2</strong> (<code>aᵀ LeakyReLU(W[h_i || h_j])</code>) — or scaled dot-product edge attention — in production.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Veličković et al. (ICLR 2018) introduced Graph Attention Networks (GAT), giving each edge a learned, feature-dependent weight α_ij instead of GCN’s fixed 1/√(d_i d_j). However, Brody, Alon, and Yahav (ICLR 2022) proved a surprising flaw: because W and aᵀ sit back-to-back with no nonlinearity between them, the score decomposes as a monotonic function of (c_i + s_j). Therefore, for any fixed neighborhood, every query node ranks the same single key highest!
              </p>
              <p>
                GATv2 moves the LeakyReLU <em>between</em> W and aᵀ (and merges separate W matrices if desired), making attention universally dynamic across queries with essentially identical parameter count and latency.
              </p>
            </div>
          ),
          references: [
            { label: 'Graph Attention Networks', authors: 'Veličković et al.', venue: 'ICLR', year: 2018 },
            { label: 'How Attentive are Graph Attention Networks?', authors: 'Brody, Alon, Yahav', venue: 'ICLR', year: 2022 },
          ],
        },
        {
          id: 'gcn-vs-sage-vs-gat-comparison',
          title: 'Scaling Cliff: Neighbor Explosion & Layer-Wise Cost Comparison',
          subtitle: 'Why deep full-neighborhood MPNN mini-batches explode as O(d_avg^L)',
          tag: 'Stage 4 · Trade-Offs',
          fragments: 1,
          takeaway:
            'Even at average degree d = 10, a 6-hop neighborhood hits 10⁶ nodes — driving both GPU OOM (neighbor explosion) and GraphSAGE fixed-fanout sampling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', background: 'var(--bg-subtle)', padding: '0.42rem 0.7rem', borderRadius: 6, border: '1px solid var(--border-strong)' }}>
                <strong>Neighbor Explosion:</strong> In full-batch expansion without sampling, each node pulls <code>d_avg</code> neighbors per hop, so an <code>L</code>-layer mini-batch touches <code>O(d_avg<sup>L</sup>)</code> nodes — turning small-world graphs into instant VRAM OOMs.
              </div>
              <MetricChart
                title="Receptive Field Nodes Touched per Single Target Node (d_avg = 10, no cycle overlap)"
                defaultScale="log"
                items={[
                  { label: 'L = 1 hop', sublabel: 'Direct neighbors', value: 10, displayValue: '10 nodes', tone: 'ok' },
                  { label: 'L = 2 hops', sublabel: 'Standard GCN sweet spot', value: 100, displayValue: '100 nodes', tone: 'teal' },
                  { label: 'L = 3 hops', sublabel: 'Typical GraphSAGE depth', value: 1000, displayValue: '1,000 nodes', tone: 'accent' },
                  { label: 'L = 4 hops', sublabel: 'Starts saturating VRAM', value: 10000, displayValue: '10,000 nodes', tone: 'warn' },
                  { label: 'L = 6 hops', sublabel: 'Full-graph touch / OOM!', value: 1000000, displayValue: '1,000,000 nodes', tone: 'danger' },
                ]}
                footnote="On power-law social graphs (hubs with d > 10,000), a single 2-hop ego-net can pull half the graph into one mini-batch unless capped via GraphSAGE fanout or Cluster-GCN partitioning."
              />
              <Fragment index={1}>
                <div className="panel-grid-3">
                  <div className="panel-box">
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>GCN</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Fastest, fewest params, best for smooth homophilous citation graphs; mixes self/neighbor weights rigidly.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal)' }}>GraphSAGE</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Inductive, separate self/neighbor weights handle heterophily; L2-norm + fanout scales to billion-edge graphs.
                    </div>
                  </div>
                  <div className="panel-box">
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--purple)' }}>GATv2</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Dynamic edge filtering beats isotropic smoothing on noisy graphs; higher activation memory (O(|E|·H) per head).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Scan the log-scale chart from top to bottom: even at a modest average degree <code>d_avg = 10</code>, 1 hop touches 10 nodes, 2 hops touch 100 (the classic GCN sweet spot), 4 hops hit 10,000, and 6 hops explode to <strong>1,000,000 nodes</strong> for a single training target! That exponential fanout creates two distinct crises: computationally, <em>neighbor explosion</em> exhausts GPU VRAM; mathematically, <em>over-squashing</em> (Section 7.2.1) forces all those distant messages through one fixed-width node vector.
              </p>
              <p>
                Use the three cards underneath as your quick engineering guide: pick <strong>GCN</strong> for small, smooth homophilous graphs; <strong>GraphSAGE</strong> (with fixed fanout sampling and separate ego/neighbor weights) for billion-edge or heterophilous graphs; and <strong>GATv2</strong> when noisy edges require query-adaptive filtering and you can afford <code>O(|E|·H)</code> attention memory.
              </p>
            </div>
          ),
        },
        {
          id: 'check-mpnn-gcn-gatv2',
          title: 'Retrieval Check: GCN Renormalization & GATv2',
          subtitle: 'Check spectral stability and static vs. dynamic attention',
          tag: 'Check 7.1.2',
          visual: (
            <CheckQuestion
              scenario="A Staff engineer compares original GAT (2018) and GATv2 (2022) on a bipartite matching graph where each query node must select a different target key."
              prompt="Why does original GAT fundamentally fail this task while GATv2 succeeds?"
              options={[
                { id: 'a', label: 'Original GAT omits row-wise softmax normalization across neighborhoods, so unnormalized edge logits explode with node degree.' },
                { id: 'b', label: 'Original GAT removes self-loops from the normalized adjacency matrix, preventing Laplacian eigenvalues from staying in (−1, 1].' },
                { id: 'c', label: 'Original GAT scores LeakyReLU(a₁ᵀWh_i + a₂ᵀWh_j), freezing key rank across queries; GATv2 moves LeakyReLU before aᵀ.' },
                { id: 'd', label: 'GATv2 replaces sparse neighborhood aggregation with dense O(N³) normalized Laplacian eigendecomposition per forward pass.' },
              ]}
              correctId="c"
              explanation="Because a₁ᵀWh_i is an additive shift invariant to neighbor index j and LeakyReLU is monotonic, original GAT enforces a single static ranking of keys for all queries. Moving the nonlinearity between W and aᵀ in GATv2 lets every query condition which neighbor receives peak attention."
            />
          ),
          notes: (
            <p>
              Note also how option (b) confuses GAT with GCN’s spectral renormalization trick (D̃⁻¹/²ÂD̃⁻¹/²), which bounds eigenvalues inside (−1, 1].
            </p>
          ),
        },
      ],
    },
    {
      id: 'dl-07-graph-transformers-hybrid',
      number: '7.1.3',
      title: 'Graph Transformers, Positional Encodings & Linear-Time Graph Models',
      depth: 'sota',
      summary:
        'Breaking the local MPNN horizon with global attention, LapPE sign ambiguity vs. sign-invariant RWSE and Graphormer SPD bias, GraphGPS modular hybrids, Exphormer expander-graph sparsity, and 2024 Graph-Mamba SSMs.',
      prerequisites: ['Section 7.1.2 (MPNNs)', 'Chapter 6 (RoPE & Transformer Attention)'],
      terms: [
        'Graphormer',
        'LapPE',
        'RWSE',
        'Shortest-Path Distance Bias',
        'GraphGPS',
        'Exphormer',
        'Expander Graph',
        'Graph-Mamba',
      ],
      slides: [
        {
          id: 'why-pure-mpnn-hits-global-limit',
          title: 'Global Receptive Field in 1 Layer: Hybrid Graph Transformers',
          subtitle: 'Combining exact 1-hop edge structure with O(1)-hop global attention (Rampášek et al., NeurIPS 2022)',
          tag: 'Stage 1 · Architecture',
          fragments: 1,
          takeaway:
            'Pure global attention forgets which nodes are directly bonded; pure MPNN needs L hops to talk across a molecule. GraphGPS runs BOTH in parallel every layer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <GraphGpsBlockSvg />
              <Fragment index={1}>
                <div className="panel-grid-2">
                  <div className="panel-box">
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Graphormer Spatial Bias (Ying et al., NeurIPS 2021)
                    </div>
                    <MathFormula tex="A_{ij} = \frac{(h_i W_Q)(h_j W_K)^\top}{\sqrt{d}} + b_{\phi(v_i, v_j)} + c_{ij}" display />
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Adds learned shortest-path distance bias <code>b_SPD(i,j)</code>, edge-path encoding <code>c_ij</code>, and degree centrality embedding directly into attention logits (analogous to Chapter 6 T5 relative bias!).
                    </div>
                  </div>
                  <div className="panel-box">
                    <div style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--danger)' }}>
                      The Quadratic Wall: O(N²) Attention
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      On molecular graphs (<code>N ≈ 30–100</code> atoms), dense Graphormer/GraphGPS runs effortlessly. On web/citation graphs (<code>N = 100K</code>), <code>N² = 10¹⁰</code> edges OOMs instantly — motivating sparse expanders (<code>Exphormer</code>) and linear SSMs (<code>Graph-Mamba</code>).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Trace the <strong>GraphGPS</strong> (General, Powerful, Scalable Graph Transformer) block diagram from left to right. Input node features <code>h_v⁽ˡ⁾</code> are first concatenated with positional/structural encodings (<code>PE/SE</code>, such as <code>LapPE</code> or <code>RWSE</code> — defined on the very next slide) so the model knows where nodes sit globally. Next, the tensor splits into <em>two parallel branches</em>: a sparse local MPNN (<code>GINE</code> or <code>PNA</code>, cost <code>O(|E|·d)</code>) that captures exact 1-hop bond attributes, and a global attention branch (dense <code>O(N²)</code> or sparse <code>Exphormer</code>) that connects distant nodes in a single hop.
              </p>
              <p>
                Both branches merge via sum, residual skip, LayerNorm, and an FFN. Contrast that with <strong>Graphormer</strong> below: it adapts Chapter 6’s T5 relative distance bias from 1D token offset <code>|i − j|</code> to graph shortest-path distance <code>SPD(v_i, v_j)</code>, which shines on small molecules (<code>N ≈ 30–100</code>) but hits the <code>O(N²)</code> VRAM wall on large networks.
              </p>
            </div>
          ),
          references: [
            { label: 'Do Transformers Really Perform Bad for Graph Representation?', authors: 'Ying et al.', venue: 'NeurIPS', year: 2021 },
            { label: 'Recipe for a General, Powerful, Scalable Graph Transformer', authors: 'Rampášek et al.', venue: 'NeurIPS', year: 2022 },
          ],
        },
        {
          id: 'graph-positional-encodings-lappe-rwse',
          title: 'Graph Positional & Structural Encodings: LapPE vs. RWSE vs. SPD',
          subtitle: 'Why Laplacian eigenvectors suffer 2ᵏ sign ambiguity — and how RWSE stays invariant',
          tag: 'Stage 2 · Representation',
          fragments: 1,
          takeaway:
            'LapPE captures global graph coordinates but requires random sign-flip augmentation or SignNet; RWSE measures k-step return probabilities and is uniquely sign-invariant.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Comparing Positional / Structural Encodings on Molecules & Symmetric Graphs"
                columns={['Encoding', 'Formula / Property', 'Key Strength / Pitfall']}
                steps={[
                  {
                    label: 'LapPE (Global)',
                    summary: 'Bottom k nontrivial eigenvectors u₁…uₖ of normalized Laplacian L = I − D⁻¹/²AD⁻¹/². Analogous to 1D sinusoidal Fourier modes.',
                    status: 'fault',
                    state: {
                      'Definition': 'L u_m = λ_m u_m  →  pe_i = [u_1(i), …, u_k(i)]',
                      'Sign ambiguity': 'If u_m is an eigenvector, −u_m is equally valid (2ᵏ flips!)',
                      'Multiplicity bug': 'Repeated eigenvalues allow arbitrary orthogonal rotations in eigenspace',
                      'Typical fix': 'Random sign flip during training or SignNet / BasisNet',
                    },
                  },
                  {
                    label: 'RWSE (Local-Structural)',
                    summary: 'Diagonal of k-step random-walk transition matrix T = D⁻¹A. Counts closed k-walks starting and returning to node i!',
                    status: 'ok',
                    state: {
                      'Definition': 'se_i = [T¹_ii, T²_ii, T³_ii, …, Tᵏ_ii]',
                      'Sign ambiguity': 'NONE — strictly non-negative probabilities in [0, 1]',
                      '1-WL bonus': 'T³_ii > 0 detects triangles immediately (separates C₆ from 2×C₃!)',
                      'Limitation': 'Blind to global distance across disconnected/identical components',
                    },
                  },
                  {
                    label: 'SPD Bias (Pairwise)',
                    summary: 'Precompute all-pairs shortest-path distances φ(i,j) and inject learned scalar bias b_φ(i,j) directly into attention logits.',
                    status: 'normal',
                    state: {
                      'Definition': 'A_ij ← q_i·k_j/√d + b_SPD(i,j)',
                      'Symmetry': 'Exact permutation equivariance; zero sign ambiguity',
                      'Precompute cost': 'O(N·E) BFS/Floyd-Warshall — fast for N < 1,000, heavy for N > 100K',
                      'Best pairing': 'Combine RWSE node features + SPD or sparse MPNN bias',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Hand-Check: RWSE at k = 3 on C₆ vs. 2×C₃">
                  On <code>C₆</code>, a 3-step walk can <em>never</em> return home (no odd cycles!), so <code>T³_ii = 0</code> for every vertex. On <code>C₃ ⊔ C₃</code>, 2 of the 8 walks of length 3 close the triangle, so <code>T³_ii = 2/8 = 0.25</code>! RWSE breaks the 1-WL ceiling in one matrix cube.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                In 1D text, position "3" is unambiguous. On a graph, there is no canonical origin — so you generalize sinusoidal waves via eigenvectors of the graph Laplacian (<code>LapPE</code>). The pitfall is sign and subspace ambiguity: eigenvectors are only defined up to ±1 (or arbitrary orthogonal rotation when eigenvalues repeat, which happens constantly in symmetric molecules like benzene!).
              </p>
              <p>
                <code>RWSE</code> avoids sign ambiguity completely by recording return probabilities of random walks of length 1..k. Even better, because <code>(D⁻¹A)³_ii</code> is nonzero iff node <code>i</code> lies on a triangle, RWSE directly hands GNNs substructure counts invisible to pure 1-WL message passing!
              </p>
            </div>
          ),
        },
        {
          id: 'graphgps-exphormer-scalability',
          title: 'Scaling Graph Transformers: Exphormer & Expander Graphs',
          subtitle: 'Replacing O(N²) full attention with O(N + E) sparse spectral expanders (ICML 2023)',
          tag: 'Stage 5 · 2023–2024 SOTA',
          fragments: 1,
          takeaway:
            'Exphormer keeps O(log N) diameter and constant spectral gap using just d = O(1) random expander edges per node plus virtual global nodes — slashing attention from O(N²) to O(N + E).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>1. Local Graph Edges E</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Exact original graph topology <code>(u, v) ∈ E</code> preserves bond types, spatial adjacency, and local inductive bias. Cost: <strong>O(|E|)</strong>.
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--teal)' }}>2. Virtual Global Nodes V_g</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    A small fixed number <code>r</code> of hub tokens connect bidirectionally to all <code>N</code> real nodes — acting as global scratchpad registers. Cost: <strong>O(r·N)</strong>.
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--purple)' }}>3. Random Expander Graph</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Overlay a <code>d</code>-regular Ramanujan-like expander (<code>d ≈ 3–6</code>). Guarantees <code>O(log N)</code> diameter and eliminates bottlenecks! Cost: <strong>O(d·N)</strong>.
                  </div>
                </div>
              </div>
              <MetricChart
                title="Attention Edges / Token Pairs Computed at N = 50,000 Nodes (avg deg = 6, E = 150K)"
                defaultScale="log"
                items={[
                  { label: 'Dense Graphormer', sublabel: 'O(N²) full pairs', value: 2500000000, displayValue: '2.5 × 10⁹ (OOM!)', tone: 'danger' },
                  { label: 'Exphormer (d=5, r=4)', sublabel: 'E + dN + rN sparse', value: 600000, displayValue: '6.0 × 10⁵ (4,167× smaller)', tone: 'ok' },
                  { label: 'Local MPNN only', sublabel: 'E edges (no long-range)', value: 150000, displayValue: '1.5 × 10⁵ (no global hop)', tone: 'accent' },
                ]}
                footnote="Exphormer (Shirzad et al., ICML 2023) achieves spectral expansion comparable to a complete graph while scaling linearly to 100K+ nodes on a single GPU."
              />
              <Fragment index={1}>
                <Callout kind="research" title="Why Expanders Beat Naive k-Hop Sparse Attention">
                  Random local masks stay trapped inside disconnected communities. An expander graph guarantees that <em>every</em> subset <code>S</code> with <code>|S| ≤ N/2</code> has <code>Ω(|S|)</code> crossing edges — maximizing the <strong>Cheeger constant</strong> <code>h(G) = min |∂S|/|S|</code> (the bottleneck ratio of boundary edges to subset size) and destroying over-squashing choke points in <code>O(N)</code> edges.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Read the three architecture cards as the ingredients summed into Exphormer’s sparse attention graph: (1) original graph edges <code>E</code> keep exact local chemistry and adjacency, (2) a handful of virtual hub nodes <code>V_g</code> act as global scratchpad registers connected to every node in <code>O(r·N)</code>, and (3) a constant-degree random <strong>expander graph</strong> (<code>d ≈ 3–6</code> edges per node) guarantees <code>O(log N)</code> diameter across the entire network.
              </p>
              <p>
                Now compare the log-scale chart at <code>N = 50,000</code> nodes: dense Graphormer explodes to <code>2.5 × 10⁹</code> token pairs (instant OOM), whereas Exphormer computes only <code>6.0 × 10⁵</code> pairs — over <strong>4,100× fewer</strong> edges! That keeps spectral expansion comparable to a complete graph while running comfortably on a single GPU.
              </p>
            </div>
          ),
          references: [
            { label: 'Exphormer: Sparse Transformers for Graphs', authors: 'Shirzad, Velingker, Venkatachalam, Sutherland, Sinop', venue: 'ICML', year: 2023 },
          ],
        },
        {
          id: 'graph-mamba-and-2024-frontier',
          title: 'Graph-Mamba & Linear-Time Selective State Space Graph Models',
          subtitle: 'Adapting Mamba (Ch. 5) selective scanning to unordered graphs (KDD 2024)',
          tag: 'Stage 5 · 2024–2025 Frontier',
          fragments: 1,
          takeaway:
            'Graph-Mamba trades strict one-pass permutation invariance for O(N) long-range selective scanning — using prioritized ordering, multi-scan averaging, and local MPNN grounding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--teal)' }}>
                    Graph-Mamba Core Mechanism (Behrouz &amp; Hashemi, KDD 2024)
                  </div>
                  <ul style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', paddingLeft: '1.1rem', lineHeight: 1.5 }}>
                    <li><strong>Tokenization:</strong> Partition graph into hierarchical subgraphs/tokens (nodes or multi-hop neighborhoods).</li>
                    <li><strong>Prioritized ordering:</strong> Sort tokens by structural centrality (e.g., degree / closeness) so key hubs sit near the sequence end where SSM memory stays sharpest.</li>
                    <li><strong>Bidirectional / Permuted SSM:</strong> Apply forward/backward or randomized tie-breaking Mamba scans per epoch to recover approximate permutation invariance.</li>
                    <li><strong>Input-dependent Δ(x), B(x), C(x):</strong> Selectively forget noisy nodes and carry long-range structural signals across thousands of tokens in <strong>O(N)</strong>!</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--purple)' }}>
                    Honest Trade-Offs vs. Dense Graph Transformers
                  </div>
                  <ul style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', paddingLeft: '1.1rem', lineHeight: 1.5 }}>
                    <li><strong>Compute &amp; VRAM:</strong> Linear <code>O(N)</code> beats <code>O(N²)</code> Graphormer cleanly on large Long-Range Graph Benchmark (LRGB) tasks and 50K+ node graphs.</li>
                    <li><strong>Exactness catch:</strong> A single 1D scan <em>breaks strict Sₙ equivariance</em> — random permutations inside tied-degree classes act like stochastic augmentation rather than exact symmetry.</li>
                    <li><strong>Pairwise edges:</strong> Unlike GraphGPS/Exphormer, sequential SSM scans cannot directly inject arbitrary pairwise <code>SPD(i, j)</code> biases — still typically paired with a local MPNN branch.</li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 Practical Hybrid Pattern">
                  The winning architecture across modern graph benchmarks mirrors Chapter 5’s LLM hybrids: <strong>Local MPNN</strong> (exact 1-hop bonds + edge attributes) + <strong>global linear/sparse backbone</strong> (Exphormer expander attention or Mamba bidirectional scan) + <strong>sign-invariant SE</strong> (RWSE / degree features).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Connects directly back to Chapter 5 (Mamba/SSMs): selective state spaces give input-dependent gating in O(N) time without materializing an N×N attention matrix. The core conceptual clash is that SSMs consume a 1D ordered sequence, whereas graphs have no canonical node order.
              </p>
              <p>
                Behrouz &amp; Hashemi (KDD 2024) address this via centrality-based prioritization and stochastic reordering during training, demonstrating competitive or stronger long-range accuracy on LRGB benchmarks (e.g., Peptides-func, PascalVOC-SP) at a fraction of dense Graph Transformer memory. Notice there is also a concurrent 2024 preprint (Wang et al.) applying Mamba over local MPNN tokens — reflecting broad convergence on hybrid MPNN + SSM designs.
              </p>
            </div>
          ),
          references: [
            { label: 'Graph Mamba: Towards Learning on Graphs with State Space Models', authors: 'Behrouz, Hashemi', venue: 'ACM SIGKDD (KDD)', year: 2024 },
          ],
        },
        {
          id: 'check-graph-transformers-pe',
          title: 'Retrieval Check: Graph PEs, Exphormer & Graph-Mamba',
          subtitle: 'Check LapPE vs. RWSE invariance and expander-graph complexity',
          tag: 'Check 7.1.3',
          visual: (
            <CheckQuestion
              scenario="You are designing a Graph Transformer for 80,000-node protein interaction graphs containing many symmetric cliques and triangles."
              prompt="Which positional encoding + global attention pairing avoids BOTH eigenvector sign ambiguity AND O(N²) memory blow-up?"
              options={[
                { id: 'a', label: 'Raw un-augmented Laplacian eigenvector PE (LapPE) paired with dense all-pairs Graphormer global attention.' },
                { id: 'b', label: 'Flattened adjacency row index concatenated with absolute sinusoidal 1D Transformer positional encodings.' },
                { id: 'c', label: 'All-pairs Floyd-Warshall shortest-path distance (SPD) bias matrix materialized densely on GPU in FP32.' },
                { id: 'd', label: 'Sign-invariant RWSE return probabilities (D⁻¹A)^k_ii paired with sparse Exphormer expander attention.' },
              ]}
              correctId="d"
              explanation="RWSE diagonal entries (D⁻¹A)^k_ii are strictly non-negative (zero ±1 sign or subspace-rotation ambiguity) and explicitly detect triangles/cycles starting at k=3. Exphormer scales strictly as O(N + E) via local edges, virtual hubs, and a constant-degree expander graph — eliminating the 80,000² = 6.4B-pair dense attention matrix."
            />
          ),
          notes: (
            <p>
              Every other option either explodes to O(N²) = 6.4 billion entries (a, c) or breaks permutation symmetry / suffers severe eigenvector sign flips (a, b).
            </p>
          ),
        },
      ],
    },
  ],
};
