import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
} from '@/primitives';
import { PolyphaseCicResamplerLab } from './labs/PolyphaseCicResamplerLab';

function SdrDdcSvg() {
  const blocks = [
    { x: 24, w: 96, title: 'RF ADC', sub: '100 MSPS', color: 'accent' },
    { x: 146, w: 108, title: 'NCO + Mixer', sub: 'e^(-j2πf₀n)', color: 'purple' },
    { x: 280, w: 112, title: 'CIC (↓R=16)', sub: '0 multipliers!', color: 'ok' },
    { x: 418, w: 116, title: 'Comp + HB', sub: '↓2 flat passband', color: 'teal' },
    { x: 560, w: 108, title: 'Channel FIR', sub: '↓2 sharp mask', color: 'warn' },
    { x: 694, w: 66, title: 'IQ Out', sub: '1.56 MSPS', color: 'accent' },
  ];
  return (
    <svg
      viewBox="0 0 780 140"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="SDR digital down-converter pipeline from RF ADC through NCO mixer, CIC decimator, compensation halfband, and channel FIR"
    >
      <defs>
        <marker id="ddcArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      {blocks.map((b, i) => (
        <g key={b.title}>
          <rect
            x={b.x}
            y="34"
            width={b.w}
            height="62"
            rx="8"
            fill={`var(--${b.color}-soft)`}
            stroke={`var(--${b.color})`}
            strokeWidth="1.5"
          />
          <text x={b.x + b.w / 2} y="60" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={`var(--${b.color})`}>
            {b.title}
          </text>
          <text x={b.x + b.w / 2} y="79" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {b.sub}
          </text>
          {i < blocks.length - 1 && (
            <line
              x1={b.x + b.w + 2}
              y1="65"
              x2={blocks[i + 1].x - 4}
              y2="65"
              stroke="var(--text-muted)"
              strokeWidth="1.6"
              markerEnd="url(#ddcArr)"
            />
          )}
        </g>
      ))}
      <text x="390" y="122" textAnchor="middle" fontSize="10.8" fill="var(--text-secondary)">
        Staging decimation (16 × 2 × 2 = 64×) lets the multiplier-free CIC chew down the blazing 100 MSPS rate first.
      </text>
    </svg>
  );
}

