import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { LatencyQueueingAmdahlLab } from './labs/LatencyQueueingAmdahlLab';

function AmdahlVsGustafsonSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Amdahl's Fixed-Workload Speedup ceiling versus Gustafson's Fixed-Time Scaled Speedup"
    >
      {/* Left: Amdahl (Fixed Workload) */}
      <rect x="14" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Amdahl’s Law (Fixed Workload W)
      </text>
      <text x="28" y="48" fontSize="9.1" fill="var(--text-muted)">
        p = 0.80 parallel shrinks with N; serial (1 - p) = 0.20 stays fixed
      </text>

      {/* N=1 bar */}
      <text x="28" y="76" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        N=1
      </text>
      <rect x="70" y="62" width="60" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="100" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        0.20
      </text>
      <rect x="132" y="62" width="248" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="256" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.80 parallel (T = 1.00)
      </text>

      {/* N=4 bar */}
      <text x="28" y="110" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        N=4
      </text>
      <rect x="70" y="96" width="60" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="100" y="111" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        0.20
      </text>
      <rect x="132" y="96" width="60" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="162" y="111" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.20
      </text>
      <text x="202" y="111" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        T = 0.40 → S(4) = 2.50×
      </text>

      {/* N=64 bar */}
      <text x="28" y="144" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        N=64
      </text>
      <rect x="70" y="130" width="60" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="100" y="145" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        0.20
      </text>
      <rect x="132" y="130" width="12" height="22" rx="2" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="152" y="145" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        T = 0.2125 → S(64) = 4.71× (wall 5×)
      </text>

      <text x="208" y="178" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Serial 0.20 blocks scaling even on infinite cores
      </text>

      {/* Right: Gustafson (Fixed Time) */}
      <rect x="418" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Gustafson’s Law (Fixed Wall Time)
      </text>
      <text x="434" y="48" fontSize="9.1" fill="var(--text-muted)">
        More cores let us run N× larger problem sizes in the SAME time
      </text>

      {/* N=1 bar */}
      <text x="434" y="76" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        N=1
      </text>
      <rect x="478" y="62" width="44" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="500" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        s
      </text>
      <rect x="524" y="62" width="120" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="584" y="77" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 - s work
      </text>

      {/* N=64 scaled bar */}
      <text x="434" y="114" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        N=64
      </text>
      <rect x="478" y="100" width="44" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="500" y="115" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        s
      </text>
      <rect x="524" y="100" width="264" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="656" y="115" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        N × (1 - s) parallel work!
      </text>

      <rect x="434" y="134" width="354" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="611" y="153" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        S_scaled(64) = 64 - 0.20 × 63 = 51.4×
      </text>
      <text x="611" y="170" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Explains Graphics Processing Unit (GPU) &amp; AI batch scaling!
      </text>
    </svg>
  );
}

function LittlesLawPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Little's Law conservation diagram showing 100 requests per second arriving and spending 50 milliseconds inside the service resulting in 5 concurrent requests in flight"
    >
      <rect x="12" y="8" width="796" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Visualizing Little’s Law (L = λ · W): A Checkout Counter &amp; RPC Server Obey the Same Math
      </text>

      {/* Arrivals */}
      <rect x="28" y="54" width="154" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="105" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Arrival Rate (λ)
      </text>
      <text x="105" y="96" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        λ = 100 req/s
      </text>
      <text x="105" y="111" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        1 new request / 10 ms
      </text>

      <line x1="182" y1="87" x2="228" y2="87" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="228,82 236,87 228,92" fill="var(--accent)" />

      {/* Inside System */}
      <rect x="238" y="48" width="336" height="82" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="406" y="69" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Inside System: Mean Time W = 50 ms (0.05 s)
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={262 + i * 60} y="80" width="48" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.2" />
          <text x={286 + i * 60} y="96" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Req #{i + 1}
          </text>
        </g>
      ))}
      <text x="406" y="121" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L = 100 × 0.05 = 5 in-flight requests concurrently!
      </text>

      <line x1="574" y1="87" x2="620" y2="87" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="620,82 628,87 620,92" fill="var(--ok)" />

      {/* Departures */}
      <rect x="630" y="54" width="162" height="66" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="711" y="77" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        If W Spikes 10× (500 ms)
      </text>
      <text x="711" y="96" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        L = 100 × 0.50 = 50!
      </text>
      <text x="711" y="111" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        10× memory &amp; threads held
      </text>

      <text x="410" y="156" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Always match time units: convert milliseconds (ms) to seconds (0.05 s) before multiplying by req/s!
      </text>
    </svg>
  );
}

