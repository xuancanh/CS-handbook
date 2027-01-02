import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  MathFormula,
} from '@/primitives';
import { FirIirSosQuantizationLab } from './labs/FirIirSosQuantizationLab';

function DfVsSosSvg() {
  return (
    <svg
      viewBox="0 0 780 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="High-order Direct Form filter polynomial vs cascaded Second-Order Sections SOS"
    >
      {/* Top: Direct Form */}
      <rect x="24" y="18" width="732" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="42" y="42" fontSize="11.5" fontWeight="700" fill="var(--danger)">Direct Form (Order 8 — Coupled High-Degree Polynomial)</text>
      <rect x="42" y="52" width="540" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="312" y="69" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1 + a₁z⁻¹ + a₂z⁻² + a₃z⁻³ + a₄z⁻⁴ + a₅z⁻⁵ + a₆z⁻⁶ + a₇z⁻⁷ + a₈z⁻⁸
      </text>
      <text x="600" y="69" fontSize="10.2" fill="var(--danger)" fontWeight="600">Tiny rounding → BOOM!</text>

      {/* Bottom: Cascaded SOS */}
      <rect x="24" y="110" width="732" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="42" y="134" fontSize="11.5" fontWeight="700" fill="var(--ok)">Cascaded Second-Order Sections (SOS — 4 Decoupled Biquads)</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={42 + i * 168} y={145} width="142" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x={113 + i * 168} y="165" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            Biquad {i + 1} (Order 2)
          </text>
          {i < 3 && (
            <line x1={184 + i * 168} y1="161" x2={208 + i * 168} y2="161" stroke="var(--ok)" strokeWidth="1.8" />
          )}
        </g>
      ))}
      <text x="720" y="165" textAnchor="middle" fontSize="10" fill="var(--ok)" fontWeight="700">Stable!</text>
    </svg>
  );
}

