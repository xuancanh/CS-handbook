import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { CapacityAndTailLatencyLab } from './labs/CapacityAndTailLatencyLab';

function QueueSaturationCliffSvg() {
  // Plot W / S = 1 / (1 - rho) cleanly across rho in [0.0 .. 0.92] inside viewBox 840x290
  const plotLeft = 86;
  const plotRight = 510;
  const plotTop = 44;
  const plotBottom = 240;
  const plotW = plotRight - plotLeft;
  const plotH = plotBottom - plotTop;
  const maxRatio = 12; // cap y-axis at 12x S (rho = 0.917)

  const rhoToX = (r: number) => plotLeft + r * plotW;
  const ratioToY = (ratio: number) => plotBottom - (Math.min(ratio, maxRatio) / maxRatio) * plotH;

  const curvePts: string[] = [];
  for (let i = 0; i <= 91; i += 2) {
    const r = i / 100;
    const ratio = 1 / (1 - r);
    curvePts.push(`${rhoToX(r).toFixed(1)},${ratioToY(ratio).toFixed(1)}`);
  }
  curvePts.push(`${rhoToX(0.917).toFixed(1)},${ratioToY(12).toFixed(1)}`);

  const callouts = [
    { r: 0.5, label: 'ρ=0.50 → 2×S', tone: 'var(--ok)', dx: -4, dy: 20 },
    { r: 0.75, label: 'ρ=0.75 → 4×S (knee)', tone: 'var(--accent)', dx: -68, dy: -12 },
    { r: 0.9, label: 'ρ=0.90 → 10×S', tone: 'var(--danger)', dx: -94, dy: -10 },
  ];

  return (
    <svg
      viewBox="0 0 840 290"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="M/M/1 queueing saturation curve showing response time multiplier 1 over 1 minus rho exploding past 75 percent utilization"
    >
      {/* Left plot panel */}
      <rect x="14" y="12" width="520" height="266" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        M/M/1 Normalized Latency W / S = 1 / (1 − ρ)
      </text>

      {/* Safe vs Danger background zones */}
      <rect x={plotLeft} y={plotTop} width={0.75 * plotW} height={plotH} fill="var(--ok-soft)" opacity="0.45" />
      <rect x={rhoToX(0.75)} y={plotTop} width={0.25 * plotW} height={plotH} fill="var(--danger-soft)" opacity="0.55" />

      {/* Grid lines */}
      {[2, 4, 6, 8, 10, 12].map((mult) => {
        const y = ratioToY(mult);
        return (
          <g key={mult}>
            <line x1={plotLeft} y1={y} x2={plotRight} y2={y} stroke="var(--border)" strokeDasharray="3 3" />
            <text x={plotLeft - 8} y={y + 4} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {mult}×S
            </text>
          </g>
        );
      })}

      {[0, 0.25, 0.5, 0.75, 0.9, 1.0].map((r) => {
        const x = rhoToX(r);
        return (
          <g key={r}>
            <line x1={x} y1={plotTop} x2={x} y2={plotBottom} stroke="var(--border)" strokeDasharray="3 3" />
            <text x={x} y={plotBottom + 16} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {Math.round(r * 100)}%
            </text>
          </g>
        );
      })}

      {/* Asymptote rho = 1 */}
      <line x1={plotRight} y1={plotTop} x2={plotRight} y2={plotBottom} stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x={plotRight - 6} y={plotTop + 14} textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ρ → 1.0 (∞)
      </text>

      {/* Axes */}
      <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotBottom} stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x={(plotLeft + plotRight) / 2} y={plotBottom + 31} textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-secondary)">
        Utilization ρ = λ / μ (Arrival Rate ÷ Service Capacity)
      </text>

      {/* Curve */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinejoin="round"
        points={curvePts.join(' ')}
      />

      {/* Key operating points */}
      {callouts.map((c) => {
        const cx = rhoToX(c.r);
        const cy = ratioToY(1 / (1 - c.r));
        return (
          <g key={c.label}>
            <circle cx={cx} cy={cy} r="5.5" fill={c.tone} stroke="var(--bg-elevated)" strokeWidth="1.5" />
            <rect x={cx + c.dx - 4} y={cy + c.dy - 12} width="102" height="17" rx="4" fill="var(--bg-elevated)" stroke={c.tone} strokeWidth="1" />
            <text x={cx + c.dx + 47} y={cy + c.dy} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={c.tone}>
              {c.label}
            </text>
          </g>
        );
      })}

      {/* Right explanation table */}
      <rect x="548" y="12" width="278" height="266" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="564" y="36" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why 75% Utilization Is the Knee
      </text>

      {[
        { rho: 'ρ = 50%', w: '2.0 × S', wait: '1.0 × S queue', tone: 'var(--ok)', bg: 'var(--ok-soft)' },
        { rho: 'ρ = 75%', w: '4.0 × S', wait: '3.0 × S queue', tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { rho: 'ρ = 90%', w: '10.0 × S', wait: '9.0 × S queue', tone: 'var(--warn)', bg: 'var(--warn-soft)' },
        { rho: 'ρ = 95%', w: '20.0 × S', wait: '19.0 × S queue', tone: 'var(--danger)', bg: 'var(--danger-soft)' },
        { rho: 'ρ = 99%', w: '100.0 × S', wait: '99.0 × S queue', tone: 'var(--danger)', bg: 'var(--danger-soft)' },
      ].map((row, idx) => {
        const y = 52 + idx * 42;
        return (
          <g key={row.rho}>
            <rect x="562" y={y} width="250" height="34" rx="6" fill={row.bg} stroke={row.tone} strokeWidth="1.2" />
            <text x="574" y={y + 21} fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.rho}
            </text>
            <text x="660" y={y + 15} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone}>
              W = {row.w}
            </text>
            <text x="660" y={y + 28} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              ({row.wait})
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function FanOutTailAmplificationSvg() {
  const shards = [
    { name: 'Shard 1', time: '7 ms', slow: false },
    { name: 'Shard 2', time: '9 ms', slow: false },
    { name: 'Shard 3', time: '8 ms', slow: false },
    { name: 'Shard 47 (P99 hit!)', time: '140 ms', slow: true },
    { name: 'Shard 50', time: '6 ms', slow: false },
  ];

  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Parallel fan-out barrier diagram showing one slow P99 leaf shard stalling the entire parent request and amplifying tail latency via 1 minus (1 minus p) to the power k"
    >
      <defs>
        <marker id="sysd-fo-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="sysd-fo-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Scatter-gather barrier */}
      <rect x="14" y="12" width="500" height="240" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="35" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Parallel Scatter–Gather Barrier (Parent Waits for Slowest Leaf)
      </text>

      <rect x="28" y="102" width="108" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="82" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Gateway API
      </text>
      <text x="82" y="146" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        k = 50 shards
      </text>
      <text x="82" y="159" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Waits 140 ms!
      </text>

      {/* Arrows routed clearly above/direct to shard boxes */}
      {shards.map((s, idx) => {
        const y = 52 + idx * 38;
        const barW = s.slow ? 176 : 36;
        return (
          <g key={s.name}>
            <line
              x1="136"
              y1="135"
              x2="196"
              y2={y + 14}
              stroke={s.slow ? 'var(--danger)' : 'var(--ok)'}
              strokeWidth="1.8"
              markerEnd={s.slow ? 'url(#sysd-fo-danger)' : 'url(#sysd-fo-ok)'}
            />
            <rect
              x="202"
              y={y}
              width="294"
              height="28"
              rx="6"
              fill={s.slow ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
              stroke={s.slow ? 'var(--danger)' : 'var(--border)'}
              strokeWidth="1.3"
            />
            <text x="212" y={y + 18} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {s.name}
            </text>
            <rect
              x="342"
              y={y + 8}
              width={barW * 0.65}
              height="12"
              rx="3"
              fill={s.slow ? 'var(--danger)' : 'var(--ok)'}
            />
            <text x="488" y={y + 18} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={s.slow ? 'var(--danger)' : 'var(--ok)'}>
              {s.time}
            </text>
          </g>
        );
      })}

      {/* Right: Exact formula summary */}
      <rect x="528" y="12" width="298" height="240" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="544" y="36" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Tail Math (Leaf p = 1% Slow)
      </text>
      <rect x="544" y="48" width="266" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="677" y="67" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        P(parent slow) = 1 − (1 − p)^k
      </text>
      <text x="677" y="83" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Even 1% leaf jitter dominates at large k
      </text>

      {[
        { k: 'k = 1 leaf', pct: '1.0%', tone: 'var(--ok)' },
        { k: 'k = 10 leaves', pct: '9.6%', tone: 'var(--accent)' },
        { k: 'k = 50 leaves', pct: '39.5%', tone: 'var(--warn)' },
        { k: 'k = 100 leaves', pct: '63.4%', tone: 'var(--danger)' },
      ].map((r, idx) => {
        const y = 104 + idx * 35;
        return (
          <g key={r.k}>
            <rect x="544" y={y} width="266" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="556" y={y + 18} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.k}
            </text>
            <text x="798" y={y + 18} textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
              {r.pct} slow parent
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const queueingAndTailLatencyTopic: Topic = {
  id: 'queueing-tail-latency-and-hedging',
  number: '2.2',
  title: 'Queueing Physics, Saturation Cliffs & Tail-Latency Engineering',
  summary:
    'Derive Little’s Law (L = λW), analyze the M/M/1 queueing saturation cliff as utilization ρ → 1, quantify parallel Fan-Out Tail Amplification, and deploy Dean & Barroso’s Hedged & Tied Requests in production.',
  status: 'ready',
  sections: [
    {
      id: 'littles-law-and-mm1-cliff',
      number: '2.2.1',
      title: 'Little’s Law & the M/M/1 Queueing Saturation Cliff',
      depth: 'mechanism',
      prerequisites: ['boe-capacity-and-use-red'],
      summary:
        'Connect arrival rate λ, mean sojourn time W, and in-flight concurrency L via Little’s Law, then see why M/M/1 queueing latency explodes nonlinearly as utilization approaches 100%.',
      terms: [
        "Little's Law",
        'Utilization (ρ)',
        'M/M/1 Queue',
        'Saturation Cliff',
      ],
      slides: [
        {
          id: 'littles-law-concurrency',
          title: 'Little’s Law (L = λW): Universal Concurrency Conservation',
          subtitle:
            'Linking arrival rate λ, mean time in system W, and in-flight concurrency L regardless of arrival or service distributions',
          tag: 'Mechanism · Queueing Conservation',
          takeaway:
            'L = λW holds for any stable queueing system: doubling downstream latency W doubles in-flight connections and memory L even when incoming RPS λ does not change.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Plain-English Variable Legend &amp; Tiny Coffee-Shop Intuition
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Picture a single ticket booth: <MathFormula tex="\lambda" /> = <strong>arrival rate</strong> (10
                  people/sec entering), <MathFormula tex="W" /> = <strong>average time inside</strong> (0.5 sec waiting
                  + being served), and <MathFormula tex="L" /> = <strong>people currently inside</strong> (
                  <MathFormula tex="10 \times 0.5 = 5" /> people). In servers, <MathFormula tex="\mu" /> is{' '}
                  <strong>service capacity</strong> (req/s) and <MathFormula tex="\rho = \lambda / \mu" /> is{' '}
                  <strong>utilization</strong> (fraction busy).
                </p>
              </div>
              <Derivation
                title="Deriving & Applying Little’s Law (L = λW) for Connection Pool Sizing"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Step 1 — Define the Three Stationary Quantities',
                    tex: '\\lambda = \\text{arrival rate (req/s)}, \\quad W = \\text{mean sojourn time (s)}, \\quad L = \\text{mean in-flight requests}',
                    note: 'Think of a coffee shop or an HTTP worker pool: λ is customers/sec walking in, W is queue + service time inside, and L is customers currently standing inside.',
                  },
                  {
                    label: 'Step 2 — Conservation Over Observation Window T',
                    tex: '\\text{Total request-seconds in } [0, T] = \\sum_{i=1}^{N(T)} W_i \\;\\approx\\; (\\lambda T) \\cdot W \\;\\implies\\; L = \\frac{\\text{Area}}{T} = \\lambda W',
                    note: 'Each request contributes W seconds to the area under the concurrency curve; dividing by T yields L = λW without assuming Poisson arrivals or exponential service!',
                  },
                  {
                    label: 'Step 3 — Sizing Connection Pools & Memory Headroom',
                    tex: '\\lambda = 10{,}000\\text{ RPS}, \\; W = 25\\text{ ms} \\;\\implies\\; L = 10{,}000 \\times 0.025 = 250\\text{ concurrent slots}',
                    note: 'If a single database stall pushes W from 25 ms to 250 ms at constant λ = 10k RPS, L leaps to 2,500 concurrent threads/sockets—exhausting pool limits immediately.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking the derivation steps 1–3:</strong> First lock in the three everyday symbols in the top
                card (<MathFormula tex="\lambda" />, <MathFormula tex="W" />, <MathFormula tex="L" />). In{' '}
                <strong>Step 1</strong>, observe that Little’s Law connects arrival rate to in-flight concurrency. In{' '}
                <strong>Step 2</strong>, each of the <MathFormula tex="\lambda T" /> requests arriving during window{' '}
                <MathFormula tex="T" /> stays in the system for <MathFormula tex="W" /> seconds, so dividing total
                request-seconds by <MathFormula tex="T" /> cancels <MathFormula tex="T" /> and leaves{' '}
                <MathFormula tex="L = \lambda W" />. In <strong>Step 3</strong>, plug in real API numbers: 10,000 RPS
                at 25 ms holds 250 active sockets—and if downstream latency spikes 10× to 250 ms, active sockets jump to
                2,500 even though incoming traffic did not change!
              </p>
              <p>
                Proven in full generality by John D. C. Little (1961), <MathFormula tex="L = \lambda W" /> requires{' '}
                <strong>zero</strong> distributional assumptions—it works for bursty traffic, heavy-tailed Garbage
                Collection (GC) pauses, and arbitrary scheduling orders as long as the system is stable (
                <MathFormula tex="\lambda < \mu" />).
              </p>
              <Callout kind="production" title="Hidden Danger: Thread Pools & Memory Exhaustion">
                Because <MathFormula tex="L = \lambda W" />, any slow downstream dependency increases{' '}
                <MathFormula tex="W" />, which multiplies <MathFormula tex="L" /> across every upstream caller. If your
                upstream reverse proxy allocates 1 MB per active request buffer, a 10× jump in downstream latency
                immediately inflates proxy RAM usage by 10×.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Proof for the Queuing Formula: L = λW',
              authors: 'Little, J. D. C.',
              venue: 'Operations Research, 9(3), pp. 383–387',
              year: 1961,
            },
          ],
        },
        {
          id: 'mm1-saturation-cliff',
          title: 'The M/M/1 Queueing Saturation Cliff (ρ → 1)',
          subtitle:
            'Poisson arrivals, exponential service, First-Come First-Served (FCFS), 1 server (M/M/1): why pushing utilization past 75% causes nonlinear latency explosions',
          tag: 'Mechanism · Queueing Nonlinearity',
          fragments: 2,
          takeaway:
            'In an M/M/1 queue, mean response time W = S / (1 − ρ) scales hyperbolically: going from 50% to 95% utilization multiplies latency by 10×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <QueueSaturationCliffSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Latency Explodes Before 100%</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Even when average arrival rate <MathFormula tex="\lambda" /> is below service rate{' '}
                      <MathFormula tex="\mu" />, random inter-arrival bursts momentarily exceed capacity. The server
                      cannot bank idle milliseconds from quiet moments—so queues accumulate with factor{' '}
                      <MathFormula tex="\frac{1}{1 - \rho}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Beyond M/M/1: M/G/1 Pollaczek–Khinchine &amp; Variance
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Sharing <MathFormula tex="c" /> servers (<MathFormula tex="M/M/c" />) lifts the knee to ~80–85%.
                      Under general service variance <MathFormula tex="C_s^2" /> (Garbage Collection pauses or disk seeks),{' '}
                      <strong>M/G/1 Pollaczek–Khinchine</strong> scales queue wait by{' '}
                      <MathFormula tex="\frac{1 + C_s^2}{2}" /> (and Kingman’s <MathFormula tex="G/G/1" /> by{' '}
                      <MathFormula tex="\frac{C_a^2 + C_s^2}{2}" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of the saturation curve &amp; table:</strong> Read the left plot from left to
                right. In the green safe zone (<MathFormula tex="\rho < 75\%" />), latency grows gently from{' '}
                <code>1×S</code> at idle to <code>2×S</code> at 50% load and <code>4×S</code> at the 75% knee. Crossing
                into the red zone sends the curve vertical toward the dashed asymptote at <MathFormula tex="\rho = 1" />.
                Look at the right-hand table to verify the jumps: moving from <code>90%</code> to <code>99%</code>{' '}
                adds only 9% more traffic yet multiplies queue wait 10× (from <code>9×S</code> to <code>99×S</code>)!
              </p>
              <p>
                <strong>M/M/1 assumptions:</strong> Poisson arrivals at rate <MathFormula tex="\lambda" />, exponential
                i.i.d. service times with mean <MathFormula tex="S = 1/\mu" /> (squared coefficient of variation{' '}
                <MathFormula tex="C_s^2 = 1" />), single server, and First-Come First-Served (FCFS) scheduling. With
                utilization <MathFormula tex="\rho = \lambda / \mu" />, mean sojourn time is:
              </p>
              <MathFormula tex="W = \frac{1}{\mu - \lambda} = \frac{S}{1 - \rho} = S + \underbrace{\frac{\rho}{1 - \rho} S}_{\text{M/M/1 } W_q}, \qquad W_{q,\text{M/G/1}} = \frac{\rho S}{1 - \rho} \cdot \frac{1 + C_s^2}{2}" display />
              <p>
                Notice how <strong>Pollaczek–Khinchine (M/G/1)</strong> collapses to <MathFormula tex="M/M/1" /> when{' '}
                <MathFormula tex="C_s^2 = 1" />: deterministic services (<MathFormula tex="C_s^2 = 0" />) halve queue
                wait, whereas heavy-tailed variance (<MathFormula tex="C_s^2 \gg 1" />) explodes{' '}
                <MathFormula tex="W_q" /> even at moderate <MathFormula tex="\rho" />. At{' '}
                <MathFormula tex="\rho = 0.50" /> (<MathFormula tex="M/M/1" />), queue wait equals{' '}
                <MathFormula tex="1 \times S" /> (vs. <MathFormula tex="9 \times S" /> at <MathFormula tex="\rho = 0.90" />{' '}
                and <MathFormula tex="99 \times S" /> at <MathFormula tex="\rho = 0.99" />)—and any blip pushing{' '}
                <MathFormula tex="\rho \ge 1" /> causes unbounded queue growth.
              </p>
            </>
          ),
          references: [
            {
              label: 'Queueing Systems, Volume 1: Theory',
              authors: 'Kleinrock, L.',
              venue: 'Wiley-Interscience',
              year: 1975,
            },
          ],
        },
        {
          id: 'check-littles-law-mm1',
          title: 'Diagnostic Check: Little’s Law & M/M/1 Utilization Cliff',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'Higher response time W inflates concurrency L = λW linearly, while higher utilization ρ inflates M/M/1 latency W hyperbolically via 1 / (1 − ρ).',
          visual: (
            <CheckQuestion
              scenario="An API worker pool runs at arrival rate λ = 800 RPS and mean service time S = 1 ms (capacity μ = 1,000 RPS, ρ = 0.80). A slow downstream query increases mean response time W from 5 ms to 20 ms while λ remains 800 RPS."
              prompt="By Little's Law (L = λW), what happens to in-flight concurrency L—and what happens to M/M/1 latency if λ instead rises from 800 to 950 RPS at S = 1 ms?"
              options={[
                {
                  id: 'a',
                  label: 'L stays constant at 4 requests; M/M/1 latency grows linearly by 19% to 6 ms',
                  detail: 'Arrival rate λ did not rise in the first case, and M/M/1 scales proportionally.',
                },
                {
                  id: 'b',
                  label: 'L drops from 16 to 4 requests; M/M/1 latency doubles to 10 ms at 950 RPS',
                  detail: 'Slower queries drain fewer workers, while raising ρ from 0.80 to 0.95 doubles W.',
                },
                {
                  id: 'c',
                  label: 'L rises to 160 requests; M/M/1 latency stays near 5 ms until ρ hits 100%',
                  detail: 'Sub-100% utilization absorbs bursts cleanly without queueing overhead.',
                },
                {
                  id: 'd',
                  label: 'L quadruples from 4 to 16 requests; M/M/1 latency jumps 4× from 5 to 20 ms',
                  detail: '800 × 0.020 s = 16 in-flight slots, and S / (1 − 0.95) = 20 ms vs. 5 ms.',
                },
              ]}
              correctId="d"
              explanation="By Little's Law (L = λW), at λ = 800 RPS: W = 0.005 s gives L = 4 concurrent requests, and W = 0.020 s gives L = 16 concurrent requests (4×). Separately, in an M/M/1 queue with S = 1 ms, raising λ from 800 RPS (ρ = 0.80, W = 1/(1−0.80) = 5 ms) to 950 RPS (ρ = 0.95, W = 1/(1−0.95) = 20 ms) multiplies latency 4× from a mere 19% traffic increase."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer breakdown:</strong> Option D correctly applies both laws: first, Little’s Law gives{' '}
                <MathFormula tex="L = 800 \times 0.005 = 4" /> slots growing 4× to{' '}
                <MathFormula tex="800 \times 0.020 = 16" /> slots when response time quadruples; second, M/M/1 latency
                leaps from <MathFormula tex="1 / (1 - 0.80) = 5\text{ ms}" /> to{' '}
                <MathFormula tex="1 / (1 - 0.95) = 20\text{ ms}" /> from just a 19% rise in arrivals! Option A forgets
                Little’s Law depends on <MathFormula tex="W" /> and treats M/M/1 as linear; Option B reverses the
                direction of <MathFormula tex="L" />; Option C ignores queueing below 100% load.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fanout-tail-and-hedged-requests',
      number: '2.2.2',
      title: 'Fan-Out Tail Amplification & Hedged / Tied Requests',
      depth: 'internals',
      prerequisites: ['littles-law-and-mm1-cliff'],
      summary:
        'See why parallel scatter–gather architectures amplify rare 1% leaf stalls into majority-case parent tail latency—and how Dean & Barroso (2013) cut tail latency using bounded Hedged and Tied Requests.',
      terms: [
        'Fan-Out Tail Amplification',
        'Hedged Requests',
        'Tied Requests',
        'Straggler Mitigation',
      ],
      slides: [
        {
          id: 'why-parallel-fanout-amplifies-tail',
          title: 'Why Parallel Fan-Out Turns Rare Leaf Slowdowns Into Common Failures',
          subtitle:
            'Motivating tail-at-scale math with small round numbers before examining scatter–gather barriers and hedged backups',
          tag: 'Concept · Tail-at-Scale On-Ramp',
          fragments: 3,
          takeaway:
            'Even when 99% of individual servers respond fast, waiting for dozens of them in parallel makes hitting at least one slow straggler the common case.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Small-Number Worked Example: Flipping a 1% Bad Coin k Times
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Suppose each backend shard takes <code>8 ms</code> 99% of the time, and hits a <code>120 ms</code>{' '}
                  pause <strong>1% of the time</strong> (<MathFormula tex="p = 0.01" />). For <code>k = 1</code> shard,
                  99% of requests stay fast. For <code>k = 10</code> parallel shards, all 10 stay fast with probability{' '}
                  <MathFormula tex="0.99^{10} \approx 90.4\%" /> (so <code>9.6%</code> are slow!). For{' '}
                  <code>k = 50</code> shards, <MathFormula tex="0.99^{50} \approx 60.5\%" /> stay fast—meaning{' '}
                  <strong>39.5% of user requests stall</strong>!
                </p>
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Scatter–Gather &amp; Stragglers</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Scatter–Gather</strong> splits one user search/feed query across <code>k</code> shards in
                      parallel and waits for every reply. A <strong>Straggler</strong> is any single shard delayed by
                      Garbage Collection (GC), disk compaction, or noisy neighbors.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Fan-Out Tail Amplification</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When a parent waits for all <code>k</code> independent leaves, parent slow probability is{' '}
                      <MathFormula tex="1 - (1 - p)^k" />. Rare leaf <MathFormula tex="P_{99}" /> jitter becomes the
                      parent’s everyday latency!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Hedged &amp; Tied Requests
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A <strong>Hedged Request</strong> fires a backup read to another replica only after waiting for the{' '}
                      <MathFormula tex="P_{95}" /> timer (capping extra load at ~5%). A <strong>Tied Request</strong>{' '}
                      links both copies so whichever starts first cancels its duplicate!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why does tail latency matter more in distributed systems than on one server?</strong> On one
                server, a 99th-percentile pause bothers 1% of requests. Once you shard a search index or feed across{' '}
                <code>50</code> or <code>100</code> nodes and wait for all of them, every single request rolls the dice
                50–100 times!
              </p>
              <p>
                Walk through the small-number calculation in the top card: each shard has a <code>0.99</code> chance of
                being fast. Because shards fail independently, multiplying <code>0.99 × 0.99 × ...</code> ten times
                gives <code>0.904</code> (9.6% slow), and fifty times gives <code>0.605</code> (39.5% slow). The three
                vocabulary cards below define <em>Scatter–Gather</em>, <em>Straggler</em>, <em>Tail Amplification</em>,
                and Dean &amp; Barroso’s <em>Hedged / Tied Requests</em> before the diagram on the next slide shows the
                exact barrier visually.
              </p>
            </>
          ),
        },
        {
          id: 'fanout-tail-amplification',
          title: 'Fan-Out Tail Amplification: 1 − (1 − p)^k',
          subtitle:
            'Why a 99th-percentile (P99) leaf stall becomes a 63% parent latency failure at k = 100 parallel shards',
          tag: 'Internals · Tail Combinatorics',
          takeaway:
            'When a parent waits for all k independent shards, the probability of hitting at least one slow p-tail shard is 1 − (1 − p)^k—turning rare leaf jitter into common-case pain.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FanOutTailAmplificationSvg />
              <MetricChart
                title="Probability Parent Request Encounters ≥ 1 Slow Shard (Leaf Tail p = 1%)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'k = 1 leaf call', sublabel: 'Single microservice hop', value: 1.0, displayValue: '1.0%', tone: 'ok' },
                  { label: 'k = 10 parallel shards', sublabel: 'Small service fan-out', value: 9.6, displayValue: '9.6%', tone: 'accent' },
                  { label: 'k = 50 parallel shards', sublabel: 'Medium search partition', value: 39.5, displayValue: '39.5%', tone: 'warn' },
                  { label: 'k = 100 parallel shards', sublabel: 'Large scatter–gather index', value: 63.4, displayValue: '63.4%', tone: 'danger' },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of the diagram &amp; bar chart:</strong> On the left panel of the SVG, trace
                the Gateway API fanning out to <code>k = 50</code> shards simultaneously. Shards 1, 2, 3, and 50 finish
                in <code>6–9 ms</code> (green bars), yet Shard 47 hits a <code>140 ms</code> P99 pause (red bar)—forcing
                the Gateway API barrier to wait the full <code>140 ms</code>! On the right panel, the formula{' '}
                <code>1 − (1 − p)^k</code> and the Linear bar chart below it show how parent failure rate climbs from{' '}
                <code>1.0%</code> (1 leaf) to <code>9.6%</code> (10 leaves), <code>39.5%</code> (50 leaves), and{' '}
                <code>63.4%</code> (100 leaves).
              </p>
              <p>
                In monolithic single-node apps, <strong>99th-percentile (<MathFormula tex="P_{99}" />)</strong> jitter
                affected 1% of users. In distributed scatter–gather systems (search, recommendation feeds, sharded SQL),
                one user query fans out to <MathFormula tex="k" /> backend partitions in parallel and waits at a
                synchronization barrier for the slowest leaf.
              </p>
              <p>
                If each leaf independently exceeds the tail threshold with probability <MathFormula tex="p = 0.01" />,
                all <MathFormula tex="k" /> leaves finish fast with probability <MathFormula tex="(1 - p)^k" />. Thus
                at <MathFormula tex="k = 100" />, <MathFormula tex="1 - 0.99^{100} \approx 63.4\%" /> of parent
                responses suffer the leaf tail—meaning leaf <MathFormula tex="P_{99}" /> dictates the parent’s{' '}
                <em>median</em> (<MathFormula tex="P_{50}" />) experience!
              </p>
              <Callout kind="research" title="Dean & Barroso: The Tail at Scale (CACM 2013)">
                Google’s Jeff Dean and Luiz Barroso showed that in large multi-shard services, eliminating tail stalls at
                every single leaf (GC pauses, OS scheduling, background compaction, shared network bursts) is
                impractical—systems must instead tolerate slow leaves dynamically at the caller.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Dean, J. & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2), pp. 74–80',
              year: 2013,
            },
          ],
        },
        {
          id: 'hedged-and-tied-requests',
          title: 'Cutting the Tail: Hedged Requests & Tied Requests',
          subtitle:
            'Trading a tightly bounded 1%–5% duplicate request budget to collapse P99 tail latency across replicated backends',
          tag: 'Internals · Tail Mitigation',
          takeaway:
            'Hedged Requests issue a backup read after a P95 timer (≤ 5% extra load); Tied Requests send both copies up front with peer IDs so servers cancel the duplicate upon starting (~1% extra load).',
          visual: (
            <SequenceDiagram
              title="Comparing Naive RPC vs. Hedged Request (Timer) vs. Tied Request (Cross-Replica Cancellation)"
              actors={[
                { id: 'client', label: 'Client / Gateway', sublabel: 'Idempotent read' },
                { id: 'repA', label: 'Replica A', sublabel: 'Hit by GC pause' },
                { id: 'repB', label: 'Replica B', sublabel: 'Idle replica' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'repA',
                  label: '1. Primary Read(key)',
                  detail:
                    'Client sends primary read to Replica A. Suppose Replica A hits a 120 ms garbage-collection or compaction stall. A naive client blocks the entire 120 ms.',
                  cost: 't = 0 ms',
                },
                {
                  from: 'client',
                  to: 'repB',
                  label: '2. Hedged Backup (wait ≥ P95 = 20 ms)',
                  detail:
                    'Hedged Request: Because 95% of reads finish within 20 ms, waiting 20 ms before issuing a backup to Replica B triggers on only ~5% of requests—capping extra load at +5%!',
                  cost: 't = 20 ms (+5% budget)',
                },
                {
                  from: 'repB',
                  to: 'client',
                  label: '3. Replica B Answers Fast (8 ms)',
                  detail:
                    'Replica B has no stall and responds at t = 28 ms. Client accepts Replica B’s response and cancels the pending Replica A call. P99 drops from 120 ms to ~28 ms!',
                  cost: 't = 28 ms (tail cut 77%)',
                  kind: 'return',
                },
                {
                  from: 'repA',
                  to: 'repB',
                  label: '4. Tied Request Variant: Cancel Sibling on Start',
                  detail:
                    'Tied Request (Dean & Barroso 2013): Client tags Replica A + Replica B requests with each other’s IDs (sent after a tiny ~2 ms delay). As soon as Replica A dequeues and starts execution, it sends a direct cancel to Replica B—cutting duplicate work to ~1%!',
                  cost: 'Extra load ~1%',
                  kind: 'fault',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking the 4-step sequence diagram:</strong> In <strong>Step 1</strong> (<code>t = 0 ms</code>),
                the Gateway sends a read to Replica A, which happens to hit a 120 ms Garbage Collection pause. Instead of
                blocking 120 ms, <strong>Step 2</strong> waits until the <MathFormula tex="P_{95}" /> timer (
                <code>t = 20 ms</code>) expires—which only happens on 5% of calls—and sends a hedged backup to Replica
                B. In <strong>Step 3</strong> (<code>t = 28 ms</code>), healthy Replica B answers in 8 ms, cutting P99
                from 120 ms to 28 ms! Finally, <strong>Step 4</strong> illustrates <em>Tied Requests</em>: if both
                copies carry each other’s IDs, whichever replica dequeues first cancels the sibling immediately,
                shrinking wasted work down to ~1%.
              </p>
              <p>
                Notice the critical safety conditions before enabling <strong>Hedged</strong> or{' '}
                <strong>Tied Requests</strong>:
              </p>
              <ul>
                <li>
                  <strong>Idempotency required:</strong> Only safe for read-only or idempotent operations (mutations
                  require idempotency keys, covered in Chapter 3).
                </li>
                <li>
                  <strong>Strictly bounded extra load:</strong> Trigger the hedge at <MathFormula tex="P_{95}" /> or{' '}
                  <MathFormula tex="P_{99}" /> latency—never at <MathFormula tex="P_{50}" />—and enforce a token-bucket
                  hedge budget (e.g., max 5% extra RPS) that automatically disables hedging during cluster overload so
                  backups never worsen an <MathFormula tex="M/M/1" /> saturation cliff!
                </li>
                <li>
                  <strong>Cross-server cancellation (Tied Requests):</strong> In Google’s Bigtable/Colossus experiments
                  (Dean &amp; Barroso 2013), Tied Requests cut 99.9th-percentile read latency by up to 40%+ with barely
                  1% extra server CPU because queued duplicates are evicted before execution.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Tail at Scale (Hedged & Tied Requests)',
              authors: 'Dean, J. & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2), pp. 74–80',
              year: 2013,
            },
          ],
        },
      ],
    },
    {
      id: 'sota-tail-lab-and-synthesis',
      number: '2.2.3',
      title: 'SOTA Tail Profiling, Interactive Simulator & Synthesis',
      depth: 'sota',
      prerequisites: ['fanout-tail-and-hedged-requests'],
      summary:
        'Avoid Coordinated Omission measurement traps with HdrHistogram, apply Dean & Barroso’s fleet guardrails, and test queueing cliffs, fan-out amplification, and hedge budgets interactively.',
      terms: [
        'Coordinated Omission',
        'HdrHistogram',
        'Micro-Partitioning',
      ],
      slides: [
        {
          id: 'sota-tail-engineering-guardrails',
          title: 'State of the Art: Coordinated Omission & Tail-at-Scale Fleet Guardrails',
          subtitle:
            'Measuring true tail distributions accurately (HdrHistogram) and combining architecture techniques that tame P99 across large clusters',
          tag: 'SOTA · Measurement & Fleet Design',
          fragments: 3,
          takeaway:
            'Never benchmark with coordinated omission; combine micro-partitioning, deferrable background queues, and budget-capped hedging to keep P99 bounded under burst load.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Coordinated Omission &amp; HdrHistogram</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Naive closed-loop load generators wait for a stalled request before sending the next—hiding queue
                    backlog during a 2-second GC pause! Use open-loop pacing and <strong>HdrHistogram</strong>{' '}
                    (High Dynamic Range Histogram, Gil Tene) to record true service + queue wait percentiles without
                    averaging across scrapes.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Micro-Partitioning &amp; Background Isolation</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Split each host into many tiny shards (e.g., 20 micro-partitions per node) so hot keys rebalance in
                    seconds rather than minutes, and isolate heavy batch/compaction I/O behind low-priority{' '}
                    <strong>deferrable queues</strong> so foreground reads never sit behind a 50 MB background scan.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Canary Requests &amp; Ch 3–6 Roadmap
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Send a speculative <strong>canary request</strong> to 1 leaf before fanning out to 1,000 shards so
                    a poison-pill query fails on 1 node instead of crashing the fleet—bridging directly into Ch 3
                    (Idempotency), Ch 4 (Multi-Region), and Ch 6 (Adaptive Load Shedding).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Coordinated Omission (Gil Tene):</strong> Suppose your server freezes for 5 seconds every minute.
                A closed-loop benchmark client sends 1 request, blocks 5 seconds, and logs one 5,000 ms sample alongside
                55,000 fast 1 ms samples—reporting a fake <MathFormula tex="P_{99}" /> of 1 ms! In reality, an open-loop
                stream of users arriving at 1,000 RPS all piled up behind the freeze, meaning thousands of requests
                suffered 0–5,000 ms delays.
              </p>
              <Callout kind="production" title="Good-Enough Partial Results vs. Hard Barriers">
                For search and recommendation feeds, if 99 of 100 shards respond within 40 ms and 1 non-critical shard
                stalls, returning 99% of results at 40 ms beats blocking every user for 250 ms—turning an{' '}
                <em>all-of-k</em> barrier into a soft deadline.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Tail at Scale (Micro-partitioning, Canary Requests & Deferrable Queues)',
              authors: 'Dean, J. & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2), pp. 74–80',
              year: 2013,
            },
            {
              label: 'HdrHistogram: A High Dynamic Range Histogram',
              authors: 'Tene, G.',
              venue: 'Azul Systems / Open-Source Specification',
              year: 2014,
            },
          ],
        },
        {
          id: 'capacity-and-tail-latency-lab',
          title: 'Interactive Lab: Queueing Cliffs, Fan-Out & Hedged Budgets',
          subtitle:
            'Predict at Step 0 (POE), then test M/M/1 utilization ρ → 1, parallel fan-out k, and P95 vs. P50 hedging thresholds',
          tag: 'Interactive Lab · POE Simulator',
          takeaway:
            'Running below ~75% utilization, shrinking fan-out barriers, and capping hedged requests at ≤ 5% extra load prevent nonlinear tail collapses.',
          visual: <CapacityAndTailLatencyLab />,
          notes: (
            <>
              <p>
                Work through all three scenarios starting at <strong>Step 0 (Predict)</strong> before advancing:
              </p>
              <ol>
                <li>
                  <strong>M/M/1 Saturation Cliff:</strong> Toggle <MathFormula tex="\rho" /> across 50%, 80%, 95%, and
                  99% to watch mean sojourn time <MathFormula tex="W = S / (1 - \rho)" /> and Little’s Law concurrency{' '}
                  <MathFormula tex="L = \lambda W" /> leap 10×–50×.
                </li>
                <li>
                  <strong>Fan-Out <MathFormula tex="P_{99}" /> Amplification:</strong> Vary shard count{' '}
                  <MathFormula tex="k" /> from 1 to 200 to observe how <MathFormula tex="1 - 0.99^k" /> turns a rare
                  1% leaf stall into a 63.4% failure rate at <MathFormula tex="k = 100" />.
                </li>
                <li>
                  <strong>Hedged Request Budget:</strong> Contrast hedging at <MathFormula tex="P_{95}" /> (+5% extra
                  RPS, cutting <MathFormula tex="P_{99}" /> from 140 ms to 30 ms) against reckless hedging at{' '}
                  <MathFormula tex="P_{50}" /> (+50% RPS, driving utilization to 97.5% and blowing up queueing latency!).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-fanout-and-hedging',
          title: 'Diagnostic Check: Fan-Out Amplification & Hedged Request Budgets',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.3',
          takeaway:
            'Fan-out to k=50 shards turns a 1% leaf stall into ~39.5% slow parent responses; waiting until P95 before issuing a hedged backup trims the tail while capping extra load at ~5%.',
          visual: (
            <CheckQuestion
              scenario="A feed service fans out synchronously to k = 50 independent leaf shards per request. Each shard has a 99th-percentile latency of 120 ms (p = 0.01) and a 50th-percentile latency of 6 ms."
              prompt="Roughly what percentage of parent requests wait at least 120 ms—and how do Dean & Barroso's Hedged Requests cut that tail without overloading backends?"
              options={[
                {
                  id: 'a',
                  label: '~39.5% hit the 120 ms tail; send backup after P95 delay to cap extra load at ~5%',
                  detail: '1 − 0.99^50 ≈ 0.395, and delaying the hedge until P95 triggers duplicates rarely.',
                },
                {
                  id: 'b',
                  label: '~1.0% hit the 120 ms tail; issue two simultaneous requests on every call unconditionally',
                  detail: 'Parallel leaf calls hide jitter, and 2× duplicate load keeps utilization stable.',
                },
                {
                  id: 'c',
                  label: '~50.0% hit the 120 ms tail; retry failed shards synchronously after full 120 ms timeout',
                  detail: 'Half of shards exceed median time, and waiting 120 ms doubles backend safety.',
                },
                {
                  id: 'd',
                  label: '~9.6% hit the 120 ms tail; hedge every request at P50 latency to halve tail variance',
                  detail: '50 shards yield 9.6% tail stalls, and P50 hedging adds negligible CPU overhead.',
                },
              ]}
              correctId="a"
              explanation="With k = 50 independent shards each having p = 0.01 probability of ≥ 120 ms latency, the parent hits at least one slow shard with probability 1 − (1 − 0.01)^50 ≈ 39.5%. Sending a Hedged Request only after waiting for the P95 threshold (or using Tied Requests) fires on at most ~5% of requests—eliminating the tail without pushing backend utilization ρ toward the M/M/1 cliff."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Answer breakdown:</strong> Option A gets both pieces right: <MathFormula tex="1 - 0.99^{50} \approx 39.5\%" />{' '}
                of parent calls wait 120 ms, and delaying hedged backups until <MathFormula tex="P_{95}" /> limits extra
                load to ~5%. Options B and D break production clusters because unconditional duplicates (+100% load) or
                hedging at <MathFormula tex="P_{50}" /> (+50% load) shove <MathFormula tex="\rho" /> across the{' '}
                <MathFormula tex="M/M/1" /> saturation cliff—making tail latency <em>worse</em> for every request! Option C
                waits the full 120 ms timeout before retrying, offering zero P99 improvement.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
