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

const WEIGHTED_VC_LP_CODE = `def weighted_vc_lp_round(vertices, edges, weights):
    # Solve continuous LP in poly time (Simplex / IPM):
    #   min sum(w[v] * x[v]) s.t. x[u] + x[v] >= 1, 0 <= x[v] <= 1
    x_star = solve_lp_vertex_cover(vertices, edges, weights)
    cover = []
    for v in vertices:
        if x_star[v] >= 0.5:
            cover.append(v)
    return cover  # w(cover) <= 2 * OPT_LP <= 2 * OPT_ILP`;

function IlpVsLpPolytopeSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of NP-Hard Integer Linear Programming on K3 triangle versus polynomial-time Linear Programming relaxation showing the 4/3 integrality gap"
    >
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
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Motivating Example: Cover Every Edge of Triangle K_3 at Minimum Total Vertex Cost
      </text>

      {/* Left: ILP */}
      <rect x="24" y="44" width="388" height="166" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="40" y="65" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Integer Program (ILP): x_v in {'{'}0, 1{'}'} (NP-Hard)
      </text>
      <rect x="40" y="75" width="356" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="218" y="91" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        min x_A + x_B + x_C  s.t.  x_u + x_v &gt;= 1,  x_v in {'{'}0,1{'}'}
      </text>
      {/* Mini K_3 ILP triangle */}
      <line x1="92" y1="122" x2="58" y2="174" stroke="var(--danger)" strokeWidth="2" />
      <line x1="92" y1="122" x2="126" y2="174" stroke="var(--danger)" strokeWidth="2" />
      <line x1="58" y1="174" x2="126" y2="174" stroke="var(--danger)" strokeWidth="2" />
      <circle cx="92" cy="122" r="13" fill="var(--danger)" />
      <text x="92" y="126" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">1</text>
      <circle cx="58" cy="174" r="13" fill="var(--danger)" />
      <text x="58" y="178" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">1</text>
      <circle cx="126" cy="174" r="13" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="126" y="178" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">0</text>

      <text x="152" y="126" fontSize="9.2" fill="var(--text-secondary)">
        Yes/no choices only (pick whole nodes).
      </text>
      <text x="152" y="144" fontSize="9.2" fill="var(--text-secondary)">
        1 node leaves the opposite edge uncovered.
      </text>
      <text x="152" y="162" fontSize="9.2" fill="var(--text-secondary)">
        Best valid cover picks 2 nodes: OPT_ILP = 2.
      </text>
      <text x="152" y="184" fontSize="8.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--danger)">
        Hard on large graphs (Karp 1972)
      </text>

      {/* Right: LP */}
      <rect x="428" y="44" width="388" height="166" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="444" y="65" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        LP Relaxation: x_v in [0, 1] (Poly-Time Solver!)
      </text>
      <rect x="444" y="75" width="356" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="622" y="91" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*_A = 0.5,  x*_B = 0.5,  x*_C = 0.5  =&gt;  OPT_LP = 1.5
      </text>
      {/* Mini K_3 LP triangle */}
      <line x1="496" y1="122" x2="462" y2="174" stroke="var(--ok)" strokeWidth="2" />
      <line x1="496" y1="122" x2="530" y2="174" stroke="var(--ok)" strokeWidth="2" />
      <line x1="462" y1="174" x2="530" y2="174" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="496" cy="122" r="14" fill="var(--ok)" />
      <text x="496" y="125" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">0.5</text>
      <circle cx="462" cy="174" r="14" fill="var(--ok)" />
      <text x="462" y="177" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">0.5</text>
      <circle cx="530" cy="174" r="14" fill="var(--ok)" />
      <text x="530" y="177" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="#fff">0.5</text>

      <text x="556" y="126" fontSize="9.2" fill="var(--text-secondary)">
        Allow fractional &ldquo;half-picked&rdquo; nodes in [0, 1].
      </text>
      <text x="556" y="144" fontSize="9.2" fill="var(--text-secondary)">
        Every edge sums to 0.5 + 0.5 = 1 (valid!).
      </text>
      <text x="556" y="162" fontSize="9.2" fill="var(--text-secondary)">
        Cheats integer cost (1.5 &lt; 2) as lower bound.
      </text>
      <text x="556" y="184" fontSize="8.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        Integrality Gap = 2 / 1.5 = 4/3!
      </text>
    </svg>
  );
}

