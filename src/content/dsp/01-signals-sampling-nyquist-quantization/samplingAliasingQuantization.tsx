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
import { NyquistAliasingSqnrLab } from './labs/NyquistAliasingSqnrLab';

function SpectralReplicationSvg() {
  return (
    <svg
      viewBox="0 0 760 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of safe sampling where spectral replicas stay separated versus undersampling where replicas overlap and alias"
    >
      {/* Top Row: Safe Sampling */}
      <rect x="14" y="12" width="732" height="106" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="28" y="32" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Safe Sampling:  fs &gt; 2·B  (Replicas stay cleanly separated — ideal LPF recovers original!)
      </text>
      <line x1="40" y1="96" x2="720" y2="96" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Baseband replica centered at 0 (x=380) */}
      <polygon points="318,96 380,48 442,96" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="380" y="110" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0 (baseband)
      </text>
      <text x="318" y="110" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        -B
      </text>
      <text x="442" y="110" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        +B
      </text>

      {/* Replica at -fs (x=196) */}
      <polygon points="134,96 196,48 258,96" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="196" y="110" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">
        -fs
      </text>

      {/* Replica at +fs (x=564) */}
      <polygon points="502,96 564,48 626,96" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="564" y="110" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">
        +fs
      </text>

      {/* Ideal LPF box */}
      <rect x="288" y="40" width="184" height="56" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="6 3" />
      <text x="288" y="37" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        -fs/2
      </text>
      <text x="472" y="37" textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        +fs/2
      </text>
      <text x="288" y="76" textAnchor="middle" fontSize="9" fill="var(--ok)">
        guard
      </text>

      {/* Bottom Row: Undersampling (Aliasing) */}
      <rect x="14" y="132" width="732" height="106" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="28" y="152" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Undersampling:  fs &lt; 2·B  (Spectral tails collide — aliasing is IRREVERSIBLE!)
      </text>
      <line x1="40" y1="216" x2="720" y2="216" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Baseband wider triangle */}
      <polygon points="260,216 380,168 500,216" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      {/* Left replica closer */}
      <polygon points="118,216 238,168 358,216" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="4 2" />
      {/* Right replica closer */}
      <polygon points="402,216 522,168 642,216" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="4 2" />

      {/* Overlap danger triangles */}
      <polygon points="260,216 309,196 358,216" fill="var(--danger)" opacity="0.48" />
      <polygon points="402,216 451,196 500,216" fill="var(--danger)" opacity="0.48" />

      <text x="309" y="191" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Alias overlap!
      </text>
      <text x="451" y="191" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Alias overlap!
      </text>
      <text x="380" y="230" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0
      </text>
      <text x="238" y="230" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">
        -fs
      </text>
      <text x="522" y="230" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">
        +fs
      </text>
    </svg>
  );
}

