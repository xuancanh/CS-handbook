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
import { DpTableAndDagLab } from './labs/DpTableAndDagLab';

function BitmaskEncodingSvg() {
  const bits = [
    { bit: 3, val: 1, weight: 8, city: 'City 3 (in)' },
    { bit: 2, val: 0, weight: 4, city: 'City 2 (out)' },
    { bit: 1, val: 1, weight: 2, city: 'City 1 (in)' },
    { bit: 0, val: 1, weight: 1, city: 'City 0 (in)' },
  ];

  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Bitmask encoding showing integer 11 as binary 1011 representing subset of cities 0, 1, and 3, alongside check, add, and toggle bitwise operations"
    >
      <rect x="12" y="8" width="816" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Packing a Subset Into One Integer: mask = 11 (binary 0b1011) = &#123;0, 1, 3&#125;
      </text>

      {/* 4 Bit Cells (MSB -> LSB) */}
      {bits.map((b, idx) => {
        const cx = 36 + idx * 94;
        const on = b.val === 1;
        return (
          <g key={`bm-${b.bit}`}>
            <text x={cx + 41} y="56" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              bit {b.bit} (1&lt;&lt;{b.bit})
            </text>
            <rect
              x={cx}
              y="64"
              width="82"
              height="54"
              rx="8"
              fill={on ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={on ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={on ? 1.8 : 1.3}
            />
            <text x={cx + 41} y="97" textAnchor="middle" fontSize="20" fontWeight="700" fontFamily="var(--font-mono)" fill={on ? 'var(--ok)' : 'var(--text-muted)'}>
              {b.val}
            </text>
            <text x={cx + 41} y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={on ? 'var(--text-secondary)' : 'var(--text-muted)'}>
              {b.city}
            </text>
          </g>
        );
      })}

      <rect x="36" y="149" width="364" height="25" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="218" y="165" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        8 + 0 + 2 + 1 = 11 → direct array index dp[11]
      </text>

      {/* Right panel: Core bitwise ops */}
      <rect x="424" y="48" width="388" height="126" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="442" y="71" fontSize="11" fontWeight="700" fill="var(--text)">
        Four 1-Cycle Bitwise Set Operations
      </text>
      <text x="442" y="96" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Check 2:  mask &amp; (1 &lt;&lt; 2)  → 0 (absent)
      </text>
      <text x="442" y="117" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Add 2:    mask | (1 &lt;&lt; 2)  → 0b1111
      </text>
      <text x="442" y="138" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--warn)">
        Toggle 1: mask ^ (1 &lt;&lt; 1)  → 0b1001
      </text>
      <text x="442" y="159" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        Count:    popcount(mask)   → 3 visited
      </text>
    </svg>
  );
}

function BitmaskTspSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Bitmask Traveling Salesperson Problem DP collapsing multiple city permutations into a single state tuple (mask, last)"
    >
      <defs>
        <marker id="algo3-tsp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo3-tsp-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="816" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Held–Karp Bitmask Dynamic Programming (DP) — Traveling Salesperson Problem (TSP)
      </text>

      {/* Left: Two Permutations */}
      <rect x="28" y="48" width="230" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="143" y="67" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Path A: 0 → 1 → 2 → 3
      </text>
      <text x="143" y="83" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        visited = &#123;0, 1, 2, 3&#125;, last = 3
      </text>

      <rect x="28" y="108" width="230" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="143" y="127" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Path B: 0 → 2 → 1 → 3
      </text>
      <text x="143" y="143" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        visited = &#123;0, 1, 2, 3&#125;, last = 3
      </text>

      <line x1="258" y1="70" x2="328" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-tsp-arr)" />
      <line x1="258" y1="130" x2="328" y2="108" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-tsp-arr)" />

      {/* Center: Collapsed Bitmask State */}
      <rect x="334" y="64" width="212" height="72" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="440" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[0b1111][3]
      </text>
      <text x="440" y="107" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        Only best prefix kept!
      </text>
      <text x="440" y="124" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (n-1)! prefixes → 1 cell
      </text>

      {/* Transition arrow to next city */}
      <line x1="546" y1="100" x2="608" y2="100" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo3-tsp-ok)" />
      <text x="577" y="90" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        +(1&lt;&lt;4)
      </text>

      {/* Right: Next State */}
      <rect x="614" y="64" width="198" height="72" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="713" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[0b11111][4]
      </text>
      <text x="713" y="107" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        + dist[3][4]
      </text>
      <text x="713" y="124" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Total: O(n² · 2ⁿ) time
      </text>

      <text x="420" y="178" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        n = 20 cities: brute-force 20! ≈ 2.4 × 10¹⁸ tours vs. Held–Karp 2²⁰ × 20² ≈ 4.2 × 10⁸ operations
      </text>
    </svg>
  );
}