export const lpRelaxationsDualityAndRoundingTopic: Topic = {
  id: 'lp-relaxations-duality-and-rounding',
  number: '13.1',
  title: 'LP Relaxations, Integrality Gaps, TUM & Rounding Schemas',
  summary:
    'Integer Linear Programming (ILP) hardness, fractional LP relaxations, Integrality Gaps (Vertex Cover vs. Subtour-Elimination TSP), Weak/Strong LP Duality, Total Unimodularity (TUM) exactness boundary, 2-approx Weighted Vertex Cover rounding, O(log n) Set Cover randomized rounding + Chernoff bounds, and Goemans–Williamson 3/4-approx MAX-SAT.',
  status: 'ready',
  sections: [
    {
      id: 'lp-relaxation-integrality-gap-tum',
      number: '13.1.1',
      title: 'ILP Hardness, Integrality Gaps, LP Duality & Total Unimodularity (TUM)',
      depth: 'concept',
      summary:
        'Opening NP-hard combinatorial problems with continuous LP lower bounds, bounding approximation ceilings via Integrality Gaps, Strong LP Duality, and identifying exact polynomial boundaries via Totally Unimodular matrices.',
      prerequisites: [
        'Chapter 7 (algo-06-network-flows: Max-Flow Min-Cut and Bipartite Matching)',
        'Chapter 12 (algo-10-np-ann: NP-Completeness and Approximation Ratios)',
      ],
      terms: [
        'Integer Linear Program (ILP)',
        'LP Relaxation',
        'Integrality Gap',
        'Weak & Strong LP Duality',
        'Total Unimodularity (TUM)',
      ],
      slides: [
        {
          id: 'ilp-vs-lp-relaxation-basics',
          title: 'Integer Programming Hardness & Fractional LP Relaxations',
          subtitle:
            'Why restricting variables to {0, 1} is NP-Hard while relaxing to [0, 1] unlocks polynomial-time global lower bounds',
          tag: 'Concept · Stage 1 Intuition',
          fragments: 2,
          takeaway:
            'Relaxing x_v in {0, 1} to 0 <= x_v <= 1 transforms a discrete NP-hard search into a convex polyhedron solvable in polynomial time, supplying an explicit OPT_LP <= OPT_ILP benchmark.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <IlpVsLpPolytopeSvg />
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
              >
                <div
                  style={{
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    color: 'var(--text)',
                    marginBottom: '0.28rem',
                    textTransform: 'none',
                  }}
                >
                  Plain-English Vocabulary Primer (Zero External Lookup Needed)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.22rem 0.9rem',
                    fontSize: '0.74rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.38,
                  }}
                >
                  <div>
                    <strong>ILP:</strong> Optimization with yes/no integer variables (<MathFormula tex="x \in \{0,1\}" />).
                  </div>
                  <div>
                    <strong>LP Relaxation:</strong> Drop the integer rule so <MathFormula tex="x \in [0,1]" /> can be fractional.
                  </div>
                  <div>
                    <strong>Feasible Region:</strong> All variable settings that satisfy every constraint at once.
                  </div>
                  <div>
                    <strong>Weak / Strong Duality:</strong> Buyer&rsquo;s cover cost vs. seller&rsquo;s valid edge prices (always <MathFormula tex="\le" />; equal at optimum).
                  </div>
                  <div>
                    <strong>Integrality Gap:</strong> Worst ratio <MathFormula tex="\mathrm{OPT}_{\mathrm{ILP}} / \mathrm{OPT}_{\mathrm{LP}}" /> measuring fractional cheating.
                  </div>
                  <div>
                    <strong>TUM Matrix:</strong> Every square sub-determinant lies in <MathFormula tex="\{-1, 0, +1\}" />, forcing whole-number corners.
                  </div>
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Two-Step Approximation Pipeline
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because we cannot compute <MathFormula tex="\mathrm{OPT}_{\mathrm{ILP}}" /> directly in
                      polynomial time, LP rounding compares our rounded integer solution{' '}
                      <MathFormula tex="x_{\mathrm{alg}}" /> against the <strong>tractable LP lower bound</strong>{' '}
                      <MathFormula tex="\mathrm{OPT}_{\mathrm{LP}}" />: proving{' '}
                      <MathFormula tex="\mathrm{cost}(x_{\mathrm{alg}}) \le \rho \cdot \mathrm{OPT}_{\mathrm{LP}}" />{' '}
                      automatically proves <MathFormula tex="\le \rho \cdot \mathrm{OPT}_{\mathrm{ILP}}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Integrality Gap Sets a Hard Ceiling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For any minimization problem, the <strong>Integrality Gap</strong>{' '}
                      <MathFormula tex="\mathrm{IG} = \sup_I \frac{\mathrm{OPT}_{\mathrm{ILP}}(I)}{\mathrm{OPT}_{\mathrm{LP}}(I)}" />{' '}
                      measures the worst ratio between true integer optimum and fractional optimum. On complete graph{' '}
                      <MathFormula tex="K_n" />, Vertex Cover has <MathFormula tex="\mathrm{OPT}_{\mathrm{ILP}} = n - 1" />{' '}
                      while <MathFormula tex="x_v = 1/2" /> gives <MathFormula tex="\mathrm{OPT}_{\mathrm{LP}} = n/2" />,
                      meaning <em>no</em> algorithm comparing only to this LP can ever beat factor{' '}
                      <MathFormula tex="2 - 2/n \to 2" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you want to place cameras on street intersections (vertices) so every street (edge) is watched
                using as few cameras as possible. On a triangle of three intersections, one camera always leaves the
                opposite street uncovered, so any yes/no solution needs two cameras. Allow &ldquo;half a camera&rdquo;
                at each corner, however, and every street sees 0.5 + 0.5 = 1 camera for just 1.5 total!
              </p>
              <p>
                That trick powers this entire chapter. Optimizing over discrete {'{'}0, 1{'}'} choices is NP-Hard, yet
                relaxing variables to [0, 1] creates a smooth convex feasible region that polynomial-time solvers
                handle easily. Because every valid integer answer stays feasible, OPT_LP gives a guaranteed floor
                below OPT_ILP.
              </p>
              <p>
                The integrality gap (2 / 1.5 = 4/3 here, climbing toward 2 on cliques) bounds how tightly any algorithm
                using this LP can round. Next, we connect that floor to duality prices and Total Unimodularity.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Design of Approximation Algorithms',
              authors: 'Williamson, D. P., & Shmoys, D. B.',
              venue: 'Cambridge University Press',
              year: 2011,
            },
          ],
        },
        {
          id: 'duality-and-total-unimodularity',
          title: 'Weak/Strong LP Duality & Total Unimodularity (TUM) Exactness',
          subtitle:
            'When does an LP automatically produce exact integer solutions (Gap = 1)—and what breaks when an odd cycle enters?',
          tag: 'Theory · Stage 2 Formalism',
          fragments: 2,
          takeaway:
            'Weak and Strong LP Duality unify cuts and covers via dual lower bounds; whenever constraint matrix A is Totally Unimodular (every square subdeterminant in {-1, 0, +1}), every LP basic feasible solution is already integral.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Weak & Strong LP Duality for Combinatorial Bounds"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Canonical Primal (Minimization) vs. Dual (Maximization)',
                        tex: '\\min c^\\top x \\;\\text{s.t.}\\; Ax \\ge b,\\, x \\ge 0 \\quad \\Longleftrightarrow \\quad \\max b^\\top y \\;\\text{s.t.}\\; A^\\top y \\le c,\\, y \\ge 0',
                        note: 'Example: Vertex Cover LP dualizes directly into Fractional Maximum Matching (y_e >= 0, sum_{e ni v} y_e <= w_v)!',
                      },
                      {
                        label: 'Weak Duality (Always True for Any Feasible Pair)',
                        tex: 'b^\\top y \\le (Ax)^\\top y = x^\\top (A^\\top y) \\le c^\\top x',
                        note: 'Every feasible dual y gives an immediate certified lower bound on OPT_ILP without even solving the primal!',
                      },
                      {
                        label: 'Strong Duality & Complementary Slackness',
                        tex: 'c^\\top x^* = b^\\top y^* \\iff x_j^* (c_j - (A^\\top y^*)_j) = 0 \\;\\land\\; y_i^* ((Ax^*)_i - b_i) = 0',
                        note: 'At optimality, zero gap separates primal and dual—and relaxing slackness yields primal-dual approximation!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Total Unimodularity (TUM) Exactness Boundary
                    </div>
                    <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      An integer matrix <MathFormula tex="A" /> is <strong>Totally Unimodular (TUM)</strong> if every
                      square submatrix has <MathFormula tex="\det \in \{-1, 0, +1\}" />. By Cramer’s Rule (
                      <MathFormula tex="x_B = A_B^{-1} b_B" />), if <MathFormula tex="A" /> is TUM and{' '}
                      <MathFormula tex="b \in \mathbb{Z}^m" />, every extreme vertex of{' '}
                      <MathFormula tex="\{x : Ax \ge b, x \ge 0\}" /> is <strong>automatically integer</strong>!
                    </p>
                    <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Exact TUM Families (<MathFormula tex="\mathrm{IG} = 1" />):</strong> Directed network flow
                      incidence matrices (s-t Max-Flow / Min-Cut), and bipartite graph node-edge incidence matrices
                      (Bipartite Matching &amp; König’s Theorem: Min Vertex Cover = Max Matching!).
                    </p>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--danger)' }}>
                      <strong>Boundary Breakdown:</strong> One odd cycle <MathFormula tex="K_3" /> yields submatrix{' '}
                      <MathFormula tex="\begin{psmallmatrix}1&1&0\\0&1&1\\1&0&1\end{psmallmatrix}" /> with{' '}
                      <MathFormula tex="\det = 2" />, shattering TUM and introducing half-integral{' '}
                      <MathFormula tex="x^* = 1/2" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Subtour-Elimination LP for Metric TSP (The Famous 4/3 Gap)">
                Unlike Vertex Cover’s <MathFormula tex="2\times" /> gap, the <strong>Held–Karp Subtour-Elimination LP</strong>{' '}
                for Metric TSP enforces <MathFormula tex="x(\delta(S)) \ge 2" /> across every cut{' '}
                <MathFormula tex="\emptyset \subsetneq S \subsetneq V" />. Its exact worst-case integrality gap is
                famously conjectured to be <MathFormula tex="4/3" /> (achieved asymptotically on 2-edge-connected
                cubic ladders), driving the Karlin–Klein–Oveis Gharan breakthrough!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of LP duality as a buyer versus a seller. The primal buyer minimizes the vertex cost needed to
                cover every edge; the dual seller assigns nonnegative prices to edges without exceeding any
                vertex&rsquo;s weight. Weak duality says valid seller prices never exceed the buyer&rsquo;s cost,
                giving a certified lower bound immediately.
              </p>
              <p>
                Strong duality guarantees those two optima meet with zero gap. Complementary slackness then locks them
                together: you only pay for vertices with tight incident prices, and only price edges covered tightly.
                Section 13.2 relaxes this rule to build fast combinatorial algorithms.
              </p>
              <p>
                Total Unimodularity (TUM) explains when LPs return exact integers. By Cramer&rsquo;s Rule, solving a
                basis divides by its determinant; when every square submatrix has determinant in {'{'}-1, 0, +1{'}'},
                fractions never appear—making bipartite matching and network flow exact. One odd triangle creates a
                3&times;3 determinant of 2, allowing half-integral 0.5 vertices.
              </p>
            </>
          ),
          references: [
            {
              label: 'Theory of Linear and Integer Programming',
              authors: 'Schrijver, A.',
              venue: 'John Wiley & Sons',
              year: 1986,
            },
          ],
        },
        {
          id: 'check-integrality-gap-and-tum',
          title: 'Diagnostic Check: Integrality Gaps & TUM Exactness',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 13.1.1',
          fragments: 0,
          takeaway:
            'Bipartite graph incidence matrices are Totally Unimodular (det in {-1,0,+1}), guaranteeing integral LP vertices (Gap = 1); odd cycles yield det = +/-2 and fractional gaps.',
          visual: (
            <CheckQuestion
              scenario="A Staff Engineer formulates Minimum Weight Vertex Cover on two different graphs as an LP (min sum w_v x_v s.t. x_u + x_v >= 1, x_v >= 0): Graph G1 is a 10,000-node bipartite user-resource graph, while Graph G2 is a 10,000-node social graph containing thousands of triangles (odd cycles)."
              prompt="What happens when the LP solver returns an extreme-point solution for G1 vs. G2?"
              options={[
                {
                  id: 'a',
                  label: 'G1 yields an exact integer solution in {0, 1} (TUM, Gap = 1); G2 produces fractional {0, 0.5, 1} vertices (odd-cycle det = ±2, Gap -> 2)',
                  detail: 'Bipartite incidence matrices satisfy Total Unimodularity; odd cycles break TUM.',
                },
                {
                  id: 'b',
                  label: 'Both G1 and G2 produce 1/2 fractional values on every vertex',
                  detail: 'Bipartite graphs have no odd cycles, so no half-integral extreme points can arise.',
                },
                {
                  id: 'c',
                  label: 'G1 has an integrality gap of 2 while G2 is exact via Strong Duality',
                  detail: 'Strong Duality equates primal and dual LP values, NOT LP to ILP unless TUM holds.',
                },
                {
                  id: 'd',
                  label: 'Solving the LP on G2 is NP-Hard because triangles break convexity',
                  detail: 'LP feasibility remains convex and polynomial-time even when vertices are fractional.',
                },
              ]}
              correctId="a"
              explanation="Bipartite node-edge incidence matrices (and s-t network flow matrices) are Totally Unimodular: every square submatrix has determinant in {-1, 0, +1}, so by Cramer's Rule every extreme-point LP solution on G1 is automatically in {0, 1} (exact OPT_ILP). On G2, triangles create 3x3 submatrices with determinant +/-2, creating half-integral vertices {0, 0.5, 1} and an integrality gap approaching 2."
            />
          ),
          notes: (
            <p>
              Ask two separate questions before choosing an answer. First, does either graph contain odd cycles that
              break Total Unimodularity? Second, remember what Strong Duality actually equates: it matches the primal
              LP optimum to the dual LP optimum—it does not by itself force fractional LP values to equal the integer
              optimum.
            </p>
          ),
        },
      ],
    },
    {
      id: 'deterministic-randomized-rounding-maxsat',
      number: '13.1.2',
      title: 'Deterministic Rounding, Randomized Rounding + Chernoff & MAX-SAT',
      depth: 'mechanism',
      summary:
        'Weighted Vertex Cover 2-approx via half-integrality, Randomized Rounding + Chernoff bounds for O(log n) Set Cover (matching ln n hardness), and Goemans–Williamson 3/4-approx MAX-SAT.',
      prerequisites: [
        'Section 13.1.1 (LP relaxation, Integrality Gap, and Nemhauser–Trotter half-integrality)',
        'Chapter 9 (algo-08-randomized: Chernoff bounds and union bound)',
      ],
      terms: [
        'Deterministic Threshold Rounding',
        'Half-Integrality (Nemhauser–Trotter)',
        'Randomized Rounding',
        'Chernoff Concentration Bound',
        'GW 3/4-Approx MAX-SAT',
      ],
      slides: [
        {
          id: 'deterministic-rounding-weighted-vc',
          title: 'Deterministic LP Rounding: 2-Approx Weighted Vertex Cover',
          subtitle:
            'Why maximal matching fails on weighted graphs—and how rounding x*_v >= 1/2 generalizes cleanly to arbitrary vertex weights',
          tag: 'Mechanism · Deterministic Rounding',
          fragments: 0,
          takeaway:
            'Rounding every variable with x*_v >= 1/2 preserves feasibility on every edge (since x*_u + x*_v >= 1) and scales each vertex cost by at most 2, yielding a 2-approximation for Weighted Vertex Cover.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.72rem', background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  <strong style={{ color: 'var(--accent)' }}>Plain-English Rule (Threshold Rounding):</strong> Once the LP
                  gives each vertex a fraction <MathFormula tex="x_v^* \in [0, 1]" />, simply round every node with{' '}
                  <MathFormula tex="x_v^* \ge 1/2" /> up to <strong>1</strong> and the rest down to <strong>0</strong>.
                  (On a weighted star with center weight 100 and leaves weight 1, greedy maximal matching can pick the
                  heavy center first and pay 100 instead of 1 per leaf—whereas LP rounding pays at most 2&times; optimal!)
                </p>
              </div>
              <CodeWalkthrough
                title="2-Approximation for Weighted Vertex Cover via Threshold Rounding"
                filename="weighted_vc_lp_round.py"
                language="python"
                code={WEIGHTED_VC_LP_CODE}
                steps={[
                  {
                    title: 'Solve continuous Vertex Cover LP for x* in [0, 1]^n',
                    lines: [1, 2, 3, 4],
                    explanation: 'Nemhauser–Trotter guarantees extreme points lie purely in {0, 0.5, 1}^n.',
                    tag: 'SOLVE LP',
                  },
                  {
                    title: 'Select every vertex with x*_v >= 1/2',
                    lines: [5, 6, 7, 8],
                    explanation: 'Because x*_u + x*_v >= 1, at least one endpoint of every edge has x* >= 0.5 -> valid cover!',
                    tag: 'ROUND 0.5',
                  },
                  {
                    title: 'Prove w(cover) <= 2 * OPT_LP <= 2 * OPT_ILP',
                    lines: [9],
                    explanation: 'Every selected v has 1 <= 2 * x*_v, so sum_{v in S} w_v <= 2 sum w_v x*_v = 2 OPT_LP.',
                    tag: '2-APPROX',
                  },
                ]}
              />
              <StateTrace
                title="Worked Trace: Weighted 4-Node Graph (Star + Triangle Weights w = [10, 4, 4, 4])"
                columns={['Stage', 'Vertex Values', 'Cost vs. OPT']}
                steps={[
                  {
                    label: '1. Input Weights',
                    status: 'normal',
                    summary: 'Center A has weight 10; triangle leaves {B, C, D} each have weight 4 (edges AB, AC, AD, BC, BD, CD).',
                    state: {
                      OPT_ILP: 'Pick {B, C, D} -> cost 12',
                      LP_Space: 'x_v in [0, 1]',
                    },
                  },
                  {
                    label: '2. Optimal LP Vertex',
                    status: 'ok',
                    summary: 'LP sets x*_A = 0.5, x*_B = 0.5, x*_C = 0.5, x*_D = 0.5 -> OPT_LP = 0.5*(10+4+4+4) = 11.0!',
                    state: {
                      x_star: '[0.5, 0.5, 0.5, 0.5]',
                      OPT_LP: '11.0 (<= 12)',
                    },
                  },
                  {
                    label: '3. Threshold Round (>=0.5)',
                    status: 'ok',
                    summary: 'All four vertices have x* >= 0.5 -> rounded cost = 22 <= 2 * 11.0 = 22 (<= 2 * OPT_ILP = 24)!',
                    state: {
                      Cover_S: '{A, B, C, D}',
                      Rounded_Cost: '22 <= 2 * OPT',
                    },
                  },
                ]}
              />
              <Callout kind="invariant" title="Nemhauser–Trotter Kernelization Persistence">
                In fact, Nemhauser &amp; Trotter (1975) proved something even stronger: if <MathFormula tex="x^*" /> is
                an optimal basic LP solution in <MathFormula tex="\{0, 1/2, 1\}^n" />, then there exists an{' '}
                <strong>exact optimal integer cover</strong> <MathFormula tex="S^*" /> containing all{' '}
                <MathFormula tex="x_v^* = 1" /> vertices and excluding all <MathFormula tex="x_v^* = 0" /> vertices!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                For unweighted Vertex Cover, maximal matching already achieves factor 2. Add vertex weights, however,
                and greedy matching breaks down if it picks one heavy center vertex. Threshold rounding solves that in
                three lines because the LP optimizes against the real weights first.
              </p>
              <p>
                Two inequalities finish the proof. Because x*_u + x*_v &ge; 1 on every edge, at least one endpoint is
                &ge; 0.5, so rounding up covers every edge. Because every kept vertex had x*_v &ge; 0.5, rounding it to
                1 at most doubles its cost, guaranteeing w(S) &le; 2 &middot; OPT_LP &le; 2 &middot; OPT_ILP.
              </p>
              <p>
                In the 4-node trace, center A costs 10 while leaves cost 4 each: OPT_ILP is 12, OPT_LP is 11, and
                threshold rounding pays 22 &le; 24. Nemhauser&ndash;Trotter even lets exact solvers freeze every 0 and
                1 decision permanently.
              </p>
            </>
          ),
          references: [
            {
              label: 'Vertex packings: Structural properties and algorithms',
              authors: 'Nemhauser, G. L., & Trotter, L. E.',
              venue: 'Mathematical Programming, 8(1):232–248',
              year: 1975,
            },
          ],
        },
        {
          id: 'randomized-rounding-set-cover-chernoff',
          title: 'Randomized Rounding + Chernoff Bounds: O(log n) Set Cover',
          subtitle:
            'Interpreting fractional LP weights x*_S as sampling probabilities—and amplifying coverage with t = 2 ln(n) independent rounds',
          tag: 'Mechanism · Randomized Rounding',
          fragments: 2,
          takeaway:
            'Sampling each set independently with probability x*_S across t = 2 ln(n) rounds yields a valid Set Cover with probability >= 1 − 1/n and cost <= O(log n)·OPT_LP via Chernoff bounds—matching Dinur–Steurer ln(n) hardness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.72rem', background: 'var(--bg-subtle)', borderColor: 'var(--ok-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  <strong style={{ color: 'var(--ok)' }}>Plain-English Intuition (Randomized Rounding &amp; Chernoff):</strong>{' '}
                  Treat each fractional answer <MathFormula tex="x_S^*" /> as a coin-flip probability—if{' '}
                  <MathFormula tex="x_S^* = 0.25" />, include set <MathFormula tex="S" /> with a 25% chance!{' '}
                  <strong>Chernoff bound in one sentence:</strong> when you add up many independent coin flips, the
                  total almost never wanders far from its average, because the odds of a big spike shrink exponentially.
                </p>
              </div>
              <Derivation
                title="Set Cover Randomized Rounding: Union Bound + Chernoff Tail Proof"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Solve Set Cover LP relaxation over universe U (|U| = n)',
                    tex: '\\min \\sum_{S \\in \\mathcal{F}} c_S x_S \\quad \\text{s.t.} \\quad \\sum_{S \\ni e} x_S \\ge 1 \\;(\\forall e \\in U), \\; 0 \\le x_S \\le 1',
                    note: 'Optimal fractional cost OPT_LP satisfies OPT_LP <= OPT_ILP.',
                  },
                  {
                    label: 'Single-round uncovered probability per element e',
                    tex: '\\Pr[e \\text{ uncovered in 1 round}] = \\prod_{S \\ni e} (1 - x_S^*) \\le \\prod_{S \\ni e} e^{-x_S^*} = e^{-\\sum_{S \\ni e} x_S^*} \\le e^{-1}',
                    note: 'Uses 1 − z <= e^{-z} and LP feasibility sum_{S ni e} x*_S >= 1.',
                  },
                  {
                    label: 'Repeat independently for t = ceil(2 ln n) rounds + Union Bound',
                    tex: '\\Pr[\\exists e \\text{ uncovered after } t \\text{ rounds}] \\le n \\cdot \\left(e^{-1}\\right)^{2 \\ln n} = n \\cdot \\frac{1}{n^2} = \\frac{1}{n}',
                    note: 'With probability >= 1 − 1/n, every single element in U is covered.',
                  },
                  {
                    label: 'Expected Cost + Chernoff Concentration',
                    tex: '\\mathbb{E}[\\mathrm{Cost}] \\le t \\cdot \\mathrm{OPT}_{\\mathrm{LP}} = O(\\log n) \\cdot \\mathrm{OPT}_{\\mathrm{LP}}, \\quad \\Pr[\\mathrm{Cost} > (1+\\delta)\\mu] \\le e^{-\\delta^2 \\mu / 3}',
                    note: 'By Dinur–Steurer (STOC 2014), approximating Set Cover within (1 − o(1)) ln n is NP-Hard.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Why Deterministic Thresholding Fails on Set Cover
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If an element <MathFormula tex="e" /> belongs to <MathFormula tex="k = \sqrt{n}" /> sets each
                      with <MathFormula tex="x_S^* = 1/\sqrt{n}" />, fixed thresholding at{' '}
                      <MathFormula tex="1/2" /> picks <strong>nothing</strong>, while thresholding at{' '}
                      <MathFormula tex="1/\sqrt{n}" /> pays <MathFormula tex="\sqrt{n} \cdot \mathrm{OPT}" />!
                      Randomized rounding scales cleanly independent of frequency <MathFormula tex="k" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Derandomization via Method of Conditional Expectations
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Want a 100% deterministic <MathFormula tex="O(\log n)" /> algorithm? Define pessimistic estimator{' '}
                      <MathFormula tex="\Phi" /> summing <MathFormula tex="\Pr[\text{uncovered}]" /> + normalized cost,
                      then sequentially set each <MathFormula tex="x_S \in \{0, 1\}" /> to whichever branch yields lower{' '}
                      <MathFormula tex="\mathbb{E}[\Phi \mid \text{prefix}]" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A fixed 0.5 threshold fails on Set Cover because an element can lie inside dozens of sets. If each
                carries tiny weight 0.05, a 0.5 cutoff picks nothing and leaves elements uncovered.
              </p>
              <p>
                Randomized rounding treats each fraction x*_S as a coin probability. In one pass, each element still
                escapes with probability at most 1/e (&approx; 36.8%). Repeating t = ceil(2 ln n) independent passes
                drives that miss probability down to 1/n&sup2;, so a union bound over all n elements certifies complete
                coverage with probability at least 1 &minus; 1/n.
              </p>
              <p>
                Expected cost multiplies by t = O(log n), and Chernoff bounds ensure the actual cost stays tightly
                clustered around that average. That matches Dinur&ndash;Steurer&rsquo;s (1 &minus; o(1)) ln n
                hardness—and next we apply coin-flip rounding to MAX-SAT.
              </p>
            </>
          ),
          references: [
            {
              label: 'Randomized rounding: A technique for provably good algorithms and algorithmic proofs',
              authors: 'Raghavan, P., & Thompson, C. D.',
              venue: 'Combinatorica, 7(4):365–374',
              year: 1987,
            },
          ],
        },
        {
          id: 'goemans-williamson-34-maxsat',
          title: 'Goemans–Williamson 3/4-Approx MAX-SAT (Hybrid Coin + LP Rounding)',
          subtitle:
            'Combining two individually weak rounding policies whose clause-length weaknesses cancel out above 3/4',
          tag: 'Mechanism · Hybrid LP Rounding',
          fragments: 2,
          takeaway:
            'Pure uniform coin flips lose on 1-clauses (0.50), while pure LP rounding degrades on long clauses (1 − 1/e ≈ 0.632); flipping a 50/50 coin between them locks >= 3/4 satisfaction on every clause length k >= 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="Clause Satisfaction Ratio Pr[Clause C_j Satisfied] / z*_j Across Clause Length k"
                defaultScale="linear"
                items={[
                  {
                    label: 'k = 1 Literal Clause (e.g. (x₁))',
                    sublabel: 'Uniform Coin = 0.50 | Pure LP = 1.00 | GW Hybrid = 0.5*(0.50 + 1.00) = 0.750',
                    value: 0.75,
                    displayValue: '0.750 (vs 0.50 Unif)',
                    tone: 'ok',
                  },
                  {
                    label: 'k = 2 Literal Clause (e.g. (x₁ ∨ ¬x₂))',
                    sublabel: 'Uniform Coin = 0.75 | Pure LP = 0.75 | GW Hybrid = 0.5*(0.75 + 0.75) = 0.750',
                    value: 0.75,
                    displayValue: '0.750 (Exact Balance)',
                    tone: 'accent',
                  },
                  {
                    label: 'k = 3 Literal Clause (3-SAT)',
                    sublabel: 'Uniform Coin = 0.875 | Pure LP >= 0.704 | GW Hybrid >= 0.789',
                    value: 0.789,
                    displayValue: '0.789 (>= 0.75)',
                    tone: 'ok',
                  },
                  {
                    label: 'k -> ∞ Long Clauses (Pure LP Only Trap)',
                    sublabel: 'Pure LP drops to 1 − 1/e = 0.632 (loses to 0.75 target!)',
                    value: 0.632,
                    displayValue: '0.632 (Pure LP)',
                    tone: 'warn',
                  },
                  {
                    label: 'k -> ∞ Long Clauses (GW Hybrid Rescue)',
                    sublabel: 'Uniform -> 1.00 | Hybrid = 0.5*(1.00 + 0.632) = 0.816',
                    value: 0.816,
                    displayValue: '0.816 (GW Hybrid)',
                    tone: 'ok',
                  },
                ]}
                footnote="Numeric check (k=10): Pure LP = 1 − 0.9^10 = 0.651, Uniform = 1 − 2^-10 = 0.999, Hybrid = 0.5*(0.651+0.999) = 0.825."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Pure LP Rounding Gives <MathFormula tex="1 - (1 - 1/k)^k" />
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Setting <MathFormula tex="\Pr[x_i = \text{True}] = y_i^*" /> independently makes clause{' '}
                      <MathFormula tex="C_j" /> of size <MathFormula tex="k" /> fail with probability{' '}
                      <MathFormula tex="\prod (1 - \tilde{y}_i) \le (1 - z_j^*/k)^k" /> (AM–GM inequality!). Convexity
                      in <MathFormula tex="z_j^* \in [0, 1]" /> yields satisfaction probability{' '}
                      <MathFormula tex="\ge (1 - (1 - 1/k)^k) z_j^*" />—dropping toward <MathFormula tex="1 - 1/e" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Taking Better of Both Beats <MathFormula tex="3/4" /> Always
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Since <MathFormula tex="\frac{1}{2}(1 - 2^{-k}) + \frac{1}{2}(1 - (1 - 1/k)^k) \ge \frac{3}{4}" />{' '}
                      for all <MathFormula tex="k \ge 1" />, running both rounding passes and returning whichever
                      satisfies higher clause weight deterministically (via conditional expectations) achieves{' '}
                      <MathFormula tex="\ge \frac{3}{4}\mathrm{OPT}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two simple strategies for MAX-SAT fail in opposite directions. Uniform fair coins hit 99.9% of
                10-literal clauses, yet miss half of all single-literal clauses. Pure LP randomized rounding nails
                1-clauses (100% of z*&#8337;), yet slides down toward 1 &minus; 1/e &approx; 0.632 on long clauses.
              </p>
              <p>
                Goemans and Williamson combined both with one fair coin flip: on k = 1 you average 0.50 and 1.00 to get
                0.75; on k = 2 both methods hit 0.75; on k = 3 you hit 0.789; and as k grows large, uniform&rsquo;s 1.00
                pulls pure LP&rsquo;s 0.632 up to 0.816.
              </p>
              <p>
                Clearing 3/4 on every clause size guarantees expected weight at least 0.75 &middot; OPT. Note that for
                pure 3-SAT, coin flips alone hit 7/8 = 0.875 (matching PCP hardness), while general MAX-SAT mixes
                clause sizes together.
              </p>
            </>
          ),
          references: [
            {
              label: 'New 3/4-approximation algorithms for the maximum satisfiability problem',
              authors: 'Goemans, M. X., & Williamson, D. P.',
              venue: 'SIAM Journal on Discrete Mathematics (SIDMA), 7(4):656–666',
              year: 1994,
            },
          ],
        },
        {
          id: 'check-randomized-rounding-maxsat',
          title: 'Diagnostic Check: Set Cover Chernoff & GW 3/4 MAX-SAT',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 13.1.2',
          fragments: 0,
          takeaway:
            'Independent Set Cover LP rounding over t = 2 ln(n) rounds yields O(log n) cost with failure <= 1/n, while Goemans–Williamson’s 50/50 hybrid achieves >= 3/4 on every clause size.',
          visual: (
            <CheckQuestion
              scenario="An optimization engineer runs pure LP randomized rounding (Pr[x_i = True] = y*_i) on a Weighted MAX-SAT instance containing mostly 10-literal clauses (k = 10), then wonders why their worst-case approximation guarantee only proves ~0.65 rather than 0.75."
              prompt="How does Goemans–Williamson lift that guarantee to >= 3/4 without changing the LP formulation?"
              options={[
                {
                  id: 'a',
                  label: 'Repeat pure LP rounding 2 ln(n) times and take the union of variable assignments',
                  detail: 'Variables are boolean True/False, so you cannot take a union of conflicting assignments.',
                },
                {
                  id: 'b',
                  label: 'Flip a fair coin between uniform random assignment (1/2) and pure LP rounding (y*_i), averaging (1 − 2^{-k}) and (1 − (1−1/k)^k) >= 3/4',
                  detail: 'Uniform random coins satisfy 1 − 2^{-10} = 99.9% of 10-clauses, lifting the hybrid well above 0.75.',
                },
                {
                  id: 'c',
                  label: 'Round every fractional variable with y*_i >= 0.5 deterministically to True',
                  detail: 'Threshold rounding can set y*_i = 0.4 -> 0 and completely falsify a clause.',
                },
                {
                  id: 'd',
                  label: 'Scale every clause weight w_j by 3/4 before solving Simplex',
                  detail: 'Uniformly scaling objective weights does not alter optimal variables y*.',
                },
              ]}
              correctId="b"
              explanation="Pure LP rounding degrades toward 1 − 1/e ≈ 0.632 as clause size k grows (giving ~0.651 at k = 10), whereas uniform coin flips fail 50% on 1-clauses yet hit 1 − 2^{-10} ≈ 0.999 on 10-clauses. Combining both with a 50/50 coin (or evaluating both and taking the better assignment) guarantees >= 3/4 for every k >= 1."
            />
          ),
          notes: (
            <p>
              Focus on how the two candidate rounding strategies behave specifically when clause length k = 10 is
              large. One strategy degrades toward 1 &minus; 1/e while the other gets exponentially close to 1.00—ask
              how combining them fixes the worst case without modifying the LP.
            </p>
          ),
        },
      ],
    },
  ],
};