export const dsp08CicFarrowAndDdcTopic: Topic = {
  id: 'cic-farrow-and-ddc',
  number: '8.2',
  title: 'CIC Filters, Farrow Resampling & SDR Down-Converters',
  summary:
    'Multiplier-free Hogenauer CIC decimators (bit growth, wrap-around magic, droop compensation), arbitrary fractional-rate Farrow polynomial and windowed-sinc resamplers, and staged SDR Digital Down-Converter (DDC) pipelines.',
  status: 'ready',
  sections: [
    {
      id: 'cic-hogenauer-filters',
      number: '8.3',
      title: 'CIC (Hogenauer) Filters, Bit Growth & Droop Compensation',
      depth: 'internals',
      summary:
        'How a cascade of pure adders and delay registers implements a moving-average decimator with zero multipliers—plus exact Hogenauer register bit growth and interactive lab.',
      terms: ['CIC Filter', 'Hogenauer', 'Integrator', 'Comb', 'Bit Growth', 'Droop Compensation'],
      slides: [
        {
          id: 'cic-structure-and-math',
          title: 'Multiplier-Free Decimation: The Hogenauer CIC Filter',
          subtitle: 'Only adders, subtractors, and registers — ideal for FPGAs & ASICs at GSPS rates',
          tag: 'Internals',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">CIC Transfer Function (N Stages, Rate R, Differential Delay M)</div>
                <MathFormula display tex="H(z) = \left(\frac{1 - z^{-RM}}{1 - z^{-1}}\right)^N = \underbrace{\left(\frac{1}{1 - z^{-1}}\right)^N}_{\text{N integrators @ } f_s} \cdot \underbrace{\left(1 - z^{-RM}\right)^N}_{\text{N combs @ } f_s / R \text{ via Noble!}}" />
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.85rem', lineHeight: 1.55 }}>
                  Variables: <strong>R</strong> = decimation ratio, <strong>N</strong> = number of cascaded stages,{' '}
                  <strong>M</strong> = differential delay (usually 1 or 2). Magnitude follows a steep{' '}
                  <code>|sinc(ωR/2) / sinc(ω/2)|^N</code> shape placing deep nulls dead-center on every alias band!
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Exact Hogenauer Bit Growth (Worked Example: B_in = 16, R = 16, N = 3, M = 1)</div>
                  <MathFormula display tex="B_{\text{out}} = B_{\text{in}} + \lceil N \cdot \log_2(R \cdot M) \rceil = 16 + \lceil 3 \cdot \log_2(16) \rceil = 16 + 12 = 28 \text{ bits}" />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    <strong>Two&apos;s complement magic:</strong> Integrators intentionally overflow and wrap around modulo{' '}
                    <code>2^(B_out)</code>! As long as registers hold at least <code>B_out</code> bits, the comb
                    subtractors cancel the wrap-around identically and yield the exact bit-true result.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A single-stage boxcar moving average of length <code>R</code> sums the last <code>R</code> samples. You
                could compute that with <code>R</code> additions per output—or use a running integrator minus a delayed
                copy (comb), costing only <strong>2 additions regardless of whether R = 4 or R = 4,096</strong>!
              </p>
              <p>
                Notice the one catch: the CIC&apos;s <code>sinc^N</code> passband droops gently near the band edge, so a
                small inverse-sinc <strong>compensation FIR</strong> (usually 7–15 taps at the low rate) follows the CIC
                to flatten the passband to ±0.1 dB.
              </p>
            </>
          ),
        },
        {
          id: 'cic-farrow-lab-slide',
          title: 'Interactive Lab: CIC Droop, Polyphase Savings & Farrow Cubic',
          subtitle: 'Adjust R, N, FIR taps, and fractional delay offset μ live',
          tag: 'Interactive Lab',
          visual: <PolyphaseCicResamplerLab />,
          notes: (
            <>
              <p>
                Try raising <strong>N</strong> from 1 to 5 in the CIC panel: watch the red-shaded alias rejection plunge
                dramatically deeper while passband droop increases slightly (which a short compensation FIR fixes).
              </p>
              <p>
                Then drag the <strong>μ slider</strong> in the Farrow panel on the right: compare the red linear
                interpolator dot against the green cubic Lagrange dot against the dashed true sine curve!
              </p>
            </>
          ),
        },
        {
          id: 'cic-check-1',
          title: 'Concept Check: CIC Bit Growth',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You design a 4-stage (N = 4) CIC decimator with R = 32 and M = 1 taking 12-bit signed ADC samples. What is the minimum register bit width required to avoid destructive overflow?"
              options={[
                { id: 'a', label: '16 bits (add 1 bit per stage).' },
                { id: 'b', label: '20 bits (12 + log2(32) + 3).' },
                { id: 'c', label: '48 bits (4 × 12).' },
                { id: 'd', label: '32 bits (12 + 4 × log2(32) = 12 + 20).' },
              ]}
              correctId="d"
              explanation="Hogenauer's formula gives B_out = B_in + ceil(N · log2(R · M)) = 12 + 4 × 5 = 32 bits. With 32-bit two's complement arithmetic, integrator wrap-around cancels cleanly in the comb stage."
            />
          ),
          notes: (
            <p>
              Note that in ASIC/FPGA layouts, Hogenauer also showed you can <em>prune</em> LSBs between stages using
              worst-case quantization noise variance analysis, saving area while keeping output SNR intact.
            </p>
          ),
        },
      ],
    },
    {
      id: 'farrow-and-sdr-ddc',
      number: '8.4',
      title: 'Fractional Farrow Resampling & SDR Digital Down-Converters',
      depth: 'sota',
      summary:
        'Handling irrational sample-rate ratios and live clock drift with polynomial Farrow structures, windowed-sinc resamplers, and staged RF SDR down-conversion.',
      terms: ['Farrow Structure', 'Lagrange Interpolation', 'Windowed Sinc', 'Clock Drift', 'SDR DDC', 'NCO'],
      slides: [
        {
          id: 'farrow-and-sinc',
          title: 'Arbitrary Fractional Ratios: Farrow Structure vs. Windowed Sinc',
          subtitle: 'When L/M is irrational (e.g., 44.1 kHz ↔ 48 kHz + live USB oscillator drift)',
          tag: 'SOTA Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  FARROW POLYNOMIAL EVALUATION (HORNER&apos;S RULE IN μ ∈ [0, 1))
                </div>
                <MathFormula display tex="y(n + \mu) = \sum_{p=0}^{P} \mu^p \cdot y_p[n] = \big(\dots (y_P[n]\mu + y_{P-1}[n])\mu + \dots + y_1[n]\big)\mu + y_0[n]" />
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem', lineHeight: 1.55 }}>
                  Variables: <strong>μ</strong> = fractional delay (updates dynamically every sample!),{' '}
                  <strong>y_p[n]</strong> = fixed FIR sub-filters computing polynomial coefficients of order P (typically cubic P = 3).
                  Changing sample rate on the fly takes zero coefficient table reloads!
                </p>
              </div>
              <div className="lab-grid-2">
                <Callout kind="production" title="Audio Quality: Windowed-Sinc (SoX / libsamplerate)">
                  For high-fidelity audio (44.1 ↔ 48 kHz, 120–145 dB SNR), use a high-oversampling Kaiser-windowed sinc
                  polyphase table (e.g., 512–2048 phases) with linear interpolation between adjacent phases.
                </Callout>
                <Callout kind="production" title="Wireless Sync: Cubic Farrow Loop">
                  Inside software-defined radios and Bluetooth/5G modems, a timing-recovery loop (Gardner / Mueller-Müller)
                  continuously nudges <code>μ</code> by parts-per-million to track crystal clock drift between transmitter
                  and receiver.
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Rational <code>48000 / 44100 = 160 / 147</code> works cleanly with a 160-phase polyphase table when both
                clocks share one quartz crystal. The moment two devices have <em>separate</em> crystals (your USB mic and
                your laptop speaker), the real ratio is something like <code>1.08846392...</code> drifting slowly with
                temperature! A <strong>Farrow resampler</strong> handles continuous time-varying <code>μ</code> effortlessly.
              </p>
            </>
          ),
        },
        {
          id: 'sdr-ddc-pipeline',
          title: 'Putting It All Together: SDR Digital Down-Converter (DDC)',
          subtitle: 'How real radios pull a narrow voice/LTE channel out of a 100 MSPS RF stream',
          tag: 'Architecture',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SdrDdcSvg />
              <Callout kind="pitfall" title="Production Triage: Halfband vs. Single-Stage FIR">
                Never decimate by 64× in a single giant FIR—you&apos;d need thousands of taps to get a steep transition
                width! Staging <code>CIC(↓16) → Comp+HB(↓2) → Channel FIR(↓2)</code> shrinks total silicon area and
                CPU cost by <strong>15–40×</strong> because each stage relaxes the transition band of the previous one.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the DDC chain inside every cellular base station and RTL-SDR / USRP radio:
              </p>
              <ol>
                <li><strong>NCO + Complex Mixer</strong> multiplies the digitized RF signal by <code>e^(-j 2π f₀ n / fs)</code>, sliding the target channel down to 0 Hz (complex IQ baseband).</li>
                <li><strong>CIC Decimator (↓16)</strong> sheds 94% of the sample rate using zero multipliers!</li>
                <li><strong>Compensation + Halfband FIR (↓2)</strong> flattens the CIC passband droop; a halfband FIR has <em>nearly half its taps equal to zero</em>!</li>
                <li><strong>Channel Shaping FIR (↓2)</strong> cuts the razor-sharp adjacent-channel mask at a relaxed 3.125 MSPS rate.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'ddc-check-2',
          title: 'Concept Check: Choosing a Fractional Resampler',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You are building a timing-recovery loop inside an SDR receiver where the fractional sample delay μ varies continuously by ±30 ppm due to crystal clock drift. Why is a Farrow filter preferred over a fixed L/M polyphase filter?"
              options={[
                { id: 'a', label: 'Farrow filters require no input samples to operate.' },
                { id: 'b', label: 'Farrow eliminates the need for any anti-aliasing in RF front-ends.' },
                { id: 'c', label: 'Farrow evaluates an exact continuous delay μ on the fly with fixed FIR taps and no giant phase lookup table.' },
                { id: 'd', label: 'Polyphase filters cannot output complex IQ numbers.' },
              ]}
              correctId="c"
              explanation="With a Farrow structure, the FIR coefficients stay completely fixed in hardware while μ simply feeds a tiny Horner polynomial multiplier—supporting smooth, continuous, time-varying fractional delays for tracking clock drift."
            />
          ),
          notes: (
            <p>
              Chapter 8 completes the deterministic filter/rate toolbox. In Chapter 9 we cross into{' '}
              <strong>statistical DSP</strong>—analyzing random noise, estimating power spectra, and designing adaptive
              filters that learn an unknown room echo automatically!
            </p>
          ),
        },
      ],
    },
  ],
};
