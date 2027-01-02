import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function NobleIdentitiesSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="First and second Noble identities for moving downsamplers and upsamplers through filters"
    >
      {/* Top Row: Downsampling Noble Identity */}
      <rect x="20" y="16" width="740" height="84" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="38" y="38" fontSize="11.2" fontWeight="700" fill="var(--accent)">Noble Identity 1 (Decimation — Push ↓M LEFT to Run Filter Slower!)</text>
      <rect x="52" y="49" width="110" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="107" y="71" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--accent)">H(zᴹ)</text>
      <line x1="162" y1="67" x2="205" y2="67" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="205" y="49" width="54" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="232" y="71" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">↓M</text>

      <text x="330" y="72" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--ok)">≡</text>

      <rect x="400" y="49" width="54" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="427" y="71" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">↓M</text>
      <line x1="454" y1="67" x2="497" y2="67" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="497" y="49" width="110" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="552" y="71" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--ok)">H(z)</text>
      <text x="684" y="71" textAnchor="middle" fontSize="10.2" fill="var(--ok)" fontWeight="600">M× fewer MACs/sec!</text>

      {/* Bottom Row: Upsampling Noble Identity */}
      <rect x="20" y="114" width="740" height="84" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="38" y="136" fontSize="11.2" fontWeight="700" fill="var(--purple)">Noble Identity 2 (Interpolation — Push ↑L RIGHT to Filter Before Zero-Stuffing!)</text>
      <rect x="52" y="147" width="54" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="79" y="169" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">↑L</text>
      <line x1="106" y1="165" x2="149" y2="165" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="149" y="147" width="110" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="204" y="169" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--purple)">H(zᴸ)</text>

      <text x="330" y="170" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--ok)">≡</text>

      <rect x="400" y="147" width="110" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="455" y="169" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--ok)">H(z)</text>
      <line x1="510" y1="165" x2="553" y2="165" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="553" y="147" width="54" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="580" y="169" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">↑L</text>
      <text x="684" y="169" textAnchor="middle" fontSize="10.2" fill="var(--ok)" fontWeight="600">No zero multiplies!</text>
    </svg>
  );
}

function PolyphaseDecimatorSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="3-phase polyphase decimator architecture splitting input into 3 parallel low-rate streams"
    >
      <text x="24" y="112" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">x[n]</text>
      <line x1="62" y1="108" x2="108" y2="108" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="108" y1="44" x2="108" y2="172" stroke="var(--text-muted)" strokeWidth="1.6" />

      {/* Delay taps */}
      <line x1="108" y1="44" x2="210" y2="44" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="132" y="92" width="44" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="154" y="112" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">z⁻¹</text>
      <line x1="176" y1="108" x2="210" y2="108" stroke="var(--text-muted)" strokeWidth="1.5" />
      <rect x="132" y="156" width="44" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="154" y="176" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">z⁻²</text>
      <line x1="176" y1="172" x2="210" y2="172" stroke="var(--text-muted)" strokeWidth="1.5" />

      {/* Downsamplers BEFORE filters! */}
      {[44, 108, 172].map((y, i) => (
        <g key={i}>
          <rect x="210" y={y - 18} width="52" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
          <text x="236" y={y + 4} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">↓3</text>
          <line x1="262" y1={y} x2="318" y2={y} stroke="var(--text-muted)" strokeWidth="1.5" />
          <rect x="318" y={y - 20} width="175" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x="405" y={y + 4} textAnchor="middle" fontSize="11.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
            E{i}(z) = h[{i}], h[{i + 3}], …
          </text>
          <line x1="493" y1={y} x2="575" y2={y} stroke="var(--text-muted)" strokeWidth="1.5" />
        </g>
      ))}
      <line x1="575" y1="44" x2="575" y2="172" stroke="var(--text-muted)" strokeWidth="1.5" />
      <circle cx="575" cy="108" r="16" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="575" y="113" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--accent)">+</text>
      <line x1="591" y1="108" x2="646" y2="108" stroke="var(--text-muted)" strokeWidth="1.6" />
      <text x="656" y="112" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">y[m] (fs/3)</text>

      <text x="390" y="206" textAnchor="middle" fontSize="10.8" fill="var(--text-secondary)">
        Every sub-filter Eₖ(z) runs at fs/3 on 1/3 of the taps — exact mathematical equivalence, 3× fewer multiplications!
      </text>
    </svg>
  );
}

