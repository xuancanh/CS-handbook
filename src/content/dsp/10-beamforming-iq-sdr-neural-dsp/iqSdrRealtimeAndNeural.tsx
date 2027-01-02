import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { ArrayBeamformingIqLab } from './labs/ArrayBeamformingIqLab';

function IqMixerSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Quadrature IQ receiver splitting RF input into cosine I arm and negative sine Q arm with low-pass filters"
    >
      <text x="20" y="96" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">r(t) RF</text>
      <line x1="78" y1="92" x2="128" y2="92" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="128" y1="44" x2="128" y2="140" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="128" y1="44" x2="214" y2="44" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="128" y1="140" x2="214" y2="140" stroke="var(--text-muted)" strokeWidth="1.6" />

      {/* Mixers */}
      <circle cx="234" cy="44" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="234" y="49" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent)">×</text>
      <circle cx="234" cy="140" r="18" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="234" y="145" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--purple)">×</text>

      {/* LO Labels */}
      <text x="234" y="16" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--accent)">2 cos(ω_c t)</text>
      <text x="234" y="176" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--purple)">-2 sin(ω_c t)</text>

      {/* LPFs */}
      <line x1="252" y1="44" x2="318" y2="44" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="252" y1="140" x2="318" y2="140" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="318" y="24" width="128" height="40" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="382" y="48" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">LPF (kill 2ω_c)</text>
      <rect x="318" y="120" width="128" height="40" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="382" y="144" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">LPF (kill 2ω_c)</text>

      {/* Complex out */}
      <line x1="446" y1="44" x2="508" y2="44" stroke="var(--text-muted)" strokeWidth="1.5" />
      <line x1="446" y1="140" x2="508" y2="140" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="508" y="26" width="236" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="626" y="48" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent)">I(t) = In-Phase (Real)</text>
      <rect x="508" y="122" width="236" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.3" />
      <text x="626" y="144" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--purple)">Q(t) = Quadrature (Imag)</text>

      <text x="626" y="96" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        z(t) = I(t) + j·Q(t) = A(t) e^(jφ(t))
      </text>
    </svg>
  );
}

function HybridNeuralDspSvg() {
  const stages = [
    { x: 24, w: 122, title: '48 kHz Mic', sub: '20 ms / 10 ms hop', color: 'accent' },
    { x: 170, w: 132, title: 'DSP Front-End', sub: 'STFT + Bark Bands', color: 'ok' },
    { x: 326, w: 146, title: 'Tiny Neural Net', sub: 'GRU / Pitch Gains', color: 'purple' },
    { x: 496, w: 128, title: 'DSP Comb/Mask', sub: 'Apply 22 gains', color: 'teal' },
    { x: 648, w: 108, title: 'iSTFT Out', sub: 'Clean Speech', color: 'accent' },
  ];
  return (
    <svg
      viewBox="0 0 780 128"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Hybrid neural-DSP architecture like RNNoise combining classical STFT and Bark bands with a tiny GRU gain estimator"
    >
      {stages.map((s, i) => (
        <g key={s.title}>
          <rect
            x={s.x}
            y="24"
            width={s.w}
            height="64"
            rx="8"
            fill={`var(--${s.color}-soft)`}
            stroke={`var(--${s.color})`}
            strokeWidth="1.5"
          />
          <text x={s.x + s.w / 2} y="51" textAnchor="middle" fontSize="11" fontWeight="700" fill={`var(--${s.color})`}>{s.title}</text>
          <text x={s.x + s.w / 2} y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">{s.sub}</text>
          {i < stages.length - 1 && (
            <text x={s.x + s.w + 12} y="60" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--text-muted)">→</text>
          )}
        </g>
      ))}
      <text x="390" y="112" textAnchor="middle" fontSize="10.6" fill="var(--text-secondary)">
        Classical DSP keeps phase & math cheap; the neural net only predicts 22 smooth perceptual gains (RNNoise: ~87k params!).
      </text>
    </svg>
  );
}

