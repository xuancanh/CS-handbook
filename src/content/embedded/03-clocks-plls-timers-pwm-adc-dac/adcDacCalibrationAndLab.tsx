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
import { PllPwmSarAdcLab } from './labs/PllPwmSarAdcLab';

const ADC_VOCAB: Array<{ term: string; def: string }> = [
  { term: 'Nyquist / Aliasing', def: 'Sample at f_s > 2·f_max or higher frequencies fold back into baseband as phantom tones.' },
  { term: 'Quantization & LSB', def: 'Rounding continuous voltage to 2^N steps. 1 LSB = V_ref / 2^N (0.806 mV at 12-bit, 3.3 V).' },
  { term: 'SNR / ENOB', def: 'Signal-to-Noise Ratio (dB) and Effective Number of Bits: real-world precision after noise & distortion.' },
  { term: 'INL / DNL', def: 'Integral & Differential Non-Linearity: bow error vs. step-width error (DNL < −1 LSB causes missing codes).' },
  { term: 'SAR', def: 'Successive Approximation Register: binary-search ADC balancing MHz speed with microamp power.' },
  { term: 'ΔΣ (Sigma-Delta)', def: 'Oversampling 1-bit modulator + noise shaping + digital filter achieving 16–24 bit precision.' },
  { term: 'OSR', def: 'Oversampling Ratio = f_s / (2·BW). Every 4× OSR buys +1 bit (+6.02 dB) of SNR.' },
  { term: 'Noise Shaping', def: 'ΔΣ feedback loop pushes quantization noise up to high frequencies where a digital filter strips it out.' },
  { term: 'C_sh / R_sw', def: 'Internal sample-and-hold capacitor (~5 pF) charged through mux switch resistance (~1 kΩ) during sampling.' },
];

const VREFINT_CAL_CODE = `#include <stdint.h>

/* Factory-calibrated values stored in read-only system ROM */
#define VREFINT_CAL_ADDR   ((const uint16_t *)0x1FFF7A2AU)
#define VREFINT_CAL_VDDA   3.300f   /* Measured at 3.3 V, 30 °C in fab */

float adc_read_calibrated_volts(uint16_t raw_vrefint, uint16_t raw_ch,
                                float offset_lsb, float gain_corr) {
    /* 1. Measure actual V_DDA using the internal 1.21 V bandgap */
    const uint16_t vref_cal = *VREFINT_CAL_ADDR;
    float vdda_actual = VREFINT_CAL_VDDA * ((float)vref_cal / (float)raw_vrefint);

    /* 2. Apply two-point factory/EOL offset & gain trim */
    float corrected_lsb = ((float)raw_ch - offset_lsb) * gain_corr;
    if (corrected_lsb < 0.0f)    corrected_lsb = 0.0f;
    if (corrected_lsb > 4095.0f) corrected_lsb = 4095.0f;

    /* 3. Scale against true V_DDA instead of a hardcoded 3.3 V */
    return (corrected_lsb / 4095.0f) * vdda_actual;
}`;