export const dsp08PolyphaseAndNobleTopic: Topic = {
  id: 'polyphase-and-noble',
  number: '8.1',
  title: 'Decimation, Noble Identities & Polyphase Filters',
  summary:
    'Preventing spectral folding and imaging during rate conversion, pushing compressors and expanders across filters using the Noble Identities, and deriving polyphase decomposition for M× compute savings.',
  status: 'ready',
  sections: [
    {
      id: 'decimation-interpolation-noble',
      number: '8.1',
      title: 'Decimation, Interpolation & the Noble Identities',
      depth: 'concept',
      summary:
        'Why naive downsampling destroys audio via aliasing, how upsampling introduces mirror images, hand-worked 6-sample rate changes, and the Noble Identities.',
      terms: ['Decimation', 'Interpolation', 'Anti-Aliasing', 'Anti-Imaging', 'Noble Identities'],
      slides: [
        {
          id: 'multirate-primer',
          title: 'Why Changing Sample Rates Breaks Naive Code',
          subtitle: 'Motivating problem and plain-English vocabulary primer',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'Always low-pass BEFORE downsampling (kill aliases) and low-pass AFTER upsampling (kill spectral images).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Downsampling (↓M) & Decimation</div>
                  <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55 }}>
                    Dropping every M-th sample without filtering folds frequencies above <code>π/M</code> straight back
                    into your passband (<strong>aliasing</strong>). A <strong>decimator</strong> places an anti-aliasing
                    LPF (cutoff <code>π/M</code>) <em>before</em> <code>↓M</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Upsampling (↑L) & Interpolation</div>
                  <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55 }}>
                    Inserting <code>L - 1</code> zeros between samples creates <code>L - 1</code> mirrored copies of the
                    spectrum (<strong>images</strong>) above <code>π/L</code>. An <strong>interpolator</strong> follows{' '}
                    <code>↑L</code> with an anti-imaging LPF (gain L, cutoff <code>π/L</code>).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Hand-Worked 6-Sample Trace (M = 2, L = 2)</div>
                  <div className="kv-list mono" style={{ fontSize: '0.82rem', lineHeight: 1.65 }}>
                    <div className="kv-row"><span>Input x[n]:</span><span>[ <strong>2, 4, 6, 8, 10, 12</strong> ]</span></div>
                    <div className="kv-row"><span>Raw ↓2 (keep even n):</span><span>[ <strong>2, 6, 10</strong> ] (half the length!)</span></div>
                    <div className="kv-row"><span>Raw ↑2 (zero-stuff):</span><span>[ <strong>2, 0, 6, 0, 10, 0</strong> ] (energy halved → LPF gain = 2!)</span></div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Don't Compute Samples You Throw Away!">
                  Running a 100-tap FIR at 192 kHz and throwing away 3 of every 4 outputs wastes <strong>75%</strong> of
                  your CPU and battery. Polyphase decomposition eliminates every single wasted multiply!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Sample-rate conversion happens everywhere: CD audio (44.1 kHz) into video (48 kHz), 2.4 GSPS RF ADCs
                down to 20 MHz Wi-Fi baseband, and 48 kHz mics down to 16 kHz Whisper ASR models.
              </p>
              <p>
                Notice the subtle <strong>gain = L</strong> factor in interpolation: inserting <code>L - 1</code> zeros
                shrinks the average amplitude by <code>1/L</code>, so the anti-imaging filter multiplies by <code>L</code>{' '}
                to restore the original signal level.
              </p>
            </>
          ),
        },
        {
          id: 'noble-identities-slide',
          title: 'The Two Noble Identities: Moving Rate Changes Past Filters',
          subtitle: 'The exact algebraic license behind every fast multirate system',
          tag: 'Diagram',
          visual: <NobleIdentitiesSvg />,
          notes: (
            <>
              <p>
                Think of the two Noble Identities as algebraic rewrite rules for block diagrams:
              </p>
              <ul>
                <li><strong>Decimation (top):</strong> You may slide <code>↓M</code> to the <em>left</em> of a filter as long as every delay <code>z⁻ᴹ</code> simplifies to <code>z⁻¹</code>.</li>
                <li><strong>Interpolation (bottom):</strong> You may slide <code>↑L</code> to the <em>right</em> of a filter as long as every delay <code>z⁻ᴸ</code> simplifies to <code>z⁻¹</code>.</li>
              </ul>
              <p>
                A general LPF <code>H(z)</code> does not only contain powers of <code>z⁻ᴹ</code>—so how do we make the
                Noble Identities apply to <em>any</em> FIR? We split <code>H(z)</code> into <strong>M polyphase sub-filters</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'noble-check-1',
          title: 'Concept Check: Anti-Aliasing & Interpolation Gain',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You want to upsample a 16 kHz speech stream to 48 kHz (L = 3) with unit peak amplitude preserved. Which pipeline is correct?"
              options={[
                { id: 'a', label: 'Insert 2 zeros between samples, then apply a low-pass filter with cutoff π/3 and DC gain = 3.' },
                { id: 'b', label: 'Apply a low-pass filter at cutoff π/3 with gain = 1, then insert 2 zeros.' },
                { id: 'c', label: 'Insert 3 zeros between samples, then apply a high-pass filter with cutoff π/3.' },
                { id: 'd', label: 'Repeat every sample 3 times with no filtering — zero imaging occurs.' },
              ]}
              correctId="a"
              explanation="Upsampling by L = 3 inserts L - 1 = 2 zeros between input samples, introducing two spectral images above π/3 and scaling amplitude by 1/3. The anti-imaging LPF must cut off at π/3 with DC gain L = 3 to restore original amplitude."
            />
          ),
          notes: (
            <p>
              Sample-and-hold (repeating samples 3 times) acts like a crude boxcar LPF (sinc response) which leaves
              noticeable high-frequency images and passband droop—never good enough for audio or RF without follow-up
              filtering.
            </p>
          ),
        },
      ],
    },
    {
      id: 'polyphase-decomposition',
      number: '8.2',
      title: 'Polyphase Decomposition & Compute Savings',
      depth: 'mechanism',
      summary:
        'Decompose any FIR impulse response into M interleaved phases, apply Noble Identity 1 to run every sub-filter at the lower rate, and trace a C polyphase decimator.',
      terms: ['Polyphase Decomposition', 'Type-1 Polyphase', 'Commutator', 'MAC Reduction'],
      slides: [
        {
          id: 'polyphase-worked',
          title: 'Splitting a Filter into M Phases (Worked 6-Tap, M = 3 Example)',
          subtitle: 'Every tap stays — only the execution rate drops by M×',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Prototype FIR: h = [h₀, h₁, h₂, h₃, h₄, h₅] · Factor M = 3</div>
                <MathFormula display tex="H(z) = E_0(z^3) + z^{-1} E_1(z^3) + z^{-2} E_2(z^3)" />
                <div className="kv-list mono" style={{ fontSize: '0.83rem', marginTop: '0.5rem' }}>
                  <div className="kv-row"><span>Phase 0 — E₀(z):</span><span>h₀ + h₃ z⁻¹ (taps: [h₀, h₃])</span></div>
                  <div className="kv-row"><span>Phase 1 — E₁(z):</span><span>h₁ + h₄ z⁻¹ (taps: [h₁, h₄])</span></div>
                  <div className="kv-row"><span>Phase 2 — E₂(z):</span><span>h₂ + h₅ z⁻¹ (taps: [h₂, h₅])</span></div>
                </div>
              </div>
              <PolyphaseDecimatorSvg />
            </div>
          ),
          notes: (
            <>
              <p>
                Stare at the equation <code>H(z) = E₀(z³) + z⁻¹E₁(z³) + z⁻²E₂(z³)</code>. Every single sub-filter{' '}
                <code>E_k</code> is now a pure function of <code>z³</code>—exactly the shape required by{' '}
                <strong>Noble Identity 1</strong>!
              </p>
              <p>
                Sliding <code>↓3</code> to the left of each <code>E_k(z³)</code> drops the clock rate of all arithmetic
                by 3× while producing the <em>exact same output bits</em> as the naive high-rate filter followed by
                downsampling.
              </p>
            </>
          ),
        },
        {
          id: 'polyphase-mac-chart',
          title: 'Compute Impact & C Polyphase Decimator Walkthrough',
          subtitle: 'K-tap FIR decimating by M drops from K·fs to K·fs / M MACs/sec',
          tag: 'Code & Perf',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="MACs / Output Sample (96-Tap FIR, Decimate by M = 8)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Naive (Filter @ fs, then ↓8)', sublabel: 'Throws away 7 of every 8 outputs', value: 768, displayValue: '768 MACs', tone: 'danger' },
                  { label: 'Polyphase Decimator', sublabel: 'Computes only kept outputs at fs/8', value: 96, displayValue: '96 MACs (8× faster!)', tone: 'ok' },
                ]}
              />
              <CodeWalkthrough
                title="Polyphase FIR Decimator (M Phases, K Taps)"
                filename="poly_decim.c"
                language="c"
                code={`// Process M new input samples x[0..M-1] -> emit 1 output y
float polyphase_decimate(const float *h, float *state,
                         const float *x, int M, int sub_len) {
    // Shift M newest samples into the front (reversed time order)
    int total = M * sub_len;
    for (int i = total - 1; i >= M; --i) state[i] = state[i - M];
    for (int i = 0; i < M; ++i)          state[i] = x[M - 1 - i];

    float acc = 0.0f;
    for (int p = 0; p < M; ++p) {
        for (int k = 0; k < sub_len; ++k) {
            acc += h[p + k * M] * state[p + k * M];
        }
    }
    return acc; // Exact dot product executed only once per M inputs!
}`}
                steps={[
                  {
                    title: 'Ingest M samples per output',
                    lines: [5, 7],
                    explanation: 'Buffers one block of M input samples before computing a single dot product (in production, use a ring buffer to eliminate the shift copy).',
                  },
                  {
                    title: 'Phase-strided accumulation',
                    lines: [9, 14],
                    explanation: 'Iterates over all M polyphase branches E_p(z), accumulating K = M * sub_len products once per output sample rather than M times.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Real-world libraries like <strong>liquid-dsp</strong>, <strong>GNU Radio</strong>, <strong>SoX</strong>,
              and <strong>WebRTC AudioResampler</strong> pair polyphase filter banks with SIMD dot-products (AVX2 / NEON)
              to convert millions of samples per second using negligible CPU.
            </p>
          ),
        },
        {
          id: 'poly-check-2',
          title: 'Concept Check: Polyphase Efficiency',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An SDR receiver needs to decimate a 12 MHz complex baseband stream by M = 12 using a 120-tap FIR filter. How many complex MAC operations per second does a polyphase decimator execute?"
              options={[
                { id: 'a', label: '1,440 million MAC/s (120 × 12M).' },
                { id: 'b', label: '120 million MAC/s (120 taps × 1M output samples/s).' },
                { id: 'c', label: '10 million MAC/s (120 / 12 × 1M output samples/s).' },
                { id: 'd', label: '1,000 MAC/s (polyphase drops taps by M²).' },
              ]}
              correctId="b"
              explanation="Output rate is 12 MHz / 12 = 1 MHz. Polyphase computes all 120 taps only once per output sample: 120 × 1 MHz = 120 million MAC/s — a 12× reduction from the naive 1,440 million MAC/s!"
            />
          ),
          notes: (
            <p>
              Watch out for option C—that is a common mental slip! Each of the <code>M = 12</code> phases has{' '}
              <code>120 / 12 = 10</code> taps, and <em>all 12 phases</em> sum together for each output sample, so total
              taps per output is still <code>12 × 10 = 120</code>. The speedup comes from running at <code>fs / M</code>,
              not shrinking the tap count.
            </p>
          ),
        },
      ],
    },
  ],
};
