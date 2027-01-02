import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function ContinuousVsDiscreteSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of a continuous-time analog voltage wave x(t) and a discrete-time sampled sequence x[n]"
    >
      {/* Left panel: Continuous */}
      <rect x="14" y="14" width="348" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="188" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Continuous-Time Signal  x(t)
      </text>
      <text x="188" y="55" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Defined for every real instant t (parentheses)
      </text>
      <line x1="42" y1="130" x2="340" y2="130" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="60" y1="74" x2="60" y2="186" stroke="var(--border-strong)" strokeWidth="1.2" />
      <path
        d="M 60 130 C 90 66, 130 66, 160 130 C 190 194, 230 194, 260 130 C 285 78, 310 78, 332 130"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
      />
      <text x="338" y="148" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        t (sec)
      </text>
      <text x="66" y="84" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        volts
      </text>
      <rect x="64" y="176" width="248" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1" />
      <text x="188" y="191" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--accent)">
        Uncountably infinite time points (analog)
      </text>

      {/* Arrow between */}
      <text x="380" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        sample
      </text>
      <line x1="364" y1="122" x2="394" y2="122" stroke="var(--warn)" strokeWidth="2.2" />
      <polygon points="392,117 400,122 392,127" fill="var(--warn)" />

      {/* Right panel: Discrete */}
      <rect x="398" y="14" width="348" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="572" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--teal)">
        Discrete-Time Sequence  x[n]
      </text>
      <text x="572" y="55" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Defined only at integer indices n (brackets)
      </text>
      <line x1="426" y1="130" x2="724" y2="130" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="444" y1="74" x2="444" y2="186" stroke="var(--border-strong)" strokeWidth="1.2" />
      {[
        { n: 0, x: 444, y: 130 },
        { n: 1, x: 478, y: 84 },
        { n: 2, x: 512, y: 84 },
        { n: 3, x: 546, y: 130 },
        { n: 4, x: 580, y: 174 },
        { n: 5, x: 614, y: 174 },
        { n: 6, x: 648, y: 130 },
        { n: 7, x: 682, y: 92 },
      ].map((pt) => (
        <g key={pt.n}>
          <line x1={pt.x} y1={130} x2={pt.x} y2={pt.y} stroke="var(--teal)" strokeWidth="2.2" />
          <circle cx={pt.x} cy={pt.y} r="4.5" fill="var(--teal)" stroke="var(--bg-elevated)" strokeWidth="1.2" />
          <text x={pt.x} y={145} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {pt.n}
          </text>
        </g>
      ))}
      <text x="724" y="148" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        n (idx)
      </text>
      <rect x="448" y="176" width="248" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1" />
      <text x="572" y="191" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--teal)">
        x[n] = x(n · Ts) — nothing exists between n
      </text>
    </svg>
  );
}

function ComplexPhasorSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Complex plane unit circle phasor rotating at angular frequency omega projecting onto cosine and sine waves"
    >
      {/* Left: Complex Plane */}
      <rect x="16" y="14" width="290" height="222" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="161" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Complex Plane (Unit Circle)
      </text>
      <line x1="56" y1="130" x2="266" y2="130" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="161" y1="48" x2="161" y2="212" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="161" cy="130" r="68" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Angle arc */}
      <path d="M 186 130 A 25 25 0 0 0 179 112" fill="none" stroke="var(--warn)" strokeWidth="2" />
      <text x="195" y="121" fontSize="11" fontWeight="700" fill="var(--warn)">
        ωt
      </text>

      {/* Phasor vector at 42 deg */}
      <line x1="161" y1="130" x2="212" y2="85" stroke="var(--purple)" strokeWidth="3" />
      <circle cx="212" cy="85" r="5" fill="var(--purple)" />
      <text x="220" y="80" fontSize="11" fontWeight="700" fill="var(--purple)">
        e^(jωt)
      </text>

      {/* Projections */}
      <line x1="212" y1="85" x2="212" y2="130" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
      <line x1="161" y1="130" x2="212" y2="130" stroke="var(--teal)" strokeWidth="3" />
      <text x="186" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        cos(ωt)
      </text>
      <text x="226" y="112" fontSize="10" fontWeight="700" fill="var(--accent)">
        sin(ωt)
      </text>

      <text x="268" y="126" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Re
      </text>
      <text x="166" y="56" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Im (j)
      </text>

      {/* Dashed connector to Im projection wave */}
      <line x1="212" y1="85" x2="346" y2="85" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 4" />

      {/* Right: Sine projection + Negative freq explanation */}
      <rect x="330" y="14" width="414" height="222" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="537" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Unrolled Shadow: Im(e^(jωt)) = sin(ωt)
      </text>
      <line x1="346" y1="130" x2="720" y2="130" stroke="var(--border-strong)" strokeWidth="1.2" />
      <path
        d="M 346 85 C 378 52, 412 60, 444 130 C 476 200, 520 200, 552 130 C 584 60, 628 60, 660 130 C 680 174, 700 184, 718 166"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
      />
      <circle cx="346" cy="85" r="4.5" fill="var(--accent)" />

      {/* Euler pairing callout inside SVG */}
      <rect x="352" y="182" width="370" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.2" />
      <text x="537" y="199" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Real cosine = average of CW + CCW phasors
      </text>
      <text x="537" y="216" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        cos(ωt) = ( e^(+jωt) + e^(-jωt) ) / 2
      </text>
    </svg>
  );
}

function ImpulseSiftingSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Dirac delta impulse limit from narrow rectangle of area 1 and discrete Kronecker delta unit sample"
    >
      {/* Left: Dirac Delta */}
      <rect x="14" y="14" width="356" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="192" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Continuous Dirac Impulse δ(t)
      </text>
      <line x1="40" y1="168" x2="344" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Wide rect */}
      <rect x="132" y="136" width="120" height="32" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="3 2" />
      <text x="192" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        width ε, height 1/ε (area = 1)
      </text>

      {/* Narrower rect */}
      <rect x="170" y="96" width="44" height="72" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.2" strokeDasharray="3 2" />

      {/* Impulse arrow */}
      <line x1="192" y1="168" x2="192" y2="62" stroke="var(--danger)" strokeWidth="3.2" />
      <polygon points="186,66 192,52 198,66" fill="var(--danger)" />
      <text x="204" y="64" fontSize="11" fontWeight="700" fill="var(--danger)">
        Area = 1 (weight)
      </text>
      <text x="192" y="188" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        As ε → 0, acts as a sifting probe picking x(t0)
      </text>

      {/* Right: Kronecker Delta */}
      <rect x="390" y="14" width="356" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="568" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">
        Discrete Unit Sample δ[n]
      </text>
      <line x1="416" y1="168" x2="720" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />
      {[-3, -2, -1, 0, 1, 2, 3].map((n) => {
        const x = 568 + n * 38;
        const y = n === 0 ? 78 : 168;
        return (
          <g key={n}>
            <line x1={x} y1={168} x2={x} y2={y} stroke="var(--teal)" strokeWidth={n === 0 ? 3.2 : 1.5} />
            <circle cx={x} cy={y} r={n === 0 ? 5.5 : 3.5} fill={n === 0 ? 'var(--teal)' : 'var(--text-faint)'} />
            <text x={x} y={184} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {n}
            </text>
          </g>
        );
      })}
      <text x="580" y="82" fontSize="11" fontWeight="700" fill="var(--teal)">
        value = 1 (ordinary!)
      </text>
      <text x="568" y="198" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        No infinity needed: δ[0] = 1, δ[n ≠ 0] = 0
      </text>
    </svg>
  );
}

