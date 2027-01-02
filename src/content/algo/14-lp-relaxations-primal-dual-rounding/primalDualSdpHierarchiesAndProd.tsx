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
import { LpRoundingApproxLab } from './labs/LpRoundingApproxLab';

const CONFIG_LP_COLUMN_GEN_CODE = `def cloud_vm_config_lp_round(vms, host_cap):
    # Start with trivial single-VM patterns per host
    patterns = init_singleton_patterns(vms)
    while True:
        # Solve restricted Master LP -> fractional counts x_c >= 0, dual prices pi
        x_frac, dual_prices = solve_master_lp(patterns, demand=vms.counts)
        # Pricing Subproblem (Multi-Dim Knapsack): find pattern c with sum(pi[i]*c[i]) > 1
        new_pattern, reduced_profit = solve_knapsack_pricing(dual_prices, host_cap)
        if reduced_profit <= 1.0 + 1e-6:
            break  # LP optimal! No improving host configuration exists
        patterns.append(new_pattern)
    # Round whole patterns floor(x_c) + pack small fractional remainder
    hosts = instantiate_whole_patterns(patterns, x_frac)
    return hosts + pack_fractional_remainder(vms, x_frac, host_cap)`;

function GwHyperplaneSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Goemans-Williamson SDP random hyperplane rounding on the unit circle showing cut probability theta/pi versus SDP objective (1-cos theta)/2"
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
        Goemans–Williamson (1995) SDP Relaxation &amp; Random Hyperplane Rounding (0.87856)
      </text>

      {/* Left: Unit Circle projection */}
      <rect x="24" y="46" width="330" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <circle cx="132" cy="126" r="54" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="132" y1="126" x2="176" y2="94" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="132" y1="126" x2="86" y2="156" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="76" y1="86" x2="188" y2="166" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="180" y="92" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        v_i
      </text>
      <text x="68" y="162" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        v_j
      </text>
      <text x="206" y="90" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Hyperplane r^T x = 0
      </text>
      <text x="206" y="112" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Angle: theta_{'{ij}'}
      </text>
      <text x="206" y="132" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Pr[cut] = theta_{'{ij}'} / pi
      </text>
      <text x="206" y="152" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        r ~ N(0, I_n)
      </text>

      {/* Right: Ratio Analysis */}
      <rect x="370" y="46" width="446" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="386" y="68" fontSize="11" fontWeight="700" fill="var(--ok)">
        Why Spherical Geometry Beats 0.50 LP Gap -&gt; 0.87856
      </text>
      <rect x="386" y="80" width="414" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="593" y="97" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SDP: max sum w_{'{ij}'} * 0.5*(1 - v_i . v_j)  s.t.  ||v_i||^2 = 1
      </text>
      <text x="386" y="125" fontSize="9.6" fill="var(--text-secondary)">
        1. Standard LP lets x_{'{ij}'} = 1 everywhere (triangle gap = 2.0 -&gt; 0.50).
      </text>
      <text x="386" y="143" fontSize="9.6" fill="var(--text-secondary)">
        2. Unit vectors enforce triangle geometry: K_3 angles max at 120 deg!
      </text>
      <text x="386" y="165" fontSize="8.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        min_{'{theta in [0,pi]}'} (theta/pi) / (0.5*(1 - cos theta)) = 0.87856!
      </text>
    </svg>
  );
}

function HierarchyLadderSvg() {
  return (
    <svg
      viewBox="0 0 840 216"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Lift-and-project hierarchy ladder from base LP through Sherali-Adams and Sum-of-Squares Lasserre SDP to exact Integer Convex Hull"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="200"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Lift-and-Project Relaxation Ladder: Tightening Polytopes at n^O(t) Cost
      </text>

      <rect x="24" y="48" width="184" height="144" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="116" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Base LP (t = 1)
      </text>
      <text x="116" y="94" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Marginals x_i only
      </text>
      <text x="116" y="114" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Runtime: Poly(n)
      </text>
      <text x="116" y="140" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        Weak on MAX-CUT (2x)
      </text>

      <rect x="224" y="48" width="188" height="144" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="318" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Sherali–Adams (LP)
      </text>
      <text x="318" y="94" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Local dists over &lt;= t vars
      </text>
      <text x="318" y="114" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Runtime: n^O(t) LP
      </text>
      <text x="318" y="140" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
        Fails MAX-CUT at t=O(1)
      </text>

      <rect x="428" y="48" width="188" height="144" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="522" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Sum-of-Squares (SoS)
      </text>
      <text x="522" y="94" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PSD Moment Matrix (SDP)
      </text>
      <text x="522" y="114" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Runtime: n^O(t) SDP
      </text>
      <text x="522" y="140" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        t=2 captures GW 0.878!
      </text>

      <rect x="632" y="48" width="184" height="144" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="724" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Exact Hull (t = n)
      </text>
      <text x="724" y="94" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Global distribution
      </text>
      <text x="724" y="114" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Runtime: 2^O(n)
      </text>
      <text x="724" y="140" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Integrality Gap = 1.00
      </text>
    </svg>
  );
}