export const dsp07SosFixedPointTopic: Topic = {
  id: 'sos-fixed-point-and-limit-cycles',
  number: '7.2',
  title: 'SOS Pole Sensitivity, Limit Cycles & Q15/Q31 Math',
  summary:
    'Why high-order Direct Form IIR filters explode under finite precision, how cascaded Second-Order Sections (SOS) isolate poles, granular vs. overflow limit cycles, and production Q15/Q31 fixed-point C implementations.',
  status: 'ready',
  sections: [
    {
      id: 'direct-form-vs-sos-lab',
      number: '7.3',
      title: 'Direct Form vs. SOS Pole Sensitivity & Limit Cycles',
      depth: 'internals',
      summary:
        'See visually why rounding a single coefficient ruins a Direct Form polynomial, test it live in the z-plane lab, and learn to stop granular and overflow limit cycles.',
      terms: ['SOS', 'Biquad', 'Pole Sensitivity', 'DF2T', 'Limit Cycle', 'Saturation Arithmetic'],
      slides: [
        {
          id: 'df-vs-sos-topology',
          title: 'Why You Should NEVER Ship High-Order Direct Form IIR',
          subtitle: 'Factoring order-2K polynomials into decoupled biquad pairs',
          tag: 'Architecture',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DfVsSosSvg />
              <div className="panel-box">
                <div className="panel-box-title">Wilkinson Polynomial Sensitivity Intuition</div>
                <MathFormula display tex="\frac{\partial p_i}{\partial a_k} = \frac{-p_i^{N-k}}{\prod_{j \ne i}(p_i - p_j)}" />
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem', lineHeight: 1.55 }}>
                  Variables: <strong>p_i</strong> = pole locations, <strong>a_k</strong> = denominator coefficients.
                  In a narrowband low-pass filter, all poles cluster tightly near <code>z = +1</code>, making the
                  denominator <code>(p_i - p_j)</code> tiny—so quantization error amplifies catastrophically!
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A shocking number of production bugs start with a developer copying <code>b, a = butter(8, 0.05)</code>{' '}
                straight into C or WebAudio. Even in <strong>32-bit float</strong>, an 8th-order low-pass at low cutoff
                can drift outside the unit circle or warp its stopband by 20 dB.
              </p>
              <p>
                Factoring the filter into <strong>Second-Order Sections (biquads)</strong> keeps every polynomial quadratic
                (2 poles). Each pair of poles can only perturb its own neighbor—never the other 6 poles. Always use{' '}
                <code>output='sos'</code> in SciPy/MATLAB!
              </p>
            </>
          ),
        },
        {
          id: 'sos-interactive-lab',
          title: 'Interactive Lab: Watch Direct Form Poles Escape |z| = 1',
          subtitle: 'Step coefficient precision down from Float64 to Q8 and inspect z-plane stability',
          tag: 'Interactive Lab',
          visual: <FirIirSosQuantizationLab />,
          notes: (
            <>
              <p>
                Click through the precision buttons: <strong>Float64 → Q31 → Q15 → Q11 → Q9 → Q8</strong>.
                Watch the red crosses (Direct Form poles) fan wildly outward until they cross the dashed unit circle{' '}
                <code>|z| = 1</code>, turning the banner red (<strong>UNSTABLE!</strong>) while the green dots (SOS)
                remain comfortably inside the circle!
              </p>
              <p>
                Use the Q15 inspector at the bottom to build intuition for signed 16-bit fractional arithmetic: notice
                that <code>+1.0</code> cannot be represented exactly in Q15—the maximum value is{' '}
                <code>32767 / 32768 = +0.999969</code> (<code>0x7FFF</code>).
              </p>
            </>
          ),
        },
        {
          id: 'limit-cycles-triage',
          title: 'Limit Cycles: Zero-Input Oscillations Inside Recursive Filters',
          subtitle: 'Granular rounding buzz vs. catastrophic overflow wrap-around',
          tag: 'Internals',
          visual: (
            <div className="lab-grid-2">
              <Callout kind="pitfall" title="Granular Limit Cycles (Rounding)">
                When input drops to silence (<code>x[n] = 0</code>), rounding inside the feedback loop can trap the filter
                state in a tiny repeating pattern (e.g., <code>+1, -1, +1, -1 LSB</code>), producing an audible faint tone.
                <strong>Fix:</strong> Magnitude truncation toward zero, 64-bit/double accumulators, or tiny TPDF dither.
              </Callout>
              <Callout kind="pitfall" title="Overflow Limit Cycles (Wrap-Around)">
                In two&apos;s complement integer math, adding +0.1 to +0.95 wraps to <strong>-0.95</strong>! A recursive
                biquad can latch into a full-scale square-wave shriek forever even after input stops.{' '}
                <strong>Fix:</strong> Always enable hardware <strong>saturating arithmetic</strong> (clip to [-1, +1))
                and scale each SOS section by L∞ norm.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Even in IEEE-754 floating point, there is a cousin of the granular limit cycle: <strong>denormal (subnormal)
                numbers</strong>! When an IIR reverb tail decays toward 10⁻³⁸ on x86 CPUs without FTZ/DAZ enabled, CPU
                latency spikes 20–100×, causing real-time audio glitches. Production audio threads always set{' '}
                <code>_MM_SET_FLUSH_ZERO_MODE</code> and <code>_MM_SET_DENORMALS_ZERO_MODE</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'q15-q31-fixed-point',
      number: '7.4',
      title: 'Q15/Q31 Fixed-Point Arithmetic & Production C Code',
      depth: 'internals',
      summary:
        'Bit-level anatomy of Q15 signed fractional numbers, guard bits in multiply-accumulate (MAC) loops, rounding vs. truncation, and a clean C implementation of a saturating Q15 biquad.',
      terms: ['Q15', 'Q31', 'MAC', 'Guard Bits', 'Saturation', 'CMSIS-DSP'],
      slides: [
        {
          id: 'q15-bitfield',
          title: 'Bit-Level Anatomy of Signed Q15 (16-Bit Fractional Format)',
          subtitle: 'One sign bit, 15 fractional bits — implicit binary point after bit 15',
          tag: 'Bit Layout',
          visual: (
            <BitField
              title="Signed Q1.15 (Q15) Fixed-Point Word"
              wordWidthLabel="16-bit signed integer (int16_t)"
              segments={[
                {
                  id: 'sign',
                  bits: '15',
                  name: 'Sign (S)',
                  value: '-2⁰',
                  widthWeight: 1.5,
                  tone: 'danger',
                  description: 'Two\'s complement sign bit contributing -1.0 when set.',
                  hardwareEffect: 'Representable range is [-1.0, +1.0 - 2⁻¹⁵]. Asymmetric: -1.0 is valid, +1.0 is not!',
                },
                {
                  id: 'msb-frac',
                  bits: '14:8',
                  name: 'Upper Fraction (2⁻¹..2⁻⁷)',
                  value: '7 bits',
                  widthWeight: 4,
                  tone: 'accent',
                  description: 'Coarse fractional precision from 0.5 down to 0.0078125.',
                  hardwareEffect: 'Dynamic range of Q15 is ~90 dB (6.02 × 15 ≈ 90.3 dB SNR ceiling).',
                },
                {
                  id: 'lsb-frac',
                  bits: '7:0',
                  name: 'Lower Fraction (2⁻⁸..2⁻¹⁵)',
                  value: '8 bits',
                  widthWeight: 4.5,
                  tone: 'teal',
                  description: 'Fine precision down to 1 LSB = 2⁻¹⁵ ≈ 3.05 × 10⁻⁵.',
                  hardwareEffect: 'Multiplying Q15 × Q15 yields Q2.30 inside a 32-bit accumulator; shift right by 15 with rounding to return to Q15.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why do microcontrollers (ARM Cortex-M4, hearing aids, Bluetooth earbuds) still love <strong>Q15</strong> and{' '}
                <strong>Q31</strong>? Because fixed-point MAC units execute in a single cycle at a fraction of the silicon
                area and milliwatt budget of an FPU.
              </p>
              <p>
                The single most common Q15 bug is multiplying <code>-1.0 × -1.0</code> (<code>0x8000 × 0x8000</code>):
                the result is <code>+1.0</code>, which overflows signed Q15 and wraps around to <code>-1.0</code> unless
                you saturate to <code>0x7FFF</code>! Also remember biquad coefficient <code>a₁</code> can lie in{' '}
                <code>(-2, +2)</code>, so production code stores biquad coefficients in <strong>Q14</strong> (or right-shifts
                by 1 before storing in Q15, then left-shifts after accumulation).
              </p>
            </>
          ),
        },
        {
          id: 'q15-biquad-code',
          title: 'Production C: Saturating Q15 Biquad (DF2T / Q14 Coeffs)',
          subtitle: '32-bit accumulator with rounding, guard bits, and saturation',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Q15 Biquad with Q14 Coefficients (ARM / Embedded Style)"
              filename="biquad_q15.c"
              language="c"
              code={`#include <stdint.h>

typedef struct {
    int16_t b0, b1, b2, a1, a2; // Q14 coeffs (allows [-2, +2))
    int32_t s1, s2;             // Q29 state (guard headroom)
} BiquadQ15;

static inline int16_t sat_q15(int32_t x) {
    if (x > 32767)  return 32767;
    if (x < -32768) return -32768;
    return (int16_t)x;
}

int16_t biquad_step(BiquadQ15 *f, int16_t x) {
    int64_t acc = (int64_t)f->b0 * x + f->s1;
    int32_t y32 = (int32_t)((acc + (1 << 13)) >> 14); // round Q29 -> Q15
    int16_t y   = sat_q15(y32);
    f->s1 = (int32_t)((int64_t)f->b1 * x - (int64_t)f->a1 * y + f->s2);
    f->s2 = (int32_t)((int64_t)f->b2 * x - (int64_t)f->a2 * y);
    return y;
}`}
              steps={[
                {
                  title: 'Why Q14 coefficients?',
                  lines: [3, 6],
                  explanation: 'A stable biquad can have |a1| up to 2.0 (e.g., 2r cos θ). Q15 saturates at ±1.0, so Q14 gives range [-2.0, +2.0). States s1, s2 keep full Q29 precision.',
                },
                {
                  title: 'Round-to-nearest + saturate',
                  lines: [14, 17],
                  explanation: 'Uses 64-bit accumulator to prevent intermediate overflow, adds 0.5 LSB (1 << 13) before shifting right 14 bits to avoid truncation DC bias, then saturates to [-32768, 32767].',
                },
                {
                  title: 'Transposed Direct Form II update',
                  lines: [18, 20],
                  explanation: 'DF2T places the adder before the state registers, keeping internal dynamic range well-behaved across low-frequency audio biquads.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle numerical hygiene here: <strong>half-LSB bias rounding</strong> (<code>+ (1 &lt;&lt; 13)</code>)
                prevents negative DC drift that naive C arithmetic right-shift introduces (flooring negative numbers toward
                -∞).
              </p>
              <p>
                On Cortex-M4/M7/M33 cores, ARM&apos;s <code>CMSIS-DSP</code> library (<code>arm_biquad_cascade_df1_q31</code> /{' '}
                <code>q15</code>) compiles these patterns down to single-cycle <code>SMLAD</code> dual-MAC instructions
                plus hardware <code>SSAT</code> saturation.
              </p>
            </>
          ),
        },
        {
          id: 'fixed-point-check',
          title: 'Concept Check: Fixed-Point Biquad Overflow',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You are implementing a resonant 2nd-order IIR biquad in Q15 fixed-point. Why can you NOT store the denominator coefficient a₁ directly as a raw Q15 integer?"
              options={[
                { id: 'a', label: 'a₁ is always negative and Q15 is unsigned.' },
                { id: 'b', label: 'Multiplying two Q15 numbers produces a 24-bit result.' },
                { id: 'c', label: 'The denominator polynomial needs a₁ up to magnitude 2.0 (for conjugate poles near z = ±1), exceeding Q15 range [-1, +1).' },
                { id: 'd', label: 'Direct Form II Transposed does not allow feedback coefficients.' },
              ]}
              correctId="c"
              explanation="For a conjugate pole pair r·e^(±jθ) with |r| < 1, the denominator is 1 - 2r·cos(θ)z⁻¹ + r²z⁻². Since a₁ = -2r·cos(θ) ranges over (-2, +2), raw Q15 ([-1, +1)) clips it! Store coefficients in Q14 (or use post-shift scaling as in CMSIS-DSP)."
            />
          ),
          notes: (
            <p>
              Forgetting the factor-of-2 headroom on <code>a₁</code> (and <code>b₁</code> for low-pass numerators{' '}
              <code>1 + 2z⁻¹ + z⁻²</code>) is one of the fastest ways to silently corrupt a fixed-point filter port.
            </p>
          ),
        },
      ],
    },
  ],
};
