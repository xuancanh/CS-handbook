import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { LpSimplexBranchLab } from './labs/LpSimplexBranchLab';

const BRANCH_BOUND_CODE = `import heapq
import math

def solve_cluster_milp(solve_lp, add_gomory_cut, root_bounds):
    best_ub, best_x = float("inf"), None
    root = solve_lp(root_bounds)
    if not root.feasible:
        return None, best_ub
    # (lower_bound, node_id, bounds, dual_simplex_basis)
    pq = [(root.obj, 0, root_bounds, root.basis)]
    next_id = 1
    while pq:
        lb, _, bounds, basis = heapq.heappop(pq)
        if lb >= best_ub - 1e-9:
            continue  # Prune by bound (LB >= global UB)
        node = solve_lp(bounds, warm_start=basis)
        if not node.feasible or node.obj >= best_ub - 1e-9:
            continue  # Prune by infeasibility or bound
        frac_idx = find_most_fractional(node.x, node.int_vars)
        if frac_idx is None:
            best_ub, best_x = node.obj, node.x  # Integral!
            continue
        # Strengthen LP relaxation with Gomory fractional cut
        node = add_gomory_cut(node)
        val = node.x[frac_idx]
        for b_child in (
            tighten_ub(bounds, frac_idx, math.floor(val)),
            tighten_lb(bounds, frac_idx, math.ceil(val)),
        ):
            heapq.heappush(pq, (node.obj, next_id, b_child, node.basis))
            next_id += 1
    return best_x, best_ub`;

function LpRelaxationVsIntegerHullSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Continuous Linear Programming relaxation polytope versus tighter integer convex hull and rounding failure"
    >
      {/* Left: Polytope vs Integer Hull */}
      <rect x="14" y="10" width="414" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        LP Relaxation P vs. Integer Hull conv(P ∩ ℤ²)
      </text>

      {/* Axes */}
      <line x1="56" y1="176" x2="394" y2="176" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="56" y1="176" x2="56" y2="48" stroke="var(--border-strong)" strokeWidth="1.3" />

      {/* Outer LP Relaxation Triangle: (0,0), (0, 2.8), (2.3, 2.3)? Let's use clean coords */}
      {/* Origin=(56,176), 1 unit = 56px horizontally, 42px vertically */}
      {/* LP vertices: (0,0) -> (56,176); (0, 2.6)->(56, 66.8); (2.5, 2.5)->(196, 71); (4.0, 0)->(280, 176) */}
      <polygon
        points="56,176 56,67 196,71 280,176"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
      />

      {/* Integer Hull conv(P ∩ Z^2): (0,0), (0,2), (2,2), (3,1), (4,0) */}
      {/* (0,2)=(56,92), (2,2)=(168,92), (3,1)=(224,134), (4,0)=(280,176) */}
      <polygon
        points="56,176 56,92 168,92 224,134 280,176"
        fill="var(--teal-soft)"
        stroke="var(--teal)"
        strokeWidth="2.2"
      />

      {/* Integer lattice dots inside */}
      {[
        [0, 0], [1, 0], [2, 0], [3, 0], [4, 0],
        [0, 1], [1, 1], [2, 1], [3, 1],
        [0, 2], [1, 2], [2, 2],
      ].map(([gx, gy]) => (
        <circle key={`${gx}-${gy}`} cx={56 + gx * 56} cy={176 - gy * 42} r="4.2" fill="var(--teal)" />
      ))}

      {/* Fractional LP peak */}
      <circle cx="196" cy="71" r="5.5" fill="var(--warn)" />
      <text x="208" y="66" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        x_LP* = (2.5, 2.5)
      </text>

      {/* Rounded up (3,3) infeasible */}
      <circle cx="224" cy="50" r="4.5" fill="var(--danger)" />
      <text x="234" y="53" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        (3, 3) infeasible!
      </text>

      {/* Optimal ILP (2,2) */}
      <circle cx="168" cy="92" r="5.8" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="168" y="112" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x_ILP* = (2, 2)
      </text>
      <text x="342" y="164" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        LP Polytope P
      </text>
      <text x="342" y="148" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
        Integer Hull
      </text>

      {/* Right: Complexity & Integrality Gap */}
      <rect x="444" y="10" width="362" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="460" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Why Integrality Jumps from P to NP-Hard
      </text>

      <rect x="460" y="48" width="330" height="44" rx="6" fill="var(--bg-subtle)" />
      <text x="472" y="66" fontSize="9.4" fontWeight="700" fill="var(--text)">
        1. LP Relaxation Bounds (for min):
      </text>
      <text x="472" y="82" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        z_LP ≤ z_ILP   (Gap = z_ILP − z_LP ≥ 0)
      </text>

      <rect x="460" y="100" width="330" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="472" y="118" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        2. Why Naive Rounding Breaks:
      </text>
      <text x="472" y="134" fontSize="9.0" fill="var(--text-secondary)">
        Nearest integer can be infeasible or badly suboptimal!
      </text>

      <rect x="460" y="152" width="330" height="36" rx="6" fill="var(--bg-subtle)" />
      <text x="472" y="174" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        3-Satisfiability (3-SAT) ⇒ NP-hard 0–1 ILP
      </text>
    </svg>
  );
}

function NetworkFlowTumStructureSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Directed network flow graph and its node-arc incidence matrix exhibiting Total Unimodularity"
    >
      <defs>
        <marker id="tum-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left: Directed Flow Graph */}
      <rect x="14" y="10" width="364" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        Directed Network Flow Graph (4 Nodes, 5 Arcs)
      </text>

      {/* Edges */}
      <line x1="94" y1="78" x2="206" y2="78" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#tum-arr)" />
      <text x="150" y="69" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">e₁</text>

      <line x1="94" y1="88" x2="206" y2="144" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#tum-arr)" />
      <text x="136" y="128" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">e₂</text>

      <line x1="224" y1="98" x2="224" y2="132" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#tum-arr)" />
      <text x="236" y="120" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">e₃</text>

      <line x1="244" y1="78" x2="322" y2="110" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#tum-arr)" />
      <text x="288" y="84" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">e₄</text>

      <line x1="244" y1="150" x2="322" y2="120" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#tum-arr)" />
      <text x="288" y="148" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">e₅</text>

      {/* Nodes */}
      <circle cx="76" cy="78" r="18" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="76" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">v₁</text>

      <circle cx="224" cy="78" r="18" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="224" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v₂</text>

      <circle cx="224" cy="152" r="18" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="224" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">v₃</text>

      <circle cx="340" cy="115" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="340" y="119" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">v₄</text>

      <text x="196" y="186" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Each directed arc e = (u → v) leaves u (+1) and enters v (−1)
      </text>

      {/* Right: Node-Arc Incidence Matrix */}
      <rect x="394" y="10" width="412" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Node–Arc Incidence Matrix A (Totally Unimodular)
      </text>
      <text x="410" y="49" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
             e₁    e₂    e₃    e₄    e₅     (Flow Ax = b)
      </text>

      <rect x="410" y="58" width="380" height="84" rx="6" fill="var(--bg-subtle)" />
      <text x="422" y="76" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        v₁ [ +1   +1    0     0     0  ]
      </text>
      <text x="422" y="95" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        v₂ [ −1    0   +1    +1     0  ]
      </text>
      <text x="422" y="114" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        v₃ [  0   −1   −1     0    +1  ]
      </text>
      <text x="422" y="133" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        v₄ [  0    0    0    −1    −1  ]
      </text>

      <rect x="410" y="146" width="380" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="600" y="164" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Each column has one +1 &amp; one −1
      </text>
      <text x="600" y="180" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⇒ det(any square submatrix) ∈ {'{'}−1, 0, +1{'}'} ✓
      </text>
    </svg>
  );
}

function ClusterSchedulingMilpSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Cluster scheduling MILP assigning tasks to physical servers with disaggregated indicator constraints"
    >
      {/* Left: Cluster Assignment */}
      <rect x="14" y="10" width="398" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Cluster Placement: Pods i → Servers m (x_i,m, y_m ∈ {'{'}0,1{'}'})
      </text>

      {/* Pods */}
      <rect x="28" y="52" width="112" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="84" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Pod 1: 4c, 16GB
      </text>
      <rect x="28" y="88" width="112" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="84" y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Pod 2: 6c, 24GB
      </text>
      <rect x="28" y="124" width="112" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="84" y="142" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Pod 3: 8c, 32GB
      </text>

      {/* Assignment Lines */}
      <line x1="140" y1="66" x2="236" y2="74" stroke="var(--teal)" strokeWidth="2" />
      <line x1="140" y1="102" x2="236" y2="86" stroke="var(--teal)" strokeWidth="2" />
      <line x1="140" y1="138" x2="236" y2="144" stroke="var(--purple)" strokeWidth="2" />

      {/* Servers */}
      <rect x="236" y="50" width="160" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="248" y="70" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Node A (y₁ = 1 Active)
      </text>
      <text x="248" y="88" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        10/16 CPU · 40/64 GB
      </text>

      <rect x="236" y="120" width="160" height="58" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="248" y="140" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Node B (y₂ = 1 Active)
      </text>
      <text x="248" y="158" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        8/16 CPU · 32/64 GB
      </text>

      <text x="213" y="186" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Objective: min ∑ c_m y_m (consolidate servers, save power)
      </text>

      {/* Right: Big-M vs Disaggregated */}
      <rect x="428" y="10" width="378" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="444" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Formulation Strength: Big-M vs. Disaggregated Cuts
      </text>

      <rect x="444" y="48" width="346" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="456" y="66" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Weak Aggregate Big-M (Loose LP Relaxation):
      </text>
      <text x="456" y="83" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        ∑_i x_{'{'}i,m{'}'} ≤ N · y_m
      </text>
      <text x="456" y="98" fontSize="8.9" fill="var(--text-secondary)">
        With N = 50 pods, LP cheats by setting y_m = 1/50 = 0.02!
      </text>

      <rect x="444" y="114" width="346" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="456" y="132" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Strong Disaggregated Form (Tight LP Bound):
      </text>
      <text x="456" y="149" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        x_{'{'}i,m{'}'} ≤ y_m   ∀ i, m
      </text>
      <text x="456" y="164" fontSize="8.8" fill="var(--text-secondary)">
        Forces y_m ≥ max_i x_{'{'}i,m{'}'} —
      </text>
      <text x="456" y="177" fontSize="8.8" fill="var(--text-secondary)">
        slashes Branch-and-Bound nodes by 10–100×
      </text>
    </svg>
  );
}

function BranchAndBoundPruningSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Branch-and-Bound minimization search tree showing pruning by bound, infeasibility, and integrality"
    >
      <rect x="14" y="10" width="792" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Branch-and-Bound Tree (Minimization) · Global Incumbent Upper Bound (UB) = 14
      </text>

      {/* Root Node */}
      <rect x="330" y="42" width="160" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="410" y="59" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Root LP: LB = 11.4
      </text>
      <text x="410" y="73" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x₁ = 2.5 (Branch x₁)
      </text>

      {/* Branch lines */}
      <line x1="364" y1="80" x2="210" y2="112" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="266" y="96" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₁ ≤ 2</text>

      <line x1="456" y1="80" x2="610" y2="112" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="546" y="96" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₁ ≥ 3</text>

      {/* Node 2 (Left) */}
      <rect x="130" y="112" width="160" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="210" y="129" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Node 2: LB = 12.2
      </text>
      <text x="210" y="143" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x₂ = 1.6 (Branch x₂)
      </text>

      {/* Node 3 (Right - Pruned by Bound) */}
      <rect x="530" y="112" width="180" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="620" y="130" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Node 3: LB = 14.8 ≥ UB
      </text>
      <text x="620" y="146" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        PRUNED BY BOUND ✕
      </text>

      {/* Node 2 Children */}
      <line x1="170" y1="150" x2="108" y2="164" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="250" y1="150" x2="312" y2="164" stroke="var(--border-strong)" strokeWidth="1.4" />

      <rect x="28" y="162" width="164" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="110" y="178" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x₂ ≤ 1: Integral! z = 14
      </text>
      <text x="110" y="192" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Updates Incumbent UB = 14 ✓
      </text>

      <rect x="218" y="162" width="180" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="308" y="178" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        x₂ ≥ 2: LP Infeasible
      </text>
      <text x="308" y="192" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        PRUNED BY INFEASIBILITY ✕
      </text>
    </svg>
  );
}

function GomoryCutGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gomory and Chvatal-Gomory cutting plane slicing off fractional LP vertex while preserving all integer points"
    >
      {/* Left: Geometric Cut */}
      <rect x="14" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Cutting Plane: Slice Fractional Peak, Keep All ℤⁿ
      </text>

      {/* Polytope */}
      <polygon
        points="68,166 68,62 196,62 292,166"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      {/* Sliced valid region */}
      <polygon
        points="68,166 68,86 164,86 242,166"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="2"
      />
      {/* Cutting hyperplane */}
      <line x1="56" y1="86" x2="264" y2="86" stroke="var(--purple)" strokeWidth="2.4" />
      <text x="272" y="90" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Gomory Cut
      </text>

      {/* Fractional point cut off */}
      <circle cx="196" cy="62" r="5.5" fill="var(--danger)" />
      <text x="208" y="60" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fractional LP Vertex (Cut Off!)
      </text>

      {/* Integer dots */}
      {[
        [68, 166], [124, 166], [180, 166], [236, 166],
        [68, 126], [124, 126], [180, 126],
        [68, 86], [124, 86], [164, 86],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="4" fill="var(--teal)" />
      ))}

      {/* Right: Algebraic Derivation */}
      <rect x="418" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Gomory Fractional Cut from Simplex Row
      </text>

      <rect x="434" y="46" width="356" height="44" rx="6" fill="var(--bg-subtle)" />
      <text x="446" y="64" fontSize="9.3" fontWeight="700" fill="var(--text)">
        1. Fractional basic row (x_i = b̄_i ∉ ℤ, x ≥ 0 ∈ ℤ):
      </text>
      <text x="446" y="81" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x_i + ∑ (⌊ā_ij⌋ + f_ij) x_j = ⌊b̄_i⌋ + f_i
      </text>

      <rect x="434" y="98" width="356" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="446" y="115" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        2. Separate integer &amp; fractional parts (f ∈ [0, 1)):
      </text>
      <text x="446" y="131" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        ∑ f_ij x_j − f_i ∈ ℤ  and  ∑ f_ij x_j ≥ 0
      </text>

      <rect x="434" y="148" width="356" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="446" y="170" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Valid Cut:  ∑ f_ij x_j ≥ f_i   (violated at x_N = 0!) ✓
      </text>
    </svg>
  );
}

