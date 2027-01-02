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
import { MarkovQueueingLab } from './labs/MarkovQueueingLab';

function LittlesLawAreaSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Sample-path proof of Little's Law L = lambda * W showing cumulative arrivals A(t) and departures D(t): the shaded area between the curves equals both integral of L(t) dt and sum of customer sojourn times W_i"
    >
      {/* Left Card: Staircase Area Identity */}
      <rect x="14" y="10" width="452" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Sample-Path Conservation: Area Between A(t) and D(t)
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Cumulative arrivals A(t) vs. departures D(t) on a window [0, T] starting &amp; ending empty
      </text>

      {/* Axes */}
      <line x1="56" y1="168" x2="438" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="56" y1="64" x2="56" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="438" y="182" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        time t ∈ [0, T]
      </text>

      {/* Shaded area between A(t) and D(t) */}
      <polygon
        points="82,168 82,140 132,140 132,110 198,110 198,82 396,82 396,110 330,110 330,140 220,140 220,168"
        fill="var(--accent-soft)"
        fillOpacity="0.65"
      />

      {/* A(t) staircase */}
      <path
        d="M 56 168 L 82 168 L 82 140 L 132 140 L 132 110 L 198 110 L 198 82 L 424 82"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
      />
      <text x="150" y="76" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A(t) arrivals
      </text>

      {/* D(t) staircase */}
      <path
        d="M 56 168 L 220 168 L 220 140 L 330 140 L 330 110 L 396 110 L 396 82 L 424 82"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2.4"
      />
      <text x="348" y="154" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        D(t) departures
      </text>

      {/* Horizontal slice W_2 & Vertical slice L(t) */}
      <line x1="132" y1="125" x2="330" y2="125" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="232" y="121" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        horizontal slice = W_i
      </text>
      <line x1="208" y1="82" x2="208" y2="168" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="3 2" />
      <text x="214" y="100" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        height L(t)
      </text>

      <text x="246" y="196" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Vertical sum ∫L(t)dt = Shaded Area = Horizontal sum ∑W_i
      </text>

      {/* Right Card: Algebra */}
      <rect x="482" y="10" width="324" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="498" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Divide by T → Universal Law L = λW
      </text>
      <text x="498" y="48" fontSize="9.4" fill="var(--text-muted)">
        Zero assumptions on arrival shape, service shape, or order!
      </text>

      <rect x="498" y="64" width="292" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="644" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L_T = (1/T) ∫ L(t)dt = (N/T) · (1/N) ∑ W_i
      </text>
      <text x="644" y="106" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        T → ∞  ⇒  L = λ · W
      </text>

      <rect x="498" y="134" width="292" height="60" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="644" y="154" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Queue only: L_q = λ · W_q
      </text>
      <text x="644" y="171" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        In-service only: L_s = λ · E[S] = ρ
      </text>
      <text x="644" y="186" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Holds for FIFO, LIFO, Priority, or random drops!
      </text>
    </svg>
  );
}

function Mm1BirthDeathSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="M/M/1 Birth-Death Continuous-Time Markov Chain over queue occupancy states 0, 1, 2, 3 with forward arrival rate lambda and backward service rate mu"
    >
      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        M/M/1 Birth–Death Chain: Markovian Arrivals (λ) / Markovian Service (μ) / 1 Server
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Kendall’s A/S/c notation: M = Memoryless (Poisson arrivals / Exponential service), D = Deterministic, G = General
      </text>

      {[0, 1, 2, 3].map((k) => {
        const cx = 110 + k * 172;
        return (
          <g key={k}>
            <circle cx={cx} cy="108" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
            <text x={cx} y="106" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {k}
            </text>
            <text x={cx} y="120" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              π_{k}
            </text>
            {k < 3 && (
              <>
                <path d={`M ${cx + 26} 96 Q ${cx + 86} 74 ${cx + 146} 96`} fill="none" stroke="var(--teal)" strokeWidth="2" />
                <text x={cx + 86} y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  λ
                </text>
                <path d={`M ${cx + 146} 120 Q ${cx + 86} 142 ${cx + 26} 120`} fill="none" stroke="var(--warn)" strokeWidth="2" />
                <text x={cx + 86} y="143" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  μ
                </text>
              </>
            )}
          </g>
        );
      })}

      <text x="720" y="112" fontSize="15" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ⋯  (k → ∞)
      </text>

      <rect x="30" y="152" width="760" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="168" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cut Balance between state k and k+1: π_k · λ = π_(k+1) · μ  ⇒  π_k = π₀ · ρ^k  (requires ρ = λ/μ &lt; 1 for stability!)
      </text>
    </svg>
  );
}

function InspectionParadoxSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Inspection Paradox diagram: 90% of intervals are short 5 ms requests and 10% are long 55 ms requests, yet a random Poisson arrival lands inside a 55 ms interval 55% of the time, inflating residual service time E[R]"
    >
      <rect x="14" y="10" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        The Inspection Paradox (Length-Biased Sampling): Why Random Arrivals Hit Long Jobs!
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Example timeline: 9 short jobs (5 ms each = 45 ms total) + 1 slow job (55 ms) = 100 ms cycle (E[S] = 10 ms)
      </text>

      {/* 9 short 5ms boxes (each width 24) + 1 long 55ms box (width 264) */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <rect
          key={i}
          x={32 + i * 28}
          y="74"
          width="24"
          height="42"
          rx="4"
          fill="var(--teal-soft)"
          stroke="var(--teal)"
          strokeWidth="1.4"
        />
      ))}
      <text x="156" y="132" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        90% of jobs (9 × 5 ms = 45% of wall time)
      </text>

      <rect x="288" y="74" width="498" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="537" y="99" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1 slow job = 55 ms (only 10% of jobs, yet 55% of wall-clock time!)
      </text>

      {/* Random arrival dart */}
      <line x1="537" y1="56" x2="537" y2="73" stroke="var(--accent)" strokeWidth="2.4" />
      <circle cx="537" cy="56" r="4" fill="var(--accent)" />
      <text x="537" y="132" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Poisson PASTA probe lands here 55% of the time!
      </text>

      <rect x="30" y="148" width="760" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="165" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Residual service time E[R] = E[S²] / (2 E[S]) = [(1 + C_v²) / 2] · E[S]
      </text>
      <text x="410" y="181" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Here E[S] = 10 ms, E[S²] = 0.9(25) + 0.1(3025) = 325 ms² ⇒ E[R] = 16.25 ms (exceeds the entire mean E[S]!)
      </text>
    </svg>
  );
}

