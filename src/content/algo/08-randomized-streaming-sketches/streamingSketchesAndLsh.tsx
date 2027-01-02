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
import { RandomizedSketchLab } from './labs/RandomizedSketchLab';

function StreamingReservoirOnRampSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Streaming model primer showing single-pass unknown-length input and uniform reservoir invariant k/i for k=2 over 4 items"
    >
      <defs>
        <marker id="algo08-stream-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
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
        The Streaming Model &amp; Small Reservoir Example (k = 2 Slots, Unknown Length N)
      </text>

      {/* Top row: Streaming constraints */}
      <rect x="24" y="46" width="792" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="40" y="69" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Single-Pass Stream:
      </text>
      {['x1', 'x2', 'x3', 'x4', '...'].map((tok, idx) => {
        const bx = 178 + idx * 78;
        return (
          <g key={`st-${tok}`}>
            <rect x={bx} y="56" width="54" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
            <text x={bx + 27} y="74" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {tok}
            </text>
            {idx < 4 && (
              <line
                x1={bx + 54}
                y1="70"
                x2={bx + 76}
                y2="70"
                stroke="var(--accent)"
                strokeWidth="1.5"
                markerEnd="url(#algo08-stream-arrow)"
              />
            )}
          </g>
        );
      })}
      <rect x="578" y="55" width="222" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="689" y="71" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 pass · unknown N · O(k) RAM
      </text>
      <text x="689" y="86" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Cannot rewind or call len(stream)
      </text>

      {/* Bottom row: k=2 step-by-step invariant */}
      <rect x="24" y="116" width="250" height="82" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="149" y="137" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        After i = 2 items
      </text>
      <text x="149" y="158" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        R = [x1, x2]
      </text>
      <text x="149" y="180" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Each kept w.p. 2/2 = 100%
      </text>

      <rect x="295" y="116" width="250" height="82" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.3" />
      <text x="420" y="137" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Arrive x3 (i = 3)
      </text>
      <text x="420" y="158" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Keep x3 w.p. 2/3 (67%)
      </text>
      <text x="420" y="180" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        x1 survives: 1 × (2/3) = 2/3
      </text>

      <rect x="566" y="116" width="250" height="82" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="691" y="137" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Arrive x4 (i = 4)
      </text>
      <text x="691" y="158" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Keep x4 w.p. 2/4 (50%)
      </text>
      <text x="691" y="180" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        x1 survives: (2/3) × (3/4) = 2/4
      </text>
    </svg>
  );
}

function AlgorithmRvsLSvg() {
  const count = 10;
  const boxW = 68;
  const step = 76;
  const startX = 44;

  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Vitter Algorithm R requiring O(N) Random Number Generator calls versus Li Algorithm L using geometric skip jumps in O(k(1 + log(N/k))) time"
    >
      <defs>
        <marker id="algo08-jump-arc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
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
        Random Number Generator (RNG) Cost: Algorithm R (Per-Item) vs. Algorithm L (Geometric Jumps)
      </text>

      {/* Top row: Algorithm R */}
      <rect x="24" y="46" width="792" height="68" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.3" />
      <text x="44" y="65" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Algorithm R: O(N) RNG calls — draws j in [0..i] on EVERY stream item
      </text>
      {Array.from({ length: count }).map((_, idx) => {
        const bx = startX + idx * step;
        return (
          <g key={`r-box-${idx}`}>
            <rect x={bx} y="76" width={boxW} height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.2" />
            <text x={bx + boxW / 2} y="94" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
              r({idx + 3})
            </text>
          </g>
        );
      })}

      {/* Bottom row: Algorithm L */}
      <rect x="24" y="124" width="792" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="44" y="143" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Algorithm L: O(k (1 + log(N/k))) jumps — skips rejected gaps directly
      </text>
      {Array.from({ length: count }).map((_, idx) => {
        const bx = startX + idx * step;
        const hit = idx === 0 || idx === 3 || idx === 8;
        return (
          <g key={`l-box-${idx}`}>
            <rect
              x={bx}
              y="158"
              width={boxW}
              height="28"
              rx="5"
              fill={hit ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
              stroke={hit ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={hit ? '1.6' : '1'}
              strokeDasharray={hit ? undefined : '3 3'}
            />
            <text
              x={bx + boxW / 2}
              y="176"
              textAnchor="middle"
              fontSize="9.4"
              fontWeight={hit ? '700' : '400'}
              fontFamily="var(--font-mono)"
              fill={hit ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {hit ? 'SWAP' : 'skip'}
            </text>
          </g>
        );
      })}
      <path d="M 78 158 Q 192 134, 300 156" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo08-jump-arc)" />
      <path d="M 312 158 Q 496 132, 680 156" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo08-jump-arc)" />
    </svg>
  );
}

