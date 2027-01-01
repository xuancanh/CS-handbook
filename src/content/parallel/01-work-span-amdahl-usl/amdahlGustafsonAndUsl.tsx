import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { WorkSpanUslLab } from './labs/WorkSpanUslLab';

function AmdahlFixedWorkSvg() {
  const rows = [
    { label: 'P = 1 core', serialW: 112, parW: 448, time: '1.00× (T = 1.00)' },
    { label: 'P = 4 cores', serialW: 112, parW: 112, time: '2.50× (T = 0.40)' },
    { label: 'P = 16 cores', serialW: 112, parW: 28, time: '4.00× (T = 0.25)' },
    { label: 'P = ∞ cores', serialW: 112, parW: 0, time: '5.00× MAX (T = 0.20)' },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Amdahl's Law fixed-workload runtime bars for s = 20 percent serial and p = 80 percent parallel across P = 1, 4, 16, and infinite cores"
    >
      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Amdahl’s Fixed-Work Strong Scaling (Serial Fraction s = 20%, Parallel Fraction 1 − s = 80%)
      </text>
      <text x="28" y="48" fontSize="10" fill="var(--text-muted)">
        Adding cores shrinks ONLY the green parallel segment; the red 20% serial bottleneck never shrinks
      </text>

      {rows.map((r, idx) => {
        const y = 66 + idx * 30;
        const barX = 128;
        return (
          <g key={r.label}>
            <text x="28" y={y + 16} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.label}
            </text>
            <rect x={barX} y={y} width={r.serialW} height={22} rx={4} fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
            <text x={barX + r.serialW / 2} y={y + 15} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
              s = 0.20
            </text>
            {r.parW > 0 && (
              <rect
                x={barX + r.serialW + 3}
                y={y}
                width={r.parW}
                height={22}
                rx={4}
                fill="var(--ok-soft)"
                stroke="var(--ok)"
                strokeWidth="1.4"
              />
            )}
            {r.parW >= 54 && (
              <text
                x={barX + r.serialW + 3 + r.parW / 2}
                y={y + 15}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--ok)"
              >
                0.80 / {idx === 0 ? '1' : idx === 1 ? '4' : '16'}
              </text>
            )}
            <text
              x={barX + r.serialW + r.parW + 14}
              y={y + 15}
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={idx === 3 ? 'var(--danger)' : 'var(--text-secondary)'}
            >
              {r.time}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function AmdahlVsGustafsonSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Visual comparison on 4 cores between Amdahl fixed work shrinking runtime to 0.40 and Gustafson fixed time expanding parallel work to 3.40"
    >
      {/* Left: Amdahl */}
      <rect x="12" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        A. Amdahl (Fix 1-Core Work = 1.0, s = 0.20)
      </text>
      <text x="28" y="48" fontSize="9.2" fill="var(--text-muted)">
        Same job on P = 4 cores: parallel 0.80 divides by 4 → 0.20
      </text>
      <text x="28" y="76" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P=1:
      </text>
      <rect x="74" y="61" width="60" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="104" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        s=0.20
      </text>
      <rect x="137" y="61" width="240" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="257" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        parallel = 0.80 (T₁ = 1.00)
      </text>

      <text x="28" y="114" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P=4:
      </text>
      <rect x="74" y="99" width="60" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="104" y="114" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        0.20
      </text>
      <rect x="137" y="99" width="60" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="167" y="114" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.20
      </text>
      <text x="210" y="114" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        T₄ = 0.40 → S = 2.50×
      </text>

      <rect x="28" y="138" width="356" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="206" y="160" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Fixed dataset shrinks latency; serial s caps max at 5.00×
      </text>

      {/* Right: Gustafson */}
      <rect x="420" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        B. Gustafson (Fix 4-Core Time = 1.0, s′ = 0.20)
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        In the same 1.0 wall time, 4 cores execute 4 × 0.80 = 3.20 parallel work!
      </text>

      <text x="436" y="76" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P=4:
      </text>
      <rect x="482" y="61" width="44" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="504" y="76" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        s′=0.2
      </text>
      <rect x="529" y="61" width="176" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="617" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        4 cores × 0.80 = 3.20 work
      </text>
      <text x="716" y="76" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        T₄ = 1.00
      </text>

      <text x="436" y="114" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P=1:
      </text>
      <rect x="482" y="99" width="44" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="504" y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        0.20
      </text>
      <rect x="529" y="99" width="218" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="638" y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        3.20 serial → T₁ = 3.40 (S = 3.40×!)
      </text>

      <rect x="436" y="138" width="356" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="614" y="160" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Scaled work = 0.20 + 4(0.80) = 3.40× (grows linearly with P!)
      </text>
    </svg>
  );
}

function UslRegimesSvg() {
  const w = 820;
  const h = 236;
  const padL = 56;
  const padR = 26;
  const padT = 36;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxN = 96;
  const maxY = 48;

  const xOf = (n: number) => padL + ((n - 1) / (maxN - 1)) * plotW;
  const yOf = (v: number) => padT + plotH - Math.min(1, v / maxY) * plotH;

  const alpha = 0.025;
  const beta = 0.0007;
  const peakN = Math.floor(Math.sqrt((1 - alpha) / beta)); // floor(37.32) = 37
  const peakC = peakN / (1 + alpha * (peakN - 1) + beta * peakN * (peakN - 1));

  const pathFor = (fn: (n: number) => number) => {
    const segs: string[] = [];
    for (let n = 1; n <= maxN; n += 1) {
      segs.push(`${n === 1 ? 'M' : 'L'} ${xOf(n).toFixed(1)} ${yOf(fn(n)).toFixed(1)}`);
    }
    return segs.join(' ');
  };

  const amdahlPath = pathFor((n) => n / (1 + alpha * (n - 1)));
  const uslPath = pathFor((n) => n / (1 + alpha * (n - 1) + beta * n * (n - 1)));

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: w, margin: '0 auto' }}
      role="img"
      aria-label="Universal Scalability Law curve showing Amdahl saturation at 40x versus Gunther USL peaking at N* = 37 cores and entering retrograde slowdown"
    >
      <rect x="8" y="8" width={w - 16} height={h - 16} rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="27" fontSize="11" fontWeight="700" fill="var(--text)">
        Three Scalability Regimes (α = 2.5% Serialization, β = 0.07% Coherence Crosstalk)
      </text>

      {/* Grid */}
      {[0, 16, 32, 48].map((yv) => (
        <g key={yv}>
          <line x1={padL} y1={yOf(yv)} x2={w - padR} y2={yOf(yv)} stroke="var(--border)" strokeDasharray={yv === 0 ? undefined : '3 3'} />
          <text x={padL - 8} y={yOf(yv) + 3.5} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {yv}×
          </text>
        </g>
      ))}
      {[1, 16, 32, 48, 64, 80, 96].map((nv) => (
        <text key={nv} x={xOf(nv)} y={h - 14} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
          N={nv}
        </text>
      ))}

      {/* Ideal linear */}
      <line x1={xOf(1)} y1={yOf(1)} x2={xOf(48)} y2={yOf(48)} stroke="var(--text-faint)" strokeWidth="1.3" strokeDasharray="4 4" />
      <text x={xOf(48) + 6} y={yOf(48) + 8} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ideal C(N) = N
      </text>

      {/* Amdahl plateau */}
      <line x1={padL} y1={yOf(40)} x2={w - padR} y2={yOf(40)} stroke="var(--purple)" strokeWidth="1" strokeDasharray="2 4" />
      <path d={amdahlPath} fill="none" stroke="var(--purple)" strokeWidth="2.1" strokeDasharray="5 3" />
      <text x={w - padR - 6} y={yOf(29.8) - 8} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Amdahl (β = 0) → 1/α = 40×
      </text>

      {/* USL retrograde curve */}
      <path d={uslPath} fill="none" stroke="var(--danger)" strokeWidth="2.8" />
      <line x1={xOf(peakN)} y1={padT + 14} x2={xOf(peakN)} y2={padT + plotH} stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx={xOf(peakN)} cy={yOf(peakC)} r="5.5" fill="var(--warn)" stroke="#ffffff" strokeWidth="1.5" />

      <rect x={xOf(peakN) - 70} y={padT + 14} width="140" height="22" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x={xOf(peakN)} y={padT + 28} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Peak N*={peakN} ({peakC.toFixed(1)}×)
      </text>

      <rect x={xOf(68) - 72} y={yOf(9.8)} width="148" height="22" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x={xOf(68) + 2} y={yOf(9.8) + 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Retrograde Zone (N &gt; N*)
      </text>
    </svg>
  );
}