export const integerProgrammingAndSchedulingTopic: Topic = {
  id: 'integer-programming-and-scheduling',
  number: '3.2',
  title: 'Integer Programming, Unimodularity & Branch-and-Bound',
  summary:
    'Integer Linear Programming (ILP) integrality gaps, Totally Unimodular Matrices (TUM) for exact network flow LPs, Branch-and-Bound pruning with Dual Simplex warm-starts, Gomory cutting planes, and cluster scheduling.',
  status: 'ready',
  sections: [
    {
      id: 'ilp-relaxation-and-tum',
      number: '3.2.1',
      title: 'Integer Linear Programming (ILP), LP Relaxations & Total Unimodularity',
      depth: 'mechanism',
      summary:
        'Understand why integer constraints trigger NP-hardness and break naive rounding—and why Totally Unimodular Matrices (TUM) make network flows and bipartite matching solve to exact integers via plain Linear Programming.',
      prerequisites: ['Section 3.1.1 (BFS & Extreme Points)', 'Section 3.1.2 (Simplex & IPM)'],
      terms: [
        'Integer Linear Programming (ILP)',
        'Mixed-Integer Linear Programming (MILP)',
        'LP Relaxation',
        'Integrality Gap',
        'Totally Unimodular Matrix (TUM)',
        'Hoffman–Kruskal Theorem',
      ],
      slides: [
        {
          id: 'ilp-milp-and-integrality-gap',
          title: 'From LP to Integer (ILP) & Mixed-Integer Linear Programming (MILP)',
          subtitle:
            'Why requiring x_j ∈ ℤ jumps complexity from polynomial P to Non-deterministic Polynomial-time (NP)-hard—and breaks naive rounding',
          tag: 'Mechanism · Discrete Combinatorics',
          fragments: 3,
          takeaway:
            'Dropping x ∈ ℤ yields a polynomial LP relaxation that bounds the true ILP optimum (z_LP ≤ z_ILP for min), yet naive rounding of the fractional LP vertex can be infeasible or arbitrarily suboptimal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--warn-border)',
                  background: 'var(--warn-soft)',
                  padding: '0.58rem 0.85rem',
                }}
              >
                <div style={{ fontSize: '0.82rem', color: 'var(--text)', lineHeight: 1.46 }}>
                  <strong>Why rounding breaks (tiny concrete example):</strong> Maximize{' '}
                  <MathFormula tex="2x_1 + x_2" /> with <MathFormula tex="x_1 + x_2 \le 3" /> and{' '}
                  <MathFormula tex="x_1 - x_2 \le 0" /> (<MathFormula tex="x_1, x_2 \ge 0" /> whole numbers). The
                  continuous <strong>LP relaxation</strong> peaks at fractional{' '}
                  <MathFormula tex="(1.5, 1.5)" /> with score <strong>4.5</strong>. Round up to{' '}
                  <MathFormula tex="(2, 2)" /> → <strong>breaks</strong> <MathFormula tex="2 + 2 \le 3" /> (infeasible!).
                  Round to <MathFormula tex="(2, 1)" /> → <strong>breaks</strong> <MathFormula tex="2 - 1 \le 0" />{' '}
                  (infeasible!). Round down to <MathFormula tex="(1, 1)" /> → valid, but score <strong>3</strong> is{' '}
                  <strong>25% worse</strong> than true integer optimum <MathFormula tex="(1, 2)" /> (score{' '}
                  <strong>4</strong>). That difference (<MathFormula tex="4.5 - 4 = 0.5" />, or{' '}
                  <MathFormula tex="z_{\text{ILP}} - z_{\text{LP}}" /> for minimization) is the{' '}
                  <strong>integrality gap</strong>.
                </div>
              </div>
              <LpRelaxationVsIntegerHullSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. ILP &amp; Mixed-Integer (MILP)
                    </div>
                    <MathFormula tex="\min\; c^T x \quad \text{s.t. } Ax \le b,\;\; x \in \mathbb{Z}^p \times \mathbb{R}^{n-p}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Binary variables <MathFormula tex="y_i \in \{0, 1\}" /> encode indivisible decisions (scheduling a
                      pod, opening a warehouse, routing a packet), while continuous variables model flows or latency.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. LP Relaxation &amp; Integer Hull
                    </div>
                    <MathFormula tex="\min_{x \in P} c^T x = z_{\text{LP}} \le z_{\text{ILP}} = \min_{x \in \operatorname{conv}(P \cap \mathbb{Z}^n)} c^T x" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Replacing <MathFormula tex="x \in \mathbb{Z}^p" /> with <MathFormula tex="x \in \mathbb{R}^p" />{' '}
                      enlarges the feasible region to <MathFormula tex="P" />, guaranteeing a sound lower bound for
                      minimization (or upper bound for maximization).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Why Coordinate Rounding Fails
                    </div>
                    <MathFormula tex="x_{\text{LP}}^* \notin \mathbb{Z}^n \;\not\Rightarrow\; \operatorname{round}(x_{\text{LP}}^*) \in P \cap \mathbb{Z}^n" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      With tight packing constraints, rounding up violates capacity while rounding down leaves massive
                      value on the table. Even checking feasibility of a 0–1 ILP is{' '}
                      <strong>Non-deterministic Polynomial-time (NP)-complete</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the concrete example at the top (<MathFormula tex="x_{\text{LP}}^* = (1.5, 1.5)" /> vs.{' '}
                <MathFormula tex="x_{\text{ILP}}^* = (1, 2)" />) and the diagram above (
                <MathFormula tex="x_{\text{LP}}^* = (2.5, 2.5)" /> vs. <MathFormula tex="x_{\text{ILP}}^* = (2, 2)" />)
                share the exact same geometry: the dashed <strong>LP relaxation polytope</strong> pokes outside the
                solid teal <strong>integer hull</strong> (the tightest polygon wrapping all valid whole-number dots).
                Because Simplex lands on the sharpest corner of the LP polytope, it routinely picks fractional vertices
                that sit <em>between</em> integer dots!
              </p>
              <p>
                The ideal dream of polyhedral combinatorics is knowing the exact linear inequalities of the{' '}
                <strong>integer hull</strong> <MathFormula tex="\operatorname{conv}(P \cap \mathbb{Z}^n)" />: solving
                an ordinary LP over that hull would immediately produce an exact integer optimum! For general NP-hard
                problems (like bin-packing or Traveling Salesperson), the integer hull can have exponentially many
                facets—so solvers approximate it iteratively via cutting planes and branching.
              </p>
              <Callout kind="invariant" title="Quick 3-SAT Reduction to 0–1 ILP">
                Any Boolean clause like <MathFormula tex="(x_1 \lor \neg x_2 \lor x_3)" /> becomes one linear inequality{' '}
                <MathFormula tex="x_1 + (1 - x_2) + x_3 \ge 1" /> with <MathFormula tex="x_i \in \{0, 1\}" />. Hence
                general 0–1 ILP is at least as hard as Boolean Satisfiability (SAT).
              </Callout>
            </>
          ),
          terms: [
            'Integer Linear Programming (ILP)',
            'Mixed-Integer Linear Programming (MILP)',
            'LP Relaxation',
            'Integer Hull',
            'Integrality Gap',
          ],
          references: [
            {
              label: 'Integer and Combinatorial Optimization',
              authors: 'Nemhauser, G. L. & Wolsey, L. A.',
              venue: 'Wiley-Interscience',
              year: 1988,
            },
            {
              label: 'Reducibility among Combinatorial Problems',
              authors: 'Karp, R. M.',
              venue: 'Complexity of Computer Computations, Plenum Press, pp. 85–103',
              year: 1972,
            },
          ],
        },
        {
          id: 'totally-unimodular-matrices',
          title: 'Totally Unimodular Matrices (TUM): When LP Relaxations Are Exact',
          subtitle:
            'Hoffman–Kruskal Theorem and why directed Network Flow & Bipartite Matching solve to exact integers via plain LP',
          tag: 'Mechanism · Polyhedral Exactness',
          fragments: 3,
          takeaway:
            'Whenever constraint matrix A is Totally Unimodular (every square submatrix has determinant −1, 0, or +1) and RHS b ∈ ℤᵐ, every extreme point of {x ≥ 0 : Ax ≤ b} is automatically integer-valued.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NetworkFlowTumStructureSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Total Unimodularity (TUM)
                    </div>
                    <MathFormula tex="\forall k \ge 1,\;\; \det(A_{I,J}) \in \{-1, 0, +1\}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A matrix <MathFormula tex="A" /> is a <strong>Totally Unimodular Matrix (TUM)</strong> if{' '}
                      <em>every</em> square submatrix of any order <MathFormula tex="k \times k" /> (including{' '}
                      <MathFormula tex="1 \times 1" />, forcing entries in <MathFormula tex="\{-1, 0, +1\}" />) has
                      determinant <MathFormula tex="-1, 0," /> or <MathFormula tex="+1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Hoffman–Kruskal Theorem
                    </div>
                    <MathFormula tex="A \text{ is TUM} \iff \forall b \in \mathbb{Z}^m,\; \operatorname{vert}\{x \ge 0 : Ax \le b\} \subseteq \mathbb{Z}^n" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Simplex solves the plain LP relaxation and lands directly on an exact integer Basic Feasible
                      Solution (BFS)—zero Branch-and-Bound nodes required!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Network Flow &amp; Bipartite Match
                    </div>
                    <MathFormula tex="\text{Directed incidence } A_G \text{ is TUM} \implies \text{Min-Cost Flow } \in \mathbb{Z}^m" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In directed flow networks, bipartite assignment (Birkhoff–von Neumann), and interval scheduling,{' '}
                      <MathFormula tex="A" /> is TUM—making discrete routing and 1-to-1 matching solvable in polynomial
                      time!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <em>Quick self-contained reminders:</em> A <strong>determinant</strong> (<MathFormula tex="\det(M)" />)
                measures how a square matrix scales signed volume—<MathFormula tex="\det(M) \neq 0" /> means the matrix
                is invertible (unique solution). A <strong>bipartite graph</strong> splits its nodes into two disjoint
                groups (like Jobs and GPUs) with edges <em>only</em> crossing between the two groups (never within a
                group, so it has no odd-length cycles).
              </p>
              <p>
                How do you recognize a <strong>Totally Unimodular Matrix (TUM)</strong> quickly without checking
                exponentially many submatrices? Use the <strong>Heller–Tompkins / Ghouila-Houri sufficient condition</strong>:
              </p>
              <ul>
                <li>Every entry is in <MathFormula tex="\{-1, 0, +1\}" />.</li>
                <li>Each column has at most two nonzero entries.</li>
                <li>
                  The rows can be partitioned into two sets <MathFormula tex="R_1 \cup R_2" /> such that if a column has
                  two nonzeros of the <em>same</em> sign they lie in different sets, and if of <em>opposite</em> sign
                  they lie in the same set (for directed flow graphs, set <MathFormula tex="R_2 = \emptyset" />; for
                  undirected bipartite matching, <MathFormula tex="R_1, R_2" /> are the two vertex parts!).
                </li>
              </ul>
              <Callout kind="pitfall" title="Adding One Weight Constraint Destroys TUM">
                Pure 1-to-1 worker-to-task assignment is TUM and solves as an LP. Add a single budget/memory constraint
                with coefficients like <MathFormula tex="4x_1 + 6x_2 + 8x_3 \le 16" /> (knapsack row), and TUM breaks
                immediately—requiring Branch-and-Bound!
              </Callout>
            </>
          ),
          terms: [
            'Totally Unimodular Matrix (TUM)',
            'Hoffman–Kruskal Theorem',
            'Node–Arc Incidence Matrix',
            'Bipartite Matching',
          ],
          references: [
            {
              label: 'Integral Boundary Points of Convex Polyhedra',
              authors: 'Hoffman, A. J. & Kruskal, J. B.',
              venue: 'Linear Inequalities and Related Systems, Annals of Mathematics Studies 38, pp. 223–246',
              year: 1956,
            },
            {
              label: 'An Extension of a Theorem of Dantzig’s',
              authors: 'Heller, I. & Tompkins, C. B.',
              venue: 'Linear Inequalities and Related Systems, Annals of Mathematics Studies 38, pp. 247–254',
              year: 1956,
            },
          ],
        },
        {
          id: 'cramer-tum-integrality-derivation',
          title: 'Worked Proof: Cramer’s Rule & Exact Integer Vertices for TUM Constraints',
          subtitle:
            'Why det(A_B) ∈ {−1, +1} forces every continuous LP Basic Feasible Solution (BFS) to be exact integers',
          tag: 'Mechanism · Worked Proof',
          fragments: 0,
          takeaway:
            'By Cramer’s Rule, x_B = adj(A_B)b / det(A_B): since A and b are integral, adj(A_B)b is integral, and Total Unimodularity guarantees det(A_B) = ±1 so division introduces zero fractions.',
          visual: (
            <Derivation
              title="Proof That TUM + Integer Right-Hand Side (RHS) Yields Integral LP Vertices"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Add slack variables and preserve Total Unimodularity',
                  tex: 'Ax \\le b,\\; x \\ge 0 \\iff [A \\mid I_m]\\begin{bmatrix}x \\\\ s\\end{bmatrix} = b,\\; x,s \\ge 0',
                  note: 'Appending identity columns e_i preserves Total Unimodularity: expanding any determinant along a unit column e_i yields ±1 times a smaller square submatrix of A, still in {−1, 0, +1}.',
                },
                {
                  label: 'Extract an invertible m × m LP basis A_B',
                  tex: 'x_N = 0, \\qquad A_B x_B = b \\implies x_B = A_B^{-1} b',
                  note: 'By the Fundamental Equivalence (Section 3.1.1), every extreme point corresponds to an m × m invertible submatrix A_B of [A | I_m].',
                },
                {
                  label: 'Apply Cramer’s Rule / Adjugate Matrix Formula',
                  tex: 'x_B = \\frac{1}{\\det(A_B)} \\operatorname{adj}(A_B)\\, b, \\qquad [\\operatorname{adj}(A_B)]_{ij} = (-1)^{i+j} \\det(M_{ji})',
                  note: 'Because every entry of A_B is in {−1, 0, +1} ⊂ ℤ, every cofactor det(M_{ji}) is an integer, so adj(A_B) ∈ ℤ^{m×m} and adj(A_B)b ∈ ℤ^m whenever b ∈ ℤ^m.',
                },
                {
                  label: 'Conclude x_B ∈ ℤ^m from det(A_B) ∈ {−1, +1}',
                  tex: '\\det(A_B) \\neq 0 \\text{ and } A \\text{ TUM} \\implies \\det(A_B) \\in \\{-1, +1\\} \\implies x_B = \\pm \\operatorname{adj}(A_B)b \\in \\mathbb{Z}^m',
                  note: 'Dividing an integer vector by ±1 leaves every coordinate an exact integer—so Simplex returns an exact integer solution!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <em>Quick self-contained reminder:</em> <strong>Cramer’s rule</strong> gives a closed-form formula for
                solving <MathFormula tex="A_B x_B = b" /> without guessing fractions: it writes{' '}
                <MathFormula tex="x_B = \operatorname{adj}(A_B)\, b / \det(A_B)" />, where the{' '}
                <strong>adjugate</strong> <MathFormula tex="\operatorname{adj}(A_B)" /> is built purely by multiplying
                and adding entries of <MathFormula tex="A_B" /> (each entry is a signed sub-determinant called a{' '}
                <em>cofactor</em>).
              </p>
              <p>Walk through the four proof steps slowly:</p>
              <ol>
                <li>
                  <strong>Step 1 (Add slacks safely):</strong> Turning <MathFormula tex="Ax \le b" /> into{' '}
                  <MathFormula tex="[A \mid I_m][x; s] = b" /> keeps the matrix TUM because any column of{' '}
                  <MathFormula tex="I_m" /> has a single <MathFormula tex="1" /> and all zeros—expanding a determinant
                  along it multiplies a smaller submatrix determinant of <MathFormula tex="A" /> by{' '}
                  <MathFormula tex="\pm 1" />.
                </li>
                <li>
                  <strong>Step 2 (Pick a corner):</strong> Every LP Basic Feasible Solution (BFS) keeps{' '}
                  <MathFormula tex="x_N = 0" /> and solves the square invertible system{' '}
                  <MathFormula tex="A_B x_B = b" />.
                </li>
                <li>
                  <strong>Step 3 (Integer numerator):</strong> Since <MathFormula tex="A_B" /> and{' '}
                  <MathFormula tex="b" /> contain only integers, every cofactor in{' '}
                  <MathFormula tex="\operatorname{adj}(A_B)" /> is computed purely with addition, subtraction, and
                  multiplication—so the entire numerator <MathFormula tex="\operatorname{adj}(A_B) b" /> is guaranteed
                  to be an exact integer vector!
                </li>
                <li>
                  <strong>Step 4 (Denominator ±1):</strong> The <em>only</em> division happens when dividing by{' '}
                  <MathFormula tex="\det(A_B)" />. Because <MathFormula tex="A_B" /> is invertible (
                  <MathFormula tex="\det \neq 0" />) and TUM restricts determinants to{' '}
                  <MathFormula tex="\{-1, 0, +1\}" />, we must have <MathFormula tex="\det(A_B) = \pm 1" />. Dividing
                  integers by <MathFormula tex="+1" /> or <MathFormula tex="-1" /> never produces fractions!
                </li>
              </ol>
              <p>
                Now contrast that with a non-TUM matrix like{' '}
                <MathFormula tex="A_B = \begin{bmatrix} 1 &amp; 1 \\ 1 &amp; -1 \end{bmatrix}" /> and{' '}
                <MathFormula tex="b = [3, 0]^T" /> (which you can explore in Lab Preset 3!). Every entry is still in{' '}
                <MathFormula tex="\{-1, 0, +1\}" />, yet <MathFormula tex="\det(A_B) = (1)(-1) - (1)(1) = -2" />.
                Dividing the integer numerator <MathFormula tex="[-3, -3]^T" /> by <MathFormula tex="-2" /> creates
                the fractional corner <MathFormula tex="(1.5, 1.5)" />!
              </p>
            </>
          ),
          terms: ['Cramer’s Rule', 'Adjugate Matrix', 'Totally Unimodular Matrix (TUM)'],
        },
        {
          id: 'check-tum-vs-general-ilp',
          title: 'Diagnostic Check: Total Unimodularity & Exact LP Integrality',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Directed min-cost flow and 1-to-1 bipartite matching have Totally Unimodular node–arc incidence matrices; adding multi-unit resource capacities (knapsack/bin-packing) breaks TUM and requires MILP.',
          visual: (
            <CheckQuestion
              scenario="A cloud platform team wants to optimize four scheduling workloads with integer demands/capacities. For three of them, they fear fractional LP relaxation solutions and consider invoking a slow Mixed-Integer Linear Programming (MILP) solver."
              prompt="Which optimization problem below is GUARANTEED to yield an exact integer optimum at every Basic Feasible Solution (BFS) of its plain Linear Programming (LP) relaxation—without needing Branch-and-Bound?"
              options={[
                {
                  id: 'a',
                  label: 'Minimum-cost 1-to-1 bipartite assignment of N jobs to N GPUs with integer affinities',
                  detail: 'Constraint matrix is a bipartite node–arc incidence matrix (TUM) with RHS b = 1 ∈ ℤ^{2N}.',
                },
                {
                  id: 'b',
                  label: '0–1 Knapsack packing pods with heterogeneous RAM sizes (12, 19, 27 GB) into a 40 GB server',
                  detail: 'Single capacity row [12, 19, 27] has entries outside {−1, 0, +1}, breaking Total Unimodularity.',
                },
                {
                  id: 'c',
                  label: 'Multi-commodity flow routing two distinct traffic classes sharing integer link capacities',
                  detail: 'Bundle constraints couple two commodities on the same arc, creating half-integer cycle vertices.',
                },
                {
                  id: 'd',
                  label: 'Graph vertex cover with x_u + x_v ≥ 1 on a 3-node triangle graph',
                  detail: 'Odd-cycle incidence matrix of K₃ has determinant 2 (fractional vertex (0.5, 0.5, 0.5)).',
                },
              ]}
              correctId="a"
              explanation="Bipartite 1-to-1 assignment has a node–arc incidence matrix where rows partition into Jobs ∪ GPUs and every column has two +1 entries in different sets—satisfying Heller–Tompkins Total Unimodularity! By Hoffman–Kruskal (and Birkhoff–von Neumann), every vertex of the doubly stochastic polytope is an exact 0–1 permutation matrix. By contrast, Knapsack (Option B), Multi-Commodity Flow (Option C), and Odd-Cycle Vertex Cover (Option D, det = 2 gives (0.5, 0.5, 0.5)) all admit fractional LP corners!"
            />
          ),
          notes: (
            <>
              <p>
                Test each workload against the two TUM requirements—(1) entries in{' '}
                <MathFormula tex="\{-1, 0, +1\}" /> and (2) every square submatrix determinant in{' '}
                <MathFormula tex="\{-1, 0, +1\}" />:
              </p>
              <ul>
                <li>
                  <strong>Option A (YES — exact integers!):</strong> Remember a <strong>bipartite graph</strong> splits
                  nodes into two disjoint sets (here Jobs and GPUs) with edges only crossing between them. Every edge
                  column puts one <MathFormula tex="+1" /> in the Jobs set and one <MathFormula tex="+1" /> in the GPUs
                  set—satisfying the Heller–Tompkins sufficient condition for Total Unimodularity! So plain LP always
                  returns an exact 0–1 matching.
                </li>
                <li>
                  <strong>Option B (NO — Knapsack):</strong> Weights <MathFormula tex="[12, 19, 27]" /> are outside{' '}
                  <MathFormula tex="\{-1, 0, +1\}" />, so even <MathFormula tex="1 \times 1" /> submatrices violate TUM.
                </li>
                <li>
                  <strong>Option C (NO — Multi-Commodity Flow):</strong> Linking two distinct traffic types on shared
                  edges creates bundle constraints that break the two-nonzeros-per-column rule and allow half-integer
                  flows.
                </li>
                <li>
                  <strong>Option D (NO — Odd-Cycle Vertex Cover):</strong> This is a classic interview trap! On a
                  bipartite graph (only even cycles), vertex cover is TUM and solves as an LP (Kőnig’s theorem). On a
                  3-node triangle <MathFormula tex="K_3" /> (an odd cycle!), the incidence matrix has{' '}
                  <MathFormula tex="\det \begin{bmatrix} 1 &amp; 1 &amp; 0 \\ 0 &amp; 1 &amp; 1 \\ 1 &amp; 0 &amp; 1 \end{bmatrix} = 2" />,
                  giving the fractional LP optimum <MathFormula tex="x = (0.5, 0.5, 0.5)" /> (cost <MathFormula tex="1.5" />
                  vs. true integer cover cost <MathFormula tex="2" />)!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'branch-bound-cutting-planes-scheduling',
      number: '3.2.2',
      title: 'Branch-and-Bound, Cutting Planes & Cluster Scheduling',
      depth: 'sota',
      summary:
        'Formulate production Central Processing Unit (CPU) / Graphics Processing Unit (GPU) cluster schedulers as tight MILPs, prune search trees with Branch-and-Bound + Dual Simplex warm-starts, derive Gomory cuts, and explore LpSimplexBranchLab.',
      prerequisites: ['Section 3.2.1 (ILP, LP Relaxation & TUM)'],
      terms: [
        'Branch-and-Bound',
        'Upper Bound (UB)',
        'Lower Bound (LB)',
        'Gomory Cutting Plane',
        'Chvátal–Gomory (CG) Cut',
        'Big-M Formulation',
        'Dual Simplex Warm-Start',
      ],
      slides: [
        {
          id: 'cluster-scheduling-milp-formulation',
          title: 'Cluster Scheduling & Bin-Packing as Mixed-Integer Linear Programming (MILP)',
          subtitle:
            'Formulating multi-resource Central Processing Unit (CPU) / Graphics Processing Unit (GPU) pod placement and tight vs. weak Big-M bounds',
          tag: 'SOTA · Production Modeling',
          fragments: 3,
          takeaway:
            'Tightening Big-M aggregates into disaggregated indicator cuts x_{i,m} ≤ y_m and adding symmetry-breaking order y_1 ≥ y_2 ≥ … keeps LP relaxation gaps tiny in cluster schedulers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.75rem',
                  background: 'var(--bg-subtle)',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.42,
                }}
              >
                <strong>Acronym decoder:</strong> <strong>ILP</strong> = Integer Linear Program (all variables whole
                numbers) · <strong>MILP</strong> = Mixed-Integer LP (mix of whole-number &amp; continuous variables) ·{' '}
                <strong>TUM</strong> = Totally Unimodular Matrix (LP gives exact integers automatically) ·{' '}
                <strong>B&amp;B</strong> = Branch-and-Bound (tree search splitting fractional variables) ·{' '}
                <strong>B&amp;C</strong> = Branch-and-Cut (B&amp;B + cutting planes) · <strong>LB / UB</strong> =
                Lower / Upper Bound.
              </div>
              <ClusterSchedulingMilpSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Multi-Resource Bin-Packing
                    </div>
                    <MathFormula tex="\sum_{m} x_{i,m} = 1,\quad \sum_{i} r_{i,d}\, x_{i,m} \le R_{m,d}\, y_m" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Each pod <MathFormula tex="i" /> is assigned to one server <MathFormula tex="m" /> across all
                      resource dimensions <MathFormula tex="d \in \{\text{CPU}, \text{RAM}, \text{GPU}\}" /> while
                      minimizing active server cost <MathFormula tex="\sum_m c_m y_m" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Tight Indicator vs. Loose Big-M
                    </div>
                    <MathFormula tex="x_{i,m} \le y_m \;\;\text{tighter than}\;\; \sum_{i=1}^N x_{i,m} \le N y_m" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Both enforce the exact same integer set, yet <MathFormula tex="\sum_i x_{i,m} \le N y_m" /> lets
                      the LP relaxation turn a server &ldquo;<MathFormula tex="1/N" />-on&rdquo; to place 1 pod!
                      Disaggregating <MathFormula tex="x_{i,m} \le y_m" /> shrinks Branch-and-Bound trees by orders of
                      magnitude.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Symmetry-Breaking Constraints
                    </div>
                    <MathFormula tex="y_1 \ge y_2 \ge \dots \ge y_M \quad (\text{identical servers})" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="M = 20" /> servers are identical, every placement has{' '}
                      <MathFormula tex="20!" /> identical permutations. Adding canonical ordering cuts eliminates
                      exponentially many duplicate search branches!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <em>Quick self-contained reminder:</em> A <strong>Big-M formulation</strong> uses a binary switch{' '}
                <MathFormula tex="y_m \in \{0, 1\}" /> multiplied by a large constant <MathFormula tex="M" /> (here{' '}
                <MathFormula tex="M = N" />, the total pod count) to turn a constraint &ldquo;on&rdquo; (
                <MathFormula tex="y_m = 1" />) or &ldquo;off&rdquo; (<MathFormula tex="y_m = 0" />). Look at the
                loophole it creates inside the continuous LP relaxation: with <MathFormula tex="N = 50" /> pods, placing
                just <strong>1 pod</strong> on server <MathFormula tex="m" /> (<MathFormula tex="x_{1,m} = 1" />) only
                requires <MathFormula tex="1 \le 50 y_m \implies y_m = 1/50 = 0.02" />—letting the LP pretend a server
                is only 2% powered on! Disaggregating into <MathFormula tex="x_{i,m} \le y_m" /> forces{' '}
                <MathFormula tex="y_m \ge 1" /> immediately.
              </p>
              <p>
                Notice the golden rule of MILP engineering: <strong>two formulations with identical integer solutions can
                differ by 1000× in solve time</strong> because their LP relaxations differ! Always pick the tightest Big-M
                constant possible (e.g. exact pod capacity rather than <MathFormula tex="10^6" />) and disaggregate
                activation constraints whenever feasible.
              </p>
              <Callout kind="production" title="TetriSched & Kubernetes MILP Schedulers">
                Production cluster schedulers like TetriSched and batch GPU gang-schedulers formulate short-horizon
                multi-resource placement as MILPs solved with strict 100 ms–2 s time budgets, returning the best incumbent
                found so far with a certified optimality gap <MathFormula tex="(\text{UB} - \text{LB}) / \text{UB}" />!
              </Callout>
            </>
          ),
          terms: ['Big-M Formulation', 'Disaggregated Cut', 'Symmetry Breaking', 'Optimality Gap'],
          references: [
            {
              label: 'Integer Programming',
              authors: 'Wolsey, L. A.',
              venue: 'Wiley-Interscience',
              year: 1998,
            },
            {
              label: 'TetriSched: Global Rescheduling with Adaptive Plan-Ahead in Mixed Heterogeneous Clusters',
              authors: 'Tumanov, A., Zhu, T., Park, J. W., Kozuch, M. A., Harchol-Balter, M., & Ganger, G. R.',
              venue: 'Proceedings of EuroSys',
              year: 2016,
            },
          ],
        },
        {
          id: 'branch-and-bound-and-dual-simplex',
          title: 'Branch-and-Bound Search & Dual Simplex Warm-Starting',
          subtitle:
            'Tightening global Lower Bound (LB) and Upper Bound (UB) while pruning subtrees without solving from scratch',
          tag: 'SOTA · Tree Search & Warm-Starts',
          fragments: 3,
          takeaway:
            'Branch-and-Bound splits fractional variables into disjoint subproblems, prunes by infeasibility, integrality, or bound (LB ≥ UB), and warm-starts every child LP in milliseconds using Dual Simplex.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BranchAndBoundPruningSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Disjoint Variable Branching
                    </div>
                    <MathFormula tex="x_k = f \notin \mathbb{Z} \implies (x_k \le \lfloor f \rfloor)\;\lor\;(x_k \ge \lceil f \rceil)" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because no integer exists strictly between <MathFormula tex="\lfloor f \rfloor" /> and{' '}
                      <MathFormula tex="\lceil f \rceil" />, the two child branches partition all valid integer solutions
                      while strictly cutting off the parent&apos;s fractional LP point.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Three Exact Pruning Rules
                    </div>
                    <MathFormula tex="\text{Prune if: Infeasible }\;\lor\; x \in \mathbb{Z}^n \;\lor\; \text{LB}_{\text{node}} \ge \text{UB}_{\text{best}}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Global <strong>Upper Bound (UB)</strong> tracks the best integral solution found; global{' '}
                      <strong>Lower Bound (LB)</strong> is <MathFormula tex="\min" /> over all open leaf relaxations.
                      Once <MathFormula tex="\text{UB} - \text{LB} \le \varepsilon" />, global optimality is certified!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Dual Simplex Warm-Start
                    </div>
                    <MathFormula tex="\text{Parent optimal } \bar{c} \ge 0 \xrightarrow{\text{add } x_k \le \lfloor f \rfloor} \text{still dual-feasible!}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Adding a child bound makes the parent primal BFS infeasible, yet its reduced costs{' '}
                      <MathFormula tex="\bar{c} \ge 0" /> stay valid! <strong>Dual Simplex</strong> walks directly from
                      the parent basis to the child optimum in ~5–20 pivots.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Which fractional variable <MathFormula tex="x_k" /> should Branch-and-Bound split on? Picking poorly
                doubles tree depth exponentially! Modern solvers use <strong>Strong Branching</strong> (tentatively
                running a few Dual Simplex pivots on top candidate variables to measure which yields the largest LB
                gain) combined with <strong>Pseudocost Branching</strong> (learning historical objective impact per unit
                fractional change).
              </p>
              <Callout kind="research" title="Node Selection: Best-Bound vs. Depth-First Diving">
                <strong>Best-Bound First</strong> (priority queue ordered by smallest node LB) minimizes total nodes
                needed to prove optimality, whereas <strong>Depth-First Diving</strong> quickly reaches feasible integer
                incumbents (lowering UB early so other branches prune sooner) while keeping memory <MathFormula tex="O(\text{depth})" />.
                Production solvers interleave both!
              </Callout>
            </>
          ),
          terms: ['Branch-and-Bound', 'Upper Bound (UB)', 'Lower Bound (LB)', 'Dual Simplex Warm-Start', 'Strong Branching'],
          references: [
            {
              label: 'An Automatic Method of Solving Discrete Programming Problems',
              authors: 'Land, A. H. & Doig, A. G.',
              venue: 'Econometrica, 28(3), pp. 497–520',
              year: 1960,
            },
          ],
        },
        {
          id: 'gomory-cutting-planes-branch-and-cut',
          title: 'Cutting Planes (Gomory Cuts) & Modern Branch-and-Cut',
          subtitle:
            'Slicing away fractional LP vertices directly from Simplex tableau rows via Chvátal–Gomory (CG) inequalities',
          tag: 'SOTA · Polyhedral Cutting Planes',
          fragments: 3,
          takeaway:
            'Gomory cuts exploit fractional parts f = ā − ⌊ā⌋ of Simplex rows to derive valid inequalities ∑ f_ij x_j ≥ f_i that cut off the current fractional LP vertex without removing any integer solution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <GomoryCutGeometrySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Gomory Fractional Cut
                    </div>
                    <MathFormula tex="\sum_{j \in N} f_{ij} x_j \ge f_i, \quad f_{ij} = \bar{a}_{ij} - \lfloor \bar{a}_{ij} \rfloor" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      At the fractional LP corner (<MathFormula tex="x_N = 0" />), the Left-Hand Side (LHS) is <MathFormula tex="0 &lt; f_i" />,
                      so the cut strictly separates the LP vertex—yet every nonnegative integer point satisfies it!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Chvátal–Gomory (CG) &amp; Cover Cuts
                    </div>
                    <MathFormula tex="u^T A \in \mathbb{Z}^n,\; u \ge 0 \implies (u^T A) x \le \lfloor u^T b \rfloor" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For bin-packing knapsack rows <MathFormula tex="\sum w_i x_i \le C" />, any minimal cover{' '}
                      <MathFormula tex="S" /> with <MathFormula tex="\sum_{i \in S} w_i &gt; C" /> yields the{' '}
                      <strong>knapsack cover cut</strong> <MathFormula tex="\sum_{i \in S} x_i \le |S| - 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Modern Branch-and-Cut Stack
                    </div>
                    <MathFormula tex="\text{Presolve} \to \text{Root Cuts} \to \text{B\&B + Dual Simplex}" display />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Modern solvers (HiGHS, <strong>Solving Constraint Integer Programs (SCIP)</strong>, Gurobi) run
                      presolve bound tightening, generate Gomory/Mixed-Integer Rounding/Cover cuts at the root, and
                      continue cutting inside the search tree.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did pure cutting-plane methods struggle in the 1960s before combining with Branch-and-Bound? Because
                adding thousands of dense Gomory cuts to a single LP slows down Simplex LU factorizations and causes
                numerical ill-conditioning. Generating a few rounds of sharp cuts at the root node (and sparingly inside
                the tree) raises the LB dramatically while keeping Dual Simplex blazing fast.
              </p>
              <Callout kind="invariant" title="Verify Rounding Direction Carefully!">
                In <MathFormula tex="a^T x \le b" /> with integer <MathFormula tex="a \in \mathbb{Z}^n,\, x \in \mathbb{Z}^n" />,
                the LHS <MathFormula tex="a^T x" /> is an integer <MathFormula tex="\le b" />, so you always round the
                RHS <strong>DOWN</strong> (<MathFormula tex="\lfloor b \rfloor" />). Conversely, for{' '}
                <MathFormula tex="a^T x \ge b" />, you round the RHS <strong>UP</strong> (<MathFormula tex="\lceil b \rceil" />)!
              </Callout>
            </>
          ),
          terms: [
            'Gomory Cutting Plane',
            'Chvátal–Gomory (CG) Cut',
            'Knapsack Cover Cut',
            'Branch-and-Cut',
            'Solving Constraint Integer Programs (SCIP)',
          ],
          references: [
            {
              label: 'Outline of an Algorithm for Integer Solutions to Linear Programs',
              authors: 'Gomory, R. E.',
              venue: 'Bulletin of the American Mathematical Society, 64(5), pp. 275–278',
              year: 1958,
            },
            {
              label: 'A Branch-and-Cut Algorithm for the Resolution of Large-Scale Symmetric Traveling Salesman Problems',
              authors: 'Padberg, M. & Rinaldi, G.',
              venue: 'SIAM Review, 33(1), pp. 60–100',
              year: 1991,
            },
          ],
        },
        {
          id: 'branch-and-cut-python-walkthrough',
          title: 'Python Trace: Best-Bound Branch-and-Bound for Cluster Task Placement',
          subtitle:
            'Coordinating min-heap LB node selection, Dual Simplex warm-starts, Gomory cuts, and three-way pruning',
          tag: 'SOTA · Solver Kernel Walkthrough',
          fragments: 0,
          takeaway:
            'A production MILP loop orders open subproblems by lowest LP relaxation bound, prunes immediately whenever lb ≥ best_ub, strengthens with cuts, and passes parent bases to Dual Simplex children.',
          visual: (
            <CodeWalkthrough
              title="Best-First Branch-and-Cut Loop with Dual Simplex Warm-Starting"
              filename="cluster_branch_and_cut.py"
              language="python"
              code={BRANCH_BOUND_CODE}
              steps={[
                {
                  title: 'Solve root LP relaxation & initialize min-heap by Lower Bound (LB)',
                  lines: [5, 6, 7, 8, 10],
                  tag: 'Root Relaxation',
                  explanation:
                    'Solve the continuous LP relaxation at the root. If infeasible, the MILP is infeasible immediately. Otherwise push (root.obj, node_id, bounds, basis) onto a min-heap ordered by tightest global LB.',
                },
                {
                  title: 'Pop best-LB node, Dual Simplex warm-start & prune by bound/infeasibility',
                  lines: [13, 14, 15, 16, 17, 18],
                  tag: 'Bound & Infeasibility Pruning',
                  explanation:
                    'Even if a node was pushed before best_ub improved, checking lb >= best_ub - 1e-9 before solving skips dead subtrees entirely. Passing warm_start=basis lets Dual Simplex re-optimize in ~10 pivots.',
                },
                {
                  title: 'Certify integrality and tighten global incumbent Upper Bound (UB)',
                  lines: [19, 20, 21, 22],
                  tag: 'Integrality Pruning',
                  explanation:
                    'If every integer-constrained variable is within tolerance of an integer, we have an exact feasible solution for this subtree! Update best_ub and prune the subtree—no branching needed.',
                },
                {
                  title: 'Generate Gomory cut & branch floor/ceil inheriting parent basis',
                  lines: [24, 25, 26, 27, 28, 29, 30, 31],
                  tag: 'Cut & Branch',
                  explanation:
                    'Optionally slice the fractional corner with a Gomory cut, then branch on x_k <= floor(val) and x_k >= ceil(val). Passing node.basis gives both children a dual-feasible warm start.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through <code>solve_cluster_milp</code> step by step to see how every piece of Chapter 3 snaps
                together into a real solver kernel:
              </p>
              <ol>
                <li>
                  <strong>Lines 5–10 (Root LP &amp; min-heap):</strong> Before any branching happens, we solve one
                  continuous LP relaxation. If the root is infeasible, no integer solution can exist, so return
                  immediately. Otherwise push <code>(root.obj, 0, root_bounds, root.basis)</code> into a min-heap (
                  <code>heapq</code>) keyed by the LP <strong>lower bound</strong> <code>root.obj</code> so the solver
                  always expands the most promising open subproblem first (<em>Best-Bound First</em>). The counter{' '}
                  <code>next_id</code> breaks heap ties so Python never tries to compare dictionaries or basis objects!
                </li>
                <li>
                  <strong>Lines 13–18 (Eager pruning &amp; Dual Simplex warm-start):</strong> Check{' '}
                  <code>lb &gt;= best_ub - 1e-9</code> <em>before</em> calling <code>solve_lp</code>! That is{' '}
                  <strong>eager bound pruning</strong>: whenever an integer solution lowers <code>best_ub</code>,
                  thousands of queued nodes with worse parent bounds get discarded in <MathFormula tex="O(1)" /> time
                  without running a single Simplex pivot. If a node survives, passing <code>warm_start=basis</code>{' '}
                  hands Dual Simplex the parent’s already dual-feasible basis so it re-optimizes in ~5–20 pivots instead
                  of solving from scratch. (The tiny <code>1e-9</code> tolerance guards against floating-point
                  rounding noise.)
                </li>
                <li>
                  <strong>Lines 19–22 (Integrality check):</strong> If <code>find_most_fractional</code> returns{' '}
                  <code>None</code>, every integer-constrained variable is already whole! Because we already confirmed{' '}
                  <code>node.obj &lt; best_ub</code>, this becomes our new best incumbent solution—and this subtree is
                  complete (no further branching needed).
                </li>
                <li>
                  <strong>Lines 24–31 (Cutting plane + floor/ceil branching):</strong> Before splitting the feasible
                  region, <code>add_gomory_cut(node)</code> slices off the fractional corner to tighten the LP lower
                  bound. Then we split the most fractional variable <code>val</code> into two disjoint subproblems:{' '}
                  <code>&lt;= math.floor(val)</code> and <code>&gt;= math.ceil(val)</code>. Because no integer lives
                  between floor and ceil, zero valid integer solutions are lost—and both children inherit{' '}
                  <code>node.basis</code> as their warm start!
                </li>
              </ol>
            </>
          ),
          terms: ['Best-Bound First', 'Dual Simplex Warm-Start', 'Eager Bound Pruning'],
        },
        {
          id: 'lp-simplex-branch-lab',
          title: 'Interactive Lab: Simplex, Klee–Minty, Total Unimodularity & Branch-and-Bound',
          subtitle:
            'Predict–Observe–Explain (POE) across Simplex pivoting, worst-case Klee–Minty boxes, Cramer integrality, and Gomory cuts',
          tag: 'Interactive Lab · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Simplex traverses polytope edges while IPM follows the smooth central path; Total Unimodularity keeps LP vertices integral, and Branch-and-Cut slices off fractional corners when TUM fails.',
          visual: <LpSimplexBranchLab />,
          notes: (
            <>
              <p>
                Work through all four presets using the Step-0{' '}
                <strong>Predict–Observe–Explain (POE)</strong> workflow:
              </p>
              <ol>
                <li>
                  <strong>Simplex vs. IPM Path:</strong> Watch Simplex walk boundary corners{' '}
                  <MathFormula tex="(0,0) \to (3,0) \to (2,2)" /> while IPM’s log-barrier central path glides smoothly
                  through the strict interior.
                </li>
                <li>
                  <strong>Klee–Minty Worst Case:</strong> See why Dantzig’s greedy reduced-cost rule visits all{' '}
                  <MathFormula tex="4 = 2^2" /> vertices on a sheared box while IPM cuts straight across.
                </li>
                <li>
                  <strong>TUM vs. Fractional LP:</strong> Verify via Cramer’s Rule that entries in{' '}
                  <MathFormula tex="\{-1, 0, +1\}" /> are NOT enough when <MathFormula tex="|\det(A_B)| = 2" />!
                </li>
                <li>
                  <strong>Branch-and-Bound &amp; Cut:</strong> Observe why rounding <MathFormula tex="(1.5, 1.5)" />{' '}
                  fails, and how either branching on <MathFormula tex="x_1" /> or adding the Chvátal–Gomory cut{' '}
                  <MathFormula tex="x_1 \le 1" /> immediately recovers <MathFormula tex="(1, 2)" /> (<MathFormula tex="z^* = 4" />).
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Simplex Algorithm',
            'Interior-Point Method (IPM)',
            'Totally Unimodular Matrix (TUM)',
            'Branch-and-Bound',
          ],
        },
        {
          id: 'check-branch-bound-cutting-planes',
          title: 'Diagnostic Check: Branch-and-Bound Pruning & Gomory Cut Validity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'In minimization Branch-and-Bound, any node with LP relaxation LB ≥ global UB is pruned immediately; at active fractional nodes, Gomory cut ∑ f_ij x_j ≥ f_i cuts off the fractional corner without losing any integer solution.',
          visual: (
            <CheckQuestion
              scenario="You are solving a minimization cluster-scheduling ILP (x₁, x₃, x₄ ∈ ℤ≥₀) via Branch-and-Cut. A valid integral incumbent solution gives global Upper Bound UB = 22. At Node A, the LP relaxation solves to z_LP = 23.0 (fractional). At Node B, the LP relaxation solves to z_LP = 19.5 with Simplex optimal row x₁ + 1.5 x₃ + 0.75 x₄ = 3.75 (where x₁ is basic at 3.75, and x₃ = x₄ = 0 are non-basic)."
              prompt="Which pair of solver actions at Node A and Node B is mathematically valid and exact?"
              options={[
                {
                  id: 'a',
                  label: 'Branch further on Node A (fractional values might improve below 22); at Node B add cut 0.5 x₃ + 0.75 x₄ ≤ 0.75',
                  detail: 'Wrongly explores Node A despite LB ≥ UB, and flips the Gomory inequality sign.',
                },
                {
                  id: 'b',
                  label: 'Prune Node A by bound (23.0 ≥ 22); at Node B add cut 1.5 x₃ + 0.75 x₄ ≥ 3.75',
                  detail: 'Drops x₁ completely from the equality rather than extracting fractional parts f_ij.',
                },
                {
                  id: 'c',
                  label: 'Prune Node A by bound (23.0 ≥ 22); at Node B add Gomory cut 0.5 x₃ + 0.75 x₄ ≥ 0.75',
                  detail: 'Node A’s best possible integer completion is ≥ 23.0 ≥ UB; Node B’s fractional cut slices off x₃ = x₄ = 0 while preserving integer points like (0, 2, 1).',
                },
                {
                  id: 'd',
                  label: 'Prune both Node A and Node B because both LP optima are fractional',
                  detail: 'Fractional LP optima do NOT imply infeasibility—Node B (LB = 19.5 < 22) may still beat UB = 22!',
                },
              ]}
              correctId="c"
              explanation="At Node A, LP relaxation gives LB = 23.0 ≥ global UB = 22, so no integer descendant of Node A can beat 22—prune by bound! At Node B (LB = 19.5 < 22), decomposing x₁ + (1 + 0.5)x₃ + (0 + 0.75)x₄ = 3 + 0.75 gives 0.5x₃ + 0.75x₄ − 0.75 = 3 − x₁ − x₃ ∈ ℤ. Because x₃, x₄ ≥ 0, 0.5x₃ + 0.75x₄ − 0.75 ≥ −0.75 forces the integer RHS to be ≥ 0, yielding 0.5x₃ + 0.75x₄ ≥ 0.75! This cuts off (3.75, 0, 0) where LHS = 0 < 0.75, while keeping valid integer points such as (x₁=0, x₃=2, x₄=1) where 0.5(2)+0.75(1) = 1.75 ≥ 0.75."
            />
          ),
          notes: (
            <>
              <p>
                Take Node A and Node B one at a time so both pruning and Gomory arithmetic feel effortless:
              </p>
              <ol>
                <li>
                  <strong>Node A (minimization bound pruning):</strong> We already hold a valid integer solution of cost{' '}
                  <code>UB = 22</code>. Node A’s <em>relaxed</em> LP optimum is <code>23.0</code>. Since adding integer
                  constraints can only <em>restrict</em> the feasible region (raising or keeping minimum cost), every
                  integer descendant under Node A costs <strong>at least 23.0</strong>—it can never beat{' '}
                  <code>22</code>! Prune Node A immediately.
                </li>
                <li>
                  <strong>Node B (must explore &amp; cut!):</strong> Node B’s LP lower bound is <code>19.5 &lt; 22</code>,
                  so a better integer solution might still hide underneath it (eliminating Option D). Split every number
                  in the Simplex row <MathFormula tex="x_1 + 1.5x_3 + 0.75x_4 = 3.75" /> into{' '}
                  <em>integer floor + fractional remainder</em>:{' '}
                  <MathFormula tex="1.5 = 1 + 0.5" />, <MathFormula tex="0.75 = 0 + 0.75" />, and{' '}
                  <MathFormula tex="3.75 = 3 + 0.75" />. Moving all integer pieces to the right shows{' '}
                  <MathFormula tex="0.5x_3 + 0.75x_4 - 0.75" /> must be an integer; since{' '}
                  <MathFormula tex="x_3, x_4 \ge 0" />, that expression is at least <MathFormula tex="-0.75" />, so as
                  an integer it must be <MathFormula tex="\ge 0" />! That gives{' '}
                  <strong><MathFormula tex="0.5x_3 + 0.75x_4 \ge 0.75" /></strong>.
                </li>
                <li>
                  <strong>Sanity-check 3 points:</strong>
                  <br />• Current fractional LP corner <MathFormula tex="(x_1=3.75, x_3=0, x_4=0)" /> gives LHS{' '}
                  <MathFormula tex="0 &lt; 0.75" /> → <strong>cut off!</strong>
                  <br />• Valid integer solution <MathFormula tex="(x_1=0, x_3=2, x_4=1)" /> gives LHS{' '}
                  <MathFormula tex="0.5(2)+0.75(1) = 1.75 \ge 0.75" /> → <strong>kept!</strong>
                  <br />• Valid integer solution <MathFormula tex="(x_1=3, x_3=0, x_4=1)" /> gives LHS{' '}
                  <MathFormula tex="0.5(0)+0.75(1) = 0.75 \ge 0.75" /> → <strong>kept tightly!</strong>
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