export const signalsPhasorsImpulsesTopic: Topic = {
  id: 'signals-phasors-impulses',
  number: '1.1',
  title: 'Signals, Complex Phasors & Impulses',
  summary:
    'Continuous vs. discrete-time representations, energy vs. power classification, complex exponentials via Euler identity, and Dirac vs. Kronecker impulses with sifting.',
  status: 'ready',
  sections: [
    {
      id: 'continuous-vs-discrete-signals',
      number: '1.1.1',
      title: 'Continuous vs. Discrete Signals',
      depth: 'concept',
      summary:
        'Start from zero: what a signal is, how analog waves differ from digital sequences, and how we measure signal size with energy and power.',
      terms: ['signal', 'continuous-time', 'discrete-time', 'sampling period', 'energy signal', 'power signal'],
      slides: [
        {
          id: 'dsp-1-1-1-primer',
          title: 'Why Digital Computers Cannot Store Real Waves',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Primer',
          fragments: 2,
          takeaway:
            'Every physical sensor outputs a continuous wave x(t); software can only ever process a finite list of numbers x[n].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent-border)',
                  borderRadius: 10,
                  padding: '12px 14px',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--accent)', marginBottom: 4 }}>
                  The Core Problem
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--text)' }}>
                  A microphone voltage changes smoothly at <strong>every</strong> nanosecond. A CPU only has finite RAM
                  and finite clock cycles. Signal processing is the science of converting smooth reality into numbers
                  without losing information—and manipulating those numbers reliably.
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: 10,
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Signal  x(t) or x[n]
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                      A function that carries information (sound pressure, radio voltage, pixel brightness, stock price)
                      as time or position varies.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Sampling Period  Ts = 1 / fs
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                      The fixed gap in seconds between snapshots. At CD audio <strong>fs = 44,100 Hz</strong> (samples
                      per second), <strong>Ts ≈ 22.7 μs</strong>.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: 10,
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Quantization (Amplitude Grid)
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                      Rounding each snapshot&apos;s continuous voltage to the nearest integer code in an{' '}
                      <strong>N-bit ADC</strong> (analog-to-digital converter).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Frequency (f in Hz, ω in rad/s)
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                      How fast a wave repeats. <strong>1 Hz</strong> = 1 full cycle per second. Angular frequency is{' '}
                      <strong>ω = 2πf</strong> radians per second.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Signal Processing. No prior electrical engineering or differential equations class is
                required—we define every symbol right on the canvas as we go.
              </p>
              <p>
                Think of turning music into an MP3 as two separate slicing operations: <strong>sampling</strong> slices
                the horizontal time axis into snapshots spaced by <MathFormula tex="T_s" />, and{' '}
                <strong>quantization</strong> slices the vertical voltage axis onto a finite integer ruler.
              </p>
              <p>
                Notice our notation habit from the very first slide: <strong>parentheses</strong>{' '}
                <MathFormula tex="x(t)" /> always mean a continuous-time wave, while <strong>square brackets</strong>{' '}
                <MathFormula tex="x[n]" /> always mean a discrete-time array indexed by integer <MathFormula tex="n" />.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-1-1-diagram',
          title: 'Two Worlds: x(t) vs. x[n]',
          subtitle: 'Reading continuous-time and discrete-time plots side by side',
          tag: 'Diagram',
          visual: <ContinuousVsDiscreteSvg />,
          notes: (
            <>
              <p>
                Walk left to right across the diagram. On the <strong>left</strong>, the blue curve{' '}
                <MathFormula tex="x(t)" /> is unbroken: you can ask for its value at <MathFormula tex="t = 0.001" /> s,{' '}
                <MathFormula tex="t = 0.0010001" /> s, or any irrational number like <MathFormula tex="t = \pi/10" />.
              </p>
              <p>
                In the <strong>middle</strong>, the sampler closes a switch every <MathFormula tex="T_s" /> seconds and
                captures a single number <MathFormula tex="x[n] = x(n \cdot T_s)" />.
              </p>
              <p>
                On the <strong>right</strong>, the teal lollipops (called a <strong>stem plot</strong>) represent{' '}
                <MathFormula tex="x[n]" />. Resist the urge to think of it as &ldquo;zero between dots.&rdquo; Formally,{' '}
                <MathFormula tex="x[1.5]" /> is <em>undefined</em>—it does not exist in memory at all!
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-1-1-worked',
          title: 'Worked Example: Sampling a 100 Hz Tone by Hand',
          subtitle: 'Computing exact values of x[n] for five consecutive snapshots',
          tag: 'Worked Example',
          fragments: 3,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                Given analog tone <MathFormula tex="x(t) = \sin(2\pi \cdot 100 \cdot t)" /> sampled at{' '}
                <MathFormula tex="f_s = 400\text{ Hz}" /> (<MathFormula tex="T_s = 1/400 = 0.0025\text{ s}" />):
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <MathFormula
                    display
                    tex="x[n] = x(n T_s) = \sin\!\left(2\pi \cdot 100 \cdot \frac{n}{400}\right) = \sin\!\left(\frac{\pi}{2}\, n\right)"
                  />
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    Here the discrete angular frequency is{' '}
                    <MathFormula tex="\Omega = 2\pi \frac{f_0}{f_s} = \frac{\pi}{2}\text{ rad/sample}" /> (one quarter
                    turn per sample).
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: 12.5,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  <thead>
                    <tr style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-strong)' }}>
                      <th style={{ padding: '6px 10px', textAlign: 'left' }}>n</th>
                      <th style={{ padding: '6px 10px', textAlign: 'left' }}>t = n·Ts (ms)</th>
                      <th style={{ padding: '6px 10px', textAlign: 'left' }}>Angle (πn/2)</th>
                      <th style={{ padding: '6px 10px', textAlign: 'left' }}>x[n] = sin(πn/2)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['0', '0.0', '0 rad (0°)', '0'],
                      ['1', '2.5', 'π/2 rad (90°)', '+1'],
                      ['2', '5.0', 'π rad (180°)', '0'],
                      ['3', '7.5', '3π/2 rad (270°)', '-1'],
                      ['4', '10.0', '2π rad (360°)', '0  (cycle repeats!)'],
                    ].map(([n, t, ang, val]) => (
                      <tr key={n} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '6px 10px' }}>{n}</td>
                        <td style={{ padding: '6px 10px' }}>{t}</td>
                        <td style={{ padding: '6px 10px' }}>{ang}</td>
                        <td style={{ padding: '6px 10px', fontWeight: 700, color: 'var(--teal)' }}>{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="invariant" title="Digital Frequency Is Dimensionless">
                  In discrete time, <strong>100 Hz sampled at 400 Hz</strong> and <strong>1000 Hz sampled at 4000 Hz</strong>{' '}
                  produce the exact same number array <code>[0, 1, 0, -1, 0, 1, ...]</code>! Only the ratio{' '}
                  <MathFormula tex="f_0 / f_s" /> matters inside the CPU.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the units cancel when we substitute <MathFormula tex="t = n / f_s" />. The term{' '}
                <MathFormula tex="100/400" /> simplifies to <MathFormula tex="1/4" />, meaning each sample advances one
                quarter of a full circle (<MathFormula tex="90^\circ" />).
              </p>
              <p>
                That is why <MathFormula tex="n = 0, 1, 2, 3" /> hits the four cardinal points{' '}
                <code>[0, +1, 0, -1]</code> and <MathFormula tex="n = 4" /> lands right back at 0. Its discrete period
                is <MathFormula tex="N_0 = 4" /> samples.
              </p>
              <p>
                Watch out for a subtle trap: a discrete sinusoid <MathFormula tex="\sin(\Omega n)" /> is only periodic if{' '}
                <MathFormula tex="\Omega / (2\pi)" /> is a <strong>rational</strong> fraction. So{' '}
                <MathFormula tex="\sin(n)" /> (with <MathFormula tex="\Omega = 1" /> rad/sample) never repeats exactly!
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-1-1-energy-power',
          title: 'Energy vs. Power Signals',
          subtitle: 'Classifying finite bursts vs. eternal oscillations',
          tag: 'Formal Theory',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 12,
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Total Signal Energy  E
                  </div>
                  <MathFormula display tex="E = \sum_{n=-\infty}^{\infty} |x[n]|^2" />
                  <MathFormula display tex="E = \int_{-\infty}^{\infty} |x(t)|^2\,dt" />
                  <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--text-muted)' }}>
                    <strong>Energy signal:</strong> <MathFormula tex="0 < E < \infty" /> (and <MathFormula tex="P = 0" />
                    ). Examples: a drum hit, a decaying exponential <MathFormula tex="a^n u[n]" /> with{' '}
                    <MathFormula tex="|a| < 1" />, or a finite radar pulse.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Average Signal Power  P
                  </div>
                  <MathFormula display tex="P = \lim_{N\to\infty} \frac{1}{2N+1}\sum_{n=-N}^{N} |x[n]|^2" />
                  <MathFormula display tex="P = \lim_{T\to\infty} \frac{1}{2T}\int_{-T}^{T} |x(t)|^2\,dt" />
                  <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--text-muted)' }}>
                    <strong>Power signal:</strong> <MathFormula tex="0 < P < \infty" /> (and <MathFormula tex="E = \infty" />
                    ). Examples: an endless sine wave <MathFormula tex="A\cos(\omega_0 t)" /> has{' '}
                    <MathFormula tex="P = A^2 / 2" />.
                  </p>
                </div>
              </div>
              <Callout kind="pitfall" title="Neither Energy nor Power Signals Exist">
                An exponentially growing signal like <MathFormula tex="2^n u[n]" /> has{' '}
                <MathFormula tex="E = \infty" /> <strong>and</strong> <MathFormula tex="P = \infty" />. It is neither.
                Also, the vertical bars <MathFormula tex="|x|^2" /> represent magnitude squared so the formula stays
                valid and real for <strong>complex</strong> signals!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do engineers care about energy vs. power? Because in a 1-ohm resistor, <MathFormula tex="x^2(t)" />{' '}
                is instantaneous power (watts), and its integral is total energy (joules). Even when{' '}
                <MathFormula tex="x[n]" /> is a dimensionless array of pixel intensities, we keep the same words.
              </p>
              <p>
                The distinction dictates which math tool works: finite-energy pulses converge cleanly in the{' '}
                <strong>Fourier transform</strong>, while endless periodic waves need <strong>Fourier series</strong> or{' '}
                <strong>power spectral density (PSD)</strong>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'complex-phasors-euler',
      number: '1.1.2',
      title: 'Complex Phasors & Euler Identity',
      depth: 'concept',
      summary:
        'Why DSP uses imaginary numbers: turning messy trig identities into simple rotating arrows and explaining negative frequencies once and for all.',
      terms: ['Euler identity', 'phasor', 'complex exponential', 'negative frequency', 'analytic signal'],
      slides: [
        {
          id: 'dsp-1-1-2-primer',
          title: 'Why Signal Processing Loves Imaginary Numbers',
          subtitle: 'Replacing pages of trig identities with one rotating arrow',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Euler&apos;s Identity (The Master Key of DSP)
                </div>
                <MathFormula display tex="e^{j\theta} = \cos(\theta) + j\sin(\theta), \qquad j = \sqrt{-1}" />
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                  We write <strong>j</strong> (not <em>i</em>) because electrical engineers reserve <em>i</em> for
                  electric current. Here <MathFormula tex="\theta" /> is an angle in radians, <MathFormula tex="\cos\theta" />{' '}
                  is the horizontal (real) coordinate, and <MathFormula tex="\sin\theta" /> is the vertical (imaginary)
                  coordinate on a circle of radius 1.
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: 10,
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Multiplying by j = Rotate +90°
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                      Start at <code>1</code> (East). Multiply by <code>j</code> → <code>j</code> (North). Again →{' '}
                      <code>-1</code> (West). Again → <code>-j</code> (South). Again → <code>1</code> (East).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Phasor = Rotating Arrow A·e^(j(ωt+φ))
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                      Length <MathFormula tex="A" /> is amplitude, initial angle <MathFormula tex="\phi" /> is phase,
                      and speed <MathFormula tex="\omega = 2\pi f" /> is angular velocity.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Why Exponentials Beat Sines">
                  To shift a sine wave by <MathFormula tex="\tau" /> seconds, you wrestle with{' '}
                  <MathFormula tex="\sin(\omega t - \omega\tau)" /> trig expansion. To shift{' '}
                  <MathFormula tex="e^{j\omega t}" />, you just multiply by a constant:{' '}
                  <MathFormula tex="e^{j\omega(t-\tau)} = e^{-j\omega\tau} \cdot e^{j\omega t}" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Nothing in an audio cable is &ldquo;imaginary.&rdquo; We use complex numbers strictly as a 2D bookkeeping
                trick: a single complex number packs <strong>both amplitude and phase</strong> into one object.
              </p>
              <p>
                When you multiply two complex exponentials, their angles simply <strong>add</strong>. That turns phase
                shifts, time delays, differentiation, and frequency shifting into one-line algebra.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-1-2-diagram',
          title: 'The Rotating Unit Circle & Negative Frequencies',
          subtitle: 'Visualizing a real cosine as two counter-rotating arrows',
          tag: 'Diagram',
          visual: <ComplexPhasorSvg />,
          notes: (
            <>
              <p>
                Look at the unit circle on the left. As time <MathFormula tex="t" /> increases, the purple arrow{' '}
                <MathFormula tex="e^{j\omega t}" /> spins <strong>counter-clockwise</strong>. Its horizontal shadow is{' '}
                <MathFormula tex="\cos(\omega t)" /> and its vertical shadow is <MathFormula tex="\sin(\omega t)" />.
              </p>
              <p>
                On the right, we unroll that vertical shadow versus time—it traces a textbook sine wave.
              </p>
              <p>
                Now for the mystery that trips up almost every beginner: <strong>what is a negative frequency</strong>{' '}
                <MathFormula tex="e^{-j\omega t}" />? It is simply an arrow spinning <strong>clockwise</strong>! When
                you add a counter-clockwise arrow <MathFormula tex="e^{+j\omega t}" /> and a clockwise arrow{' '}
                <MathFormula tex="e^{-j\omega t}" />, their vertical (imaginary) parts are equal and opposite so they{' '}
                <em>cancel to zero</em>, leaving pure real <MathFormula tex="\cos(\omega t)" />.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-1-2-worked',
          title: 'Worked Check: Adding Two Phasors to Make a Real Signal',
          subtitle: 'Plug in ωt = π/3 (60°) and watch the imaginary parts cancel',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Euler Cosine Identity at θ = 60° (π/3)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Write the inverse Euler formula for cosine',
                  tex: '\\cos(\\theta) = \\frac{e^{j\\theta} + e^{-j\\theta}}{2}',
                  note: 'Here θ is the phase angle in radians; e^(+jθ) spins CCW and e^(-jθ) spins CW.',
                },
                {
                  label: 'Evaluate the CCW phasor at θ = π/3',
                  tex: 'e^{+j\\pi/3} = \\cos(60^\\circ) + j\\sin(60^\\circ) = 0.5 + j\\,0.866',
                  note: 'Horizontal shadow is +0.5, vertical shadow is +0.866.',
                },
                {
                  label: 'Evaluate the CW (negative-frequency) phasor',
                  tex: 'e^{-j\\pi/3} = \\cos(-60^\\circ) + j\\sin(-60^\\circ) = 0.5 - j\\,0.866',
                  note: 'Because cos is even and sin is odd, the vertical part flips sign.',
                },
                {
                  label: 'Average them: imaginary components cancel identically',
                  tex: '\\frac{(0.5 + j\\,0.866) + (0.5 - j\\,0.866)}{2} = \\frac{1.0 + j\\,0}{2} = 0.5 = \\cos(60^\\circ)',
                  note: 'Real signals always have conjugate-symmetric spectra: X(-f) = X*(f).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through this derivation once and negative frequencies stop feeling spooky forever. They are not
                &ldquo;time running backward&rdquo;—they are clockwise rotation canceling the imaginary part of
                counter-clockwise rotation.
              </p>
              <p>
                Because every real-world sensor outputs a real signal, its Fourier spectrum is always mirrored around{' '}
                <MathFormula tex="f = 0" />: magnitude is even (<MathFormula tex="|X(-f)| = |X(f)|" />) and phase is odd
                (<MathFormula tex="\angle X(-f) = -\angle X(f)" />). Software-defined radios (SDR) use{' '}
                <strong>I/Q (in-phase / quadrature)</strong> mixers to keep both real and imaginary parts, letting them
                distinguish <MathFormula tex="+f" /> from <MathFormula tex="-f" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dirac-kronecker-impulses',
      number: '1.1.3',
      title: 'Dirac & Kronecker Impulses and Sifting',
      depth: 'mechanism',
      summary:
        'The mathematical probe that lets us decompose any signal into weighted impulses—the foundation of convolution and sampling.',
      terms: ['Dirac delta', 'Kronecker delta', 'unit step', 'sifting property', 'impulse train'],
      slides: [
        {
          id: 'dsp-1-1-3-diagram',
          title: 'Two Impulses: Distribution vs. Array Entry',
          subtitle: 'Comparing continuous Dirac δ(t) and discrete Kronecker δ[n]',
          tag: 'Diagram',
          visual: <ImpulseSiftingSvg />,
          notes: (
            <>
              <p>
                Why do we need a weird spike of infinite height and zero width? Because an impulse is the sharpest
                possible &ldquo;tap&rdquo;—like striking a bell with a tiny hammer—to reveal how a system responds.
              </p>
              <p>
                On the <strong>left</strong>, the continuous Dirac delta <MathFormula tex="\delta(t)" /> is rigorously a{' '}
                <em>generalized function (distribution)</em>, defined as the limit of a rectangle of width{' '}
                <MathFormula tex="\varepsilon" /> and height <MathFormula tex="1/\varepsilon" /> so its total area stays{' '}
                <MathFormula tex="1" />. On plots we draw an upward arrow labeled with its area (weight).
              </p>
              <p>
                On the <strong>right</strong>, discrete time makes life effortless! The Kronecker delta{' '}
                <MathFormula tex="\delta[n]" /> is simply an ordinary array that is <code>1</code> at{' '}
                <MathFormula tex="n = 0" /> and <code>0</code> everywhere else.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-1-3-sifting',
          title: 'The Sifting Property: Picking Out a Single Value',
          subtitle: 'How impulses slice any signal into weighted copies',
          tag: 'Formal Theory',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 12,
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Continuous Sifting
                  </div>
                  <MathFormula display tex="\int_{-\infty}^{\infty} x(t)\,\delta(t - t_0)\,dt = x(t_0)" />
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
                    Because <MathFormula tex="\delta(t - t_0)" /> is zero everywhere except <MathFormula tex="t = t_0" />,
                    it evaluates <MathFormula tex="x" /> at <MathFormula tex="t_0" />. Note also scaling:{' '}
                    <MathFormula tex="\delta(a t) = \frac{1}{|a|}\delta(t)" />.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Discrete Sifting (Decomposition)
                  </div>
                  <MathFormula display tex="x[n] = \sum_{k=-\infty}^{\infty} x[k]\,\delta[n - k]" />
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
                    Every sequence <MathFormula tex="x[n]" /> is literally a sum of shifted unit samples{' '}
                    <MathFormula tex="\delta[n - k]" /> weighted by the numbers <MathFormula tex="x[k]" />.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Worked Example: Representing [3, -1, 4] Using Unit Samples
                  </div>
                  <MathFormula
                    display
                    tex="x[n] = 3\,\delta[n] - 1\,\delta[n - 1] + 4\,\delta[n - 2]"
                  />
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    Plug in <MathFormula tex="n = 0 \Rightarrow 3(1) - 0 + 0 = 3" />. Plug in{' '}
                    <MathFormula tex="n = 1 \Rightarrow 0 - 1(1) + 0 = -1" />. Plug in{' '}
                    <MathFormula tex="n = 2 \Rightarrow 0 - 0 + 4(1) = 4" />.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <MetricChart
                  title="Typical Signal Bandwidths & Sampling Rates (Log Scale)"
                  defaultScale="log"
                  items={[
                    { label: 'Human ECG (heart)', sublabel: '0.05–150 Hz', value: 500, displayValue: '500 Hz', tone: 'teal' },
                    { label: 'Narrowband Voice', sublabel: '300 Hz–3.4 kHz', value: 8000, displayValue: '8 kHz', tone: 'ok' },
                    { label: 'CD Audio', sublabel: '20 Hz–20 kHz', value: 44100, displayValue: '44.1 kHz', tone: 'accent' },
                    { label: 'Pro Studio Audio', sublabel: '20 Hz–40 kHz', value: 96000, displayValue: '96 kHz', tone: 'purple' },
                    { label: 'Direct RF SDR', sublabel: 'Sub-GHz band', value: 100000000, displayValue: '100 MHz', tone: 'warn' },
                  ]}
                  footnote="Sampling rates sit safely above twice the highest analog frequency of interest (Chapter 1.2)."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The discrete sifting equation <MathFormula tex="x[n] = \sum_k x[k]\delta[n-k]" /> is the single most
                important trick in Chapter 2: if you know how a linear, time-invariant system responds to one unit
                sample <MathFormula tex="\delta[n]" />, you automatically know its response to <em>every</em> possible
                input signal!
              </p>
              <p>
                And look ahead to the next topic: multiplying <MathFormula tex="x(t)" /> by a periodic comb of Dirac
                impulses (a <strong>Dirac comb</strong>) mathematically models the exact hardware switch inside an ADC.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-1-3-check',
          title: 'Quick Check: Signals, Phasors & Sifting',
          subtitle: 'Verify intuition before jumping into the Nyquist theorem',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <CheckQuestion
                prompt="A real-valued cosine x(t) = 4·cos(2π·50·t) is sampled at fs = 200 Hz. What is the discrete sequence x[n] for n = 0, 1, 2, 3?"
                options={[
                  { id: 'a', label: '[4, 0, -4, 0]', detail: 'Ω = 2π(50/200) = π/2 rad/sample' },
                  { id: 'b', label: '[0, 4, 0, -4]', detail: 'Sine phase instead of cosine' },
                  { id: 'c', label: '[4, 4, -4, -4]', detail: 'Square wave approximation' },
                  { id: 'd', label: '[4, -4, 4, -4]', detail: 'That corresponds to fs = 100 Hz (Nyquist)' },
                ]}
                correctId="a"
                explanation="With fs = 200 Hz, x[n] = 4·cos(πn/2). Evaluating at n = 0, 1, 2, 3 yields 4·cos(0)=4, 4·cos(π/2)=0, 4·cos(π)=-4, and 4·cos(3π/2)=0."
              />
              <CheckQuestion
                prompt="What is the value of the continuous integral ∫_{-∞}^{∞} (t² + 3) · δ(t - 2) dt?"
                options={[
                  { id: 'a', label: '3', detail: 'Evaluated at t = 0' },
                  { id: 'b', label: '7', detail: 'Evaluated at t = 2: 2² + 3 = 7' },
                  { id: 'c', label: '∞', detail: 'Confusing impulse height with area' },
                  { id: 'd', label: '5', detail: 'Linear rather than squared' },
                ]}
                correctId="b"
                explanation="By the sifting property, δ(t - t0) extracts the integrand evaluated at t = t0 = 2: 2² + 3 = 7."
              />
            </div>
          ),
          notes: (
            <p>
              Take a moment to solve both questions mentally before clicking. Notice how the sifting integral turns a
              calculus problem into simple substitution at <MathFormula tex="t = 2" />!
            </p>
          ),
        },
      ],
    },
  ],
};
