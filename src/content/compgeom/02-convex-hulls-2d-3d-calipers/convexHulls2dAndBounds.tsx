import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart, StateTrace } from '@/primitives';

function GrahamScanSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Graham scan sorting points by polar angle around p0 and popping clockwise reflex vertices from the stack"
    >
      {/* Left: Polar angle sorting */}
      <rect x="16" y="16" width="352" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="192" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Step 1: Sort CCW by Polar Angle Around p₀
      </text>
      {/* Rays from p0 */}
      <line x1="172" y1="196" x2="310" y2="164" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <line x1="172" y1="196" x2="294" y2="112" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <line x1="172" y1="196" x2="210" y2="68" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <line x1="172" y1="196" x2="108" y2="86" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <line x1="172" y1="196" x2="64" y2="152" stroke="var(--border-strong)" strokeDasharray="4 3" />
      {/* Points */}
      <circle cx="172" cy="196" r="6" fill="var(--accent)" />
      <text x="172" y="216" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">p₀ (min y)</text>
      {[
        { x: 300, y: 166, l: 'p₁' },
        { x: 256, y: 136, l: 'p₂' },
        { x: 210, y: 72, l: 'p₃' },
        { x: 112, y: 90, l: 'p₄' },
        { x: 74, y: 152, l: 'p₅' },
      ].map((p) => (
        <g key={p.l}>
          <circle cx={p.x} cy={p.y} r="5" fill="var(--purple)" />
          <text x={p.x + 8} y={p.y + 4} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{p.l}</text>
        </g>
      ))}

      {/* Right: Stack Pop on CW turn */}
      <rect x="392" y="16" width="352" height="218" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="568" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Step 2: Pop When orient2d(prev, top, pᵢ) ≤ 0
      </text>
      <polyline points="548,196 676,166 626,136" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="626" y1="136" x2="586" y2="72" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" />
      <line x1="676" y1="166" x2="586" y2="72" stroke="var(--ok)" strokeWidth="2.4" />
      <circle cx="548" cy="196" r="5.5" fill="var(--accent)" />
      <circle cx="676" cy="166" r="5.5" fill="var(--accent)" />
      <circle cx="626" cy="136" r="6" fill="var(--danger)" />
      <circle cx="586" cy="72" r="5.5" fill="var(--ok)" />
      <text x="536" y="214" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">p₀</text>
      <text x="684" y="170" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">p₁</text>
      <text x="636" y="138" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">p₂ POP!</text>
      <text x="596" y="74" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">p₃</text>
      <text x="568" y="224" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Right turn at p₂ reveals p₂ sits strictly inside triangle (p₀, p₁, p₃)
      </text>
    </svg>
  );
}

function MonotoneChainSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Andrew Monotone Chain builds lower hull left-to-right and upper hull right-to-left using only lexicographic sorting"
    >
      <rect x="16" y="14" width="728" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="380" y="38" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Andrew&apos;s Monotone Chain: Two Linear Passes After Lexicographic (x, y) Sort
      </text>
      {/* Upper hull (teal) */}
      <polyline points="82,126 196,62 410,54 584,78 672,118" fill="none" stroke="var(--teal)" strokeWidth="2.8" />
      {/* Lower hull (accent) */}
      <polyline points="82,126 178,176 364,186 566,166 672,118" fill="none" stroke="var(--accent)" strokeWidth="2.8" />
      {/* Interior points */}
      {[
        [240, 118], [320, 134], [438, 108], [500, 132], [350, 96],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="var(--text-faint)" />
      ))}
      {/* Hull vertices */}
      {[
        [82, 126], [196, 62], [410, 54], [584, 78], [672, 118], [566, 166], [364, 186], [178, 176],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5.5" fill="var(--bg-elevated)" stroke={i < 5 ? 'var(--teal)' : 'var(--accent)'} strokeWidth="2.4" />
      ))}
      <text x="380" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">← Upper Hull (Right-to-Left, keep CCW turns)</text>
      <text x="380" y="170" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Lower Hull (Left-to-Right, keep CCW turns) →</text>
      <text x="82" y="148" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">min x</text>
      <text x="672" y="140" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">max x</text>
    </svg>
  );
}