function ChtEnvelopeSvg() {
  // Coordinate map: x in [0, 5] -> [74, 654]; y in [0, 16] -> [174, 38]
  const mx = (x: number) => 74 + (x / 5) * 580;
  const my = (y: number) => 174 - (y / 16) * 136;

  return (
    <svg
      viewBox="0 0 840 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Convex Hull Trick lower envelope showing redundant line L1 eliminated because x(L0, L2) precedes x(L0, L1)"
    >
      <rect x="12" y="8" width="816" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="29" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Convex Hull Trick (CHT) — Lower Envelope Geometry &amp; Dominance Pruning
      </text>

      {/* Axes */}
      <line x1={mx(0)} y1={my(0)} x2={mx(5)} y2={my(0)} stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1={mx(0)} y1={my(0)} x2={mx(0)} y2={my(16)} stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* L0: -x + 10 */}
      <line x1={mx(0)} y1={my(10)} x2={mx(5)} y2={my(5)} stroke="var(--accent)" strokeWidth="2.1" />
      <text x={mx(5) + 10} y={my(5) + 4} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        L0: m=-1
      </text>

      {/* L1: -2x + 13 (dominated) */}
      <line x1={mx(0)} y1={my(13)} x2={mx(5)} y2={my(3)} stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 4" />
      <text x={mx(5) + 10} y={my(3) + 4} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        L1: m=-2 (popped!)
      </text>

      {/* L2: -3x + 15 */}
      <line x1={mx(0)} y1={my(15)} x2={mx(5)} y2={my(0)} stroke="var(--ok)" strokeWidth="2.3" />
      <text x={mx(5) + 10} y={my(0) + 3} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L2: m=-3
      </text>

      {/* Lower envelope highlight */}
      <polyline
        points={`${mx(0)},${my(10)} ${mx(2.5)},${my(7.5)} ${mx(5)},${my(0)}`}
        fill="none"
        stroke="var(--text)"
        strokeWidth="3.2"
        strokeOpacity="0.26"
      />

      {/* Intersection markers */}
      <circle cx={mx(2.5)} cy={my(7.5)} r="5" fill="var(--ok)" />
      <rect x={mx(2.5) - 66} y={my(7.5) - 32} width="132" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x={mx(2.5)} y={my(7.5) - 18} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x(L0, L2) = 2.5
      </text>

      <circle cx={mx(3)} cy={my(7)} r="4.8" fill="var(--danger)" />
      <rect x={mx(3) + 10} y={my(7) - 10} width="114" height="20" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x={mx(3) + 67} y={my(7) + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        x(L0, L1) = 3.0
      </text>

      <text x="420" y="191" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pop middle line L1 whenever x_intersect(L0, L2) ≤ x_intersect(L0, L1): L1 never hits the lower envelope
      </text>
    </svg>
  );
}