export const adcDacCalibrationAndLabTopic: Topic = {
  id: 'adc-dac-calibration-and-lab',
  number: '3.2',
  title: 'ADC, DAC, Calibration & Mixed-Signal Lab',
  summary:
    'How SAR and Sigma-Delta converters digitize real-world signals, sizing RC sampling time for high-impedance sensors, compensating battery sag with VREFINT, and exploring everything in an interactive lab.',
  status: 'ready',
  sections: [
    /* ================================================================
       SECTION 3.2.1 — SAR vs. Sigma-Delta (ΔΣ) ADCs
       ================================================================ */
    {
      id: 'sar-vs-sigma-delta-adcs',
      number: '3.2.1',
      title: 'SAR vs. Sigma-Delta (ΔΣ) ADCs',
      depth: 'concept',
      summary:
        'Turning continuous analog voltages into binary codes: vocabulary primer, side-by-side architectures, a hand-worked 6-bit SAR binary search, and choosing between SAR and ΔΣ.',
      terms: [
        'Nyquist',
        'Aliasing',
        'Quantization',
        'LSB',
        'SNR',
        'ENOB',
        'INL',
        'DNL',
        'SAR',
        'Sigma-Delta',
        'OSR',
        'Noise Shaping',
      ],
      slides: [
        {
          id: 'adc-s1-motivation',
          title: 'Digitizing Continuous Voltage Without Losing Fidelity',
          subtitle: 'The mixed-signal problem and your complete ADC vocabulary primer',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Every ADC conversion makes two irreversible decisions: when to freeze time (sampling + Nyquist) and how finely to round voltage (quantization + LSB).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Why ADCs Are Harder Than They Look</div>
                  <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55, color: 'var(--text)' }}>
                    Real sensors speak in millivolts buried under motor switching noise, battery sag, and high source resistance. Your code simply reads a 12-bit integer from <code>ADC1-&gt;DR</code> — so understanding what happens inside silicon separates accurate instrumentation from mysterious ±4 °C jitter.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">On-Canvas Mixed-Signal Vocabulary Primer</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem 1rem' }}>
                    {ADC_VOCAB.map((item) => (
                      <div key={item.term} style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.42 }}>
                        <strong className="mono" style={{ color: 'var(--accent)' }}>{item.term}:</strong>{' '}
                        <span style={{ color: 'var(--text-secondary)' }}>{item.def}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the problem splits into time and amplitude. In <strong>time</strong>, if you sample a 12 kHz vibration tone at 10 kHz without an analog anti-alias filter, it folds down and masquerades as a fake 2 kHz signal — once aliased, no digital filter can ever undo it.
              </p>
              <p>
                In <strong>amplitude</strong>, even a mathematically perfect 12-bit ADC rounds every sample to the nearest <code>0.806 mV</code> bucket (LSB), creating unavoidable quantization noise. Everything else — <code>INL</code>, <code>DNL</code>, <code>R_src</code> droop, and <code>V_DDA</code> sag — degrades precision further from there.
              </p>
            </div>
          ),
        },
        {
          id: 'adc-s2-arch-svg',
          title: 'Side-by-Side Architecture: SAR vs. Sigma-Delta (ΔΣ)',
          subtitle: 'Fast binary-search snapshot vs. oversampling noise-shaped integrator',
          tag: 'Architecture',
          takeaway:
            'SAR converts one frozen snapshot in N clock steps (great for multiplexed, fast control loops); ΔΣ trades high oversampling clock rate for extreme 16–24 bit linearity.',
          visual: (
            <div className="panel-box" style={{ padding: '0.8rem' }}>
              <svg viewBox="0 0 860 270" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Side-by-side SAR and Sigma-Delta ADC block diagrams">
                <defs>
                  <marker id="adc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
                  </marker>
                </defs>

                {/* Left panel: SAR */}
                <rect x="10" y="10" width="410" height="250" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
                <text x="215" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--accent)">SAR ADC (Binary Search · 100 kS/s – 5 MS/s)</text>

                <text x="24" y="99" fontSize="10" fontWeight="700" fill="var(--text)">V_in</text>
                <line x1="50" y1="95" x2="72" y2="95" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#adc-arr)" />

                <rect x="74" y="68" width="90" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
                <text x="119" y="91" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">S&amp;H Switch</text>
                <text x="119" y="107" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">R_sw + C_sh</text>

                <line x1="164" y1="95" x2="196" y2="95" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#adc-arr)" />

                {/* Comparator */}
                <polygon points="198,66 276,104 198,142" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                <text x="226" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">CMP</text>
                <text x="208" y="90" fontSize="11" fontWeight="700" fill="var(--text)">+</text>
                <text x="208" y="122" fontSize="11" fontWeight="700" fill="var(--text)">−</text>

                {/* SAR Logic */}
                <line x1="276" y1="104" x2="298" y2="104" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#adc-arr)" />
                <rect x="300" y="72" width="104" height="64" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
                <text x="352" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">SAR Logic</text>
                <text x="352" y="112" textAnchor="middle" fontSize="9" fill="var(--text)">Test MSB → LSB</text>
                <text x="352" y="126" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">1 bit / cycle</text>

                {/* Feedback to Capacitive DAC */}
                <path d="M 352 136 L 352 184 L 288 184" fill="none" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#adc-arr)" />
                <rect x="148" y="158" width="138" height="52" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
                <text x="217" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Capacitive DAC</text>
                <text x="217" y="196" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Outputs V_trial</text>
                <path d="M 180 158 L 180 120 L 196 120" fill="none" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#adc-arr)" />

                <text x="215" y="236" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
                  Output: N-bit code in N cycles · Zero pipeline latency!
                </text>

                {/* Right panel: Sigma-Delta */}
                <rect x="440" y="10" width="410" height="250" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
                <text x="645" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--teal)">ΔΣ ADC (Oversampling · 16–24 bit Precision)</text>

                <text x="454" y="99" fontSize="10" fontWeight="700" fill="var(--text)">V_in</text>
                <line x1="480" y1="95" x2="498" y2="95" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#adc-arr)" />

                {/* Sum node */}
                <circle cx="513" cy="95" r="14" fill="var(--bg-elevated)" stroke="var(--text-muted)" strokeWidth="1.5" />
                <text x="513" y="99" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Σ</text>
                <text x="502" y="122" fontSize="10" fontWeight="700" fill="var(--danger)">−</text>

                {/* Integrator */}
                <line x1="527" y1="95" x2="548" y2="95" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#adc-arr)" />
                <rect x="550" y="68" width="84" height="54" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
                <text x="592" y="91" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">Integrator</text>
                <text x="592" y="107" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">∫ (V_in − fb)</text>

                {/* 1-bit quantizer */}
                <line x1="634" y1="95" x2="650" y2="95" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#adc-arr)" />
                <rect x="652" y="68" width="84" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                <text x="694" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">1-Bit ADC</text>
                <text x="694" y="107" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">f_mod ≫ f_s</text>

                {/* Digital Decimation Filter */}
                <line x1="736" y1="95" x2="752" y2="95" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#adc-arr)" />
                <rect x="754" y="62" width="84" height="66" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="796" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Digital</text>
                <text x="796" y="99" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Sinc + FIR</text>
                <text x="796" y="116" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Decimate ÷OSR</text>

                {/* 1-bit DAC feedback */}
                <path d="M 740 95 L 740 184 L 680 184" fill="none" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#adc-arr)" />
                <rect x="556" y="160" width="122" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
                <text x="617" y="182" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">1-Bit Feedback DAC</text>
                <text x="617" y="197" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">0 V or V_ref (linear!)</text>
                <path d="M 556 184 L 513 184 L 513 111" fill="none" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#adc-arr)" />

                <text x="645" y="236" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
                  Output: High-res pulse density averaged → multi-cycle latency
                </text>
              </svg>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of a <strong>SAR ADC</strong> like a balance scale with binary weights (1/2, 1/4, 1/8…). You lock the unknown voltage on the sample-and-hold capacitor, drop the biggest weight on the other pan, and ask “still heavier?” One yes/no comparison per bit gives you an exact answer with zero pipeline delay — perfect for scanning 16 muxed motor currents in microseconds.
              </p>
              <p>
                A <strong>Sigma-Delta (ΔΣ)</strong> ADC works completely differently: its comparator is just 1 bit (yes or no!), which is inherently linear because two points always form a straight line. It runs wildly fast inside a feedback loop, pushing quantization noise up into ultrasonic frequencies, and then a digital decimation filter chops off that high-frequency noise — giving you breathtaking 24-bit resolution for load cells, audio, and RTD bridges.
              </p>
            </div>
          ),
        },
        {
          id: 'adc-s3-worked-sar',
          title: 'Worked Hand Conversion: 6-Bit SAR Binary Search',
          subtitle: 'Exact step-by-step bit trials for V_ref = 3.30 V, V_in = 2.05 V (LSB = 51.56 mV)',
          tag: 'Worked Example',
          takeaway:
            'Each bit test checks whether V_in meets the cumulative trial DAC voltage; the leftover residual (< 1 LSB) is the irreducible quantization error.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Step</th>
                      <th>Bit Tested</th>
                      <th>Bit Weight (V)</th>
                      <th>Trial V_dac (V)</th>
                      <th>Compare (V_in = 2.05 V)</th>
                      <th>Decision</th>
                      <th>Kept Code</th>
                      <th>Residual (V)</th>
                    </tr>
                  </thead>
                  <tbody className="mono" style={{ fontSize: '0.79rem' }}>
                    <tr>
                      <td>1</td><td>b5 (MSB)</td><td>1.6500</td><td>1.6500</td><td>2.05 ≥ 1.6500</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 700 }}>KEEP 1</td><td>1xxxxx</td><td>+0.4000</td>
                    </tr>
                    <tr>
                      <td>2</td><td>b4</td><td>0.8250</td><td>2.4750</td><td>2.05 &lt; 2.4750</td>
                      <td style={{ color: 'var(--text-muted)' }}>DROP 0</td><td>10xxxx</td><td>+0.4000</td>
                    </tr>
                    <tr>
                      <td>3</td><td>b3</td><td>0.4125</td><td>2.0625</td><td>2.05 &lt; 2.0625</td>
                      <td style={{ color: 'var(--text-muted)' }}>DROP 0</td><td>100xxx</td><td>+0.4000</td>
                    </tr>
                    <tr>
                      <td>4</td><td>b2</td><td>0.2063</td><td>1.8563</td><td>2.05 ≥ 1.8563</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 700 }}>KEEP 1</td><td>1001xx</td><td>+0.1938</td>
                    </tr>
                    <tr>
                      <td>5</td><td>b1</td><td>0.1031</td><td>1.9594</td><td>2.05 ≥ 1.9594</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 700 }}>KEEP 1</td><td>10011x</td><td>+0.0906</td>
                    </tr>
                    <tr className="state-trace-row changed">
                      <td>6</td><td>b0 (LSB)</td><td>0.0516</td><td>2.0109</td><td>2.05 ≥ 2.0109</td>
                      <td style={{ color: 'var(--ok)', fontWeight: 700 }}>KEEP 1</td><td><strong>100111</strong></td><td><strong>+0.0391</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">6-Bit Result &amp; Quantization Error</div>
                  <MathFormula tex="\text{Code} = \text{0b100111} = 39 \implies V_{\text{DAC}} = 39 \times \frac{3.30}{64} = 2.0109\text{ V}" display />
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Quantization error: <code>2.0500 − 2.0109 = +39.1 mV</code> (<code>0.76 LSB</code>). Next code <code>40</code> sits at <code>2.0625 V</code>.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Scaled Up to 12-Bit STM32 ADC</div>
                  <MathFormula tex="\text{Code}_{12} = \left\lfloor \frac{2.05}{3.30} \times 4096 \right\rfloor = 2544\text{ (0x9F0)}" display />
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Six extra binary-search cycles shrink 1 LSB from <code>51.56 mV</code> down to <code>0.806 mV</code> — 64× finer precision!
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice Step 3! That is a classic close call: <code>2.05 V</code> misses <code>2.0625 V</code> by only <code>12.5 mV</code>, so bit <code>b3</code> is dropped — and then bits <code>b2, b1, b0</code> all turn ON to climb right back up to <code>2.0109 V</code>. If a burst of motor PWM ground bounce added just <code>+15 mV</code> during Step 3, the ADC would falsely keep <code>b3</code>!
              </p>
              <p>
                Also remember that in real floor-style SAR comparators, the residual is always between <code>0</code> and <code>+1 LSB</code>; designers sometimes bias the first transition at <code>0.5 LSB</code> to center the quantization error symmetrically at <code>±0.5 LSB</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'adc-s4-tradeoffs-check',
          title: 'Quick Check: Choosing SAR vs. Sigma-Delta',
          subtitle: 'Match the converter architecture to the physical signal',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ fontSize: '0.81rem', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.5rem' }}>
                <div style={{ minWidth: 0 }}><strong>Speed:</strong> SAR wins (MS/s) · ΔΣ slower (10 S/s–200 kS/s)</div>
                <div style={{ minWidth: 0 }}><strong>Resolution:</strong> SAR 10–16 bit · ΔΣ 16–24 bit</div>
                <div style={{ minWidth: 0 }}><strong>Mux Latency:</strong> SAR instant (1-shot) · ΔΣ multi-cycle settle</div>
              </div>

              <CheckQuestion
                scenario="You are designing an industrial weigh-scale measuring a Wheatstone load cell: signal bandwidth is DC to 15 Hz, full-scale is ±10 mV, and you need 20+ effective bits with built-in 50/60 Hz mains rejection."
                prompt="Which ADC architecture is the best engineering fit and why?"
                options={[
                  {
                    id: 'a',
                    label: '8-bit Flash ADC for minimum latency across 15 Hz.',
                    detail: 'Flash ADCs excel at GHz RF, not 20-bit DC precision.',
                  },
                  {
                    id: 'b',
                    label: '12-bit SAR ADC clocked at 5 MS/s without an external amplifier.',
                    detail: 'At 3.3 V, 1 LSB is 806 μV — only ~12 steps across a 10 mV signal!',
                  },
                  {
                    id: 'c',
                    label: 'Single-slope PWM comparator driven by a software polling loop.',
                    detail: 'Cannot achieve 20-bit linearity or stable mains rejection.',
                  },
                  {
                    id: 'd',
                    label: '24-bit Sigma-Delta (ΔΣ) ADC with integrated PGA and Sinc3 notch filter.',
                    detail: 'Oversampling + noise shaping achieves >20 ENOB while placing filter nulls at 50/60 Hz.',
                  },
                ]}
                correctId="d"
                explanation="Slow, tiny DC bridge signals (load cells, thermocouples, RTDs) are the textbook sweet spot for ΔΣ ADCs: high oversampling pushes quantization noise out of band, the digital Sinc filter can place exact deep notches at 50/60 Hz power-line hum, and latency is irrelevant at 15 Hz."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                On the flip side, if you need to sample 3 motor phase currents simultaneously right at the center of a 20 kHz PWM pulse and switch channels on the very next cycle, a <strong>SAR ADC</strong> wins hands down because its digital filter latency is zero.
              </p>
            </div>
          ),
        },
      ],
    },

    /* ================================================================
       SECTION 3.2.2 — Source Impedance, Sampling Time & Oversampling
       ================================================================ */
    {
      id: 'source-impedance-sampling-oversampling',
      number: '3.2.2',
      title: 'Source Impedance, Sampling Time & Oversampling Gain',
      depth: 'mechanism',
      summary:
        'Deriving the exact RC settling formula for 0.5 LSB accuracy, diagnosing thermistor voltage-divider droop, and squeezing extra ENOB bits from oversampling.',
      terms: ['RC Settling', 'Charge Injection', 'Bypass Capacitor', 'SNR Formula', 'Oversampling Gain'],
      slides: [
        {
          id: 'imp-s1-derivation',
          title: 'Deriving Minimum Sampling Time for 0.5 LSB Settling',
          subtitle: 'Step-by-step RC charging requirement on the internal sample-and-hold capacitor',
          tag: 'Derivation',
          takeaway:
            'A 12-bit ADC needs ≥ 9.01 RC time constants inside its sampling window — if your sensor impedance R_src is large, short sampling times guarantee wrong readings.',
          visual: (
            <Derivation
              title="Worst-Case RC Settling Time for an N-Bit SAR ADC"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'RC step response on the internal capacitor C_sh',
                  tex: 'V_{\\text{cap}}(t_s) = V_{\\text{in}}\\left(1 - e^{-t_s / \\tau}\\right), \\qquad \\tau = (R_{\\text{src}} + R_{\\text{sw}})\\, C_{\\text{sh}}',
                  note: 'R_src = external sensor/divider impedance, R_sw = internal mux switch resistance (~1 kΩ), C_sh = sample-and-hold capacitance (~5 pF), t_s = sampling switch closed time.',
                },
                {
                  label: 'Require remaining error to be at most 0.5 LSB of an N-bit converter',
                  tex: 'V_{\\text{in}} \\cdot e^{-t_s / \\tau} \\le \\frac{0.5}{2^{N}}\\, V_{\\text{in}} = \\frac{1}{2^{N+1}}\\, V_{\\text{in}}',
                  note: 'Worst case assumes C_sh started at 0 V (e.g. just switched mux from a grounded channel) and must climb to full-scale V_in.',
                },
                {
                  label: 'Take natural logs and solve for t_s',
                  tex: 't_s \\ge (N + 1)\\,\\ln(2)\\,\\cdot (R_{\\text{src}} + R_{\\text{sw}})\\,C_{\\text{sh}}',
                  note: 'Every extra bit of ADC resolution adds ln(2) ≈ 0.693 time constants.',
                },
                {
                  label: 'Plug in N = 12 bits (typical MCU ADC)',
                  tex: 't_s \\ge 13 \\times 0.693\\,\\tau \\approx 9.01\\,\\tau',
                  note: 'At 12-bit, C_sh must charge to 99.988% of V_in before the sampling switch opens!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Here is why datasheet <code>R_AIN,max</code> tables exist! Beginners often assume an ADC input has “infinite impedance” like an ideal op-amp, so they leave <code>SMP = 1.5 cycles</code> and connect a 100 kΩ battery divider directly to the pin.
              </p>
              <p>
                During the brief instant the sampling switch closes, the pin is NOT high-impedance — it temporarily dumps current into <code>C_sh</code> to equalize its charge from the <em>previous</em> mux channel. That creates a measurable voltage spike (kickback / droop) that must decay to within <code>0.5 LSB</code> before conversion starts.
              </p>
            </div>
          ),
        },
        {
          id: 'imp-s2-thermistor',
          title: 'Worked Example: Thermistor Divider Droop (1 kΩ vs. 50 kΩ)',
          subtitle: 'Why high-value low-power resistor dividers fool ADCs — and the 100 nF capacitor caveat',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'A 100 nF capacitor right at the ADC pin acts as a local charge bucket for C_sh, rescuing slow high-impedance sensors — at the cost of a slower signal bandwidth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Case A: R_src = 1 kΩ (Low-Impedance)</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div className="kv-row"><span>Total R (R_src + R_sw)</span><span className="mono">2 kΩ</span></div>
                      <div className="kv-row"><span>Time constant τ = R·5 pF</span><span className="mono">10 ns</span></div>
                      <div className="kv-row"><span>Required 9.01 τ (12-bit)</span><span className="mono"><strong>90.1 ns</strong> (1.3 cyc @ 14 MHz)</span></div>
                      <div className="kv-row"><span>Error at t_s = 13.5 cyc (964 ns)</span><span className="mono" style={{ color: 'var(--ok)' }}><strong>&lt; 0.001 LSB (Clean!)</strong></span></div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Case B: R_src = 50 kΩ (Battery-Saving NTC)</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div className="kv-row"><span>Total R (R_src + R_sw)</span><span className="mono">51 kΩ</span></div>
                      <div className="kv-row"><span>Time constant τ = R·5 pF</span><span className="mono">255 ns</span></div>
                      <div className="kv-row"><span>Required 9.01 τ (12-bit)</span><span className="mono"><strong>2.30 μs</strong> (32.2 cyc @ 14 MHz)</span></div>
                      <div className="kv-row"><span>Error at t_s = 13.5 cyc (964 ns)</span><span className="mono" style={{ color: 'var(--danger)' }}><strong>2.28% (≈93 LSB ≈ 75 mV!)</strong></span></div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="The 100 nF Bypass Cap Fix — and Its Hidden Catch">
                  Adding a <strong>100 nF ceramic cap</strong> from the ADC pin to <code>AGND</code> lets <code>C_sh</code> gulp charge instantaneously (<code>5 pF / 100 nF = 0.005%</code> droop — only 0.2 LSB!). <strong>Caveat:</strong> if you burst-sample rapidly across mux channels, <code>R_src</code> must still recharge that 100 nF cap between samples (<code>τ_ext = 50 kΩ × 100 nF = 5 ms</code>), and the cap low-pass filters fast signals at <code>f_c ≈ 32 Hz</code>. For fast high-Z signals, buffer with a unity-gain op-amp!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how deceptive Case B is on a lab bench! If you measure the thermistor pin with a handheld multimeter, the multimeter reads the exact correct voltage because it has 10 MΩ input impedance and integrates slowly. Meanwhile the MCU ADC says the board is 4 °C colder — and worse, changing which mux channel you read <em>before</em> the thermistor shifts the reading!
              </p>
              <p>
                Three clean fixes: (1) lengthen <code>ADC_SMPR</code> to 55.5+ cycles, (2) add a 100 nF reservoir cap for slow sensors (sampled slowly), or (3) buffer the divider with a rail-to-rail op-amp.
              </p>
            </div>
          ),
        },
        {
          id: 'imp-s3-snr-oversampling',
          title: 'Ideal SNR & Oversampling Resolution Gain',
          subtitle: 'Buying extra effective bits in software or hardware — for free, if white noise is present',
          tag: 'Signal Theory',
          takeaway:
            'Every 4× increase in oversampling ratio (OSR = 4^k) averages down uncorrelated noise power by 4×, gaining +6.02 dB (+k bits) of ENOB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Ideal Quantization SNR</div>
                  <MathFormula tex="\text{SNR}_{\text{ideal}} = 6.02\,N + 1.76\text{ dB}" display />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    For 12-bit: <code>6.02 × 12 + 1.76 = 74.0 dB</code>. Flip it around to compute ENOB from a measured FFT: <code>ENOB = (SINAD − 1.76) / 6.02</code>.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Oversampling &amp; Decimation Law</div>
                  <MathFormula tex="\text{OSR} = 4^{k} \implies \Delta\text{ENOB} = +k\text{ bits},\;\; \Delta\text{SNR} = +6.02\,k\text{ dB}" display />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Requires ≥ <strong>0.5 LSB of random noise (dither)</strong> so samples toggle between adjacent codes — averaging a dead-quiet DC code never adds bits!
                  </div>
                </div>
              </div>

              <MetricChart
                title="Effective Resolution From a 12-Bit SAR ADC via Oversampling (k = log₄ OSR)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'OSR = 1× (No oversampling)', sublabel: '74.0 dB SNR', value: 12, displayValue: '12.0 bits', tone: 'accent' },
                  { label: 'OSR = 4× (k = 1)', sublabel: '80.0 dB SNR · ÷2 right-shift', value: 13, displayValue: '13.0 bits', tone: 'teal' },
                  { label: 'OSR = 16× (k = 2)', sublabel: '86.0 dB SNR · ÷4 right-shift', value: 14, displayValue: '14.0 bits', tone: 'ok' },
                  { label: 'OSR = 64× (k = 3)', sublabel: '92.1 dB SNR · ÷8 right-shift', value: 15, displayValue: '15.0 bits', tone: 'purple' },
                  { label: 'OSR = 256× (k = 4)', sublabel: '98.1 dB SNR · ÷16 right-shift', value: 16, displayValue: '16.0 bits', tone: 'warn' },
                ]}
                footnote="Note: sum 4^k samples and right-shift by ONLY k bits (not 2k!) so you retain the extra k bits of fractional resolution. Does NOT fix static INL/DNL errors!"
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the subtle shift trick: to go from 12 bits to 14 bits (<code>k = 2</code>), accumulate <strong>16</strong> samples (giving a 16-bit sum) and right-shift by <strong>2</strong> — NOT 4! Shifting by 4 simply averages back to 12 bits and throws away the extra precision you just paid CPU cycles to earn.
              </p>
              <p>
                Also remember the hard ceiling: oversampling reduces <em>random uncorrelated noise</em>, never <strong>integral non-linearity (INL)</strong> or <strong>reference drift</strong>. A 12-bit ADC with ±3 LSB INL oversampled 256× has silky-smooth 16-bit repeatability, but its absolute accuracy is still limited to ~10–11 bits unless calibrated.
              </p>
            </div>
          ),
        },
        {
          id: 'imp-s4-check',
          title: 'Quick Check: RC Settling & Oversampling',
          subtitle: 'Calculate the sampling error and oversampling shift correctly',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You oversample a 12-bit SAR ADC by OSR = 16× to reach 14 effective bits, accumulating 16 raw readings into a uint32_t sum."
              prompt="How many bits should you right-shift the sum, AND why does a 50 kΩ sensor fail at short 1.5-cycle sampling?"
              options={[
                {
                  id: 'a',
                  label: 'Shift right by 4 bits; 50 kΩ fails because of digital quantization overflow.',
                  detail: 'Shifting by 4 discards the 2 newly gained bits back to 12-bit.',
                },
                {
                  id: 'b',
                  label: 'Shift right by 2 bits (retaining 14 bits); 50 kΩ creates a slow RC time constant so C_sh cannot charge within 0.5 LSB.',
                  detail: 'OSR = 4^k means shift right by k = 2; short t_s causes severe droop.',
                },
                {
                  id: 'c',
                  label: 'Do not shift at all (16 bits); 50 kΩ exceeds the ADC input voltage limit.',
                  detail: '16× averaging adds log4(16) = 2 bits, not 4 bits.',
                },
                {
                  id: 'd',
                  label: 'Shift right by 1 bit; 50 kΩ lowers the ADC reference voltage V_DDA.',
                  detail: 'R_src forms an RC filter with C_sh, not a V_DDA load.',
                },
              ]}
              correctId="b"
              explanation="With OSR = 4^k = 16, k = 2: sum 16 readings (16-bit max) and right-shift by k = 2 to yield a 14-bit decimated result. Meanwhile, R_src = 50 kΩ with R_sw = 1 kΩ and C_sh = 5 pF gives τ = 255 ns, needing ~2.30 μs (9.01 τ) for 12-bit settling — far longer than 1.5 cycles (~107 ns at 14 MHz)."
            />
          ),
          notes: (
            <div>
              <p>
                Memorize the quick triad: <strong>4× samples → +1 bit → right-shift 1</strong>; <strong>16× samples → +2 bits → right-shift 2</strong>; <strong>64× samples → +3 bits → right-shift 3</strong>. Many modern STM32/nRF/RP2350 MCUs even execute this in hardware automatically with zero CPU overhead!
              </p>
            </div>
          ),
        },
      ],
    },

    /* ================================================================
       SECTION 3.2.3 — DACs, Factory Calibration & 2024–2026 SOTA
       ================================================================ */
    {
      id: 'dacs-calibration-sota-triage',
      number: '3.2.3',
      title: 'DACs, Factory Calibration & 2024–2026 SOTA',
      depth: 'internals',
      summary:
        'DAC architectures and zero-order hold sinc roll-off, fixing battery-sag ADC error with VREFINT in C, modern mixed-signal MCU peripherals, and staff-level production triage.',
      terms: ['R-2R DAC', 'Resistor String', 'Zero-Order Hold', 'Glitch Energy', 'VREFINT', 'Two-Point Calibration', 'Ground Bounce'],
      slides: [
        {
          id: 'dac-s1-topologies',
          title: 'DAC Topologies, Zero-Order Hold Roll-Off & Glitch Energy',
          subtitle: 'Turning digital codes back into smooth analog voltage without ugly spikes',
          tag: 'DACs',
          takeaway:
            'Every staircase DAC suffers a sinc(f/f_s) droop toward Nyquist and mid-scale switching glitches — follow it with a reconstruction low-pass filter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">R-2R Ladder</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    Uses only 2 resistor values (<code>R</code> and <code>2R</code>). Compact and fast, but tight ratio matching is required to avoid <strong>mid-scale glitch energy</strong> (e.g. <code>0111→1000</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Resistor String (Kelvin)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    <code>2^N</code> series resistors with mux switches. <strong>Guaranteed monotonic</strong> (great for PID control loops!), common inside 12-bit MCU DACs, higher capacitance.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Filtered PWM “DAC”</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    Cheapest option: any timer pin + RC filter. Trade-off is ripple vs. settling speed (a 2nd-order Sallen-Key filter helps).
                  </p>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Zero-Order Hold (Staircase) Frequency Response</div>
                <MathFormula tex="H_{\text{ZOH}}(f) = \frac{\sin(\pi f / f_s)}{\pi f / f_s} = \operatorname{sinc}\!\left(\frac{f}{f_s}\right)" display />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Holding each sample flat for a full period <code>1/f_s</code> acts like a gentle filter that attenuates signals by <strong>−3.92 dB right at Nyquist (<code>f_s / 2</code>)</strong>. High-fidelity audio and waveform generators pre-compensate in DSP or oversample 4–8× before an analog reconstruction filter.
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Pay special attention to <strong>major-carry glitch energy</strong> in R-2R DACs: when a code flips from <code>0111 1111</code> to <code>1000 0000</code>, all 8 switches toggle simultaneously. If the MSB switch opens 2 ns faster or slower than the LSBs, the output momentarily slams to 0 V or full-scale before settling! Resistor-string DACs avoid this naturally because only one tap moves at a time.
              </p>
              <p>
                Also check MCU DAC output buffers: enabled buffers drive heavier loads cleanly but cannot swing all the way to <code>0 V</code> or <code>V_DDA</code> (often losing 100–200 mV at both rails).
              </p>
            </div>
          ),
        },
        {
          id: 'dac-s2-vrefint-calibration',
          title: 'Why V_DDA Battery Sag Breaks Naive Math — and Fixing It in C',
          subtitle: 'Compensating real-world supply droop with factory VREFINT and two-point trim',
          tag: 'Code Walkthrough',
          takeaway:
            'Hardcoding 3.3f in raw * 3.3f / 4095.0f assumes a rock-solid rail. When a battery sags to 2.95 V, every voltage reading is magically inflated by +11.9% unless you track V_DDA via VREFINT.',
          visual: (
            <CodeWalkthrough
              title="Factory VREFINT + Two-Point ADC Calibration"
              filename="adc_calibration.c"
              language="c"
              code={VREFINT_CAL_CODE}
              steps={[
                {
                  title: 'Factory VREFINT constant in ROM',
                  lines: [3, 4, 5],
                  tag: 'ROM',
                  explanation: 'During chip test on the factory line, ST measures the internal ~1.21 V bandgap using a precision 3.300 V rail and burns the raw 12-bit code into read-only flash (0x1FFF7A2A on STM32F4).',
                },
                {
                  title: 'Recover live V_DDA supply voltage',
                  lines: [9, 10, 11],
                  tag: 'Sag Fix',
                  explanation: 'Because VREFINT stays constant while V_DDA sags (e.g. from 3.30 V to 2.95 V), raw_vrefint rises proportionally. Dividing vref_cal / raw_vrefint recovers the true live V_DDA within ~1%!',
                },
                {
                  title: 'Two-point offset & gain correction',
                  lines: [13, 14, 15, 16],
                  tag: 'Linearity',
                  explanation: 'Production end-of-line calibration applies two known voltages (e.g. 0.1 V and 3.0 V) to extract offset_lsb and gain_corr, removing static zero-scale and full-scale slope errors before clamping to [0, 4095].',
                },
                {
                  title: 'Scale reading against true V_DDA',
                  lines: [18, 19],
                  tag: 'Output',
                  explanation: 'Multiplying the trimmed code fraction by vdda_actual eliminates battery-sag inflation completely — no external precision reference IC required on cost-sensitive boards.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Walk through the math with a real battery example: if <code>VREFINT_CAL = 1502</code> at <code>3.30 V</code>, and your draining Li-ion pack drops <code>V_DDA</code> to <code>2.95 V</code>, the ADC now reads <code>raw_vrefint ≈ 1680</code>. Our formula computes <code>3.30 × (1502 / 1680) = 2.95 V</code> automatically!
              </p>
              <p>
                Important caveat: <code>VREFINT</code> itself requires a long sampling time (typically <strong>≥ 10 μs</strong>, e.g. 480 cycles on STM32F4) because it is internally buffered with modest drive strength. Check your datasheet’s <code>t_S_vrefint</code> minimum!
              </p>
            </div>
          ),
        },
        {
          id: 'dac-s3-sota-triage',
          title: '2024–2026 Mixed-Signal SOTA & Staff Production Triage',
          subtitle: 'Modern hardware accelerators and the top three field bugs to diagnose first',
          tag: 'SOTA & Triage',
          takeaway:
            'Modern MCUs push oversampling, dual-interleaving, and PDM decimation into silicon — yet 90% of field bugs still come from PCB ground bounce, missing anti-alias filters, or crystal lock timeouts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="research" title="2024–2026 Mixed-Signal MCU SOTA">
                <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                  <li><strong>Dual/Triple Interleaved High-Speed SARs:</strong> STM32H7/G4 &amp; TI C2000 interleave multiple 12–16 bit SAR cores 180° out of phase to exceed <strong>5–10 MS/s</strong> with deterministic PWM trigger sync.</li>
                  <li><strong>Hardware ADC Oversamplers:</strong> Built-in accumulate-and-shift units (up to <code>1024×</code> OSR on STM32U5/H5, nRF54) deliver 14–16 bit ENOB at zero CPU cost during deep-sleep autonomous DMA loops.</li>
                  <li><strong>ΔΣ MEMS PDM Mics &amp; DFSDM/MDF:</strong> Tiny digital microphones stream 1-bit PDM directly into on-chip hardware Sinc filters — eliminating noisy analog traces on wearables and voice edges.</li>
                  <li><strong>Integrated DSP &amp; CORDIC:</strong> Hardware FIR/IIR and CORDIC co-processors filter sensor streams in single-digit cycles right behind DMA ring buffers.</li>
                </ul>
              </Callout>

              <div className="panel-box">
                <div className="panel-box-title">Staff Production Triage Playbook (3 Classic Failures)</div>
                <div className="lab-grid-3">
                  <div style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.48 }}>
                    <strong style={{ color: 'var(--danger)' }}>1. Ground Bounce During PWM</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                      Symptom: noisy spikes synchronized to motor switching. Fix: star-ground <code>AGND/DGND</code> and hardware-trigger ADC from timer center-point (quietest instant).
                    </div>
                  </div>
                  <div style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.48 }}>
                    <strong style={{ color: 'var(--warn)' }}>2. Missing Anti-Alias RC Filter</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                      Symptom: mysterious slow “beat” oscillation in logged data. Fix: place a 1st-order RC filter (<code>f_c &lt; f_s / 5</code>) right before the ADC mux pin.
                    </div>
                  </div>
                  <div style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.48 }}>
                    <strong style={{ color: 'var(--accent)' }}>3. Dead Crystal / PLL Timeout</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                      Symptom: bricked units after drop/thermal shock because firmware spins forever in <code>while (!HSERDY)</code>. Fix: bounded timeout → fallback to <code>HSI</code> + log fault + enable Clock Security System (<code>CSS</code>).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice item #3 in the triage playbook: <strong>never write an unbounded <code>while (!(RCC-&gt;CR &amp; HSERDY))</code> loop in production boot code!</strong> If a crystal cracks or picks up condensation, an unbounded wait bricks the entire device instead of gracefully booting on <code>HSI</code> in degraded safe mode and reporting telemetry.
              </p>
              <p>
                Enabling the hardware <strong>Clock Security System (CSS)</strong> takes one register bit and automatically flips <code>SYSCLK</code> back to <code>HSI</code> plus fires an NMI if the external crystal ever stops oscillating mid-flight.
              </p>
            </div>
          ),
        },
        {
          id: 'dac-s4-check',
          title: 'Quick Check: Calibration & Field Triage',
          subtitle: 'Diagnose a battery-powered sensor device drifting upward as it discharges',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A 3.3 V battery-powered pressure monitor reads 100 kPa accurately when fully charged (V_DDA = 3.30 V). At 20% battery (V_DDA = 2.90 V), the exact same 1.65 V sensor voltage reads ~113.8 kPa (+13.8% high) using raw * 3.3f / 4095.0f."
              prompt="Which root cause and fix best solve this field bug without adding BOM cost?"
              options={[
                {
                  id: 'a',
                  label: 'The R-2R DAC inside the sensor drifted; swap the MCU for a 24-bit ΔΣ chip.',
                  detail: 'An unnecessary BOM change; the sensor output is still 1.65 V.',
                },
                {
                  id: 'b',
                  label: 'Ground bounce from PWM switching raised the reading; shorten the sampling time.',
                  detail: 'Shortening sampling time worsens droop and does not fix V_DDA scaling.',
                },
                {
                  id: 'c',
                  label: 'The naive formula hardcodes V_DDA = 3.30 V while the real reference sagged to 2.90 V; sample internal VREFINT with factory ROM cal to compute true V_DDA.',
                  detail: '1.65 / 2.90 × 3.30 = 1.878 V (+13.8%!).',
                },
                {
                  id: 'd',
                  label: 'The internal Flash wait states are too high for 2.90 V.',
                  detail: 'Flash wait states affect instruction fetch, not ratiometric ADC scaling.',
                },
              ]}
              correctId="c"
              explanation="ADCs measure V_in / V_DDA ratiometrically. When V_DDA sags from 3.30 V to 2.90 V, the raw code for a fixed 1.65 V rises by 3.30 / 2.90 = 1.138 (+13.8%). Measuring the internal bandgap (VREFINT) against its factory ROM value recovers true V_DDA dynamically with zero extra parts."
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the numbers match: <code>3.30 / 2.90 = 1.1379</code> → <strong>+13.8%</strong>! Whenever a bug report says “all ADC channels drift upward by the exact same percentage as the battery drops,” check <code>V_DDA</code> before blaming the sensors.
              </p>
            </div>
          ),
        },
      ],
    },

    /* ================================================================
       SECTION 3.2.4 — Interactive PLL, Dead-Time PWM & SAR ADC Lab
       ================================================================ */
    {
      id: 'pll-pwm-sar-interactive-lab',
      number: '3.2.4',
      title: 'Interactive Lab: PLL Clock Tree, Dead-Time PWM & SAR ADC',
      depth: 'mechanism',
      summary:
        'Design an in-spec STM32F4-style PLL clock tree, force and eliminate H-bridge shoot-through overlap, and watch RC settling error corrupt an 8-bit SAR binary search live.',
      terms: ['PLL Designer', 'Dead-Time', 'Shoot-Through', 'SAR Binary Search', 'RC Settling'],
      slides: [
        {
          id: 'lab-s1-pll-pwm-sar',
          title: 'Hands-On Lab: PLL, Dead-Time PWM & SAR ADC Settling',
          subtitle: 'Three interactive sandboxes uniting Chapter 3 hardware concepts',
          tag: 'Interactive Lab',
          takeaway:
            'Explore the exact failure boundaries: VCO out-of-spec, dead-time shorter than MOSFET turn-off, and sampling shorter than 9.01 RC time constants.',
          visual: <PllPwmSarAdcLab />,
          notes: (
            <div>
              <p>
                Try these three quick experiments inside the lab:
              </p>
              <ol>
                <li><strong>Tab 1 (PLL Clock Tree):</strong> Click <em>Trigger Violation</em> to see simultaneous VCO_in, SYSCLK, and APB violations, then fix them back to 168 MHz @ 1.35 V. Compare the dynamic power bar at 1.20 V vs. 1.35 V!</li>
                <li><strong>Tab 2 (Dead-Time PWM):</strong> Click <em>Force Short (80 ns)</em> to trigger the shoot-through banner and inspect the red overlap zone where Q1 and Q2 conduct together, then raise dead-time above <code>t_off</code> (150 ns).</li>
                <li><strong>Tab 3 (SAR ADC Settling):</strong> Set <code>V_in = 2.05 V</code>, <code>R_src = 50 kΩ</code>, and drop <code>t_s</code> to <code>1.5 cycles</code>. Watch the RC curve stall far below the green 0.5 LSB band and corrupt the binary-search output code!</li>
              </ol>
            </div>
          ),
        },
      ],
    },
  ],
};
