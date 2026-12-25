import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { AmdahlIronLawLab } from './labs/AmdahlIronLawLab';

function WorkedCpiMixSvg() {
  const rows = [
    { label: 'ALU / Reg Ops', pct: '60%', cpi: '1 cyc', contrib: 0.6, barW: 72, color: 'var(--ok)' },
    { label: 'Branches', pct: '20%', cpi: '2 cyc', contrib: 0.4, barW: 48, color: 'var(--accent)' },
    { label: 'Memory Loads', pct: '20%', cpi: '5 cyc*', contrib: 1.0, barW: 120, color: 'var(--warn)' },
  ];

  return (
    <svg
      viewBox="0 0 380 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked weighted CPI calculation showing 60% ALU at 1 cycle, 20% branches at 2 cycles, and 20% memory loads at 5 cycles averaging to CPI 2.0"
    >
      <text x="0" y="16" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Worked Example: Weighted Average CPI
      </text>
      <text x="0" y="32" fontSize="9.6" fill="var(--text-muted)">
        1.0B dynamic instructions on a 3.0 GHz core (T_clk = 0.333 ns)
      </text>

      {/* Column Headers */}
      <text x="0" y="53" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
        Instr Class
      </text>
      <text x="116" y="53" textAnchor="end" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
        Mix × CPI
      </text>
      <text x="132" y="53" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
        Contribution to Avg CPI
      </text>
      <line x1="0" y1="59" x2="376" y2="59" stroke="var(--border)" strokeWidth="1" />

      {rows.map((r, i) => {
        const y = 78 + i * 32;
        return (
          <g key={r.label}>
            <text x="0" y={y} fontSize="10" fontWeight="650" fill="var(--text)">
              {r.label}
            </text>
            <text x="116" y={y} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.pct} × {r.cpi}
            </text>
            <rect x="132" y={y - 11} width={r.barW} height="15" rx="4" fill={r.color} opacity="0.88" />
            <text
              x={138 + r.barW}
              y={y}
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={r.color}
            >
              +{r.contrib.toFixed(2)} cyc
            </text>
          </g>
        );
      })}

      {/* Summary Box */}
      <rect
        x="0"
        y="156"
        width="376"
        height="56"
        rx="8"
        fill="var(--accent-soft)"
        stroke="var(--accent-border)"
      />
      <text x="12" y="175" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        CPI = 0.60 + 0.40 + 1.00 = 2.00 cyc/ins  (IPC = 0.50)
      </text>
      <text x="12" y="193" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T_CPU = 1.0B × 2.00 × 0.333 ns = 0.67 sec
      </text>
      <text x="12" y="206" fontSize="8.3" fill="var(--text-muted)">
        *5 cyc avg blends fast on-chip cache hits (~3 cyc) with rare ~300 cyc DRAM trips.
      </text>
    </svg>
  );
}

function AmdahlWorkedSvg() {
  return (
    <svg
      viewBox="0 0 780 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Worked 10-second job under Amdahl's Law with 20% serial and 80% parallel work across 1 core, 4 cores, and infinite cores"
    >
      <text x="10" y="18" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Worked 10-Second Job: 20% Serial (2 s) + 80% Parallelizable (8 s)
      </text>
      <text x="770" y="18" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        Hard Ceiling: 1 / (1 − 0.80) = 5.0×
      </text>

      {/* Row 1: 1 Core */}
      <text x="10" y="54" fontSize="10.5" fontWeight="700" fill="var(--text)">
        1 Core
      </text>
      <rect x="92" y="36" width="110" height="28" rx="4" fill="var(--danger)" opacity="0.88" />
      <text x="147" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
        Serial: 2.0 s
      </text>
      <rect x="204" y="36" width="440" height="28" rx="4" fill="var(--accent)" opacity="0.88" />
      <text x="424" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
        Parallel: 8.0 s
      </text>
      <text x="656" y="54" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        10.0 s (1.0×)
      </text>

      {/* Row 2: 4 Cores */}
      <text x="10" y="100" fontSize="10.5" fontWeight="700" fill="var(--text)">
        4 Cores
      </text>
      <rect x="92" y="82" width="110" height="28" rx="4" fill="var(--danger)" opacity="0.88" />
      <text x="147" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
        Serial: 2.0 s
      </text>
      <rect x="204" y="82" width="110" height="28" rx="4" fill="var(--ok)" opacity="0.9" />
      <text x="259" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
        8 / 4 = 2.0 s
      </text>
      <rect x="316" y="82" width="328" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="4 3" />
      <text x="480" y="100" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        6.0 s saved by 4 cores
      </text>
      <text x="656" y="100" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4.0 s (2.5×)
      </text>

      {/* Row 3: Infinite Cores */}
      <text x="10" y="146" fontSize="10.5" fontWeight="700" fill="var(--text)">
        ∞ Cores
      </text>
      <rect x="92" y="128" width="110" height="28" rx="4" fill="var(--danger)" opacity="0.95" />
      <text x="147" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
        Serial: 2.0 s
      </text>
      <rect x="204" y="128" width="440" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeDasharray="4 3" />
      <text x="424" y="146" textAnchor="middle" fontSize="9.5" fill="var(--danger)" fontWeight="650">
        Parallel drops to ~0 s, but the 2.0 s serial section never shrinks!
      </text>
      <text x="656" y="146" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2.0 s (5.0× max)
      </text>
    </svg>
  );
}

function PowerWallSvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Trend chart showing CPU clock frequency plateauing near 4 to 5 GHz after the 2005 Power Wall while transistor count and core count continue rising"
    >
      {/* Background regions */}
      <rect x="52" y="18" width="320" height="158" fill="var(--accent-soft)" opacity="0.55" />
      <rect x="372" y="18" width="380" height="158" fill="var(--warn-soft)" opacity="0.55" />

      {/* Region Headers */}
      <text x="212" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Dennard Scaling Era (1985–2005)
      </text>
      <text x="212" y="51" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Smaller transistors → lower V → “free” GHz climb
      </text>

      <text x="562" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Power Wall &amp; Multicore Era (2005–Today)
      </text>
      <text x="562" y="51" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Voltage floor hit → clock plateaus (~4–5 GHz) → cores &amp; accelerators scale
      </text>

      {/* Axes */}
      <line x1="52" y1="176" x2="752" y2="176" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="52" y1="18" x2="52" y2="176" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* 2005 Power Wall vertical divider */}
      <line
        x1="372"
        y1="18"
        x2="372"
        y2="176"
        stroke="var(--danger)"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <rect x="314" y="62" width="116" height="22" rx="4" fill="var(--danger)" />
      <text x="372" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
        ~2005 Power Wall
      </text>

      {/* Transistors curve (Moore's Law — still climbing on log scale) */}
      <polyline
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2.4"
        strokeDasharray="6 3"
        points="65,160 160,140 260,118 372,92 500,66 630,43 738,26"
      />
      <text x="742" y="29" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--purple)">
        Transistors / Chip (Moore’s Law)
      </text>

      {/* Clock Frequency curve (climbs steeply then plateaus ~4-5 GHz) */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        points="65,168 140,156 220,136 300,104 372,88 460,87 560,84 660,80 738,78"
      />
      <text x="740" y="72" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Clock Frequency (~4–5 GHz ceiling)
      </text>

      {/* Core Count curve (flat at 1 until 2005, then surges) */}
      <polyline
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
        points="65,170 220,170 372,168 440,152 520,132 620,110 738,94"
      />
      <text x="740" y="110" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        CPU Cores &amp; Accelerators (1 → 128+)
      </text>

      {/* Year labels */}
      {[
        { x: 65, y: '1985' },
        { x: 218, y: '1995' },
        { x: 372, y: '2005' },
        { x: 555, y: '2015' },
        { x: 738, y: '2025' },
      ].map((t) => (
        <text key={t.y} x={t.x} y="194" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
          {t.y}
        </text>
      ))}

      <text
        x="22"
        y="100"
        textAnchor="middle"
        fontSize="10"
        fill="var(--text-muted)"
        transform="rotate(-90 22 100)"
      >
        Relative Scale (Log)
      </text>
    </svg>
  );
}