function JaccardMinHashOnRampSvg() {
  const sCurvePoints = [
    { s: '0.2', prob: '0.6%', w: 4, tone: 'ok' },
    { s: '0.4', prob: '18.6%', w: 34, tone: 'accent' },
    { s: '0.6', prob: '79.9%', w: 144, tone: 'warn' },
    { s: '0.8', prob: '99.96%', w: 180, tone: 'danger' },
  ];

  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English primer for Jaccard similarity with two small word sets, random-order MinHash collision probability, and LSH banding S-curve intuition"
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
        Set Similarity From Scratch: Jaccard Overlap, Random First Word &amp; Banding Filter
      </text>

      {/* Left: Concrete Jaccard example */}
      <rect x="24" y="46" width="388" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="40" y="68" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Small Example: Measuring Document Overlap
      </text>
      <text x="40" y="92" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        A = {`{cat, dog, fox, owl}`}   (|A| = 4)
      </text>
      <text x="40" y="112" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        B = {`{dog, fox, bee}`}        (|B| = 3)
      </text>
      <rect x="40" y="124" width="356" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="218" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        J(A,B) = |A ∩ B| / |A ∪ B| = 2 / 5 = 0.40
      </text>
      <text x="40" y="176" fontSize="9.6" fill="var(--text-secondary)">
        Shuffle all 5 union words: dog or fox lands first w.p. 2/5 = 40%
      </text>
      <text x="40" y="191" fontSize="9.6" fill="var(--text-secondary)">
        — exactly when min(A) and min(B) pick the same word!
      </text>

      {/* Right: LSH Banding S-Curve bars */}
      <rect x="428" y="46" width="388" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="444" y="68" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        LSH S-Curve: Turn Smooth Overlap Into Yes/No Filter
      </text>
      <text x="444" y="86" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        b = 20 bands × r = 5 rows → collide prob = 1 − (1 − s^5)^20:
      </text>
      {sCurvePoints.map((row, idx) => {
        const y = 104 + idx * 23;
        return (
          <g key={row.s}>
            <text x="444" y={y + 8} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
              s = {row.s}
            </text>
            <rect x="506" y={y - 2} width="180" height="12" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="0.8" />
            <rect x="506" y={y - 2} width={row.w} height="12" rx="4" fill={`var(--${row.tone})`} />
            <text x="698" y={y + 8} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${row.tone})`}>
              {row.prob}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function MinHashSignatureSvg() {
  const rows = [
    { fn: 'h_1(x)', a: '14', b: '14', match: true },
    { fn: 'h_2(x)', a: '03', b: '29', match: false },
    { fn: 'h_3(x)', a: '41', b: '41', match: true },
    { fn: 'h_4(x)', a: '08', b: '17', match: false },
    { fn: 'h_5(x)', a: '22', b: '22', match: true },
  ];

  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="MinHash compressing massive shingle sets A and B into k-element minimum hash signatures whose fraction of matching rows estimates Jaccard similarity"
    >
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
        MinHash Unbiased Jaccard Estimator: Pr[min h(A) == min h(B)] = |A ∩ B| / |A ∪ B|
      </text>

      {/* Left: Set overlap */}
      <rect x="24" y="46" width="290" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <circle cx="136" cy="114" r="46" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <circle cx="198" cy="114" r="46" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="112" y="118" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A \ B
      </text>
      <text x="167" y="118" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A ∩ B
      </text>
      <text x="222" y="118" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        B \ A
      </text>
      <text x="169" y="182" textAnchor="middle" fontSize="9.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        min(A ∪ B) ∈ A ∩ B w.p. J(A, B)
      </text>

      {/* Right: k=5 Signature Table */}
      <rect x="330" y="46" width="486" height="150" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="346" y="66" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        k = 5 Independent Hash Rows -&gt; J_hat(A, B) = 3 / 5 = 0.60
      </text>
      {rows.map((r, idx) => {
        const rx = 346 + idx * 92;
        return (
          <g key={r.fn}>
            <rect
              x={rx}
              y="78"
              width="84"
              height="104"
              rx="6"
              fill={r.match ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={r.match ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth="1.4"
            />
            <text x={rx + 42} y="97" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {r.fn}
            </text>
            <text x={rx + 42} y="120" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              A: {r.a}
            </text>
            <text x={rx + 42} y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              B: {r.b}
            </text>
            <text x={rx + 42} y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={r.match ? 'var(--ok)' : 'var(--danger)'}>
              {r.match ? 'EQUAL' : 'DIFF'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function MisraGriesOnRampSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English vote-cancellation intuition for Misra-Gries heavy hitters on 8 items with k=3"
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
        Heavy Hitters by Cancellation: Group k = 3 Distinct Votes and Cross Them Out Together
      </text>

      {/* Stream header */}
      <rect x="24" y="46" width="792" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="40" y="76" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Stream (N = 8, threshold &gt; 8/3 = 2.67):
      </text>
      {['A', 'B', 'C', 'A', 'D', 'A', 'E', 'A'].map((tok, idx) => {
        const bx = 330 + idx * 58;
        const isA = tok === 'A';
        return (
          <g key={`mg-or-${idx}`}>
            <rect
              x={bx}
              y="56"
              width="46"
              height="32"
              rx="6"
              fill={isA ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={isA ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={isA ? '1.6' : '1.1'}
            />
            <text
              x={bx + 23}
              y="77"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isA ? 'var(--ok)' : 'var(--text)'}
            >
              {tok}
            </text>
          </g>
        );
      })}

      {/* Cancellation groups */}
      <rect x="24" y="112" width="250" height="84" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="149" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Cancel Triple #1
      </text>
      <text x="149" y="157" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {`{A, B, C}`}
      </text>
      <text x="149" y="179" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        3 distinct items removed
      </text>

      <rect x="295" y="112" width="250" height="84" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="420" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Cancel Triple #2
      </text>
      <text x="420" y="157" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {`{A, D, E}`}
      </text>
      <text x="420" y="179" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        3 distinct items removed
      </text>

      <rect x="566" y="112" width="250" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="691" y="135" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Survivors Left Over
      </text>
      <text x="691" y="157" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        {`{A: 2}`}
      </text>
      <text x="691" y="179" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Max ⌊8/3⌋ = 2 cancels → A survives!
      </text>
    </svg>
  );
}

const ALG_R_CODE = `import random

def reservoir_sample_r(stream, k):
    reservoir = []
    for i, item in enumerate(stream):
        if i < k:
            reservoir.append(item)
        else:
            j = random.randint(0, i)
            if j < k:
                reservoir[j] = item
    return reservoir`;

const ALG_L_CODE = `import math, random

def reservoir_sample_l(stream, k):
    it = iter(stream)
    reservoir = [next(it) for _ in range(k)]
    w = math.exp(math.log(random.random()) / k)
    idx = k - 1
    while True:
        skip = math.floor(math.log(random.random()) / math.log(1.0 - w))
        idx += skip + 1
        item = advance_stream_by(it, skip + 1)
        if item is None:
            return reservoir
        reservoir[random.randrange(k)] = item
        w *= math.exp(math.log(random.random()) / k)`;

const MISRA_GRIES_CODE = `def misra_gries(stream, k):
    counters = {}
    for x in stream:
        if x in counters:
            counters[x] += 1
        elif len(counters) < k - 1:
            counters[x] = 1
        else:
            for key in list(counters.keys()):
                counters[key] -= 1
                if counters[key] == 0:
                    del counters[key]
    return counters`;

export const streamingSketchesAndLshTopic: Topic = {
  id: 'streaming-sketches-and-lsh',
  number: '9.2',
  title: 'Reservoir Sampling, MinHash LSH & Streaming Heavy Hitters',
  summary:
    'Sample uniformly over unbounded streams via Algorithm R and jump Algorithm L, compress sets via MinHash and Locality-Sensitive Hashing (LSH), and track deterministic heavy hitters via Misra–Gries.',
  status: 'ready',
  sections: [
    {
      id: 'reservoir-sampling-r-and-l',
      number: '9.2.1',
      title: 'Reservoir Sampling: Algorithm R & Jump Algorithm L',
      depth: 'mechanism',
      summary:
        'Draw exact uniform k-element samples from unknown-length data streams in O(k) memory, then eliminate O(N) per-item RNG draws via geometric gap jumping.',
      prerequisites: ['Section 9.1.1 (Randomized Expectations)'],
      terms: ['Reservoir Sampling', 'Algorithm R', 'Algorithm L', 'Random Number Generator (RNG)'],
      slides: [
        {
          id: 'reservoir-streaming-onramp',
          title: 'The Streaming Model & Uniform Reservoir Sampling',
          subtitle: 'Pick k fair winners when items fly past once and nobody knows when the stream will stop',
          tag: 'Primer · Intuitive On-Ramp',
          fragments: 1,
          takeaway:
            'In a single pass with unknown N and O(k) memory, keeping item i with probability k/i makes every seen item equally likely inside the reservoir.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StreamingReservoirOnRampSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Naive Sampling Fails</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If you flip a fixed coin (say, keep 1% of items), an unexpectedly short stream might yield zero
                      items, while a billion-item stream blows past your <MathFormula tex="O(k)" /> memory limit. You
                      must adapt acceptance probability dynamically as items arrive.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The Uniform Reservoir Invariant: k / i
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      After seeing <MathFormula tex="i" /> items (1-indexed), <em>every single item seen so far</em>{' '}
                      must sit inside the <MathFormula tex="k" />-slot reservoir with exact probability{' '}
                      <MathFormula tex="k/i" />. Notice how <MathFormula tex="(2/3) \times (3/4) = 2/4" /> cancels
                      telescopically above!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Section 9.2 moves into the <strong>streaming model</strong>, a setting everywhere in telemetry, network
                monitoring, and database logs. As the top band of the diagram shows, items arrive one by one in a
                single pass, the total length <MathFormula tex="N" /> is unknown in advance, and you only have{' '}
                <MathFormula tex="O(k)" /> memory—you cannot save everything in an array and call{' '}
                <code>random.sample</code> at the end.
              </p>
              <p>
                Follow the three boxes on the bottom row for a tiny reservoir of size <MathFormula tex="k = 2" />.
                When the first two items <MathFormula tex="x_1, x_2" /> arrive, both fit, so each is kept with
                probability <MathFormula tex="2/2 = 100\%" />. When <MathFormula tex="x_3" /> arrives, we accept it
                with probability <MathFormula tex="2/3" /> (overwriting a randomly chosen slot if accepted); that leaves{' '}
                <MathFormula tex="x_1" /> surviving with probability <MathFormula tex="1 \times (2/3) = 2/3" />. When{' '}
                <MathFormula tex="x_4" /> arrives, we accept it with probability <MathFormula tex="2/4" />, and{' '}
                <MathFormula tex="x_1" /> survives with probability <MathFormula tex="(2/3) \times (3/4) = 2/4" />.
              </p>
              <p>
                Because the old denominator cancels the new numerator at every single step, fairness holds no matter
                when the stream abruptly ends! Next, let’s inspect the exact Python code and formal induction for
                Vitter’s Algorithm R.
              </p>
            </>
          ),
          terms: ['Reservoir Sampling'],
        },
        {
          id: 'reservoir-algorithm-r',
          title: 'Vitter’s Algorithm R: Uniform Sampling on Unbounded Streams',
          subtitle: 'Maintain exact k / (i + 1) inclusion probability at every index i without knowing total stream length N upfront',
          tag: 'Mechanism · Streaming Sampling',
          fragments: 1,
          takeaway:
            'Keeping the first k items and swapping item i into a random slot j in [0..i] when j < k preserves exact k/(i+1) uniformity at every prefix.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Vitter's Algorithm R (Single-Pass O(k) Space)"
                filename="reservoir_r.py"
                language="python"
                code={ALG_R_CODE}
                steps={[
                  {
                    title: 'Fill Initial Reservoir of Size k',
                    lines: [6, 7],
                    tag: 'Base Case',
                    explanation:
                      'After seeing the first k items (indices 0..k-1), every item is inside the reservoir with probability k/k = 1.',
                  },
                  {
                    title: 'Accept Item i With Probability k / (i + 1)',
                    lines: [9, 10, 11],
                    tag: 'Inductive Step',
                    explanation:
                      'Draw j uniformly from {0..i}. If j < k (probability k/(i+1)), item i replaces reservoir[j]; otherwise item i is discarded.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Inductive Proof of Exact Uniformity"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Inductive Hypothesis After Step i - 1',
                      tex: '\\forall t < i,\\quad \\Pr[x_t \\in R_{i-1}] = \\frac{k}{i}',
                      note: 'True at base case i = k since all first k items sit in R_{k-1} with probability 1.',
                    },
                    {
                      label: 'Survival of Prior Resident x_t at Step i',
                      tex: '\\Pr[x_t \\in R_i] = \\frac{k}{i} \\cdot \\left(1 - \\frac{1}{i + 1}\\right) = \\frac{k}{i} \\cdot \\frac{i}{i + 1} = \\frac{k}{i + 1}',
                      note: 'x_t is evicted if and only if j lands on x_t’s exact slot among i + 1 choices (probability 1/(i+1)).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how remarkably compact Vitter’s Algorithm R is: just nine lines of Python! Pay careful
                attention to the 0-based indexing in line 9. When we reach index <code>i</code>, we have seen{' '}
                <code>i + 1</code> items in total, so drawing <code>j = random.randint(0, i)</code> picks uniformly from{' '}
                <code>i + 1</code> integers. Checking <code>j &lt; k</code> simultaneously does two jobs at once: it
                accepts the new item with probability <MathFormula tex="k/(i+1)" />, and it selects the exact victim
                slot <code>reservoir[j]</code> uniformly among the <MathFormula tex="k" /> existing residents.
              </p>
              <p>
                Walk through the two-step induction below to confirm that every older item{' '}
                <MathFormula tex="x_t" /> keeps the exact same probability. For <MathFormula tex="x_t" /> to be kicked
                out at step <MathFormula tex="i" />, the single random draw <code>j</code> must land specifically on{' '}
                <MathFormula tex="x_t" />’s slot—a <MathFormula tex="1/(i+1)" /> event. Surviving that eviction
                multiplies <MathFormula tex="k/i" /> by <MathFormula tex="i/(i+1)" />, yielding{' '}
                <MathFormula tex="k/(i+1)" />.
              </p>
              <p>
                That gives an exact unweighted sample without replacement in <MathFormula tex="O(k)" /> space (and for
                weighted streams, assigning each item a key <MathFormula tex="u_i^{1/w_i}" /> inside a size-
                <MathFormula tex="k" /> min-heap achieves the weighted generalization). Next, let’s ask a practical
                performance question: why call the Random Number Generator on every single rejected item?
              </p>
            </>
          ),
          terms: ['Reservoir Sampling', 'Algorithm R'],
          references: [
            {
              label: 'Random Sampling with a Reservoir',
              authors: 'Vitter, J. S.',
              venue: 'ACM Transactions on Mathematical Software (TOMS), 11(1), 37–57',
              year: 1985,
            },
          ],
        },
        {
          id: 'reservoir-algorithm-l',
          title: 'Li’s Algorithm L: O(k(1 + log(N/k))) Geometric Skip Jumps',
          subtitle: 'Why call a Random Number Generator (RNG) N times when 99.99% of late stream items are rejected?',
          tag: 'Mechanism · Skip-Scan Optimization',
          fragments: 1,
          takeaway:
            'Sampling the exact geometric number of skipped items directly cuts RNG calls and branch work from O(N) down to O(k(1 + log(N/k))).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AlgorithmRvsLSvg />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Algorithm L (Kim-Hung Li, 1994)"
                  filename="reservoir_l.py"
                  language="python"
                  code={ALG_L_CODE}
                  steps={[
                    {
                      title: 'Maintain Upper-Bound Acceptance Parameter W',
                      lines: [6, 14],
                      tag: 'Order Statistic',
                      explanation:
                        'W tracks exp(ln(U)/k), the distribution of the largest of k uniforms; each accepted item shrinks W geometrically.',
                    },
                    {
                      title: 'Compute Geometric Skip Gap in O(1)',
                      lines: [9, 10, 11],
                      tag: 'O(k log(N/k))',
                      explanation:
                        'floor(ln(rand()) / ln(1 - W)) gives the exact number of rejected items to jump over—vital when seeking on columnar files or parquet blocks.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think about what Algorithm R does near the end of a billion-event stream when sampling{' '}
                <MathFormula tex="k = 1000" /> items: the acceptance probability <MathFormula tex="k/(i+1)" /> is
                roughly <MathFormula tex="0.0001\%" />. That means Algorithm R wastes 999,999 out of every million
                Random Number Generator (RNG) calls just to answer “no, skip it.” The top row of the diagram illustrates
                this per-item tax across ten consecutive slots.
              </p>
              <p>
                Kim-Hung Li’s Algorithm L (bottom row) flips the question around: instead of flipping a biased coin at
                every item, ask directly <em>“how many consecutive items will be rejected before the next swap?”</em>{' '}
                Using the order-statistic threshold parameter <code>w</code> (maintained in line 6 and shrunk in line
                14), line 9 draws that entire geometric skip gap in a single <MathFormula tex="O(1)" /> formula and
                leaps straight to the next winning item.
              </p>
              <p>
                The output distribution is mathematically identical to Algorithm R, yet the savings are staggering: for{' '}
                <MathFormula tex="N = 10^9" /> and <MathFormula tex="k = 1000" />, RNG calls plummet from one billion
                down to roughly <MathFormula tex="k \ln(N/k) \approx 13{,}800" />—over 70,000 times fewer draws! Better
                still, on columnar files or indexed logs, <code>advance_stream_by</code> can seek right past unread
                disk blocks.
              </p>
            </>
          ),
          terms: ['Algorithm L', 'Random Number Generator (RNG)'],
          references: [
            {
              label: 'Reservoir-Sampling Algorithms of Time Complexity O(n(1 + log(N/n)))',
              authors: 'Li, K.-H.',
              venue: 'ACM Transactions on Mathematical Software (TOMS), 20(4), 481–493',
              year: 1994,
            },
          ],
        },
        {
          id: 'check-reservoir-sampling',
          title: 'Diagnostic Check: Algorithm R vs. Algorithm L',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Algorithm L generates the exact same distribution as Algorithm R while jumping rejected items in O(k(1 + log(N/k))) RNG calls.',
          visual: (
            <CheckQuestion
              scenario="A telemetry pipeline samples k = 500 traces uniformly from a stream of N = 10^8 events stored in an indexed log where seeking forward skips uninspected blocks without Random Number Generator (RNG) calls."
              prompt="Why does switching from Vitter's Algorithm R to Li's Algorithm L dramatically cut CPU overhead?"
              options={[
                {
                  id: 'a',
                  label: 'Algorithm R skips elements using geometric gaps of O(log N)',
                  detail: 'Geometric skips avoid inspecting rejected items in Algorithm R.',
                },
                {
                  id: 'b',
                  label: 'Uniform reservoir sampling requires two passes to find N',
                  detail: 'The denominator N must be known before choosing probabilities.',
                },
                {
                  id: 'c',
                  label: 'Algorithm L draws O(k(1 + log(N/k))) random skip lengths',
                  detail: 'Rejected items are jumped directly without per-item RNG calls.',
                },
                {
                  id: 'd',
                  label: 'Algorithm L swaps only when the incoming key beats max hash',
                  detail: 'A min-heap of k hash tags keeps memory bounded to O(k log N).',
                },
              ]}
              correctId="c"
              explanation="Algorithm R calls the RNG on all N = 10^8 items even when acceptance probability k/(i+1) approaches 0.0005%. Algorithm L draws exact geometric skip distances between accepted items, needing only O(k(1 + log(N/k))) RNG calls (~6,100 total) and producing the exact same uniform sample."
            />
          ),
          notes: (
            <>
              <p>
                Match each algorithm name to the exact mechanism it uses: one tests every single arriving element with
                a random draw, one jumps directly over rejected gaps, and the min-heap option describes weighted
                priority sampling rather than unweighted geometric jumping.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'minhash-and-lsh',
      number: '9.2.2',
      title: 'MinHash Jaccard Estimator & Locality-Sensitive Hashing (LSH)',
      depth: 'internals',
      summary:
        'Compress high-dimensional sets into O(k) MinHash signatures with unbiased Jaccard collisions, then use LSH banding to turn O(M^2) similarity search into sublinear bucket lookups.',
      prerequisites: ['Section 9.1.1 (Tail Bounds)'],
      terms: ['MinHash', 'Jaccard Similarity', 'Locality-Sensitive Hashing (LSH)', 'S-Curve Banding'],
      slides: [
        {
          id: 'minhash-lsh-onramp',
          title: 'Jaccard Similarity & LSH Banding: A Plain-English Primer',
          subtitle: 'Measure set overlap without storing full sets, and find near-duplicates without checking every pair',
          tag: 'Primer · Intuitive On-Ramp',
          fragments: 1,
          takeaway:
            'Jaccard similarity |A ∩ B| / |A ∪ B| equals the chance two sets share the smallest element under a random order; LSH banding sharpens that smooth probability into an S-curve bucket filter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <JaccardMinHashOnRampSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Pairwise Comparison Breaks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Comparing <MathFormula tex="M = 10^7" /> web pages pair-by-pair requires{' '}
                      <MathFormula tex="\binom{M}{2} \approx 5 \times 10^{13}" /> checks—impossible even on a huge
                      cluster. We need <em>two</em> tricks: tiny fixed-size summaries (<strong>MinHash</strong>) and
                      smart bucketing that puts similar summaries together (<strong>LSH</strong>).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      The Core LSH Banding Idea
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Split a <MathFormula tex="k = b \times r" /> row signature into <MathFormula tex="b" /> short
                      chunks (“bands”) of <MathFormula tex="r" /> rows each. Two pages become a candidate pair if{' '}
                      <em>at least one</em> band matches identically—turning a smooth line into the steep S-curve bars
                      above!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you run a search engine and want to detect near-duplicate documents. First, how do you score
                how similar two sets of words or short phrases are? The left panel introduces{' '}
                <strong>Jaccard similarity</strong>: divide the number of shared items by the total number of distinct
                items across both sets. For <code>A = {'{cat, dog, fox, owl}'}</code> and{' '}
                <code>B = {'{dog, fox, bee}'}</code>, two words overlap out of five unique words, giving{' '}
                <MathFormula tex="J(A, B) = 2/5 = 0.40" />.
              </p>
              <p>
                Here is the magic connection behind <strong>MinHash</strong>: imagine randomly shuffling all five union
                words into a list and recording the <em>first</em> word from <code>A</code> and the <em>first</em> word
                from <code>B</code>. Every union word is equally likely to sit at the very front, so both sets record
                the exact same word precisely when the winner lies in the overlap <code>{'{dog, fox}'}</code>—probability{' '}
                <MathFormula tex="2/5" />!
              </p>
              <p>
                The right panel previews why <strong>Locality-Sensitive Hashing (LSH)</strong> banding matters next.
                With <MathFormula tex="b = 20" /> bands of <MathFormula tex="r = 5" /> rows, dissimilar pairs at{' '}
                <MathFormula tex="s = 0.2" /> collide only 0.6% of the time, while near-duplicates at{' '}
                <MathFormula tex="s = 0.8" /> collide 99.96% of the time—acting like a crisp yes/no filter that avoids
                quadratic comparisons.
              </p>
            </>
          ),
          terms: ['Jaccard Similarity', 'MinHash', 'Locality-Sensitive Hashing (LSH)'],
        },
        {
          id: 'minhash-jaccard-estimator',
          title: 'MinHash: Unbiased Jaccard Similarity in O(k) Fixed Space',
          subtitle: 'Compress million-shingle documents into k integer minimums whose collision fraction estimates |A ∩ B| / |A ∪ B|',
          tag: 'Internals · Set Sketching',
          fragments: 2,
          takeaway:
            'For a random permutation (or min-wise independent hash h), min h(A) == min h(B) occurs iff the global minimum of A ∪ B lies in A ∩ B, which happens with probability J(A, B).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MinHashSignatureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why Permutation Minimums Equal Jaccard</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="x^* = \arg\min_{x \in A \cup B} \pi(x)" /> under a uniform permutation{' '}
                      <MathFormula tex="\pi" />. Every element in <MathFormula tex="A \cup B" /> is equally likely to
                      be <MathFormula tex="x^*" />, and <MathFormula tex="\min \pi(A) = \min \pi(B)" /> holds if and
                      only if <MathFormula tex="x^* \in A \cap B" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Standard Error &amp; One-Permutation Optimization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Averaging <MathFormula tex="k" /> independent hashes yields standard error{' '}
                      <MathFormula tex="\sigma = \sqrt{J(1-J)/k} \le \frac{1}{2\sqrt{k}}" /> (<MathFormula tex="k=400" />{' '}
                      gives <MathFormula tex="\sigma \le 0.025" />). <em>Bottom-k</em> MinHash computes{' '}
                      <MathFormula tex="k" /> smallest values from a single hash pass!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the Venn diagram on the left paired with the five-row signature table on the right. Instead of
                storing a gigantic set of shingles for each web page, we apply <MathFormula tex="k" /> independent hash
                functions (simulating random permutations) and save only the <em>minimum</em> hash value produced by
                each function. Every row is an independent Bernoulli trial that matches between <MathFormula tex="A" />{' '}
                and <MathFormula tex="B" /> with probability exactly <MathFormula tex="J(A, B)" />.
              </p>
              <p>
                Why can elements outside <MathFormula tex="A \cup B" /> be ignored completely? Because they never enter
                either <MathFormula tex="\min \pi(A)" /> or <MathFormula tex="\min \pi(B)" />. Within{' '}
                <MathFormula tex="A \cup B" />, if the smallest hash sits in <MathFormula tex="A \setminus B" /> then{' '}
                <MathFormula tex="\min \pi(A) < \min \pi(B)" />; if it sits in <MathFormula tex="B \setminus A" /> then
                the reverse holds. Only when it lands in <MathFormula tex="A \cap B" /> do both minimums agree—so in
                the table, 3 matching rows out of 5 estimate <MathFormula tex="\hat{J}(A, B) = 0.60" />.
              </p>
              <p>
                Because the <MathFormula tex="k" /> rows are independent, variance drops as{' '}
                <MathFormula tex="1/k" /> and standard error drops as <MathFormula tex="1/(2\sqrt{k})" />—storing just
                128 64-bit integers uses 1 KB per document regardless of original document size. Next, let’s derive
                the exact LSH banding formula so we never have to compare all pairs of signatures.
              </p>
            </>
          ),
          terms: ['MinHash', 'Jaccard Similarity'],
          references: [
            {
              label: 'On the Resemblance and Containment of Documents',
              authors: 'Broder, A. Z.',
              venue: 'Compression and Complexity of Sequences (SEQUENCES), IEEE',
              year: 1997,
            },
          ],
        },
        {
          id: 'lsh-banding-s-curve',
          title: 'Locality-Sensitive Hashing (LSH): Banding & S-Curve Amplification',
          subtitle: 'Avoid O(M^2) pairwise signature scans by hashing b bands of r rows into candidate buckets',
          tag: 'Internals · Sublinear Retrieval',
          fragments: 1,
          takeaway:
            'Partitioning k = b*r MinHash rows into b bands of r rows turns collision probability into 1 - (1 - s^r)^b, sharpening into a steep step filter around s* ~ (1/b)^(1/r).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Deriving the LSH Banding S-Curve Probability"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'All r Rows in One Band Must Match (AND Amplification)',
                    tex: '\\Pr[\\text{band}_j(A) = \\text{band}_j(B)] = s^r \\quad (\\text{where } s = J(A, B))',
                    note: 'A single band acts like an r-way AND gate, suppressing low similarity s (e.g., 0.2^5 = 0.00032).',
                  },
                  {
                    label: 'At Least One of b Bands Matches (OR Amplification)',
                    tex: '\\Pr[\\text{candidate}(A, B)] = 1 - \\left(1 - s^r\\right)^b',
                    note: 'Hash each b-th band vector of length r into a hash table; any collision emits (A, B) as a candidate pair.',
                  },
                  {
                    label: 'Steep Inflection Threshold s*',
                    tex: 's^* \\approx \\left(\\frac{1}{b}\\right)^{1/r}',
                    note: 'Example: k = 100 rows as b = 20 bands of r = 5 rows gives threshold s* = (1/20)^(1/5) = 0.549: s=0.2 collides 0.6%, while s=0.8 collides 99.96%!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Tuning False Positives vs. False Negatives">
                  Increasing <strong>rows per band</strong> <MathFormula tex="r" /> (for fixed <MathFormula tex="k" />)
                  shifts <MathFormula tex="s^*" /> upward, eliminating false positives at the risk of missing borderline
                  pairs. Increasing <strong>bands</strong> <MathFormula tex="b" /> shifts <MathFormula tex="s^*" />{' '}
                  downward, maximizing recall before exact verification on candidates.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the three-step AND–OR construction in the derivation above. First, group{' '}
                <MathFormula tex="k = br" /> MinHash rows into <MathFormula tex="b" /> bands of <MathFormula tex="r" />{' '}
                rows each. Hash every band vector into its own hash table. Because two documents land in the same bucket
                for band <MathFormula tex="j" /> only if <em>all</em> <MathFormula tex="r" /> rows agree, low-similarity
                pairs are crushed down as <MathFormula tex="s^r" />—an AND gate.
              </p>
              <p>
                Second, emit <MathFormula tex="(A, B)" /> as a candidate pair if they collide in <em>at least one</em>{' '}
                of the <MathFormula tex="b" /> bands—an OR gate. The complement of “no band matches” gives the famous
                S-curve <MathFormula tex="1 - (1 - s^r)^b" />. High-similarity pairs get <MathFormula tex="b" />{' '}
                independent chances to match, pushing their recall right up near 100%, while low-similarity pairs stay
                suppressed.
              </p>
              <p>
                Step 3 locates the steep inflection point at <MathFormula tex="s^* \approx (1/b)^{1/r}" />. In
                production systems, you always verify emitted candidate pairs with exact Jaccard scoring on the
                original sets or full signatures—so LSH simply acts as a fast sublinear pre-filter. Test your intuition
                for tuning <MathFormula tex="(b, r)" /> on the next slide!
              </p>
            </>
          ),
          terms: ['Locality-Sensitive Hashing (LSH)', 'S-Curve Banding'],
          references: [
            {
              label: 'Approximate Nearest Neighbors: Towards Removing the Curse of Dimensionality',
              authors: 'Indyk, P., & Motwani, R.',
              venue: 'ACM Symposium on Theory of Computing (STOC)',
              year: 1998,
            },
          ],
        },
        {
          id: 'check-minhash-lsh',
          title: 'Diagnostic Check: Tuning Locality-Sensitive Hashing (LSH) Bands (b, r)',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'Higher r raises the S-curve cutoff s* ~ (1/b)^(1/r), aggressively filtering out low-Jaccard false positives.',
          visual: (
            <CheckQuestion
              scenario="Your deduplication service uses k = 100 MinHash rows split into b = 25 bands of r = 4 rows (threshold s* ~ 0.45). Too many false-positive document pairs with Jaccard s = 0.25 are colliding and overloading the exact verifier."
              prompt="How should you re-partition the same k = 100 MinHash rows to suppress s = 0.25 collisions while keeping s >= 0.85 pairs?"
              options={[
                {
                  id: 'a',
                  label: 'Decrease r to 2 and increase b to 50 for steeper cutoff',
                  detail: 'Smaller row bands narrow the transition around threshold s*.',
                },
                {
                  id: 'b',
                  label: 'Compute exact pairwise Jaccard across all M^2 pairs first',
                  detail: 'Exact scoring prevents band collisions on dissimilar pairs.',
                },
                {
                  id: 'c',
                  label: 'Keep b*r constant while reducing r to suppress noise pairs',
                  detail: 'Fewer rows per band reject low-similarity pairs exponentially.',
                },
                {
                  id: 'd',
                  label: 'Increase rows per band r to shift s* ~ (1/b)^(1/r) higher',
                  detail: 'More matching rows per band filter out low-Jaccard pairs.',
                },
              ]}
              correctId="d"
              explanation="At b=25, r=4, pairs with s=0.25 collide with prob 1 - (1 - 0.25^4)^25 = 9.3%. Switching to b=20 bands of r=5 rows shifts the threshold s* ~ (1/20)^(1/5) = 0.55 and drops s=0.25 collisions to 1 - (1 - 0.25^5)^20 = 1.9% while keeping s=0.85 recall above 99.98%."
            />
          ),
          notes: (
            <>
              <p>
                Ask whether lowering or raising <MathFormula tex="r" /> makes it harder for a pair with{' '}
                <MathFormula tex="s = 0.25" /> to match an entire band identically. Remember that inside each band,{' '}
                <MathFormula tex="s^r" /> is an AND gate—so test a quick number like{' '}
                <MathFormula tex="0.25^2" /> versus <MathFormula tex="0.25^5" /> before choosing.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'misra-gries-sota-and-lab',
      number: '9.2.3',
      title: 'Misra–Gries Heavy Hitters, Production Sketches & Interactive Lab',
      depth: 'sota',
      summary:
        'Prove deterministic O(k)-space heavy-hitter tracking via Misra–Gries, contrast deterministic vs. probabilistic production sketches (Count–Min Sketch, HyperLogLog), and run the Step-0 POE Lab.',
      prerequisites: [
        'Section 9.1.2 (Quickselect & Karger Min-Cut)',
        'Section 9.2.1 (Reservoir Sampling)',
        'Section 9.2.2 (MinHash & LSH)',
      ],
      terms: ['Misra–Gries Summary', 'Heavy Hitters', 'Count–Min Sketch (CMS)', 'HyperLogLog (HLL)'],
      slides: [
        {
          id: 'misra-gries-onramp',
          title: 'Heavy Hitters & Counter Cancellation: Plain-English Primer',
          subtitle: 'Find every item appearing more than N/k times without storing a count for every key',
          tag: 'Primer · Intuitive On-Ramp',
          fragments: 1,
          takeaway:
            'Crossing out k distinct items together can happen at most floor(N/k) times—so any heavy hitter with frequency > N/k can never be cancelled down to zero.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MisraGriesOnRampSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Count–Min Sketch (CMS) in One Line</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A compact fixed-size grid of hashed counters. Each item adds <code>+1</code> to one bucket per
                      row; querying takes the <strong>minimum</strong> row count. Collisions can only add noise, so
                      CMS slightly <em>overestimates</em> counts—never underestimates.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      HyperLogLog (HLL) in One Line
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Estimates how many <em>distinct</em> items appeared by tracking the longest run of leading zero
                      bits seen across hashed values: seeing 10 leading zeros suggests roughly{' '}
                      <MathFormula tex="2^{10}" /> unique items—using only ~1.5 KB of RAM!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a router sees millions of network flows and asks: which flows exceed{' '}
                <MathFormula tex="N/k" /> of all traffic (the <strong>heavy hitters</strong>)? Tracking an exact map of
                every flow takes gigabytes. The <strong>Misra–Gries</strong> idea solves this with zero randomness by
                turning it into a vote-cancellation game, illustrated on the 8-item stream above with{' '}
                <MathFormula tex="k = 3" /> (threshold <MathFormula tex="> 8/3 = 2.67" />).
              </p>
              <p>
                Whenever <MathFormula tex="k = 3" /> <em>distinct</em> items appear together, imagine grouping them
                into a triple and crossing all three out at once: first <code>{'{A, B, C}'}</code>, then{' '}
                <code>{'{A, D, E}'}</code>. Each cross-out deletes 3 items from a stream of 8, so at most{' '}
                <MathFormula tex="\lfloor 8/3 \rfloor = 2" /> cross-outs can ever happen! Because <code>A</code> appears
                4 times—more than 2—it is mathematically impossible to cancel all copies of <code>A</code>, leaving{' '}
                <code>A: 2</code> standing at the end.
              </p>
              <p>
                The two cards below give a plain-English preview of two sibling sketches we will compare in a moment:
                Count–Min Sketch for point-frequency queries and HyperLogLog for distinct counts. First, let’s trace
                the exact Misra–Gries code step by step.
              </p>
            </>
          ),
          terms: ['Misra–Gries Summary', 'Heavy Hitters'],
        },
        {
          id: 'misra-gries-heavy-hitters',
          title: 'Deterministic Heavy Hitters: Misra–Gries k-Counter Summary',
          subtitle: 'Generalize Boyer–Moore majority vote to find every item with frequency f_x > N / k in strict O(k) memory',
          tag: 'SOTA · Deterministic Streaming',
          fragments: 1,
          takeaway:
            'Every full-map decrement deletes k distinct items from the stream, happening <= N/k times and guaranteeing f_x - N/k <= c_x <= f_x with zero false negatives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Misra–Gries Heavy Hitters (k - 1 Counters)"
                filename="misra_gries.py"
                language="python"
                code={MISRA_GRIES_CODE}
                steps={[
                  {
                    title: 'Increment Existing Key or Allocate Free Slot',
                    lines: [4, 5, 6, 7],
                    tag: 'O(1) Update',
                    explanation:
                      'If x is tracked, increment its count; otherwise if fewer than k - 1 keys are stored, insert x with count 1.',
                  },
                  {
                    title: 'Decrement All k - 1 Counters Together',
                    lines: [8, 9, 10, 11, 12],
                    tag: 'Key Invariant',
                    explanation:
                      'When a k-th distinct key arrives on a full map, decrementing all k - 1 keys plus discarding the incoming item removes k distinct items simultaneously.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Misra–Gries Trace on Stream [A, B, C, A, D, A, E, A] (N = 8, k = 3, Max 2 Slots)"
                  columns={['State Field', 'Snapshot', 'Transition']}
                  steps={[
                    {
                      label: 'Read A, B',
                      summary: 'Both A and B fit in the k - 1 = 2 counter slots.',
                      state: {
                        StreamSeen: '[A, B]',
                        Counters: '{A: 1, B: 1}',
                        DecrementRounds: '0',
                      },
                    },
                    {
                      label: 'Arrive C (Full)',
                      summary: '3rd distinct key triggers decrement of {A, B, C}; both counters drop to 0 and evict.',
                      status: 'fault',
                      state: {
                        StreamSeen: '[A, B, C]',
                        Counters: '{} (evicted A, B)',
                        DecrementRounds: '1 (3 items removed)',
                      },
                    },
                    {
                      label: 'Read A, D, A, E',
                      summary: 'A reaches 2, D is 1, then E triggers 2nd decrement leaving A=1 and evicting D.',
                      state: {
                        StreamSeen: '[..., A, D, A, E]',
                        Counters: '{A: 1}',
                        DecrementRounds: '2 (6 items removed)',
                      },
                    },
                    {
                      label: 'Final A (N=8)',
                      summary: 'A ends at c_A = 2 >= f_A - N/3 = 4 - 2.67 = 1.33. Never misses a heavy hitter!',
                      status: 'ok',
                      state: {
                        StreamSeen: '[A, B, C, A, D, A, E, A]',
                        Counters: '{A: 2}',
                        DecrementRounds: '2 (<= floor(8/3))',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the Python code alongside the four-step trace below it. We only ever allocate at most{' '}
                <MathFormula tex="k - 1" /> dictionary entries (for <MathFormula tex="k = 3" />, just two slots—note
                that <MathFormula tex="k = 2" /> reduces directly to Boyer–Moore majority voting with a single
                counter). When a tracked key arrives, increment it; when a new key arrives and a slot is free, insert
                it with count 1; only when the map is completely full do lines 9–12 decrement every stored key by 1 and
                delete zeroes.
              </p>
              <p>
                Watch step 2 (<code>Arrive C</code>) in the trace: discarding <code>C</code> while decrementing{' '}
                <code>A</code> and <code>B</code> removes three distinct items at once, so{' '}
                <code>DecrementRounds</code> rises to 1. Step 3 removes three more distinct items{' '}
                <code>{'{A, D, E}'}</code>, bringing the total to 2 rounds (6 items removed out of 8). Step 4 adds the
                final <code>A</code>, leaving <MathFormula tex="c_A = 2" />.
              </p>
              <p>
                Set <MathFormula tex="k = \lceil 1/\varepsilon \rceil" /> to guarantee zero false negatives for every
                key exceeding <MathFormula tex="\varepsilon N" /> in <MathFormula tex="O(1/\varepsilon)" /> words—with
                zero randomness! One subtlety: a rare key arriving at the very end can survive in the map (a false
                positive), and a true heavy hitter’s counter can drop as low as <MathFormula tex="f_x - N/k" />. If you
                need exact counts for the survivors, run a second pass counting only those <MathFormula tex="k - 1" />{' '}
                candidates.
              </p>
            </>
          ),
          terms: ['Misra–Gries Summary', 'Heavy Hitters'],
          references: [
            {
              label: 'Finding Repeated Elements',
              authors: 'Misra, J., & Gries, D.',
              venue: 'Science of Computer Programming, 2(2), 143–152',
              year: 1982,
            },
          ],
        },
        {
          id: 'production-sketches-sota',
          title: 'Production Streaming Sketches: Misra–Gries, Count–Min Sketch & HyperLogLog',
          subtitle: 'Memory scaling at 1% relative error (eps = 0.01) over a 100M-event telemetry stream',
          tag: 'SOTA · Sketch Trade-Offs',
          fragments: 1,
          takeaway:
            'Misra–Gries gives deterministic heavy-hitter guarantees, Count–Min Sketch (CMS) supports mergeable point-frequency queries, and HyperLogLog (HLL) tracks distinct cardinality in ~1.5 KB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Sketch Memory Footprint at eps = 0.01 (1% Error) Over 100M Unique-Candidate Events"
                defaultScale="log"
                items={[
                  {
                    label: 'Exact HashMap',
                    sublabel: 'O(N) keys x 32 bytes',
                    value: 3200000,
                    displayValue: '~3.2 GB',
                    tone: 'danger',
                  },
                  {
                    label: 'Count–Min Sketch (CMS)',
                    sublabel: 'w = ceil(e/eps) x d = ln(1/delta) counters (delta=0.001)',
                    value: 7.6,
                    displayValue: '~7.6 KB',
                    tone: 'accent',
                  },
                  {
                    label: 'Misra–Gries Summary',
                    sublabel: 'k = 1/eps = 100 counters (deterministic)',
                    value: 3.2,
                    displayValue: '~3.2 KB',
                    tone: 'ok',
                  },
                  {
                    label: 'HyperLogLog (HLL)',
                    sublabel: '2048 6-bit registers (1.04 / sqrt(m) ~ 2.3% std err)',
                    value: 1.5,
                    displayValue: '~1.5 KB',
                    tone: 'purple',
                  },
                ]}
                footnote="Log10 scale in KB: sublinear sketches compress gigabyte telemetry tables into L1-cache-resident arrays."
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Mergeability & Distributed Telemetry (ClickHouse, Redis, DataSketches)">
                  <strong>Count–Min Sketch (CMS)</strong> is linear—summing two shard sketches element-wise yields the
                  exact global sketch, answering point queries <MathFormula tex="\hat{f}_x \le f_x + \varepsilon N" />{' '}
                  via row-minimums. <strong>HyperLogLog (HLL)</strong> merges via element-wise <code>max</code> of
                  leading-zero registers (used in Redis <code>PFADD</code>/<code>PFCOUNT</code>), while{' '}
                  <strong>Misra–Gries</strong> requires merge-and-prune passes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause to appreciate the six-order-of-magnitude leap on this log-scale chart. An exact hash map storing
                100 million candidate keys eats roughly 3.2 GB of RAM—completely impractical inside a router ASIC or
                fast per-shard metric collector. By contrast, all three streaming sketches fit comfortably inside a
                single CPU core’s L1 data cache: 7.6 KB for Count–Min Sketch, 3.2 KB for Misra–Gries, and just 1.5 KB
                for HyperLogLog.
              </p>
              <p>
                Choosing the right sketch comes down to <strong>question type</strong> and{' '}
                <strong>error direction</strong>. Misra–Gries is completely deterministic and lists heavy hitters, but
                its error runs strictly downward (<MathFormula tex="f_x - N/k \le \hat{f}_x \le f_x" />). Count–Min
                Sketch answers arbitrary point-frequency queries and supports effortless distributed addition across
                shards, but hash collisions push its error strictly upward (
                <MathFormula tex="f_x \le \hat{f}_x \le f_x + \varepsilon N" />).
              </p>
              <p>
                HyperLogLog solves a different problem altogether—counting distinct elements—and merges across shards
                via element-wise <code>max</code>. Next, jump into the interactive lab to step through all four
                mechanisms from Chapter 9 with live predictions before finishing with the final diagnostic check.
              </p>
            </>
          ),
          terms: ['Count–Min Sketch (CMS)', 'HyperLogLog (HLL)'],
          references: [
            {
              label: 'An Improved Data Stream Summary: The Count-Min Sketch and its Applications',
              authors: 'Cormode, G., & Muthukrishnan, S.',
              venue: 'Journal of Algorithms, 55(1), 58–75',
              year: 2005,
            },
            {
              label: 'HyperLogLog: the analysis of a near-optimal cardinality estimation algorithm',
              authors: 'Flajolet, P., Fusy, É., Gandouet, O., & Meunier, F.',
              venue: 'Discrete Mathematics & Theoretical Computer Science (AofA)',
              year: 2007,
            },
          ],
        },
        {
          id: 'randomized-sketch-lab-slide',
          title: 'Interactive Lab: Randomized Algorithms & Streaming Sketches',
          subtitle: 'Predict at Step 0, then trace Karger Min-Cut, Reservoir Sampling, MinHash LSH, and Misra–Gries',
          tag: 'Interactive Lab · Ch 9',
          fragments: 0,
          takeaway:
            'Every randomized and streaming algorithm trades exact deterministic memory or worst-case guarantees for mathematically bounded error invariants.',
          visual: <RandomizedSketchLab />,
          notes: (
            <>
              <p>
                Lock in a prediction at Step 0 for each preset before stepping forward:
              </p>
              <ol>
                <li>
                  <strong>Karger Min-Cut:</strong> Confirm why internal contractions preserve the 2-edge cut and verify
                  the <MathFormula tex="1/\binom{n}{2}" /> survival bound.
                </li>
                <li>
                  <strong>Reservoir Alg R:</strong> Trace each slot swap and skip to check{' '}
                  <MathFormula tex="k/(i+1)" /> uniformity.
                </li>
                <li>
                  <strong>MinHash + LSH:</strong> Observe how one matching 3-row band triggers a candidate pair under{' '}
                  <MathFormula tex="1 - (1 - s^r)^b" />.
                </li>
                <li>
                  <strong>Misra–Gries k=3:</strong> Watch two decrement rounds leave{' '}
                  <MathFormula tex="c_A = 2 \ge f_A - N/3" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-streaming-sketches',
          title: 'Diagnostic Check: Misra–Gries vs. Probabilistic Sketches',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 9.2.3',
          fragments: 0,
          takeaway:
            'Misra–Gries deterministically guarantees zero false negatives for f_x > N/k in O(k) space, underestimating counts by at most N/k.',
          visual: (
            <CheckQuestion
              scenario="A network router must emit every flow exceeding 5% of total packet volume (f_x > N/20) using bounded O(k) memory and zero probability of missing a true heavy hitter—even under adversarial packet streams."
              prompt="Which streaming summary satisfies this zero-false-negative deterministic guarantee, and what caveat applies?"
              options={[
                {
                  id: 'a',
                  label: 'Count-Min Sketch guarantees zero false positives on point queries',
                  detail: 'Hash collisions cancel out when taking the minimum across rows.',
                },
                {
                  id: 'b',
                  label: 'Misra-Gries catches all f_x > N/k keys with c_x >= f_x - N/k',
                  detail: 'Surviving keys may include false positives, needing a 2nd pass.',
                },
                {
                  id: 'c',
                  label: 'HyperLogLog outputs exact top-k heavy hitters in 1.5 KB of RAM',
                  detail: 'Leading-zero registers track item frequencies without hash maps.',
                },
                {
                  id: 'd',
                  label: 'Misra-Gries requires i.i.d. random hashes to avoid overcounting',
                  detail: 'Universal hashing prevents adversarial frequency underestimation.',
                },
              ]}
              correctId="b"
              explanation="Misra–Gries with k = 20 (19 counters) is completely deterministic—immune to hash-collision adversaries—and guarantees every item with f_x > N/20 remains in the map with c_x >= f_x - N/20 > 0 (zero false negatives). However, non-heavy items arriving late can survive in the map (false positives), so exact filtering requires a second pass."
            />
          ),
          notes: (
            <>
              <p>
                Match each sketch to two properties: whether it uses hash randomness (vulnerable to adversarial
                collisions or probabilistic error) and which direction its error runs—overestimation versus
                underestimation—when distinguishing heavy hitters from rare late arrivals.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