function SigmaDeltaBlockSvg() {
  return (
    <svg
      viewBox="0 0 760 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="First-order sigma-delta modulator block diagram showing integrator, 1-bit quantizer, feedback DAC, and digital decimation filter"
    >
      <defs>
        <marker id="sdArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Input */}
      <text x="22" y="84" fontSize="12" fontWeight="700" fill="var(--accent)">
        x[n]
      </text>
      <line x1="56" y1="80" x2="100" y2="80" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#sdArr)" />

      {/* Summing junction */}
      <circle cx="118" cy="80" r="16" fill="var(--bg-elevated)" stroke="var(--text-secondary)" strokeWidth="2" />
      <text x="118" y="84" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--text)">
        Σ
      </text>
      <text x="102" y="68" fontSize="11" fontWeight="700" fill="var(--ok)">+</text>
      <text x="128" y="106" fontSize="13" fontWeight="700" fill="var(--danger)">−</text>

      {/* Integrator */}
      <line x1="134" y1="80" x2="178" y2="80" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#sdArr)" />
      <rect x="180" y="54" width="112" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="236" y="77" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Integrator
      </text>
      <text x="236" y="95" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 / (1 − z⁻¹)
      </text>

      {/* 1-bit Quantizer */}
      <line x1="292" y1="80" x2="342" y2="80" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#sdArr)" />
      <rect x="344" y="54" width="116" height="52" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="402" y="77" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        1-bit ADC
      </text>
      <text x="402" y="95" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        +q[n] noise
      </text>

      {/* High-rate bitstream + Digital LPF & Decimator */}
      <line x1="460" y1="80" x2="528" y2="80" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#sdArr)" />
      <text x="494" y="70" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">
        OSR·fs
      </text>
      <rect x="530" y="50" width="144" height="60" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="602" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        Digital LPF
      </text>
      <text x="602" y="91" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        + Decimate ↓OSR
      </text>

      {/* Output */}
      <line x1="674" y1="80" x2="710" y2="80" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#sdArr)" />
      <text x="716" y="84" fontSize="12" fontWeight="700" fill="var(--teal)">
        y[m]
      </text>

      {/* Feedback path (1-bit DAC) */}
      <polyline
        points="490,80 490,148 118,148 118,98"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2"
        markerEnd="url(#sdArr)"
      />
      <rect x="252" y="132" width="118" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="311" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        1-bit DAC (z⁻¹)
      </text>

      {/* Summary badge */}
      <text x="380" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        NTF(z) = (1 − z⁻¹) pushes quantization noise HIGH; STF(z) = z⁻¹ keeps signal intact!
      </text>
    </svg>
  );
}