export const queueingTheoryAndPollaczekKhinchineTopic: Topic = {
  id: 'probstat-04-queueing-theory',
  number: '5.2',
  title: "Queueing Theory: Little's Law, M/M/1 & M/G/1 Pollaczek–Khinchine",
  summary:
    "Connect throughput, concurrency, and latency via Little's Law (L = λW), solve M/M/1 birth–death equilibria to expose the 1/(1−ρ) utilization knee, and prove via Pollaczek–Khinchine why service variance C_v² explodes tail and mean queue wait.",
  status: 'ready',
  sections: [
    {
      id: 'littles-law-and-mm1',
      number: '5.2.1',
      title: "Little's Law (L = λW) & M/M/1 Birth–Death Equilibria",
      depth: 'concept',
      summary:
        'Prove L = λW from pure arrival–departure geometry, derive the Geometric occupancy law of M/M/1 queues, and quantify the 1/(1 − ρ) capacity knee and M/M/c pooling.',
      prerequisites: ['Section 5.1.1 (CTMCs & Generator Balance πQ = 0)'],
      terms: [
        "Little's Law (L = λW)",
        "Kendall's Notation (A/S/c)",
        'M/M/1 Queue',
        'Utilization Knee (1/(1−ρ))',
        'Erlang-C Pooling (M/M/c)',
      ],
      slides: [
        {
          id: 'littles-law-conservation',
          title: "Little's Law (L = λW): Distribution-Free Conservation",
          subtitle: 'Mean Work-In-Progress (WIP) concurrency L equals arrival throughput λ times mean latency W',
          tag: 'Concept · Universal Law',
          fragments: 2,
          takeaway:
            "Little's Law L = λW is a pure sample-path conservation identity requiring zero assumptions about arrival distributions, service times, server count, or scheduling order.",
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LittlesLawAreaSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Apply to Any Black-Box Subsystem</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Draw a boundary around ONLY the waiting room (<MathFormula tex="L_q = \lambda W_q" />), ONLY the
                      active servers (<MathFormula tex="L_s = \lambda E[S] = \rho" /> for 1 server), or an entire
                      distributed microservice fleet (<MathFormula tex="L = \lambda W" />). Works for First-In, First-Out
                      (FIFO), priority queues, or networks of queues!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Back-of-the-Envelope Systems Sizing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If an API receives <MathFormula tex="\lambda = 2{,}000\,\text{req/s}" /> and your{' '}
                      <strong>Service Level Objective (SLO)</strong> allows <MathFormula tex="W = 50\,\text{ms}" />, you
                      must size worker threads and connection pools for at least{' '}
                      <MathFormula tex="L = 2000 \times 0.05 = 100" /> concurrent jobs—and if a database stall pushes{' '}
                      <MathFormula tex="W \to 1\,\text{s}" />, WIP explodes to <MathFormula tex="2{,}000" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <strong>Panel A (left)</strong> of the diagram step by step: the blue staircase{' '}
                <MathFormula tex="A(t)" /> counts total requests that have <em>arrived</em> by time{' '}
                <MathFormula tex="t" />, and the teal staircase <MathFormula tex="D(t)" /> counts total requests that have{' '}
                <em>finished</em>. Because the system starts empty and ends empty over the window{' '}
                <MathFormula tex="[0, T]" />, both staircases finish at the same height <MathFormula tex="N" />.
              </p>
              <p>
                Now look at the shaded region between <MathFormula tex="A(t)" /> and <MathFormula tex="D(t)" />. You can
                measure that exact same area two ways: (1) slicing <strong>vertically</strong> adds up the in-flight
                count <MathFormula tex="L(t) = A(t) - D(t)" /> at every instant (<MathFormula tex="\int_0^T L(t)\,dt" />),
                and (2) slicing <strong>horizontally</strong> adds up each individual request’s total time inside the
                system (<MathFormula tex="\sum_{i=1}^N W_i" />). Dividing both equal expressions by{' '}
                <MathFormula tex="T" /> gives:
              </p>
              <p>
                <MathFormula tex="\underbrace{\frac{1}{T}\int_0^T L(t)\,dt}_{L \text{ (avg in-flight)}} = \underbrace{\frac{N}{T}}_{\lambda \text{ (throughput)}} \times \underbrace{\frac{1}{N}\sum_{i=1}^N W_i}_{W \text{ (avg latency)}}" />
              </p>
              <p>
                Proven rigorously by John D. C. Little in 1961, <MathFormula tex="L = \lambda W" /> is the conservation
                law for computer systems. Beware the two conditions that break naive estimates:{' '}
                <strong>stationarity (no unbounded backlog)</strong>—if arrivals continuously outpace departures, the
                queue never returns to empty—and measuring <MathFormula tex="\lambda" /> as the{' '}
                <em>effective admitted</em> throughput whenever queues drop or shed overflow traffic!
              </p>
            </>
          ),
          terms: ["Little's Law (L = λW)"],
          references: [
            {
              label: 'A Proof for the Queuing Formula: L = λW',
              authors: 'J. D. C. Little',
              venue: 'Operations Research, 9(3): 383–387',
              year: 1961,
              note: 'Original proof of L = λW under general stationary assumptions.',
            },
            {
              label: "Little's Law",
              authors: 'J. D. C. Little & S. C. Graves',
              venue: 'Building Intuition: Insights from Basic Operations Management Models, Springer',
              year: 2008,
              note: 'Modern sample-path proof and practical boundary caveats.',
            },
          ],
        },
        {
          id: 'kendall-notation-mm1-birth-death',
          title: "Kendall's Notation & M/M/1 Birth–Death Equilibrium",
          subtitle: 'Solving the M/M/1 Continuous-Time Markov Chain (CTMC) into closed-form Geometric occupancy',
          tag: 'Mechanism · M/M/1 Queue',
          fragments: 0,
          takeaway:
            'In an M/M/1 queue (Poisson arrivals λ, Exponential service μ, 1 server) with ρ = λ/μ < 1, queue occupancy is Geometric(1−ρ): π_k = (1−ρ)ρ^k, giving L = ρ/(1−ρ) and W = 1/(μ−λ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Mm1BirthDeathSvg />
              <Derivation
                title="Deriving M/M/1 Occupancy π_k, Mean Queue Length L, and Latency W"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Normalize Geometric Series π_k = π₀ ρ^k (requires ρ = λ/μ < 1)',
                    tex: '\\sum_{k=0}^{\\infty} \\pi_k = \\pi_0 \\sum_{k=0}^{\\infty} \\rho^k = \\frac{\\pi_0}{1 - \\rho} = 1 \\;\\implies\\; \\pi_0 = 1 - \\rho,\\quad \\pi_k = (1 - \\rho)\\rho^k',
                    note: 'The probability the server is idle is 1 − ρ, so busy probability (utilization) equals ρ = λ/μ.',
                  },
                  {
                    label: 'Compute Mean Jobs in System L = E[N] via Geometric Mean',
                    tex: 'L = \\sum_{k=0}^{\\infty} k(1-\\rho)\\rho^k = \\frac{\\rho}{1 - \\rho}, \\qquad L_q = L - \\rho = \\frac{\\rho^2}{1 - \\rho}',
                    note: 'Subtracting the ρ jobs currently in service yields mean waiting-room queue length L_q.',
                  },
                  {
                    label: "Apply Little's Law (W = L/λ, W_q = L_q/λ) for Mean Latencies",
                    tex: 'W = \\frac{L}{\\lambda} = \\frac{1}{\\mu - \\lambda} = \\frac{E[S]}{1 - \\rho}, \\qquad W_q = \\frac{L_q}{\\lambda} = \\frac{\\rho}{1 - \\rho} E[S]',
                    note: 'Notice that as ρ → 1, BOTH W and L explode like 1/(1 − ρ) even though arrival rate λ < μ!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Read the <strong>birth–death chain diagram</strong> above from left to right: state{' '}
                <MathFormula tex="k" /> means exactly <MathFormula tex="k" /> jobs are inside the system (1 being served
                plus <MathFormula tex="k - 1" /> waiting). Every right-pointing arrow jumps <MathFormula tex="k \to k+1" />{' '}
                at Poisson arrival rate <MathFormula tex="\lambda" /> (jobs/sec), and every left-pointing arrow jumps{' '}
                <MathFormula tex="k \to k-1" /> at Exponential completion rate <MathFormula tex="\mu" /> (jobs/sec).
                The dimensionless ratio <MathFormula tex="\rho = \lambda / \mu" /> is the fraction of time the server is
                busy (its <strong>utilization</strong>).
              </p>
              <p>
                To solve for the steady-state probability <MathFormula tex="\pi_k" /> of finding{' '}
                <MathFormula tex="k" /> jobs, cut between states <MathFormula tex="k-1" /> and <MathFormula tex="k" />:
                in equilibrium, probability flow going right must equal flow going left, giving{' '}
                <MathFormula tex="\pi_{k-1}\lambda = \pi_k\mu \implies \pi_k = \rho\,\pi_{k-1} = \pi_0\rho^k" />. As a
                quick sanity check with <MathFormula tex="\lambda = 4\text{/s}, \mu = 5\text{/s}" /> (
                <MathFormula tex="\rho = 0.80" />): the server is idle only <MathFormula tex="\pi_0 = 1 - 0.80 = 20\%" />{' '}
                of the time, mean jobs <MathFormula tex="L = 0.80/0.20 = 4" />, and mean latency{' '}
                <MathFormula tex="W = 4/4 = 1.0\text{ s}" /> (<MathFormula tex="5\times" /> the 0.2 s raw service time!).
              </p>
              <p>
                Notice how cleanly the <MathFormula tex="M/M/1" /> queue unites two earlier ideas: the Geometric
                distribution (ratio <MathFormula tex="\rho" />) and detailed balance between adjacent states! Moreover,
                by Burke’s Theorem, the departure stream of a stable <MathFormula tex="M/M/1" /> queue is also a
                Poisson(<MathFormula tex="\lambda" />) process, making acyclic networks of <MathFormula tex="M/M/1" />{' '}
                queues (Jackson networks) product-form solvable!
              </p>
            </>
          ),
          terms: ["Kendall's Notation (A/S/c)", 'M/M/1 Queue'],
          references: [
            {
              label: 'Queueing Systems, Volume 1: Theory',
              authors: 'L. Kleinrock',
              venue: 'Wiley-Interscience, Ch. 3',
              year: 1975,
              note: "Kendall's notation, M/M/1 birth–death solution, and PASTA arrivals.",
            },
            {
              label: 'Performance Modeling and Design of Computer Systems',
              authors: 'M. Harchol-Balter',
              venue: 'Cambridge University Press, Ch. 13 & Ch. 14',
              year: 2013,
              note: 'M/M/1, M/M/c Erlang-C pooling, and Burke’s theorem.',
            },
          ],
        },
        {
          id: 'utilization-knee-and-server-pooling',
          title: 'The Utilization Knee (1/(1 − ρ)) & Server Pooling (M/M/c)',
          subtitle: 'Why 90% utilization multiplies wait 9× over 50%, and why shared queues beat isolated shards',
          tag: 'Mechanism · Capacity Planning',
          fragments: 2,
          takeaway:
            'Latency grows hyperbolically as 1/(1 − ρ)—pushing ρ from 80% to 95% quadruples latency—while pooling c servers behind one shared M/M/c queue cuts queue wait more than 2× versus c isolated M/M/1 shards.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="M/M/1 Mean Latency Multiplier W / E[S] = 1 / (1 − ρ) Across Utilization ρ"
                defaultScale="linear"
                items={[
                  { label: 'ρ = 0.20 (Light)', sublabel: 'W_q = 0.25·E[S]', value: 1.25, displayValue: '1.25×', tone: 'teal' },
                  { label: 'ρ = 0.50 (Nominal)', sublabel: 'W_q = 1.00·E[S]', value: 2.0, displayValue: '2.00×', tone: 'ok' },
                  { label: 'ρ = 0.80 (Target Cap)', sublabel: 'W_q = 4.00·E[S]', value: 5.0, displayValue: '5.00×', tone: 'warn' },
                  { label: 'ρ = 0.90 (Knee)', sublabel: 'W_q = 9.00·E[S]', value: 10.0, displayValue: '10.0×', tone: 'danger' },
                  { label: 'ρ = 0.95 (Danger)', sublabel: 'W_q = 19.0·E[S]', value: 20.0, displayValue: '20.0×', tone: 'danger' },
                  { label: 'ρ = 0.99 (Meltdown)', sublabel: 'W_q = 99.0·E[S]', value: 100.0, displayValue: '100×', tone: 'danger' },
                ]}
                footnote="Wait W_q = [ρ/(1−ρ)]·E[S]: every time spare headroom (1 − ρ) halves (50% → 25% → 12.5% → 5%), total latency W doubles or more."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Production Caps Utilization at 70–80%</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="\rho = 0.80" />, a tiny <MathFormula tex="+12.5\%" /> traffic burst pushes{' '}
                      <MathFormula tex="\rho \to 0.90" />, doubling mean response time <MathFormula tex="W" /> from{' '}
                      <MathFormula tex="5E[S]" /> to <MathFormula tex="10E[S]" />. Worse, in{' '}
                      <MathFormula tex="M/M/1" /> response time <MathFormula tex="T \sim \operatorname{Exp}(\mu - \lambda)" />,
                      so <MathFormula tex="P_{99}" /> scales with the exact same <MathFormula tex="1/(1-\rho)" /> factor!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Erlang-C Pooling: One Shared Queue Beats c Shards
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <MathFormula tex="c" /> identical servers sharing one queue (<MathFormula tex="M/M/c" />),
                      queue wait is <MathFormula tex="W_q = \frac{C(c, c\rho)}{c\mu(1-\rho)}" /> where{' '}
                      <MathFormula tex="C(c, c\rho)" /> is Erlang-C’s probability all <MathFormula tex="c" /> servers
                      are busy. Pooling prevents an idle server from watching another shard’s queue build up!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Scan the bar chart above from top (<MathFormula tex="\rho = 0.20" />) to bottom (
                <MathFormula tex="\rho = 0.99" />): the length of each bar shows the latency multiplier{' '}
                <MathFormula tex="W / E[S] = 1/(1-\rho)" />, where <MathFormula tex="E[S] = 1/\mu" /> is the mean time a
                job takes once it actually reaches the server (excluding waiting). Moving from{' '}
                <MathFormula tex="\rho = 0.20 \to 0.50" /> costs only <MathFormula tex="0.75\,E[S]" /> of extra wait,
                yet moving from <MathFormula tex="\rho = 0.95 \to 0.99" /> adds <MathFormula tex="80\,E[S]" /> of extra
                wait for just 4% more throughput!
              </p>
              <p>
                That same math governs horizontal scaling: if you split traffic <MathFormula tex="\lambda" /> across{' '}
                <MathFormula tex="c" /> sticky-sharded workers (separate local queues), you pay{' '}
                <MathFormula tex="c \times" /> worse queueing delay than a single shared <MathFormula tex="M/M/c" />{' '}
                work-stealing or load-balanced pool—unless cache locality demands sharding. Even then,{' '}
                <strong>Power-of-2 Choices</strong> (probing two random queues and picking the shorter) recovers almost
                all of <MathFormula tex="M/M/c" />’s pooling win without a central lock!
              </p>
            </>
          ),
          terms: ['Utilization Knee (1/(1−ρ))', 'Erlang-C Pooling (M/M/c)'],
          references: [
            {
              label: 'Performance Modeling and Design of Computer Systems',
              authors: 'M. Harchol-Balter',
              venue: 'Cambridge University Press, Ch. 14',
              year: 2013,
              note: 'M/M/c Erlang-C derivation and scaling laws comparing fast cores vs. server farms.',
            },
          ],
        },
        {
          id: 'check-littles-law-mm1',
          title: "Diagnostic Check: Little's Law & M/M/1 Utilization Scaling",
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            "Use Little's Law L = λW to translate concurrency limits directly into throughput/latency budgets, and remember queueing delay scales as ρ/(1−ρ), not linearly with ρ.",
          visual: (
            <CheckQuestion
              scenario="An M/M/1 database connection pool serves Poisson arrivals at λ = 160 queries/s with Exponential mean query time E[S] = 5 ms (capacity μ = 200 queries/s, so ρ = 0.80). A traffic spike increases λ by 12.5% to 180 queries/s (ρ = 0.90)."
              prompt="What is the new mean total query latency W and mean number of in-flight queries L?"
              options={[
                {
                  id: 'a',
                  label: 'W doubles from 25 ms to 50 ms, and L more than doubles from 4.0 to 9.0 queries',
                  detail: 'M/M/1 W = E[S]/(1−ρ) = 5 ms / 0.10 = 50 ms; Little’s Law L = 180 × 0.050 s = 9.0.',
                },
                {
                  id: 'b',
                  label: 'W increases by 12.5% from 25 ms to 28.1 ms, and L rises from 4.0 to 4.5 queries',
                  detail: 'Because λ increased by 12.5% and ρ < 1, latency scales proportionally with λ.',
                },
                {
                  id: 'c',
                  label: 'W rises to 45 ms (only queue wait changes), and L stays 4.0 queries',
                  detail: 'Little’s Law depends only on service rate μ, keeping in-flight concurrency constant.',
                },
                {
                  id: 'd',
                  label: 'W stays 5 ms while L jumps to 9.0 queries because ρ = 0.90 < 1 avoids queueing',
                  detail: 'Queues only form when arrival rate λ exceeds capacity μ.',
                },
              ]}
              correctId="a"
              explanation="At ρ = 0.80: W = 5 / (1 − 0.80) = 25 ms and L = λW = 160 × 0.025 = 4.0 queries. When λ climbs just +12.5% to 180/s (ρ = 0.90), spare capacity (1 − ρ) halves from 0.20 to 0.10, so W doubles to 5 / 0.10 = 50 ms (queue wait W_q jumps from 20 ms to 45 ms!) and Little's Law gives L = 180 × 0.050 = 9.0 concurrent queries."
            />
          ),
          notes: (
            <>
              <p>
                Notice how a modest <MathFormula tex="+12.5\%" /> traffic surge caused a <MathFormula tex="+125\%" /> jump
                in concurrency (<MathFormula tex="4.0 \to 9.0" /> queries)! That multiplicative feedback explains why
                under-provisioned connection pools suddenly exhaust memory or max-connections during minor traffic spikes.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mg1-pollaczek-khinchine',
      number: '5.2.2',
      title: 'M/G/1 Pollaczek–Khinchine: Why Variance Explodes Latency',
      depth: 'internals',
      summary:
        'Relax exponential service times to any general distribution G, derive residual life via the Inspection Paradox, and prove the Pollaczek–Khinchine (PK) formula.',
      prerequisites: [
        'Section 5.2.1 (Little’s Law & M/M/1 Birth–Death Queue)',
        'Chapter 3 (probstat-02-distributions): Variance & Heavy-Tail Distributions',
      ],
      terms: [
        'Inspection Paradox (Residual Life)',
        'Squared Coefficient of Variation (C_v²)',
        'M/G/1 Queue',
        'Pollaczek–Khinchine (PK) Formula',
        'PASTA Property (Poisson Arrivals See Time Averages)',
      ],
      slides: [
        {
          id: 'inspection-paradox-residual-life',
          title: 'Residual Service Time & the Inspection Paradox',
          subtitle: 'Why an arriving request disproportionately lands inside rare, slow service intervals',
          tag: 'Internals · Renewal Theory',
          fragments: 2,
          takeaway:
            'By Poisson Arrivals See Time Averages (PASTA) and length-biased sampling, an arriving request seeing a busy server waits residual life E[R] = E[S²]/(2E[S]) = [(1 + C_v²)/2]·E[S], governed by the Squared Coefficient of Variation C_v² = Var(S)/E[S]².',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <InspectionParadoxSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Squared Coefficient of Variation (C_v²)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Define dimensionless dispersion <MathFormula tex="C_v^2 := \frac{\operatorname{Var}(S)}{E[S]^2}" />
                      , so <MathFormula tex="E[S^2] = E[S]^2(1 + C_v^2)" />. Constant service (<MathFormula tex="M/D/1" />)
                      has <MathFormula tex="C_v^2 = 0" /> (<MathFormula tex="E[R] = \frac{1}{2}E[S]" />); Exponential (
                      <MathFormula tex="M/M/1" />) has <MathFormula tex="C_v^2 = 1" /> (<MathFormula tex="E[R] = E[S]" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Heavy Tails Make E[R] Unbounded
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Recall Chapter 3: a Pareto power-law workload with <MathFormula tex="1 &lt; \alpha \le 2" /> has
                      finite mean <MathFormula tex="E[S]" /> yet <strong>infinite second moment</strong>{' '}
                      <MathFormula tex="E[S^2] = \infty" /> (<MathFormula tex="C_v^2 = \infty" />)! Even at{' '}
                      <MathFormula tex="\rho = 0.10" />, mean residual life <MathFormula tex="E[R] = \infty" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the timeline diagram above carefully: most jobs are fast (5 ms), and only 10% are slow (55 ms),
                giving an ordinary job-average service time of{' '}
                <MathFormula tex="E[S] = 0.9(5) + 0.1(55) = 10\text{ ms}" />. However, the slow 55 ms jobs occupy{' '}
                <MathFormula tex="5.5 / 10 = 55\%" /> of total <em>wall-clock time</em>! Because random arrivals land
                uniformly on the clock axis rather than picking a job uniformly from a list, more than half of arriving
                requests walk straight into a slow 55 ms job.
              </p>
              <p>
                Two effects multiply to yield <MathFormula tex="E[R] = \frac{E[S^2]}{2E[S]}" />: first, by{' '}
                <strong>Poisson Arrivals See Time Averages (PASTA)</strong>, memoryless Poisson arrivals sample the
                server uniformly over wall-clock time, hitting an interval of length <MathFormula tex="s" /> with
                length-biased probability proportional to <MathFormula tex="s \cdot f_S(s)" /> (whose mean is{' '}
                <MathFormula tex="\int s \cdot \frac{s f_S(s)}{E[S]} ds = \frac{E[S^2]}{E[S]}" />). Second, conditional
                on hitting an interval of length <MathFormula tex="s" />, the arrival lands uniformly inside{' '}
                <MathFormula tex="[0, s]" />, leaving average remaining time <MathFormula tex="s/2" />. Plugging in{' '}
                <MathFormula tex="E[S^2] = 0.9(5^2) + 0.1(55^2) = 325\text{ ms}^2" /> gives{' '}
                <MathFormula tex="E[R] = 325 / 20 = 16.25\text{ ms}" />—longer than the entire mean service time!
              </p>
            </>
          ),
          terms: ['Inspection Paradox (Residual Life)', 'Squared Coefficient of Variation (C_v²)', 'PASTA Property (Poisson Arrivals See Time Averages)'],
          references: [
            {
              label: 'Performance Modeling and Design of Computer Systems',
              authors: 'M. Harchol-Balter',
              venue: 'Cambridge University Press, Ch. 23',
              year: 2013,
              note: 'Inspection paradox, PASTA, and renewal-reward residual life E[R] = E[S²]/(2E[S]).',
            },
          ],
        },
        {
          id: 'pollaczek-khinchine-derivation',
          title: 'Deriving Pollaczek–Khinchine (PK) for M/G/1 Queues',
          subtitle: 'Mean Value Analysis proves high service variance C_v² explodes queue wait even at fixed mean E[S]',
          tag: 'Internals · Exact M/G/1 Law',
          fragments: 2,
          takeaway:
            'The Pollaczek–Khinchine (PK) formula W_q = [ρ/(1−ρ)] · [(1 + C_v²)/2] · E[S] separates load sensitivity 1/(1−ρ) from service-variance sensitivity (1 + C_v²)/2.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Tagged-Customer Mean Value Analysis Derivation of Pollaczek–Khinchine (PK)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Decompose Tagged Customer Queue Wait W_q (PASTA + FCFS)',
                    tex: 'W_q = \\mathbb{E}[N_q]\\cdot E[S] + \\rho\\cdot E[R] = L_q E[S] + \\rho\\cdot\\frac{E[S^2]}{2E[S]}',
                    note: 'Upon arrival, a First-Come, First-Served (FCFS) job waits for all L_q queued jobs (each taking E[S]) plus residual time E[R] if the server is busy (prob ρ).',
                  },
                  {
                    label: "Substitute Little's Law L_q = λ W_q (where λ E[S] = ρ)",
                    tex: 'W_q = (\\lambda W_q) E[S] + \\rho E[R] = \\rho W_q + \\rho E[R] \\;\\implies\\; W_q (1 - \\rho) = \\rho E[R]',
                    note: 'Collecting W_q on the left exposes the universal 1/(1 − ρ) denominator!',
                  },
                  {
                    label: 'Plug in E[R] = [(1 + C_v²)/2] · E[S] → Pollaczek–Khinchine (PK)',
                    tex: 'W_q^{\\text{PK}} = \\frac{\\rho}{1 - \\rho} \\cdot \\frac{1 + C_v^2}{2} \\cdot E[S], \\qquad W = W_q + E[S], \\qquad L_q = \\frac{\\rho^2(1 + C_v^2)}{2(1 - \\rho)}',
                    note: 'Notice: setting C_v² = 1 immediately recovers M/M/1; setting C_v² = 0 gives M/D/1 (exactly half the wait)!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. M/D/1 (C_v²=0) vs. M/M/1 (C_v²=1)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Making service times deterministic (<MathFormula tex="M/D/1" />) cuts queueing wait{' '}
                      <MathFormula tex="W_q" /> by <strong>50%</strong> relative to <MathFormula tex="M/M/1" /> without
                      adding a single Central Processing Unit (CPU) cycle—because predictable jobs eliminate residual-life
                      spikes!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Head-of-Line (HoL) Blocking Under High C_v²
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In FCFS storage Solid-State Drives (SSDs) or garbage-collected runtimes, 4% slow pauses (130 ms)
                      mixed with 96% fast requests (5 ms) keep <MathFormula tex="E[S] = 10\,\text{ms}" /> yet inflate{' '}
                      <MathFormula tex="C_v^2 = 6.0" />—multiplying wait for <em>every</em> request by{' '}
                      <MathFormula tex="3.5\times" /> over <MathFormula tex="M/M/1" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the 3-step derivation above by tracking what a single arriving "tagged" customer sees: first, the
                average number of waiting jobs ahead of it (<MathFormula tex="L_q" />, each taking{' '}
                <MathFormula tex="E[S]" />), plus the remaining work <MathFormula tex="E[R]" /> of the job currently
                inside the server (which is busy with probability <MathFormula tex="\rho" />). Replacing{' '}
                <MathFormula tex="L_q = \lambda W_q" /> and using <MathFormula tex="\lambda E[S] = \rho" /> turns the
                equation self-referential, letting us isolate <MathFormula tex="W_q" /> and pull out the clean product
                of <em>load factor</em> <MathFormula tex="\rho/(1-\rho)" /> times <em>variance factor</em>{' '}
                <MathFormula tex="(1 + C_v^2)/2" />.
              </p>
              <p>
                Remarkably, Pollaczek–Khinchine proves that <strong>only the first two moments</strong> (
                <MathFormula tex="E[S]" /> and <MathFormula tex="\operatorname{Var}(S)" />, summarized by{' '}
                <MathFormula tex="C_v^2 = \operatorname{Var}(S)/E[S]^2" />) of the service distribution determine mean
                queue wait <MathFormula tex="W_q" /> and mean queue length <MathFormula tex="L_q" /> under First-Come,
                First-Served (FCFS)—higher moments (skewness, kurtosis) do not affect the mean, though they do shape tail
                percentiles like <MathFormula tex="P_{99}" />!
              </p>
              <Callout kind="production" title="Engineering Lever: Variance Reduction Is Free Capacity">
                If you cut <MathFormula tex="C_v^2" /> from 9 down to 1 (for instance, by isolating heavy batch scans onto
                a separate thread pool or eliminating Stop-the-World GC pauses), <MathFormula tex="(1+C_v^2)/2" /> drops
                from <MathFormula tex="5.0" /> to <MathFormula tex="1.0" />—a <MathFormula tex="5\times" /> latency win
                at the exact same CPU utilization <MathFormula tex="\rho" />!
              </Callout>
            </>
          ),
          terms: ['M/G/1 Queue', 'Pollaczek–Khinchine (PK) Formula'],
          references: [
            {
              label: 'Über eine Aufgabe der Wahrscheinlichkeitstheorie',
              authors: 'F. Pollaczek',
              venue: 'Mathematische Zeitschrift, 32: 64–100',
              year: 1930,
              note: 'Original derivation of M/G/1 waiting-time distribution.',
            },
            {
              label: 'Mathematical Theory of a Stationary Queue',
              authors: 'A. Ya. Khinchine',
              venue: 'Matematicheskii Sbornik, 39(4): 73–84',
              year: 1932,
              note: 'Independent derivation of the M/G/1 mean waiting-time formula.',
            },
          ],
        },
        {
          id: 'python-mg1-pk-audit',
          title: 'Executable Audit: Discrete-Event M/G/1 Simulator in Python',
          subtitle: 'Verify Pollaczek–Khinchine across M/D/1, M/M/1, and bimodal GC-pause workloads at ρ = 0.80',
          tag: 'Internals · Executable Code',
          fragments: 0,
          takeaway:
            'A 15-line discrete-event First-Come, First-Served (FCFS) simulator confirms Pollaczek–Khinchine: identical ρ = 0.80 and E[S] = 10 ms produce 20 ms (M/D/1), 40 ms (M/M/1), and 140 ms (4% GC pause) mean waits.',
          visual: (
            <CodeWalkthrough
              title="Discrete-Event FCFS M/G/1 Simulation vs. Pollaczek–Khinchine"
              filename="mg1_pk_audit.py"
              language="python"
              code={`import random

def pk_theoretical(rho: float, mean_s: float, cv2: float) -> float:
    return (rho / (1.0 - rho)) * ((1.0 + cv2) / 2.0) * mean_s

def sim_mg1_wait(rho: float, mean_s: float, sample_s, n: int = 100_000) -> float:
    lam = rho / mean_s
    t_arr, t_free, total_wait = 0.0, 0.0, 0.0
    for _ in range(n):
        t_arr += random.expovariate(lam)
        start = max(t_arr, t_free)
        total_wait += start - t_arr
        t_free = start + sample_s()
    return total_wait / n

random.seed(42)
print("M/D/1 (Cv2=0.0): sim=", round(sim_mg1_wait(0.8, 10.0, lambda: 10.0), 1),
      "PK=", pk_theoretical(0.8, 10.0, 0.0))
print("M/M/1 (Cv2=1.0): sim=", round(sim_mg1_wait(0.8, 10.0, lambda: random.expovariate(0.1)), 1),
      "PK=", pk_theoretical(0.8, 10.0, 1.0))
print("M/G/1 (Cv2=6.0): sim=", round(sim_mg1_wait(0.8, 10.0, lambda: 130.0 if random.random() < 0.04 else 5.0), 1),
      "PK=", pk_theoretical(0.8, 10.0, 6.0))`}
              steps={[
                {
                  title: '1. Exact Pollaczek–Khinchine Reference Formula',
                  lines: [3, 4],
                  tag: 'Analytical Baseline',
                  explanation:
                    'Computes W_q = [ρ/(1−ρ)] · [(1+C_v²)/2] · E[S] directly from utilization, mean service time, and squared coefficient of variation.',
                },
                {
                  title: '2. Lindley Recursion for FCFS Discrete-Event Queue',
                  lines: [6, 7, 8, 9, 10, 11, 12, 13, 14],
                  tag: 'Lindley Simulation',
                  explanation:
                    'Advances Poisson arrival clock t_arr += Exp(λ), starts service at max(t_arr, t_free), records queue wait (start − t_arr), and updates server free time t_free.',
                },
                {
                  title: '3. M/D/1 (C_v²=0) vs. M/M/1 (C_v²=1)',
                  lines: [17, 18, 19, 20],
                  tag: '2× Variance Gap',
                  explanation:
                    'At ρ = 0.80, E[S] = 10 ms: deterministic service yields ~20.0 ms queue wait, exactly half of memoryless exponential service (~40.0 ms).',
                },
                {
                  title: '4. Bimodal GC Pause (4% × 130 ms + 96% × 5 ms, C_v²=6)',
                  lines: [21, 22],
                  tag: 'Variance Explosion',
                  explanation:
                    'Even though E[S] = 0.04(130) + 0.96(5) = 10.0 ms is identical, C_v² = 6.0 drives simulated wait to ~140 ms — matching PK 140.0 ms!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Follow the execution loop in <code>sim_mg1_wait</code> from top to bottom: each iteration simulates one
                arriving request. Line 10 adds an Exponential inter-arrival gap (modeling Poisson arrivals at rate{' '}
                <MathFormula tex="\lambda = \rho / E[S]" />). Line 11, <code>start = max(t_arr, t_free)</code>, is
                <strong>Lindley’s recursion</strong> in disguise: if the server is already idle (
                <code>t_arr &gt;= t_free</code>), the request starts immediately with zero wait; otherwise, it waits{' '}
                <code>t_free - t_arr</code> behind every job already queued ahead of it.
              </p>
              <p>
                Comparing the three print lines proves Pollaczek–Khinchine empirically across 100,000 requests: every
                workload has the exact same load (<MathFormula tex="\rho = 0.80" />) and mean service time (
                <MathFormula tex="E[S] = 10\text{ ms}" />), yet deterministic service yields ~20 ms wait, exponential
                yields ~40 ms, and adding just 4% slow 130 ms GC pauses spikes wait <strong>7×</strong> to ~140 ms!
              </p>
            </>
          ),
        },
        {
          id: 'check-mg1-pollaczek-khinchine',
          title: 'Diagnostic Check: M/G/1 Pollaczek–Khinchine Sensitivity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Under M/G/1 Pollaczek–Khinchine, keeping mean service time E[S] and load ρ fixed while introducing rare long pauses inflates C_v², exploding queue wait for ALL requests.',
          visual: (
            <CheckQuestion
              scenario="An RPC handler runs at ρ = 0.75 (Poisson arrivals) with mean service time E[S] = 8 ms. Originally, service times are constant M/D/1 (8 ms every time, C_v² = 0). After an allocator change, mean service time stays E[S] = 8 ms, but variance rises so C_v² = 5.0."
              prompt="By what factor does mean queue wait W_q increase, and what are the old vs. new W_q values?"
              options={[
                {
                  id: 'a',
                  label: 'W_q stays unchanged at 24 ms because mean service time E[S] = 8 ms and ρ = 0.75 did not change',
                  detail: 'Queueing delay depends only on average utilization ρ.',
                },
                {
                  id: 'b',
                  label: 'W_q increases by 5× (from 24 ms to 120 ms) because W_q is proportional to C_v²',
                  detail: 'M/D/1 has W_q = 24 ms, and multiplying by C_v² = 5 gives 120 ms.',
                },
                {
                  id: 'c',
                  label: 'W_q rises by 2.5× (from 12 ms to 30 ms) because (1 + C_v²)/2 evaluates to 2.5',
                  detail: 'When C_v² = 5, (1 + 5)/2 = 2.5 multiplies the M/D/1 baseline.',
                },
                {
                  id: 'd',
                  label: 'W_q increases 6× (from 12 ms to 72 ms) because (1 + C_v²)/2 jumps from 0.5 to 3.0',
                  detail: 'Old M/D/1: (0.75/0.25)·0.5·8 = 12 ms; New M/G/1: 3·3.0·8 = 72 ms.',
                },
              ]}
              correctId="d"
              explanation="Using Pollaczek–Khinchine W_q = [ρ/(1−ρ)] · [(1 + C_v²)/2] · E[S] with ρ/(1−ρ) = 0.75/0.25 = 3 and E[S] = 8 ms: originally C_v² = 0 gives (1+0)/2 = 0.5, so W_q = 3 × 0.5 × 8 = 12 ms. With C_v² = 5.0, (1+5)/2 = 3.0, so W_q = 3 × 3.0 × 8 = 72 ms — a 6× explosion in queue wait despite identical mean service time and throughput!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how tempting distractor (B) or (C) can be if you misremember the formula as{' '}
                <MathFormula tex="C_v^2/2" /> or forget <MathFormula tex="(1+C_v^2)/2" /> at <MathFormula tex="C_v^2=0" />!
                Checking the <MathFormula tex="M/D/1" /> sanity anchor (<MathFormula tex="C_v^2=0 \implies \frac{1}{2}" />{' '}
                of <MathFormula tex="M/M/1" />) prevents that algebra slip.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lab-sota-markov-queueing',
      number: '5.2.3',
      title: 'Interactive Lab, SOTA Tail-at-Scale Scheduling & Synthesis Check',
      depth: 'sota',
      summary:
        'Run Predict–Observe–Explain (POE) experiments in MarkovQueueingLab across M/M/1 knees, M/G/1 variance blowups, spectral mixing gaps, and M/M/c pooling, then bridge to Kingman G/G/1, SRPT, and Hedged Requests.',
      prerequisites: [
        'Section 5.1.2 (Spectral Mixing Gap 1 − λ₂)',
        'Section 5.2.2 (M/G/1 Pollaczek–Khinchine)',
      ],
      terms: [
        "Kingman's G/G/1 Approximation",
        'Shortest Remaining Processing Time (SRPT)',
        'Hedged Requests (Tail at Scale)',
        'Power-of-d Choices',
      ],
      slides: [
        {
          id: 'markov-queueing-lab-slide',
          title: 'Interactive Lab: Spectral Mixing, Utilization Knee & Pollaczek–Khinchine',
          subtitle: 'Predict–Observe–Explain (POE) across 4 regimes: ρ = 0.90 knee, C_v² = 6 variance trap, 1−λ₂ bottleneck, and M/M/2 pooling',
          tag: 'SOTA · Interactive POE Lab',
          fragments: 0,
          takeaway:
            'Utilization knees (1/(1−ρ)), service variance ((1+C_v²)/2), and small spectral gaps (1−λ₂) drive nonlinear blowups in latency and mixing time—while server pooling and variance control reclaim order-of-magnitude gains.',
          visual: <MarkovQueueingLab />,
          notes: (
            <>
              <p>
                Walk through all 4 presets in <strong>Predict–Observe–Explain (POE)</strong> sequence:
              </p>
              <ol>
                <li>
                  <strong>Preset 1 (Utilization Knee):</strong> Pushing <MathFormula tex="\rho" /> from{' '}
                  <code>0.50 → 0.90</code> multiplies <MathFormula tex="W_q" /> by <code>9×</code> (10 → 90 ms).
                </li>
                <li>
                  <strong>Preset 2 (Variance Trap):</strong> At fixed <MathFormula tex="\rho = 0.80" /> and{' '}
                  <MathFormula tex="E[S] = 10\,\text{ms}" />, a 4% GC pause explodes <MathFormula tex="W_q" /> to{' '}
                  <code>140 ms</code> (<code>7×</code> <MathFormula tex="M/D/1" />).
                </li>
                <li>
                  <strong>Preset 3 (Spectral Gap):</strong> Same uniform <MathFormula tex="\pi" />, yet a 1% bridge drops{' '}
                  <MathFormula tex="1 - \lambda_2 = 0.02" /> and delays mixing <code>21×</code>.
                </li>
                <li>
                  <strong>Preset 4 (Pooling &amp; Little’s Law):</strong> Sharing one <MathFormula tex="M/M/2" /> queue
                  cuts <MathFormula tex="W_q" /> from <code>80 → 35.6 ms</code> and cuts WIP <MathFormula tex="L" />{' '}
                  from <code>8.0 → 4.44</code> jobs.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-tail-at-scale-scheduling',
          title: 'State of the Art (SOTA): Kingman G/G/1, SRPT & Hedged Requests',
          subtitle: 'Modern production techniques defeating bursty arrivals, head-of-line blocking, and distributed tail amplification',
          tag: 'SOTA · Tail-at-Scale Systems',
          fragments: 3,
          takeaway:
            "Production systems tame queueing tails using Kingman's G/G/1 burstiness diagnostic (C_a² + C_s²), Shortest Remaining Processing Time (SRPT) scheduling to defeat head-of-line blocking, and Hedged Requests / Power-of-d Choices.",
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Kingman’s G/G/1 Heavy-Traffic Law</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    When arrivals are bursty (non-Poisson, arrival dispersion <MathFormula tex="C_a^2 &gt; 1" />),
                    Kingman’s approximation generalizes PK:{' '}
                    <MathFormula tex="W_q \approx \frac{\rho}{1-\rho}\cdot\frac{C_a^2 + C_s^2}{2}\cdot E[S]" />. Batch
                    cron bursts or retry storms inflate <MathFormula tex="C_a^2" />, exploding queues even when server
                    code is deterministic (<MathFormula tex="C_s^2 = 0" />)!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Shortest Remaining Processing Time (SRPT)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Pollaczek–Khinchine assumes FIFO. Under <strong>Shortest Remaining Processing Time (SRPT)</strong>,
                    short requests preempt elephants—provably minimizing mean response time <MathFormula tex="W" />{' '}
                    (Schrage 1968) and cutting <MathFormula tex="W" /> by orders of magnitude under heavy-tailed{' '}
                    <MathFormula tex="C_v^2 \gg 1" /> with negligible starvation (Bansal &amp; Harchol-Balter 2001)!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Hedged Requests &amp; Power-of-d Choices
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    In fan-out microservices (Dean &amp; Barroso 2013), issuing a backup Remote Procedure Call (RPC)
                    after the <MathFormula tex="P_{95}" /> mark (<em>hedged request</em>) adds &lt;5% load while
                    collapsing <MathFormula tex="P_{99.9}" />. Meanwhile, <strong>Power-of-2 Choices</strong> picks the
                    shorter of 2 random queues—cutting max queue depth from <MathFormula tex="\Theta(\ln n / \ln\ln n)" />{' '}
                    to <MathFormula tex="\Theta(\ln\ln n)" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every SOTA mitigation directly targets one term in Pollaczek–Khinchine or Kingman:
                <strong>rate limiting / pacing</strong> shrinks <MathFormula tex="C_a^2" />;{' '}
                <strong>SRPT / size-based isolation</strong> breaks the <MathFormula tex="C_s^2" /> coupling to short
                requests; and <strong>Power-of-2 Choices / hedged RPCs</strong> emulate shared{' '}
                <MathFormula tex="M/M/c" /> pooling across decentralized nodes without global lock contention.
              </p>
              <Callout kind="pitfall" title="Retry Storms Inflate ρ and C_a² Simultaneously">
                Naive client retries under congestion act like positive feedback: failed slow requests double effective{' '}
                <MathFormula tex="\lambda \to \lambda(1 + p_{\text{fail}})" /> AND spike burstiness{' '}
                <MathFormula tex="C_a^2" />, pushing <MathFormula tex="\rho \ge 1" /> into metastable collapse unless
                bounded by exponential backoff + jitter + token-bucket retry budgets!
              </Callout>
            </>
          ),
          terms: [
            "Kingman's G/G/1 Approximation",
            'Shortest Remaining Processing Time (SRPT)',
            'Hedged Requests (Tail at Scale)',
            'Power-of-d Choices',
          ],
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'J. Dean & L. A. Barroso',
              venue: 'Communications of the ACM, 56(2): 74–80',
              year: 2013,
              note: 'Fan-out tail amplification, hedged requests, and micro-partitioning.',
            },
            {
              label: 'The Power of Two Choices in Randomized Load Balancing',
              authors: 'M. Mitzenmacher',
              venue: 'IEEE Transactions on Parallel and Distributed Systems, 12(10): 1094–1104',
              year: 2001,
              note: 'Double-exponential queue-depth reduction via d = 2 random probes.',
            },
            {
              label: 'Analysis of SRPT Scheduling: Investigating Unfairness',
              authors: 'N. Bansal & M. Harchol-Balter',
              venue: 'ACM SIGMETRICS, pp. 279–290',
              year: 2001,
              note: 'Proof that SRPT achieves near-universal latency wins under heavy-tailed workloads.',
            },
          ],
        },
        {
          id: 'check-chapter4-synthesis',
          title: 'Synthesis Check: Diagnosing Queueing & Mixing Failures',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'When utilization ρ is modest (e.g., 60%) yet FCFS latency is severe, look at service variance C_v², arrival burstiness C_a², or head-of-line blocking—not raw CPU core count.',
          visual: (
            <CheckQuestion
              scenario="A single-threaded First-Come, First-Served (FCFS) storage worker runs at moderate CPU utilization ρ = 0.60 with mean request service time E[S] = 4 ms (Poisson arrivals). Telemetry shows mean wait W_q = 48 ms (12× E[S]) even though M/M/1 predicts only W_q = (0.6/0.4)·4 = 6 ms."
              prompt="Which diagnosis and architectural fix best explains this 8× latency gap using Pollaczek–Khinchine?"
              options={[
                {
                  id: 'a',
                  label: "Little's Law L = λW breaks down whenever Poisson arrivals face queue waits W_q > E[S]",
                  detail: 'Switching from FIFO to LIFO restores L = λW and cuts W_q back to 6 ms.',
                },
                {
                  id: 'b',
                  label: 'The worker chain is periodic with eigenvalue λ = −1, causing oscillating queue backlogs',
                  detail: 'Adding a 50% lazy self-loop reduces the spectral gap and fixes M/M/1 wait.',
                },
                {
                  id: 'c',
                  label: 'High service variance (C_v² = 15) causes Head-of-Line blocking; isolate slow jobs or use SRPT',
                  detail: 'PK gives (0.6/0.4)·[(1+15)/2]·4 = 1.5 × 8 × 4 = 48 ms; cutting C_v² → 1 slashes W_q 8× to 6 ms without changing ρ = 0.60.',
                },
                {
                  id: 'd',
                  label: 'Because ρ = 0.60 < 1, mean queue wait W_q cannot exceed 6 ms under any service distribution',
                  detail: 'The telemetry must be measuring network RTT outside the queue.',
                },
              ]}
              correctId="c"
              explanation="Under M/G/1 Pollaczek–Khinchine, W_q = [ρ/(1−ρ)] · [(1 + C_v²)/2] · E[S]. With ρ = 0.60 (so ρ/(1−ρ) = 1.5) and E[S] = 4 ms, W_q = 48 ms implies (1 + C_v²)/2 = 48 / (1.5 × 4) = 8, meaning C_v² = 15! Eliminating tail variance (e.g., splitting heavy compaction/batch jobs onto a separate pool or using SRPT preemption) cuts C_v² and collapses W_q without changing ρ = 0.60."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 5! You now connect <strong>Markov Chains &amp; Spectral Mixing</strong>{' '}
                (<MathFormula tex="\pi P = \pi" />, <MathFormula tex="\pi Q = 0" />, <MathFormula tex="1 - \lambda_2" />)
                directly to <strong>Queueing Theory</strong> (<MathFormula tex="L = \lambda W" />,{' '}
                <MathFormula tex="M/M/1" />, <MathFormula tex="M/G/1" /> Pollaczek–Khinchine, Kingman, SRPT, and
                Hedged Requests). Next in Chapter 6, we turn to{' '}
                <strong>Martingales, Renewal Theory, Continuous Stochastic Processes &amp; Quant/Causal Extensions</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