export const dsp10IqSdrRealtimeAndNeuralTopic: Topic = {
  id: 'iq-sdr-realtime-and-neural',
  number: '10.2',
  title: 'IQ SDR, Lock-Free Audio, WebRTC AEC & Neural DSP',
  summary:
    'Complex IQ baseband & Costas PLL carrier recovery, interactive Array Beamforming + IQ Lab, lock-free SPSC audio ring buffers, WebRTC AEC3 architecture, and 2024–2026 hybrid neural-DSP (RNNoise, DAC/RVQ codecs, FMCW radar).',
  status: 'ready',
  sections: [
    {
      id: 'iq-costas-pll',
      number: '10.3',
      title: 'IQ Baseband, Quadrature Mixing & Costas PLL Carrier Recovery',
      depth: 'mechanism',
      summary:
        'Why RF modems split signals into In-Phase (I) and Quadrature (Q) streams, how Costas loops track frequency/phase offsets without a pilot tone, and live interactive lab.',
      terms: ['IQ Baseband', 'Analytic Signal', 'Costas Loop', 'QPSK', 'Carrier Recovery'],
      slides: [
        {
          id: 'iq-mixer-slide',
          title: 'Why Radios Use Complex IQ Numbers (I + jQ)',
          subtitle: 'Separating positive and negative baseband frequencies cleanly',
          tag: 'Architecture',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <IqMixerSvg />
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">QPSK Costas PLL Error Detector</div>
                  <MathFormula display tex="e[n] = \operatorname{sgn}(I_n)\cdot Q_n - \operatorname{sgn}(Q_n)\cdot I_n" />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.84rem', lineHeight: 1.55 }}>
                    Even with a frequency offset spinning the constellation into a donut, this decision-directed phase
                    detector pulls <strong>I + jQ</strong> right back onto the 4 stationary corners <code>(±1 ± j)/√2</code>{' '}
                    with <em>zero wasted pilot carrier power</em> (modulo 90° phase ambiguity resolved by differential coding
                    or sync word).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                With a single real cosine mixer, signals at <code>f_c + 1 kHz</code> and <code>f_c - 1 kHz</code> fold
                directly on top of each other after down-conversion—you literally cannot tell upper sideband from lower
                sideband!
              </p>
              <p>
                Multiplying by <em>both</em> <code>cos(ω_c t)</code> and <code>-sin(ω_c t)</code> forms the complex
                envelope <code>I + jQ = e^(j Δω t)</code>, preserving the sign of frequency offset so every modern radio
                (Wi-Fi, 5G, Bluetooth, GPS, Starlink) operates on complex IQ streams.
              </p>
            </>
          ),
        },
        {
          id: 'array-iq-interactive-lab',
          title: 'Interactive Lab: ULA Beamforming (DAS vs. MVDR) & IQ Costas PLL',
          subtitle: 'Switch between both tabs to explore grating lobes, nulling, and carrier lock-in',
          tag: 'Interactive Lab',
          visual: <ArrayBeamformingIqLab />,
          notes: (
            <>
              <p>Explore both tabs:</p>
              <ol>
                <li><strong>ULA Beamforming:</strong> Drag <strong>d/λ</strong> above 0.50 to watch spatial grating lobes erupt! Pull <strong>Interferer θᵢ</strong> around and watch MVDR carve out a sharp deep null right on θᵢ while keeping Target θ₀ locked near 0 dB.</li>
                <li><strong>IQ &amp; Costas PLL:</strong> Raise <strong>Freq Offset Δω</strong> to spin the red unlocked constellation into a ring, then tune <strong>PLL Loop BW</strong> to watch the green QPSK clusters snap tightly into the 4 corners!</li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'lockfree-audio-and-webrtc-aec',
      number: '10.4',
      title: 'Lock-Free Real-Time Audio Rings & WebRTC AEC3',
      depth: 'internals',
      summary:
        'Meeting sub-5 ms audio callback deadlines with zero mutexes, zero mallocs, and acquire/release SPSC ring buffers—plus how WebRTC AEC3 cancels acoustic echo at scale.',
      terms: ['Lock-Free Ring Buffer', 'SPSC', 'Real-Time Priority', 'WebRTC AEC3', 'PBFDAF'],
      slides: [
        {
          id: 'lockfree-spsc-code',
          title: 'Real-Time Audio Golden Rule: Never Lock, Allocate, or Log',
          subtitle: 'Single-Producer Single-Consumer (SPSC) lock-free ring buffer in C11',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Lock-Free SPSC Audio Ring Buffer (C11 Atomics)"
              filename="spsc_audio_ring.c"
              language="c"
              code={`#include <stdatomic.h>
#include <stddef.h>

typedef struct {
    float *buf;
    size_t mask; // capacity MUST be a power of 2 (cap - 1)
    _Alignas(64) atomic_size_t write_idx; // separate cache line!
    _Alignas(64) atomic_size_t read_idx;  // avoid false sharing
} SpscRing;

int ring_push(SpscRing *r, float sample) {
    size_t w = atomic_load_explicit(&r->write_idx, memory_order_relaxed);
    size_t rd = atomic_load_explicit(&r->read_idx, memory_order_acquire);
    if (w - rd >= r->mask + 1) return 0; // full: drop gracefully, never block!
    r->buf[w & r->mask] = sample;
    atomic_store_explicit(&r->write_idx, w + 1, memory_order_release);
    return 1;
}`}
              steps={[
                {
                  title: 'Prevent cache-line false sharing',
                  lines: [7, 8],
                  explanation: '_Alignas(64) keeps producer write_idx and consumer read_idx on separate 64-byte CPU cache lines so cores do not ping-pong invalidations.',
                },
                {
                  title: 'Acquire / Release memory ordering',
                  lines: [12, 16],
                  explanation: 'The sample write to r->buf[...] MUST become visible before write_idx increments. memory_order_release guarantees that ordering with zero mutexes or full fences on x86/ARM.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              If your audio callback blocks on a mutex held by a lower-priority UI or garbage-collector thread,{' '}
              <strong>priority inversion</strong> makes the hardware DAC drain empty—producing an unmistakable crackle
              or pop (xrun)! An SPSC lock-free ring buffer lets the real-time thread stay strictly wait-free in bounded
              nanoseconds.
            </p>
          ),
        },
        {
          id: 'webrtc-aec3-and-check',
          title: 'WebRTC AEC3 Architecture & Concept Check',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="production" title="Inside WebRTC AEC3 (Production Call Pipeline)">
                Runs <strong>dual-path partitioned frequency-domain NLMS (PBFDAF)</strong> across 64-sample blocks:
                a fast shadow filter adapts aggressively while a stable main filter outputs audio, paired with a
                histogram-based delay estimator, clock-drift resilience, and a comfort-noise + residual echo suppressor.
              </Callout>
              <CheckQuestion
                prompt="In a C11 lock-free SPSC audio ring buffer passing PCM samples from a DSP thread to the hardware audio callback, why do we use memory_order_release when storing write_idx?"
                options={[
                  { id: 'a', label: 'It automatically resizes the buffer if it overflows.' },
                  { id: 'b', label: 'It guarantees the PCM sample write into r->buf finishes and becomes visible to the consumer BEFORE the incremented write_idx is published.' },
                  { id: 'c', label: 'It locks the OS scheduler so no other thread runs.' },
                  { id: 'd', label: 'It converts int16 samples to float32 in hardware.' },
                ]}
                correctId="b"
                explanation="Without release/acquire pairing, the CPU or compiler could reorder storing write_idx BEFORE writing r->buf[w & mask], causing the audio callback to read stale uninitialized garbage!"
              />
            </div>
          ),
          notes: (
            <p>
              Pair <code>memory_order_release</code> on the producer store with <code>memory_order_acquire</code> on the
              consumer load of <code>write_idx</code>—that single happens-before edge replaces an entire mutex!
            </p>
          ),
        },
      ],
    },
    {
      id: 'hybrid-neural-dsp-sota',
      number: '10.5',
      title: 'Hybrid Neural-DSP: RNNoise, Neural Codecs (DAC) & FMCW Radar',
      depth: 'sota',
      summary:
        'Combining classical spectral geometry with tiny real-time neural nets (RNNoise, DeepFilterNet), discrete RVQ neural audio codecs (EnCodec/DAC), and automotive FMCW range-Doppler 2D FFT radar.',
      terms: ['RNNoise', 'DeepFilterNet', 'DAC', 'RVQ', 'FMCW Radar', 'Range-Doppler FFT'],
      slides: [
        {
          id: 'hybrid-neural-dsp-arch',
          title: '2024–2026 SOTA: Why Hybrid Neural-DSP Beats Pure End-to-End Models',
          subtitle: 'Let classical DSP handle transforms, phase, and pitch combs; let tiny NNs predict gains',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HybridNeuralDspSvg />
              <div className="lab-grid-2">
                <Callout kind="research" title="Neural Audio Codecs (EnCodec, DAC, Mimi)">
                  Descript Audio Codec (<strong>DAC</strong>) and Meta&apos;s EnCodec compress 24–44.1 kHz audio down to{' '}
                  <strong>1.5–8 kbps</strong> using convolutional encoders + <strong>Residual Vector Quantization (RVQ)</strong>,
                  enabling speech/audio LLMs to generate natural sound as discrete tokens!
                </Callout>
                <Callout kind="production" title="FMCW Automotive Radar (2D FFT Pipeline)">
                  77 GHz chirp radar mixes TX and RX chirps to produce a beat frequency proportional to{' '}
                  <strong>range</strong>. Stack <code>M</code> consecutive chirps: FFT #1 along fast-time measures{' '}
                  <em>range</em>; FFT #2 along slow-time measures <em>Doppler velocity</em>; CFAR detects targets!
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the unifying theme across the entire 10-chapter Signal Processing handbook: modern AI did{' '}
                <em>not</em> erase classical DSP—it <strong>amplified</strong> it!
              </p>
              <ul>
                <li><strong>RNNoise / DeepFilterNet</strong> operate on Bark/ERB filterbank bands using classic STFT overlap-add so they run effortlessly on a single laptop CPU core at &lt;20 ms latency.</li>
                <li><strong>Audio LLMs</strong> tokenize sound via RVQ codecs trained with multi-scale STFT/Mel losses.</li>
                <li><strong>Autonomous driving &amp; robotics</strong> rely on 2D/3D range-Doppler-angle FFTs plus MUSIC/MIMO beamforming before any perception transformer sees the point cloud.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'ch10-final-check',
          title: 'Final Check: FMCW Radar & Hybrid Neural-DSP',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In an automotive 77 GHz FMCW radar processing cube (fast-time samples × chirps × RX antennas), what does the 2nd FFT across consecutive chirps (slow-time axis) measure?"
              options={[
                { id: 'a', label: 'Sensor supply voltage ripple.' },
                { id: 'b', label: 'Target DC radar cross-section color.' },
                { id: 'c', label: 'Audio sampling clock skew.' },
                { id: 'd', label: 'Target radial velocity via the chirp-to-chirp Doppler phase shift.' },
              ]}
              correctId="d"
              explanation="Range FFT (fast-time) isolates each range bin; a moving target shifts phase slightly from chirp to chirp proportional to its radial velocity (Doppler effect), so the 2nd FFT across chirps produces the 2D Range-Doppler map."
            />
          ),
          notes: (
            <p>
              Congratulations on completing Chapters 6–10 of Signal Processing! You now command the full stack from
              Gabor uncertainty and wavelets through fixed-point IIR/SOS, polyphase/CIC/Farrow multirate pipelines,
              Wiener/LMS/RLS adaptive filters, MVDR/MUSIC arrays, IQ Costas SDRs, lock-free audio, and hybrid neural-DSP.
            </p>
          ),
        },
      ],
    },
  ],
};