export const performanceAndPowerWallTopic: Topic = {
  id: 'performance-and-power-wall',
  number: '1.2',
  title: 'Quantitative Performance: Iron Law, Amdahl’s Law & the Power Wall',
  summary:
    'Master the Iron Law (with weighted CPI), Amdahl’s vs. Gustafson’s scaling laws, and the power physics behind the Power Wall, Dark Silicon, and DVFS.',
  status: 'ready',
  sections: [
    {
      id: 'iron-law-amdahl-power-wall',
      number: '1.2.1',
      title: 'The Iron Law, Amdahl’s Law, Dennard Scaling & Dark Silicon',
      depth: 'mechanism',
      summary:
        'Decomposing CPU time with the Iron Law and weighted CPI, strong vs. weak scaling (Amdahl, Gustafson, USL), interactive scaling lab, dynamic/static power physics, and Dark Silicon.',
      prerequisites: [
        'Topic 1.1 (Fetch–Decode–Execute cycle, instructions, clock cycles, registers vs. RAM)',
        'Basic algebra (fractions, weighted averages, exponents)',
      ],
      terms: [
        'Iron Law of Processor Performance',
        'Instruction Count (IC)',
        'Cycles Per Instruction (CPI)',
        'IPC',
        'Clock Period',
        'Clock Frequency',
        'Amdahl’s Law',
        'Gustafson’s Law',
        'Universal Scalability Law',
        'Dennard Scaling',
        'Moore’s Law',
        'Power Wall',
        'Dark Silicon',
        'DVFS',
      ],
      slides: [
        {
          id: 'iron-law-and-amdahl-derivation',
          title: 'The Iron Law: Decomposing Single-Core Execution Time',
          subtitle:
            'Before guessing why a program is slow, break CPU execution time into its exact three interacting factors — and see how weighted CPI emerges.',
          tag: 'Quantitative Model',
          fragments: 2,
          takeaway:
            'CPU Time = IC × CPI × T_clk; average CPI is the weighted mix of fast ALU ops and slow memory loads, and modern superscalar cores can even reach CPI < 1 (IPC > 1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Derivation
                  title="Deriving the Iron Law"
                  steps={[
                    {
                      label: 'Clock ticks × tick duration (T_clk = 1 / f)',
                      tex: String.raw`T_{\text{CPU}} = \text{Total Cycles} \times T_{\text{clk}} = \frac{\text{Total Cycles}}{f}`,
                      note: 'At f = 3 GHz, each tick lasts T_clk = 0.333 ns.',
                    },
                    {
                      label: 'Factor Total Cycles into Dynamic IC × Avg CPI',
                      tex: String.raw`\text{Total Cycles} = \text{IC} \times \text{CPI}, \quad \text{CPI} = \sum_i \text{freq}_i \times \text{CPI}_i`,
                      note: 'IPC = 1 / CPI measures Instructions Per Cycle (throughput per tick).',
                    },
                    {
                      label: 'The Iron Law of Processor Performance',
                      tex: String.raw`T_{\text{CPU}} = \text{IC} \times \text{CPI} \times T_{\text{clk}} = \frac{\text{IC} \times \text{CPI}}{f}`,
                      note: 'All three factors interact — raising f backfires if CPI rises faster!',
                    },
                  ]}
                />

                <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <WorkedCpiMixSvg />
                </div>
              </div>

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Static vs. Dynamic IC
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Static IC</strong> is the size of your compiled binary. The Iron Law uses{' '}
                      <strong>Dynamic IC</strong> — instructions actually <em>executed</em> (a 5-instruction
                      loop running 10⁶ times = 5M dynamic IC).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. CPU Time vs. Wall Time
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>T_CPU</code> counts only active CPU ticks. User-visible{' '}
                      <strong>wall-clock latency</strong> also includes disk/network I/O, mutex waits, and OS
                      preemption — always distinguish <em>latency</em> from <em>throughput</em>!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Can CPI Drop Below 1.0?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Yes! While stalls push <code>CPI &gt; 1</code>, modern <em>pipelined &amp; superscalar</em>{' '}
                      cores (Ch. 2 &amp; 4) overlap and complete 2–4+ instructions per tick — reaching{' '}
                      <code>CPI = 0.5</code> (<code>IPC = 2.0</code>)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Iron Law', 'IC', 'CPI', 'IPC', 'Clock Period', 'Static vs. Dynamic IC', 'CPU Time vs. Wall Time'],
          notes: (
            <>
              <p>
                Notice how cleanly the <strong>Iron Law</strong> assigns ownership across the entire computing
                stack:
              </p>
              <ul>
                <li>
                  <strong>Algorithm &amp; Compiler</strong> primarily control <strong>dynamic IC</strong> (how
                  many instructions actually run) and shape <code>CPI</code> by keeping hot variables in
                  registers instead of DRAM.
                </li>
                <li>
                  <strong>Instruction Set Design (Topic 1.3)</strong> trades off <code>IC</code> and{' '}
                  <code>CPI</code>: simpler fixed-width instructions may raise <code>IC</code> slightly while
                  cutting <code>CPI</code> and shortening <code>T_clk</code>.
                </li>
                <li>
                  <strong>Core Design (Chapters 2–4) &amp; Chip Manufacturing</strong> govern <code>CPI</code>{' '}
                  and clock frequency <code>f</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="The “Megahertz Myth”">
                Comparing two processors by clock frequency (GHz) alone ignores both <code>IC</code> and{' '}
                <code>CPI</code>. In the early 2000s, high-GHz chips with high average <code>CPI</code> were
                routinely beaten by lower-GHz chips that completed more work per clock tick (lower{' '}
                <code>CPI</code>, or higher <strong>IPC</strong> = <code>1 / CPI</code>).
              </Callout>
              <p>
                <strong>Latency vs. Throughput:</strong> Reducing <code>T_CPU</code> lowers single-task{' '}
                <em>latency</em> (time to finish one request). Increasing <em>throughput</em> (requests finished
                per second) can come from lower latency <em>or</em> from running many tasks concurrently across
                multiple cores — which brings us directly to Amdahl’s Law next!
              </p>
            </>
          ),
          references: [
            {
              label: 'Computer Architecture: A Quantitative Approach',
              authors: 'John L. Hennessy & David A. Patterson',
              note: 'Chapter 1 formalization of the Iron Law of Processor Performance and weighted CPI.',
            },
          ],
        },
        {
          id: 'amdahl-and-gustafson-scaling',
          title: 'Amdahl’s Law & Strong vs. Weak Scaling',
          subtitle:
            'How much faster can N cores finish one fixed job — and why does scaling change completely when the workload grows with N?',
          tag: 'Parallel Scaling',
          fragments: 1,
          takeaway:
            'Under fixed problem size (Amdahl), speedup is strictly capped at 1 / (1 − p_serial); under fixed wall time (Gustafson), scaled speedup grows linearly in p_scaled unless coherency contention causes retrograde scaling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <AmdahlWorkedSvg />
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Strong Scaling: Amdahl’s Law (Fixed Job Size W)
                    </div>
                    <MathFormula
                      tex={String.raw`S(N) = \frac{T_1}{T_N} = \frac{1}{(1 - p_{\text{serial}}) + \dfrac{p_{\text{serial}}}{N}} \;\le\; \frac{1}{1 - p_{\text{serial}}}`}
                      display
                    />
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Hypotheses:</strong> Homogeneous cores, zero sync/comm overhead, perfect load balance, and fixed problem size <code>W</code>. Because serial fraction <code>(1 − p_serial)</code> of <code>T_1</code> never shrinks, speedup caps at <code>1 / (1 − p_serial)</code>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Weak Scaling: Gustafson’s Law (Fixed Wall Time T_N)
                    </div>
                    <MathFormula tex={String.raw`S_G(N) = (1 - p_{\text{scaled}}) + p_{\text{scaled}} \cdot N`} display />
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Here <code>p_scaled</code> is the parallel fraction measured on the <em>scaled N-core run</em> <code>T_N</code> (distinct from <code>p_serial</code>!). Growing work <code>W ∝ N</code> at fixed wall time yields near-linear throughput scaling.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Amdahl’s Law', 'Gustafson’s Law', 'strong scaling', 'weak scaling', 'Universal Scalability Law'],
          notes: (
            <>
              <p>
                Amdahl’s Law (1967) and Gustafson’s Law (1988) are not contradictions — they answer two
                different engineering questions:
              </p>
              <ul>
                <li>
                  <strong>Amdahl’s Law (Strong Scaling):</strong> <em>“I have one 10-second database query or
                  build. How fast can 64 cores finish it?”</em> If 20% of the query (parsing + final merge) is
                  serial, you can never beat 2.0 seconds (<code>5×</code>).
                </li>
                <li>
                  <strong>Gustafson’s Law (Weak Scaling):</strong> <em>“I have 64× more users sending
                  independent requests. How many requests/sec can 64 cores serve?”</em> Because the parallel
                  work expands with <code>N</code> while the fixed serial setup stays small, aggregate
                  throughput scales almost linearly.
                </li>
              </ul>
              <Callout kind="production" title="Staff+ Reality Check: Gunther’s Universal Scalability Law (USL)">
                Amdahl’s Law is actually an <strong>optimistic ceiling</strong>! It assumes cores coordinate for
                free. In real multi-core servers, Neil Gunther’s <strong>Universal Scalability Law</strong> adds
                a cross-core coherency/contention term <code>β</code>:{' '}
                <code>S(N) = N / (1 + α(N − 1) + β·N(N − 1))</code>. When lock contention or shared cache-line
                bouncing makes <code>β &gt; 0</code>, throughput doesn’t merely plateau — it goes{' '}
                <strong>retrograde</strong>, meaning adding more cores actually makes your service{' '}
                <em>slower</em>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities',
              authors: 'Gene M. Amdahl',
              venue: 'AFIPS Spring Joint Computer Conference',
              year: 1967,
              note: 'Original paper formulating the serial-fraction bottleneck known as Amdahl’s Law.',
            },
            {
              label: 'Reevaluating Amdahl’s Law',
              authors: 'John L. Gustafson',
              venue: 'Communications of the ACM',
              year: 1988,
              note: 'Fixed-time (weak) scaling complement to Amdahl’s fixed-problem-size model.',
            },
            {
              label: 'Guerrilla Capacity Planning: A Tactical Approach to Planning for Highly Scalable Applications and Services',
              authors: 'Neil J. Gunther',
              year: 2007,
              note: 'Formalizes the Universal Scalability Law (USL) capturing retrograde scaling under coherency contention.',
            },
          ],
        },
        {
          id: 'amdahl-iron-law-lab',
          title: 'Interactive Lab: Amdahl’s Law & the Iron Law Explorer',
          subtitle:
            'Explore both tabs: test why a 5% serial bottleneck crushes 128 cores (Tab 1), then trigger the Megahertz Trap in the Iron Law calculator (Tab 2).',
          tag: 'Interactive Lab',
          takeaway:
            'At p = 95%, 128 cores deliver just ~17.4× speedup (87% of runtime spent in the 5% bottleneck); on one core, a 5 GHz chip with high CPI (560 ms) loses to a 3 GHz chip (500 ms)!',
          visual: <AmdahlIronLawLab />,
          terms: ['Amdahl’s Law', 'serial bottleneck', 'parallel efficiency', 'Iron Law', 'Megahertz Trap'],
          notes: (
            <>
              <p>
                Run three revealing experiments across <strong>both tabs</strong> above:
              </p>
              <ol>
                <li>
                  <strong>Tab 1 — Diminishing returns on 128 cores:</strong> Keep <strong>p = 95.0%</strong> (5%
                  serial work, e.g., a global mutex or final merge) and slide <strong>N</strong> from{' '}
                  <strong>64</strong> to <strong>128 cores</strong>. Doubling hardware cost inches speedup from{' '}
                  <code>15.42×</code> to <code>17.42×</code> (+13%). Now keep <strong>N = 128</strong> and
                  improve <strong>p = 95% → 99%</strong>: speedup leaps to <code>56.4×</code> — over{' '}
                  <strong>3× faster</strong> on the exact same server!
                </li>
                <li>
                  <strong>Tab 2 — The “Megahertz Trap” preset:</strong> Click{' '}
                  <strong>Tab 2 (Iron Law)</strong> and compare <em>Balanced (3.0 GHz, CPI 1.5 → 500 ms)</em>{' '}
                  against <em>Megahertz Trap (5.0 GHz, CPI 2.8 → 560 ms)</em>. <strong>Why does 5 GHz inflate
                  CPI?</strong> Because main DRAM latency stays fixed at ~100 ns! At 3 GHz (0.33 ns/tick), a RAM
                  miss stalls ~300 cycles; at 5 GHz (0.20 ns/tick), that exact same RAM miss stalls{' '}
                  <strong>500 cycles</strong>, inflating average CPI and making the “faster” clock slower!
                </li>
                <li>
                  <strong>Tab 2 — Smarter Algorithm (-30% IC) &amp; Superscalar CPI &lt; 1:</strong> Click{' '}
                  <em>Smarter Algorithm</em> (<code>IC = 0.70B → 326.7 ms</code>) to see how algorithmic work
                  reduction beats raw frequency. Then slide CPI down to <code>0.5</code> (<code>IPC = 2.0</code>)
                  to preview what superscalar multi-issue cores achieve in Chapter 4.
                </li>
              </ol>
              <Callout kind="invariant" title="Make the Common Case Fast — Then Hunt the New Bottleneck">
                Once you parallelize 95% of a workload across 128 cores, the remaining 5% serial code is no
                longer “small” — it now consumes <strong>87% of total wall-clock execution time</strong>.
                Systems engineers always profile <em>after</em> scaling to eliminate whichever bottleneck now
                dominates.
              </Callout>
            </>
          ),
        },
        {
          id: 'power-physics-and-dennard-scaling',
          title: 'Power Physics & the Collapse of Dennard Scaling',
          subtitle:
            'If serial code limits multicore scaling, why didn’t chipmakers simply keep pushing single-core clocks from 4 GHz to 20 GHz?',
          tag: 'Physics of Silicon',
          fragments: 2,
          takeaway:
            'Total power is P_total = α·C·V²·f + V·I_leak; at fixed V (~0.8 V floor), P_dyn scales linearly with f while post-Dennard density n raises power/area; along a fixed-process DVFS curve (V ∝ f), P_dyn grows cubically (~f³).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                    Total Chip Power = Dynamic Switching Power + Static Leakage Power
                  </div>
                  <MathFormula
                    tex={String.raw`P_{\text{total}} = P_{\text{dyn}} + P_{\text{static}} = \underbrace{\alpha \cdot C \cdot V^2 \cdot f}_{\text{switching heat}} + \underbrace{V \cdot I_{\text{leak}}}_{\text{off-state leakage}}`}
                    display
                  />
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                      gap: '0.45rem',
                      marginTop: '0.4rem',
                      fontSize: '0.74rem',
                    }}
                  >
                    <div style={{ padding: '0.35rem 0.45rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                      <strong className="mono" style={{ color: 'var(--accent)' }}>α (Activity)</strong>
                      <div style={{ color: 'var(--text-muted)' }}>Fraction of circuits toggling per tick</div>
                    </div>
                    <div style={{ padding: '0.35rem 0.45rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                      <strong className="mono" style={{ color: 'var(--teal)' }}>C (Capacitance)</strong>
                      <div style={{ color: 'var(--text-muted)' }}>Tiny “charge buckets” on wires &amp; gates</div>
                    </div>
                    <div style={{ padding: '0.35rem 0.45rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>V² (Voltage²)</strong>
                      <div style={{ color: 'var(--text-muted)' }}>Energy per bucket flip scales as ½CV²</div>
                    </div>
                    <div style={{ padding: '0.35rem 0.45rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                      <strong className="mono" style={{ color: 'var(--purple)' }}>f (Frequency)</strong>
                      <div style={{ color: 'var(--text-muted)' }}>Switches per second (GHz)</div>
                    </div>
                    <div style={{ padding: '0.35rem 0.45rem', borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                      <strong className="mono" style={{ color: 'var(--warn)' }}>I_leak (Leakage)</strong>
                      <div style={{ color: 'var(--text-muted)' }}>Current seeping even when “off”</div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Fixed-Process DVFS Math: Why V ∝ f Gives P ∝ f³
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      At a <em>fixed</em> voltage floor (<code>V ≈ 0.8 V</code>), dynamic power scales linearly (<code>P_dyn ∝ f</code>). Cubic <code>f³</code> scaling happens on a <strong>fixed-process DVFS curve</strong> where raising <code>f</code> by <strong>+25%</strong> forces raising <code>V</code> by ~<strong>+25%</strong> (alpha-power timing law, <code>V ∝ f</code>):
                    </p>
                    <MathFormula
                      tex={String.raw`\frac{P_{\text{new}}}{P_{\text{old}}} = \left(\frac{V_{\text{new}}}{V_{\text{old}}}\right)^2 \!\cdot \frac{f_{\text{new}}}{f_{\text{old}}} \approx (1.25)^2 \times 1.25 = 1.25^3 \approx \mathbf{1.95\times}`}
                      display
                    />
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.77rem', color: 'var(--danger)', fontWeight: 600 }}>
                      Nearly 2× heat for 1.25× clock — air cooling cannot survive chasing GHz via voltage!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Post-Dennard Collapse: Density n vs. Voltage Floor (~2005)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.54 }}>
                      <li>
                        <strong>Moore’s Law (1965):</strong> Transistor density <code>n</code> per mm² kept doubling across nodes past 2005.
                      </li>
                      <li>
                        <strong>Dennard Scaling (1974):</strong> Shrinking nodes cut <code>C</code> and <code>V</code> together, keeping power density <code>P/A ∝ n·C·V²·f</code> constant.
                      </li>
                      <li>
                        <strong>Voltage Floor (~0.8 V):</strong> Once <code>V</code> stalled to prevent runaway subthreshold <code>I_leak</code>, rising density <code>n</code> pushed <code>P/A</code> into the thermal wall!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Dynamic Power', 'Static Leakage', 'Dennard Scaling', 'Moore’s Law', 'Power Wall'],
          notes: (
            <>
              <p>
                <strong>Physical intuition for <code>P_dyn = α · C · V² · f</code>:</strong> Think of every wire
                and transistor gate on a chip as a microscopic bucket of electrical charge (capacitance{' '}
                <code>C</code>). Switching a bit from <code>0 → 1</code> fills the bucket to voltage{' '}
                <code>V</code>; switching <code>1 → 0</code> dumps that charge to ground as{' '}
                <strong>heat</strong>. Each flip dissipates energy proportional to <code>C · V²</code>, and
                doing it <code>α · f</code> times per second yields dynamic power.
              </p>
              <p>
                <strong>Why static leakage broke Dennard Scaling:</strong> To turn a MOSFET transistor cleanly
                “off” at lower supply voltage <code>V</code>, engineers also had to lower its threshold voltage{' '}
                <code>V_th</code>. Below ~0.8 V, thermal electron noise and quantum tunneling across atom-thin
                gate oxides cause exponential <strong>subthreshold leakage current</strong> (<code>I_leak</code>)
                even when a circuit is idle! Once <code>V</code> could no longer fall, every extra megahertz
                turned straight into uncoolable heat.
              </p>
              <Callout kind="invariant" title="Why Two Moderate Cores Crush One Overclocked Core">
                Running <strong>2 cores at 0.8× frequency and 0.8× voltage</strong> delivers{' '}
                <code>2 × 0.8 = 1.6×</code> parallel throughput while consuming{' '}
                <code>2 × (0.8)³ = 1.02×</code> power — almost the exact same heat budget as 1 full-speed core!
                That cubic voltage–frequency trade-off is the physical reason the entire industry pivoted to
                multicore chips in 2005.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Design of Ion-Implanted MOSFET’s with Very Small Physical Dimensions',
              authors: 'Robert H. Dennard et al.',
              venue: 'IEEE Journal of Solid-State Circuits',
              year: 1974,
              note: 'Formulated constant-field (Dennard) scaling that drove two decades of frequency gains.',
            },
            {
              label: 'Cramming More Components onto Integrated Circuits',
              authors: 'Gordon E. Moore',
              venue: 'Electronics Magazine',
              year: 1965,
              note: 'Original observation of exponential transistor-density scaling (Moore’s Law).',
            },
          ],
        },
        {
          id: 'dennard-scaling-power-wall-dark-silicon',
          title: 'Dark Silicon, DVFS & Domain-Specific Accelerators',
          subtitle:
            'With chip cooling capped around ~100–350 W (TDP), modern processors power-gate unused silicon, scale clocks dynamically, and offload hot loops to accelerators.',
          tag: 'Modern Silicon',
          fragments: 2,
          takeaway:
            'Modern chips pack billions of transistors that cannot all switch at peak speed simultaneously — driving DVFS Turbo scaling, multicore fleets, and specialized GPUs/AI accelerators.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PowerWallSvg />

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Dark Silicon &amp; TDP Ceiling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Moore’s Law kept packing billions of transistors onto a die, but{' '}
                      <strong>TDP (Thermal Design Power, ~100–350 W)</strong> prevents running them all at peak
                      clock simultaneously. Unused blocks are power-gated off — literally{' '}
                      <strong>“Dark Silicon”</strong>.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. DVFS &amp; Turbo Boost
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>DVFS</strong> (Dynamic Voltage &amp; Frequency Scaling) boosts 1–2 busy cores up
                      to ~5.5 GHz while idle cores stay dark, then drops <em>all-core</em> frequency to
                      ~3.0–3.5 GHz when every core or heavy SIMD (<code>AVX-512</code>) lights up.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Domain-Specific Accelerators
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If most transistors must stay dark anyway, fill that area with specialized engines —{' '}
                      <strong>GPUs, AI matrix units (TPUs/NPUs), AES crypto &amp; video codecs</strong> —
                      delivering 10–100× more ops/watt when woken up!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Dark Silicon', 'TDP', 'DVFS', 'Turbo Boost', 'AVX-512', 'Domain-Specific Accelerators'],
          notes: (
            <>
              <Callout kind="production" title="Production Trade-Off: Cloud Servers vs. High-Frequency Trading (HFT)">
                The Power Wall creates two sharply opposite server buying strategies in industry:
                <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Cloud Hyperscalers (AWS, GCP, Azure):</strong> Serve millions of independent
                    requests (near-100% weak scaling). They buy{' '}
                    <strong>128–192 moderate-clock cores (~2.4–3.2 GHz)</strong> per socket to maximize{' '}
                    <em>throughput per watt and per rack dollar</em>.
                  </li>
                  <li>
                    <strong>High-Frequency Trading (HFT) &amp; Latency-Critical Engines:</strong> A single
                    order-matching loop is largely <strong>serial</strong> — extra cores cannot split one
                    incoming packet. HFT desks disable excess cores to stay inside TDP and pay huge premiums for{' '}
                    <strong>hand-binned</strong> (individually tested and cherry-picked from the fastest silicon
                    dies on a wafer) <strong>5.5–6.0+ GHz liquid-cooled chips</strong> purely to shave
                    nanoseconds off the serial critical path!
                  </li>
                </ul>
              </Callout>
              <Callout kind="pitfall" title="Kubernetes & Cloud p99 Tail-Latency Incidents from P_dyn = α·C·V²·f">
                Power physics shows up directly in production dashboards as mysterious <strong>p99 latency
                spikes</strong>:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>AVX-512 downclocking:</strong> Wide 512-bit vector instructions suddenly spike the
                    circuit activity factor <code>α</code>. To stay within TDP, the CPU’s DVFS controller
                    temporarily slashes clock frequency <code>f</code> — slowing down unrelated threads sharing
                    the core or socket.
                  </li>
                  <li>
                    <strong>Noisy neighbors sharing a socket’s TDP:</strong> Even when Kubernetes CPU quotas
                    isolate your pod onto dedicated cores, a neighbor pod pegging 60 other cores on the same
                    physical socket consumes the socket’s shared power/thermal budget (enforced via RAPL{' '}
                    <code>PL1/PL2</code> windows and <code>intel_pstate</code>/<code>schedutil</code> governors),
                    pulling your cores down from 4.5 GHz Turbo to 2.9 GHz base clock!
                  </li>
                </ul>
              </Callout>
              <Callout kind="production" title="Live Linux Power, Frequency & C-State Diagnostics (3 AM Runbook)">
                <p style={{ margin: '0 0 0.35rem' }}>
                  Never guess whether thermal/RAPL throttling or deep idle wakeups caused a p99 spike — verify directly on the host:
                </p>
                <ul style={{ margin: 0, paddingLeft: '1.15rem' }}>
                  <li>
                    <code>turbostat --Summary --interval 1</code> — prints live per-package <code>PkgWatt</code>, actual <code>Bzy_MHz</code>, and <code>CPU%c1</code>/<code>CPU%c6</code> idle state residency.
                  </li>
                  <li>
                    <code>cpupower frequency-info</code> &amp; <code>cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor</code> — inspect active frequency governor (<code>performance</code> vs. <code>powersave</code>); run <code>lscpu</code> to audit socket topology and SIMD flags.
                  </li>
                  <li>
                    <strong>Deep C-State (C6) wake-up cliff:</strong> Power-gated <code>C6</code> saves idle watts but incurs <strong>~50–150 µs wake-up latency</strong> on bursty RPC/HFT traffic. Pin critical latency hosts with <code>intel_idle.max_cstate=0</code> (kernel boot) or hold <code>/dev/cpu_dma_latency</code> open with <code>0</code>!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Dark Silicon and the End of Multicore Scaling',
              authors: 'Hadi Esmaeilzadeh, Emily Blem, Renee St. Amant, Karthikeyan Sankaralingam & Doug Burger',
              venue: 'ISCA',
              year: 2011,
              note: 'Quantified how thermal power budgets leave an increasing fraction of chip area dark, motivating domain-specific accelerators.',
            },
            {
              label: 'A New Golden Age for Computer Architecture',
              authors: 'John L. Hennessy & David A. Patterson',
              venue: 'Turing Award Lecture / CACM',
              year: 2019,
              note: 'Explains why the end of Dennard Scaling ushered in domain-specific hardware architectures.',
            },
          ],
        },
        {
          id: 'mean-aggregation-and-hill-marty',
          title: 'Evaluation Rigor: Benchmark Means & Hill–Marty Multicore Bounds',
          subtitle:
            'Summarizing multi-benchmark speedups without statistical fallacies — and deriving optimal core size vs. core count under fixed silicon area.',
          tag: 'Formal Bounds',
          fragments: 1,
          takeaway:
            'Use Geometric Mean for normalized ratios and Weighted Harmonic Mean for rates (Fleming–Wallace / Smith); under Pollack’s Rule (√r), Hill–Marty shows why asymmetric fat-core + many-small-core chips outperform uniform arrays.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: 0 }}>
                    1. Benchmark Mean Rules (Fleming–Wallace &amp; Smith)
                  </div>
                  <MathFormula
                    tex={String.raw`\text{GM}(r) = \left(\prod_{i=1}^{k} r_i\right)^{\!1/k}, \qquad \text{HM}_{\text{rate}} = \frac{k}{\sum_{i=1}^k \frac{1}{\text{Rate}_i}}`}
                    display
                  />
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Never Arithmetic Mean normalized speedups:</strong> Flipping which CPU is the baseline changes the ranking!
                    </li>
                    <li>
                      <strong>Total Execution Time:</strong> Valid for equal-weight raw seconds (<MathFormula tex="\sum T_i" />).
                    </li>
                    <li>
                      <strong>Geometric Mean (SPEC CPU):</strong> Consistent under baseline changes for normalized dimensionless ratios.
                    </li>
                    <li>
                      <strong>Weighted Harmonic Mean:</strong> Required to average rates (IPC, throughput, FLOP/s) weighted by work.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: 0 }}>
                    2. Hill–Marty Multicore Amdahl + Pollack’s Rule
                  </div>
                  <MathFormula
                    tex={String.raw`S_{\text{sym}}(n, r) = \frac{1}{\dfrac{1 - p}{\sqrt{r}} + \dfrac{p \cdot r}{n \sqrt{r}}}, \quad S_{\text{asym}}(n, r) = \frac{1}{\dfrac{1 - p}{\sqrt{r}} + \dfrac{p}{\sqrt{r} + n - r}}`}
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Given fixed chip area of <code>n</code> <strong>Base Core Equivalents (BCEs)</strong>, Pollack’s empirical rule says spending <code>r</code> BCEs on one larger core boosts single-thread speed by <MathFormula tex="\approx \sqrt{r}" />. Symmetric chips waste area on serial phases or starve parallel phases — motivating <strong>asymmetric P-core + E-core</strong> designs!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Geometric Mean', 'Harmonic Mean', 'Pollack’s Rule', 'Hill–Marty', 'Base Core Equivalent (BCE)'],
          notes: (
            <>
              <p>
                <strong>Why Arithmetic Mean of normalized ratios lies (Fleming &amp; Wallace 1986):</strong>{' '}
                Suppose Program A runs in 10 s on CPU X and 5 s on CPU Y (Y is 2.0×), while Program B runs in
                5 s on X and 10 s on Y (Y is 0.5×). Arithmetic mean normalized to X gives{' '}
                <code>(2.0 + 0.5)/2 = 1.25×</code> (claiming Y wins!); normalize to Y and arithmetic mean gives{' '}
                <code>(0.5 + 2.0)/2 = 1.25×</code> (claiming X wins!). Only the <strong>Geometric Mean</strong>{' '}
                (<MathFormula tex="\sqrt{2.0 \times 0.5} = 1.00\times" />) is invariant to baseline choice.
              </p>
              <Callout kind="invariant" title="Hill & Marty (2008): Why Heterogeneous Cores Beat Uniform Arrays">
                Under Pollack’s Rule (<MathFormula tex="\text{perf}(r) = \sqrt{r}" />), increasing single-core
                area by <code>4×</code> only doubles serial performance while shrinking core count by{' '}
                <code>4×</code>. An <strong>asymmetric</strong> chip allocating one <code>r</code>-BCE “fat”
                core for the serial bottleneck <MathFormula tex="(1-p)" /> plus <code>n - r</code> slim 1-BCE
                cores for the parallel section strictly dominates symmetric layouts — directly explaining modern
                P-core/E-core CPUs and CPU+GPU heterogeneous SoCs!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'How Not to Lie with Statistics: The Correct Way to Summarize Benchmark Results',
              authors: 'Philip J. Fleming & John J. Wallace',
              venue: 'Communications of the ACM',
              year: 1986,
              note: 'Proves Geometric Mean uniqueness for summarizing normalized benchmark ratios.',
            },
            {
              label: 'Characterizing Computer Performance with a Single Number',
              authors: 'James E. Smith',
              venue: 'Communications of the ACM',
              year: 1988,
              note: 'Shows why Harmonic Mean is required for averaging rates (IPS/MFLOPS) and Total Time for absolute runtimes.',
            },
            {
              label: 'Amdahl’s Law in the Multicore Era',
              authors: 'Mark D. Hill & Michael R. Marty',
              venue: 'IEEE Computer',
              year: 2008,
              note: 'Extends Amdahl’s Law with Base Core Equivalents (BCEs) and Pollack’s √r rule for symmetric, asymmetric, and dynamic multicore chips.',
            },
          ],
        },
        {
          id: 'performance-power-check',
          title: 'Quick Check: Scaling a Server Under Amdahl’s Law & the Power Wall',
          subtitle: 'Apply both quantitative performance models to a real engineering purchase decision.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your backend service processes requests where 90% of CPU work parallelizes cleanly across cores, but 10% must serialize behind a single global lock. Your team currently runs on a 64-core 3.0 GHz server and is deciding how to make the service dramatically faster."
              prompt="Which option yields the biggest speedup, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Upgrade from 64 cores to a 256-core server running at the same 3.0 GHz clock frequency',
                  detail: '4× more cores should yield nearly 4× higher overall throughput',
                },
                {
                  id: 'b',
                  label: 'Wait for a 20 GHz air-cooled single-core CPU next year to speed up the serial lock by 6.7×',
                  detail: 'Clock speeds double every two years under Moore’s Law',
                },
                {
                  id: 'c',
                  label: 'Eliminate the global lock (cutting serial work from 10% to 1%) on the existing 64-core server',
                  detail: 'Raises speedup from ~8.8× to ~39.3× without buying new silicon',
                },
                {
                  id: 'd',
                  label: 'Deploy a higher-GHz processor even if its average CPI triples on your actual workload',
                  detail: 'Higher clock frequency always reduces total CPU execution time',
                },
              ]}
              correctId="c"
              explanation="With 10% serial work, Amdahl’s ceiling is 1 / 0.10 = 10× forever! At 64 cores you are already at 1 / (0.10 + 0.90/64) = 8.77×, so quadrupling to 256 cores only inches you to 9.66× (+10% for 4× the hardware). Meanwhile, the Power Wall prevents 20 GHz air-cooled chips, and tripling CPI ruins a GHz gain under the Iron Law. Cutting the serial lock from 10% to 1% lifts your 64-core speedup to 1 / (0.01 + 0.99/64) = 39.3×!"
            />
          ),
          terms: ['Amdahl’s Law', 'Power Wall', 'Iron Law'],
          notes: (
            <p>
              Real-world performance engineering always combines the Iron Law (reducing work per core),
              Amdahl’s Law (eliminating serial bottlenecks), and power awareness (choosing core counts vs.
              frequency to match workload parallelism).
            </p>
          ),
        },
      ],
    },
  ],
};
