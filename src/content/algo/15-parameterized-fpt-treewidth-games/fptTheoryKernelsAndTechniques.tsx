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

const BOUNDED_SEARCH_VC_CODE = `def vertex_cover_branch(adj, k):
    # Base: no edges left -> empty cover suffices; k < 0 -> impossible
    edges_u = next(((u, next(iter(adj[u]))) for u in adj if adj[u]), None)
    if edges_u is None:
        return set()
    if k == 0:
        return None
    # High-degree branching (deg >= 3 -> T(k) <= T(k-1) + T(k-3) = O*(1.4656^k))
    u = max(adj, key=lambda v: len(adj[v]))
    if len(adj[u]) <= 2:
        return solve_max_deg2_poly(adj, k)  # Paths & cycles solved in O(n)!
    # Branch A: pick u (budget k - 1)
    res_a = vertex_cover_branch(remove_vertex(adj, u), k - 1)
    if res_a is not None:
        return res_a | {u}
    # Branch B: skip u -> MUST pick ALL deg(u) neighbors N(u)!
    nbrs = adj[u]
    if len(nbrs) <= k:
        res_b = vertex_cover_branch(remove_set(adj, nbrs), k - len(nbrs))
        if res_b is not None:
            return res_b | set(nbrs)
    return None  # Measure-and-conquer refinements hit O(1.2738^k + kn)`;

const COLOR_CODING_KPATH_CODE = `def color_coding_k_path(n, edges, k, trials):
    for _ in range(trials):  # trials = ceil(e^k * ln(1 / delta))
        color = [rand_int(0, k - 1) for _ in range(n)]
        # dp[mask][v] = True iff simple path of color-set mask ends at v
        dp = [[False] * n for _ in range(1 << k)]
        for v in range(n):
            dp[1 << color[v]][v] = True
        for mask in range(1, 1 << k):
            for u, v in edges:
                if dp[mask][u] and not (mask & (1 << color[v])):
                    dp[mask | (1 << color[v])][v] = True
        full = (1 << k) - 1
        if any(dp[full][v] for v in range(n)):
            return True  # Found a colorful simple k-path in O(2^k * m)!
    return False  # False-negative rate <= delta`;

function ParameterizedScalingSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of XP n^k brute-force versus FPT f(k)*n^c on a 1,000,000-node graph with k=10 Vertex Cover"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="204"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Why 1D NP-Hardness Misses Tiny Parameters: Vertex Cover (n = 1,000,000, k = 10)
      </text>

      {/* Left: XP Brute Force */}
      <rect x="24" y="46" width="386" height="150" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="40" y="68" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Unparameterized / XP: O(n^k) Entangles k with n
      </text>
      <rect x="40" y="80" width="354" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="217" y="98" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        C(10^6, 10) ~ 10^{'{60}'} / 10! ~ 2.7 x 10^{'{53}'} subsets
      </text>
      <text x="40" y="128" fontSize="8.8" fill="var(--text-secondary)">
        One-dimensional O(2^n) or even O(n^k) treats k as an exponent on n.
      </text>
      <text x="40" y="147" fontSize="8.8" fill="var(--text-secondary)">
        Even for k = 10 conflicts, checking all 10-tuples exceeds heat death!
      </text>
      <text x="40" y="172" fontSize="8.1" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--danger)">
        Class XP: O(n^{'{f(k)}'}) -&gt; Polynomial per fixed k, unusable at n=10^6
      </text>

      {/* Right: FPT */}
      <rect x="430" y="46" width="386" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="446" y="68" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Fixed-Parameter Tractable (FPT): O(f(k) + kn)
      </text>
      <rect x="446" y="80" width="354" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="623" y="98" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1.2738^{'{10}'} + 10 * 10^6 ~ 11 + 10^7 ops (&lt; 20 ms!)
      </text>
      <text x="446" y="128" fontSize="8.8" fill="var(--text-secondary)">
        Isolates combinatorial explosion f(k) strictly away from n^{'{O(1)}'}.
      </text>
      <text x="446" y="147" fontSize="8.8" fill="var(--text-secondary)">
        Kernelization shrinks n = 10^6 down to &lt;= 2k = 20 nodes first!
      </text>
      <text x="446" y="172" fontSize="8.1" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        Class FPT: O(f(k) * n^{'{O(1)}'}) -&gt; Linear/poly scaling in production n
      </text>
    </svg>
  );
}

function WHierarchySvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Parameterized complexity hierarchy showing FPT subset W[1] subset W[2] subset XP with canonical problems"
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
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        The W-Hierarchy: FPT ⊆ W[1] ⊆ W[2] ⊆ ... ⊆ XP (Under FPT ≠ W[1] &amp; ETH)
      </text>

      {[
        {
          cls: 'FPT = W[0]',
          runtime: 'f(k) * n^{O(1)}',
          ex: 'Vertex Cover, k-Path, Feedback Vertex Set, Treewidth DP',
          tone: 'ok',
          x: 24,
        },
        {
          cls: 'W[1]-Complete',
          runtime: 'n^{Omega(k)} (ETH)',
          ex: 'k-Clique, k-Independent Set, Short Turing Machine Accept',
          tone: 'warn',
          x: 226,
        },
        {
          cls: 'W[2]-Complete',
          runtime: 'No f(k)n^{O(1)}',
          ex: 'k-Dominating Set, k-Hitting Set (unbounded size), Set Cover',
          tone: 'danger',
          x: 428,
        },
        {
          cls: 'XP (Slice-Wise P)',
          runtime: 'O(n^{f(k)})',
          ex: 'All W[t] classes + k-Clique / Graph Isom. by color-class',
          tone: 'purple',
          x: 630,
        },
      ].map((card, i) => (
        <g key={card.cls}>
          <rect
            x={card.x}
            y="46"
            width="186"
            height="144"
            rx="8"
            fill={`var(--${card.tone}-soft)`}
            stroke={`var(--${card.tone}-border)`}
            strokeWidth="1.5"
          />
          <text x={card.x + 93} y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill={`var(--${card.tone})`}>
            {card.cls}
          </text>
          <rect x={card.x + 12} y="80" width="162" height="24" rx="5" fill="var(--bg-elevated)" stroke={`var(--${card.tone}-border)`} />
          <text x={card.x + 93} y="96" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${card.tone})`}>
            {card.runtime}
          </text>
          <text x={card.x + 93} y="124" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
            {card.ex.split(',')[0]}
          </text>
          <text x={card.x + 93} y="142" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
            {card.ex.split(',').slice(1, 2).join(',')}
          </text>
          <text x={card.x + 93} y="160" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
            {card.ex.split(',').slice(2).join(',')}
          </text>
          {i < 3 && (
            <text x={card.x + 194} y="122" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">
              ⊆
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function CrownKernelSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Crown decomposition (I, H, R) for Vertex Cover where independent set I has N(I) subset H and matching M saturates H"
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
      <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Crown Decomposition (I, H, R): Shrinking Vertex Cover to a 2k-Vertex Kernel
      </text>

      {/* Independent set I */}
      <rect x="28" y="48" width="210" height="142" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="133" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Crown I (Independent Set)
      </text>
      <circle cx="88" cy="100" r="12" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="88" y="104" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        i1
      </text>
      <circle cx="88" cy="136" r="12" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="88" y="140" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        i2
      </text>
      <circle cx="176" cy="118" r="12" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="176" y="122" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        i3
      </text>
      <text x="133" y="176" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        N(I) ⊆ H (no edges in I or to R)
      </text>

      {/* Head H */}
      <rect x="282" y="48" width="210" height="142" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="387" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Head H (Forced Into VC!)
      </text>
      <circle cx="387" cy="100" r="12" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="387" y="104" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h1
      </text>
      <circle cx="387" cy="138" r="12" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="387" y="142" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h2
      </text>
      <text x="387" y="176" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        Matching M saturates all |H| nodes
      </text>

      {/* Matching lines I <-> H */}
      <line x1="100" y1="100" x2="375" y2="100" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="100" y1="136" x2="375" y2="138" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="188" y1="118" x2="375" y2="102" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />

      {/* Remainder R */}
      <rect x="536" y="48" width="278" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="675" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Safe Kernel Remainder R = V \ (I ∪ H)
      </text>
      <text x="675" y="98" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Matching M needs &gt;= |H| vertices in I ∪ H
      </text>
      <text x="675" y="118" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Picking H covers ALL edges incident to I ∪ H!
      </text>
      <text x="675" y="142" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        Delete I ∪ H, set k' = k - |H|
      </text>
      <text x="675" y="168" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        No crown exists =&gt; |V(R)| &lt;= 2k (Hall/König)!
      </text>
      <line x1="399" y1="100" x2="536" y2="96" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="399" y1="138" x2="536" y2="136" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
    </svg>
  );
}

export const fptTheoryKernelsAndTechniquesTopic: Topic = {
  id: 'fpt-theory-kernels-and-techniques',
  number: '14.1',
  title: 'Fixed-Parameter Tractability, W-Hierarchy, Kernelization & Core FPT Algorithms',
  summary:
    'Why 1D NP-hardness misses tiny structural parameters k, formal FPT vs. XP, the W-Hierarchy (FPT ⊆ W[1] ⊆ W[2]) and ETH lower bounds, bounded search trees (O(1.2738^k + kn)), polynomial kernelization (Buss, Crown, Sunflower Lemma) vs. cross-composition impossibility, color coding, and iterative compression.',
  status: 'ready',
  sections: [
    {
      id: 'fpt-xp-w-hierarchy-eth',
      number: '14.1.1',
      title: 'Parameterization Intuition, FPT vs. XP, W-Hierarchy & ETH Lower Bounds',
      depth: 'concept',
      summary:
        'Separating combinatorial explosion f(k) from input size n^{O(1)}, distinguishing FPT from XP, classifying W[1]/W[2]-hard barriers, and establishing ETH 2^{o(k)} / n^{o(k)} tight lower bounds.',
      prerequisites: [
        'Chapter 12 (algo-10-np-ann: P, NP-Completeness, and Karp reductions)',
        'Chapter 4 (algo-03-dynamic-programming: Bitmask DP foundations)',
      ],
      terms: [
        'Fixed-Parameter Tractable (FPT)',
        'Slice-Wise Polynomial (XP)',
        'W-Hierarchy (W[1], W[2])',
        'FPT-Reduction',
        'Exponential Time Hypothesis (ETH)',
      ],
      slides: [
        {
          id: 'why-np-hardness-misses-parameter-k',
          title: 'Why Input-Size NP-Hardness Misses Tiny Parameters k',
          subtitle:
            'When k = 10 on a 1,000,000-node graph: separating 2^{O(k)} · n from n^k brute-force',
          tag: 'Concept · Stage 1 Intuition',
          fragments: 2,
          takeaway:
            'Classical NP-hardness measures worst-case complexity solely in total input size n; parameterized complexity isolates the exponential factor strictly inside a small structural or budget parameter k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ParameterizedScalingSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Hand-Traceable Example: 6-Node Conflict Graph, <MathFormula tex="k = 2" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Suppose a CI cluster has <MathFormula tex="n = 6" /> jobs with incompatible edges{' '}
                      <MathFormula tex="\{(1,2),(1,3),(1,4),(2,5),(3,6)\}" /> and we may abort at most{' '}
                      <MathFormula tex="k = 2" /> jobs (Vertex Cover). Pick any edge <MathFormula tex="(1,2)" />: either
                      abort node <MathFormula tex="1" /> (leaving <MathFormula tex="(2,5),(3,6)" /> with{' '}
                      <MathFormula tex="k'=1" /> — fails!) or abort <MathFormula tex="2" />, or observe{' '}
                      <MathFormula tex="\deg(1) = 3 &gt; k = 2" /> so node <MathFormula tex="1" /> <strong>must</strong>{' '}
                      be aborted—Wait: if we abort <MathFormula tex="1" />, edges <MathFormula tex="(2,5),(3,6)" /> need
                      2 more aborts (<MathFormula tex="3 &gt; 2" />), immediately proving <strong>NO</strong> cover of
                      size <MathFormula tex="k=2" /> exists in 3 steps instead of <MathFormula tex="\binom{6}{2}=15" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Concrete Scaling at <MathFormula tex="n = 10^6, k = 10" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      In production dependency/conflict graphs, <MathFormula tex="n = 10^6" /> rules may only have{' '}
                      <MathFormula tex="k = 10" /> faulty constraints. Checking all <MathFormula tex="\binom{n}{k}" />{' '}
                      subsets takes <MathFormula tex="\approx 10^{53}" /> operations (<MathFormula tex="\mathbf{XP}" />{' '}
                      scaling <MathFormula tex="n^k" />), whereas <MathFormula tex="O(1.2738^k + kn)" /> runs in{' '}
                      <MathFormula tex="\approx 10^7" /> operations—under 20 ms!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Classical 1-dimensional complexity classifies problems purely by worst-case growth in input length{' '}
                <MathFormula tex="n" />. Yet real inputs rarely look like worst-case random SAT instances: database
                queries have tiny treewidth, feature-flag conflicts have small repair budgets <MathFormula tex="k" />,
                and structured CFGs have treewidth <MathFormula tex="\le 6" />.
              </p>
              <Callout kind="invariant" title="The Decoupling Principle">
                An algorithm is practically scalable in <MathFormula tex="n" /> whenever the combinatorial blowup{' '}
                <MathFormula tex="f(k)" /> is <strong>additively or multiplicatively decoupled</strong> from{' '}
                <MathFormula tex="n^{O(1)}" />, rather than sitting inside the exponent of <MathFormula tex="n" />!
              </Callout>
            </>
          ),
        },
        {
          id: 'formal-fpt-xp-whierarchy-eth',
          title: 'FPT vs. XP, the W-Hierarchy & ETH Lower Bounds',
          subtitle:
            'Formal definitions of FPT, fpt-reductions, FPT ⊆ W[1] ⊆ W[2] ⊆ ... ⊆ XP, and 2^{o(k)} / n^{o(k)} barriers',
          tag: 'Foundations · Stage 2 Formal Theory',
          fragments: 2,
          takeaway:
            'FPT solves (x, k) in O(f(k)·|x|^{O(1)}), whereas W[1]-hard problems (k-Clique) and W[2]-hard problems (k-Dominating Set) require n^{Ω(k)} under ETH.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <WHierarchySvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="FPT vs. XP & Parameterized Reductions"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Parameterized Problem & FPT',
                        tex: 'L \\subseteq \\Sigma^* \\times \\mathbb{N} \\in \\mathbf{FPT} \\iff \\text{decidable in } f(k)\\cdot |x|^{O(1)} \\text{ time}',
                        note: 'Here f: N -> N is any computable function depending ONLY on parameter k, while the exponent on |x| is a fixed constant c independent of k.',
                      },
                      {
                        label: 'Slice-Wise Polynomial (XP)',
                        tex: 'L \\in \\mathbf{XP} \\iff \\text{decidable in } |x|^{f(k)} \\text{ time}',
                        note: 'For every fixed k, runtime is polynomial in n, but degree f(k) explodes (e.g., O(n^k) brute-force for k-Clique). Time Hierarchy guarantees FPT strictly subset XP.',
                      },
                      {
                        label: 'FPT-Reduction (x, k) -> (x\', k\')',
                        tex: 'k\' \\le g(k), \\quad \\text{time } h(k)\\cdot |x|^{O(1)}, \\quad (x,k)\\in L \\iff (x\',k\')\\in L\'',
                        note: 'Preserves FPT membership: if L fpt-reduces to L\' and L\' in FPT, then L in FPT. Notice k\' may depend ONLY on k, never on |x|!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
                    <MetricChart
                      title="Runtime at n = 100,000, k = 8 (Log₁₀ Ops)"
                      defaultScale="log"
                      items={[
                        {
                          label: 'VC O(1.2738^k + kn)',
                          sublabel: 'FPT linear kernel',
                          value: 800007,
                          displayValue: '8.0 × 10⁵',
                          tone: 'ok',
                        },
                        {
                          label: 'k-Path O((2e)^k · m)',
                          sublabel: 'FPT color coding (m=2n)',
                          value: 1.54e11,
                          displayValue: '1.5 × 10¹¹',
                          tone: 'accent',
                        },
                        {
                          label: 'k-Clique O(n^{0.792k})',
                          sublabel: 'W[1]-hard (fast matrix)',
                          value: 1e31,
                          displayValue: '10³¹ (XP)',
                          tone: 'danger',
                        },
                      ]}
                      footnote="Under ETH (no 2^{o(n)} 3-SAT algorithm), Vertex Cover / k-Path cannot run in 2^{o(k)}·n^{O(1)}, and k-Clique cannot run in n^{o(k)} (Chen et al., 2006)."
                    />
                    <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                        W[1] vs. W[2] Circuit Weft Intuition
                      </div>
                      <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                        <strong>W[t]</strong> classifies weighted satisfiability of bounded-depth Boolean circuits with
                        at most <MathFormula tex="t" /> large fan-in gates (<em>weft</em> <MathFormula tex="t" />):{' '}
                        <MathFormula tex="k" />-Clique reduces to weft-1 (<MathFormula tex="\mathbf{W[1]}" />-complete),
                        whereas <MathFormula tex="k" />-Dominating Set needs an extra <MathFormula tex="\forall/\exists" />{' '}
                        layer of large OR/AND gates (<MathFormula tex="\mathbf{W[2]}" />-complete).
                      </p>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>ETH</strong> (Exponential Time Hypothesis: 3-SAT on <MathFormula tex="n" /> variables
                cannot be solved in <MathFormula tex="2^{o(n)}" /> time) gives razor-sharp quantitative lower bounds inside
                both <MathFormula tex="\mathbf{FPT}" /> and <MathFormula tex="\mathbf{W[1]}" />.
              </p>
              <Callout kind="research" title="Sparsification Lemma + ETH Bridge">
                By the Impagliazzo–Paturi–Zane Sparsification Lemma, ETH rules out <MathFormula tex="2^{o(n+m)}" />{' '}
                algorithms for 3-SAT. Reducing 3-SAT to Vertex Cover (<MathFormula tex="k \le n + 2m" />) or{' '}
                <MathFormula tex="k" />-Path immediately forbids <MathFormula tex="2^{o(k)} n^{O(1)}" /> FPT runtimes,
                while Chen–Huang–Kanj–Xia (2006) proved <MathFormula tex="k" />-Clique has no{' '}
                <MathFormula tex="f(k) n^{o(k)}" /> algorithm under ETH!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Parameterized Complexity Theory',
              authors: 'Flum, J., & Grohe, M.',
              venue: 'Springer EATCS Texts in Theoretical Computer Science',
              year: 2006,
            },
            {
              label: 'Strong computational lower bounds via parameterized complexity',
              authors: 'Chen, J., Huang, X., Kanj, I. A., & Xia, G.',
              venue: 'Journal of Computer and System Sciences (JCSS), 72(8):1346–1367',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-fpt-whierarchy-eth',
          title: 'Diagnostic Check: FPT vs. XP, W[1]-Hardness & ETH',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.1.1',
          fragments: 0,
          takeaway:
            'FPT separates exponential dependence f(k) from polynomial n^{O(1)}; W[1]-hard problems like k-Clique resist f(k)·n^{O(1)} and face an n^{Ω(k)} ETH barrier.',
          visual: (
            <CheckQuestion
              scenario="A static-analysis tool needs to find either (Problem P1) a subset of k <= 12 buggy services covering all failing RPC edges in a 200,000-node microservice graph, or (Problem P2) a k = 12 mutually communicating clique of services."
              prompt="Which parameterized complexity classification accurately predicts production tractability for P1 and P2?"
              options={[
                {
                  id: 'a',
                  label: 'Both P1 and P2 are FPT in O(2^k · n) because k = 12 is constant',
                  detail: 'Constant k puts P2 in XP (O(n^12)), NOT FPT; 200,000^12 is completely intractable.',
                },
                {
                  id: 'b',
                  label: 'P1 (k-Vertex Cover) is FPT in O(1.2738^k + kn), whereas P2 (k-Clique) is W[1]-complete with an n^{Ω(k)} lower bound under ETH',
                  detail: 'Vertex Cover decouples f(k) from n, while k-Clique stays stuck at n^{Ω(k)} under ETH.',
                },
                {
                  id: 'c',
                  label: 'P1 is W[2]-complete while P2 is solvable in O(k · n^2) by Buss kernelization',
                  detail: 'Dominating Set is W[2]-complete; Buss kernelization applies to Vertex Cover (P1), not k-Clique.',
                },
                {
                  id: 'd',
                  label: 'P1 and P2 both have polynomial kernels of size O(k^2) unless P = NP',
                  detail: 'k-Clique is W[1]-hard and cannot even be FPT (let alone have a poly kernel) unless FPT = W[1].',
                },
              ]}
              correctId="b"
              explanation="Covering all edges with k nodes is k-Vertex Cover, which is in FPT (O(1.2738^k + kn) via kernelization + bounded search tree), taking milliseconds on n = 200,000, k = 12. Finding a k-Clique is W[1]-complete: under ETH, no f(k)·n^{o(k)} algorithm exists, so 200,000^{Ω(12)} explodes beyond reach."
            />
          ),
          notes: (
            <p>
              With the FPT vs. <MathFormula tex="\mathbf{W[1]}" /> / <MathFormula tex="\mathbf{W[2]}" /> /{' '}
              <MathFormula tex="\mathbf{XP}" /> map clear, let’s open the FPT algorithmic toolbox in Section 14.1.2:
              bounded search trees and polynomial kernelization!
            </p>
          ),
        },
      ],
    },
    {
      id: 'bounded-search-trees-and-kernelization',
      number: '14.1.2',
      title: 'Bounded Search Trees & Polynomial Kernelization',
      depth: 'mechanism',
      summary:
        'Shrinking Vertex Cover search trees from O(2^k n) to O(1.2738^k + kn), compressing arbitrary instances to O(k^2) via Buss rules and 2k via Crown/Nemhauser–Trotter kernels, bounding d-Hitting Set with the Erdős–Rado Sunflower Lemma, and proving kernel lower bounds via cross-composition.',
      prerequisites: [
        'Section 14.1.1 (FPT definition and Vertex Cover parameter k)',
        'Chapter 13 (algo-14-lp-rounding: Nemhauser–Trotter half-integral Vertex Cover LP)',
      ],
      terms: [
        'Bounded Search Tree',
        'Measure-and-Conquer',
        'Polynomial Kernel',
        'Buss Rules',
        'Crown Decomposition',
        'Sunflower Lemma',
        'Cross-Composition',
      ],
      slides: [
        {
          id: 'bounded-search-trees-vc',
          title: 'Bounded Search Trees: From 2^k n to O(1.2738^k + kn)',
          subtitle:
            'Exploiting structural branching asymmetries (deg >= 3) and measure-and-conquer recurrences',
          tag: 'Mechanism · Stage 3 Search Trees',
          fragments: 2,
          takeaway:
            'Branching on a vertex of degree >= 3 either picks u (k-1) or all neighbors N(u) (k - deg(u) <= k-3), dropping the search tree from 2^k to 1.4656^k and—with measure-and-conquer—to O(1.2738^k + kn).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Degree-Aware Bounded Search Tree for k-Vertex Cover"
                filename="vc_bounded_search.py"
                language="python"
                code={BOUNDED_SEARCH_VC_CODE}
                steps={[
                  {
                    title: 'Base & degree-<=2 polynomial fast path',
                    lines: [2, 3, 4, 5, 6, 7, 8, 9, 10],
                    explanation:
                      'If every remaining vertex has degree <= 2, the graph is a disjoint union of paths and cycles—solved exactly in O(n) without branching!',
                    tag: 'POLY BASE',
                  },
                  {
                    title: 'Branch A: Include max-degree vertex u',
                    lines: [11, 12, 13, 14],
                    explanation:
                      'Deletes u and its incident edges, decrementing budget k -> k - 1.',
                    tag: 'TAKE u',
                  },
                  {
                    title: 'Branch B: Exclude u -> force ALL N(u)',
                    lines: [15, 16, 17, 18, 19, 20],
                    explanation:
                      'Since u is excluded, every neighbor in N(u) must enter the cover to cover u’s incident edges—shrinking budget by >= 3 at once!',
                    tag: 'TAKE N(u)',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Branching Recurrence & Golden Ratio Drop"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Edge-Branching Baseline',
                        tex: 'T(k) \\le 2\\,T(k - 1) \\implies T(k) = O(2^k)',
                        note: 'Every uncovered edge (u, v) needs u or v; simple recursion tree has <= 2^k leaves.',
                      },
                      {
                        label: 'High-Degree Branching (deg(u) >= 3)',
                        tex: 'T(k) \\le T(k - 1) + T(k - 3) \\implies x^3 - x^2 - 1 = 0 \\implies x \\approx 1.4656',
                        note: 'Maximum-degree <= 2 subgraphs are paths/cycles solved in O(n); branching only when deg >= 3 slashes 2^k to 1.4656^k!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Chen–Kanj–Xia (2010): <MathFormula tex="O(1.2738^k + kn)" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Combining <strong>stricter branching rules</strong> (folding degree-2 vertices, twin vertices, and
                      funnel reductions) with <strong>kernelization at every node</strong> and a custom{' '}
                      <em>measure-and-conquer</em> potential <MathFormula tex="\mu" /> lowers the branching base to{' '}
                      <MathFormula tex="1.2738^k" /> (and Harris–Narayanaswamy 2024 pushed it further to{' '}
                      <MathFormula tex="1.25284^k" />)! At <MathFormula tex="k = 50" />,{' '}
                      <MathFormula tex="2^{50} \approx 1.1\times 10^{15}" /> vs.{' '}
                      <MathFormula tex="1.2738^{50} \approx 1.8\times 10^5" />—ten orders of magnitude faster!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the multiplicative-to-additive jump: running a <MathFormula tex="O(kn)" /> preprocessing kernel first
              means the exponential search <MathFormula tex="1.2738^k" /> executes on a graph of size{' '}
              <MathFormula tex="O(k)" />, turning <MathFormula tex="O(1.2738^k \cdot n)" /> into{' '}
              <MathFormula tex="O(1.2738^k + kn)" />!
            </p>
          ),
          references: [
            {
              label: 'Improved upper bounds for vertex cover',
              authors: 'Chen, J., Kanj, I. A., & Xia, G.',
              venue: 'Theoretical Computer Science, 411(40–42):3736–3756',
              year: 2010,
            },
          ],
        },
        {
          id: 'polynomial-kernelization-buss-crown-sunflower',
          title: 'Polynomial Kernelization: Buss Rules, Crown Decomposition & Sunflower Lemma',
          subtitle:
            'Equivalence between FPT and kernelizability, shrinking instances to O(k^2), 2k, and O(d! k^d)',
          tag: 'Mechanism · Stage 3 Kernels',
          fragments: 2,
          takeaway:
            'A decidable problem is FPT iff it has a kernel; Buss rules yield a k^2+k Vertex Cover kernel, Crown / Nemhauser–Trotter shrink it to 2k, and the Erdős–Rado Sunflower Lemma kernels d-Hitting Set to O(d! k^d).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CrownKernelSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <StateTrace
                    title="Trace: Buss Rules + Sunflower Lemma Compression"
                    columns={['Kernel Rule', 'Condition / Structure', 'Guaranteed Size']}
                    steps={[
                      {
                        label: 'Buss Rule 1 (deg > k)',
                        summary: 'Any vertex v with deg(v) > k must belong to every size-<=k cover; add v to cover, delete v, k <- k - 1.',
                        status: 'normal',
                        state: {
                          'Buss Rule 1': 'If deg(v) > k: force v in VC (else >= k+1 neighbors needed)',
                          'Buss Rule 2': 'Delete deg(v) == 0 isolated nodes',
                          'Resulting Bound': '|E| <= k^2, |V| <= k^2 + k (else NO-instance!)',
                        },
                      },
                      {
                        label: 'Crown / LP (<= 2k)',
                        summary: 'Find Crown (I, H) via bipartite matching or solve Nemhauser–Trotter LP (x*_v in {0, 0.5, 1}).',
                        status: 'ok',
                        state: {
                          'Buss Rule 1': 'Applied (max deg <= k)',
                          'Crown / NT-LP': 'Keep only x*_v = 0.5 fractional core; take x*=1, drop x*=0',
                          'Resulting Bound': '|V_kernel| <= 2k (10x-100x smaller than k^2!)',
                        },
                      },
                      {
                        label: 'Sunflower Lemma (d-HS)',
                        summary: 'For d-Hitting Set (sets of size <= d), any family > d! k^d sets contains a (k+1)-petal sunflower!',
                        status: 'ok',
                        state: {
                          'Sunflower (k+1 petals)': 'Disjoint petals P_i sharing core C: hitting all requires hitting C!',
                          'Reduction Rule': 'Delete one petal P_{k+1} from the sunflower safely',
                          'Resulting Bound': '<= d! * k^d sets (polynomial in k for fixed d!)',
                        },
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
                    <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                        Fundamental Kernelization Equivalence
                      </div>
                      <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                        A decidable parameterized problem <MathFormula tex="L" /> is in <MathFormula tex="\mathbf{FPT}" />{' '}
                        <strong>if and only if</strong> it admits a <em>kernelization</em> (poly-time map{' '}
                        <MathFormula tex="(x, k) \mapsto (x', k')" /> with{' '}
                        <MathFormula tex="|x'| + k' \le g(k)" />). Why? If <MathFormula tex="L" /> runs in{' '}
                        <MathFormula tex="f(k)n^c" />, either <MathFormula tex="n \le f(k)" /> (already a kernel!) or{' '}
                        <MathFormula tex="f(k)n^c \le n^{c+1}" /> (solve in poly time and output a constant-size YES/NO
                        kernel!). The real prize is a <strong>polynomial kernel</strong>{' '}
                        <MathFormula tex="g(k) = k^{O(1)}" />!
                      </p>
                    </div>
                    <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                        Erdős–Rado Sunflower Bound
                      </div>
                      <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                        If a <MathFormula tex="d" />-uniform hypergraph has <MathFormula tex="&gt; d! \, k^d" /> hyperedges,
                        it contains a <strong>sunflower</strong> of <MathFormula tex="k+1" /> sets with common{' '}
                        <em>core</em> <MathFormula tex="C" /> and pairwise disjoint petals. Any hitting set of size{' '}
                        <MathFormula tex="\le k" /> cannot hit <MathFormula tex="k+1" /> disjoint petals without hitting{' '}
                        <MathFormula tex="C" />, so removing one petal preserves equivalence!
                      </p>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note that Crown Decomposition is purely combinatorial (found via a single maximum bipartite matching + König
              augmentation in <MathFormula tex="O(m\sqrt{n})" />), while Nemhauser–Trotter LP rounding gives the exact same{' '}
              <MathFormula tex="2k" /> vertex bound using max-flow on the bipartite duplication graph!
            </p>
          ),
        },
        {
          id: 'exponential-kernel-lower-bounds',
          title: 'Exponential Kernel Lower Bounds (Cross-Composition & coNP ⊆ NP/poly)',
          subtitle:
            'Why k-Path and Longest Cycle are FPT yet admit NO polynomial kernel unless the Polynomial Hierarchy collapses',
          tag: 'Advanced · Stage 4 Impossibility',
          fragments: 2,
          takeaway:
            'If an OR-composable FPT problem like k-Path admitted a k^{O(1)} kernel, we could pack t = k^{c+1} instances into one compressed instance, proving coNP ⊆ NP/poly and collapsing PH to Σ_3^p.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Bodlaender–Downey–Fellows–Hermelin / Fortnow–Santhanam Framework"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'OR-Distillation / Cross-Composition',
                      tex: '(x_1, \\dots, x_t) \\xrightarrow{\\text{poly}(t\\cdot n)} (x^*, k^*) \\in L \\iff \\exists i\\, (x_i \\in L_{\\text{NP}}), \\quad k^* \\le \\text{poly}(n + \\log t)',
                      note: 'For k-Path, simply take the disjoint union of t graphs G_1, ..., G_t! The union has a k-path iff AT LEAST ONE G_i has a k-path, and k* = k stays independent of t!',
                    },
                    {
                      label: 'Hypothesize a Polynomial Kernel k*^{c}',
                      tex: '|\\text{kernel}(x^*, k^*)| \\le (k^*)^c \\le \\text{poly}(n) \\quad \\text{for } t = n^{c+1} \\text{ instances!}',
                      note: 'Pick t >> (k*)^c: the kernelizer compresses t = n^{c+1} independent NP instances into a SINGLE string of size poly(n) << t!',
                    },
                    {
                      label: 'Fortnow–Santhanam Collapse (2011)',
                      tex: '\\text{Distillation of NP-hard } L \\implies \\mathbf{coNP} \\subseteq \\mathbf{NP/poly} \\implies \\mathbf{PH} = \\Sigma_3^p',
                      note: 'By Yap’s theorem, coNP ⊆ NP/poly collapses the entire Polynomial Hierarchy to its 3rd level—widely believed impossible!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      FPT Does NOT Imply Polynomial Kernel!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Many natural FPT problems resist polynomial compression under{' '}
                      <MathFormula tex="\mathbf{coNP} \not\subseteq \mathbf{NP/poly}" />:
                    </p>
                    <ul style={{ margin: '0.35rem 0 0 1.1rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>
                          <MathFormula tex="k" />-Path &amp; Longest Cycle:
                        </strong>{' '}
                        FPT in <MathFormula tex="O((2e)^k m)" />, yet OR-cross-composable via disjoint union{' '}
                        <MathFormula tex="\implies" /> no <MathFormula tex="k^{O(1)}" /> kernel!
                      </li>
                      <li>
                        <strong>Treewidth-Parameterized Vertex Cover / 3-SAT:</strong>{' '}
                        AND-cross-composable (Drucker 2015 confirmed AND-distillation also implies{' '}
                        <MathFormula tex="\mathbf{coNP} \subseteq \mathbf{NP/poly}" />) <MathFormula tex="\implies" />{' '}
                        no polynomial kernel in <MathFormula tex="\mathrm{tw}" />!
                      </li>
                    </ul>
                  </div>
                  <Callout kind="pitfall" title="Production Kernel Trap">
                    Never assume an FPT solver’s preprocessing step shrinks every problem to <MathFormula tex="\text{poly}(k)" />{' '}
                    bytes. While Vertex Cover shrinks to <MathFormula tex="2k" /> nodes, <MathFormula tex="k" />-Path
                    preprocessors cannot shrink arbitrary graphs below <MathFormula tex="2^{\Omega(k)}" /> without
                    collapsing PH!
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note that <MathFormula tex="\mathbf{NP} \subseteq \mathbf{coNP/poly}" /> and{' '}
              <MathFormula tex="\mathbf{coNP} \subseteq \mathbf{NP/poly}" /> are equivalent by taking complements; both
              collapse the Polynomial Hierarchy (covered in Chapter 15) to <MathFormula tex="\Sigma_3^p" />.
            </p>
          ),
          references: [
            {
              label: 'On problems without polynomial kernels',
              authors: 'Bodlaender, H. L., Downey, R. G., Fellows, M. R., & Hermelin, D.',
              venue: 'Journal of Computer and System Sciences (JCSS), 75(8):423–434',
              year: 2009,
            },
            {
              label: 'Infeasibility of instance compression and succinct PCPs for NP',
              authors: 'Fortnow, L., & Santhanam, R.',
              venue: 'Journal of Computer and System Sciences (JCSS), 77(1):91–106',
              year: 2011,
            },
          ],
        },
        {
          id: 'check-kernels-cross-comp',
          title: 'Diagnostic Check: Buss/Crown Kernels vs. Cross-Composition',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.1.2',
          fragments: 0,
          takeaway:
            'Vertex Cover shrinks to a 2k kernel via Crown / Nemhauser–Trotter, whereas OR-composable problems like k-Path cannot admit polynomial kernels unless coNP ⊆ NP/poly.',
          visual: (
            <CheckQuestion
              scenario="An engineer wants to preprocess a 10-million-node graph before running an exact solver for (A) k-Vertex Cover (k=20) and (B) k-Path (k=20), expecting both preprocessors to output a tiny graph of size O(k^2) = 400 nodes."
              prompt="Why does preprocessing succeed cleanly for (A) yet hit a complexity barrier for (B)?"
              options={[
                {
                  id: 'a',
                  label: 'Vertex Cover admits a 2k kernel via Buss + Crown/Nemhauser–Trotter, whereas k-Path is OR-cross-composable (disjoint union) so any poly(k) kernel would imply coNP ⊆ NP/poly',
                  detail: 'Disjoint union of t graphs preserves k-Path exactly without increasing k, blocking poly(k) compression.',
                },
                {
                  id: 'b',
                  label: 'Neither problem is FPT, so neither admits a kernel of any finite size',
                  detail: 'Both Vertex Cover and k-Path are FPT (1.2738^k and (2e)^k), and all FPT problems admit an exponential kernel.',
                },
                {
                  id: 'c',
                  label: 'k-Path shrinks to <= 2k via the Sunflower Lemma, while Vertex Cover lacks a polynomial kernel',
                  detail: 'The Erdős–Rado Sunflower Lemma kernels d-Hitting Set (generalizing Vertex Cover), not k-Path.',
                },
                {
                  id: 'd',
                  label: 'Buss degree->k rule forces high-degree vertices into k-Path just like Vertex Cover',
                  detail: 'A high-degree vertex does not have to belong to a simple k-path; paths can bypass hubs completely.',
                },
              ]}
              correctId="a"
              explanation="Vertex Cover admits an O(k^2) kernel via Buss rules and a <= 2k kernel via Crown Decomposition or Nemhauser–Trotter LP rounding. By contrast, taking the disjoint union of t independent k-Path instances gives an OR-cross-composition with parameter k unchanged; compressing it to poly(k) would distill NP and force coNP ⊆ NP/poly (collapsing PH)."
            />
          ),
          notes: (
            <p>
              Next in Section 14.1.3, we look at the two premier FPT techniques that solve problems even when no polynomial
              kernel exists: <strong>Color Coding</strong> and <strong>Iterative Compression</strong>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'color-coding-and-iterative-compression',
      number: '14.1.3',
      title: 'Color Coding & Iterative Compression',
      depth: 'internals',
      summary:
        'Alon–Yuster–Zwick randomized and derandomized Color Coding (O((2e)^k m) k-Path via k-perfect hash families), and Iterative Compression for Odd Cycle Transversal (3^k) and Feedback Vertex Set.',
      prerequisites: [
        'Section 14.1.2 (FPT runtime decoupling and cross-composition)',
        'Chapter 4 (algo-03-dynamic-programming: Subset Bitmask DP)',
      ],
      terms: [
        'Color Coding',
        'Colorful Path DP',
        'k-Perfect Hash Family',
        'Iterative Compression',
        'Disjoint Compression',
      ],
      slides: [
        {
          id: 'color-coding-ayz',
          title: 'Alon–Yuster–Zwick Color Coding: 2^{O(k)} k-Path & Derandomization',
          subtitle:
            'Replacing O(n^k) simple-path vertex tracking with O(2^k m) color-subset bitmask DP',
          tag: 'Internals · Stage 3 Color Coding',
          fragments: 2,
          takeaway:
            'Randomly k-coloring V makes a fixed k-path rainbow w.p. >= e^{-k}; subset DP over 2^k color masks finds rainbow k-paths in O(2^k m), yielding O((2e)^k m) randomized or derandomized via k-perfect hash families.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Alon–Yuster–Zwick Color Coding for Simple k-Path"
                filename="color_coding_kpath.py"
                language="python"
                code={COLOR_CODING_KPATH_CODE}
                steps={[
                  {
                    title: 'Randomly assign k colors to all n vertices',
                    lines: [2, 3],
                    explanation:
                      'A target simple k-path P = (v_1, ..., v_k) receives all k distinct colors with probability k! / k^k > e^{-k} (by Stirling’s approximation).',
                    tag: 'RAINBOW PROB',
                  },
                  {
                    title: 'Subset DP over 2^k color masks (NO vertex IDs!)',
                    lines: [4, 5, 6, 7, 8, 9, 10, 11],
                    explanation:
                      'Transition dp[mask][u] -> dp[mask | (1<<color[v])][v] guarantees vertex-disjointness automatically because no color repeats!',
                    tag: 'BITMASK DP',
                  },
                  {
                    title: 'Amplify over e^k ln(1/delta) trials',
                    lines: [12, 13, 14],
                    explanation:
                      'Failure probability after T = ceil(e^k ln(1/delta)) trials is <= (1 - e^{-k})^T <= delta; total runtime is O((2e)^k m ln(1/delta))!',
                    tag: 'AMPLIFY',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Why Bitmask DP on <MathFormula tex="V" /> Fails Without Colors
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Remembering which vertices we already visited requires a <MathFormula tex="2^n" /> bitmask (or{' '}
                      <MathFormula tex="n^k" /> path prefixes). Randomly projecting <MathFormula tex="n" /> vertex IDs
                      into just <MathFormula tex="k" /> color buckets shrinks the visited-set bitmask from{' '}
                      <MathFormula tex="2^n" /> down to <MathFormula tex="2^k" />—a massive{' '}
                      <MathFormula tex="2^{n-k}" /> collapse—at the price of only <MathFormula tex="e^k" /> restarts!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Derandomization via <MathFormula tex="(n, k)" />-Perfect Hash Families
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Need deterministic guarantees? Replace random colorings with an explicit{' '}
                      <strong>
                        <MathFormula tex="(n, k)" />-perfect hash family
                      </strong>{' '}
                      <MathFormula tex="\mathcal{F}" />: a deterministic list of{' '}
                      <MathFormula tex="2^{O(k)} \log n" /> colorings <MathFormula tex="V \to \{1,\dots,k\}" /> such
                      that <em>every</em> <MathFormula tex="k" />-subset of <MathFormula tex="V" /> is rainbow-colored
                      by at least one function in <MathFormula tex="\mathcal{F}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Color coding generalizes to detecting any bounded-treewidth subgraph of size <MathFormula tex="k" /> in{' '}
              <MathFormula tex="2^{O(k)} n^{O(1)}" /> time—for example finding topological motifs in biological
              protein-interaction networks or trace-cycle patterns in microservice telemetry!
            </p>
          ),
          references: [
            {
              label: 'Color-coding',
              authors: 'Alon, N., Yuster, R., & Zwick, U.',
              venue: 'Journal of the ACM (JACM), 42(4):844–856',
              year: 1995,
            },
          ],
        },
        {
          id: 'iterative-compression-oct-fvs',
          title: 'Iterative Compression: Odd Cycle Transversal & Feedback Vertex Set',
          subtitle:
            'Turning a size-(k+1) solution S\' into an optimal size-k solution S via 2^{k+1} disjoint compressions',
          tag: 'Internals · Stage 3 Iterative Compression',
          fragments: 2,
          takeaway:
            'Reed–Smith–Vetta Iterative Compression adds vertices one by one, maintaining a valid size-(k+1) solution S\' and testing all 2^{k+1} partitions of S\' into (keep in S, discard into G\\S) to compress S\' down to <= k.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Iterative Compression Loop (Odd Cycle Transversal / FVS)"
                  columns={['Phase', 'Invariant Maintained', 'Cost']}
                  steps={[
                    {
                      label: '1. Grow Prefix G_i',
                      summary: 'Order V = {v_1, ..., v_n}. Given size-<=k solution S_{i-1} for G_{i-1}, set S\' = S_{i-1} U {v_i}.',
                      status: 'normal',
                      state: {
                        'Current Graph': 'G_i = G[{v_1, ..., v_i}]',
                        'Candidate S\'': '|S\'| <= k + 1 (trivially valid for G_i!)',
                        Goal: 'Compress S\' to size <= k (else G_i — hence G — is NO!)',
                      },
                    },
                    {
                      label: '2. Guess X = S\' ∩ S',
                      summary: 'Branch over all 2^{k+1} subsets X of S\' kept in the true solution S; commit X and forbid Y = S\' \\ X.',
                      status: 'normal',
                      state: {
                        'Kept X': 'Delete X from G_i, reduce budget k\' = k - |X|',
                        'Forbidden Y': 'Y = S\' \\ X MUST stay in G_i \\ S (bipartite / acyclic!)',
                        'Disjoint Subproblem': 'Find size-<=k\' solution S_new disjoint from Y!',
                      },
                    },
                    {
                      label: '3. Solve Disjoint OCT',
                      summary: 'Because G_i \\ (X U Y) = G_i \\ S\' is ALREADY bipartite (say A U B), 2-color Y and solve min s-t Cut!',
                      status: 'ok',
                      state: {
                        'G_i \\ S\'': 'Known bipartite (A, B) with S\' already deleted!',
                        '2-Color Y': '3^{|Y|} valid 2-colorings of Y? Actually 2^{|Y|} -> min s-t cut!',
                        'Total Runtime': 'O(3^k * m * n) across n prefixes (Reed–Smith–Vetta 2004)!',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
                  <Derivation
                    title="Why Total Guessing + Colorings Sums to 3^k"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Three-Way Partition of S\'',
                        tex: '\\text{Each } v \\in S\' \\text{ is either: (1) in } X \\subseteq S,\\; (2) \\text{ in } Y_A,\\; \\text{or (3) in } Y_B',
                        note: 'For Odd Cycle Transversal (deleting <= k vertices to make G bipartite), every vertex v in S\' either enters X (deleted) or stays in the remaining bipartite graph on side A or side B!',
                      },
                      {
                        label: 'Exact Min s-t Cut Subproblem',
                        tex: '\\sum_{j=0}^{k+1} \\binom{k+1}{j} 2^{k+1-j} = (1 + 2)^{k+1} = 3^{k+1} \\text{ max-flows}',
                        note: 'Once Y = Y_A U Y_B is fixed, vertices in A/B adjacent to wrong colors of Y have forced flips—reducing the entire remaining OCT decision to ONE polynomial-time s-t Min-Cut!',
                      },
                    ]}
                  />
                  <Callout kind="invariant" title="Monotone Hereditary Safety">
                    Why can we abort immediately if <em>any</em> prefix <MathFormula tex="G_i" /> fails to compress{' '}
                    <MathFormula tex="S'" /> to size <MathFormula tex="\le k" />? Because deleting vertices never creates
                    odd cycles or cycles: any size-<MathFormula tex="\le k" /> OCT/FVS of <MathFormula tex="G" /> restricts
                    to a valid size-<MathFormula tex="\le k" /> solution on every subgraph <MathFormula tex="G_i" />!
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Iterative Compression resolved the long-standing open question of whether Odd Cycle Transversal (Graph
              Bipartization) is in <MathFormula tex="\mathbf{FPT}" /> (Reed, Smith, &amp; Vetta, 2004), and yields
              dramatically faster deterministic <MathFormula tex="3.619^k n^{O(1)}" /> algorithms for Feedback Vertex Set!
            </p>
          ),
          references: [
            {
              label: 'Finding odd cycle transversals',
              authors: 'Reed, B., Smith, K., & Vetta, A.',
              venue: 'Operations Research Letters, 32(4):299–301',
              year: 2004,
            },
          ],
        },
        {
          id: 'check-color-coding-iter-comp',
          title: 'Diagnostic Check: Color Coding & Iterative Compression',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 14.1.3',
          fragments: 0,
          takeaway:
            'Color coding projects n vertices to k colors to make bitmask DP O(2^k m) per trial, while Iterative Compression reduces general OCT/FVS to a disjoint compression step solvable via s-t Min-Cut.',
          visual: (
            <CheckQuestion
              scenario="You are implementing (1) a trace detector finding simple k-hop call chains (k-Path) via Alon–Yuster–Zwick Color Coding, and (2) a bipartizer deleting <= k nodes (Odd Cycle Transversal) via Reed–Smith–Vetta Iterative Compression."
              prompt="Which pair of algorithmic invariants correctly describes why each technique stays FPT?"
              options={[
                {
                  id: 'a',
                  label: 'Color coding uses a 2^n bitmask per vertex, and Iterative Compression solves k-Clique inside each step',
                  detail: 'A 2^n bitmask is exponential in n, not FPT; Iterative Compression reduces OCT to s-t Min-Cut, not k-Clique.',
                },
                {
                  id: 'b',
                  label: 'Color coding works without repeats in 1 random coloring, and Iterative Compression never needs to branch on S\'',
                  detail: '1 random coloring succeeds only w.p. >= e^{-k}, so e^k trials (or a hash family) are mandatory.',
                },
                {
                  id: 'c',
                  label: 'Color coding solves k-Clique in O(2^k m) time, while Iterative Compression runs in O(n^k) time',
                  detail: 'Color coding fails on k-Clique (W[1]-hard) because pairwise edges cannot be checked from color masks alone.',
                },
                {
                  id: 'd',
                  label: 'Color coding shrinks the DP mask from 2^n to 2^k over e^k trials (O((2e)^k m)), while Iterative Compression partitions S\' into deleted (X) vs. kept bipartite sides (Y_A, Y_B) in 3^{k+1} s-t Min-Cuts',
                  detail: 'Color masks enforce disjointness in O(2^k m), and 3-way partitioning of S\' leaves a bipartite remainder solvable by Min-Cut.',
                },
              ]}
              correctId="d"
              explanation="Color coding replaces the 2^n visited-vertex bitmask with a 2^k color-subset mask; repeating e^k ln(1/delta) times (or scanning a (n, k)-perfect hash family) guarantees catching a rainbow simple k-path in O((2e)^k m) time. Iterative Compression maintains a size-(k+1) OCT S' and enumerates the 3^{k+1} assignments (delete in X, side A, or side B) of S', reducing each remaining instance to polynomial-time s-t Min-Cut."
            />
          ),
          notes: (
            <p>
              Topic 14.1 covered parameterization by solution size <MathFormula tex="k" />. Next, Topic 14.2 explores
              structural parameterization via <strong>Treewidth</strong>, Courcelle’s Theorem,{' '}
              <strong>Combinatorial Games (Sprague–Grundy)</strong>, 2024–2026 SOTA solvers &amp; DB joins, and our
              interactive lab!
            </p>
          ),
        },
      ],
    },
  ],
};