export const samplingAliasingQuantizationTopic: Topic = {
  id: 'sampling-aliasing-quantization',
  number: '1.2',
  title: 'Sampling, Aliasing & Quantization',
  summary:
    'The Nyquist-Shannon sampling theorem, spectral replication, anti-aliasing filters, ADC SQNR (6.02N+1.76 dB), TPDF dithering, sigma-delta oversampling, and interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'nyquist-shannon-aliasing',
      number: '1.2.1',
      title: 'Nyquist-Shannon Theorem & Aliasing',
      depth: 'mechanism',
      summary:
        'Why sampling creates copies of the spectrum, when exact reconstruction works, and why aliasing cannot be undone in software.',
      terms: ['Nyquist rate', 'Nyquist frequency', 'aliasing', 'spectral replication', 'anti-aliasing filter', 'sinc interpolation'],
      slides: [
        {
          id: 'dsp-1-2-1-primer',
          title: 'The Wagon-Wheel Illusion in Software',
          subtitle: 'Why fast motion masquerades as slow backward motion',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  background: 'var(--warn-soft)',
                  border: '1px solid var(--warn-border)',
                  borderRadius: 10,
                  padding: '12px 14px',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--warn)', marginBottom: 4 }}>
                  Classic Failure: Movie Camera Wagon Wheel
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.55 }}>
                  A camera takes <strong>24 frames/sec</strong>. If a wheel spins <strong>23 turns/sec</strong>, between
                  every frame it turns 345° forward—which looks indistinguishable from turning <strong>15° backward</strong>!
                  That fake low-frequency impostor is an <strong>alias</strong>.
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
                      Bandwidth  B  (Hz)
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      The highest frequency present in the analog signal (e.g., human hearing ends near{' '}
                      <strong>B = 20 kHz</strong>).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Nyquist Frequency  fs / 2
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>
                      Half the sampling rate: the highest frequency your ADC can represent unambiguously (often called
                      the <strong>folding frequency</strong>).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Nyquist-Shannon Sampling Theorem
                  </div>
                  <MathFormula display tex="f_s > 2 B \quad \Longleftrightarrow \quad \text{Exact reconstruction of } x(t) \text{ from } \{x(nT_s)\}" />
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                    <strong>Nyquist rate</strong> = <MathFormula tex="2B" /> (minimum safe sampling rate for the signal).
                    The inequality is <strong>strict</strong> (<MathFormula tex=">" />, not <MathFormula tex="\ge" />)
                    because <MathFormula tex="\sin(\pi n) = 0" /> identically vanishes at <MathFormula tex="f_0 = f_s/2" />!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                People often mix up <strong>Nyquist rate</strong> and <strong>Nyquist frequency</strong>. Keep them crisp:
                Nyquist <em>rate</em> (<MathFormula tex="2B" />) is a property of the <em>signal</em>; Nyquist{' '}
                <em>frequency</em> (<MathFormula tex="f_s/2" />) is a property of the <em>sampler</em>.
              </p>
              <p>
                And remember the strict inequality: sampling a 6 Hz sine wave at 12 Hz can hit every zero-crossing
                <code>[0, 0, 0, 0, ...]</code>—erasing the signal completely!
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-2-1-diagram',
          title: 'Why Sampling Creates Spectral Replicas',
          subtitle: 'Multiplying by an impulse train in time copies the spectrum in frequency',
          tag: 'Diagram',
          visual: <SpectralReplicationSvg />,
          notes: (
            <>
              <p>
                When you sample at rate <MathFormula tex="f_s" />, mathematically you multiply{' '}
                <MathFormula tex="x(t)" /> by a comb of Dirac impulses spaced by <MathFormula tex="T_s = 1/f_s" />. By
                Fourier duality (Chapter 3), multiplying in time <strong>convolves</strong> in frequency—stamping
                identical copies of your spectrum centered at <MathFormula tex="0, \pm f_s, \pm 2f_s, \dots" />.
              </p>
              <p>
                In the <strong>top row</strong>, <MathFormula tex="f_s > 2B" /> leaves empty space (a{' '}
                <strong>guard band</strong>) between replicas. An ideal low-pass filter keeping only{' '}
                <MathFormula tex="[-f_s/2, +f_s/2]" /> recovers the exact original analog signal.
              </p>
              <p>
                In the <strong>bottom row</strong>, <MathFormula tex="f_s < 2B" /> makes neighboring replicas collide.
                Once those red triangles sum together, no algorithm—not even deep learning—can tell which part was the
                true baseband signal and which part leaked in from above <MathFormula tex="f_s/2" />!
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-2-1-worked',
          title: 'Worked Example: Calculating the Folded Alias Frequency',
          subtitle: 'Where does a 9 kHz or 14 kHz tone land at fs = 12 kHz?',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Alias Folding Formula by Hand (fs = 12 kHz, Nyquist = 6 kHz)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Formula for folded frequency inside [0, fs/2]',
                  tex: 'f_{\\text{alias}} = \\left| f_0 - k \\cdot f_s \\right|, \\qquad k = \\operatorname{round}\\!\\left(\\frac{f_0}{f_s}\\right)',
                  note: 'k is the nearest integer multiple of the sampling rate fs.',
                },
                {
                  label: 'Case A: f0 = 9 kHz sampled at fs = 12 kHz',
                  tex: 'k = \\operatorname{round}(9/12) = 1 \\implies f_{\\text{alias}} = |9 - 12| = 3\\text{ kHz}',
                  note: '9 kHz is 3 kHz above Nyquist (6 kHz), so it mirrors 3 kHz below Nyquist to 3 kHz (with inverted phase!).',
                },
                {
                  label: 'Case B: f0 = 14 kHz sampled at fs = 12 kHz',
                  tex: 'k = \\operatorname{round}(14/12) = 1 \\implies f_{\\text{alias}} = |14 - 12| = 2\\text{ kHz}',
                  note: '14 kHz wraps past fs = 12 kHz and appears as a +2 kHz tone with normal phase.',
                },
                {
                  label: 'Whittaker-Shannon ideal reconstruction formula',
                  tex: 'x(t) = \\sum_{n=-\\infty}^{\\infty} x[n]\\,\\operatorname{sinc}\\!\\left(\\frac{t - nT_s}{T_s}\\right), \\quad \\operatorname{sinc}(u) = \\frac{\\sin(\\pi u)}{\\pi u}',
                  note: 'Multiplying the spectrum by a brick-wall rect LPF is equivalent to interpolating with sinc pulses in time.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A helpful visual rule: imagine the spectrum printed on a strip of paper and folded like an accordion
                at every multiple of <MathFormula tex="f_s/2" /> (<MathFormula tex="6, 12, 18\text{ kHz}" />). Every
                frequency lands somewhere inside <MathFormula tex="[0, f_s/2]" />!
              </p>
              <p>
                That is why analog hardware engineers ALWAYS place an <strong>analog anti-aliasing low-pass filter</strong>{' '}
                <em>before</em> the ADC. CD audio samples at <strong>44.1 kHz</strong> instead of 40 kHz specifically to
                give the analog filter a <strong>2.05 kHz transition band</strong> (20 kHz to 22.05 kHz) to roll off
                sharply without needing an impossible brick-wall filter.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'quantization-dither-sigma-delta',
      number: '1.2.2',
      title: 'Quantization SQNR, Dithering & Sigma-Delta ADCs',
      depth: 'internals',
      summary:
        'Deriving the famous 6.02N + 1.76 dB rule, curing harmonic distortion with TPDF dither, and trading speed for bits with ΣΔ noise shaping.',
      terms: ['SQNR', 'ENOB', 'LSB', 'TPDF dither', 'oversampling', 'sigma-delta modulator', 'noise shaping'],
      slides: [
        {
          id: 'dsp-1-2-2-sqnr',
          title: 'Deriving the Famous 6.02N + 1.76 dB Rule',
          subtitle: 'Exact quantization noise power for an N-bit uniform ADC',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="SQNR of a Full-Scale Sine Wave in an N-Bit Uniform ADC"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define step size Δ (1 LSB) for peak amplitude A',
                  tex: '\\Delta = \\frac{2A}{2^N} = \\frac{A}{2^{N-1}}',
                  note: 'An N-bit ADC splits the full-scale range [-A, +A] into 2^N equal bins of width Δ.',
                },
                {
                  label: 'Model rounding error e[n] as Uniform[-Δ/2, +Δ/2]',
                  tex: 'P_q = \\mathbb{E}[e^2] = \\frac{1}{\\Delta}\\int_{-\\Delta/2}^{\\Delta/2} e^2\\,de = \\frac{\\Delta^2}{12}',
                  note: 'Valid when the signal spans many bins and does not clip.',
                },
                {
                  label: 'Compute average power of a full-scale sine wave',
                  tex: 'P_s = \\frac{A^2}{2} = \\frac{(2^{N-1}\\Delta)^2}{2} = \\frac{2^{2N}\\Delta^2}{8}',
                  note: 'A full-scale sine x(t) = A sin(ωt) has RMS amplitude A/√2, so power = A²/2.',
                },
                {
                  label: 'Take the ratio in decibels (dB)',
                  tex: '\\mathrm{SQNR} = 10\\log_{10}\\!\\left(\\frac{P_s}{P_q}\\right) = 10\\log_{10}\\!\\left(\\frac{3}{2}\\cdot 2^{2N}\\right) = 6.02\\,N + 1.76\\text{ dB}',
                  note: 'Every +1 bit of ADC resolution cuts quantization error in half and adds +6.02 dB of dynamic range!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Commit <strong>6.02 dB per bit</strong> to memory. A 16-bit CD ADC hits{' '}
                <MathFormula tex="6.02 \times 16 + 1.76 \approx 98.1\text{ dB}" /> theoretical dynamic range. A 24-bit
                studio ADC hits <MathFormula tex="\approx 146\text{ dB}" /> (though real thermal noise floors limit
                hardware to ~120–130 dB, giving ~20–21 <strong>ENOB</strong>—Effective Number of Bits).
              </p>
              <p>
                Beware the hidden assumption: that clean <code>Uniform[-Δ/2, Δ/2]</code> model breaks completely for{' '}
                <em>tiny</em> or periodic signals—turning random hiss into ugly metallic harmonics. That brings us to
                dithering!
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-2-2-dither-sd',
          title: 'Dithering & Sigma-Delta Oversampling',
          subtitle: 'Adding tiny noise to remove distortion—and shaping noise out of band',
          tag: 'Internals',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <SigmaDeltaBlockSvg />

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
                      TPDF Dithering (Before Quantizing)
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                      Add <strong>Triangular PDF</strong> noise (<MathFormula tex="U_1 + U_2 \in [-\Delta, +\Delta]" />)
                      before rounding. It costs <strong>+4.77 dB</strong> total noise floor, <em>but</em> makes both the
                      mean AND variance of quantization error completely independent of the input—erasing harmonic spurs
                      so quiet tails fade naturally into silence!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Oversampling Ratio (OSR) Gain
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5 }}>
                      Doubling <MathFormula tex="\mathrm{OSR} = f_s / (2B)" /> gains:
                      <br />• <strong>0th-order (plain):</strong> +3.0 dB (+0.5 bit/octave)
                      <br />• <strong>1st-order ΣΔ:</strong> +9.0 dB (+1.5 bits/octave)
                      <br />• <strong>2nd-order ΣΔ:</strong> +15.0 dB (+2.5 bits/octave)
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Why Modern 24-Bit Audio ADCs Use Only 1 to 5 Bits Inside">
                  Building a precision 24-bit resistor ladder in silicon is nearly impossible—resistors drift with
                  temperature. Instead, modern audio ADCs run a <strong>1-bit or multi-bit ΣΔ modulator</strong> at{' '}
                  <strong>OSR = 64×–256×</strong> (3–12 MHz), push quantization noise into the ultrasonic megahertz
                  band, and slice it off with a crisp digital decimation filter.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the ΣΔ diagram. The secret is the loop: the integrator accumulates past errors, so the
                1-bit quantizer&apos;s fast stream of <code>+1</code> and <code>-1</code> tracks the slow input average.
              </p>
              <p>
                Linearizing the quantizer as an additive error <MathFormula tex="q[n]" />, the input sees{' '}
                <MathFormula tex="\mathrm{STF}(z) = z^{-1}" /> (just a 1-sample delay), while the noise sees{' '}
                <MathFormula tex="\mathrm{NTF}(z) = 1 - z^{-1}" />—a <strong>high-pass filter</strong>! Low-frequency
                audio noise is pushed way up in frequency, where the teal digital low-pass filter deletes it.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-2-2-lab',
          title: 'Interactive Lab: Nyquist, Aliasing & SQNR',
          subtitle: 'Trigger aliasing, enable anti-aliasing LPF, add TPDF dither, and sweep OSR',
          tag: 'Interactive Lab',
          visual: <NyquistAliasingSqnrLab />,
          notes: (
            <>
              <p>
                Try the four presets first, then explore on your own:
              </p>
              <ul>
                <li>
                  Click <strong>Severe Alias (9 Hz @ 12 Hz)</strong>. Notice the dashed red 3 Hz wave passes through{' '}
                  <em>every single teal sample point</em> identically to the blue 9 Hz wave!
                </li>
                <li>
                  Toggle <strong>Anti-Alias LPF: ON</strong> to see how analog filtering attenuates out-of-band tones{' '}
                  <em>before</em> sampling so they cannot fold down.
                </li>
                <li>
                  Drop ADC bits to <strong>3 bits</strong>, toggle <strong>TPDF Dither</strong>, and then raise{' '}
                  <strong>OSR</strong> from 1× to 16× with <strong>ΣΔ 2nd-ord</strong> to watch ENOB climb dramatically.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'adc-code-triage-sota',
      number: '1.2.3',
      title: 'Production ADC Code, Triage & 2024–2026 SOTA',
      depth: 'sota',
      summary:
        'Safe fixed-point TPDF dithering in C, hardware pipeline tracing, Staff debugging checklist, and modern direct-RF/event-driven ADCs.',
      terms: ['fixed-point', 'Q1.15', 'saturation', 'aperture jitter', 'JESD204C', 'direct RF sampling'],
      slides: [
        {
          id: 'dsp-1-2-3-code',
          title: 'Production C: TPDF-Dithered Quantizer to Q1.15',
          subtitle: 'Preventing wraparound overflow and harmonic idle tones',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Float-to-Int16 Audio Quantizer with TPDF Dither"
              filename="quantize_q15.c"
              language="c"
              code={`#include <stdint.h>

static uint32_t xorshift32(uint32_t *state) {
    uint32_t x = *state;
    x ^= x << 13;
    x ^= x >> 17;
    x ^= x << 5;
    return *state = x;
}

int16_t float_to_q15_dithered(float sample, uint32_t *rng) {
    const float scale = 32768.0f;           /* 2^15 LSBs per full scale */
    float u1 = (xorshift32(rng) >> 8) * (1.0f / 16777216.0f) - 0.5f;
    float u2 = (xorshift32(rng) >> 8) * (1.0f / 16777216.0f) - 0.5f;
    float dither = u1 + u2;                 /* TPDF in [-1, +1] LSB */

    long q = lrintf(sample * scale + dither);
    if (q >  32767) return  32767;          /* saturate, NEVER wrap! */
    if (q < -32768) return -32768;
    return (int16_t)q;
}`}
              steps={[
                {
                  title: 'Branchless PRNG for Real-Time Audio',
                  lines: [3, 4, 5, 6, 7, 8, 9],
                  explanation: 'xorshift32 uses zero syscalls, zero locks, and runs in ~3 cycles on audio callbacks—safe for hard real-time threads.',
                  tag: 'Real-Time',
                },
                {
                  title: 'Scale to 16-Bit Signed Grid (Q1.15)',
                  lines: [12],
                  explanation: 'Multiplying [-1.0, +1.0) by 32768.0f aligns 1.0 LSB to integer step 1.',
                  tag: 'Scaling',
                },
                {
                  title: 'Construct TPDF Dither [-1, +1] LSB',
                  lines: [13, 14, 15],
                  explanation: 'Two independent uniform draws scaled to [-0.5, +0.5] sum to a triangular PDF of width 2 LSBs, whitening quantization error.',
                  tag: 'TPDF',
                },
                {
                  title: 'Round-to-Nearest + Hard Saturation',
                  lines: [17, 18, 19, 20],
                  explanation: 'Clamping to [-32768, 32767] prevents two\'s-complement wraparound (turning a loud +1.01 peak into an explosive -0.99 click!).',
                  tag: 'Safety',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice two classic real-time audio bugs avoided right here: using <code>rand()</code> (mutex contention
                in glibc!) and naive C casting <code>(int16_t)</code> (truncates toward zero and wraps around on
                overflow instead of saturating).
              </p>
              <p>
                Using <code>lrintf</code> rounds to the nearest integer (matching our mid-tread{' '}
                <MathFormula tex="[-\Delta/2, +\Delta/2]" /> error derivation), and clamping prevents catastrophic full-scale
                polarity flips.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-2-3-triage',
          title: 'Tracing an ADC Clipping / Aliasing Incident',
          subtitle: 'Step-by-step hardware-to-DSP signal chain state trace',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Sensor Pipeline Diagnostic (fs = 10 kHz, 12-bit ADC)"
              columns={['Stage / Metric', 'Measured Value', 'Status Note']}
              steps={[
                {
                  label: '1. Sensor Output',
                  summary: 'Normal 1.2 kHz vibration plus unexpected 8.8 kHz bearing whine',
                  status: 'normal',
                  state: {
                    'Primary Tone': '1.2 kHz (0.6 Vpp)',
                    'High-Freq Spur': '8.8 kHz (0.4 Vpp)',
                    'Analog LPF': 'Bypassed (jumper error)',
                    'ADC Output': 'Pending',
                  },
                },
                {
                  label: '2. Sampled at 10 kHz',
                  summary: '8.8 kHz violates fs/2 = 5 kHz and folds right onto 1.2 kHz!',
                  status: 'fault',
                  state: {
                    'Primary Tone': '1.2 kHz (true)',
                    'High-Freq Spur': 'Aliased → |8.8-10| = 1.2 kHz',
                    'Analog LPF': 'Bypassed (jumper error)',
                    'ADC Output': 'False amplitude beat at 1.2 kHz',
                  },
                },
                {
                  label: '3. Fix: Restore 4 kHz LPF',
                  summary: '5th-order Butterworth LPF gives -34 dB at 8.8 kHz before ADC',
                  status: 'ok',
                  state: {
                    'Primary Tone': '1.2 kHz (0.6 Vpp, -0.02 dB)',
                    'High-Freq Spur': 'Attenuated to 0.008 Vpp',
                    'Analog LPF': 'Enabled (fc = 4.0 kHz)',
                    'ADC Output': 'Clean 1.2 kHz, ENOB = 10.6 bits',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Staff-level triage tip: whenever a spectrum analyzer shows an unexplained low-frequency tone that{' '}
                <em>moves downward when physical RPM increases</em>, suspect <strong>aliasing immediately</strong>!
                Also check <strong>aperture jitter</strong> <MathFormula tex="\sigma_t" /> on high-frequency ADCs: the
                jitter SNR ceiling is <MathFormula tex="\mathrm{SNR}_j = -20\log_{10}(2\pi f_{\text{in}} \sigma_t)" />.
              </p>
            </>
          ),
        },
        {
          id: 'dsp-1-2-3-sota',
          title: '2024–2026 SOTA & Check Questions',
          subtitle: 'Modern converter architectures and chapter mastery checks',
          tag: 'SOTA & Check',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MetricChart
                title="Representative ADC Architectures & ENOB vs. Speed (2025)"
                defaultScale="log"
                items={[
                  { label: 'ΣΔ Precision Audio', sublabel: '192 kSPS, ~21 ENOB', value: 192000, displayValue: '0.19 MSPS', tone: 'teal' },
                  { label: 'SAR Industrial (20-bit)', sublabel: '1–5 MSPS, low latency', value: 5000000, displayValue: '5 MSPS', tone: 'ok' },
                  { label: 'Pipelined SDR (16-bit)', sublabel: '250 MSPS', value: 250000000, displayValue: '250 MSPS', tone: 'accent' },
                  { label: 'Direct RF JESD204C', sublabel: '10+ GSPS (5G/Radar)', value: 10000000000, displayValue: '10 GSPS', tone: 'purple' },
                ]}
                footnote="Time-interleaved RF ADCs sample C-band signals directly, moving down-conversion into digital silicon."
              />

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <CheckQuestion
                    prompt="A 10-bit uniform ADC digitizes a full-scale sine wave with ideal rounding. What is its theoretical SQNR?"
                    options={[
                      { id: 'a', label: '31.9 dB', detail: 'Too low (closer to 5-bit)' },
                      { id: 'b', label: '49.9 dB', detail: 'That corresponds to 8 bits' },
                      { id: 'c', label: '61.96 dB', detail: '6.02 × 10 + 1.76 = 61.96 dB' },
                      { id: 'd', label: '74.0 dB', detail: 'That corresponds to 12 bits' },
                    ]}
                    correctId="c"
                    explanation="Applying SQNR = 6.02N + 1.76 dB with N = 10 gives 60.20 + 1.76 = 61.96 dB."
                  />
                  <CheckQuestion
                    prompt="An un-filtered 17 kHz interferer enters an ADC sampling at fs = 20 kHz. At what frequency does the alias appear in [0, 10 kHz]?"
                    options={[
                      { id: 'a', label: '7 kHz', detail: '17 - 10 (wrong folding rule)' },
                      { id: 'b', label: '10 kHz', detail: 'Nyquist frequency, not folded spur' },
                      { id: 'c', label: '8.5 kHz', detail: '17 / 2 (halving error)' },
                      { id: 'd', label: '3 kHz', detail: '|17 - 1 × 20| = 3 kHz' },
                    ]}
                    correctId="d"
                    explanation="Using f_alias = |f0 - k·fs| with k = round(17/20) = 1 gives |17 - 20| = 3 kHz."
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the huge speed-vs.-resolution frontier in modern ADCs: <strong>ΣΔ</strong> dominates audio and
                metrology (20+ ENOB, sub-MHz), <strong>SAR</strong> wins zero-latency control loops, and{' '}
                <strong>time-interleaved direct-RF ADCs</strong> with <strong>JESD204C</strong> serial lanes push past
                10 GSPS for phased-array radar and 6G research.
              </p>
              <p>
                Complete both Check Questions to lock in your Chapter 1 mastery—next up, Chapter 2 introduces{' '}
                <strong>LTI Systems, Convolution &amp; Stability</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
