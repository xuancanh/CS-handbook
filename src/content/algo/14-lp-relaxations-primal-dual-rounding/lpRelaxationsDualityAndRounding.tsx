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
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of NP-Hard Integer Linear Programming on K3 triangle versus polynomial-time Linear Programming relaxation showing the 4/3 integrality gap"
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
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Integer Programming Hardness vs. Fractional LP Relaxation on Triangle K_3
      </text>

      {/* Left: ILP */}
      <rect x="24" y="46" width="388" height="150" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="40" y="68" fontSize="11" fontWeight="700" fill="var(--danger)">
        Integer Linear Program (ILP): x_v in {'{'}0, 1{'}'} (NP-Hard)
      </text>
      <rect x="40" y="80" width="356" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="218" y="97" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        min x_A + x_B + x_C  s.t.  x_u + x_v &gt;= 1,  x_v in {'{'}0,1{'}'}
      </text>
      <text x="40" y="125" fontSize="9.8" fill="var(--text-secondary)">
        Discrete lattice points only: picking 1 node leaves opposite edge uncovered.
      </text>
      <text x="40" y="144" fontSize="9.8" fill="var(--text-secondary)">
        Must pick at least 2 vertices (e.g. x_A=1, x_B=1, x_C=0): OPT_ILP = 2.
      </text>
      <text x="40" y="166" fontSize="8.5" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--danger)">
        Disjoint discrete feasible set -&gt; NP-Hard (Karp 1972)
      </text>

      {/* Right: LP */}
      <rect x="428" y="46" width="388" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="444" y="68" fontSize="11" fontWeight="700" fill="var(--ok)">
        LP Relaxation: x_v in [0, 1] (Poly-Time via IPM!)
      </text>
      <rect x="444" y="80" width="356" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="622" y="97" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*_A = 0.5,  x*_B = 0.5,  x*_C = 0.5  =&gt;  OPT_LP = 1.5
      </text>
      <text x="444" y="125" fontSize="9.8" fill="var(--text-secondary)">
        Continuous convex polytope solved in poly time (Ellipsoid / IPM).
      </text>
      <text x="444" y="144" fontSize="9.8" fill="var(--text-secondary)">
        Half-integer fractional vertex cheats integer cost (1.5 &lt; 2), certifying
      </text>
      <text x="444" y="166" fontSize="8.5" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        Lower bound OPT_LP &lt;= OPT_ILP + Integrality Gap = 2/1.5 = 4/3!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <IlpVsLpPolytopeSvg />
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
            <p>
              Think of LP relaxation as replacing a jagged set of discrete lattice points with a smooth convex tent
              wrapped around them: Khachiyan’s Ellipsoid method (1979) and Karmarkar’s Interior-Point Method (1984)
              find optimal fractional vertices in polynomial time—and modern fast solvers push huge structured LPs to
              near-linear runtime!
            </p>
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
                      Total Unimodularity (`TUM`) Exactness Boundary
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
            <p>
              Notice how TUM explains <em>why</em> Bipartite Matching and Min-Cut sit in <MathFormula tex="\mathbf{P}" />{' '}
              while General Graph Vertex Cover and 3-D Matching jump to <MathFormula tex="\mathbf{NP}" />-Hard:
              orientation/bipartiteness keeps every subdeterminant in <MathFormula tex="\{-1, 0, +1\}" />!
            </p>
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
              Whenever your production ILP happens to be a bipartite matching, assignment, or min-cost network flow,
              you get <strong>exact</strong> integer optimality for free just by running an LP or flow solver!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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
            </div>
          ),
          notes: (
            <>
              <Callout kind="invariant" title="Nemhauser–Trotter Kernelization Persistence">
                In fact, Nemhauser &amp; Trotter (1975) proved something even stronger: if <MathFormula tex="x^*" /> is
                an optimal basic LP solution in <MathFormula tex="\{0, 1/2, 1\}^n" />, then there exists an{' '}
                <strong>exact optimal integer cover</strong> <MathFormula tex="S^*" /> containing all{' '}
                <MathFormula tex="x_v^* = 1" /> vertices and excluding all <MathFormula tex="x_v^* = 0" /> vertices! This
                reduces exact fixed-parameter Weighted Vertex Cover to only the <MathFormula tex="x_v^* = 1/2" /> core!
              </Callout>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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
                    note: 'Wait: With probability >= 1 − 1/n, EVERY single element in U is covered!',
                  },
                  {
                    label: 'Expected Cost + Chernoff Concentration',
                    tex: '\\mathbb{E}[\\mathrm{Cost}] \\le t \\cdot \\mathrm{OPT}_{\\mathrm{LP}} = O(\\log n) \\cdot \\mathrm{OPT}_{\\mathrm{LP}}, \\quad \\Pr[\\mathrm{Cost} > (1+\\delta)\\mu] \\le e^{-\\delta^2 \\mu / 3}',
                    note: 'Note: By Dinur–Steurer (STOC 2014), approximating Set Cover within (1 − o(1)) ln n is NP-Hard!',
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
            <p>
              Notice the beautiful symmetry: Greedy Set Cover gives <MathFormula tex="H_n \approx \ln n + 1" />{' '}
              without solving an LP, while Randomized Rounding + Chernoff matches <MathFormula tex="O(\log n)" /> and
              extends effortlessly to multi-criteria / packing-covering LPs where simple greedy stalls!
            </p>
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
                    sublabel: 'Pure LP drops to 1 − 1/e = 0.632 | Uniform -> 1.00 | GW Hybrid -> 0.816',
                    value: 0.632,
                    displayValue: '0.632 Pure LP vs 0.816 GW',
                    tone: 'warn',
                  },
                ]}
                footnote="MAX-SAT LP: max sum_j w_j z_j s.t. sum_{i in C_j^+} y_i + sum_{i in C_j^-} (1 - y_i) >= z_j, with y_i, z_j in [0, 1]."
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
            <p>
              Wait: remember Chapter 15’s PCP hardness for MAX-3SAT (<MathFormula tex="7/8 + \varepsilon" />)? With pure
              3-clauses, random coin flips already hit <MathFormula tex="7/8 = 0.875" />! It is <em>general</em>{' '}
              MAX-SAT (mixing 1-clauses, 2-clauses, and <MathFormula tex="k" />-clauses) that needs LP/SDP rounding—and
              Goemans–Williamson later pushed general MAX-SAT to <MathFormula tex="\approx 0.796" /> via SDP!
            </p>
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
              Topic 13.1 established LP relaxations, TUM exactness, and deterministic/randomized LP rounding. Next,
              Topic 13.2 explores the combinatorial Primal-Dual schema, Goemans–Williamson <MathFormula tex="0.878" />{' '}
              SDP hyperplane rounding, SoS/Sherali–Adams hierarchies, 2024–2026 fast rounding, and cloud cluster packing!
            </p>
          ),
        },
      ],
    },
  ],
};