export const convexHulls2dAndBoundsTopic: Topic = {
  id: 'geom-02-hulls-2d-bounds',
  number: '2.1',
  title: '2D Convex Hulls, Lower Bounds & Chan’s Algorithm',
  summary:
    'From the rubber-band mental model and Ω(n log n) sorting reduction to Graham Scan, Andrew Monotone Chain, Jarvis March, Quickhull, and Chan’s O(n log h) optimum.',
  status: 'ready',
  sections: [
    {
      id: 'geom-02-s1-graham-bound',
      number: '2.1.1',
      title: 'Convexity, Lower Bound & Graham Scan',
      depth: 'concept',
      summary:
        'Define convex hulls, prove why no comparison-based algorithm beats Ω(n log n) in the worst case, and trace Graham Scan step by step.',
      terms: ['Convex Set', 'Convex Hull', 'Extreme Point', 'Graham Scan', 'Lower Bound Ω(n log n)'],
      slides: [
        {
          id: 'geom-02-s1-1',
          title: 'The Rubber-Band Problem & Convex Hull Vocabulary',
          subtitle: 'Shrink a stretched rubber band around n nails hammered into a wooden board.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Every hull algorithm trades off between input size n and hull output size h ≤ n.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.3rem' }}>
                  Motivating Problem: Collision Broad-Phase &amp; Shape Bounding
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Physics engines, map labelers, and robotic path planners wrap messy point clouds inside the tightest possible convex boundary — the <strong>convex hull</strong> — so downstream intersection tests run in microseconds instead of scanning thousands of interior points.
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Convex Set &amp; CH(P)</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A region <code>C</code> is <strong>convex</strong> if for every pair of points <code>p, q ∈ C</code>, the entire straight segment <code>pq</code> stays inside <code>C</code>. The <strong>convex hull CH(P)</strong> is the smallest convex polygon containing all points of <code>P</code>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Output Size h &amp; Extreme Points</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The corners of <code>CH(P)</code> are called <strong>extreme points</strong>. If <code>|P| = n</code> and the hull has <code>h</code> vertices (<code>3 ≤ h ≤ n</code>), an algorithm whose runtime shrinks when <code>h</code> is small is <strong>output-sensitive</strong>.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Core Convexity Characterization">
                  Walking CCW around the boundary of a convex polygon, <strong>every single consecutive triple</strong> <code>(vᵢ₋₁, vᵢ, vᵢ₊₁)</code> makes a strict left turn (<code>orient2d &gt; 0</code>). Even one right turn creates a dent!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly Chapter 1&apos;s single primitive (<code>orient2d</code>) drives the entire theory of convex hulls! We never compute angles, distances, or slopes to verify convexity — only determinant signs.
              </p>
              <p>
                Keep the two variables straight throughout this chapter: <strong>n</strong> is the total number of input points, and <strong>h</strong> is the number of vertices on the final hull boundary (always <code>h ≤ n</code>).
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s1-2',
          title: 'Visualizing Graham Scan: Polar Sort + Backtracking Stack',
          subtitle: 'Every point is pushed onto the stack once and popped at most once — guaranteeing linear scan time.',
          tag: 'Visual Mental Model',
          visual: <GrahamScanSvg />,
          notes: (
            <>
              <p>
                Ronald Graham (1972) discovered the first <code>O(n log n)</code> hull algorithm in history:
              </p>
              <ol>
                <li>Pick the lowest point <code>p₀</code> (breaking ties by smallest <code>x</code>) — it is guaranteed to be on the hull.</li>
                <li>Sort all other points <code>p₁ … pₙ₋₁</code> counter-clockwise by polar angle around <code>p₀</code>. (Crucial trick: sort using <code>orient2d(p₀, a, b)</code> as the comparator — no <code>atan2</code> needed!)</li>
                <li>Maintain a stack of hull vertices. When adding <code>pᵢ</code>, if the top two stack points plus <code>pᵢ</code> fail to make a strict left turn, pop the top vertex and re-check!</li>
              </ol>
              <p>
                <strong>Amortized proof:</strong> Even though the inner <code>while</code> loop pops multiple vertices in one step, each point enters the stack once and can be popped at most once → at most <code>2n</code> total stack operations → <strong>O(n)</strong> scan after the <strong>O(n log n)</strong> sort!
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s1-3',
          title: 'Hand-Worked Example: Graham Scan on 5 Points',
          subtitle: 'Trace every orient2d check on p₀=(0,0), p₁=(4,0), p₂=(2,1), p₃=(3,3), p₄=(0,3).',
          tag: 'Worked Example',
          visual: (
            <StateTrace
              title="Graham Scan Stack & orient2d Trace"
              columns={['Variable / Metric', 'Current Value', 'Transition']}
              steps={[
                {
                  label: 'Init (polar sorted)',
                  summary: 'Sorted order around p₀=(0,0): p₁(4,0), p₂(2,1), p₃(3,3), p₄(0,3). Push p₀, p₁.',
                  status: 'normal',
                  state: { Stack: '[p₀, p₁]', Next: 'p₂ (2,1)', 'orient2d': '—' },
                },
                {
                  label: 'Visit p₂ (2,1)',
                  summary: 'orient2d(p₀, p₁, p₂) = (4)(1) − (0)(2) = +4 > 0 → CCW left turn! Push p₂.',
                  status: 'ok',
                  state: { Stack: '[p₀, p₁, p₂]', Next: 'p₃ (3,3)', 'orient2d': '+4 (CCW)' },
                },
                {
                  label: 'Visit p₃ (3,3) — Check p₂',
                  summary: 'orient2d(p₁, p₂, p₃) = (−2)(3) − (1)(−1) = −6 + 1 = −5 < 0 → CW right turn! POP p₂.',
                  status: 'fault',
                  state: { Stack: '[p₀, p₁]', Next: 'p₃ (3,3)', 'orient2d': '−5 (POP p₂)' },
                },
                {
                  label: 'Re-check p₃ against [p₀, p₁]',
                  summary: 'orient2d(p₀, p₁, p₃) = (4)(3) − (0)(3) = +12 > 0 → CCW! Push p₃.',
                  status: 'ok',
                  state: { Stack: '[p₀, p₁, p₃]', Next: 'p₄ (0,3)', 'orient2d': '+12 (CCW)' },
                },
                {
                  label: 'Visit p₄ (0,3)',
                  summary: 'orient2d(p₁, p₃, p₄) = (−1)(3) − (3)(−4) = +9 > 0 → CCW! Push p₄. Done (h = 4)!',
                  status: 'ok',
                  state: { Stack: '[p₀, p₁, p₃, p₄]', Next: 'DONE', 'orient2d': '+9 (CCW)' },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how <code>p₂ = (2, 1)</code> initially looked valid relative to <code>p₀ → p₁</code>, then immediately got revealed as an interior point when <code>p₃ = (3, 3)</code> forced a clockwise bend at <code>p₂</code>.
              </p>
              <p>
                Notice also the polar-angle tie-break rule: if two points are collinear with <code>p₀</code>, place the <em>closer</em> point first so the backtracking stack automatically pops it and keeps only the farthest extreme vertex on the hull!
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s1-4',
          title: 'Formal Ω(n log n) Lower Bound via Parabola Reduction',
          subtitle: 'Any algorithm that outputs the convex hull in cyclic order can sort arbitrary real numbers.',
          tag: 'Proof & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Reduction: Sorting n Numbers ≤_O(n) 2D Convex Hull"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Lift each real number xᵢ onto the parabola',
                    tex: 'p_i = (x_i,\\, x_i^2), \\qquad i = 1, \\dots, n',
                    note: 'Takes O(n) time. Because f(x) = x² is strictly convex, EVERY point pᵢ is an extreme point of CH(P)!',
                  },
                  {
                    label: 'Compute cyclic hull order',
                    tex: 'H = \\operatorname{ConvexHull}(\\{p_1, \\dots, p_n\\}) \\quad \\text{in } T(n)',
                    note: 'Rotate H to start at the leftmost vertex (minimum xᵢ) in O(n) time.',
                  },
                  {
                    label: 'Read off sorted sequence',
                    tex: 'x_{\\pi(1)} < x_{\\pi(2)} < \\dots < x_{\\pi(n)} \\implies T(n) = \\Omega(n \\log n)',
                    note: 'Since comparison sorting requires Ω(n log n) worst-case time, computing CH(P) must also take Ω(n log n)!',
                  },
                ]}
              />
              <CheckQuestion
                prompt="Why does the Ω(n log n) lower bound NOT contradict Chan’s O(n log h) algorithm?"
                options={[
                  { id: 'a', label: 'When h = n (e.g., points on parabola y = x²), O(n log h) equals O(n log n)', detail: 'The worst case h = n matches the lower bound exactly.' },
                  { id: 'b', label: 'Chan’s algorithm uses radix sort on coordinates', detail: 'False — it is purely comparison-based using orient2d.' },
                  { id: 'c', label: 'Chan’s algorithm skips returning vertices in cyclic order', detail: 'False — it returns the full ordered hull.' },
                  { id: 'd', label: 'The parabola reduction only applies in 3D', detail: 'False — it is strictly a 2D reduction.' },
                ]}
                correctId="a"
                explanation="The Ω(n log n) lower bound is a worst-case bound over all inputs (realized when h = n, such as on y = x²). Output-sensitive algorithms run faster when h ≪ n, e.g., O(n) when h is constant."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice this stronger fact (Kirkpatrick &amp; Seidel 1986): the lower bound as a function of <em>both</em> <code>n</code> and <code>h</code> is <strong>Ω(n log h)</strong>. That means Chan&apos;s algorithm is asymptotically <em>optimal</em> across every regime of <code>h</code> from <code>3</code> all the way up to <code>n</code>!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'geom-02-s2-monotone-chan',
      number: '2.1.2',
      title: 'Monotone Chain, Jarvis March, Quickhull & Chan’s Algorithm',
      depth: 'mechanism',
      summary:
        'Compare the four workhorse 2D hull algorithms and derive Chan’s elegant O(n log h) squaring schedule.',
      terms: ['Monotone Chain', 'Jarvis March', 'Quickhull', "Chan's Algorithm", 'Tangent Binary Search'],
      slides: [
        {
          id: 'geom-02-s2-1',
          title: 'Andrew’s Monotone Chain: Production’s Favorite O(n log n) Hull',
          subtitle: 'Simpler, faster, and numerically cleaner than Graham Scan — zero polar comparator needed!',
          tag: 'Algorithm',
          visual: <MonotoneChainSvg />,
          notes: (
            <>
              <p>
                <strong>Why production libraries prefer Andrew&apos;s Monotone Chain (1979) over Graham Scan:</strong>
              </p>
              <ul>
                <li>Standard lexicographic sort <code>(x, y)</code> uses cheap scalar comparisons instead of calling <code>orient2d</code> inside <code>std::sort</code> (avoiding comparator overhead and any risk of non-transitive tie-break bugs).</li>
                <li>Build the <strong>lower hull</strong> scanning left-to-right; pop while <code>orient2d(L[-2], L[-1], p) ≤ 0</code>.</li>
                <li>Build the <strong>upper hull</strong> scanning right-to-left; pop while <code>orient2d(U[-2], U[-1], p) ≤ 0</code>.</li>
                <li>Concatenate <code>L[:-1] + U[:-1]</code>. It even works cleanly with duplicate or collinear points!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'geom-02-s2-2',
          title: 'Jarvis March (Gift Wrapping) & Quickhull Trade-Offs',
          subtitle: 'When h is tiny (like h = 4), Jarvis March beats O(n log n) sorting; Quickhull shines on random clouds.',
          tag: 'Comparison',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Jarvis March (1973) — O(nh)</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Start at leftmost point <code>p₀</code>. Repeatedly scan all <code>n</code> points to pick the next point with the most extreme right/CCW angle (only <code>orient2d</code>!). Fast when <code>h &lt; log n</code>; catastrophically <strong>O(n²)</strong> when all points lie on a circle (<code>h = n</code>).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Quickhull — Avg O(n log n), Worst O(n²)</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Like Quicksort: take leftmost <code>A</code> and rightmost <code>B</code>, find furthest point <code>C</code> above line <code>AB</code>, <strong>discard all points inside triangle ABC</strong>, and recurse on edges <code>AC</code> and <code>CB</code>. Blazingly fast on interior-heavy clouds, degrades to <code>O(n²)</code> on a circle.
                  </div>
                </div>
              </div>
              <MetricChart
                title="Illustrative Predicate Work for n = 100,000 Points (Log Scale)"
                defaultScale="log"
                items={[
                  { label: "Chan's O(n log h)", sublabel: 'h = 16', value: 400000, displayValue: '4.0 × 10⁵', tone: 'ok' },
                  { label: 'Jarvis March O(nh)', sublabel: 'h = 16', value: 1600000, displayValue: '1.6 × 10⁶', tone: 'teal' },
                  { label: 'Monotone Chain O(n log n)', sublabel: 'any h', value: 1660000, displayValue: '1.66 × 10⁶', tone: 'accent' },
                  { label: 'Jarvis March O(nh)', sublabel: 'h = n = 10⁵', value: 10000000000, displayValue: '1.0 × 10¹⁰ (timeout)', tone: 'danger' },
                ]}
                footnote="Approximate asymptotic operation scale (n·h vs n·log₂n vs n·log₂h) illustrating why output sensitivity matters at h ≪ n."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Think of <strong>Jarvis March</strong> as selection sort for hulls and <strong>Quickhull</strong> as Quicksort for hulls. When you run Quickhull on 1 million uniformly random points inside a square, the expected hull size is only <code>h = O(log n) ≈ 20</code> — so the very first triangle discards 80%+ of the entire dataset!
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s2-3',
          title: 'Chan’s Algorithm (1996): Combining Mini-Hulls for O(n log h)',
          subtitle: 'Guess a hull-size cap m, wrap across ⌈n/m⌉ mini-hulls with binary-search tangents, and double-exponentially grow m.',
          tag: 'Output-Sensitive Optimum',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Chan’s Two-Phase + Squaring Trick Analysis"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Phase 1: Partition & build mini-hulls of size m',
                    tex: '\\lceil n/m \\rceil \\times O(m \\log m) = O(n \\log m)',
                    note: 'Split P arbitrarily into r = ⌈n/m⌉ groups and run Andrew’s Monotone Chain on each.',
                  },
                  {
                    label: 'Phase 2: Run up to m Jarvis steps using O(log m) tangent search',
                    tex: 'm \\times \\left(\\lceil n/m \\rceil \\cdot O(\\log m)\\right) = O(n \\log m)',
                    note: 'From current hull vertex p_k, binary-search the right tangent on EACH mini-hull in O(log m), then pick the best overall.',
                  },
                  {
                    label: 'Abort & square m if hull does not close in m steps',
                    tex: 'm_t = \\min\\!\\left(2^{2^t},\\, n\\right) \\implies \\sum_{t=1}^{\\lceil \\log\\log h \\rceil} O\\!\\left(n \\cdot 2^t\\right) = O(n \\log h)',
                    note: 'Geometric series! The final iteration dominates the sum because log(m_t) = 2^t doubles every round.',
                  },
                ]}
              />
              <Callout kind="invariant" title="Why m = 2^(2^t) Instead of Doubling m = 2^t?">
                If you merely doubled <code>m</code> (<code>2, 4, 8, 16, …</code>), the work per round is <code>n log(2^t) = n·t</code>, summing to <code>O(n log² h)</code> — too slow! Squaring <code>m</code> makes <code>log m</code> double (<code>2, 4, 8, …</code>), turning the sum into a geometric series dominated by the final round: <strong>O(n log h)</strong>!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Timothy Chan&apos;s 1996 paper is famously only <strong>two pages long</strong> and works in <em>both</em> 2D and 3D! It achieves optimal <code>O(n log h)</code> time without even knowing <code>h</code> in advance.
              </p>
              <p>
                If you forget how tangent binary search works on a convex mini-hull <code>H_j</code>: every vertex checks its left/right neighbors via <code>orient2d</code>. The tangent vertex is the unique vertex where both adjacent edges bend away on the same side of the ray from <code>p_k</code>.
              </p>
            </>
          ),
        },
        {
          id: 'geom-02-s2-4',
          title: 'Algorithm Selection Check',
          subtitle: 'Pick the right convex hull algorithm for a constrained production workload.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You run Chan’s algorithm using simple doubling m_t = 2^t (instead of squaring m_t = 2^(2^t)) on a point cloud with hull size h. What is the resulting total time complexity?"
              options={[
                { id: 'a', label: 'O(n log h)', detail: 'Only achieved when log(m_t) grows geometrically.' },
                { id: 'b', label: 'O(n log log h)', detail: 'Would beat the Ω(n log h) lower bound!' },
                { id: 'c', label: 'O(n log² h)', detail: 'Summing t = 1..log h of O(n·t) gives O(n log² h).' },
                { id: 'd', label: 'O(n²)', detail: 'Only Jarvis March hits O(n²).' },
              ]}
              correctId="c"
              explanation="With m_t = 2^t, iteration t takes O(n log 2^t) = O(n·t) time. Stopping at t = ⌈log₂ h⌉ yields Σ O(n·t) = O(n · (log h)²) = O(n log² h). Squaring m_t = 2^(2^t) fixes this to O(n log h)."
            />
          ),
          notes: (
            <>
              <p>
                That geometric-series trick is one of the most reusable ideas in algorithm design — you will see it again in exponential search, dynamic rebuilding, and output-sensitive half-space intersections.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
