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

function CoinFlipIdentityOnRampSvg() {
  const trials = [
    { t: 't = 1 run', fail: '50.0%', bar: 180, tone: 'danger' },
    { t: 't = 3 runs', fail: '12.5%', bar: 45, tone: 'warn' },
    { t: 't = 10 runs', fail: '0.098%', bar: 8, tone: 'accent' },
    { t: 't = 40 runs', fail: '< 10^-12', bar: 2, tone: 'ok' },
  ];

  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Motivating randomized polynomial identity check using a random probe r and exponential failure decay (1/2)^t over independent trials"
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
        Why Flip Coins? Fast Polynomial Check &amp; Exponential Error Shrinkage
      </text>

      {/* Left panel: Motivating example */}
      <rect
        x="24"
        y="46"
        width="392"
        height="150"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.3"
      />
      <text x="40" y="68" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Problem: Are A(x) and B(x) the exact same polynomial?
      </text>
      <rect
        x="40"
        y="80"
        width="360"
        height="34"
        rx="6"
        fill="var(--bg-elevated)"
        stroke="var(--accent-border)"
      />
      <text
        x="220"
        y="101"
        textAnchor="middle"
        fontSize="10.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text)"
      >
        (x+1)(x+2)...(x+100)  ==?  expanded B(x)
      </text>
      <text x="40" y="136" fontSize="10.1" fill="var(--text-secondary)">
        Exact algebra expands every term (slow). Instead, pick a random
      </text>
      <text x="40" y="153" fontSize="10.1" fill="var(--text-secondary)">
        integer r from 1 to 10,000 and evaluate both sides in one pass.
      </text>
      <text x="40" y="176" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        If A(r) != B(r): 100% NOT equal. If equal: tiny miss risk!
      </text>

      {/* Right panel: Boosting via (1 - p)^t */}
      <rect
        x="430"
        y="46"
        width="386"
        height="150"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.3"
      />
      <text x="446" y="68" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Independent Trials: Miss Risk Shrinks as (1 - p)^t
      </text>
      <text x="446" y="86" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Suppose each trial catches a bug w.p. p = 1/2:
      </text>
      {trials.map((row, idx) => {
        const y = 104 + idx * 23;
        return (
          <g key={row.t}>
            <text x="446" y={y + 8} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.t}
            </text>
            <rect
              x="534"
              y={y - 2}
              width="180"
              height="12"
              rx="4"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="0.8"
            />
            <rect
              x="534"
              y={y - 2}
              width={row.bar}
              height="12"
              rx="4"
              fill={`var(--${row.tone})`}
            />
            <text
              x="724"
              y={y + 8}
              fontSize="9.6"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={`var(--${row.tone})`}
            >
              {row.fail}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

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

function QuickselectAndMinCutOnRampSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English primer showing Quickselect random pivot discarding half an 8-element array and a tiny 4-node graph with true min-cut equal to 2"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="210"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Two Classic Randomized Ideas: Random Pivot Pruning &amp; Graph Min-Cut
      </text>

      {/* Left panel: Quickselect example */}
      <rect
        x="24"
        y="46"
        width="392"
        height="156"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.3"
      />
      <text x="40" y="68" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Find 3rd Smallest (k = 2) — Pick Random Pivot: 34
      </text>
      <text x="40" y="86" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Input: [42, 11, 73, 19, 88, 5, 34, 61]
      </text>

      <rect x="40" y="100" width="128" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="104" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        &lt; 34 (KEEP)
      </text>
      <text x="104" y="135" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        [11, 19, 5]
      </text>

      <rect x="178" y="100" width="56" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="206" y="119" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        pivot
      </text>
      <text x="206" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        34
      </text>

      <rect x="244" y="100" width="156" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="322" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        &gt; 34 (DISCARD)
      </text>
      <text x="322" y="135" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [42, 73, 88, 61]
      </text>

      <text x="40" y="168" fontSize="9.8" fill="var(--text-secondary)">
        Only 1 side survives! Half of all random pivots cut off at least
      </text>
      <text x="40" y="185" fontSize="9.8" fill="var(--text-secondary)">
        25% of the array, keeping expected total scan work O(n).
      </text>

      {/* Right panel: Tiny 4-node graph min-cut */}
      <rect
        x="430"
        y="46"
        width="386"
        height="156"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.3"
      />
      <text x="446" y="68" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Tiny 4-Node Graph: Global Min-Cut = 2 Crossing Edges
      </text>

      {/* Edges */}
      <line x1="510" y1="100" x2="510" y2="152" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="516" y1="100" x2="516" y2="152" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="726" y1="100" x2="726" y2="152" stroke="var(--purple)" strokeWidth="2.4" />
      <line x1="513" y1="100" x2="726" y2="100" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="6 4" />
      <line x1="513" y1="152" x2="726" y2="152" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="6 4" />

      {/* Vertical cut line */}
      <line x1="620" y1="80" x2="620" y2="170" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 3" />
      <rect x="572" y="114" width="96" height="22" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1" />
      <text x="620" y="129" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        min-cut = 2
      </text>

      {[
        { lbl: 'A', x: 513, y: 100, tone: 'accent' },
        { lbl: 'B', x: 513, y: 152, tone: 'accent' },
        { lbl: 'C', x: 726, y: 100, tone: 'purple' },
        { lbl: 'D', x: 726, y: 152, tone: 'purple' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle cx={n.x} cy={n.y} r="15" fill={`var(--${n.tone}-soft)`} stroke={`var(--${n.tone})`} strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      <text x="446" y="188" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2 edges on A-B, 1 on C-D, 2 crossing {`{A,B}`} | {`{C,D}`}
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

      <rect x="74" y="72" width="84" height="22" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="116" y="86" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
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
      <text x="636" y="184" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Each cut in G&#39; maps directly to a valid cut in G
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
          id: 'randomized-onramp-primer',
          title: 'Why Add Randomness? A Plain-English Primer',
          subtitle: 'Start with a concrete puzzle before meeting complexity-class names or tail inequalities',
          tag: 'Primer · Intuitive On-Ramp',
          fragments: 2,
          takeaway:
            'A single random check can slash work dramatically; repeating independent checks drives the miss chance down exponentially as (1 - p)^t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CoinFlipIdentityOnRampSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Las Vegas vs. Monte Carlo</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Las Vegas</strong> algorithms are <em>always right</em>, but their runtime depends on
                      lucky coin flips (like drawing a good pivot in Quickselect). <strong>Monte Carlo</strong>{' '}
                      algorithms obey a <em>fixed time limit</em>, accepting a tiny error probability{' '}
                      <MathFormula tex="\varepsilon" /> (like our polynomial probe above).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      One-Sided vs. Two-Sided Error &amp; Boosting
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>One-sided error</strong> fails in only one direction: if a mismatch happens, you are 100%
                      certain the answer is “no.” Repeating <MathFormula tex="t" /> independent runs drops the miss
                      probability to <MathFormula tex="(1 - p)^t" />. <strong>Two-sided error</strong> can err either
                      way, so you run multiple trials and take the <em>majority vote</em>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                At first, using random coin flips inside an algorithm sounds reckless—shouldn’t software be
                deterministic? The polynomial test at the top of the diagram shows why randomness pays off. Checking
                whether a factored product of 100 terms equals a giant expanded expression by hand is slow, yet
                plugging in one random integer <MathFormula tex="r" /> lets you evaluate both sides quickly. If the
                two sides disagree, you have instant proof they are different.
              </p>
              <p>
                Even when a single probe could accidentally land on a root where two different polynomials happen to
                match, independent trials fix that astonishingly fast. As the bar chart on the right illustrates, a
                modest <MathFormula tex="p = 1/2" /> detection chance per run shrinks the chance of missing every single
                time from 50% to under 0.1% after just 10 runs—and below one in a trillion after 40 runs.
              </p>
              <p>
                With those plain-English building blocks in place—Las Vegas (always right, random time), Monte Carlo
                (fixed time, tiny error), one-sided versus two-sided error, and exponential boosting via{' '}
                <MathFormula tex="(1 - p)^t" />—we can now introduce the standard textbook labels for these families on
                the next slide.
              </p>
            </>
          ),
          terms: ['Las Vegas Algorithm', 'Monte Carlo Algorithm'],
        },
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
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Breaking Adversarial Inputs</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Deterministic algorithms can hit pathological inputs engineered to trigger{' '}
                      <MathFormula tex="\Theta(n^2)" /> behavior. Uniform random choices shift the probability space
                      from input distribution to internal coin flips—holding for <em>every</em> input.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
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
                Now that the intuition is clear, computer scientists group randomized polynomial-time algorithms into
                three formal classes shown in the two cards above. On the left sits <strong>Las Vegas (ZPP)</strong>,
                which stands for Zero-Error Probabilistic Polynomial time: the output is guaranteed exact on every run,
                while the running time <MathFormula tex="T" /> fluctuates around its expectation{' '}
                <MathFormula tex="\mathbb{E}[T]" />. On the right sits <strong>Monte Carlo</strong>, split into{' '}
                <strong>RP</strong> (one-sided error) and <strong>BPP</strong> (two-sided error), both of which obey a
                strict worst-case time budget in exchange for a small failure probability{' '}
                <MathFormula tex="\delta" />.
              </p>
              <p>
                Why does randomization beat worst-case input assumptions? With a deterministic algorithm, an adversary
                who reads your code can craft a single unlucky input that always triggers slow behavior. Internal coin
                flips move the randomness <em>inside</em> the algorithm, so the same performance bound holds for every
                possible input, no matter how maliciously chosen.
              </p>
              <p>
                Notice also the two-way bridge written at the bottom of the left card: truncating any Las Vegas
                algorithm after <MathFormula tex="c \cdot \mathbb{E}[T]" /> steps converts it into a Monte Carlo
                algorithm whose abort probability is at most <MathFormula tex="1/c" />. Conversely, a Monte Carlo
                algorithm whose answer is cheap to verify becomes Las Vegas simply by retrying until verification
                passes. Next, let’s make the math behind error amplification completely explicit.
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
                Walk through the four derivation steps above to see how dramatically different boosting rules behave.
                For one-sided error (step 1), a single success resolves the answer conclusively, so failure occurs only
                when all <MathFormula tex="k" /> independent trials fail simultaneously. That multiplies the error down
                as <MathFormula tex="p^k" />, meaning just 60 runs with <MathFormula tex="p = 1/2" /> push failure
                below <MathFormula tex="10^{-18}" />—rarer than a cosmic-ray bit flip in RAM.
              </p>
              <p>
                Two-sided error (steps 2 and 3) is trickier because a single “yes” is no longer proof. Instead, we
                average <MathFormula tex="k" /> binary votes whose true success chance is{' '}
                <MathFormula tex="\frac{1}{2} + \varepsilon" /> and return the majority. The additive Chernoff (or
                Hoeffding) inequality proves that the average drifts below <MathFormula tex="\frac{1}{2}" /> with
                probability at most <MathFormula tex="e^{-2k\varepsilon^2}" />. Still exponential in{' '}
                <MathFormula tex="k" />, just scaled by <MathFormula tex="\varepsilon^{-2}" /> when the bias margin{' '}
                <MathFormula tex="\varepsilon" /> is small.
              </p>
              <p>
                Compare that exponential curve to Markov’s inequality in step 4, which drops only linearly as{' '}
                <MathFormula tex="1/c" /> because it assumes nothing about independence or variance. Yet even Markov
                is enough to turn a Las Vegas algorithm into a one-sided failure event (stop at{' '}
                <MathFormula tex="2\mathbb{E}[T]" />, fail at most half the time), which step 1 then amplifies
                exponentially. Try predicting the exact trial count on the quick diagnostic check next.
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
                Ask yourself what event must occur for the repeated test to give a wrong answer on a composite input.
                Since the algorithm never errs on primes, you do <em>not</em> need a majority vote—only a single
                witness catches the composite. Compare how fast failure shrinks under independence versus Markov’s
                linear bound.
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
          id: 'quickselect-mincut-onramp',
          title: 'Random Pivots & Graph Cuts: Concrete Examples First',
          subtitle: 'Visualize discarding half an array and finding the smallest crossing cut in a 4-node graph',
          tag: 'Primer · Intuitive On-Ramp',
          fragments: 2,
          takeaway:
            'Quickselect shrinks a search slice by picking a random splitter, while Karger finds a graph’s weakest link by repeatedly fusing randomly chosen neighbors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <QuickselectAndMinCutOnRampSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Selection Without Full Sorting</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Sorting costs <MathFormula tex="O(n \log n)" />, yet finding the median or 99th percentile only
                      needs one side of each partition. In our example, pivot <code>34</code> lands at index 3, so we
                      immediately ignore all four elements greater than <code>34</code> forever.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      What Are a Cut and Edge Contraction?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>cut</strong> splits a graph’s vertices into two non-empty teams; its size is the count
                      of edges bridging the teams (here <code>2</code> dashed red edges). <strong>Contracting</strong>{' '}
                      an edge merges its two endpoints into one supernode—keeping edges to outsiders, deleting self-loops.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Now we put Las Vegas and Monte Carlo ideas to work on two famous algorithms. On the left is{' '}
                <strong>Randomized Quickselect</strong>, a Las Vegas algorithm: suppose you want the 3rd smallest
                number (0-based rank <MathFormula tex="k = 2" />) in an unsorted 8-element list. Sorting the whole list
                works, but wastes effort ordering elements you do not care about. Picking a random pivot—here{' '}
                <code>34</code>—splits the array into smaller items on the left and larger items on the right, letting
                us throw away the entire right half in one linear pass.
              </p>
              <p>
                On the right is a tiny 4-node undirected graph illustrating the <strong>global minimum cut</strong>{' '}
                problem. Think of vertices as data-center servers and edges as network cables: a cut divides the
                servers into two non-empty groups, and the min-cut is the fewest cables you would have to slice to
                disconnect the network. In this example, <code>A</code> and <code>B</code> share 2 parallel cables,{' '}
                <code>C</code> and <code>D</code> share 1 cable, and only 2 dashed red cables cross between{' '}
                <MathFormula tex="\{A,B\}" /> and <MathFormula tex="\{C,D\}" />, so the min-cut is 2.
              </p>
              <p>
                If we repeatedly pick a random cable and fuse its two endpoints together (<strong>edge contraction</strong>),
                we avoid the cut whenever we fuse an internal cable instead of a dashed red one. Let’s examine
                Quickselect’s exact code and expected-time proof first, then derive Karger’s astonishingly simple
                min-cut bound.
              </p>
            </>
          ),
          terms: ['Randomized Quickselect', 'Edge Contraction'],
        },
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
                Trace the Python loop above to appreciate why Randomized Quickselect (Hoare’s <code>FIND</code>) is a
                workhorse of systems libraries. Line 6 picks a pivot uniformly from the active slice{' '}
                <code>arr[lo..hi]</code>, and lines 7–16 run a 3-way Dutch National Flag partition that groups elements
                strictly less than, equal to, and strictly greater than the pivot in a single in-place scan. That equal
                band is critical: on an array full of duplicate values, naive 2-way partitioning degrades to{' '}
                <MathFormula tex="\Theta(n^2)" />, whereas 3-way partitioning finishes immediately whenever{' '}
                <code>k</code> lands inside <code>[lt..gt]</code>.
              </p>
              <p>
                The derivation below explains why total expected time is linear rather than{' '}
                <MathFormula tex="O(n \log n)" />. Call a pivot “good” if its sorted rank lies in the middle half{' '}
                <MathFormula tex="[n/4, 3n/4]" />. Because half of all elements qualify, each loop iteration hits a
                good pivot with probability <MathFormula tex="1/2" />—taking an expected 2 scans to shrink the active
                slice to at most <MathFormula tex="\frac{3}{4}" /> of its previous size. Summing that geometric series
                converges cleanly to <MathFormula tex="8n" /> (and a tighter analysis gives at most{' '}
                <MathFormula tex="4n" /> expected comparisons, or <MathFormula tex="\approx 3.4n" /> for the median).
              </p>
              <p>
                In practice, this beats deterministic Median-of-Medians thanks to tight cache locality and tiny
                constants. Production implementations such as C++ <code>std::nth_element</code> pair it with a safety
                fallback (Introselect) that switches to deterministic selection if recursion depth ever exceeds{' '}
                <MathFormula tex="2 \log_2 n" />. Next, let’s switch from Las Vegas selection to Monte Carlo graph
                cuts.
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
                Look at the contraction primitive in the diagram above: we pick a uniform edge{' '}
                <MathFormula tex="(u, v)" />, fuse its two endpoints into a single supernode <code>uv</code>, delete
                any self-loops that now connect <code>uv</code> back to itself, and carefully <em>keep</em> all parallel
                multi-edges to other vertices. Keeping multi-edges ensures that every remaining cut in the smaller
                multigraph <MathFormula tex="G'" /> corresponds identically to a real cut of the exact same size in
                the original graph <MathFormula tex="G" />.
              </p>
              <p>
                At first glance, surviving <MathFormula tex="n - 2" /> random contractions without accidentally
                picking a single edge of a fixed min-cut <MathFormula tex="C" /> sounds nearly impossible. The
                telescoping derivation reveals why the probability is surprisingly healthy: if the true min-cut has
                size <MathFormula tex="k" />, then every remaining supernode must have degree at least{' '}
                <MathFormula tex="k" /> (otherwise isolating that one supernode would be an even smaller cut). By
                handshaking, there are at least <MathFormula tex="k(n - i)/2" /> total edges left, so step{' '}
                <MathFormula tex="i" /> hits <MathFormula tex="C" /> with probability at most{' '}
                <MathFormula tex="2/(n - i)" />.
              </p>
              <p>
                When you multiply the survival chances together, almost every numerator cancels a denominator two
                steps later, leaving exactly <MathFormula tex="2/(n(n - 1)) = 1/\binom{n}{2}" />. As a bonus
                structural theorem, since different minimum cuts have disjoint survival events, every{' '}
                <MathFormula tex="n" />-vertex graph has at most <MathFormula tex="\binom{n}{2}" /> distinct global
                min-cuts! Still, repeating <MathFormula tex="O(n^2 \log n)" /> flat trials from scratch takes{' '}
                <MathFormula tex="O(n^4 \log n)" /> total time—next, Karger–Stein slashes that nearly quadratically.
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
                Notice an astonishing asymmetry in Karger’s step-by-step survival formula{' '}
                <MathFormula tex="(n - i - 2)/(n - i)" />: early contractions on a large graph are remarkably safe!
                At <MathFormula tex="n = 1000" />, the first contraction destroys the min-cut with probability at most{' '}
                <MathFormula tex="0.2\%" />. Almost all the risk concentrates near the end, when only a handful of
                supernodes remain. Flat repetition wastes massive work re-running those safe early steps over and over
                again.
              </p>
              <p>
                Karger and Stein turn that insight into a divide-and-conquer recursion tree: contract a single copy
                down to <MathFormula tex="t = \lceil 1 + n/\sqrt{2} \rceil" /> vertices—preserving the min-cut with
                probability at least <MathFormula tex="1/2" />—then <em>branch into two independent recursive calls</em>{' '}
                on the shrunken graph and return the smaller cut. By the Master Theorem (from Chapter 2),{' '}
                <MathFormula tex="T(n) = 2T(n/\sqrt{2}) + O(n^2)" /> balances both terms cleanly at{' '}
                <MathFormula tex="\log_{\sqrt{2}} 2 = 2" />, giving <MathFormula tex="O(n^2 \log n)" /> per tree.
              </p>
              <p>
                As the log-scale chart shows, the savings are enormous—nearly four orders of magnitude fewer operations
                at <MathFormula tex="n = 1000" />! Each tree succeeds with probability{' '}
                <MathFormula tex="\Omega(1/\log n)" />, so <MathFormula tex="O(\log n)" /> trees yield constant success
                (<MathFormula tex="1 - 1/e" />) in <MathFormula tex="O(n^2 \log^2 n)" />, and{' '}
                <MathFormula tex="\Theta(\log^2 n)" /> trees deliver high probability (failure{' '}
                <MathFormula tex="\le 1/n" />) in <MathFormula tex="O(n^2 \log^3 n)" />.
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
                Think about a single supernode separated from the other 19 supernodes—that partition is itself a valid
                cut of the original graph. Use that fact together with the handshaking lemma (sum of degrees equals{' '}
                <MathFormula tex="2|E|" />) to lower-bound the total pool of edges available to sample.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
