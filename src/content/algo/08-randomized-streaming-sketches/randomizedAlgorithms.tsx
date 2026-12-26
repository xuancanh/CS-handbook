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

function LasVegasVsMonteCarloSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Las Vegas algorithms (ZPP: always exact output, random runtime) versus Monte Carlo algorithms (RP and BPP: deterministic runtime budget, bounded error probability)"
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
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Randomized Algorithm Taxonomy: Correctness Guarantee vs. Runtime Budget
      </text>

      {/* Left card: Las Vegas (ZPP) */}
      <rect
        x="24"
        y="46"
        width="388"
        height="150"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="40" y="69" fontSize="12" fontWeight="700" fill="var(--ok)">
        Las Vegas — Zero-Error Probabilistic Polynomial (ZPP)
      </text>
      <rect x="40" y="79" width="356" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="218" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Pr[Output == Exact] = 1   |   Runtime T = Random
      </text>
      <text x="40" y="124" fontSize="10.2" fill="var(--text-secondary)">
        Never returns a wrong answer; randomness only shapes execution
      </text>
      <text x="40" y="142" fontSize="10.2" fill="var(--text-secondary)">
        duration, bounded in expectation E[T] (e.g., Quickselect).
      </text>
      <text x="40" y="164" fontSize="9.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Markov truncation at t = c * E[T] converts ZPP -&gt; Monte Carlo!
      </text>

      {/* Right card: Monte Carlo (RP / BPP) */}
      <rect
        x="428"
        y="46"
        width="388"
        height="150"
        rx="8"
        fill="var(--accent-soft)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="444" y="69" fontSize="12" fontWeight="700" fill="var(--accent)">
        Monte Carlo — Randomized / Bounded-Error (RP / BPP)
      </text>
      <rect x="444" y="79" width="356" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="622" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Runtime T &lt;= Fixed Budget   |   Pr[Error] &lt;= delta
      </text>
      <text x="444" y="124" fontSize="10.2" fill="var(--text-secondary)">
        Strict worst-case time bound, trading small failure probability:
      </text>
      <text x="444" y="142" fontSize="10.2" fill="var(--text-secondary)">
        one-sided RP (Karger Min-Cut) or two-sided BPP (sketches).
      </text>
      <text x="444" y="164" fontSize="9.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Independent trials amplify failure exponentially fast: delta^k
      </text>
    </svg>
  );
}

function KargerContractionSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Karger random edge contraction merging vertices u and v into supernode uv while deleting self-loops and preserving parallel edges"
    >
      <defs>
        <marker id="algo08-karger-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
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
        Edge Contraction Primitive: Contract(u, v) -&gt; Supernode uv (Delete Self-Loops, Keep Multi-Edges)
      </text>

      {/* Left panel: Before */}
      <rect x="24" y="46" width="356" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="40" y="66" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Before: Pick uniform edge (u, v)
      </text>

      <line x1="100" y1="126" x2="180" y2="92" stroke="var(--warn)" strokeWidth="2.8" />
      <line x1="100" y1="126" x2="180" y2="162" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="180" y1="92" x2="290" y2="126" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="180" y1="162" x2="290" y2="126" stroke="var(--border-strong)" strokeWidth="1.8" />

      <rect x="92" y="74" width="64" height="16" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="124" y="85" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        pick (u,v)
      </text>

      {[
        { lbl: 'u', x: 100, y: 126, tone: 'warn' },
        { lbl: 'v', x: 180, y: 92, tone: 'warn' },
        { lbl: 'w', x: 180, y: 162, tone: 'accent' },
        { lbl: 'z', x: 290, y: 126, tone: 'purple' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle cx={n.x} cy={n.y} r="18" fill={`var(--${n.tone}-soft)`} stroke={`var(--${n.tone})`} strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      {/* Arrow */}
      <line x1="392" y1="120" x2="444" y2="120" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#algo08-karger-arrow)" />
      <text x="418" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        merge
      </text>

      {/* Right panel: After */}
      <rect x="456" y="46" width="360" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="472" y="66" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        After: |V| drops by 1; parallel edges kept
      </text>

      <line x1="536" y1="106" x2="620" y2="162" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="536" y1="106" x2="736" y2="126" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="620" y1="162" x2="736" y2="126" stroke="var(--border-strong)" strokeWidth="1.8" />

      {[
        { lbl: 'uv', x: 536, y: 106, tone: 'ok' },
        { lbl: 'w', x: 620, y: 162, tone: 'accent' },
        { lbl: 'z', x: 736, y: 126, tone: 'purple' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle cx={n.x} cy={n.y} r="20" fill={`var(--${n.tone}-soft)`} stroke={`var(--${n.tone})`} strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}
      <text x="472" y="184" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every remaining cut in G&#39; corresponds bijectively to a cut in G!
      </text>
    </svg>
  );
}

const QUICKSELECT_CODE = `import random

def quickselect(arr, lo, hi, k):
    # Return k-th smallest element in arr[lo..hi] (3-way DNF)
    while lo < hi:
        pivot = arr[random.randint(lo, hi)]
        lt, i, gt = lo, lo, hi
        while i <= gt:
            if arr[i] < pivot:
                arr[lt], arr[i] = arr[i], arr[lt]
                lt += 1; i += 1
            elif arr[i] > pivot:
                arr[i], arr[gt] = arr[gt], arr[i]
                gt -= 1
            else:
                i += 1
        if k < lt:
            hi = lt - 1
        elif k > gt:
            lo = gt + 1
        else:
            return arr[k]
    return arr[lo]`;

export const randomizedAlgorithmsTopic: Topic = {
  id: 'randomized-las-vegas-monte-carlo',
  number: '9.1',
  title: 'Las Vegas, Monte Carlo, Quickselect & Karger Min-Cut',
  summary:
    'Formalize randomized complexity (ZPP, RP, BPP), amplify failure bounds exponentially, prove O(n) expected time for Randomized Quickselect, and derive Karger and Karger–Stein contraction Min-Cut.',
  status: 'ready',
  sections: [
    {
      id: 'las-vegas-monte-carlo-amplification',
      number: '9.1.1',
      title: 'Las Vegas vs. Monte Carlo & Failure Amplification',
      depth: 'concept',
      summary:
        'Separate zero-error expected-time algorithms from fixed-budget bounded-error algorithms, and derive exponential probability amplification via repetition and Chernoff bounds.',
      prerequisites: ['Chapter 2 (algo-01-amortized: Recurrences & Expected Bounds)'],
      terms: [
        'Las Vegas Algorithm',
        'Monte Carlo Algorithm',
        'Zero-Error Probabilistic Polynomial Time (ZPP)',
        'Randomized Polynomial Time (RP)',
        'Bounded-Error Probabilistic Polynomial Time (BPP)',
        'Chernoff Bound',
      ],
      slides: [
        {
          id: 'las-vegas-vs-monte-carlo',
          title: 'Las Vegas vs. Monte Carlo: Correctness vs. Time Trade-Off',
          subtitle: 'Randomness buys expected speed (ZPP) or bounded-error simplicity (RP / BPP) against worst-case inputs',
          tag: 'Concept · Randomized Classes',
          fragments: 2,
          takeaway:
            'Las Vegas (ZPP) guarantees exact answers with random runtime; Monte Carlo (RP/BPP) enforces strict runtime budgets with controllable error probability delta.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LasVegasVsMonteCarloSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Breaking Adversarial Inputs</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Deterministic algorithms can hit pathological inputs engineered to trigger{' '}
                      <MathFormula tex="\Theta(n^2)" /> behavior. Uniform random choices shift the probability space
                      from input distribution to internal coin flips—holding for <em>every</em> input.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. One-Sided (RP) vs. Two-Sided (BPP) Error
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A one-sided Monte Carlo algorithm (<strong>RP</strong>) errs in only one direction—such as Karger
                      returning a cut strictly larger than the true min-cut—making verification across runs trivial via
                      taking the minimum.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every Las Vegas algorithm with finite expected runtime <MathFormula tex="\mathbb{E}[T]" /> yields a
                Monte Carlo algorithm by aborting after <MathFormula tex="c \cdot \mathbb{E}[T]" /> steps; Markov’s
                Inequality bounds the abort probability by <MathFormula tex="1/c" />. Conversely, a Monte Carlo
                algorithm whose output can be verified efficiently converts into Las Vegas by retrying on failure.
              </p>
            </>
          ),
          terms: [
            'Las Vegas Algorithm',
            'Monte Carlo Algorithm',
            'Zero-Error Probabilistic Polynomial Time (ZPP)',
            'Randomized Polynomial Time (RP)',
            'Bounded-Error Probabilistic Polynomial Time (BPP)',
          ],
          references: [
            {
              label: 'Randomized Algorithms (Ch. 1: Tools and Techniques)',
              authors: 'Motwani, R., & Raghavan, P.',
              venue: 'Cambridge University Press',
              year: 1995,
            },
          ],
        },
        {
          id: 'probability-amplification-bounds',
          title: 'Probability Amplification: Repetition & Chernoff Bounds',
          subtitle: 'Driving failure probability delta below machine hardware error rates (10^-18) with logarithmic overhead',
          tag: 'Concept · Amplification',
          fragments: 1,
          takeaway:
            'Independent repetition amplifies one-sided RP error geometrically in O(log(1/delta)) trials, while two-sided BPP majority voting requires O(eps^-2 log(1/delta)) trials via Hoeffding/Chernoff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Deriving Exponential Error Amplification (RP vs. BPP)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'One-Sided Error (RP): Minimum or OR Over k Independent Trials',
                    tex: '\\Pr[\\text{all } k \\text{ trials fail}] \\le p^k \\le \\delta \\iff k \\ge \\left\\lceil \\frac{\\ln(1/\\delta)}{\\ln(1/p)} \\right\\rceil',
                    note: 'If a single trial succeeds with probability at least 1 - p (e.g., p = 1/2), k = 60 trials suppress failure below 2^-60 < 10^-18.',
                  },
                  {
                    label: 'Two-Sided Error (BPP): Majority Vote Across k Trials',
                    tex: '\\Pr[X_i = \\text{correct}] = \\tfrac{1}{2} + \\varepsilon, \\quad \\bar{X} = \\frac{1}{k}\\sum_{i=1}^k X_i',
                    note: 'When errors happen in both directions, we cannot take a min/OR; we run k independent copies and output the majority vote.',
                  },
                  {
                    label: 'Hoeffding / Additive Chernoff Tail Bound',
                    tex: '\\Pr\\!\\left[\\bar{X} \\le \\tfrac{1}{2}\\right] = \\Pr\\!\\left[\\bar{X} - \\mathbb{E}[\\bar{X}] \\le -\\varepsilon\\right] \\le \\exp\\!\\left(-2 k \\varepsilon^2\\right)',
                    note: 'Setting exp(-2 k eps^2) <= delta gives k = O(eps^-2 ln(1/delta)) independent trials—linear in ln(1/delta)!',
                  },
                  {
                    label: 'Las Vegas -> Monte Carlo Cutoff (Markov Inequality)',
                    tex: '\\Pr\\!\\left[T \\ge c \\cdot \\mathbb{E}[T]\\right] \\le \\frac{1}{c}',
                    note: 'Even without variance bounds, stopping after 2*E[T] fails at most 1/2 of the time; repeating k times hits 2^-k.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Median Trick for General Estimators">
                  For unbiased numeric estimators with bounded variance (such as MinHash or sketch counters), grouping{' '}
                  <MathFormula tex="O(\log(1/\delta))" /> independent means of size <MathFormula tex="O(\varepsilon^{-2})" />{' '}
                  and taking their <strong>median</strong> gives an <MathFormula tex="(\varepsilon, \delta)" />{' '}
                  approximation in <MathFormula tex="O(\varepsilon^{-2}\log(1/\delta))" /> samples.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the huge difference between Markov’s linear tail (<MathFormula tex="1/c" />) and Chernoff’s
                exponential tail (<MathFormula tex="e^{-2k\varepsilon^2}" />). Independent coin flips concentrate
                sharply around their expectation, allowing sub-constant error rates with only logarithmic repetition.
              </p>
            </>
          ),
          terms: ['Chernoff Bound', 'Median Trick'],
          references: [
            {
              label: 'Randomized Algorithms (Ch. 4: Tail Inequalities)',
              authors: 'Motwani, R., & Raghavan, P.',
              venue: 'Cambridge University Press',
              year: 1995,
            },
          ],
        },
        {
          id: 'check-las-vegas-monte-carlo',
          title: 'Diagnostic Check: Amplification & Randomized Classes',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            'One-sided error algorithms amplify failure exponentially to p^k with only O(log(1/delta)) independent runs.',
          visual: (
            <CheckQuestion
              scenario="A one-sided Randomized Polynomial Time (RP) primality test never misclassifies a prime, and detects any composite number with probability at least 1/2 per run (false-prime failure <= 1/2). You need total failure probability delta <= 2^-40."
              prompt="How many independent runs are required, and what class does this algorithm belong to?"
              options={[
                {
                  id: 'a',
                  label: 'Amplify one-sided RP in k = ceil(log2(1/delta)) runs',
                  detail: 'Independent trials fail only if every run misses the witness.',
                },
                {
                  id: 'b',
                  label: 'Use Markov inequality over k = 1/delta independent runs',
                  detail: 'Linear expectation bounds allow polynomially many retries.',
                },
                {
                  id: 'c',
                  label: 'Switch to Las Vegas Quickselect for O(n) exact cutoff',
                  detail: 'Zero-error guarantees remove the need for repeating runs.',
                },
                {
                  id: 'd',
                  label: 'Apply Chernoff majority vote with k = O(1/delta^2) runs',
                  detail: 'Two-sided error requires quadratic repetition for amplification.',
                },
              ]}
              correctId="a"
              explanation="Because the failure is one-sided (it never rejects a prime, and errs on composites with probability <= 1/2 per trial), running k = 40 independent trials fails only if ALL 40 trials miss a witness: (1/2)^40 = 2^-40. That is O(log(1/delta)) overhead—not 1/delta or 1/delta^2."
            />
          ),
          notes: (
            <>
              <p>
                Miller–Rabin primality testing is a textbook <strong>co-RP</strong> (one-sided Monte Carlo) algorithm:
                each base test detects a composite with probability at least <MathFormula tex="3/4" />, so 40 random
                bases suppress false positives below <MathFormula tex="4^{-40} = 2^{-80}" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'quickselect-and-karger-mincut',
      number: '9.1.2',
      title: 'Randomized Quickselect & Karger Edge-Contraction Min-Cut',
      depth: 'mechanism',
      summary:
        'Prove O(n) expected selection via balanced-pivot phases, and derive Karger O(n^4 log n) and Karger–Stein O(n^2 log^2 n) constant-prob / O(n^2 log^3 n) w.h.p. global minimum-cut bounds.',
      prerequisites: ['Section 9.1.1 (Las Vegas vs. Monte Carlo & Amplification)'],
      terms: [
        'Randomized Quickselect',
        'Karger Min-Cut',
        'Edge Contraction',
        'Karger–Stein Algorithm',
      ],
      slides: [
        {
          id: 'randomized-quickselect',
          title: 'Randomized Quickselect: O(n) Expected Linear-Time Selection',
          subtitle: 'Uniform random pivots shrink the active subarray geometrically in expectation without Median-of-Medians overhead',
          tag: 'Mechanism · Las Vegas Selection',
          fragments: 1,
          takeaway:
            'A uniformly random pivot falls in the central half [n/4, 3n/4] with probability 1/2, forcing expected subarray sizes to decay geometrically for O(n) expected time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Iterative In-Place Randomized Quickselect (3-Way DNF)"
                filename="quickselect.py"
                language="python"
                code={QUICKSELECT_CODE}
                steps={[
                  {
                    title: 'Uniform Random Pivot Selection',
                    lines: [6],
                    tag: 'Randomization',
                    explanation:
                      'Choosing pivot uniformly from arr[lo..hi] makes every input permutation equally likely—eliminating adversarial O(n^2) sorted-array worst cases.',
                  },
                  {
                    title: '3-Way Dutch National Flag Partition',
                    lines: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
                    tag: 'O(hi - lo) Scan',
                    explanation:
                      'Partitions into < pivot (lo..lt-1), == pivot (lt..gt), and > pivot (gt+1..hi) in one linear scan, preventing Theta(n^2) degradation on duplicate keys (cf. Chapter 3).',
                  },
                  {
                    title: 'Discard Outer Partitions or Return',
                    lines: [17, 18, 19, 20, 21, 22],
                    tag: 'O(n) Expected',
                    explanation:
                      'If k lands in [lt..gt], returns arr[k] immediately; otherwise Quickselect recurses on only one outer partition, keeping expected comparisons <= 4n.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Why Expected Work Is O(n): Central-Half Phase Proof"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Define a Good (Central-Half) Pivot',
                      tex: '\\Pr\\!\\left[\\text{rank}(p) \\in [n/4,\\; 3n/4]\\right] = \\frac{1}{2} \\implies \\text{next size } \\le \\frac{3}{4}n',
                      note: 'Half of all elements split the array so neither side exceeds 3n/4.',
                    },
                    {
                      label: 'Expected Scans Per Phase (Geometric Coin Flip)',
                      tex: '\\mathbb{E}[\\text{steps until } \\le \\tfrac{3}{4}n] = 2 \\implies \\mathbb{E}[T(n)] \\le \\sum_{j=0}^{\\infty} 2n\\left(\\frac{3}{4}\\right)^j = 8n = O(n)',
                      note: 'Even tighter indicator-variable analysis yields <= 4n expected comparisons vs. 5.43n deterministic Median-of-Medians constants.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Randomized Quickselect (Hoare’s <code>FIND</code>) beats deterministic Median-of-Medians in
                practice: zero auxiliary group sorting, tight cache locality, and roughly <MathFormula tex="3.4n" />{' '}
                expected comparisons (or <MathFormula tex="1.5n" /> with Floyd–Rivest sampling). Using 3-way Dutch
                National Flag partitioning avoids the <MathFormula tex="\Theta(n^2)" /> duplicate-key trap of naive
                2-way Lomuto partitioning, and production C++ <code>std::nth_element</code> pairs this with
                Introselect—falling back to Median-of-Medians if depth exceeds <MathFormula tex="2 \log_2 n" />.
              </p>
            </>
          ),
          terms: ['Randomized Quickselect'],
          references: [
            {
              label: 'Algorithm 65: Find (Quickselect)',
              authors: 'Hoare, C. A. R.',
              venue: 'Communications of the ACM, 4(7), 321–322',
              year: 1961,
            },
          ],
        },
        {
          id: 'karger-contraction-mincut',
          title: 'Karger’s Random Edge-Contraction Global Min-Cut',
          subtitle: 'Avoid Max-Flow completely: contract uniform edges down to 2 supernodes, surviving with probability >= 1 / C(n, 2)',
          tag: 'Mechanism · Monte Carlo Graph Cut',
          fragments: 1,
          takeaway:
            'In any graph with global min-cut k, every vertex has degree >= k (so |E| >= kn/2), yielding survival probability >= 2/(n(n-1)) and O(n^2 log n) amplified runs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KargerContractionSvg />
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Telescoping Survival Proof for a Fixed Min-Cut C (|C| = k)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Minimum Degree Lower Bounds Total Edges',
                      tex: '\\forall v \\in V,\\; \\deg(v) \\ge k \\implies |E_i| \\ge \\frac{k (n - i)}{2}',
                      note: 'After i contractions, n - i supernodes remain; each single supernode induces a cut of size >= k, so sum of degrees >= k(n - i).',
                    },
                    {
                      label: 'Step-i Survival Probability (Do Not Contract Any Edge of C)',
                      tex: '\\Pr[e_i \\notin C \\mid \\text{survived } i-1] = 1 - \\frac{k}{|E_i|} \\ge 1 - \\frac{2}{n - i} = \\frac{n - i - 2}{n - i}',
                      note: 'As long as no edge of C was contracted so far, C remains a valid cut of size k in the contracted multigraph.',
                    },
                    {
                      label: 'Telescoping Product Across n - 2 Contractions',
                      tex: '\\Pr[\\text{output } C] \\ge \\prod_{i=0}^{n-3} \\frac{n - i - 2}{n - i} = \\frac{2}{n(n - 1)} = \\binom{n}{2}^{-1}',
                      note: 'Repeating O(n^2 ln n) independent runs yields failure <= (1 - 2/n^2)^(n^2 ln n / 2) <= 1/n with high probability (w.h.p.).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that Karger’s algorithm also proves a structural graph theorem for free: because distinct
                minimum cuts have disjoint survival events and each survives with probability at least{' '}
                <MathFormula tex="1/\binom{n}{2}" />, any <MathFormula tex="n" />-vertex undirected graph has at most{' '}
                <MathFormula tex="\binom{n}{2}" /> distinct global minimum cuts!
              </p>
            </>
          ),
          terms: ['Karger Min-Cut', 'Edge Contraction'],
          references: [
            {
              label: 'Global Min-cuts in RNC, and Other Ramifications of a Simple Min-Cut Algorithm',
              authors: 'Karger, D. R.',
              venue: 'ACM-SIAM Symposium on Discrete Algorithms (SODA)',
              year: 1993,
            },
          ],
        },
        {
          id: 'karger-stein-amplification',
          title: 'Karger–Stein Recursive Amplification: From O(n^4 log n) to O(n^2 log^3 n) w.h.p.',
          subtitle: 'Why flat repetition wastes work at the root—and how branching at n / sqrt(2) cuts runtime nearly quadratically',
          tag: 'Mechanism · Recursive Amplification',
          fragments: 1,
          takeaway:
            'Most cut-destroying contractions happen when n is small; contracting down to ceil(1 + n/sqrt(2)) preserves survival >= 1/2, yielding O(n^2 log^2 n) for constant success or O(n^2 log^3 n) with high probability (failure <= 1/n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Edge-Contraction Operations Required for High-Probability Min-Cut (Failure <= 1/n)"
                defaultScale="log"
                items={[
                  {
                    label: 'Flat Karger (n=200)',
                    sublabel: 'O(n^2) per trial x n^2 ln n trials',
                    value: 200 * 200 * 200 * 200 * 5.3,
                    displayValue: '~8.5 x 10^9 ops',
                    tone: 'danger',
                  },
                  {
                    label: 'Karger–Stein (n=200)',
                    sublabel: 'O(n^2 log n) tree x Theta(log^2 n) trees',
                    value: 200 * 200 * 7.6 * 7.6 * 7.6,
                    displayValue: '~1.8 x 10^7 ops',
                    tone: 'ok',
                  },
                  {
                    label: 'Flat Karger (n=1000)',
                    sublabel: 'O(n^4 log n) total',
                    value: 1000 * 1000 * 1000 * 1000 * 6.9,
                    displayValue: '~6.9 x 10^12 ops',
                    tone: 'danger',
                  },
                  {
                    label: 'Karger–Stein (n=1000)',
                    sublabel: 'O(n^2 log^3 n) w.h.p. (failure <= 1/n)',
                    value: 1000 * 1000 * 10 * 10 * 10,
                    displayValue: '~1.0 x 10^9 ops',
                    tone: 'ok',
                  },
                ]}
                footnote="Log10 scale: branching only after n drops to ceil(1 + n/sqrt(2)) eliminates redundant early contractions; w.h.p. (<= 1/n) uses Theta(log^2 n) trees."
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Karger–Stein vs. Deterministic Stoer–Wagner">
                  Contracting from <MathFormula tex="n" /> to <MathFormula tex="t = \lceil 1 + n/\sqrt{2} \rceil" /> keeps
                  cut survival <MathFormula tex="\ge \frac{t(t-1)}{n(n-1)} \ge \frac{1}{2}" />. Recursing twice from{' '}
                  <MathFormula tex="t" /> obeys <MathFormula tex="T(n) = 2T(n/\sqrt{2}) + O(n^2) = O(n^2 \log n)" /> with
                  success probability <MathFormula tex="\Omega(1/\log n)" />. Repeating <MathFormula tex="O(\log n)" />{' '}
                  trees achieves constant success (<MathFormula tex="1 - 1/e" />) in{' '}
                  <MathFormula tex="O(n^2 \log^2 n)" />, whereas <MathFormula tex="\Theta(\log^2 n)" /> trees give{' '}
                  <strong>w.h.p.</strong> (<MathFormula tex="\le 1/n" /> failure) in{' '}
                  <MathFormula tex="O(n^2 \log^3 n)" />, beating deterministic Stoer–Wagner{' '}
                  <MathFormula tex="O(VE + V^2 \log V)" /> on dense graphs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the Master Theorem connection from Chapter 2: in <MathFormula tex="T(n) = 2T(n/\sqrt{2}) + O(n^2)" />,
                the critical exponent is <MathFormula tex="\log_{\sqrt{2}} 2 = 2" />, matching the{' '}
                <MathFormula tex="O(n^2)" /> contraction cost at each level and producing{' '}
                <MathFormula tex="O(n^2 \log n)" /> per recursion tree with success probability{' '}
                <MathFormula tex="\Omega(1/\log n)" />. Repeating <MathFormula tex="O(\log n)" /> trees gives{' '}
                <strong>constant</strong> success probability (<MathFormula tex="1 - 1/e" />) in{' '}
                <MathFormula tex="O(n^2 \log^2 n)" />, whereas achieving <strong>high probability (w.h.p., failure{' '}
                <MathFormula tex="\le 1/n" />)</strong> requires <MathFormula tex="\Theta(\log^2 n)" /> independent
                trees—taking <MathFormula tex="O(n^2 \log^3 n)" /> total time.
              </p>
            </>
          ),
          terms: ['Karger–Stein Algorithm'],
          references: [
            {
              label: 'A New Approach to the Minimum Cut Problem',
              authors: 'Karger, D. R., & Stein, C.',
              venue: 'Journal of the ACM (JACM), 43(4), 601–640',
              year: 1996,
            },
          ],
        },
        {
          id: 'check-karger-contraction',
          title: 'Diagnostic Check: Karger Contraction Survival Invariant',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'Bounding minimum vertex degree >= k forces |E| >= kn/2 at every step, keeping cut-destruction risk <= 2/(n-i).',
          visual: (
            <CheckQuestion
              scenario="During Karger's algorithm on an n-vertex graph with true global min-cut k = 5, i contractions have merged vertices down to n - i = 20 supernodes without touching the min-cut."
              prompt="Which graph invariant bounds the probability that step i+1 contracts an edge inside the true min-cut?"
              options={[
                {
                  id: 'a',
                  label: 'Self-loops on merged nodes increase min-cut size k',
                  detail: 'Retaining loops biases future edge samples toward cuts.',
                },
                {
                  id: 'b',
                  label: 'Every vertex has degree >= k, bounding |E| >= kn/2',
                  detail: 'This bounds cut-edge selection probability <= 2/(n-i).',
                },
                {
                  id: 'c',
                  label: 'Contraction sorts edges by weight before merging',
                  detail: 'Ordering weights ensures heavy clusters merge earliest.',
                },
                {
                  id: 'd',
                  label: 'Stopping at 2 vertices forces an O(n) time bound',
                  detail: 'Fewer than n-2 contractions leave residual tree edges.',
                },
              ]}
              correctId="b"
              explanation="Every supernode forms a cut against the remaining vertices, so its degree must be at least k = 5. By the handshaking lemma, 2|E| >= k(n - i), so |E| >= k(20)/2 = 50 edges. Thus picking a cut edge happens with probability <= k/|E| <= 2/20 = 10%."
            />
          ),
          notes: (
            <>
              <p>
                Notice why deleting self-loops is mandatory: if self-loops remained in the edge pool, contracting a
                self-loop would leave <MathFormula tex="|V|" /> unchanged and could stall termination or skew the degree
                bound.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