function Mm1QueueKneeSvg() {
  const pts: { rho: number; ratio: number; lbl: string; tone: string }[] = [
    { rho: 0.1, ratio: 1 / 0.9, lbl: '1.1×', tone: 'var(--ok)' },
    { rho: 0.3, ratio: 1 / 0.7, lbl: '1.4×', tone: 'var(--ok)' },
    { rho: 0.5, ratio: 1 / 0.5, lbl: '2.0×', tone: 'var(--ok)' },
    { rho: 0.7, ratio: 1 / 0.3, lbl: '3.3×', tone: 'var(--accent)' },
    { rho: 0.8, ratio: 1 / 0.2, lbl: '5.0×', tone: 'var(--warn)' },
    { rho: 0.9, ratio: 1 / 0.1, lbl: '10.0×', tone: 'var(--danger)' },
    { rho: 0.95, ratio: 1 / 0.05, lbl: '20.0×', tone: 'var(--danger)' },
  ];

  const left = 64;
  const right = 452;
  const top = 46;
  const bottom = 178;
  const w = right - left;
  const h = bottom - top;
  const maxRatio = 21;

  const coords = pts.map((p) => ({
    ...p,
    x: left + p.rho * w,
    y: bottom - Math.min(1, p.ratio / maxRatio) * h,
  }));

  const poly = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="M/M/1 normalized response time W/S = 1 / (1 - rho) showing the queueing knee past 70-80% utilization"
    >
      {/* Left: M/M/1 Curve */}
      <rect x="14" y="10" width="464" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        M/M/1 Latency Multiplier: W / S = 1 / (1 - ρ)
      </text>

      {/* Knee Zone Shading (75% - 100%) */}
      <rect x={left + 0.75 * w} y={top} width={0.25 * w} height={h} fill="var(--danger-soft)" opacity="0.6" />
      <text x={left + 0.835 * w} y={top + 28} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        KNEE (&gt; 75%)
      </text>

      {[0, 5, 10, 15, 20].map((val) => {
        const gy = bottom - (val / maxRatio) * h;
        return (
          <g key={val}>
            <line x1={left} y1={gy} x2={right} y2={gy} stroke="var(--border)" strokeDasharray={val === 0 ? undefined : '3 3'} />
            <text x={left - 8} y={gy + 3.5} textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {val}×
            </text>
          </g>
        );
      })}

      <polyline points={poly} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      {coords.map((c) => (
        <g key={c.rho}>
          <circle cx={c.x} cy={c.y} r="4.5" fill={c.tone} stroke="var(--bg-elevated)" strokeWidth="1.5" />
          <text x={c.x} y={bottom + 14} textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {Math.round(c.rho * 100)}%
          </text>
          <text
            x={c.rho >= 0.95 ? c.x - 8 : c.rho >= 0.9 ? c.x - 12 : c.x}
            y={c.rho >= 0.95 ? c.y + 3 : Math.max(top + 10, c.y - 8)}
            textAnchor={c.rho >= 0.95 ? 'end' : 'middle'}
            fontSize="8.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={c.tone}
          >
            {c.lbl}
          </text>
        </g>
      ))}

      {/* Right: Regime Cards */}
      <rect x="492" y="10" width="314" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="506" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Why 80% Utilization Is Already On Fire
      </text>

      {[
        {
          title: 'ρ = 50% (Healthy Slack)',
          body: 'W = 2× S (half work, half queue wait). Bursts drain quickly.',
          tone: 'ok',
          y: 44,
        },
        {
          title: 'ρ = 80% (Queueing Knee)',
          body: 'W = 5× S (80% wait) · Only 20% headroom before cliff.',
          tone: 'warn',
          y: 94,
        },
        {
          title: 'ρ = 95% (Latency Cliff)',
          body: 'W = 20× S! +15% load quadruples latency (5× → 20×).',
          tone: 'danger',
          y: 144,
        },
      ].map((c) => (
        <g key={c.title}>
          <rect
            x="506"
            y={c.y}
            width="286"
            height="42"
            rx="6"
            fill={c.tone === 'ok' ? 'var(--ok-soft)' : c.tone === 'warn' ? 'var(--warn-soft)' : 'var(--danger-soft)'}
            stroke={c.tone === 'ok' ? 'var(--ok)' : c.tone === 'warn' ? 'var(--warn)' : 'var(--danger)'}
            strokeWidth="1.2"
          />
          <text x="516" y={c.y + 16} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.title}
          </text>
          <text x="516" y={c.y + 32} fontSize="8.4" fill="var(--text-secondary)">
            {c.body}
          </text>
        </g>
      ))}
    </svg>
  );
}

const USE_RED_CLI_CODE = `#!/usr/bin/env bash
# Staff 60-Second Linux USE & Saturation Triage Playbook

uptime                         # 1. Load averages (runnable + uninterruptible D-state)
mpstat -P ALL 1 3              # 2. CPU Utilization per core (catch 1 pinned hot core!)
vmstat 1 3                     # 3. CPU Saturation 'r' (runnable queue) & swap si/so
cat /proc/pressure/cpu         # 4. Linux PSI (2024+ SOTA): exact % stalled on CPU wait
iostat -xz 1 3                 # 5. NVMe Util (%util), Saturation (aqu-sz), await
ss -s && nstat -az TcpRetransSegs  # 6. Network socket backlog & TCP retransmission Errors`;