export const primalDualSdpHierarchiesAndProdTopic: Topic = {
  id: 'primal-dual-sdp-hierarchies-and-prod',
  number: '13.2',
  title: 'Primal-Dual Schema, Goemans–Williamson SDP, Hierarchies & Cloud Placement',
  summary:
    'Combinatorial Primal-Dual algorithms (Set Cover & Steiner Forest), Goemans–Williamson 0.878 SDP hyperplane rounding for MAX-CUT, Sherali–Adams & Sum-of-Squares (SoS) integrality gaps, 2024–2026 fast LP/TSP breakthroughs (Karlin–Klein–Oveis Gharan), and cloud VM bin-packing / cluster placement / routing.',
  status: 'ready',
  sections: [
    {
      id: 'primal-dual-and-gw-sdp',
      number: '13.2.1',
      title: 'Primal-Dual Schema (Set Cover / Steiner Forest) & GW 0.878 MAX-CUT SDP',
      depth: 'mechanism',
      summary:
        'Solving approximation bounds combinatorially via synchronized dual ascent + reverse-delete pruning, and breaking linear gaps on MAX-CUT with Semidefinite Programming + random hyperplane rounding.',
      prerequisites: [
        'Section 13.1.1 (Weak/Strong LP Duality and Complementary Slackness)',
        'Section 13.1.2 (Randomized Rounding)',
      ],
      terms: [
        'Primal-Dual Schema',
        'Moat Growth & Reverse-Delete',
        'Semidefinite Program (SDP)',
        'Random Hyperplane Rounding (0.878)',
      ],
      slides: [
        {
          id: 'primal-dual-set-cover-steiner-forest',
          title: 'Combinatorial Primal-Dual Schema (Set Cover & Steiner Forest)',
          subtitle:
            'Achieving LP-quality approximation guarantees by growing duals purely combinatorially—no Simplex or IPM solver required',
          tag: 'Mechanism · Primal-Dual Ascent',
          fragments: 2,
          takeaway:
            'Growing feasible duals until primal constraints tighten and freezing covered duals certifies primal cost <= f * OPT in combinatorial time; adding reverse-delete pruning gives a 2-approximation for Steiner Forest.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.72rem', background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  <strong style={{ color: 'var(--accent)' }}>Plain-English Rule (Primal-Dual Ascent):</strong> Skip the
                  LP solver completely! Start with nothing bought and all dual &ldquo;prices&rdquo; at 0. Slowly{' '}
                  <strong>grow dual prices</strong> on uncovered needs until some set or edge constraint{' '}
                  <strong>goes tight</strong> (sum of bids = cost), buy that item, freeze everything it covers, and
                  repeat.
                </p>
              </div>
              <StateTrace
                title="Worked Trace: Primal-Dual Set Cover (U = {e₁, e₂, e₃}, Sets S₁={e₁,e₂} c=4, S₂={e₂,e₃} c=3)"
                columns={['Step', 'Dual Vector y = [y₁, y₂, y₃]', 'Primal Cover & Tight Slack']}
                steps={[
                  {
                    label: '0. Init Feasible Dual',
                    status: 'normal',
                    summary: 'Start with empty cover C = ∅ and y = [0, 0, 0]. Dual feasibility holds trivially (0 <= 4, 0 <= 3).',
                    state: {
                      Dual_y: '[0, 0, 0] (sum = 0)',
                      Cover_C: '∅ (cost = 0)',
                    },
                  },
                  {
                    label: '1. Raise Uncovered e₂',
                    status: 'normal',
                    summary: 'Raise y₂ until S₂={e₂, e₃} goes tight at y₂ = 3 (0 + 3 = c_S2). Add S₂, freeze e₂ and e₃!',
                    state: {
                      Dual_y: '[0, 3, 0] (sum = 3)',
                      Cover_C: '{S₂} (cost = 3)',
                    },
                  },
                  {
                    label: '2. Raise Uncovered e₁',
                    status: 'ok',
                    summary: 'Only e₁ remains uncovered. Raise y₁ until S₁={e₁, e₂} goes tight at y₁ = 1 (1 + 3 = 4 = c_S1)!',
                    state: {
                      Dual_y: '[1, 3, 0] (sum = 4 <= OPT)',
                      Cover_C: '{S₂, S₁} (cost = 7 <= 2*4)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Why Cost &le; <MathFormula tex="f \cdot \mathrm{OPT}" /> Automatically
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because every selected set <MathFormula tex="S \in C" /> went dual-tight (
                      <MathFormula tex="c_S = \sum_{e \in S} y_e" />), summing across <MathFormula tex="C" /> counts
                      each dual <MathFormula tex="y_e" /> at most <MathFormula tex="f" /> times (max frequency of{' '}
                      <MathFormula tex="e" />):{' '}
                      <MathFormula tex="\sum_{S \in C} c_S = \sum_e |\{S \in C : e \in S\}| y_e \le f \sum_e y_e \le f \cdot \mathrm{OPT}" />{' '}
                      by Weak Duality!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Agrawal–Klein–Ravi / GW Steiner Forest (Moat + Reverse-Delete)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For Steiner Forest (connecting terminal pairs <MathFormula tex="(s_i, t_i)" /> at minimum edge
                      cost), grow duals <MathFormula tex="y_S" /> simultaneously on all active violated cut sets{' '}
                      <MathFormula tex="S" /> (&ldquo;moats&rdquo;) until an edge goes tight. Afterward,{' '}
                      <strong>reverse-delete</strong> redundant edges in reverse insertion order so each active moat
                      touches at most 2 surviving edges on average—achieving{' '}
                      <MathFormula tex="2(1 - 1/k) \le 2" />-approx!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                The primal-dual schema avoids calling Simplex or an Interior-Point solver entirely. Instead, it grows a
                valid dual price vector y alongside an empty cover, using dual tightness to decide what to buy next in
                pure combinatorial time.
              </p>
              <p>
                Walk through the trace: starting from y = [0, 0, 0], raising y&#8322; hits S&#8322;&rsquo;s cost 3
                first, so we add S&#8322; and freeze e&#8322;, e&#8323;. Raising y&#8321; then hits S&#8321;&rsquo;s
                cost 4 at y&#8321; = 1 (since y&#8322; = 3 already covers most of S&#8321;). Final dual sum 4 certifies
                OPT &ge; 4, while cover cost 7 &le; 2 &times; 4.
              </p>
              <p>
                Each dual variable is charged at most f times (its max set frequency), yielding an f-approximation.
                Growing dual &ldquo;moats&rdquo; plus reverse-delete pruning applies the exact same idea to Steiner
                Forest for factor 2.
              </p>
            </>
          ),
          references: [
            {
              label: 'A general approximation technique for constrained forest problems',
              authors: 'Goemans, M. X., & Williamson, D. P.',
              venue: 'SIAM Journal on Computing (SICOMP), 24(2):296–317',
              year: 1995,
            },
          ],
        },
        {
          id: 'gw-sdp-maxcut-hyperplane',
          title: 'Goemans–Williamson 0.878 SDP Rounding for MAX-CUT',
          subtitle:
            'Lifting discrete ±1 spins to n-dimensional unit vectors on the sphere and cutting with a random Gaussian hyperplane',
          tag: 'Mechanism · Semidefinite Programming',
          fragments: 2,
          takeaway:
            'Because linear relaxations of MAX-CUT suffer a 2x integrality gap, lifting spins s_i in {-1, +1} to unit vectors v_i on S^{n-1} via SDP and rounding with sign(r · v_i) achieves 0.87856—tight under UGC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.72rem', background: 'var(--bg-subtle)', borderColor: 'var(--purple-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  <strong style={{ color: 'var(--purple)' }}>Plain-English Geometry:</strong> Instead of restricting each
                  node to a scalar <MathFormula tex="\{-1, +1\}" />, an <strong>SDP vector relaxation</strong> lets each
                  node pick a unit arrow <MathFormula tex="v_i \in S^{n-1}" /> on the unit sphere. Then a{' '}
                  <strong>random hyperplane cut</strong> slices the sphere through the origin: two arrows land on
                  opposite sides with probability <MathFormula tex="\arccos(v_i \cdot v_j) / \pi" />, locking ratio{' '}
                  <strong>&ge; 0.878</strong>!
                </p>
              </div>
              <GwHyperplaneSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Derivation of the 0.87856 Hyperplane Guarantee"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'SDP Gram matrix relaxation (solvable to ε in poly time)',
                        tex: '\\max \\sum_{(i,j)\\in E} w_{ij} \\frac{1 - \\langle v_i, v_j\\rangle}{2} \\quad \\text{s.t.} \\quad \\|v_i\\|_2^2 = 1 \\;(\\forall i)',
                        note: 'Equivalently X = V^T V >= 0 (PSD) with X_{ii} = 1; any ±1 cut corresponds to rank-1 vectors (±e_1).',
                      },
                      {
                        label: 'Random hyperplane r ~ N(0, I_n) separates v_i, v_j',
                        tex: '\\Pr[\\mathrm{sign}(r \\cdot v_i) \\neq \\mathrm{sign}(r \\cdot v_j)] = \\frac{\\theta_{ij}}{\\pi}, \\quad \\theta_{ij} = \\arccos(\\langle v_i, v_j \\rangle)',
                        note: 'In the 2D plane spanned by v_i and v_j, the projected normal falls inside two opposite wedges of angle 2·θ_{ij} out of 2π.',
                      },
                      {
                        label: 'Term-by-term worst-case ratio',
                        tex: '\\alpha_{\\mathrm{GW}} = \\min_{\\theta \\in (0, \\pi]} \\frac{\\theta / \\pi}{\\frac{1}{2}(1 - \\cos \\theta)} \\approx 0.878567',
                        note: 'Minimum occurs around θ ≈ 2.331 rad (133.6°); Khot–Kindler–Mossel–O’Donnell (2007) proved 0.87856 is UGC-hard to beat!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why Standard LP Gives Only 0.50 on MAX-CUT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In a triangle <MathFormula tex="K_3" />, metric LP triangle inequalities{' '}
                      <MathFormula tex="x_{12} + x_{23} + x_{13} \le 2" /> STILL allow setting every edge{' '}
                      <MathFormula tex="x_{ij} = 2/3" /> (or <MathFormula tex="1" /> without odd-cycle cuts) while true
                      MAX-CUT only cuts <MathFormula tex="2" /> of <MathFormula tex="3" /> edges. On larger sparse
                      graphs, odd cycles defeat LPs to gap <MathFormula tex="2" /> (<MathFormula tex="0.50" />), whereas
                      positive semidefiniteness <MathFormula tex="X \succeq 0" /> automatically enforces global
                      Euclidean embeddability!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                MAX-CUT splits vertices into +1 and &minus;1 to maximize cut weight. Fair coin flips hit 0.50, and
                standard linear relaxations also stall near 0.50 because linear inequalities struggle to rule out
                impossible geometry around odd cycles.
              </p>
              <p>
                Goemans and Williamson relaxed &plusmn;1 numbers into unit arrows on an n-dimensional sphere. That
                Semidefinite Program stays convex and polynomial-time, yet geometry automatically stops three triangle
                nodes from sitting 180&deg; apart—they max out at 120&deg;.
              </p>
              <p>
                Slice the sphere with a random hyperplane through the origin and assign +1 or &minus;1 by side. Any pair
                at angle &theta; is cut with probability &theta;/&pi;, and dividing by the SDP credit (1 &minus; cos
                &theta;)/2 bottoms out at 0.87856 near 133.6&deg;—tight under the Unique Games Conjecture.
              </p>
            </>
          ),
          references: [
            {
              label: 'Improved approximation algorithms for maximum cut and satisfiability problems using semidefinite programming',
              authors: 'Goemans, M. X., & Williamson, D. P.',
              venue: 'Journal of the ACM (JACM), 42(6):1115–1145',
              year: 1995,
            },
          ],
        },
        {
          id: 'check-primal-dual-gw-sdp',
          title: 'Diagnostic Check: Primal-Dual Charging & GW Hyperplane Rounding',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 13.2.1',
          fragments: 0,
          takeaway:
            'Primal-Dual bounds cost via Weak Duality without solving LPs, while GW MAX-CUT achieves 0.87856 by rounding SDP unit vectors with a random Gaussian hyperplane.',
          visual: (
            <CheckQuestion
              scenario="On a weighted MAX-CUT instance, the optimal SDP solution places two endpoints u and v of a weight-10 edge at angle θ = 2π/3 (120°, i.e., inner product v_u · v_v = -0.5)."
              prompt="What is this edge’s contribution to the SDP objective, what is the probability a random hyperplane r ~ N(0, I_n) cuts it, and how does the ratio compare to α_GW ≈ 0.87856?"
              options={[
                {
                  id: 'a',
                  label: 'SDP contribution = 10 × 0.75 = 7.5; Cut probability = (2π/3)/π = 2/3 ≈ 0.667; Expected cut = 6.67 (ratio 0.889 >= 0.87856)',
                  detail: '0.5*(1 - (-0.5)) = 0.75; θ/π = 2/3; 6.67 / 7.5 = 8/9 ≈ 0.889 >= 0.87856.',
                },
                {
                  id: 'b',
                  label: 'SDP contribution = 10 × 0.50 = 5.0; Cut probability = 0.50; Expected cut = 5.0',
                  detail: 'Inner product -0.5 yields 0.5*(1 - (-0.5)) = 0.75, not 0.50.',
                },
                {
                  id: 'c',
                  label: 'SDP contribution = 10 × 1.00 = 10.0; Cut probability = 0.87856; Expected cut = 8.786',
                  detail: '0.87856 is the worst-case ratio at θ ≈ 133.6°, not the cut probability at 120°.',
                },
                {
                  id: 'd',
                  label: 'SDP contribution = 10 × 0.25 = 2.5; Cut probability = 1/3',
                  detail: 'That corresponds to θ = π/3 (60°), where v_u · v_v = +0.5.',
                },
              ]}
              correctId="a"
              explanation="At angle θ = 120° (2π/3), v_u · v_v = cos(120°) = -0.5, so the SDP fractional edge weight is 0.5 * (1 - (-0.5)) = 0.75, contributing 10 * 0.75 = 7.5 to OPT_SDP. A random hyperplane cuts this edge with probability θ/π = 2/3, giving expected cut contribution 10 * (2/3) = 6.667, which is 8/9 ≈ 0.889 of the SDP contribution (safely above the 0.87856 minimum attained near 133.6°!)."
            />
          ),
          notes: (
            <p>
              Compute the two pieces separately before comparing them: plug cos(120&deg;) = &minus;0.5 into the SDP
              edge contribution formula 0.5(1 &minus; v&#7524; &middot; v&#7525;), then compute the hyperplane cut
              probability &theta;/&pi; in radians. Dividing expected cut weight by SDP contribution gives the edge
              ratio.
            </p>
          ),
        },
      ],
    },
    {
      id: 'hierarchies-and-2024-2026-sota',
      number: '13.2.2',
      title: 'Lift-and-Project Hierarchies (Sherali–Adams / SoS) & 2024–2026 SOTA',
      depth: 'internals',
      summary:
        'Systematic strengthening via Sherali–Adams and Sum-of-Squares (SoS / Lasserre) hierarchies, Schoenebeck Ω(n) lower bounds, and 2024–2026 breakthroughs in Metric TSP (Karlin–Klein–Oveis Gharan) and almost-linear-time LP/flow solvers.',
      prerequisites: [
        'Section 13.1.1 (Integrality Gaps)',
        'Section 13.2.1 (GW SDP)',
      ],
      terms: [
        'Sherali–Adams Hierarchy',
        'Sum-of-Squares (SoS / Lasserre)',
        'Karlin–Klein–Oveis Gharan Metric TSP',
        'Almost-Linear-Time IPM / Flow (m^{1+o(1)})',
      ],
      slides: [
        {
          id: 'sherali-adams-and-sos-hierarchies',
          title: 'Sherali–Adams & Sum-of-Squares (SoS) Lift-and-Project Gaps',
          subtitle:
            'Closing weak LP gaps by lifting to degree-t pseudo-expectations—and where Ω(n)-level SoS lower bounds draw the line',
          tag: 'Deep Dive · Stage 4 Hierarchies',
          fragments: 2,
          takeaway:
            'Level-t Sherali–Adams (LP) and Sum-of-Squares (SDP) enforce consistency over all t-tuples in n^{O(t)} time; SoS strictly dominates Sherali–Adams (capturing GW at level 2) yet still hits Ω(n)-level gaps on random 3-XOR/k-SAT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.72rem', background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  <strong style={{ color: 'var(--accent)' }}>Plain-English Intuition (Lift-and-Project):</strong> A basic
                  LP only checks one variable at a time, so it misses contradictions involving groups of choices.{' '}
                  <strong>Lift-and-project hierarchies</strong> add extra variables for pairs, triples, or{' '}
                  <MathFormula tex="t" />-tuples so the relaxation must act consistent on every small subset—trading
                  tighter bounds for <MathFormula tex="n^{O(t)}" /> runtime!
                </p>
              </div>
              <HierarchyLadderSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Sherali–Adams vs. Sum-of-Squares (Lasserre)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Sherali–Adams</strong> multiplies base constraints by all products{' '}
                      <MathFormula tex="\prod_{i \in A} x_i \prod_{j \in B}(1 - x_j)" /> up to degree{' '}
                      <MathFormula tex="t" />, enforcing locally consistent probability distributions on every{' '}
                      <MathFormula tex="t" />-subset—yet still allows <MathFormula tex="2 - \varepsilon" /> MAX-CUT
                      gaps at <MathFormula tex="o(n)" /> levels (Charikar–Makarychev–Makarychev)!{' '}
                      <strong>Sum-of-Squares (SoS)</strong> adds PSD moment constraints{' '}
                      <MathFormula tex="\tilde{\mathbb{E}}[p(x)^2] \ge 0" />, immediately capturing Goemans–Williamson
                      at <MathFormula tex="t = 2" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Unconditional SoS Integrality Gap Limits
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Even level-<MathFormula tex="t" /> SoS cannot break every barrier: <strong>Schoenebeck (2008)</strong>{' '}
                      proved that random 3-XOR / 3-SAT instances look 100% satisfiable to{' '}
                      <MathFormula tex="\Omega(n)" /> levels of SoS (via local Gaussian elimination over{' '}
                      <MathFormula tex="\mathbb{F}_2" />), establishing unconditional <MathFormula tex="n^{\Omega(n)}" />{' '}
                      SoS lower bounds matching UGC-style hardness without assuming <MathFormula tex="\mathrm{P} \neq \mathrm{NP}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Lift-and-project hierarchies tighten weak relaxations systematically by adding variables for products of
                up to t decisions, trading runtime n^O(t) for smaller integrality gaps.
              </p>
              <p>
                Moving right along the ladder, Sherali&ndash;Adams keeps constraints linear by enforcing valid local
                probability tables on every t-subset. Sum-of-Squares (Lasserre) adds PSD squared-polynomial bounds
                &tilde;E[p(x)&sup2;] &ge; 0, which immediately captures Goemans&ndash;Williamson at level t = 2.
              </p>
              <p>
                Still, hierarchies have firm limits. On random 3-XOR equations, every small neighborhood looks locally
                satisfiable despite global contradiction—fooling SoS all the way up to &Omega;(n) levels. Next, we
                examine recent breakthroughs in Metric TSP and fast flows.
              </p>
            </>
          ),
          references: [
            {
              label: 'Linear level Lasserre lower bounds for certain k-CSPs',
              authors: 'Schoenebeck, G.',
              venue: 'Proceedings of the 49th IEEE Symposium on Foundations of Computer Science (FOCS), pp. 593–602',
              year: 2008,
            },
          ],
        },
        {
          id: 'sota-2024-2026-tsp-and-fast-lp',
          title: '2024–2026 SOTA: Metric TSP (Karlin–Klein–Oveis Gharan) & Fast m^{1+o(1)} Flows/LPs',
          subtitle:
            'Breaking the 45-year Christofides 1.5 ceiling via max-entropy spanning trees and scaling LP-guided rounding to billion-edge graphs',
          tag: 'SOTA · 2024–2026 Research',
          fragments: 2,
          takeaway:
            'Karlin–Klein–Oveis Gharan broke Christofides’ 1.5 Metric TSP barrier using Held–Karp LP max-entropy tree sampling, while Chen–Kyng–Liu–Peng–Probst Gutenberg–Sachdeva brought exact min-cost flow & packing LPs down to m^{1+o(1)} time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="Progress in LP/Combinatorial Flow Runtimes & Metric TSP Approximation"
                defaultScale="log"
                items={[
                  {
                    label: 'General Dense LP Interior-Point (n^{2.37} Matrix Mult)',
                    sublabel: 'Intractable on 100M-edge graphs (~10^{16}+ ops)',
                    value: 1000,
                    displayValue: 'O(n^{2.37}) / O(m^{1.5})',
                    tone: 'danger',
                  },
                  {
                    label: 'Multiplicative Weights / Garg–Könemann (1 + ε)-LP',
                    sublabel: 'Near-linear O(m log(m) / ε^2) packing/covering for moderate ε',
                    value: 60,
                    displayValue: 'Õ(m / ε^2)',
                    tone: 'accent',
                  },
                  {
                    label: 'Almost-Linear Min-Cost Flow & Dynamic IPM (CKLPPS FOCS 2022 / 2024+)',
                    sublabel: 'Exact flow & structured LP steps in m^{1+o(1)} via dynamic spanners!',
                    value: 12,
                    displayValue: 'm^{1 + o(1)} Exact!',
                    tone: 'ok',
                  },
                ]}
                footnote="Alongside runtime breakthroughs, Karlin–Klein–Oveis Gharan (STOC 2021; refined 2023–2025) moved Metric TSP strictly below 1.5 via Strongly Rayleigh max-entropy tree sampling from the Held–Karp LP."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Karlin–Klein–Oveis Gharan Metric TSP Rounding
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Instead of picking any deterministic MST (Christofides 1.5), solve the{' '}
                      <strong>Held–Karp Subtour-Elimination LP</strong> (<MathFormula tex="x^*" />) and sample a random
                      spanning tree from the <strong>maximum-entropy distribution</strong> matching marginals{' '}
                      <MathFormula tex="x^*" />! Because max-entropy spanning trees satisfy strong negative dependence
                      (<strong>Strongly Rayleigh</strong>), odd-degree vertex parity events concentrate so MWPM costs
                      strictly less than <MathFormula tex="0.5\,\mathrm{OPT}" /> (<MathFormula tex="1.5 - 10^{-36}" />,
                      with follow-up 2023–2025 structural refinements)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Almost-Linear-Time Flows &amp; Fast Combinatorial Rounding (2022–2026)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Historically, LP rounding lost to greedy heuristics on billion-edge graphs because solving the LP
                      took <MathFormula tex="\Omega(m^{1.5})" /> or <MathFormula tex="n^{2.37}" />. Following{' '}
                      <strong>Chen–Kyng–Liu–Peng–Probst Gutenberg–Sachdeva</strong> (FOCS 2022, deterministic &amp;
                      dynamic 2024–2025 extensions), exact Min-Cost Flow and fractional packing/covering steps run in{' '}
                      <MathFormula tex="m^{1+o(1)}" /> time by maintaining dynamic low-stretch tree/expander cycle
                      bases inside an <MathFormula tex="\ell_1" /> interior-point method!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why Max-Entropy + Negative Dependence Matters">
                Independent edge rounding breaks spanning-tree connectivity, whereas <strong>Strongly Rayleigh</strong>{' '}
                sampling preserves exact tree connectivity <em>and</em> keeps cross-cut edge counts tightly concentrated!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Recent work advanced both rounding quality and solver speed. On quality, Christofides&rsquo; 1.5
                Metric TSP bound stood for 45 years: MST plus minimum-weight odd-vertex matching. Karlin, Klein, and
                Oveis Gharan broke 1.5 by sampling a random max-entropy spanning tree from the Held&ndash;Karp LP.
                Unlike independent edge flips, max-entropy trees stay connected and negatively dependent across cuts,
                trimming matching cost below 0.5 OPT.
              </p>
              <p>
                On speed, the chart compares classic dense interior-point solvers (n^2.37 or m^1.5) with modern
                almost-linear min-cost flow and dynamic IPM methods running in m^(1+o(1)) time—bringing LP-guided
                algorithms within reach of massive graphs.
              </p>
            </>
          ),
          references: [
            {
              label: 'A (slightly) improved approximation algorithm for metric TSP',
              authors: 'Karlin, A. R., Klein, N., & Oveis Gharan, S.',
              venue: 'Proceedings of the 53rd ACM Symposium on Theory of Computing (STOC), pp. 32–45',
              year: 2021,
            },
            {
              label: 'Maximum flow and minimum-cost flow in almost-linear time',
              authors: 'Chen, L., Kyng, R., Liu, Y. P., Peng, R., Probst Gutenberg, M., & Sachdeva, S.',
              venue: 'Proceedings of the 63rd IEEE Symposium on Foundations of Computer Science (FOCS)',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-hierarchies-and-sota',
          title: 'Diagnostic Check: SoS Hierarchies & Held–Karp TSP Rounding',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 13.2.2',
          fragments: 0,
          takeaway:
            'Level-2 Sum-of-Squares captures GW MAX-CUT while Ω(n)-level SoS breaks on random 3-XOR; Karlin–Klein–Oveis Gharan beat 1.5 Metric TSP via Held–Karp LP max-entropy tree sampling.',
          visual: (
            <CheckQuestion
              scenario="In Karlin–Klein–Oveis Gharan’s Metric TSP breakthrough, why can’t you simply take the Held–Karp LP solution x* and sample each edge e independently with probability x*_e before running Christofides’ odd-vertex matching?"
              prompt="What structural property of Strongly Rayleigh max-entropy spanning-tree sampling makes the < 1.5 bound succeed?"
              options={[
                {
                  id: 'a',
                  label: 'Independent edge sampling disconnects the graph and loses spanning-tree structure; max-entropy sampling always outputs a spanning tree while preserving marginal x* and negative dependence across cuts',
                  detail: 'Strongly Rayleigh distributions guarantee Chernoff-like concentration on even-parity cut events without losing connectivity.',
                },
                {
                  id: 'b',
                  label: 'Independent edge sampling makes the Held–Karp LP matrix Totally Unimodular',
                  detail: 'Rounding never changes the constraint matrix into a TUM matrix.',
                },
                {
                  id: 'c',
                  label: 'Max-entropy sampling requires solving Ω(n) levels of the Sum-of-Squares hierarchy',
                  detail: 'The Held–Karp LP is a 1-level cut LP solved via ellipsoid/separation oracle, not level-Ω(n) SoS.',
                },
                {
                  id: 'd',
                  label: 'Max-entropy sampling drops the MST weight to 0.5 · OPT so MWPM is no longer needed',
                  detail: 'MST weight can still equal OPT; the gain comes from reducing MWPM cost below 0.5 · OPT.',
                },
              ]}
              correctId="a"
              explanation="Sampling edges independently violates spanning-tree connectivity and leaves high-degree variance. Sampling from the unique maximum-entropy distribution over spanning trees with marginals x* produces a valid spanning tree of expected cost <= OPT_HK <= OPT AND induces Strongly Rayleigh negative dependence, which forces cuts to cross evenly enough that expected MWPM drops strictly below 0.5 * OPT!"
            />
          ),
          notes: (
            <p>
              Think about two things you lose when you flip an independent coin for each graph edge separately: global
              connectivity across the whole vertex set, and correlation control across cuts. Ask which global random
              object fixes both simultaneously without raising the LP hierarchy level.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cloud-vm-packing-placement-routing-lab',
      number: '13.2.3',
      title: 'Production Systems: Cloud VM Bin-Packing, Cluster Placement & Routing + Lab',
      depth: 'sota',
      summary:
        'Using Gilmore–Gomory Configuration LPs + rounding for cloud VM bin-packing, dependent/pipage rounding for anti-affinity cluster placement, and multiplicative-weights primal-dual for latency-bounded WAN routing.',
      prerequisites: [
        'Sections 13.1.2–13.2.2 (Randomized rounding, Chernoff bounds, and Primal-Dual / fast LPs)',
      ],
      terms: [
        'Configuration LP (Column Generation)',
        'Dependent / Pipage Rounding',
        'Multi-Commodity Flow Routing',
        'Vector Stranding Fragmentation',
      ],
      slides: [
        {
          id: 'cloud-vm-packing-placement-routing',
          title: 'Cloud VM Bin-Packing, Cluster Placement & Latency-Bounded Routing',
          subtitle:
            'Eliminating multi-resource stranding and congestion spikes via Configuration LPs, dependent rounding, and primal-dual path selection',
          tag: 'Production · Stage 6 Systems',
          fragments: 2,
          takeaway:
            'Gilmore–Gomory Configuration LP + column generation eliminates CPU/RAM/GPU stranding (OPT + O(log² OPT) hosts), dependent rounding preserves exact rack fault-domain invariants, and Garg–Könemann primal-dual + Chernoff bounds WAN link congestion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Cloud VM Bin-Packing via Gilmore–Gomory Column Generation + Rounding"
                filename="cloud_vm_config_lp.py"
                language="python"
                code={CONFIG_LP_COLUMN_GEN_CODE}
                steps={[
                  {
                    title: 'Solve restricted Master LP over active host configurations',
                    lines: [5, 6],
                    explanation: 'Returns fractional host counts x_c and shadow prices pi[i] for each VM flavor i.',
                    tag: 'MASTER LP',
                  },
                  {
                    title: 'Price new complementary patterns via knapsack subproblem',
                    lines: [7, 8, 9, 10, 11],
                    explanation: 'Finds a mixed CPU+RAM+GPU packing exceeding 1.0 in dual value; stops when optimal.',
                    tag: 'COLUMN GEN',
                  },
                  {
                    title: 'Round whole patterns floor(x_c) + pack small remainder',
                    lines: [12, 13, 14],
                    explanation: 'Caps residual waste at O(log^2 OPT) hosts—typically cutting 10–25% cluster hardware vs. FFD!',
                    tag: 'ROUND PACK',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Cluster Placement: Dependent (Pipage) Rounding
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Independent randomized rounding of fractional pod placements <MathFormula tex="x_{p,r} \in [0, 1]" />{' '}
                      across racks <MathFormula tex="r" /> risks assigning a pod to 0 or 2 racks or violating a
                      rack’s exact fault-domain cap. <strong>Dependent / Pipage Rounding</strong> pairs fractional
                      variables along cycles/paths, shifting <MathFormula tex="(x_a + \delta, x_b - \delta)" /> until
                      one hits <MathFormula tex="\{0, 1\}" />—preserving exact marginal probabilities{' '}
                      <em>and</em> exact integer cardinality caps!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Latency-Bounded WAN Routing (B4 / SWAN / SMORE)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Software-defined WAN controllers solve a fractional <strong>Multi-Commodity Flow LP</strong>{' '}
                      (restricted to <MathFormula tex="k" /> latency-bounded paths per flow via{' '}
                      <strong>Garg–Könemann</strong> multiplicative-weights dual updates), then round flow splits
                      randomly or across MPLS/SR-TE tunnels. Chernoff bounds keep worst-case link utilization{' '}
                      <MathFormula tex="\le (1 + \varepsilon)\,\mathrm{OPT}_{\mathrm{cong}}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Column Generation Guardrails in Production">
                Never run unbounded integer column generation on the synchronous scheduling hot path: solve the
                Configuration LP asynchronously on a 30–60s control-plane cadence to publish target{' '}
                <strong>pattern quotas</strong>, and let fast <MathFormula tex="O(1)" /> workers match incoming VMs
                into pre-computed templates!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Packing CPU-heavy and RAM-heavy VMs onto identical servers causes severe stranding under single-metric
                greedy sorting. The Gilmore&ndash;Gomory Configuration LP fixes that by letting each column represent a
                complete, valid mix of VMs on one host.
              </p>
              <p>
                Rather than listing every mix upfront, the code alternates between solving a compact master LP—getting
                dual prices for each VM flavor—and pricing a new complementary mix via knapsack. Rounding down whole
                pattern counts and packing the small remainder wastes only O(log&sup2; OPT) hosts.
              </p>
              <p>
                Alongside it, dependent (pipage) rounding shifts fractional rack pairs in lockstep to enforce exact
                anti-affinity caps, while Garg&ndash;K&ouml;nemann primal-dual routes WAN flows within Chernoff
                congestion bounds.
              </p>
            </>
          ),
          references: [
            {
              label: 'A linear programming approach to the cutting-stock problem',
              authors: 'Gilmore, P. C., & Gomory, R. E.',
              venue: 'Operations Research, 9(6):849–859',
              year: 1961,
            },
            {
              label: 'Faster and simpler algorithms for multicommodity flow and other fractional packing problems',
              authors: 'Garg, N., & Könemann, J.',
              venue: 'SIAM Journal on Computing (SICOMP), 37(2):630–652',
              year: 2007,
            },
          ],
        },
        {
          id: 'lp-rounding-approx-lab-slide',
          title: 'Interactive Lab: LP Relaxations, Primal-Dual Ascent, GW SDP & Cloud Packing',
          subtitle:
            'Predict → Observe → Explain (POE) across Vertex Cover K₃ gaps, Set Cover Chernoff, Primal-Dual moats, GW 3/4 MAX-SAT, GW 0.878 MAX-CUT, and Cloud VM Config LP',
          tag: 'Interactive Lab · Ch 13',
          fragments: 0,
          takeaway:
            'Stepping through half-integral K₃ vertices, Chernoff round amplification, dual-tight moat growth, GW MAX-SAT/MAX-CUT rounding, and Configuration LP column generation unifies Chapter 13.',
          visual: <LpRoundingApproxLab />,
          notes: (
            <p>
              For each preset, follow the Predict &rarr; Observe &rarr; Explain cycle: lock in your Step 0 answer
              before clicking Next to inspect the trace. In <strong>Mode A</strong>, compare how K&#8323;&rsquo;s
              half-integral vertex differs from bipartite TUM graphs, see why 2 ln(n) rounds tame Set Cover failures,
              and trace dual prices going tight. In <strong>Mode B</strong>, compare GW hybrid MAX-SAT, random
              hyperplane cuts at 133.6&deg;, and exact VM pattern pairing (50 vs. 100 hosts).
            </p>
          ),
        },
        {
          id: 'check-cloud-config-lp-dependent',
          title: 'Diagnostic Check: Configuration LP & Dependent Rounding',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 13.2.3',
          fragments: 0,
          takeaway:
            'Configuration LP column generation eliminates multi-dimensional CPU/RAM/GPU stranding, while dependent rounding preserves exact per-node/rack hard constraints.',
          visual: (
            <CheckQuestion
              scenario="A Kubernetes/VM cluster scheduler must pack thousands of CPU-heavy VMs (28 vCPU, 16 GiB RAM) and RAM-heavy VMs (4 vCPU, 112 GiB RAM) onto identical (64 vCPU, 256 GiB RAM) hosts, plus enforce strict anti-affinity (at most 1 replica per fault domain)."
              prompt="Which two Chapter 13 techniques best minimize total physical hosts while strictly preserving anti-affinity without fractional splits?"
              options={[
                {
                  id: 'a',
                  label: 'Greedy First-Fit sorted by CPU alone, plus independent coin-flip rounding on racks',
                  detail: 'Sorting by CPU strands RAM on separate hosts, and independent coin flips can violate the <=1 replica/domain cap.',
                },
                {
                  id: 'b',
                  label: 'Solve the Vertex Cover LP (x_v >= 0.5) on the VM-conflict graph',
                  detail: 'Vertex Cover removes conflicting nodes rather than packing multi-dimensional capacities into hosts.',
                },
                {
                  id: 'c',
                  label: 'Gilmore–Gomory Configuration LP (column generation pairing CPU+RAM patterns) + Dependent / Pipage Rounding for anti-affinity caps',
                  detail: 'Config LP discovers mixed complementary patterns, and dependent rounding preserves exact domain cardinality constraints.',
                },
                {
                  id: 'd',
                  label: 'Goemans–Williamson random hyperplane rounding on the SDP Gram matrix',
                  detail: 'GW hyperplane rounding partitions graphs into 2 cuts, not multi-dimensional bins with rack caps.',
                },
              ]}
              correctId="c"
              explanation="The Gilmore–Gomory Configuration LP represents valid multi-resource host combinations directly as columns, pricing complementary CPU-heavy + RAM-heavy mixes via dual knapsack subproblems to eliminate stranding. Dependent (pipage) rounding then converts fractional rack assignments into integers along balanced pairs so every pod lands on exactly 1 host and anti-affinity domain limits hold with probability 1."
            />
          ),
          notes: (
            <p>
              Split the scenario into its two distinct requirements. First, notice how 2 CPU-heavy plus 2 RAM-heavy
              VMs add up to exactly (64 vCPU, 256 GiB RAM)—ask which formulation discovers that mixed packing
              automatically. Second, ask which rounding method strictly preserves a hard &le; 1 replica-per-domain cap.
            </p>
          ),
        },
      ],
    },
  ],
};