export const stateOptimizationTopic: Topic = {
  id: 'state-space-optimizations-bitmask-cht',
  number: '4.2',
  title: 'Bitmask DP & State-Space Transition Optimizations',
  summary:
    'Encode subset frontiers as bitmasks for Held–Karp TSP and Sum Over Subsets (SOS), then cut quadratic DP transitions down to O(n log n) or O(n) using Divide-and-Conquer DP, Monotone Queues, and the Convex Hull Trick.',
  status: 'ready',
  sections: [
    {
      id: 'bitmask-dp-and-subsets',
      number: '4.2.1',
      title: 'Bitmask Dynamic Programming & Subset Transitions',
      depth: 'mechanism',
      summary:
        'Start by packing sets into integer bitmasks, compress permutation search spaces via (mask, last) states in Held–Karp TSP, enumerate submasks in O(3^n), and compute Sum Over Subsets (SOS) in O(n 2^n).',
      prerequisites: ['Section 4.1.1 (State DAGs & Markov States)'],
      terms: [
        'Bitmask DP',
        'Held–Karp TSP',
        'Submask Enumeration',
        'Sum Over Subsets (SOS) DP',
      ],
      slides: [
        {
          id: 'bitmask-encoding-primer',
          title: 'Bitmask Encoding Primer: Representing a Set as One Integer',
          subtitle: 'Why turning boolean arrays into binary integers lets DP index subsets directly in O(1)',
          tag: 'Primer · Bitmask Basics',
          fragments: 0,
          takeaway:
            'A bitmask uses bit i of an integer (value 1 << i) as an on/off flag for item i, letting DP store subset states in a flat array and update membership in a single CPU cycle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BitmaskEncodingSvg />
              <div className="panel-box">
                <div className="panel-box-title">When to Reach for a Bitmask State</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Whenever a problem requires remembering <em>which subset</em> of a small collection you have already
                  used—typically <MathFormula tex="n \le 20" /> items, cities, or tasks—packing those flags into an
                  integer replaces slow hash sets with a contiguous array of length <MathFormula tex="2^n" />.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 4.1, our DP states were simple numbers like capacity <code>w</code> or string index{' '}
                <code>i</code>. Sometimes, though, the future depends on an exact set of elements already used—for
                example, which cities a delivery truck has visited so far. Storing a hash set inside a DP key works
                conceptually, yet hashing and copying sets inside inner loops destroys performance.
              </p>
              <p>
                A bitmask solves that cleanly by turning each yes/no flag into one binary digit of an integer. Look at{' '}
                <code>mask = 11</code> (<code>0b1011</code>) above: bits 0, 1, and 3 are switched on, so the single
                number 11 represents the set <code>&#123;0, 1, 3&#125;</code> and doubles directly as the array slot{' '}
                <code>dp[11]</code>.
              </p>
              <p>
                Checking membership with <code>mask &amp; (1 &lt;&lt; i)</code>, inserting with <code>|</code>, and
                toggling with <code>^</code> each finish in one CPU instruction. Now let us apply this representation
                to turn an impossible factorial tour search into the Held–Karp algorithm.
              </p>
            </>
          ),
          terms: ['Bitmask DP'],
        },
        {
          id: 'bitmask-tsp-held-karp',
          title: 'Bitmask DP: Held–Karp Traveling Salesperson Problem (TSP)',
          subtitle: 'Collapsing n! permutations into O(n · 2ⁿ) states by recording only the visited set and endpoint',
          tag: 'Mechanism · Subset States',
          fragments: 2,
          takeaway:
            'Held–Karp TSP compresses n! tours into (mask, last) states of size n · 2ⁿ because future edge choices depend only on which cities remain unvisited and where the prefix ends.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitmaskTspSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Bitwise Set Operations in 1 Cycle</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Represent subset <MathFormula tex="S \subseteq \{0,\dots,n-1\}" /> as an{' '}
                      <code>n</code>-bit integer <code>mask</code>. Membership is <code>(mask &gt;&gt; v) &amp; 1</code>;
                      insertion is <code>mask | (1 &lt;&lt; v)</code>; subset enumeration loops{' '}
                      <code>for (s = mask; s; s = (s - 1) &amp; mask)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Why Submask Enumeration Costs O(3ⁿ)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Across all <MathFormula tex="2^n" /> masks, enumerating every submask <MathFormula tex="S' \subseteq S" />{' '}
                      assigns each element <MathFormula tex="i" /> one of 3 roles (outside <MathFormula tex="S" />, in{' '}
                      <MathFormula tex="S \setminus S'" />, or in <MathFormula tex="S'" />), giving{' '}
                      <MathFormula tex="\sum_{k=0}^n \binom{n}{k} 2^k = 3^n" /> total steps.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a salesperson must visit <MathFormula tex="n = 20" /> cities once each and return home. Brute
                force tries every ordering—nearly <MathFormula tex="2.4 \times 10^{18}" /> tours. Held &amp; Karp
                (1962) and Bellman (1962) noticed that two prefixes visiting the exact same set of cities and ending at
                the exact same city face identical remaining choices.
              </p>
              <p>
                Follow the merge in the diagram above: whether you drove <code>0 → 1 → 2 → 3</code> or{' '}
                <code>0 → 2 → 1 → 3</code>, both collapse into <code>dp[0b1111][3]</code>, keeping only the shorter
                prefix distance. From there, adding city 4 simply transitions to <code>dp[0b11111][4]</code>.
              </p>
              <p>
                Even though <MathFormula tex="O(n^2 \cdot 2^n)" /> is still exponential, it shrinks twenty cities from
                centuries of compute down to roughly 400 million simple operations—well within a second in compiled
                code. Next, we implement Held–Karp alongside Sum Over Subsets (SOS) DP, which beats naive{' '}
                <MathFormula tex="O(3^n)" /> submask loops.
              </p>
              <Callout kind="invariant" title="Natural Topological Order of Bitmasks">
                Because adding a vertex via <code>mask | (1 &lt;&lt; v)</code> strictly increases the integer value
                of <code>mask</code>, iterating <code>mask = 1 .. (1 &lt;&lt; n) - 1</code> automatically visits every
                state in valid topological order!
              </Callout>
            </>
          ),
          terms: ['Bitmask DP', 'Held–Karp TSP', 'Submask Enumeration'],
          references: [
            {
              label: 'A Dynamic Programming Approach to Sequencing Problems',
              authors: 'Held, M. & Karp, R. M.',
              venue: 'Journal of the Society for Industrial and Applied Mathematics, 10(1), pp. 196–210',
              year: 1962,
            },
            {
              label: 'Dynamic Programming Treatment of the Travelling Salesman Problem',
              authors: 'Bellman, R.',
              venue: 'Journal of the ACM, 9(1), pp. 61–63',
              year: 1962,
            },
          ],
        },
        {
          id: 'bitmask-code-walkthrough',
          title: 'Held–Karp TSP & Sum Over Subsets (SOS) DP Implementation',
          subtitle: 'Replacing O(3ⁿ) subset loops with O(n · 2ⁿ) bit-by-bit hypercube prefix sums',
          tag: 'Mechanism · Bitmask Patterns',
          fragments: 0,
          takeaway:
            'Sum Over Subsets (SOS) DP accumulates f(submask) across all subsets by processing one bit dimension at a time in O(n · 2ⁿ), beating naive O(3ⁿ) submask enumeration.',
          visual: (
            <CodeWalkthrough
              title="Held–Karp TSP & Sum Over Subsets (SOS) DP in Rust"
              filename="bitmask_dp.rs"
              language="rust"
              code={`pub fn held_karp_tsp(n: usize, dist: &[Vec<i64>]) -> i64 {
    let inf = i64::MAX / 4;
    let mut dp = vec![vec![inf; n]; 1 << n];
    dp[1][0] = 0; // Start at city 0 with mask = 0b0001
    for mask in 1..(1usize << n) {
        for u in 0..n {
            if (mask & (1 << u)) == 0 || dp[mask][u] >= inf { continue; }
            for v in 0..n {
                if (mask & (1 << v)) == 0 {
                    let next = mask | (1 << v);
                    dp[next][v] = dp[next][v].min(dp[mask][u] + dist[u][v]);
                }
            }
        }
    }
    (1..n).map(|u| dp[(1 << n) - 1][u] + dist[u][0]).min().unwrap_or(inf)
}

pub fn sos_dp(n: usize, f: &mut [i64]) { // f[mask] -> sum_{sub ⊆ mask} f[sub]
    for bit in 0..n {
        for mask in 0..(1usize << n) {
            if (mask & (1 << bit)) != 0 {
                f[mask] += f[mask ^ (1 << bit)];
            }
        }
    }
}`}
              steps={[
                {
                  title: '1. Base State dp[1][0] = 0',
                  lines: [3, 4],
                  tag: 'Held–Karp Setup',
                  explanation:
                    'Fix city 0 as tour origin (breaking cyclic rotation symmetry). State dp[mask][u] stores minimum cost visiting subset mask and ending at u.',
                },
                {
                  title: '2. Push Transition Along Unvisited City v',
                  lines: [5, 8, 9, 10, 11],
                  tag: 'O(n² · 2ⁿ) Loop',
                  explanation:
                    'Iterate masks in increasing integer order. For every visited u and unvisited v, relax dp[mask | (1 << v)][v]. Finish by closing the tour back to city 0.',
                },
                {
                  title: '3. Sum Over Subsets (SOS) Bit-by-Bit',
                  lines: [19, 20, 21, 22, 23, 24],
                  tag: 'O(n · 2ⁿ) vs O(3ⁿ)',
                  explanation:
                    'Instead of iterating all submasks in O(3ⁿ), SOS DP sweeps bit = 0..n-1: if bit is set in mask, add f[mask ^ (1 << bit)] once—folding an n-dimensional boolean hypercube cleanly.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <code>held_karp_tsp</code> pins the starting city to 0 via <code>dp[1][0] = 0</code>.
                Because a closed tour can start anywhere, fixing the origin avoids counting the same loop{' '}
                <code>n</code> separate times. Every transition pushes outward to an unvisited city <code>v</code>, and
                the final line closes each full-mask path back to city 0.
              </p>
              <p>
                Below it sits Sum Over Subsets (SOS) DP, which behaves like prefix sums over an <code>n</code>-dimensional
                cube. Trace <code>mask = 0b101</code> in your head: when <code>bit = 0</code> runs,{' '}
                <code>f[0b101]</code> absorbs <code>f[0b100]</code>. Later, when <code>bit = 2</code> runs,{' '}
                <code>f[0b001]</code> already holds <code>f[0b001] + f[0b000]</code>, so adding it once delivers all
                four submasks with zero double-counting!
              </p>
              <p>
                That drops subset aggregation from <MathFormula tex="O(3^n)" /> to <MathFormula tex="O(n \cdot 2^n)" />
                —turning <code>n = 20</code> from 3.5 billion steps into 20 million.
              </p>
              <Callout kind="production" title="Memory Layout for Bitmask DP">
                Store <code>dp[mask][u]</code> with <code>u</code> as the inner dimension (row-major by{' '}
                <code>mask</code>) when pushing transitions from a fixed <code>(mask, u)</code>, or invert dimensions
                when vectorizing across masks.
              </Callout>
            </>
          ),
          terms: ['Sum Over Subsets (SOS) DP', 'Held–Karp TSP'],
        },
      ],
    },
    {
      id: 'state-space-optimizations-internals',
      number: '4.2.2',
      title: 'Divide-and-Conquer DP, Monotone Queues & Convex Hull Trick',
      depth: 'internals',
      summary:
        'Exploit Quadrangle Inequality monotonicity, sliding-window monotonic deques, and lower-envelope line geometry to drop O(kn²) or O(n²) DP recurrences to O(kn log n) and O(n).',
      prerequisites: [
        'Section 4.1.1 (DAG Transitions)',
        'Section 4.1.2 (2D Table Recurrences)',
      ],
      terms: [
        'Divide-and-Conquer (D&C) DP',
        'Quadrangle Inequality',
        'Monotone-Queue DP',
        'Convex Hull Trick (CHT)',
        'Li Chao Tree',
      ],
      slides: [
        {
          id: 'dnc-dp-quadrangle-inequality',
          title: 'Divide-and-Conquer (D&C) DP: Monotone Split Points',
          subtitle: 'Shrinking layered partition DP from O(k n²) to O(k n log n) when optimal split indices are monotonic',
          tag: 'Internals · Split Monotonicity',
          fragments: 0,
          takeaway:
            'Whenever optimal split points satisfy opt[k][j] ≤ opt[k][j+1] (implied by the Quadrangle Inequality), solving the midpoint j_mid first bounds both halves to O(n log n) per layer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Plain-English Intuition: Why Optimal Splits Never Move Backward</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Imagine splitting a sorted list into <code>k</code> contiguous groups so each group stays balanced
                  (e.g., minimizing squared group error). As you extend the right endpoint <code>j</code> rightward,
                  the best cut point <code>opt[k][j]</code> can stay put or slide <strong>right</strong>—it never
                  jumps left. The <strong>Quadrangle Inequality</strong> formalizes that rule: nested pairs{' '}
                  <code>(a, d)</code> and <code>(b, c)</code> cost at least as much as crossing pairs{' '}
                  <code>(a, c)</code> and <code>(b, d)</code>.
                </p>
              </div>
              <Derivation
                title="Divide-and-Conquer (D&C) DP Recurrence & Monotonicity Proof"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Layered Partition Recurrence',
                    tex: '\\mathrm{dp}[k][j] = \\min_{0 \\le i < j} \\Bigl( \\mathrm{dp}[k-1][i] + C(i, j) \\Bigr), \\quad \\mathrm{opt}[k][j] = \\arg\\min_i',
                    note: 'Direct evaluation tries O(n) predecessors i for each of n targets j, taking O(k n²) across k layers.',
                  },
                  {
                    label: '2. Quadrangle Inequality (Monge Condition) ⇒ Monotone opt',
                    tex: 'C(a, c) + C(b, d) \\le C(a, d) + C(b, c) \\;(\\forall a \\le b \\le c \\le d) \\implies \\mathrm{opt}[k][j] \\le \\mathrm{opt}[k][j+1]',
                    note: 'Submodular/convex costs (e.g., squared prefix sums, pairwise distance costs) ensure optimal split points never move backward as j increases.',
                  },
                  {
                    label: '3. Divide-and-Conquer Recursion Over [L, R] with Search Window [optL, optR]',
                    tex: 'T_{\\text{layer}}(n) = O(n) + T_{\\text{left}}\\bigl([L, \\text{mid}-1], [\\text{opt}_L, \\text{opt}_{\\text{mid}}]\\bigr) + T_{\\text{right}}\\bigl([\\text{mid}+1, R], [\\text{opt}_{\\text{mid}}, \\text{opt}_R]\\bigr) = O(n \\log n)',
                    note: 'Across each recursion depth (at most log₂ n levels), the split-point intervals [optL, optMid] and [optMid, optR] partition [0, n], summing to O(n) work per level!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Many partitioning problems fit the exact shape in Step 1: divide an array of length <code>n</code> into{' '}
                <code>k</code> contiguous segments with minimum total cost. Trying every possible previous cut point{' '}
                <code>i</code> for every endpoint <code>j</code> takes <MathFormula tex="O(kn^2)" /> time, which stalls
                as soon as <code>n</code> passes a few thousand.
              </p>
              <p>
                Frances Yao (1980) proved that when the cost function obeys the Quadrangle Inequality in Step 2, the
                winning cut point <code>opt[k][j]</code> moves monotonically rightward with <code>j</code>. So we solve
                the middle endpoint <code>mid</code> first, find <code>optMid</code>, and immediately restrict the left
                half to cuts up to <code>optMid</code> and the right half to cuts starting at <code>optMid</code>.
              </p>
              <p>
                Because those narrowed search windows partition <code>[0, n]</code> cleanly at every recursion depth,
                each of the <MathFormula tex="\log_2 n" /> levels spends only <MathFormula tex="O(n)" /> work—even when
                you maintain a sliding two-pointer cost counter! Next, we look at an even faster{' '}
                <MathFormula tex="O(n)" /> optimization when dependencies stay inside a sliding window.
              </p>
              <Callout kind="pitfall" title="Verify Monotonicity Before Using D&C DP">
                If <code>opt[k][j]</code> ever decreases as <code>j</code> grows, restricting the search to{' '}
                <code>[optL, optMid]</code> silently misses the true optimum. Always test on small brute-force inputs!
              </Callout>
            </>
          ),
          terms: ['Divide-and-Conquer (D&C) DP', 'Quadrangle Inequality'],
          references: [
            {
              label: 'Efficient Dynamic Programming Using Quadrangle Inequalities',
              authors: 'Yao, F. F.',
              venue: 'Proceedings of the 12th Annual ACM Symposium on Theory of Computing (STOC), pp. 429–435',
              year: 1980,
            },
            {
              label: 'Optimum Binary Search Trees',
              authors: 'Knuth, D. E.',
              venue: 'Acta Informatica, 1(1), pp. 14–25',
              year: 1971,
            },
          ],
        },
        {
          id: 'monotone-queue-sliding-dp',
          title: 'Monotone-Queue Sliding-Window DP: O(n W) → O(n)',
          subtitle: 'Amortized O(1) transition selection using a double-ended queue when dependency windows slide forward',
          tag: 'Internals · Amortized O(1)',
          fragments: 0,
          takeaway:
            'Whenever dp[i] maximizes (or minimizes) over a fixed-width sliding window [i - W, i - 1] of decoupled predecessor values, a monotonic deque computes all n transitions in O(n) total time.',
          visual: (
            <CodeWalkthrough
              title="Sliding-Window Maximum DP via Monotonic Deque in O(n)"
              filename="monotone_queue_dp.py"
              language="python"
              code={`from collections import deque

def max_jump_dp(score: list[int], W: int) -> list[int]:
    n = len(score)
    dp = [0] * n
    dp[0] = score[0]
    dq: deque[int] = deque([0])  # Indices in strictly decreasing dp[] order

    for i in range(1, n):
        # 1. Evict indices outside the sliding window [i - W, i - 1]
        while dq and dq[0] < i - W:
            dq.popleft()

        # 2. Front of deque holds the window maximum in O(1)
        dp[i] = dp[dq[0]] + score[i]

        # 3. Maintain decreasing invariant: drop dominated tails
        while dq and dp[dq[-1]] <= dp[i]:
            dq.pop()
        dq.append(i)

    return dp`}
              steps={[
                {
                  title: '1. Deque Stores Candidate Indices in Monotonic Order',
                  lines: [7],
                  tag: 'Invariant',
                  explanation:
                    'dq holds indices j in increasing index order AND strictly decreasing dp[j] value order, so dq[0] is always the best valid predecessor.',
                },
                {
                  title: '2. Expire Out-of-Window Front Indices',
                  lines: [11, 12],
                  tag: 'Window Bound',
                  explanation:
                    'Any index j < i - W can never be used by i or any future state i′ > i, so popleft() discards stale fronts permanently.',
                },
                {
                  title: '3. O(1) Transition + Evict Dominated Tails',
                  lines: [15, 18, 19, 20],
                  tag: 'O(n) Amortized',
                  explanation:
                    'Because i is newer (expires later) than any tail k with dp[k] <= dp[i], k can never beat i for any future query—so popping k charges at most 1 push + 1 pop per index!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Suppose you can jump forward between 1 and <MathFormula tex="W" /> steps along an array, collecting{' '}
                <code>score[i]</code> on each landing. Naively scanning the previous <MathFormula tex="W" /> slots at
                every index wastes <MathFormula tex="O(nW)" /> work because adjacent windows overlap almost completely.
              </p>
              <p>
                A double-ended queue eliminates every redundant check with one common-sense rule: any older index{' '}
                <code>k</code> whose score is no better than a newer index <code>i</code> is permanently dead. It
                scores worse today and expires sooner tomorrow! Lines 11–12 evict indices that fell off the left edge
                of the window, while lines 18–19 pop dominated tails before appending <code>i</code>.
              </p>
              <p>
                Because every index enters the deque once and leaves at most once, the entire loop finishes in{' '}
                <MathFormula tex="O(n)" /> amortized time regardless of <MathFormula tex="W" />. The exact same trick
                accelerates Bounded Knapsack: group capacities by remainder <MathFormula tex="w \bmod wt[i]" />, peel
                off the linear offset, and slide a window of width <MathFormula tex="c_i" /> in{' '}
                <MathFormula tex="O(nW)" /> total.
              </p>
            </>
          ),
          terms: ['Monotone-Queue DP'],
        },
        {
          id: 'convex-hull-trick-cht',
          title: 'Convex Hull Trick (CHT): Linear Transitions as Lower-Envelope Lines',
          subtitle: 'Transforming cross-term recurrences dp[i] = min_j(m_j · x_i + b_j) + c_i into geometric line queries',
          tag: 'Internals · Geometric DP',
          fragments: 2,
          takeaway:
            'When a DP recurrence separates into m_j · x_i + b_j, each prior state j defines a line; maintaining the lower convex envelope reduces O(n²) transitions to O(n) or O(n log n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Slope-Intercept Intuition: Every Prior State Is a Straight Line</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  Suppose cost multiplies a trait of state <code>j</code> by a trait of state <code>i</code> (a cross
                  term like <code>m_j · x_i</code>). Think of each prior state <code>j</code> as drawing a line{' '}
                  <MathFormula tex="y = m_j x + b_j" /> on a sheet of graph paper. Computing <code>dp[i]</code> simply
                  asks: <em>which line sits lowest above vertical position</em> <MathFormula tex="x = x_i" />?
                </p>
              </div>
              <ChtEnvelopeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Algebraic Line Form &amp; Pop Condition</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Rewrite <MathFormula tex="\mathrm{dp}[i] = \min_{j &lt; i}(\mathrm{dp}[j] + a_j b_i) + c_i" /> as{' '}
                      <MathFormula tex="m_j x_i + b_j" /> with slope <MathFormula tex="m_j = a_j" /> and intercept{' '}
                      <MathFormula tex="b_j = \mathrm{dp}[j]" />. Given decreasing slopes{' '}
                      <MathFormula tex="m_0 &gt; m_1 &gt; m_2" />, pop <MathFormula tex="L_1" /> whenever{' '}
                      <MathFormula tex="x_{\text{int}}(L_0, L_2) \le x_{\text{int}}(L_0, L_1)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Deque O(n) vs. Li Chao Tree O(n log X)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If both slopes <MathFormula tex="m_j" /> and queries <MathFormula tex="x_i" /> are monotonic,
                      a deque answers queries in <strong>O(n) total</strong> (advancing the front pointer once). If
                      slopes or queries arrive in arbitrary order, a <strong>Li Chao Segment Tree</strong> maintains the
                      envelope in <MathFormula tex="O(\log X)" /> per operation with zero float division!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A monotone queue breaks the moment a transition couples <code>i</code> and <code>j</code> through a
                product <MathFormula tex="m_j \cdot x_i" />, because which predecessor wins now depends on the query
                coordinate <MathFormula tex="x_i" />. Plotting each candidate state as a straight line restores instant
                clarity: we only ever care about the lowest visible segments—the lower envelope.
              </p>
              <p>
                Trace the three lines drawn above. Initially <code>L0</code> beats <code>L1</code> until they cross at{' '}
                <code>x = 3.0</code>. When steeper line <code>L2</code> arrives, it overtakes <code>L0</code> earlier at{' '}
                <code>x = 2.5</code>. Because <code>L2</code> plunges beneath <code>L1</code> before <code>L1</code>
                ever gets a turn, <code>L1</code> hovers strictly above the envelope everywhere and is popped for good.
              </p>
              <p>
                Be careful with division precision when testing that crossover in code. Cross-multiplying{' '}
                <code>(b2 - b0) * (m0 - m1) &lt;= (b1 - b0) * (m0 - m2)</code> removes floating-point rounding bugs,
                though large coordinates can overflow 64-bit signed integers—use <code>__int128</code> or{' '}
                <code>long double</code> in production implementations.
              </p>
              <Callout kind="research" title="Concave 1D DP & CHT Lineage">
                Galil &amp; Park (1989) unified linear-time concave 1D DP envelopes via amortized queue pruning—the
                exact geometric foundation behind modern competitive and compiler scheduling CHT hulls.
              </Callout>
            </>
          ),
          terms: ['Convex Hull Trick (CHT)', 'Li Chao Tree'],
          references: [
            {
              label: 'A Linear-Time Algorithm for Concave One-Dimensional Dynamic Programming',
              authors: 'Galil, Z. & Park, K.',
              venue: 'Information Processing Letters, 33(6), pp. 309–311',
              year: 1989,
            },
          ],
        },
        {
          id: 'dp-check-opt-selection',
          title: 'Diagnostic Check: Selecting the Right DP Optimization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Monotone-Queue DP requires decoupled sliding-window costs; cross-term linear costs (m_j · x_i) break sliding windows and require Convex Hull Trick or Divide-and-Conquer DP.',
          visual: (
            <CheckQuestion
              scenario="You have recurrence dp[i] = min_{0 <= j < i} (dp[j] + (pos[i] - pos[j]) * weight[j]) + C, where pos[] is strictly increasing and weight[] is strictly decreasing."
              prompt="Why does a plain Monotone Queue fail here, and which optimization reduces this O(n²) DP to O(n)?"
              options={[
                {
                  id: 'a',
                  label: 'Deque fails on min queries; Hirschberg shrinks it to O(n)',
                  detail: 'Halving the pos[] array drops quadratic terms to linear space.',
                },
                {
                  id: 'b',
                  label: 'Deque works if sorted; Bitmask DP reduces states to O(n)',
                  detail: 'Encoding weight[j] in a bitmask tracks only active prefixes.',
                },
                {
                  id: 'c',
                  label: 'Cross term pos[i]·weight[j] couples i and j; CHT gives O(n)',
                  detail: 'Slopes -weight[j] and queries pos[i] are both monotonic for a deque.',
                },
                {
                  id: 'd',
                  label: 'Window width varies by j; 1D reverse Knapsack gives O(n)',
                  detail: 'Iterating i downward prevents reusing earlier pos[j] values.',
                },
              ]}
              correctId="c"
              explanation="Expanding (pos[i] - pos[j]) * weight[j] gives (-weight[j]) * pos[i] + (dp[j] + pos[j] * weight[j]). Because pos[i] * weight[j] couples i and j, whether j1 beats j2 depends on pos[i]—a plain Monotone Queue cannot discard dominated indices without knowing x = pos[i]. With monotonic slopes -weight[j] and monotonic queries pos[i], Convex Hull Trick (CHT) via a deque solves it in O(n)."
            />
          ),
          notes: (
            <p>
              Expand the parentheses in the recurrence and separate every term depending only on <code>j</code>, only
              on <code>i</code>, or on both together. Notice how both arrays are already strictly sorted—that tells you
              whether slopes and queries arrive monotonically.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dp-sota-lab-and-production',
      number: '4.2.3',
      title: 'Complexity Trade-Offs, Production Engines & Interactive Lab',
      depth: 'sota',
      summary:
        'Compare asymptotic speedups quantitatively, explore how git diff and SIMD bioinformatics aligners apply DP in production, verify traces in the Step-0 POE Lab, and test CHT/D&C edge cases.',
      prerequisites: [
        'Section 4.2.1 (Bitmask DP)',
        'Section 4.2.2 (D&C DP, Monotone Queue, Convex Hull Trick)',
      ],
      terms: [
        "Myers' O(ND) Diff",
        'SIMD Striped Alignment',
      ],
      slides: [
        {
          id: 'dp-sota-production-engines',
          title: 'Asymptotic Landscape & Production DP Engines',
          subtitle: 'How state reductions, Myers O(ND) diff, and Single Instruction, Multiple Data (SIMD) vectorization scale DP',
          tag: 'SOTA · Production & Scale',
          fragments: 0,
          takeaway:
            'State-space optimizations cut N=4,000 DP workloads by 300×–10,000×, while production tools like git diff (Myers O(ND)) and SIMD aligners prune unreachable or redundant DP cells.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Transition Operations for N = 4,000 States (k = 20 Layers / W = 1,000 Window)"
                defaultScale="log"
                footnote="Log₁₀ scale shows orders of magnitude saved when transitioning from naive O(kn²) or O(nW) to Divide-and-Conquer DP, Monotone Queue, and Convex Hull Trick (CHT)."
                items={[
                  {
                    label: 'Naive k=20 Partition DP',
                    sublabel: 'O(k · n²) = 20 × 4,000²',
                    value: 320000000,
                    displayValue: '3.2 × 10⁸ ops',
                    tone: 'danger',
                  },
                  {
                    label: 'Divide-and-Conquer (D&C) DP',
                    sublabel: 'O(k · n log₂ n) ≈ 20 × 4,000 × 12',
                    value: 960000,
                    displayValue: '9.6 × 10⁵ ops',
                    tone: 'accent',
                  },
                  {
                    label: '1-Layer Naive Sliding / CHT',
                    sublabel: 'O(n²) = 4,000²',
                    value: 16000000,
                    displayValue: '1.6 × 10⁷ ops',
                    tone: 'warn',
                  },
                  {
                    label: 'Li Chao Tree (Arbitrary Order)',
                    sublabel: 'O(n log₂ X), X = 10⁶',
                    value: 80000,
                    displayValue: '8.0 × 10⁴ ops',
                    tone: 'teal',
                  },
                  {
                    label: 'Monotone Queue / CHT Deque',
                    sublabel: 'O(n) amortized (~2 ops/state)',
                    value: 8000,
                    displayValue: '8.0 × 10³ ops',
                    tone: 'ok',
                  },
                ]}
              />
              <Callout kind="production" title="Real-World DP: git diff (Myers) & SIMD Sequence Aligners">
                <code>git diff</code> runs Eugene Myers’ (1986) <strong>O(ND) difference algorithm</strong>, exploring
                Edit Graph diagonals greedily by edit count <code>D</code> (linear-time when files mostly match, paired
                with Hirschberg-style midpoint splits for linear memory). In genomics, high-throughput aligners evaluate
                striped <strong>Single Instruction, Multiple Data (SIMD)</strong> cells across 16–64 table entries per
                CPU cycle.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause to read the logarithmic scale above—every grid jump multiplies work by ten. For{' '}
                <code>N = 4,000</code>, naive 20-layer partition DP burns 320 million transitions, whereas Divide-and-Conquer
                DP drops below one million immediately. For a single sliding or linear layer, a Monotone Queue or CHT
                deque collapses 16 million operations down to roughly 8,000—a two-thousand-fold win on identical input!
              </p>
              <p>
                In real systems code, asymptotic curves share the stage with memory locality. A flat{' '}
                <MathFormula tex="O(n \log X)" /> Li Chao array that streams sequentially through L1 cache often beats
                a pointer-heavy dynamic tree or memoized hash map whose lower big-O hides cache misses on every lookup.
              </p>
              <p>
                Production engines combine algorithmic pruning with hardware layout. Tools like <code>git diff</code>{' '}
                exploit tiny edit counts via Myers’ <MathFormula tex="O(ND)" /> search and Hirschberg midpoint splits,
                while genomic aligners pack dozens of DP cells inside SIMD vector registers to evaluate whole diagonals
                in parallel.
              </p>
            </>
          ),
          terms: ["Myers' O(ND) Diff", 'SIMD Striped Alignment'],
          references: [
            {
              label: 'An O(ND) Difference Algorithm and Its Variations',
              authors: 'Myers, E. W.',
              venue: 'Algorithmica, 1(1–4), pp. 251–266',
              year: 1986,
            },
          ],
        },
        {
          id: 'dp-interactive-lab',
          title: 'Interactive Lab: DP Table, State DAG & Convex Hull Envelope',
          subtitle: 'Predict → Observe → Explain across 0/1 Knapsack, Edit Distance, Longest DAG Paths, and CHT Line Pruning',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Every DP optimization preserves the exact DAG optimum: reverse 1D loops guard against self-reads, edit grids follow topological diagonals, and CHT prunes lines hidden above the lower envelope.',
          visual: <DpTableAndDagLab />,
          notes: (
            <p>
              Work through all four presets starting from Step 0. First pick a prediction before advancing. In Preset 1,
              toggle between reverse and forward loops to watch whether <code>dp[6]</code> reads old or overwritten{' '}
              <code>dp[3]</code>. Then step through Preset 2’s Edit Distance grid, Preset 3’s topological DAG where
              greedy fails, and Preset 4’s CHT hull where <code>L1</code> drops off the lower envelope.
            </p>
          ),
        },
        {
          id: 'dp-check-cht-and-dnc',
          title: 'Diagnostic Check: Convex Hull Trick Dominance & D&C DP',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.3',
          fragments: 0,
          takeaway:
            'CHT pops middle line L1 when x_int(L0, L2) ≤ x_int(L0, L1), and switching from monotonic queries to arbitrary query x_i replaces the O(n) deque with binary search or a Li Chao Tree.',
          visual: (
            <CheckQuestion
              scenario="You insert lines with strictly decreasing slopes into a lower-envelope Convex Hull Trick (CHT) hull [L0, L1, L2], and later discover query points x_i arrive in RANDOM (non-monotonic) order."
              prompt="When is L1 popped during insertion, and how must querying adapt for random x_i?"
              options={[
                {
                  id: 'a',
                  label: 'Pop L1 if x(L0, L2) > x(L0, L1); use an O(1) front-popping deque',
                  detail: 'Random queries still scan the hull front-to-back in linear time.',
                },
                {
                  id: 'b',
                  label: 'Pop L1 if b1 < b2; replace the hull with 1D reverse Knapsack',
                  detail: 'Sorting intercepts preserves lower-envelope queries without intersections.',
                },
                {
                  id: 'c',
                  label: 'Pop L1 if m1 < m0; run Hirschberg midpoint splitting on lines',
                  detail: 'Halving slope arrays recovers exact envelope hits in O(1) space.',
                },
                {
                  id: 'd',
                  label: 'Pop L1 if x(L0, L2) <= x(L0, L1); use binary search or Li Chao Tree',
                  detail: 'Front-popping fails on random queries, so search hull intersections in O(log n).',
                },
              ]}
              correctId="d"
              explanation="With decreasing slopes, L1 is dominated whenever L2 overtakes L0 at or before L1 overtakes L0, i.e. x(L0, L2) <= x(L0, L1). When queries x_i are non-monotonic, popping from the front of the deque would discard lines needed by future smaller x_i—so you binary-search the hull's sorted intersections in O(log n) or use a Li Chao Segment Tree in O(log X)."
            />
          ),
          notes: (
            <p>
              Picture the three lines crossing as you move left to right along the x-axis: for the middle line to
              survive, it must spend some interval strictly below both neighbors. Then ask what happens if a future
              query jumps back leftward after you already discarded an early front line.
            </p>
          ),
        },
      ],
    },
  ],
};