export const amdahlQueueingDiagnosticsTopic: Topic = {
  id: 'scalability-laws-queueing-diagnostics',
  number: '1.2',
  title: 'Speedup Laws, Queueing Physics & Diagnostic Methodologies',
  summary:
    'Amdahl’s Law fixed-workload ceiling vs. Gustafson’s scaled speedup vs. Gunther’s Universal Scalability Law (USL) retrograde collapse; Little’s Law (L = λ·W) and the M/M/1 queueing knee; and Brendan Gregg’s USE Method vs. Tom Wilkie’s RED Method.',
  status: 'ready',
  sections: [
    {
      id: 'amdahl-gustafson-usl',
      number: '1.2.1',
      title: 'Scalability Laws: Amdahl, Gustafson & Gunther’s USL',
      depth: 'concept',
      summary:
        'Deriving Amdahl’s fixed-workload speedup wall, contrasting Gustafson’s fixed-time scaled speedup, and modeling retrograde contention and coherence collapse with Gunther’s Universal Scalability Law (USL).',
      prerequisites: ['Topic 1.1 (Latency, Throughput & Distributions)'],
      terms: [
        'Amdahl’s Law',
        'Gustafson’s Scaled Speedup Law',
        'Universal Scalability Law (USL)',
        'Retrograde Scaling (Coherence Penalty β)',
      ],
      slides: [
        {
          id: 'amdhals-law-derivation',
          title: 'Amdahl’s Law: Why a 5% Serial Bottleneck Caps 1,000 CPU Cores at 20×',
          subtitle:
            'Derivation of fixed-workload Central Processing Unit (CPU) speedup S(N) = 1 / ((1 - p) + p/N) and its asymptotic ceiling',
          tag: 'Theory · Fixed-Workload Bound',
          fragments: 0,
          takeaway:
            'No matter how many cores N you buy, fixed-workload speedup is hard-capped at 1 / (1 - p): a 20% serial lock caps speedup strictly below 5×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Deriving Amdahl’s Fixed-Workload Speedup Law (1967)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Decompose Single-Core Runtime T(1)',
                    tex: 'T(1) = T_{\\text{serial}} + T_{\\text{parallel}} = (1 - p)\\,T(1) + p\\,T(1)',
                    note: 'Split a fixed job into parallelizable fraction p ∈ [0, 1] and strictly serial fraction (1 - p) (locks, startup, single-thread merge).',
                  },
                  {
                    label: 'Parallelize Only the p Fraction Across N Cores',
                    tex: 'T(N) = (1 - p)\\,T(1) + \\frac{p}{N}\\,T(1)',
                    note: 'N Central Processing Unit (CPU) cores shrink the parallel portion by N×, while the serial portion (1 - p) remains unchanged.',
                  },
                  {
                    label: 'Divide T(1) by T(N) for Speedup S(N)',
                    tex: 'S_{\\text{Amdahl}}(N) = \\frac{T(1)}{T(N)} = \\frac{1}{(1 - p) + \\frac{p}{N}}',
                    note: 'For p = 0.80 and N = 64: S(64) = 1 / (0.20 + 0.80/64) = 1 / 0.2125 = 4.71×.',
                  },
                  {
                    label: 'Asymptotic Ceiling as N → ∞',
                    tex: '\\lim_{N \\to \\infty} S_{\\text{Amdahl}}(N) = \\frac{1}{1 - p}',
                    note: 'With 1 - p = 0.05 (95% parallel), even infinite cores cannot beat 20×; with 1 - p = 0.20, the hard ceiling is 5×.',
                  },
                ]}
              />

              <div className="lab-grid-3">
                {[
                  { p: 'p = 0.50 (50% serial)', s64: 'S(64) = 1.97×', max: 'Ceiling = 2.0×', tone: 'danger' },
                  { p: 'p = 0.80 (20% serial)', s64: 'S(64) = 4.71×', max: 'Ceiling = 5.0×', tone: 'warn' },
                  { p: 'p = 0.99 (1% serial)', s64: 'S(64) = 39.3×', max: 'Ceiling = 100.0×', tone: 'ok' },
                ].map((item) => (
                  <div
                    key={item.p}
                    className="panel-box"
                    style={{
                      borderColor:
                        item.tone === 'danger'
                          ? 'var(--danger-border)'
                          : item.tone === 'warn'
                          ? 'var(--warn-border)'
                          : 'var(--ok-border)',
                    }}
                  >
                    <div className="panel-box-title" style={{ color: `var(--${item.tone})` }}>
                      {item.p}
                    </div>
                    <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                      {item.s64}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{item.max}</div>
                  </div>
                ))}
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose a single request takes <code>100 ms</code> on 1 CPU core: <code>20 ms</code> is spent inside a
                single-threaded mutex lock (<MathFormula tex="1 - p = 0.20" />), and <code>80 ms</code> is parallel
                map/reduce work (<MathFormula tex="p = 0.80" />). Adding 4 cores shrinks the parallel part to{' '}
                <code>80 / 4 = 20 ms</code>, so total time drops from <code>100 ms</code> to <code>20 + 20 = 40 ms</code>{' '}
                (a <strong>2.50×</strong> speedup). Adding 64 cores shrinks the parallel part to <code>1.25 ms</code>,
                yet the <code>20 ms</code> serial lock still sits there—giving <code>21.25 ms</code> (only{' '}
                <strong>4.71×</strong>!).
              </p>
              <p>
                Gene Amdahl presented this bound in 1967 to show that before buying more cores, you must shrink the
                serial fraction <MathFormula tex="1 - p" /> (e.g., global mutexes, database sequence locks, Garbage
                Collection stop-the-world pauses, or single-leader commits). Look at the three summary cards below the
                derivation: even <code>1%</code> serial work caps infinite cores at <code>100×</code>, and{' '}
                <code>50%</code> serial work caps infinite cores at <code>2×</code>!
              </p>
            </>
          ),
          terms: ['Amdahl’s Law'],
          references: [
            {
              label: 'Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities',
              authors: 'Amdahl, G. M.',
              venue: 'AFIPS Spring Joint Computer Conference',
              year: 1967,
            },
          ],
        },
        {
          id: 'gustafsons-scaled-speedup',
          title: 'Gustafson’s Scaled Speedup Law: Why Massive Clusters Still Win',
          subtitle:
            'Fixed-time Graphics Processing Unit (GPU) and Artificial Intelligence (AI) workload scaling: S_scaled(N) = N - s(N - 1)',
          tag: 'Theory · Fixed-Time Scaling',
          fragments: 2,
          takeaway:
            'Amdahl holds problem size constant; Gustafson holds wall-clock time constant—showing that scaling data/batch size with N cores achieves linear scaled speedup N - s(N - 1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <AmdahlVsGustafsonSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Fixed-Time Derivation (<MathFormula tex="S_{\text{scaled}}(N)" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Suppose a parallel run on <MathFormula tex="N" /> Graphics Processing Units (GPUs) takes normalized
                      time <MathFormula tex="1 = s + (1 - s)" /> (serial fraction <MathFormula tex="s" />). Running that
                      same expanded workload on 1 GPU would take <MathFormula tex="s + N(1 - s)" />, yielding{' '}
                      <MathFormula tex="S_{\text{Gustafson}}(N) = N - s(N - 1)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      When Each Law Applies in Practice
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Use <strong>Amdahl</strong> when latency of a <em>fixed single request</em> cannot drop below its
                      critical path. Use <strong>Gustafson</strong> for 2024–2026 Artificial Intelligence (AI) training
                      batches, video rendering, and analytics—where bigger clusters process larger datasets in the same
                      time budget.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 1988, John Gustafson at Sandia National Labs observed 1,024-processor scientific runs achieving{' '}
                <code>1,000×+</code> speedup—seemingly violating Amdahl’s Law until he realized engineers don’t run a
                tiny fixed-size problem on 1,024 cores! Walk through Panel A vs. Panel B in the diagram above:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Amdahl — Fixed Workload):</strong> As <MathFormula tex="N" /> climbs from{' '}
                  <code>1 → 4 → 64</code>, the green parallel bar shrinks toward zero while the red <code>0.20</code>{' '}
                  serial bar stays fixed, hitting a brick wall at <MathFormula tex="5\times" />.
                </li>
                <li>
                  <strong>Panel B (Gustafson — Fixed Time):</strong> We hold wall-clock time constant at{' '}
                  <code>1 unit</code> (e.g., a 1-hour batch training window) and expand the green parallel work{' '}
                  <MathFormula tex="N\times" />. Because 1 GPU would take{' '}
                  <MathFormula tex="0.20 + 64 \times 0.80 = 51.4" /> time units to do that expanded job,{' '}
                  <MathFormula tex="S_{\text{scaled}}(64) = 51.4\times" />!
                </li>
              </ul>
            </>
          ),
          terms: ['Gustafson’s Scaled Speedup Law'],
          references: [
            {
              label: 'Reevaluating Amdahl’s Law',
              authors: 'Gustafson, J. L.',
              venue: 'Communications of the ACM, Vol. 31, No. 5',
              year: 1988,
            },
          ],
        },
        {
          id: 'gunthers-universal-scalability-law',
          title: 'Gunther’s Universal Scalability Law (USL): Retrograde Coherence Collapse',
          subtitle:
            'Modified-Exclusive-Shared-Invalid (MESI) Read-For-Ownership (RFO), Non-Uniform Memory Access (NUMA), and Compute Express Link (CXL) quadratic penalties',
          tag: 'Mechanisms · Hardware & Distributed Trade-Offs',
          fragments: 2,
          takeaway:
            'Real systems don’t just plateau like Amdahl—pairwise cache coherency and distributed coordination add an O(N²) β term that makes throughput go backward past N*.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Neil Gunther’s Universal Scalability Law (USL)
                </div>
                <MathFormula
                  tex="C(N) = \frac{N}{1 + \alpha(N - 1) + \beta\,N(N - 1)} \qquad N^* = \left\lfloor \sqrt{\frac{1 - \alpha}{\beta}} \right\rfloor"
                  display
                />
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="C(N)" /> is relative capacity on <MathFormula tex="N" /> cores/nodes:
                  <MathFormula tex="\alpha(N - 1)" /> models <strong>contention/queueing</strong> (identical to Amdahl
                  when <MathFormula tex="\beta = 0" />), while <MathFormula tex="\beta N(N - 1)" /> models{' '}
                  <strong>pairwise cross-node coherence chatter</strong> growing quadratically as{' '}
                  <MathFormula tex="O(N^2)" />! <strong>Worked numbers</strong> (<MathFormula tex="\alpha=0.02, \beta=0.002" />):
                  capacity peaks at <MathFormula tex="N^* = \lfloor \sqrt{0.98/0.002} \rfloor = 22" /> (
                  <MathFormula tex="C(22) = 9.38\times" />), then <em>drops backward</em> to{' '}
                  <MathFormula tex="C(64) = 6.20\times" />!
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Where Quadratic β Comes From in Silicon &amp; Clusters
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every write to a shared counter triggers <strong>Modified-Exclusive-Shared-Invalid (MESI)</strong>{' '}
                      (hardware cache-coherence protocol) <strong>Read-For-Ownership (RFO)</strong> invalidations across{' '}
                      <strong>Non-Uniform Memory Access (NUMA)</strong> sockets—or all-to-all Raft/Paxos replication acks.
                      Past <MathFormula tex="N^*" />, adding cores <em>reduces</em> total throughput!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2024–2026 SOTA: Chiplets, 192-Core Nodes &amp; CXL
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Modern 128–192 core chiplet CPUs and <strong>Compute Express Link (CXL)</strong> (PCIe-attached
                      coherent memory pools) magnify <MathFormula tex="\beta" /> across NUMA domains. Staff engineers
                      drive <MathFormula tex="\beta \to 0" /> via per-core sharded counters, thread-per-core designs
                      (Seastar/Glommio), and NUMA pinning.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Fitting empirical load-test points <MathFormula tex="(N, C(N))" /> to USL via nonlinear least squares
                is one of the highest-leverage capacity exercises a Staff Engineer can run:
              </p>
              <ul>
                <li>
                  If <MathFormula tex="\alpha" /> is high and <MathFormula tex="\beta \approx 0" />, you have a{' '}
                  <strong>queueing/lock bottleneck</strong> (fix with sharding or faster critical section).
                </li>
                <li>
                  If <MathFormula tex="\beta &gt; 0" />, throughput <strong>peaks at <MathFormula tex="N^*" /> and
                  collapses</strong>—meaning running 24 workers on a 64-core box (or sharding into isolated single-NUMA
                  processes) delivers <em>more</em> throughput than saturating all 64 cores!
                </li>
              </ul>
            </>
          ),
          terms: ['Universal Scalability Law (USL)', 'Retrograde Scaling (Coherence Penalty β)'],
          references: [
            {
              label: 'Guerrilla Capacity Planning: A Tactical Approach to Planning for Highly Scalable Applications and Services',
              authors: 'Gunther, N. J.',
              venue: 'Springer',
              year: 2007,
            },
          ],
        },
      ],
    },
    {
      id: 'littles-law-and-mm1-knee',
      number: '1.2.2',
      title: 'Queueing Physics: Little’s Law (L = λW) & The M/M/1 Knee',
      depth: 'mechanism',
      summary:
        'Applying Little’s distribution-free conservation law (L = λ·W) to concurrency pool sizing, and deriving the M/M/1 queueing knee 1/(1 - ρ) plus Kingman’s variance shift.',
      prerequisites: ['Section 1.2.1 (Scalability Laws)'],
      terms: [
        'Little’s Law (L = λ·W)',
        'M/M/1 Queueing Knee',
        'Utilization (ρ = λ/μ)',
        'Kingman’s G/G/1 Approximation',
      ],
      slides: [
        {
          id: 'littles-law-worked-intuition',
          title: 'Little’s Law Intuition: Why L = λ · W Works for Every Queue',
          subtitle:
            'Hand-traceable worked pipeline showing arrival rate (λ), mean residence time (W), and in-flight concurrency (L)',
          tag: 'Mechanism · First-Principles Intuition',
          fragments: 2,
          takeaway:
            'If 100 requests arrive every second and each stays inside the system for 0.05 seconds (50 ms), there are always L = 100 × 0.05 = 5 requests inside on average.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <LittlesLawPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Everyday Worked Intuition (100 req/s × 50 ms)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Imagine 100 customers/sec entering a store and each shopping for <code>50 ms</code> (
                      <code>0.05 s</code>). At the moment a customer exits, <code>50 ms</code> worth of newer arrivals
                      have walked in behind them—so <MathFormula tex="100 \times 0.05 = 5" /> customers are inside at
                      every steady-state instant!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Matching Units Prevents Capacity Bugs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="\lambda" /> is in <code>req/s</code>, you must convert{' '}
                      <MathFormula tex="W" /> from milliseconds to seconds before multiplying! Forgetting{' '}
                      <code>÷ 1,000</code> turns <code>5</code> in-flight requests into a fake <code>5,000</code>{' '}
                      thread-pool sizing estimate.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the pipeline diagram above from left to right. Every <code>10 ms</code>, one new request
                crosses the left boundary (<MathFormula tex="\lambda = 100\text{ req/s}" />). Because each request stays
                inside the green box for <MathFormula tex="W = 50\text{ ms}" />, by the time <code>Req #1</code> is ready
                to depart at <code>t = 50 ms</code>, requests <code>#2, #3, #4, #5</code> have already arrived and are
                simultaneously in flight (<MathFormula tex="L = 5" />).
              </p>
              <p>
                Now inspect the amber box on the far right: if a database lock pushes <MathFormula tex="W" /> up 10×
                from <code>50 ms</code> to <code>500 ms</code> while traffic stays flat at <code>100 req/s</code>, each
                request holds its socket, memory buffers, and worker thread 10× longer—causing concurrency{' '}
                <MathFormula tex="L" /> to jump from <code>5</code> to <code>50</code> immediately!
              </p>
            </>
          ),
          terms: ['Little’s Law (L = λ·W)'],
        },
        {
          id: 'littles-law-conservation',
          title: 'Little’s Law (L = λ·W): Distribution-Free Conservation',
          subtitle:
            'Why Requests Per Second (RPS), First-In First-Out (FIFO), Last-In First-Out (LIFO), and Service Level Objectives (SLOs) all obey L = λ · W',
          tag: 'Mechanism · Conservation Law',
          fragments: 2,
          takeaway:
            'For ANY stable system—regardless of arrival burstiness or FIFO/LIFO scheduling—average in-flight concurrency L equals arrival rate λ times mean residence time W.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  John D. C. Little’s Theorem (1961)
                </div>
                <MathFormula
                  tex="L = \lambda \cdot W \qquad \text{Units: } [\text{requests}] = \left[\frac{\text{requests}}{\text{sec}}\right] \times [\text{sec}]"
                  display
                />
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Holds for <strong>any</strong> arrival distribution, <strong>any</strong> service distribution, and{' '}
                  <strong>any</strong> queueing order (First-In First-Out <code>FIFO</code>, Last-In First-Out{' '}
                  <code>LIFO</code>, priority, or processor sharing)—as long as arrivals do not grow unboundedly.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Staff Sizing Rule: Connection &amp; Thread Pools
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Need <MathFormula tex="\lambda = 2,000\text{ RPS}" /> with mean database round-trip{' '}
                      <MathFormula tex="W = 15\text{ ms} = 0.015\text{ s}" />? You need{' '}
                      <code>L = 2,000 × 0.015 = 30</code> active connections. Capping concurrency at{' '}
                      <MathFormula tex="L_{\max} = \mu \cdot W_{\text{SLO}}" /> (where <MathFormula tex="\mu" /> is peak
                      service rate) enforces your <strong>Service Level Objective (SLO)</strong> deterministically!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Silent Outage Trap: Slowdown Looks Like a Flood
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="\lambda = 500\text{ RPS}" /> stays completely flat while a lock bug pushes{' '}
                      <MathFormula tex="W" /> from <code>10 ms</code> to <code>250 ms</code>, in-flight requests jump{' '}
                      <strong>25×</strong> (<code>5 → 125</code>)—exhausting a 64-worker pool and crashing memory!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how powerful <strong>distribution-free</strong> means: even if traffic arrives in messy bursts and
                some requests hit cache while others hit disk, the time-averaged identity{' '}
                <MathFormula tex="L = \lambda \cdot W" /> remains exact over any stable window. In Card 1, dividing{' '}
                <code>30 connections / 0.015 s</code> proves you can serve <code>2,000 RPS</code> with only 30 slots; in
                Card 2, you see why a 25× backend slowdown silently exhausts a 64-thread pool even with zero traffic
                growth.
              </p>
              <Callout kind="invariant" title="Checking System Health With Little’s Law">
                Because <MathFormula tex="L" />, <MathFormula tex="\lambda" />, and <MathFormula tex="W" /> are
                independently measurable in production, any persistent discrepancy (<MathFormula tex="L \ne \lambda W" />)
                signals either measurement bias (such as Coordinated Omission where a benchmark skips stalled arrivals, or
                leaked connections) or an unstable queue growing faster than it drains!
              </Callout>
            </>
          ),
          terms: ['Little’s Law (L = λ·W)'],
          references: [
            {
              label: 'A Proof for the Queuing Formula: L = λ W',
              authors: 'Little, J. D. C.',
              venue: 'Operations Research, Vol. 9, No. 3',
              year: 1961,
            },
          ],
        },
        {
          id: 'mm1-queueing-knee-physics',
          title: 'The M/M/1 Queueing Knee (1 / (1 - ρ)): Why 80% Load Is Too Late',
          subtitle:
            'Markovian/Markovian/1-Server (M/M/1), General/General/1-Server (G/G/1), and Coefficient of Variation (CV) burst dynamics',
          tag: 'Mechanism · Non-Linear Queueing',
          fragments: 2,
          takeaway:
            'In M/M/1 queues, latency scales as 1 / (1 - ρ): pushing utilization from 50% to 95% multiplies response time by 10×—and higher variance (G/G/1) shifts the knee even lower.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Mm1QueueKneeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Exact M/M/1 Equations (<MathFormula tex="\rho = \lambda / \mu &lt; 1" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In a <strong>Markovian/Markovian/1-Server (M/M/1)</strong> queue (Poisson arrivals, exponential
                      service <MathFormula tex="S = 1/\mu" />):{' '}
                      <MathFormula tex="W = \frac{S}{1 - \rho}" />, queue wait{' '}
                      <MathFormula tex="W_q = \frac{\rho S}{1 - \rho}" />, and queued depth{' '}
                      <MathFormula tex="L_q = \frac{\rho^2}{1 - \rho}" />. At <MathFormula tex="\rho = 0.90" />,{' '}
                      <code>90%</code> of latency is pure waiting!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      Kingman’s G/G/1 Law: Variance Punishes You Twice
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For real <strong>General/General/1-Server (G/G/1)</strong> services with arrival/service{' '}
                      <strong>Coefficients of Variation (CV)</strong> <MathFormula tex="C_a, C_s" />, Kingman’s law gives{' '}
                      <MathFormula tex="W_q \approx \left(\frac{\rho}{1 - \rho}\right) \left(\frac{C_a^2 + C_s^2}{2}\right) S" />
                      . Bursty traffic (<MathFormula tex="C_a &gt; 1" />) triggers the knee at{' '}
                      <code>60–70%</code> utilization!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the curve on the left of the diagram above: from <MathFormula tex="\rho = 10\%" /> to{' '}
                <MathFormula tex="50\%" />, response time barely doubles (<MathFormula tex="1.1\times \to 2.0\times" />).
                Past the shaded <strong>75% knee</strong>, the denominator <MathFormula tex="1 - \rho" /> shrinks toward
                zero, turning a small +15% traffic increase (<MathFormula tex="80\% \to 95\%" />) into a{' '}
                <strong>4× latency explosion</strong> (<MathFormula tex="5\times \to 20\times" />)!
              </p>
              <p>
                Notice why multi-server pooling (<code>M/M/c</code> with <MathFormula tex="c" /> shared workers pulling
                from one queue) helps compared to <MathFormula tex="c" /> isolated <code>M/M/1</code> queues: an idle core
                can absorb a neighbor’s burst, pushing the knee slightly higher (~80–85% for uniform tasks), though
                high-variance service times (<MathFormula tex="C_s &gt; 1" /> under Kingman’s formula) pull the knee back
                down.
              </p>
              <Callout kind="production" title="Autoscaling Headroom Rule">
                Never set Kubernetes Horizontal Pod Autoscaler (HPA) CPU targets at <code>85–90%</code> for latency-critical
                APIs. By the time a new pod boots in 30–60 seconds, a modest traffic bump pushes{' '}
                <MathFormula tex="\rho \to 0.98" />, multiplying latency <MathFormula tex="50\times" /> and triggering
                retry storms!
              </Callout>
            </>
          ),
          terms: ['M/M/1 Queueing Knee', 'Utilization (ρ = λ/μ)', 'Kingman’s G/G/1 Approximation'],
          references: [
            {
              label: 'The Single Server Queue in Heavy Traffic (Kingman’s Formula)',
              authors: 'Kingman, J. F. C.',
              venue: 'Mathematical Proceedings of the Cambridge Philosophical Society, Vol. 57, No. 4',
              year: 1961,
            },
          ],
        },
      ],
    },
    {
      id: 'use-red-diagnostics-and-lab',
      number: '1.2.3',
      title: 'Staff Diagnostics (USE vs. RED), Interactive Lab & Synthesis',
      depth: 'sota',
      summary:
        'Pairing Brendan Gregg’s USE Method (Utilization, Saturation, Errors) with Tom Wilkie’s RED Method (Rate, Errors, Duration) and Linux PSI / eBPF diagnostics, followed by the Step-0 POE Simulator Lab and retrieval checks.',
      prerequisites: ['Section 1.2.2 (Little’s Law & M/M/1 Knee)'],
      terms: [
        'USE Method (Utilization, Saturation, Errors)',
        'RED Method (Rate, Errors, Duration)',
        'Linux Pressure Stall Information (PSI)',
        'Extended Berkeley Packet Filter (eBPF)',
      ],
      slides: [
        {
          id: 'use-vs-red-and-sota-cli',
          title: 'USE Method vs. RED Method: Bottom-Up Resources Meet Top-Down Services',
          subtitle:
            'Utilization-Saturation-Errors (USE) + Rate-Errors-Duration (RED) + Command-Line Interface (CLI) with Linux Pressure Stall Information (PSI) and Extended Berkeley Packet Filter (eBPF)',
          tag: 'SOTA · Staff Diagnostics',
          fragments: 2,
          takeaway:
            'RED tells you which HTTP/RPC endpoint is failing SLOs; USE tells you which CPU, Network Interface Card (NIC), NVMe, or lock resource is saturated—verified via Linux PSI and eBPF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      RED Method (Tom Wilkie — Service Boundary)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Applied to every <strong>Remote Procedure Call (RPC) / Hypertext Transfer Protocol (HTTP)</strong>{' '}
                      endpoint: <strong>Rate</strong> (requests/sec, e.g., <code>1,200 RPS</code>),{' '}
                      <strong>Errors</strong> (HTTP 5xx/timeouts, e.g., <code>3.5%</code>), and{' '}
                      <strong>Duration</strong> (latency histogram, e.g., <code>p99 = 640 ms</code>). Maps directly to
                      user-facing SLOs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      USE Method (Brendan Gregg — Every Hardware/OS Resource)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Applied to every CPU, DRAM bus, NVMe disk, <strong>Network Interface Card (NIC)</strong>, and
                      mutex: <strong>Utilization</strong> (% busy, e.g., <code>88% CPU</code>),{' '}
                      <strong>Saturation</strong> (queued backlog, e.g., <code>runq = 24</code> /{' '}
                      <code>PSI some = 35%</code>), and <strong>Errors</strong> (hardware/TCP drops). 2024–2026 kernels
                      expose exact <strong>Pressure Stall Information (PSI)</strong> and <strong>eBPF</strong> probes!
                    </p>
                  </div>
                </Fragment>
              </div>

              <CodeWalkthrough
                title="Staff 60-Second Linux USE & Saturation Triage Command-Line Interface (CLI)"
                filename="triage_use.sh"
                language="bash"
                code={USE_RED_CLI_CODE}
                steps={[
                  {
                    title: '1. Fleet Load & Per-Core CPU Skew',
                    lines: [4, 5],
                    tag: 'Utilization',
                    explanation:
                      'uptime shows global runnable + I/O-blocked load; mpstat -P ALL catches single-core saturation (1 core at 100% while 63 cores sit idle -> average CPU looks like 2%!).',
                  },
                  {
                    title: '2. Kernel Run-Queue Saturation & Linux PSI',
                    lines: [6, 7],
                    tag: '2024–2026 SOTA',
                    explanation:
                      'vmstat r reveals threads waiting for CPU; /proc/pressure/cpu (PSI) gives microsecond-accurate % wall-clock time tasks were runnable but stalled—zero guesswork.',
                  },
                  {
                    title: '3. NVMe Queue Depth & NIC Drop Counters',
                    lines: [8, 9],
                    tag: 'I/O & Network',
                    explanation:
                      'iostat -xz surfaces NVMe saturation (aqu-sz) and latency (await); nstat TcpRetransSegs catches silent TCP packet loss driving tail latency. Pair with Extended Berkeley Packet Filter (eBPF) tools like runqlat and biolatency for sub-millisecond histograms.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>RED</strong> and <strong>USE</strong> complement one another during an incident:
              </p>
              <ul>
                <li>
                  <strong>Start with RED</strong> on dashboards to locate which service and endpoint breached{' '}
                  <code>Duration p99</code> or <code>Errors</code>.
                </li>
                <li>
                  <strong>Switch to USE</strong> on the offending host/pod to check whether CPU, memory, NVMe, NIC, or
                  software locks have high <em>Saturation</em>—and remember from M/M/1 queueing physics that Saturation
                  climbs steeply well before Utilization reaches 100%!
                </li>
              </ul>
              <Callout kind="research" title="2024–2026 Observability Convergence">
                Modern production stacks unify both methodologies: OpenTelemetry traces/histograms emit <strong>RED</strong>{' '}
                per-endpoint telemetry, while kernel <strong>Performance Monitoring Unit (PMU)</strong> counters, Linux{' '}
                <strong>PSI</strong> (<code>/proc/pressure/&#123;cpu,memory,io&#125;</code>), and continuous{' '}
                <strong>eBPF</strong> profilers expose <strong>USE</strong> Saturation at &lt; 1% overhead.
              </Callout>
            </>
          ),
          terms: [
            'USE Method (Utilization, Saturation, Errors)',
            'RED Method (Rate, Errors, Duration)',
            'Linux Pressure Stall Information (PSI)',
            'Extended Berkeley Packet Filter (eBPF)',
          ],
          references: [
            {
              label: 'The USE Method (Utilization, Saturation, Errors)',
              authors: 'Gregg, B.',
              venue: 'USENIX ;login: / brendangregg.com/usemethod.html',
              year: 2012,
            },
            {
              label: 'The RED Method: How to Instrument Your Services',
              authors: 'Wilkie, T.',
              venue: 'Grafana Labs / Weaveworks',
              year: 2018,
            },
            {
              label: 'Linux Kernel Documentation: PSI — Pressure Stall Information',
              authors: 'Weiner, J. (Meta)',
              venue: 'docs.kernel.org/accounting/psi.html',
              year: 2018,
            },
          ],
        },
        {
          id: 'latency-queueing-amdahl-lab-slide',
          title: 'Interactive Lab: Amdahl’s Wall, USL Collapse, Little’s Law & M/M/1 Knee',
          subtitle:
            'Predict → Observe → Explain (POE): explore all four scaling and queueing regimes before the final checks',
          tag: 'Interactive Lab · Foundations Simulator',
          fragments: 0,
          takeaway:
            'Predict each regime first: Amdahl plateaus below 1/(1-p), USL turns retrograde past N*, Little’s Law inflates concurrency linearly with W, and M/M/1 explodes past 80% utilization.',
          visual: <LatencyQueueingAmdahlLab />,
          notes: (
            <>
              <p>
                Work through all four presets from <strong>Step 1 (Inspect &amp; Predict)</strong> before advancing:
              </p>
              <ol>
                <li>
                  <strong>Amdahl Serial Wall:</strong> 20% serial work caps 64 CPU cores at <code>4.71×</code> (7.4% core
                  efficiency).
                </li>
                <li>
                  <strong>USL Retrograde Collapse:</strong> Quadratic coherence (<MathFormula tex="\beta = 0.002" />) peaks
                  at <code>N* = 22</code> (<code>8.61×</code>) and drops to <code>5.84×</code> at 64 cores.
                </li>
                <li>
                  <strong>Little’s Law Accumulation:</strong> Flat <code>500 RPS</code> with <code>25×</code> slower
                  DB queries inflates in-flight concurrency <code>5 → 125</code>.
                </li>
                <li>
                  <strong>M/M/1 Queueing Knee:</strong> Raising utilization from <code>50%</code> to <code>95%</code>{' '}
                  causes a <code>10×</code> response-time explosion (<code>10 ms → 100 ms</code>).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-amdahl-vs-usl',
          title: 'Diagnostic Check: Amdahl’s Law vs. USL Retrograde Scaling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Amdahl’s Law never predicts negative scaling; retrograde throughput collapse past N* is the unmistakable signature of quadratic coherence/coordination chatter (β > 0) in Gunther’s USL.',
          visual: (
            <CheckQuestion
              scenario="A benchmark team scales a shared-memory analytics worker from 1 to 64 cores on a dual-socket NUMA server. Throughput climbs from 1.0× (1 core) to 14.2× (24 cores), then DROPS to 11.1× (48 cores) and 8.4× (64 cores) while perf shows heavy cross-socket cache invalidations."
              prompt="Which scalability model explains why throughput drops at 64 cores, and what architectural change addresses the root cause?"
              options={[
                {
                  id: 'a',
                  label: 'Gustafson’s Law — problem size grew too fast for 64 cores, so double the input batch size',
                  detail: 'Larger batches raise fixed-time overhead and shrink throughput.',
                },
                {
                  id: 'b',
                  label: 'Amdahl’s Law — the serial fraction (1 - p) imposes negative speedup past 24 cores',
                  detail: 'Amdahl’s formula turns negative whenever N > 1/(1 - p).',
                },
                {
                  id: 'c',
                  label: 'Gunther’s USL (β > 0) — pairwise cross-socket coherence chatter dominates O(N²); shard state per core/NUMA node',
                  detail: 'Only USL’s β·N(N-1) term produces retrograde collapse past N*; thread-local sharding drives β → 0.',
                },
                {
                  id: 'd',
                  label: 'Little’s Law — increasing cores raised W, forcing λ = L / W downward automatically',
                  detail: 'Little’s Law guarantees adding CPU cores always decreases aggregate throughput.',
                },
              ]}
              correctId="c"
              explanation="Amdahl’s Law (Option B) is strictly monotonically increasing and asymptotically approaches 1/(1 - p)—it can NEVER explain throughput dropping from 14.2× to 8.4×! That retrograde drop is the exact signature of Gunther’s Universal Scalability Law (USL) with nonzero pairwise coherence penalty β (MESI RFO cache-line ping-pong across NUMA sockets). Sharding mutable state per core/NUMA domain drives β → 0 and restores scaling."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the math:</strong> In Amdahl’s Law, adding cores can only shrink the parallel
                portion toward zero, so capacity increases monotonically toward <MathFormula tex="1 / (1 - p)" />—it can{' '}
                <em>never</em> go downward. Seeing throughput peak at <code>24 cores</code> (<code>14.2×</code>) and
                then plunge to <code>8.4×</code> at <code>64 cores</code> immediately rules out Amdahl and Gustafson.
              </p>
              <p>
                That retrograde collapse past <MathFormula tex="N^*" /> is the signature of Gunther’s{' '}
                <strong>Universal Scalability Law (USL)</strong> with nonzero pairwise coherence penalty{' '}
                <MathFormula tex="\beta &gt; 0" />—triggered here by cross-socket MESI RFO cache-line ping-ponging across
                NUMA domains. Sharding mutable counters per core or NUMA node drives <MathFormula tex="\beta \to 0" /> and
                restores scaling.
              </p>
            </>
          ),
        },
        {
          id: 'check-mm1-use-red-synthesis',
          title: 'Diagnostic Check: M/M/1 Queueing Knee, Little’s Law & USE/RED Triage',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Chapter 1 Synthesis',
          fragments: 0,
          takeaway:
            'Correlate RED Duration p99 spikes with USE Saturation and M/M/1 utilization slack—keeping steady-state ρ well below the 75–80% knee.',
          visual: (
            <CheckQuestion
              scenario="An RPC microservice runs at steady-state utilization ρ = 60% with mean service time S = 4 ms (M/M/1 model, so mean W = 10 ms). Marketing launches a promotion that pushes arrival rate up 50% (to ρ = 90%), while RED Duration p99 spikes violently and USE Saturation (run-queue depth + Linux PSI CPU stalls) climbs steeply."
              prompt="Under the M/M/1 model, what happens to mean response time W at ρ = 90%, and what capacity headroom rule prevents this knee?"
              options={[
                {
                  id: 'a',
                  label: 'W jumps 4× (10 ms → 40 ms, 90% spent waiting); autoscale earlier to keep steady-state ρ ≤ 65–70%',
                  detail: '4 ms / (1 - 0.90) = 40 ms vs. 4 ms / (1 - 0.60) = 10 ms; keeping slack absorbs traffic bursts safely.',
                },
                {
                  id: 'b',
                  label: 'W increases proportionally by 1.5× (10 ms → 15 ms); run steady-state fleets at 90% CPU for cost savings',
                  detail: 'Queueing delay scales linearly with arrival rate until ρ exceeds 100%.',
                },
                {
                  id: 'c',
                  label: 'W drops to 4.4 ms because higher arrival rate amortizes context switches across the batch',
                  detail: 'Higher utilization always lowers per-request response time.',
                },
                {
                  id: 'd',
                  label: 'USE Errors stay zero so RED Duration cannot increase; check client DNS caches instead',
                  detail: 'Queue saturation does not affect request latency unless hardware errors occur.',
                },
              ]}
              correctId="a"
              explanation="At ρ = 0.60, M/M/1 gives W = 4 / (1 - 0.60) = 10 ms. Raising traffic by 50% puts ρ = 0.90, where W = 4 / (1 - 0.90) = 40 ms (4× slower—with 36 ms of pure queue wait!). In real G/G/1 services with bursty arrivals, Kingman’s factor pushes the knee even earlier, which is why production fleets target 60–70% peak headroom and alert on USE Saturation (Linux PSI / runqlat) alongside RED Duration."
            />
          ),
          notes: (
            <>
              <p>
                Verify the step-by-step mental math: at <MathFormula tex="\rho = 0.60" />, M/M/1 gives{' '}
                <MathFormula tex="W(0.60) = 4 / (1 - 0.60) = 10\text{ ms}" />. A 50% traffic increase lifts utilization
                to <MathFormula tex="\rho = 0.60 \times 1.5 = 0.90" />, where{' '}
                <MathFormula tex="W(0.90) = 4 / (1 - 0.90) = 40\text{ ms}" /> (4× slower, with <code>36 ms</code> pure
                queue wait!). By Little’s Law (<MathFormula tex="L = \lambda W" />), in-flight concurrency jumps{' '}
                <MathFormula tex="1.5 \times 4 = 6\times" /> simultaneously.
              </p>
              <p>
                Notice why the distractors fail: (B) latency grows hyperbolically as <MathFormula tex="1/(1-\rho)" />,
                never linearly; (C) batching does not make M/M/1 servers faster under saturation; and (D) Saturation
                (run-queue backlog and Linux PSI) spikes long before hardware Errors appear.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
