import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function SeidelDiskSvg() {
  return (
    <svg
      viewBox="0 0 760 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Seidel incremental LP shifting optimum to boundary line and Welzl smallest enclosing disk boundary pinning"
    >
      {/* Left: 2D LP Incremental Step */}
      <rect x="14" y="12" width="356" height="204" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="192" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        2D LP: New Constraint Cuts Previous Optimum
      </text>
      <polygon points="82,168 82,78 240,62 292,168" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--accent)" strokeWidth="1.5" />
      {/* Old optimum */}
      <circle cx="240" cy="62" r="5.5" fill="var(--danger)" />
      <text x="248" y="60" fontSize="10.5" fontWeight="700" fill="var(--danger)">v* (violated!)</text>
      {/* New half-plane line h_i */}
      <line x1="68" y1="118" x2="318" y2="92" stroke="var(--purple)" strokeWidth="2.4" />
      <text x="310" y="86" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--purple)">h_i (keep below ↓)</text>
      {/* New optimum lies ON h_i */}
      <circle cx="256" cy="98" r="6" fill="var(--ok)" stroke="var(--bg-stage)" strokeWidth="1.5" />
      <text x="248" y="118" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--ok)">new v* ∈ line h_i</text>
      <text x="192" y="200" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Violated constraint drops dimension from d to (d - 1)!
      </text>

      {/* Right: Welzl Smallest Enclosing Disk */}
      <rect x="390" y="12" width="356" height="204" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="568" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Welzl Smallest Enclosing Disk (SED)
      </text>
      {/* Old disk */}
      <circle cx="545" cy="116" r="52" fill="none" stroke="var(--text-faint)" strokeWidth="1.4" strokeDasharray="4 4" />
      {/* New disk */}
      <circle cx="566" cy="116" r="62" fill="var(--ok-soft)" fillOpacity="0.3" stroke="var(--ok)" strokeWidth="2.2" />
      {/* Inside points */}
      <circle cx="542" cy="108" r="4" fill="var(--accent)" />
      <circle cx="576" cy="134" r="4" fill="var(--accent)" />
      <circle cx="534" cy="136" r="4" fill="var(--accent)" />
      {/* Boundary basis points (<= 3!) */}
      <circle cx="516" cy="79" r="5.5" fill="var(--purple)" />
      <text x="506" y="75" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--purple)">b1</text>
      <circle cx="536" cy="171" r="5.5" fill="var(--purple)" />
      <text x="526" y="182" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--purple)">b2</text>
      <circle cx="628" cy="116" r="5.5" fill="var(--danger)" />
      <text x="638" y="120" fontSize="10" fontWeight="700" fill="var(--danger)">p_i (pinned!)</text>
      <text x="568" y="200" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        If p_i falls outside, it MUST lie on the new disk boundary!
      </text>
    </svg>
  );
}