export const amdahlGustafsonAndUslTopic: Topic = {
  id: 'amdahl-gustafson-and-usl',
  number: '2.2',
  title: 'Amdahl’s Law, Gustafson’s Scaled Speedup & Gunther’s Universal Scalability Law (USL)',
  summary:
    'Contrast fixed-workload limits (Amdahl) against fixed-time scaled workloads (Gustafson), then extend scalability modeling to Gunther’s Universal Scalability Law (USL) with quadratic coherence cliffs and interactive Predict–Observe–Explain (POE) experiments.',
  status: 'ready',
  sections: [
    {
      id: 'amdahl-vs-gustafson-scaling',
      number: '2.2.1',
      title: 'Amdahl’s Fixed-Size Wall vs. Gustafson’s Scaled Speedup',
      depth: 'mechanism',
      summary:
        'Derive Amdahl’s strong-scaling ceiling 1/s, contrast it with Gustafson’s weak-scaling speedup (1 − s′)P + s′, and learn when each model applies in production systems.',
      prerequisites: ['Topic 2.1 (Work, Span & Brent’s Scheduling Theorem)'],
      terms: [
        "Amdahl's Law (Strong Scaling)",
        "Gustafson's Law (Weak Scaling)",
        'Serial Fraction (s vs. s′)',
        'Asymmetric Multicore Tradeoff',
      ],
      slides: [
        {
          id: 'amdahl-law-fixed-workload',
          title: 'Amdahl’s Law (1967): Strong Scaling Under a Fixed Workload',
          subtitle: 'When total work W stays constant, the serial fraction s = 1 − p caps speedup at 1 / s even with infinite cores',
          tag: 'Mechanism · Strong Scaling',
          fragments: 2,
          takeaway:
            'Under strong scaling (fixed problem size), speeding up the parallel portion (1 − s) by P leaves the serial portion s intact, bounding speedup at 1 / (s + (1 − s)/P) ≤ 1/s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AmdahlFixedWorkSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Connection to Work–Span</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Amdahl’s Law is the two-phase special case of the Work–Span model: a program has serial span{' '}
                      <MathFormula tex="T_\infty = s \cdot T_1" /> and an infinitely parallelizable remainder{' '}
                      <MathFormula tex="(1 - s) \cdot T_1" />. Dividing <MathFormula tex="T_1" /> by{' '}
                      <MathFormula tex="T_P = s T_1 + \frac{1-s}{P} T_1" /> yields{' '}
                      <MathFormula tex="S(P) = \frac{1}{s + (1-s)/P}" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Hill &amp; Marty (2008): Asymmetric Silicon
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="s = 10\%" />, 256 symmetric cores cap speedup at <MathFormula tex="9.65\times" />.
                      Hill &amp; Marty showed dedicating die area to one <em>big fast core</em> (accelerating{' '}
                      <MathFormula tex="s" /> by <MathFormula tex="\sqrt{r}" />) plus many small cores beats uniform
                      core scaling!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four rows of <code>AmdahlFixedWorkSvg</code> above from top to bottom with concrete
                numbers (<MathFormula tex="s = 0.20" /> serial, <MathFormula tex="1 - s = 0.80" /> parallel):
              </p>
              <ol>
                <li>
                  <strong>P = 1 core:</strong> Red serial bar (<MathFormula tex="0.20" />) + green parallel bar (
                  <MathFormula tex="0.80" />) = <MathFormula tex="T_1 = 1.00" /> (<MathFormula tex="1.00\times" />).
                </li>
                <li>
                  <strong>P = 4 cores:</strong> The red <MathFormula tex="0.20" /> bar stays completely untouched! Only
                  the green bar divides by 4 (<MathFormula tex="0.80 / 4 = 0.20" />), giving{' '}
                  <MathFormula tex="T_4 = 0.20 + 0.20 = 0.40" />, or <MathFormula tex="1 / 0.40 = 2.50\times" /> speedup.
                </li>
                <li>
                  <strong>P = 16 cores:</strong> The green bar shrinks to <MathFormula tex="0.80 / 16 = 0.05" />, so{' '}
                  <MathFormula tex="T_{16} = 0.25" /> (<MathFormula tex="4.00\times" /> speedup)—even though we bought
                  16 cores!
                </li>
                <li>
                  <strong>P = ∞ cores:</strong> The green bar vanishes to zero, leaving the hard wall{' '}
                  <MathFormula tex="T_\infty = 0.20" /> (<MathFormula tex="5.00\times" /> max).
                </li>
              </ol>
              <p>
                Notice what <strong>Strong Scaling</strong> means operationally: you hold the <em>problem size</em>{' '}
                <MathFormula tex="W" /> fixed (for example, sorting the exact same 10 million records or answering one
                latency-sensitive query faster) and throw more cores <MathFormula tex="P" /> at it to reduce{' '}
                <strong>wall-clock latency</strong>.
              </p>
              <Callout kind="production" title="Big.LITTLE, P-Cores/E-Cores & Turbo Boost">
                Modern heterogeneous processors (Apple Silicon P/E cores, Intel Performance/Efficiency cores, and
                single-core Turbo Boost clocks) are direct architectural responses to Hill &amp; Marty’s extension of
                Amdahl’s Law: boost single-thread clock speed and out-of-order issue width when only 1–2 cores run the
                serial phase <MathFormula tex="s" />, then fan out across all cores for <MathFormula tex="1 - s" />.
              </Callout>
            </>
          ),
          terms: ["Amdahl's Law (Strong Scaling)", 'Asymmetric Multicore Tradeoff'],
          references: [
            {
              label: 'Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities',
              authors: 'Amdahl, G. M.',
              venue: 'AFIPS Spring Joint Computer Conference, pp. 483–485',
              year: 1967,
            },
            {
              label: 'Amdahl’s Law in the Multicore Era',
              authors: 'Hill, M. D. & Marty, M. R.',
              venue: 'IEEE Computer, 41(7), pp. 33–38',
              year: 2008,
            },
          ],
        },
        {
          id: 'gustafson-scaled-speedup',
          title: 'Gustafson’s Law (1988): Weak Scaling & Fixed-Time Budgets',
          subtitle: 'When adding cores lets us solve a P-times larger parallel workload in the same wall-clock budget, speedup scales linearly',
          tag: 'Mechanism · Weak Scaling',
          fragments: 1,
          takeaway:
            'Gustafson’s Law holds parallel execution time fixed instead of problem size: a serial time fraction s′ on P cores implies scaled speedup S_scaled(P) = s′ + P(1 − s′).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AmdahlVsGustafsonSvg />
              <Derivation
                title="Reconciling Amdahl (Fixed Work) vs. Gustafson (Fixed Time)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Amdahl’s Baseline (Fix 1-Core Time T₁ = 1)',
                    tex: 'T_1 = s + (1 - s) = 1 \\implies T_P = s + \\frac{1 - s}{P} \\implies S_{\\text{Amdahl}}(P) = \\frac{1}{s + (1 - s)/P}',
                    note: 'Here s is measured on 1 core. As P → ∞, the parallel work (1 − s)/P vanishes while serial work s stays constant.',
                  },
                  {
                    label: 'Gustafson’s Baseline (Fix P-Core Time Tₚ = 1)',
                    tex: 'T_P = s\' + (1 - s\') = 1',
                    note: 'Measure on the P-core cluster! Serial execution takes s′ fraction of parallel wall time; the remaining (1 − s′) runs across all P cores simultaneously.',
                  },
                  {
                    label: 'Reconstruct Equivalent 1-Core Work W(P)',
                    tex: 'T_1^{\\text{scaled}} = s\' + P \\cdot (1 - s\')',
                    note: 'Running that same P-times larger parallel job on 1 single core would multiply the (1 − s′) parallel interval by P.',
                  },
                  {
                    label: 'Scaled Speedup Formula',
                    tex: 'S_{\\text{Gustafson}}(P) = \\frac{T_1^{\\text{scaled}}}{T_P} = s\' + P(1 - s\') = P - s\'(P - 1)',
                    note: 'Speedup grows linearly with P! Crucially, s ≠ s′: if you plug Amdahl’s small s′ = s / (s + P(1−s)) back into Gustafson, both laws agree.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Why There Is Zero Contradiction Between Amdahl and Gustafson
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Amdahl asks: <em>"How much faster does my 2010 dataset finish on 1,024 cores?"</em> Gustafson asks:{' '}
                    <em>"In an 8-hour nightly window, how much larger a weather simulation can 1,024 cores solve?"</em>{' '}
                    As <MathFormula tex="W" /> grows with <MathFormula tex="P" />, the serial fraction of total work{' '}
                    <MathFormula tex="s = s' / (s' + P(1 - s'))" /> automatically shrinks toward zero!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two panels of <code>AmdahlVsGustafsonSvg</code> on <MathFormula tex="P = 4" /> cores before
                walking through the 4-step <code>Derivation</code>:
              </p>
              <ul>
                <li>
                  <strong>Left (Amdahl):</strong> You keep the total dataset fixed (<MathFormula tex="T_1 = 1.00" />). On 4
                  cores, runtime shrinks to <MathFormula tex="0.20 + 0.80/4 = 0.40" />, yielding{' '}
                  <MathFormula tex="2.50\times" /> speedup.
                </li>
                <li>
                  <strong>Right (Gustafson):</strong> You keep the <em>wall-clock budget</em> fixed (<MathFormula tex="T_4 = 1.00" />).
                  During the <MathFormula tex="0.80" /> parallel window, 4 cores execute <MathFormula tex="4 \times 0.80 = 3.20" />{' '}
                  units of parallel work—which would take <MathFormula tex="0.20 + 3.20 = 3.40" /> units on 1 core,
                  yielding <MathFormula tex="3.40\times" /> scaled speedup!
                </li>
              </ul>
              <Callout kind="invariant" title="Don’t Confuse s (1-Core Serial Fraction) with s′ (P-Core Serial Time)">
                Plugging a 1-core serial fraction <MathFormula tex="s = 0.10" /> directly into Gustafson’s formula without
                scaling the problem size is invalid. On <MathFormula tex="P = 16" /> cores for a <em>fixed</em> job, the
                serial phase actually occupies <MathFormula tex="s' = 0.10 / (0.10 + 0.90/16) = 64\%" /> of parallel
                runtime—and substituting <MathFormula tex="s' = 0.64" /> into Gustafson gives{' '}
                <MathFormula tex="0.64 + 16(0.36) = 6.4\times" />, matching Amdahl’s Law identically!
              </Callout>
            </>
          ),
          terms: ["Gustafson's Law (Weak Scaling)", 'Serial Fraction (s vs. s′)'],
          references: [
            {
              label: 'Reevaluating Amdahl’s Law',
              authors: 'Gustafson, J. L.',
              venue: 'Communications of the ACM, 31(5), pp. 532–533',
              year: 1988,
            },
            {
              label: 'Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities',
              authors: 'Amdahl, G. M.',
              venue: 'AFIPS Spring Joint Computer Conference, pp. 483–485',
              year: 1967,
            },
          ],
        },
        {
          id: 'strong-vs-weak-scaling-comparison',
          title: 'Strong Scaling vs. Weak Scaling in Production Workloads',
          subtitle: 'Choosing between latency reduction (Amdahl) and throughput/resolution expansion (Gustafson)',
          tag: 'Mechanism · Production Regimes',
          fragments: 2,
          takeaway:
            'Strong scaling targets single-request latency under fixed work (Amdahl-bound); weak scaling expands throughput or simulation fidelity proportionally to P (Gustafson-bound).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Effective Speedup at P = 64 Cores (Comparing 5% Serial Bottleneck Across Regimes)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Contended Global Mutex (Coherence Cliff)',
                    sublabel: 'Cache-line ping-pong drives throughput below 1×',
                    value: 0.7,
                    displayValue: '0.7× (Retrograde!)',
                    tone: 'danger',
                  },
                  {
                    label: 'Amdahl Strong Scaling (s = 0.05)',
                    sublabel: 'Fixed workload W: 1 / (0.05 + 0.95/64)',
                    value: 15.4,
                    displayValue: '15.4× (Cap 20×)',
                    tone: 'purple',
                  },
                  {
                    label: 'Gustafson Weak Scaling (s′ = 0.05)',
                    sublabel: '64× scaled workload: 0.05 + 64 × 0.95',
                    value: 60.85,
                    displayValue: '60.9×',
                    tone: 'teal',
                  },
                  {
                    label: 'Ideal Zero-Serial Linear',
                    sublabel: 's = 0, zero synchronization',
                    value: 64,
                    displayValue: '64.0×',
                    tone: 'ok',
                  },
                ]}
                footnote="Even with identical 5% serial overhead, fixed-size latency (Amdahl) stalls at 15.4× while scaled throughput (Gustafson) reaches 60.9×—unless shared locks introduce coherence collapse."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Latency-Bound Services (Amdahl Regime)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Accelerating a single Remote Procedure Call (RPC), database query, or real-time game frame holds
                      problem size fixed. Once serial parsing, lock acquisition, and commit steps hit <MathFormula tex="1/s" />,
                      adding cores yields diminishing returns.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. High-Performance Computing (HPC) &amp; ML Batch Scaling (Gustafson)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      High-Performance Computing (HPC) finite-element meshes, stateless web replicas, and Machine
                      Learning (ML) data-parallel training grow batch/grid size with cluster size <MathFormula tex="P" />{' '}
                      so serial setup time stays a tiny fraction <MathFormula tex="s'" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In capacity benchmarks, always ask which scaling law the benchmark graph is actually measuring:
              </p>
              <ul>
                <li>
                  <strong>Strong-scaling test:</strong> Hold total rows/bytes constant and sweep{' '}
                  <MathFormula tex="P = 1, 2, 4, 8, 16, 32, 64" />. A healthy parallel engine follows Amdahl’s curve
                  smoothly toward <MathFormula tex="1/s" /> without dipping.
                </li>
                <li>
                  <strong>Weak-scaling test:</strong> Hold work <em>per core</em> constant (<MathFormula tex="W/P = \text{const}" />)
                  and sweep <MathFormula tex="P" />. Ideal weak scaling maintains constant wall-clock time (flat line),
                  meaning throughput grows linearly per Gustafson’s Law.
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Real Systems Drop Below Amdahl’s Floor">
                Look at the top red bar in the chart above: both Amdahl and Gustafson assume adding cores <em>never</em>{' '}
                makes the serial or parallel work slower. In real multiprocessors, shared locks and cache coherence
                invalidate that assumption—leading directly to Gunther’s Universal Scalability Law in Section 2.2.2.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-amdahl-vs-gustafson',
          title: 'Diagnostic Check: Amdahl Strong Scaling vs. Gustafson Weak Scaling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Amdahl bounds fixed-workload speedup at 1/(s + (1−s)/P), whereas Gustafson measures scaled speedup s′ + P(1−s′) when parallel work expands with P.',
          visual: (
            <CheckQuestion
              scenario="An analytics job spends 10% of its time in a serial coordinator phase and 90% in embarrassingly parallel workers. You deploy it on P = 16 cores."
              prompt="Compare Amdahl’s speedup (if the 10% is measured on 1 core for a FIXED dataset) against Gustafson’s scaled speedup (if the 10% is measured on the 16-core run with 16× scaled parallel data):"
              options={[
                {
                  id: 'a',
                  label: 'Amdahl = 14.5×, Gustafson = 6.4×',
                  detail: 'Fixed-size runs scale faster than scaled-workload runs.',
                },
                {
                  id: 'b',
                  label: 'Amdahl = 10.0×, Gustafson = 16.0×',
                  detail: 'Amdahl hits 1/s immediately at P = 16; Gustafson ignores s′.',
                },
                {
                  id: 'c',
                  label: 'Amdahl = 6.4×, Gustafson = 14.5×',
                  detail: 'Amdahl: 1/(0.10 + 0.90/16) = 6.4×; Gustafson: 0.10 + 16×0.90 = 14.5×.',
                },
                {
                  id: 'd',
                  label: 'Both equal 6.4× because total work cannot change',
                  detail: 'Any two models with 10% serial time must produce identical speedup.',
                },
              ]}
              correctId="c"
              explanation="For a fixed workload with 1-core serial fraction s = 0.10, T₁₆ = 0.10 + 0.90/16 = 0.15625, so Amdahl’s speedup is 1 / 0.15625 = 6.40× (hard cap at 1/0.10 = 10×). For a scaled workload where serial time is s′ = 0.10 of the 16-core wall time, 1 core would need 0.10 + 16 × 0.90 = 14.5 units, giving Gustafson scaled speedup 14.5×."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two formulas using the exact 10% fraction on <MathFormula tex="P = 16" /> cores:
              </p>
              <ol>
                <li>
                  <strong>Amdahl (Fixed Dataset, <MathFormula tex="s = 0.10" /> of <MathFormula tex="T_1" />):</strong>{' '}
                  <MathFormula tex="T_{16} = 0.10 + 0.90 / 16 = 0.15625 \implies S = 1 / 0.15625 = 6.40\times" />.
                </li>
                <li>
                  <strong>Gustafson (Scaled Dataset, <MathFormula tex="s' = 0.10" /> of <MathFormula tex="T_{16}" />):</strong>{' '}
                  <MathFormula tex="S_{\text{scaled}} = 0.10 + 16 \times 0.90 = 14.50\times" />.
                </li>
              </ol>
              <p>
                Always verify which baseline the percentage came from: <MathFormula tex="s" /> is a fraction of{' '}
                <strong>1-core time</strong> (<MathFormula tex="T_1" />), while <MathFormula tex="s'" /> is a fraction of{' '}
                <strong>P-core wall time</strong> (<MathFormula tex="T_P" />).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'gunther-usl-coherence-and-lab',
      number: '2.2.2',
      title: 'Gunther’s Universal Scalability Law (USL), Coherence Cliffs & Interactive Lab',
      depth: 'sota',
      summary:
        'Derive Gunther’s Universal Scalability Law C(N) with serialization (α) and pairwise coherence (β), pinpoint the retrograde peak N*, connect β to MESI cache invalidations and Linux perf c2c diagnostics, and run the interactive Step-0 POE Lab.',
      prerequisites: ['Section 2.2.1 (Amdahl’s Law vs. Gustafson’s Scaled Speedup)'],
      terms: [
        'Universal Scalability Law (USL)',
        'Serialization Coefficient (α)',
        'Coherence Penalty (β)',
        'Retrograde Scalability Cliff (N*)',
        'MESI Cache-Line Ping-Pong',
      ],
      slides: [
        {
          id: 'gunther-usl-derivation',
          title: 'Gunther’s Universal Scalability Law (USL): Serialization (α) + Coherence (β)',
          subtitle: 'Why real systems do not plateau at 1/α—pairwise cache coherence and crosstalk bend the curve downward',
          tag: 'SOTA · Gunther USL',
          fragments: 1,
          takeaway:
            'Adding quadratic pairwise coherence β·N(N − 1) to Amdahl’s serialization α(N − 1) produces Gunther’s USL, whose throughput peaks at N* = ⌊√((1 − α)/β)⌋ before turning retrograde.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Gunther’s Universal Scalability Law (1993)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Ideal Linear Capacity Baseline',
                    tex: 'C(N) = N',
                    note: 'With zero contention and zero coordination overhead, N cores deliver N× the single-core throughput.',
                  },
                  {
                    label: '2. Add Serialization / Contention (α)',
                    tex: 'C_{\\text{Amdahl}}(N) = \\frac{N}{1 + \\alpha(N - 1)}',
                    note: 'Rewriting Amdahl’s Law (with α = s) in capacity form: queueing behind a shared bottleneck adds α(N − 1) serial delay, saturating monotonically at 1/α.',
                  },
                  {
                    label: '3. Add Pairwise Coherence Crosstalk (β)',
                    tex: 'C(N) = \\frac{N}{1 + \\alpha(N - 1) + \\beta N(N - 1)}',
                    note: 'Each of the N cores must stay coherent with N − 1 peers (cache invalidations, lock handoffs, consensus broadcasts): O(N(N − 1)) pairwise penalty βN(N − 1).',
                  },
                  {
                    label: '4. Differentiate dC/dN = 0 to Find Retrograde Peak N*',
                    tex: '\\frac{dC}{dN} = 0 \\implies 1 - \\alpha - \\beta N^2 = 0 \\implies N^* = \\left\\lfloor \\sqrt{\\frac{1 - \\alpha}{\\beta}} \\right\\rfloor',
                    note: 'Past N* cores, the quadratic β·N² denominator outgrows the linear N numerator—adding more cores or nodes strictly reduces total throughput!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Special Cases Inside One Unified Equation
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Setting <MathFormula tex="\alpha = 0, \beta = 0" /> recovers ideal linear scaling{' '}
                    <MathFormula tex="C(N) = N" />. Setting <MathFormula tex="\beta = 0" /> recovers{' '}
                    <strong>Amdahl’s Law</strong> (<MathFormula tex="N^* = \infty" />, monotonic plateau at{' '}
                    <MathFormula tex="1/\alpha" />). Only <MathFormula tex="\beta &gt; 0" /> creates a finite capacity
                    peak <MathFormula tex="N^*" /> followed by retrograde slowdown!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Neil J. Gunther (1993) derived the <strong>Universal Scalability Law (USL)</strong> by mapping queueing
                theoretic contention (<MathFormula tex="\alpha" />, linear in <MathFormula tex="N - 1" />) and coherent
                crosstalk (<MathFormula tex="\beta" />, quadratic in <MathFormula tex="N(N - 1)" />) onto a single
                two-parameter rational model.
              </p>
              <p>
                Why is the <MathFormula tex="\beta" /> term proportional to <MathFormula tex="N(N - 1)" />? Because in
                symmetric multiprocessing or distributed consensus, <MathFormula tex="N" /> participants share{' '}
                <MathFormula tex="2 \binom{N}{2} = N(N - 1)" /> ordered peer-to-peer communication channels for point-to-point
                invalidation, cache-line ownership transfers, or lock-handoff retries.
              </p>
              <Callout kind="research" title="Eyerman & Eeckhout (2010): Critical Sections Under Coherence">
                Eyerman and Eeckhout refined multicore Amdahl models by explicitly charging critical sections not just
                for sequential execution (<MathFormula tex="\alpha" />), but also for inter-core coherence transfer
                latency and probabilistic contention—explaining why real multi-socket hardware routinely hits Gunther’s{' '}
                <MathFormula tex="\beta &gt; 0" /> retrograde cliff.
              </Callout>
            </>
          ),
          terms: [
            'Universal Scalability Law (USL)',
            'Serialization Coefficient (α)',
            'Coherence Penalty (β)',
            'Retrograde Scalability Cliff (N*)',
          ],
          references: [
            {
              label: 'A Simple Capacity Model of Massively Parallel Transaction Systems',
              authors: 'Gunther, N. J.',
              venue: 'Proceedings of the Computer Measurement Group (CMG) Conference, pp. 1035–1044',
              year: 1993,
            },
            {
              label: 'Modeling Critical Sections in Amdahl’s Law and Its Implications for Multicore Design',
              authors: 'Eyerman, S. & Eeckhout, L.',
              venue: 'ACM SIGARCH Computer Architecture News (ISCA), 38(3), pp. 362–370',
              year: 2010,
            },
          ],
        },
        {
          id: 'usl-worked-trace-4-to-64-cores',
          title: 'Worked Numerical Trace: Watching Coherence Overtake Core Count (N = 1 to 64)',
          subtitle: 'Plugging α = 0.04 and β = 0.0006 into Gunther’s USL to watch the denominator outgrow N past N* = 40',
          tag: 'SOTA · Concrete Trace',
          fragments: 2,
          takeaway:
            'Because β·N(N − 1) grows quadratically with core count N, coherence crosstalk is tiny at N = 4 cores (0.7%) but dominates total delay by N = 64 cores (2.42 vs. 2.52 serialization)—causing C(64) < C(40).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Tracing C(N) = N / (1 + α(N−1) + βN(N−1)) with α = 0.04 (4% Serial), β = 0.0006 (Coherence)"
                columns={['Core Count N', 'Denominator Breakdown', 'Effective Capacity C(N)']}
                steps={[
                  {
                    label: 'N = 1 core',
                    summary: 'Baseline single-core capacity.',
                    state: {
                      '1 + α(N−1) + βN(N−1)': '1 + 0 + 0 = 1.000',
                      'Capacity C(N)': '1.00× (baseline)',
                    },
                  },
                  {
                    label: 'N = 4 cores',
                    summary: 'Coherence term is tiny (0.0072); scaling tracks Amdahl closely.',
                    status: 'ok',
                    state: {
                      '1 + α(N−1) + βN(N−1)': '1 + 0.120 + 0.007 = 1.127',
                      'Capacity C(N)': '4 / 1.127 = 3.55×',
                    },
                  },
                  {
                    label: 'N = 16 cores',
                    summary: 'Serialization (0.60) and coherence (0.144) both nibble at efficiency.',
                    state: {
                      '1 + α(N−1) + βN(N−1)': '1 + 0.600 + 0.144 = 1.744',
                      'Capacity C(N)': '16 / 1.744 = 9.17×',
                    },
                  },
                  {
                    label: 'N = 40 cores (Peak N*)',
                    summary: 'At N* = ⌊√(0.96/0.0006)⌋ = 40, capacity reaches its maximum possible value!',
                    status: 'ok',
                    state: {
                      '1 + α(N−1) + βN(N−1)': '1 + 1.560 + 0.936 = 3.496',
                      'Capacity C(N)': '40 / 3.496 = 11.44× (PEAK!)',
                    },
                  },
                  {
                    label: 'N = 64 cores (Retrograde)',
                    summary: 'Adding 24 more cores makes coherence jump to 2.419, DROPPING throughput below 40 cores!',
                    status: 'fault',
                    state: {
                      '1 + α(N−1) + βN(N−1)': '1 + 2.520 + 2.419 = 5.939',
                      'Capacity C(N)': '64 / 5.939 = 10.78× (SLOWER!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Quadratic Growth Wins the Tug-of-War</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Look at the coherence term from <MathFormula tex="N = 4" /> to <MathFormula tex="N = 64" />: core
                      count grew <MathFormula tex="16\times" />, yet <MathFormula tex="\beta N(N-1)" /> jumped{' '}
                      <MathFormula tex="336\times" /> (from <code>0.007</code> to <code>2.419</code>)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Immediate Production Action
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Running two isolated 32-core shards (<MathFormula tex="2 \times 11.18\times \approx 22.4\times" />)
                      delivers <strong>more than double</strong> the throughput of one coherent 64-core instance (
                      <MathFormula tex="10.78\times" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the 5 rows of the <code>StateTrace</code> above to watch the numerator (<MathFormula tex="N" />)
                race against the denominator (<MathFormula tex="1 + \alpha(N-1) + \beta N(N-1)" />):
              </p>
              <ol>
                <li>
                  <strong>At N = 4 cores:</strong> <MathFormula tex="\beta N(N-1) = 0.0006 \times 12 = 0.0072" /> is
                  practically invisible—you get <MathFormula tex="3.55\times" /> speedup and think everything scales fine.
                </li>
                <li>
                  <strong>At N = 40 cores:</strong> Coherence (<MathFormula tex="0.936" />) now equals almost two-thirds of
                  serialization (<MathFormula tex="1.560" />), hitting the exact peak <MathFormula tex="11.44\times" />.
                </li>
                <li>
                  <strong>At N = 64 cores:</strong> Numerator rises <MathFormula tex="60\%" /> (40 → 64), while the
                  denominator jumps <MathFormula tex="70\%" /> (3.496 → 5.939)—so capacity <em>drops</em> to{' '}
                  <MathFormula tex="10.78\times" />!
                </li>
              </ol>
            </>
          ),
          terms: ['Universal Scalability Law (USL)', 'Retrograde Scalability Cliff (N*)'],
        },
        {
          id: 'retrograde-cliff-and-hardware-diagnostics',
          title: 'The Retrograde Cliff: Cache-Line Ping-Pong & Production Profiling',
          subtitle: 'Connecting β > 0 to MESI cache invalidations, Non-Uniform Memory Access (NUMA) traffic, and Linux perf diagnostics',
          tag: 'SOTA · Hardware & Profiling',
          fragments: 2,
          takeaway:
            'In production, β > 0 stems from Modified–Exclusive–Shared–Invalid (MESI) cache-line bouncing, false sharing, and cross-socket Non-Uniform Memory Access (NUMA) hops—detected via perf c2c and eliminated by sharding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <UslRegimesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Physical Sources of β &gt; 0</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every write to a shared lock word, reference count, or false-shared 64-byte cache line broadcasts{' '}
                      <strong>Modified–Exclusive–Shared–Invalid (MESI)</strong> invalidations across cores. Across
                      two <strong>Non-Uniform Memory Access (NUMA)</strong> sockets, a cache-line transfer jumps from
                      ~15 ns (L3 hit) to ~100+ ns over inter-socket links, causing <MathFormula tex="\beta" /> to spike.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Diagnosing &amp; Breaking the Cliff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Run <code>perf c2c record -- ./svc &amp;&amp; perf c2c report</code> to spot{' '}
                      <code>HITM</code> (Hit-In-Modified) bouncing lines, and <code>perf lock contention -ab</code> for
                      futex/spinlock waits. Fit <MathFormula tex="(\alpha, \beta)" /> via non-linear least squares over
                      load tests, then <strong>shard</strong> counters/locks per core or pad structs to 64 bytes to
                      drive <MathFormula tex="\beta \to 0" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three curves in <code>UslRegimesSvg</code> above from left to right (<MathFormula tex="\alpha = 0.025, \beta = 0.0007" />):
              </p>
              <ol>
                <li>
                  <strong>Dotted diagonal (<MathFormula tex="C(N) = N" />):</strong> Ideal linear scaling with zero
                  contention.
                </li>
                <li>
                  <strong>Dashed purple curve (Amdahl, <MathFormula tex="\beta = 0" />):</strong> Curves smoothly upward
                  and plateaus asymptotically at <MathFormula tex="1/\alpha = 1/0.025 = 40\times" />—never going downward.
                </li>
                <li>
                  <strong>Solid red USL curve (<MathFormula tex="\beta = 0.0007" />):</strong> Rises until the orange
                  marker at <MathFormula tex="N^* = 37" /> (<MathFormula tex="13.0\times" />), then bends downward into
                  the red <strong>Retrograde Zone</strong> where 80 cores run slower than 16 cores!
                </li>
              </ol>
              <p>
                How do performance engineers measure <MathFormula tex="\alpha" /> and <MathFormula tex="\beta" /> on a
                real service? Measure throughput <MathFormula tex="X(N)" /> across{' '}
                <MathFormula tex="N \in \{1, 2, 4, 8, 16, 32, 64\}" />, compute <MathFormula tex="C(N) = X(N) / X(1)" />,
                and fit <MathFormula tex="N / C(N) - 1 = \alpha(N - 1) + \beta N(N - 1)" /> via regression.
              </p>
              <Callout kind="production" title="Real-World Fixes That Crush α and β">
                <ul>
                  <li>
                    <strong>False sharing → 64-byte padding:</strong> Separating adjacent per-thread counters onto
                    distinct 64-byte cache lines (<code>alignas(64)</code> in C++/Rust) cuts <MathFormula tex="\beta" />{' '}
                    by orders of magnitude.
                  </li>
                  <li>
                    <strong>Global lock → Sharded / Thread-local state:</strong> Replacing 1 shared mutex with{' '}
                    <code>K</code> shards or per-core accumulators cuts both <MathFormula tex="\alpha" /> and{' '}
                    <MathFormula tex="\beta" /> by <MathFormula tex="K" />.
                  </li>
                  <li>
                    <strong>Read-mostly metadata → Read-Copy-Update (RCU):</strong> Wait-free readers never write shared
                    cache lines, eliminating coherence traffic completely.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['MESI Cache-Line Ping-Pong', 'Retrograde Scalability Cliff (N*)'],
          references: [
            {
              label: 'A Simple Capacity Model of Massively Parallel Transaction Systems',
              authors: 'Gunther, N. J.',
              venue: 'Proceedings of the Computer Measurement Group (CMG) Conference, pp. 1035–1044',
              year: 1993,
            },
            {
              label: 'Modeling Critical Sections in Amdahl’s Law and Its Implications for Multicore Design',
              authors: 'Eyerman, S. & Eeckhout, L.',
              venue: 'ACM SIGARCH Computer Architecture News (ISCA), 38(3), pp. 362–370',
              year: 2010,
            },
          ],
        },
        {
          id: 'work-span-usl-lab',
          title: 'Interactive Lab: Work–Span DAGs, Amdahl/Gustafson & USL Retrograde Explorer',
          subtitle: 'Predict → Observe → Explain (POE): test Brent scheduling bounds, strong vs. weak scaling, and α/β capacity cliffs',
          tag: 'Interactive Lab · Step-0 POE',
          fragments: 0,
          takeaway:
            'Always predict the bottleneck first: Span-bound DAGs stall at T₁/T∞, strong scaling caps at 1/α, weak scaling grows linearly with P, and β > 0 turns capacity retrograde past N*.',
          visual: <WorkSpanUslLab />,
          notes: (
            <>
              <p>
                Walk through all five presets in <strong>Predict–Observe–Explain (POE)</strong> order:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (DAG Work–Span Wall):</strong> Verify why <MathFormula tex="P = 6" /> cores cannot
                  beat the <MathFormula tex="8\text{ ms}" /> critical path when <MathFormula tex="T_1 = 24\text{ ms}" />,
                  and check Brent’s <MathFormula tex="T_1/P + T_\infty = 12\text{ ms}" /> bound.
                </li>
                <li>
                  <strong>Preset 2 (Amdahl vs. Gustafson):</strong> See both curves diverge sharply at{' '}
                  <MathFormula tex="P = 32" /> cores because Amdahl fixes work while Gustafson scales work with{' '}
                  <MathFormula tex="P" />.
                </li>
                <li>
                  <strong>Preset 3 (USL Retrograde Cliff):</strong> Watch <MathFormula tex="\beta = 0.0004" /> pull
                  capacity downward past <MathFormula tex="N^* = 49" /> cores so 96 cores underperform 16 cores.
                </li>
                <li>
                  <strong>Preset 4 (Sharding Cuts β):</strong> Observe a 40× drop in <MathFormula tex="\beta" /> shift{' '}
                  <MathFormula tex="N^*" /> past 140 cores and quadruple 64-core throughput.
                </li>
                <li>
                  <strong>Preset 5 (Custom USL Sandbox):</strong> Sweep <MathFormula tex="N, \alpha, \beta" /> sliders
                  live and inspect the stacked denominator breakdown.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-usl-retrograde-peak',
          title: 'Diagnostic Check: Gunther’s USL Peak & Retrograde Scaling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'Under Gunther’s USL, throughput peaks at N* = ⌊√((1 − α)/β)⌋; scaling hardware beyond N* causes quadratic coherence βN(N − 1) to reduce aggregate capacity.',
          visual: (
            <CheckQuestion
              scenario="Load testing a multi-socket database engine yields Gunther USL parameters α = 0.04 (4% serialization) and β = 0.0006 (coherence crosstalk). You are deciding whether to scale from 40 cores to 64 cores."
              prompt="At what core count N* does throughput C(N) peak, and what happens if you deploy on 64 cores?"
              options={[
                {
                  id: 'a',
                  label: 'N* = 25 cores; 64 cores plateaus at 1/α = 25×',
                  detail: 'Serialization α = 0.04 caps peak cores at 1/0.04 = 25.',
                },
                {
                  id: 'b',
                  label: 'N* = ∞; 64 cores delivers more throughput than 40 cores',
                  detail: 'Adding cores never reduces aggregate throughput under USL.',
                },
                {
                  id: 'c',
                  label: 'N* = 16 cores; 64 cores drops because α dominates β',
                  detail: 'Peak occurs at √(β / α), which is insensitive to 1 − α.',
                },
                {
                  id: 'd',
                  label: 'N* = 40 cores; scaling to 64 cores reduces throughput (retrograde)',
                  detail: 'N* = ⌊√((1 − 0.04) / 0.0006)⌋ = ⌊√1600⌋ = 40; C(64) < C(40).',
                },
              ]}
              correctId="d"
              explanation="Using Gunther’s peak formula N* = ⌊√((1 − α)/β)⌋ = ⌊√(0.96 / 0.0006)⌋ = ⌊√1600⌋ = 40 cores. At N = 40, C(40) = 40 / (1 + 0.04·39 + 0.0006·40·39) = 40 / 3.496 = 11.44×. At N = 64, C(64) = 64 / (1 + 0.04·63 + 0.0006·64·63) = 64 / 5.9392 = 10.78×—strictly worse than 40 cores!"
            />
          ),
          notes: (
            <p>
              Notice how actionable <MathFormula tex="N^* = \lfloor \sqrt{(1-\alpha)/\beta} \rfloor" /> is in capacity
              planning: upgrading from a 40-core host to a 64-core host increases hardware spend by 60% while{' '}
              <em>lowering</em> throughput from <MathFormula tex="11.44\times" /> to <MathFormula tex="10.78\times" />—a
              classic motivation for sharding or splitting into two isolated 32-core instances!
            </p>
          ),
        },
      ],
    },
  ],
};