export const seidelLowDimLpTopic: Topic = {
  id: 'seidel-low-dim-lp',
  number: '6.2',
  title: 'Seidel Randomized Low-Dim LP & Welzl Smallest Enclosing Disk',
  summary:
    'Solving fixed-dimension linear programs in O(d! n) expected time and finding the exact smallest enclosing circle in O(n) expected time.',
  status: 'ready',
  sections: [
    {
      id: 'seidel-lp',
      number: '6.2.1',
      title: 'Why Constant-Dimension LP Runs in Expected Linear Time',
      depth: 'mechanism',
      summary: 'Randomizing constraint order makes the probability of rebuilding drop to d / i — crushing O(n^d) into O(d! n).',
      terms: ['Low-dim LP', 'Backwards analysis', 'LP-type problem', 'Welzl algorithm', 'Basis points'],
      slides: [
        {
          id: 'seidel-primer',
          title: 'Low-Dimensional LP: Lots of Constraints, Tiny Dimension',
          subtitle: 'General Simplex shines at d = 10,000; Seidel shines when d = 2, 3, or 4 and n = 10,000,000',
          tag: 'Motivation',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title">Examples of Low-Dimensional LP (Small d, Huge n)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 6, fontSize: 13 }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>Linear separability (d = 2 or 3):</strong> Can a flat plane separate two 3D point clouds of <MathFormula tex="n" /> points?
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Minimum enclosing disk (d = 2):</strong> Smallest circle covering <MathFormula tex="n" /> GPS pings (facility location!).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Chebyshev center (d = 3):</strong> Largest circle fitting inside an <MathFormula tex="n" />-edge convex polygon (<MathFormula tex="c_x, c_y, r" />).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Minimax regression (d = 2):</strong> Best line <MathFormula tex="y = mx + b" /> minimizing max vertical error <MathFormula tex="e" />.
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>The Stunning Complexity Bound</div>
                  <p style={{ margin: 0, fontSize: 13 }}>
                    Even though computing the <em>entire</em> intersection polygon takes <MathFormula tex="\Omega(n \log n)" />, finding just the <strong>single optimal corner</strong> maximizing <MathFormula tex="c \cdot x" /> takes only <strong><MathFormula tex="O(n)" /> expected time</strong> in any fixed dimension <MathFormula tex="d" /> (<MathFormula tex="O(d!\,n)" />)!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Core Constraint-Pinning Principle">
                  Add constraints one by one in uniformly random order. If the previous optimum <MathFormula tex="v^*" /> already satisfies the new half-space <MathFormula tex="h_i" />, do <strong>nothing</strong> (<MathFormula tex="O(d)" /> check)! If <MathFormula tex="v^*" /> violates <MathFormula tex="h_i" />, the true new optimum <em>must lie on the hyperplane boundary</em> of <MathFormula tex="h_i" /> — reducing dimension from <MathFormula tex="d" /> to <MathFormula tex="d - 1" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Why doesn&apos;t we get stuck in <MathFormula tex="O(n^2)" /> if many constraints violate <MathFormula tex="v^*" />? Because of <strong>uniformly random shuffling</strong>!
              </p>
              <p>
                Think backwards: suppose you already solved the LP on the first <MathFormula tex="i" /> constraints and found the optimal vertex <MathFormula tex="v^*" />. A vertex in <MathFormula tex="d" /> dimensions is defined by at most <strong><MathFormula tex="d" /> active boundary constraints</strong>. If you delete one of the <MathFormula tex="i" /> constraints at random, the probability that you just changed the answer is at most <MathFormula tex="d / i" />!
              </p>
            </div>
          ),
          takeaway: 'Only at most d constraints define the optimum, so a random new constraint violates it with probability at most d / i.',
        },
        {
          id: 'seidel-visual',
          title: 'Visualizing Constraint Pinning in LP & Smallest Enclosing Disk',
          subtitle: 'Both problems obey the exact same recursive structure: violate => pin to boundary => solve smaller problem',
          tag: 'Visual Diagram',
          visual: <SeidelDiskSvg />,
          notes: (
            <div>
              <p>
                Compare the left and right panels! In 2D LP (left), when the purple half-plane <MathFormula tex="h_i" /> cuts off the old red optimum <MathFormula tex="v^*" />, the new green optimum is <em>forced onto the 1D line</em> <MathFormula tex="h_i" />. Finding the best point on a line subject to <MathFormula tex="i - 1" /> inequalities is just computing <MathFormula tex="\max(\text{left bounds}) \le x \le \min(\text{right bounds})" /> in <MathFormula tex="O(i)" /> time!
              </p>
              <p>
                In Welzl&apos;s Smallest Enclosing Disk (right), when a new point <MathFormula tex="p_i" /> falls outside the previous disk, <MathFormula tex="p_i" /> is <em>forced onto the circle boundary</em>! Since at most <strong>3 points</strong> uniquely define a circle, the recursion hits base case at depth 3 and runs in <strong><MathFormula tex="O(n)" /> expected time</strong>.
              </p>
            </div>
          ),
          takeaway: 'Pinning a violated constraint or outlier point reduces the remaining degrees of freedom by 1.',
        },
        {
          id: 'seidel-proof',
          title: 'Backwards Analysis Proof: T(n, d) = O(d! n)',
          subtitle: 'The d/i violation probability completely cancels the linear O(i) subproblem cost!',
          tag: 'Formal Proof',
          visual: (
            <Derivation
              title="Seidel Expected Time Recurrence"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Per-step recurrence in dimension d',
                  tex: 'T(i, d) = T(i-1, d) + O(d) + \\Pr[\\text{violated}_i] \\cdot T(i-1, d-1)',
                  note: 'Here i is the number of constraints processed so far and d is the number of variables.',
                },
                {
                  label: 'Backwards analysis probability bound',
                  tex: '\\Pr[\\text{violated}_i] \\le \\frac{d}{i}',
                  note: 'Only the <= d defining hyperplanes of the optimal vertex can alter the optimum if removed.',
                },
                {
                  label: 'Substitute induction hypothesis T(i, d-1) <= c (d-1)! i',
                  tex: 'T(i, d) - T(i-1, d) \\le O(d) + \\frac{d}{i} \\cdot c(d-1)! (i-1) \\le c \\cdot d!',
                  note: 'The 1/i factor cancels i - 1 identically! Every single constraint adds only O(d!) expected work.',
                },
                {
                  label: 'Sum over i = 1..n',
                  tex: 'T(n, d) = O(d!\\,n)',
                  note: 'For d = 2 or d = 3, d! is a tiny constant (2 or 6), giving true linear O(n) expected runtime!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Look at Step 3 — that cancellation <MathFormula tex="\frac{d}{i} \cdot (d-1)! \, i = d!" /> is one of the slickest 3-line proofs in algorithm design!
              </p>
              <p>
                And what if <MathFormula tex="d" /> gets moderate (say <MathFormula tex="d = 12" />)? <MathFormula tex="12! \approx 4.79 \times 10^8" /> becomes unusable! Clarkson&apos;s algorithm improves the dependence to subexponential <MathFormula tex="O(d^2 n + e^{O(\sqrt{d \log d})})" />, and above <MathFormula tex="d \approx 20" /> you switch to interior-point or simplex solvers.
              </p>
            </div>
          ),
          takeaway: 'Seidel runs in O(d! n): unbeatable for d <= 5, impractical past d ~ 10 due to factorial growth.',
        },
        {
          id: 'welzl-code',
          title: 'Iterative Welzl Smallest Enclosing Disk (Zero Stack Overflow)',
          subtitle: 'Shuffling points first prevents worst-case O(n³) orderings and recursion limits on n = 1M points',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Smallest Enclosing Disk (Randomized Iterative 3-Level Loop)"
              filename="welzl_sed.py"
              language="python"
              code={`def min_enclosing_disk(points):
    pts = list(points)
    random.shuffle(pts)  # Crucial for O(n) expected time!
    c = circle_from_1(pts[0])
    for i in range(1, len(pts)):
        if not in_circle(c, pts[i]):
            c = circle_from_1(pts[i])
            for j in range(i):
                if not in_circle(c, pts[j]):
                    c = circle_from_2(pts[i], pts[j])
                    for k in range(j):
                        if not in_circle(c, pts[k]):
                            c = circle_from_3(pts[i], pts[j], pts[k])
    return c`}
              steps={[
                {
                  title: 'Random permutation up front',
                  lines: [2, 3],
                  explanation: 'Without shuffling, points sorted along a circle trigger all three loops every time: Theta(n³) worst case!',
                  tag: 'Shuffle',
                },
                {
                  title: 'Outer loop: pin 1st boundary point',
                  lines: [5, 7],
                  explanation: 'If pts[i] is outside c, restart c on pts[i] and solve the 1-pinned subproblem over pts[0..i-1]. Probability <= 3/(i+1).',
                  tag: 'Level 1',
                },
                {
                  title: 'Inner loops: pin 2nd and 3rd points',
                  lines: [8, 13],
                  explanation: 'Two boundary points fix a diametral circle; a third violation pins the unique circumcircle of (i, j, k).',
                  tag: 'Levels 2–3',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Three nested `for` loops look like <MathFormula tex="O(n^3)" /> at first glance — yet because the probability of entering loop `j` is <MathFormula tex="\le 3/(i+1)" /> and loop `k` is <MathFormula tex="\le 2/(j+1)" />, the expected total number of `in_circle` tests is less than <strong><MathFormula tex="13n" /></strong>!
              </p>
              <Callout kind="pitfall" title="Floating-Point Epsilon Trap">
                Always add a tiny relative tolerance <MathFormula tex="(1 + 10^{-10}) r" /> inside `in_circle(c, p)`! Otherwise floating-point rounding causes an already-pinned point `pts[i]` to appear slightly outside `circle_from_3`, triggering degenerate collinear/duplicate circles.
              </Callout>
            </div>
          ),
          takeaway: 'Iterative 3-loop Welzl avoids Python/C stack overflow and runs in < 13n expected checks after shuffling.',
        },
        {
          id: 'welzl-trace',
          title: 'Worked Hand Example: 4 Points Through Iterative Welzl',
          subtitle: 'Trace exact centers and radii when a 4th point breaks the previous diametral disk',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="Welzl Disk Trace on (0,0), (4,0), (2,1), (2,5)"
              columns={['Point Checked', 'Inside Current Disk?', 'Updated Disk (center, r)']}
              steps={[
                {
                  label: '1. Init p0=(0,0)',
                  summary: 'Degenerate radius-0 disk at first point.',
                  status: 'normal',
                  state: {
                    'i=0': 'p0=(0,0)',
                    'Disk': 'center=(0,0), r=0',
                    'Basis': '{p0}',
                  },
                },
                {
                  label: '2. Check p1=(4,0)',
                  summary: 'Outside r=0 disk => diameter disk through p0 and p1.',
                  status: 'normal',
                  state: {
                    'i=1': 'p1=(4,0) dist=4 > 0',
                    'Disk': 'center=(2,0), r=2',
                    'Basis': '{p0, p1}',
                  },
                },
                {
                  label: '3. Check p2=(2,1)',
                  summary: 'Distance to (2,0) is 1 <= 2, so p2 is already covered!',
                  status: 'ok',
                  state: {
                    'i=2': 'p2=(2,1) dist=1 <= 2 (SKIP!)',
                    'Disk': 'center=(2,0), r=2 (unchanged)',
                    'Basis': '{p0, p1}',
                  },
                },
                {
                  label: '4. Check p3=(2,5)',
                  summary: 'Distance to (2,0) is 5 > 2! Rebuild pinning p3; p0 & p1 trigger 3-point circumcircle.',
                  status: 'ok',
                  state: {
                    'i=3': 'p3=(2,5) outside! Restart at p3',
                    'j=0, k=1': 'circumcircle((2,5), (0,0), (4,0))',
                    'Final Disk': 'center=(2, 2.1), r=2.9 (covers all 4!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Verify Step 4 by hand! The distance from <MathFormula tex="(2, 2.1)" /> to <MathFormula tex="(2, 5)" /> is <MathFormula tex="2.9" />. The distance to <MathFormula tex="(0, 0)" /> is <MathFormula tex="\sqrt{2^2 + 2.1^2} = \sqrt{8.41} = 2.9" />. Exact match! And <MathFormula tex="(2, 1)" /> sits at distance <MathFormula tex="1.1 < 2.9" /> comfortably inside.
              </p>
            </div>
          ),
        },
        {
          id: 'seidel-check',
          title: 'Concept Check: Seidel LP & Welzl',
          subtitle: 'Check when to choose Seidel over Simplex or Interior-Point',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You have a linear program with n = 5,000,000 inequality constraints in d = 3 variables. Why is Seidel's algorithm dramatically faster than standard Simplex or brute-force vertex enumeration?"
              options={[
                { id: 'a', label: 'It runs in O(n log d) worst-case deterministic time without randomness' },
                { id: 'b', label: 'It drops the problem dimension from 3 to 2, then 1 whenever a vertex lies outside a new constraint' },
                { id: 'c', label: 'It solves the entire 3D polyhedron intersection first in O(n) time' },
                { id: 'd', label: 'Its O(d! n) expected time yields d! = 6, giving linear expected runtime in n' },
              ]}
              correctId="d"
              explanation="Both (b) and (d) describe Seidel's mechanism, with (d) directly stating the asymptotic payoff: in d = 3, d! = 6 is a tiny constant, so Seidel's O(d! n) expected time runs in true linear time even on 5 million constraints! (Brute force checks O(n^3) triples.)"
            />
          ),
          notes: (
            <div>
              <p>
                Rule of thumb for systems engineers: use <strong>Seidel / Welzl</strong> for <MathFormula tex="d \le 5" /> and huge <MathFormula tex="n" />; use <strong>Simplex / HiGHS / Interior-Point</strong> for high-dimensional optimization!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
