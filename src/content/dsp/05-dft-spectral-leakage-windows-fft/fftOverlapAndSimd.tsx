import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

const C_FFT_CODE = `void fft_radix2_dit(double *re, double *im, size_t n) {
    // 1. In-place bit-reversal permutation
    for (size_t i = 1, j = 0; i < n; i++) {
        size_t bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) {
            double tr = re[i]; re[i] = re[j]; re[j] = tr;
            double ti = im[i]; im[i] = im[j]; im[j] = ti;
        }
    }
    // 2. Iterative Cooley-Tukey butterfly stages (size = 2, 4, ..., n)
    for (size_t size = 2; size <= n; size <<= 1) {
        size_t half = size >> 1;
        double theta = -2.0 * M_PI / (double)size;
        double wstep_r = cos(theta), wstep_i = sin(theta);
        for (size_t start = 0; start < n; start += size) {
            double wr = 1.0, wi = 0.0;
            for (size_t k = 0; k < half; k++) {
                size_t i0 = start + k;
                size_t i1 = i0 + half;
                // Complex multiply t = W * x[i1]
                double tr = wr * re[i1] - wi * im[i1];
                double ti = wr * im[i1] + wi * re[i1];
                // Butterfly: (A + t, A - t)
                re[i1] = re[i0] - tr; im[i1] = im[i0] - ti;
                re[i0] += tr;         im[i0] += ti;
                // Twiddle recurrence (prefer LUT for huge N)
                double nwr = wr * wstep_r - wi * wstep_i;
                wi = wr * wstep_i + wi * wstep_r;
                wr = nwr;
            }
        }
    }
}`;

const PY_OLS_CODE = `import numpy as np

class OverlapSaveFIR:
    def __init__(self, h: np.ndarray, n_fft: int):
        self.m = len(h)                       # Filter length M
        self.n_fft = n_fft                    # Must satisfy n_fft >= m
        self.hop = n_fft - (self.m - 1)       # Valid output samples L per block
        assert self.hop > 0, "n_fft must exceed filter order M-1"
        self.H = np.fft.rfft(h, n=n_fft)      # Precompute half-spectrum once!
        self.buf = np.zeros(n_fft, dtype=np.float64)

    def process_block(self, x_new: np.ndarray) -> np.ndarray:
        assert len(x_new) == self.hop
        # Shift last (M-1) history samples to front, append L new samples
        self.buf[:self.m - 1] = self.buf[self.hop:]
        self.buf[self.m - 1:] = x_new
        # Circular convolution via real-valued RFFT (~2x faster than complex FFT)
        Y = np.fft.rfft(self.buf) * self.H
        y_circ = np.fft.irfft(Y, n=self.n_fft)
        # Discard first (M-1) wrap-corrupted samples; return L valid outputs
        return y_circ[self.m - 1:].copy()`;

const RUST_SOA_CODE = `// Split-complex (SoA) radix-2 butterfly kernel: auto-vectorizes cleanly
// across 4x f64 (AVX2) or 8x f64 (AVX-512) lanes with zero shuffle ops!
pub fn butterfly_soa_chunk(
    re_a: &mut [f64; 4], im_a: &mut [f64; 4],
    re_b: &mut [f64; 4], im_b: &mut [f64; 4],
    wr: &[f64; 4], wi: &[f64; 4],
) {
    for lane in 0..4 {
        // Pure FMA pair — no horizontal permutes or register lane crosses
        let tr = wr[lane] * re_b[lane] - wi[lane] * im_b[lane];
        let ti = wr[lane] * im_b[lane] + wi[lane] * re_b[lane];
        re_b[lane] = re_a[lane] - tr;
        im_b[lane] = im_a[lane] - ti;
        re_a[lane] += tr;
        im_a[lane] += ti;
    }
}`;

export const fftOverlapAndSimdTopic: Topic = {
  id: 'fft-overlap-and-simd',
  number: '02',
  title: 'FFT Algorithms, Fast Convolution & SIMD Engineering',
  summary:
    'From the Cooley-Tukey radix-2 butterfly and O(N log N) divide-and-conquer, through overlap-add and overlap-save streaming convolution, down to FFTW codelets, PocketFFT, SoA SIMD layouts, GPU cuFFT/VkFFT, and Staff-level production triage.',
  status: 'ready',
  sections: [
    {
      id: 'cooley-tukey-radix2-fft',
      number: '2.1',
      title: 'Cooley-Tukey Radix-2 FFT and Butterfly Internals',
      depth: 'internals',
      summary:
        'See how splitting an N-point DFT into even and odd halves reduces work from O(N²) to O(N log₂ N), trace an in-place butterfly flowgraph by hand, and walk real C code.',
      prerequisites: ['Topic 01 DFT matrix and twiddle factor W_N'],
      terms: [
        'Cooley-Tukey',
        'Butterfly',
        'Bit-Reversal',
        'Decimation-in-Time',
        'Twiddle Recurrence',
        'In-Place',
        'Bluestein Algorithm',
      ],
      slides: [
        {
          id: 'fft-vocab-primer',
          title: 'How One Algebraic Symmetry Turns Minutes Into Milliseconds',
          subtitle: 'Motivating speedup and FFT vocabulary primer',
          tag: 'Motivation · Primer',
          fragments: 2,
          takeaway:
            'The FFT computes the exact same mathematical DFT as W_N · x — it only avoids repeating symmetric multiplications via divide-and-conquer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.87rem', lineHeight: 1.55 }}>
                  <div>
                    <strong>The 50,000× Speedup:</strong> Computing a direct DFT on a 1,048,576-sample audio
                    track needs <span className="mono">N² ≈ 1.1 × 10¹²</span> complex multiply-adds — tens of
                    seconds even on a fast CPU. A radix-2 FFT needs{' '}
                    <span className="mono">(N/2) log₂ N ≈ 1.0 × 10⁷</span> butterflies — under{' '}
                    <strong>15 milliseconds</strong>!
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Structural Concepts</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong style={{ color: 'var(--accent)' }}>Cooley-Tukey</strong>
                        <span>Divide-and-conquer splitting N into factors</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--accent)' }}>DIT</strong>
                        <span>Decimation-in-Time: split even/odd input samples</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--purple)' }}>Butterfly</strong>
                        <span>2-input kernel: (A + W·B, A − W·B)</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Memory &amp; Index Terms</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong style={{ color: 'var(--teal)' }}>Bit-reversal</strong>
                        <span>Reorders inputs so stages write outputs in order</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--teal)' }}>In-place</strong>
                        <span>Overwrites input buffer using O(1) scratch</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--ok)' }}>Rader / Bluestein</strong>
                        <span>Exact O(N log N) FFTs for prime/arbitrary N</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <MathFormula
                  display
                  tex="X[k] = E[k] + W_N^k\, O[k], \qquad X[k + \tfrac{N}{2}] = E[k] - W_N^k\, O[k] \qquad \big(0 \le k < \tfrac{N}{2}\big)"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                The single magic identity behind the entire radix-2 FFT is{' '}
                <MathFormula tex="W_N^{k + N/2} = -W_N^k" />: rotating halfway around the unit circle simply
                flips the sign!
              </p>
              <p>
                By splitting the sum into <strong>even-indexed</strong> samples <MathFormula tex="E[k]" /> and{' '}
                <strong>odd-indexed</strong> samples <MathFormula tex="O[k]" />, we compute two half-size
                DFTs and reuse the <em>exact same product</em> <MathFormula tex="W_N^k O[k]" /> twice — once
                with a plus sign, once with a minus sign. Repeating recursively across{' '}
                <MathFormula tex="\log_2 N" /> stages gives <MathFormula tex="(N/2)\log_2 N" /> butterflies!
              </p>
            </div>
          ),
        },
        {
          id: 'fft-butterfly-svg',
          title: 'Complete 8-Point Radix-2 DIT Butterfly Flowgraph',
          subtitle: 'Tracing bit-reversed inputs through three log₂(8) = 3 stages',
          tag: 'Architecture SVG',
          fragments: 2,
          takeaway:
            'Every butterfly updates a pair of elements in-place; the stride between paired elements doubles each stage (1 → 2 → 4).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <svg
                  viewBox="0 0 760 250"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-elevated)', borderRadius: '10px', border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="8-point Radix-2 decimation-in-time butterfly flowgraph from bit-reversed inputs to natural-order frequency outputs"
                >
                  {/* Column Headers */}
                  <text x="58" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">Bit-Rev Input</text>
                  <text x="200" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Stage 1 (stride 1)</text>
                  <text x="380" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">Stage 2 (stride 2)</text>
                  <text x="560" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">Stage 3 (stride 4)</text>
                  <text x="700" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Output X[k]</text>

                  {/* Row horizontal wires & labels */}
                  {['x[0]', 'x[4]', 'x[2]', 'x[6]', 'x[1]', 'x[5]', 'x[3]', 'x[7]'].map((lbl, r) => {
                    const y = 46 + r * 26;
                    return (
                      <g key={lbl}>
                        <text x="48" y={y + 4} textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">{lbl}</text>
                        <line x1="60" y1={y} x2="665" y2={y} stroke="var(--border)" strokeWidth="1" />
                        <circle cx="60" cy={y} r="3" fill="var(--text-muted)" />
                        <circle cx="290" cy={y} r="2.8" fill="var(--accent)" />
                        <circle cx="470" cy={y} r="2.8" fill="var(--purple)" />
                        <circle cx="665" cy={y} r="3.2" fill="var(--ok)" />
                        <text x="676" y={y + 4} textAnchor="start" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ok)">X[{r}]</text>
                      </g>
                    );
                  })}

                  {/* Stage 1 butterflies (pairs 0-1, 2-3, 4-5, 6-7) */}
                  {[0, 2, 4, 6].map((r) => {
                    const y0 = 46 + r * 26;
                    const y1 = y0 + 26;
                    return (
                      <g key={`s1-${r}`} stroke="var(--accent)" strokeWidth="1.5" opacity="0.85">
                        <line x1="120" y1={y0} x2="290" y2={y1} />
                        <line x1="120" y1={y1} x2="290" y2={y0} />
                      </g>
                    );
                  })}

                  {/* Stage 2 butterflies (stride 2: 0-2, 1-3, 4-6, 5-7) */}
                  {[0, 1, 4, 5].map((r) => {
                    const y0 = 46 + r * 26;
                    const y1 = 46 + (r + 2) * 26;
                    return (
                      <g key={`s2-${r}`} stroke="var(--purple)" strokeWidth="1.5" opacity="0.82">
                        <line x1="305" y1={y0} x2="470" y2={y1} />
                        <line x1="305" y1={y1} x2="470" y2={y0} />
                      </g>
                    );
                  })}

                  {/* Stage 3 butterflies (stride 4: 0-4, 1-5, 2-6, 3-7) */}
                  {[0, 1, 2, 3].map((r) => {
                    const y0 = 46 + r * 26;
                    const y1 = 46 + (r + 4) * 26;
                    return (
                      <g key={`s3-${r}`} stroke="var(--teal)" strokeWidth="1.55" opacity="0.85">
                        <line x1="485" y1={y0} x2="665" y2={y1} />
                        <line x1="485" y1={y1} x2="665" y2={y0} />
                      </g>
                    );
                  })}

                  {/* Twiddle annotation tags */}
                  <rect x="172" y="232" width="60" height="14" rx="3" fill="var(--accent-soft)" />
                  <text x="202" y="242" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">W₂⁰ = 1</text>

                  <rect x="336" y="232" width="90" height="14" rx="3" fill="var(--purple-soft)" />
                  <text x="381" y="242" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">W₄⁰=1, W₄¹=−j</text>

                  <rect x="514" y="232" width="98" height="14" rx="3" fill="var(--teal-soft)" />
                  <text x="563" y="242" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">W₈⁰..³ (45° steps)</text>
                </svg>
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                    <div>
                      <strong>Zoomed Single Butterfly:</strong> Upper output{' '}
                      <MathFormula tex="A' = A + W_N^k B" />, Lower output{' '}
                      <MathFormula tex="B' = A - W_N^k B" />.
                    </div>
                    <div className="mono" style={{ color: 'var(--accent)', fontSize: '0.78rem' }}>
                      1 complex mul + 2 complex adds = 10 real FLOPs
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Bit-reversal rule for N = 8 (3 bits):</strong> index{' '}
                  <span className="mono">1 = (001)₂</span> flips to <span className="mono">(100)₂ = 4</span>;{' '}
                  <span className="mono">3 = (011)₂</span> flips to <span className="mono">(110)₂ = 6</span>.
                  Reversing the bits of every input index guarantees the output emerges in exact natural order{' '}
                  <span className="mono">X[0], X[1], …, X[7]</span>.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Follow the three colored stages left to right. Every single crossing &ldquo;X&rdquo; is a
                two-element butterfly that reads two memory slots, multiplies the lower value by a twiddle
                factor, and writes back the sum and difference <em>into the exact same two slots</em>.
              </p>
              <p>
                Notice how <strong>memory locality changes drastically</strong> across stages! Stage 1 pairs
                adjacent elements (cache-line heaven). By Stage <MathFormula tex="\log_2 N" /> on a huge
                16M-point FFT, paired elements sit 128 MB apart — causing TLB and DRAM cache misses unless
                you use a blocked / six-step transpose FFT!
              </p>
            </div>
          ),
        },
        {
          id: 'fft-8pt-state-trace',
          title: 'Worked Trace: 4-Point DIT FFT on x = [1, 2, 3, 4]',
          subtitle: 'Step-by-step array state across bit-reversal and butterfly stages',
          tag: 'Interactive Trace',
          fragments: 1,
          takeaway:
            'Two butterfly stages compute all 4 complex frequency bins in-place, matching the direct matrix multiply identically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="In-Place Radix-2 DIT Execution for x = [1, 2, 3, 4]"
                  columns={['Array Slot / Variable', 'Complex Value', 'Transition']}
                  steps={[
                    {
                      label: 'Raw Input',
                      summary: 'Original natural-order time samples loaded into array buf[0..3].',
                      status: 'normal',
                      state: {
                        'buf[0]': '1 + 0j',
                        'buf[1]': '2 + 0j',
                        'buf[2]': '3 + 0j',
                        'buf[3]': '4 + 0j',
                        'Stage / Stride': 'init',
                      },
                    },
                    {
                      label: 'Bit-Reversal Swap',
                      summary: 'Swap index 1 (01₂) with index 2 (10₂) so even indices [1,3] precede odd indices [2,4].',
                      status: 'normal',
                      state: {
                        'buf[0]': '1 + 0j',
                        'buf[1]': '3 + 0j',
                        'buf[2]': '2 + 0j',
                        'buf[3]': '4 + 0j',
                        'Stage / Stride': 'bit-rev swap(1,2)',
                      },
                    },
                    {
                      label: 'Stage 1 (size=2)',
                      summary: 'Two 2-pt DFT butterflies with W₂⁰ = 1: (1±3) = (4, −2) and (2±4) = (6, −2).',
                      status: 'normal',
                      state: {
                        'buf[0]': '4 + 0j',
                        'buf[1]': '−2 + 0j',
                        'buf[2]': '6 + 0j',
                        'buf[3]': '−2 + 0j',
                        'Stage / Stride': 'stage 1, half=1',
                      },
                    },
                    {
                      label: 'Stage 2, k=0 (W₄⁰=1)',
                      summary: 'Pair (0,2): A=4, B=6, t = 1·6 = 6 → buf[0] = 4+6 = 10, buf[2] = 4−6 = −2.',
                      status: 'normal',
                      state: {
                        'buf[0]': '10 + 0j',
                        'buf[1]': '−2 + 0j',
                        'buf[2]': '−2 + 0j',
                        'buf[3]': '−2 + 0j',
                        'Stage / Stride': 'stage 2, k=0',
                      },
                    },
                    {
                      label: 'Stage 2, k=1 (W₄¹=−j)',
                      summary: 'Pair (1,3): A=−2, B=−2, t = (−j)(−2) = +2j → buf[1] = −2+2j, buf[3] = −2−2j. DONE!',
                      status: 'ok',
                      state: {
                        'buf[0]': '10 + 0j',
                        'buf[1]': '−2 + 2j',
                        'buf[2]': '−2 + 0j',
                        'buf[3]': '−2 − 2j',
                        'Stage / Stride': 'complete (X[0..3])',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
                  <strong>Sanity Checks on Output <span className="mono">[10, −2+2j, −2, −2−2j]</span>:</strong>{' '}
                  DC bin <span className="mono">X[0] = 1+2+3+4 = 10</span> ✓ · Alternating Nyquist bin{' '}
                  <span className="mono">X[2] = 1−2+3−4 = −2</span> ✓ · Conjugate symmetry{' '}
                  <span className="mono">X[3] = conj(X[1])</span> because input is real ✓!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Click through all 5 steps above and watch every single complex number transform right before
                your eyes. Notice the three quick sanity checks at the bottom — Staff engineers run those
                exact three checks in their head whenever debugging an FFT buffer!
              </p>
            </div>
          ),
        },
        {
          id: 'fft-code-walkthrough',
          title: 'Iterative In-Place C Implementation & O(N log N) Scaling',
          subtitle: 'Production cautions on twiddle phase drift and operation counts',
          tag: 'Code · Complexity',
          fragments: 1,
          takeaway:
            'Iterative radix-2 eliminates recursion overhead and uses O(1) extra memory, but trig recurrence drifts for N > 16,384 unless using a precomputed table.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Iterative In-Place Radix-2 DIT FFT"
                  filename="fft_radix2.c"
                  language="c"
                  code={C_FFT_CODE}
                  steps={[
                    {
                      title: 'Bit-reversal in-place swap',
                      lines: [3, 4, 5, 6, 7, 8, 9, 10],
                      tag: 'O(N)',
                      explanation:
                        'Computes the bit-reversed mirror index j incrementally in O(1) amortized steps per element, swapping pairs only once (i < j). Zero scratch array required.',
                    },
                    {
                      title: 'Outer stage loop & step twiddle',
                      lines: [13, 14, 15, 16],
                      tag: 'log₂ N stages',
                      explanation:
                        'Doubles sub-DFT size (2, 4, 8, …, N). Precomputes one cos/sin step angle per stage instead of calling libm cos()/sin() inside the inner loop.',
                    },
                    {
                      title: 'Butterfly inner kernel',
                      lines: [21, 22, 24, 25, 27, 28],
                      tag: 'Hot Path',
                      explanation:
                        'Reads paired indices i0 and i1 = i0 + half, computes complex product t = W * x[i1], and updates both slots in-place with sum and difference.',
                    },
                    {
                      title: 'Twiddle recurrence drift risk',
                      lines: [30, 31, 32],
                      tag: 'Accuracy',
                      explanation:
                        'Multiplying (wr, wi) repeatedly accumulates O(√N) floating-point drift on very large N (or degrades in float32). Production libraries load from precomputed twiddle LUTs or recompute periodically.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <MetricChart
                  title="Complex Multiply-Add Count: Direct DFT vs. Radix-2 FFT (N = 65,536)"
                  defaultScale="log"
                  allowScaleToggle={true}
                  items={[
                    {
                      label: 'Direct DFT (N²)',
                      sublabel: '65,536 × 65,536 naive matrix',
                      value: 4294967296,
                      displayValue: '4.29B ops',
                      tone: 'danger',
                    },
                    {
                      label: 'Radix-2 DIT FFT',
                      sublabel: '(N/2) log₂ N butterflies',
                      value: 524288,
                      displayValue: '524K ops',
                      tone: 'accent',
                    },
                    {
                      label: 'Split-Radix / RFFT (real input)',
                      sublabel: 'Half-size complex + Hermitian unpack',
                      value: 262144,
                      displayValue: '~262K ops',
                      tone: 'ok',
                    },
                  ]}
                  footnote="At N = 65,536, FFT cuts arithmetic by 8,192×. Using real-input RFFT saves another ~2× in both FLOPs and memory bandwidth."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice line 30–32 in the C walkthrough: the simple complex-rotation recurrence{' '}
                <code>w *= w_step</code> is super clean for teaching, but in <code>float32</code> with{' '}
                <MathFormula tex="N = 65536" /> its magnitude drifts off the unit circle. Production code
                uses either a precomputed twiddle table (or a trigonometric block-recurrence reset every
                64–256 iterations).
              </p>
              <p>
                And don&rsquo;t forget the real-signal free lunch: if your time signal is real (audio, ADC,
                vibration), its spectrum obeys Hermitian symmetry{' '}
                <MathFormula tex="X[N-k] = X^*[k]" />. An <strong>RFFT</strong> packs two real sequences (or
                even/odd halves) into one <MathFormula tex="N/2" />-point complex FFT — cutting runtime and
                RAM nearly in half!
              </p>
            </div>
          ),
        },
        {
          id: 'fft-check-complexity',
          title: 'Retrieval Check: Butterfly Arithmetic & In-Place Stages',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Understanding',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="N = 1024-point complex Radix-2 DIT FFT"
              prompt="How many stages and total radix-2 butterflies execute for N = 1024, and what happens if N = 1021 (prime)?"
              options={[
                {
                  id: 'a',
                  label: '10 stages, 10,240 butterflies; prime N = 1021 falls back to O(N²) always',
                  detail: 'Prime lengths cannot be accelerated by any FFT algorithm.',
                },
                {
                  id: 'b',
                  label: '512 stages, 1,024 butterflies; prime N uses bit-reversal only',
                  detail: 'Stage count scales linearly with N/2.',
                },
                {
                  id: 'c',
                  label: '10 stages, 5,120 butterflies; prime N = 1021 still runs in O(N log N) via Rader or Bluestein (chirp-Z) algorithm',
                  detail: 'Each stage performs N/2 = 512 butterflies; Bluestein reformulates prime DFT as power-of-2 convolution.',
                },
                {
                  id: 'd',
                  label: '10 stages, 512 butterflies total; prime N simply drops 3 samples to reach 1018',
                  detail: 'Truncating samples silently preserves the exact DFT.',
                },
              ]}
              correctId="c"
              explanation="For N = 1024 = 2¹⁰, there are log₂(1024) = 10 stages, and each stage pairs all 1024 elements into N/2 = 512 butterflies — giving 10 × 512 = 5,120 total butterflies. When N is prime (like 1021), Cooley-Tukey cannot factor N directly, so libraries like FFTW and PocketFFT switch to Rader's algorithm (rewriting the DFT as a cyclic convolution of length N−1) or Bluestein's chirp-Z transform (embedding it into a smooth power-of-2 convolution of length ≥ 2N−1), preserving exact O(N log N) speed!"
            />
          ),
          notes: (
            <div>
              <p>
                A classic production surprise: someone runs <code>np.fft.fft()</code> on a prime-length array
                (say 1,000,003 samples) expecting O(N²) catastrophe, and NumPy/PocketFFT still finishes
                quickly because of Bluestein&rsquo;s algorithm — though typically 3×–5× slower than a
                5-smooth (2ᵃ·3ᵇ·5ᶜ) neighbor like <code>scipy.fft.next_fast_len(N)</code>!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'overlap-add-and-save',
      number: '2.2',
      title: 'Overlap-Add & Overlap-Save Fast Convolution',
      depth: 'mechanism',
      summary:
        'Filter arbitrarily long continuous streams with long FIR filters in O(log M) work per sample, avoid circular wrap-around aliasing, and master the latency vs. block-size trade-off.',
      prerequisites: ['Section 2.1 Radix-2 FFT', 'Linear vs. circular convolution'],
      terms: [
        'Overlap-Add (OLA)',
        'Overlap-Save (OLS)',
        'Circular Convolution',
        'Wrap-Around Aliasing',
        'FIR Filter',
        'Partitioned Convolution',
      ],
      slides: [
        {
          id: 'ola-vocab-primer',
          title: 'Filtering a 1-Hour Stream With a 2,049-Tap FIR Without Melting Your CPU',
          subtitle: 'Why naive FFT multiplication corrupts edges, and the vocabulary of block convolution',
          tag: 'Motivation · Primer',
          fragments: 2,
          takeaway:
            'Pointwise multiplication in DFT space computes CIRCULAR convolution — only padding or overlapping by M − 1 samples recovers exact LINEAR convolution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.87rem', lineHeight: 1.55 }}>
                  <div>
                    <strong>Why Convolution Goes Spectral:</strong> Convolving a streaming audio signal with a
                    2,049-tap room reverb FIR directly costs <span className="mono">M = 2,049</span> MACs{' '}
                    <em>per sample</em>. FFT block convolution drops that to ~35–50 FLOPs per sample — over{' '}
                    <strong>50× faster</strong> — while producing bit-accurate (within fp rounding) identical output!
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Length Parameters</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--accent)' }}>M</strong>
                        <span>FIR filter impulse response length (taps)</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--ok)' }}>L</strong>
                        <span>New input samples processed per block (hop)</span>
                      </div>
                      <div className="kv-row">
                        <strong className="mono" style={{ color: 'var(--purple)' }}>N_fft</strong>
                        <span>FFT size; invariant: N_fft ≥ L + M − 1</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Key Mechanisms</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong style={{ color: 'var(--danger)' }}>Wrap-around</strong>
                        <span>Tail of length M−1 folding onto head [0..M−2]</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--accent)' }}>OLA (Overlap-Add)</strong>
                        <span>Zero-pad input blocks; SUM output tails</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--teal)' }}>OLS (Overlap-Save)</strong>
                        <span>Overlap input history; DISCARD wrapped head</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Fundamental Length Constraint">
                  <div style={{ fontSize: '0.85rem' }}>
                    Linear convolution of length <MathFormula tex="L" /> and length <MathFormula tex="M" />{' '}
                    produces exact length <MathFormula tex="L + M - 1" />. Both OLA and OLS guarantee exact
                    linear convolution strictly when <MathFormula tex="N_{\text{fft}} \ge L + M - 1" />.
                  </div>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Whenever someone says &ldquo;convolution in time equals multiplication in frequency,&rdquo;
                always mentally add the fine print: for the <strong>DFT</strong>, multiplying two length-N
                FFTs produces <strong>circular</strong> convolution modulo N — meaning the last{' '}
                <MathFormula tex="M - 1" /> samples of the filter echo wrap back around and add on top of
                the first <MathFormula tex="M - 1" /> samples!
              </p>
              <p>
                <strong>Overlap-Add</strong> and <strong>Overlap-Save</strong> are simply the two dual ways
                to quarantine those <MathFormula tex="M - 1" /> overlap samples so you get exact, infinite-stream
                linear convolution with bounded memory and latency.
              </p>
            </div>
          ),
        },
        {
          id: 'ola-vs-ols-svg',
          title: 'Visual Comparison: Overlap-Add (OLA) vs. Overlap-Save (OLS)',
          subtitle: 'Sum the tails on the output vs. discard the wrapped head on the input',
          tag: 'Side-by-Side SVG',
          fragments: 2,
          takeaway:
            'OLA zero-pads inputs and adds output overlaps; OLS overlaps input history and discards corrupted leading outputs — same FLOPs, OLS skips output addition!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <svg
                  viewBox="0 0 760 236"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-elevated)', borderRadius: '10px', border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Side-by-side schematic of Overlap-Add versus Overlap-Save fast FIR convolution"
                >
                  {/* Top: Overlap-Add (OLA) */}
                  <rect x="16" y="14" width="728" height="98" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                  <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
                    Overlap-Add (OLA) — Zero-Pad Input, SUM Output Tails
                  </text>
                  {/* Block 0 input */}
                  <rect x="32" y="46" width="120" height="24" rx="4" fill="var(--accent)" />
                  <text x="92" y="62" textAnchor="middle" fontSize="10" fill="#ffffff" fontWeight="600">x₀ (L samples)</text>
                  <rect x="152" y="46" width="72" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
                  <text x="188" y="62" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">M−1 zeros</text>
                  <text x="242" y="62" fontSize="11" fontWeight="700" fill="var(--text-muted)">→ FFT·H·IFFT →</text>
                  {/* Block 0 output */}
                  <rect x="350" y="46" width="120" height="24" rx="4" fill="var(--ok)" />
                  <text x="410" y="62" textAnchor="middle" fontSize="10" fill="#ffffff" fontWeight="600">y₀ valid (L)</text>
                  <rect x="470" y="46" width="72" height="24" rx="4" fill="var(--warn)" />
                  <text x="506" y="62" textAnchor="middle" fontSize="9.5" fill="#ffffff" fontWeight="600">tail (M−1)</text>
                  {/* Block 1 output overlapped */}
                  <rect x="470" y="76" width="72" height="24" rx="4" fill="var(--warn)" opacity="0.82" />
                  <text x="506" y="92" textAnchor="middle" fontSize="9.5" fill="#ffffff" fontWeight="600">+ head</text>
                  <rect x="542" y="76" width="120" height="24" rx="4" fill="var(--ok)" opacity="0.88" />
                  <text x="602" y="92" textAnchor="middle" fontSize="10" fill="#ffffff" fontWeight="600">y₁ valid (L)</text>
                  <text x="674" y="92" fontSize="9.5" fontWeight="600" fill="var(--warn)">ADD overlaps!</text>

                  {/* Bottom: Overlap-Save (OLS) */}
                  <rect x="16" y="124" width="728" height="98" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" />
                  <text x="32" y="144" fontSize="12" fontWeight="700" fill="var(--teal)">
                    Overlap-Save (OLS) — Prepend History Input, DISCARD Wrapped Head
                  </text>
                  {/* Block input with prepended history */}
                  <rect x="32" y="156" width="72" height="24" rx="4" fill="var(--purple)" />
                  <text x="68" y="172" textAnchor="middle" fontSize="9.5" fill="#ffffff" fontWeight="600">prev M−1</text>
                  <rect x="104" y="156" width="120" height="24" rx="4" fill="var(--teal)" />
                  <text x="164" y="172" textAnchor="middle" fontSize="10" fill="#ffffff" fontWeight="600">new x (L)</text>
                  <text x="242" y="172" fontSize="11" fontWeight="700" fill="var(--text-muted)">→ FFT·H·IFFT →</text>
                  {/* Block output with discarded head */}
                  <rect x="350" y="156" width="72" height="24" rx="4" fill="var(--danger)" opacity="0.88" />
                  <text x="386" y="172" textAnchor="middle" fontSize="9.5" fill="#ffffff" fontWeight="600">DISCARD</text>
                  <rect x="422" y="156" width="120" height="24" rx="4" fill="var(--ok)" />
                  <text x="482" y="172" textAnchor="middle" fontSize="10" fill="#ffffff" fontWeight="600">keep L exact!</text>
                  {/* Next input slide arrow note */}
                  <text x="558" y="172" fontSize="10" fontWeight="600" fill="var(--text-secondary)">No output addition!</text>
                  <text x="350" y="202" fontSize="10" fill="var(--danger)" fontWeight="600">
                    ↑ First M−1 circularly aliased samples thrown straight into the trash
                  </text>
                </svg>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ fontSize: '0.82rem', minWidth: 0 }}>
                    <strong>When OLA Wins:</strong> STFT / time-varying spectral modification (where you
                    apply a synthesis window and must overlap-add frames anyway), and sparse or zero-heavy
                    inputs.
                  </div>
                  <div className="panel-box" style={{ fontSize: '0.82rem', minWidth: 0 }}>
                    <strong>When OLS Wins:</strong> Fixed streaming FIR filters (audio EQ, software-defined
                    radio, radar matched filtering) — zero output additions and direct slice copy!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.83rem' }}>
                  <strong>Latency Warning:</strong> Block convolution introduces algorithmic buffering latency
                  of <MathFormula tex="L" /> samples. For a 65,536-tap church reverb at 48 kHz, waiting for{' '}
                  <span className="mono">N_fft = 131,072</span> adds 1.37 seconds of lag! Solution:{' '}
                  <strong>Uniformly / Non-Uniformly Partitioned Convolution</strong> (Gardner 1995) splits the
                  filter into small head blocks (low latency!) + large tail blocks (peak FFT efficiency!).
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Keep this crisp rhyme in mind: <strong>Overlap-Add pads the input and adds the output;
                Overlap-Save overlaps the input and throws away the wrapped output.</strong>
              </p>
              <p>
                In both methods, each valid output sample costs the exact same FFT size{' '}
                <MathFormula tex="N_{\text{fft}}" />. OLS is slightly cleaner in real-time C/Rust FIR engines
                because you never maintain an overlap accumulation buffer across blocks — you just discard the
                first <MathFormula tex="M - 1" /> values and memcpy the last <MathFormula tex="L" /> values
                straight to the DMA ring buffer.
              </p>
            </div>
          ),
        },
        {
          id: 'ola-worked-example',
          title: 'Worked Example: Proving OLA & OLS Match Linear Convolution',
          subtitle: 'Exact tiny-number verification with h = [1, 2, 1] and x = [1, 0, 2, 1, 3, 0]',
          tag: 'Hand Worked Example',
          fragments: 1,
          takeaway:
            'Both block methods reproduce the exact same 8-sample linear output [1, 2, 3, 5, 7, 7, 3, 0] sample-for-sample.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.84rem' }}>
                  <strong>Setup:</strong> Filter <span className="mono">h = [1, 2, 1]</span> (M = 3), input{' '}
                  <span className="mono">x = [1, 0, 2, 1, 3, 0]</span> (len 6), hop{' '}
                  <span className="mono">L = 2</span>, FFT length{' '}
                  <span className="mono">N_fft = L + M − 1 = 4</span>.
                  <br />
                  <strong>Ground-truth linear convolution:</strong>{' '}
                  <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                    y = [1, 2, 3, 5, 7, 7, 3, 0]
                  </span>{' '}
                  (length 6 + 3 − 1 = 8).
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.8rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">OLA (Zero-Pad → Add Tails)</h4>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div className="kv-row">
                        <span className="mono">x₀=[1,0,0,0]</span>
                        <span className="mono">→ [1, 2, 1, 0]</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">x₁=[2,1,0,0]</span>
                        <span className="mono">→ [2, 5, 4, 1]</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">x₂=[3,0,0,0]</span>
                        <span className="mono">→ [3, 6, 3, 0]</span>
                      </div>
                    </div>
                    <div style={{ marginTop: '0.5rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Overlap sum at hop 2:<br />
                      <span className="mono">[1, 2, 1+2, 0+5, 4+3, 1+6, 3, 0]</span><br />
                      = <strong className="mono" style={{ color: 'var(--ok)' }}>[1, 2, 3, 5, 7, 7, 3, 0] ✓</strong>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">OLS (History → Discard First 2)</h4>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div className="kv-row">
                        <span className="mono">u₀=[0,0,1,0]</span>
                        <span className="mono">[<s>1,0</s>, <strong>1,2</strong>]</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">u₁=[1,0,2,1]</span>
                        <span className="mono">[<s>5,3</s>, <strong>3,5</strong>]</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">u₂=[2,1,3,0]</span>
                        <span className="mono">[<s>5,5</s>, <strong>7,7</strong>]</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono">u₃=[3,0,0,0]</span>
                        <span className="mono">[<s>3,6</s>, <strong>3,0</strong>]</span>
                      </div>
                    </div>
                    <div style={{ marginTop: '0.45rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Concatenate kept halves:<br />
                      = <strong className="mono" style={{ color: 'var(--ok)' }}>[1, 2, 3, 5, 7, 7, 3, 0] ✓</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Look at the crossed-out numbers in OLS block <code>u₁</code>: <span className="mono">[5, 3]</span>!
                Those first two indices were polluted by the wrap-around tail from block 1 colliding with the
                leading samples. Throwing them in the trash leaves <span className="mono">[3, 5]</span> —
                exact to the last bit!
              </p>
              <p>
                Notice also the final flush block <code>u₃ = [3, 0, 0, 0]</code>: you always feed{' '}
                <MathFormula tex="M - 1" /> trailing zeros at end-of-stream if you need the full impulse
                ring-out tail!
              </p>
            </div>
          ),
        },
        {
          id: 'ola-python-cost-walkthrough',
          title: 'Streaming Overlap-Save Engine in Python & Optimal N_fft Sizing',
          subtitle: 'Real-valued RFFT implementation and exact cost-per-sample crossover',
          tag: 'Code · Optimization',
          fragments: 1,
          takeaway:
            'Minimize cost per output sample by picking N_fft ≈ 4M to 8M (rounded to a power of 2); direct FIR wins only when M is small (roughly M < 32–64).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Zero-Allocation Overlap-Save Streaming FIR"
                  filename="overlap_save.py"
                  language="python"
                  code={PY_OLS_CODE}
                  steps={[
                    {
                      title: 'Precompute hop & filter half-spectrum',
                      lines: [5, 6, 7, 8, 9, 10],
                      tag: 'Init Once',
                      explanation:
                        'hop L = N_fft − (M−1) is the count of valid outputs per block. Storing rfft(h) once keeps the filter completely out of the hot loop.',
                    },
                    {
                      title: 'Slide M−1 history samples forward',
                      lines: [14, 15, 16],
                      tag: 'State Update',
                      explanation:
                        'Copies the trailing M−1 samples of the previous block to the front of self.buf, then appends L fresh incoming samples.',
                    },
                    {
                      title: 'RFFT pointwise multiply & IRFFT',
                      lines: [18, 19],
                      tag: 'Fast Conv',
                      explanation:
                        'Using real-valued rfft/irfft cuts memory and compute by ~2× compared to complex fft/ifft. Wait: beware floating-point alias floor if H is un-normalized.',
                    },
                    {
                      title: 'Discard corrupted head, return L valid',
                      lines: [21],
                      tag: 'Exact Linear',
                      explanation:
                        'Slices off the first M−1 wrap-aliased samples and emits exactly L = hop pristine linear-convolution output samples.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)', fontSize: '0.84rem', lineHeight: 1.5 }}>
                  <strong>Optimal Block Size Formula:</strong> Total cost per valid output sample is{' '}
                  <MathFormula tex="C(N_{\text{fft}}) \propto \frac{N_{\text{fft}}\log_2 N_{\text{fft}}}{N_{\text{fft}} - M + 1}" />.
                  Too small (<MathFormula tex="N_{\text{fft}} \approx M" />) wastes almost every sample on
                  discarded overlap; too huge inflates latency and blows out L1/L2 cache! Sweet spot:{' '}
                  <strong><MathFormula tex="N_{\text{fft}} \approx 4M \text{ to } 8M" /></strong> (typically
                  512–4096 for audio EQ; crossover vs. SIMD direct FIR is roughly{' '}
                  <strong>M ≈ 40–80 taps</strong>).
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how <code>scipy.signal.oaconvolve</code> automatically picks the optimal power-of-2
                block size using that exact ratio!
              </p>
              <p>
                Also watch out for the classic <strong>crossover trap</strong>: for a tiny 15-tap FIR filter,
                direct time-domain convolution using AVX2/NEON FMA instructions is actually{' '}
                <em>faster</em> than an FFT because of zero buffering overhead and sequential cache access.
                FFT fast convolution dominates once <MathFormula tex="M \gtrsim 64" /> taps.
              </p>
            </div>
          ),
        },
        {
          id: 'ola-check-wrap',
          title: 'Retrieval Check: Diagnosing Wrap-Around Aliasing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Understanding',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Audio DSP | Filter h length M = 257 taps | Streaming block hop L = 256 samples | Engineer sets N_fft = 256"
              prompt="The engineer runs Y = rfft(x_block, 256) * rfft(h, 256) and returns all 256 samples of irfft(Y). What breaks?"
              options={[
                {
                  id: 'a',
                  label: 'The output loses 6 dB of volume because the Nyquist bin is zeroed',
                  detail: 'Only a gain mismatch occurs; the waveform shape is exact.',
                },
                {
                  id: 'b',
                  label: 'Severe circular wrap-around aliasing: h[256] is truncated AND the 256-sample filter tail folds straight on top of the block head',
                  detail: 'Required FFT size is N_fft ≥ L + M − 1 = 512; with 256, every block suffers audible clicks.',
                },
                {
                  id: 'c',
                  label: 'The FFT simply runs twice as slowly because 256 is too close to 257',
                  detail: 'Performance degrades slightly but output remains mathematically exact.',
                },
                {
                  id: 'd',
                  label: 'Only the DC component shifts by the mean of h',
                  detail: 'Circular convolution affects bin 0 exclusively.',
                },
              ]}
              correctId="b"
              explanation="Two bugs strike simultaneously when N_fft = 256 < L + M − 1 = 512! First, rfft(h, 256) silently truncates tap h[256]. Second, circular convolution mod 256 folds the entire 256-sample reverb tail back onto samples [0..255] of the same block, creating periodic buzzing/clicks at the block rate (fs / 256). Fixing it requires N_fft = 512 (or larger, e.g. 1024/2048 for better overlap efficiency) with OLA or OLS."
            />
          ),
          notes: (
            <div>
              <p>
                Notice how deceptive <code>np.fft.rfft(h, n=256)</code> is in Python — NumPy silently truncates
                longer arrays to length <code>n</code> without raising a single warning! Always assert{' '}
                <code>n_fft &gt;= L + M - 1</code> in initialization code.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'fftw-pocketfft-simd-sota',
      number: '2.3',
      title: 'FFTW, PocketFFT, SIMD Layouts & 2024–2026 SOTA',
      depth: 'internals',
      summary:
        'See why memory layout, vector lane shuffles, cache blocking, and autotuned codelets beat naive flop-counting — plus how FFTW, PocketFFT, cuFFT, VkFFT, and vDSP run at hardware limits.',
      prerequisites: ['Section 2.1 Butterfly Internals', 'Basic CPU SIMD and cache hierarchy'],
      terms: [
        'FFTW',
        'Codelet',
        'Wisdom',
        'PocketFFT',
        'SoA vs AoS',
        'Six-Step FFT',
        'cuFFT',
        'VkFFT',
        'vDSP',
      ],
      slides: [
        {
          id: 'simd-vocab-primer',
          title: 'Why Counting FLOPs Stops Explaining FFT Speed on Modern CPUs',
          subtitle: 'Hardware-level vocabulary primer for real-world FFT engines',
          tag: 'Motivation · Primer',
          fragments: 2,
          takeaway:
            'Modern FFT speed is bounded by SIMD lane shuffles, register pressure, twiddle bandwidth, and L1/L2 cache misses — not butterfly FLOP count.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.87rem', lineHeight: 1.55 }}>
                  <div>
                    <strong>The 10× Reality Gap:</strong> A clean textbook C radix-2 FFT and FFTW3 perform
                    roughly the same order of FLOPs — yet FFTW3 (or Apple vDSP / PocketFFT) often runs{' '}
                    <strong>5×–15× faster</strong> on the exact same CPU! Where does that huge gap live?
                  </div>
                </div>
              </Fragment>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Compiler &amp; Library Terms</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong style={{ color: 'var(--accent)' }}>Codelet</strong>
                        <span>Straight-line unrolled small DFT (e.g. N=8, 16, 32)</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--accent)' }}>Planner / Wisdom</strong>
                        <span>Runtime autotuner + cached optimal plan JSON/text</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--purple)' }}>Split-radix</strong>
                        <span>Mixes radix-2 + radix-4 to cut mul count by ~33%</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <h4 className="panel-box-title">Microarchitecture Terms</h4>
                    <div className="kv-list">
                      <div className="kv-row">
                        <strong style={{ color: 'var(--ok)' }}>SoA vs. AoS</strong>
                        <span>Split [r0,r1…] [i0,i1…] vs. interleaved [r0,i0…]</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--teal)' }}>Six-Step FFT</strong>
                        <span>2D matrix-transpose FFT keeping passes inside L1/L2</span>
                      </div>
                      <div className="kv-row">
                        <strong style={{ color: 'var(--warn)' }}>FMA / AVX-512</strong>
                        <span>Fused a*b+c across 4–8 f64 lanes in 1 cycle</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.84rem', lineHeight: 1.5 }}>
                  <strong>Arithmetic Intensity Reality:</strong> A single radix-2 butterfly loads 16 bytes
                  (1 complex64? Or 32 bytes for complex128) for only 10 FLOPs — roughly{' '}
                  <strong>0.3–0.6 FLOP/byte</strong>, far below a modern CPU&rsquo;s ridge point (~10–20
                  FLOP/byte). Fusing 4–6 stages into one register-resident <strong>radix-8 / radix-16
                  codelet</strong> multiplies arithmetic intensity by 3×–5×!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize that number: a radix-2 butterfly is severely <strong>memory-bound</strong> (~0.3
                FLOP/byte on double precision). Every time you load an array from DRAM just to run one stage,
                you pay 100% of the memory bandwidth cost for tiny arithmetic progress.
              </p>
              <p>
                High-performance libraries crush this bottleneck with <strong>higher-radix fused codelets</strong>:
                load 16 or 32 complex numbers into AVX/NEON registers <em>once</em>, perform 4–5 butterfly
                stages purely inside CPU registers, and store back once!
              </p>
            </div>
          ),
        },
        {
          id: 'simd-memory-layout-svg',
          title: 'Memory Layout (AoS vs. SoA) and the L1/L2 Cache Cliff',
          subtitle: 'Why split-complex SIMD lanes avoid expensive cross-lane shuffles',
          tag: 'Hardware Diagram',
          fragments: 2,
          takeaway:
            'Interleaved AoS forces permute/addsub shuffles on every complex multiply; split-complex SoA runs pure lane-wise FMA instructions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <svg
                  viewBox="0 0 760 220"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-elevated)', borderRadius: '10px', border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Comparison of AoS interleaved complex layout requiring shuffles versus SoA split-complex layout enabling pure SIMD FMA"
                >
                  {/* Top: AoS Interleaved */}
                  <rect x="16" y="14" width="728" height="90" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                  <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--warn)">
                    AoS Interleaved (std::complex&lt;double&gt;[]) — Needs Shuffle + ADDSUB
                  </text>
                  {['r0', 'i0', 'r1', 'i1', 'r2', 'i2', 'r3', 'i3'].map((tok, i) => (
                    <g key={tok}>
                      <rect
                        x={32 + i * 54}
                        y={46}
                        width="50"
                        height="26"
                        rx="4"
                        fill={i % 2 === 0 ? 'var(--accent-soft)' : 'var(--purple-soft)'}
                        stroke={i % 2 === 0 ? 'var(--accent-border)' : 'var(--purple-border)'}
                      />
                      <text x={57 + i * 54} y={63} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
                        {tok}
                      </text>
                    </g>
                  ))}
                  <rect x="480" y="46" width="248" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
                  <text x="604" y="63" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">
                    vpermilpd + vfmaddsub231pd
                  </text>
                  <text x="32" y="92" fontSize="10" fill="var(--text-muted)">
                    Extra cross-lane shuffle per multiply lowers throughput; fine only when paired with radix-4/8 fused codelets.
                  </text>

                  {/* Bottom: SoA Split-Complex */}
                  <rect x="16" y="116" width="728" height="90" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="32" y="136" fontSize="12" fontWeight="700" fill="var(--ok)">
                    SoA Split-Complex (re[], im[]) — Pure Lane-Wise AVX2 / AVX-512 FMA
                  </text>
                  {['r0', 'r1', 'r2', 'r3'].map((tok, i) => (
                    <g key={tok}>
                      <rect x={32 + i * 52} y={148} width="48" height="24" rx="4" fill="var(--accent)" />
                      <text x={56 + i * 52} y={164} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600" fill="#ffffff">{tok}</text>
                    </g>
                  ))}
                  {['i0', 'i1', 'i2', 'i3'].map((tok, i) => (
                    <g key={tok}>
                      <rect x={256 + i * 52} y={148} width="48" height="24" rx="4" fill="var(--purple)" />
                      <text x={280 + i * 52} y={164} textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600" fill="#ffffff">{tok}</text>
                    </g>
                  ))}
                  <rect x="480" y="148" width="248" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
                  <text x="604" y="164" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ok)">
                    4× pure vfmadd231pd (0 shuffles!)
                  </text>
                  <text x="32" y="194" fontSize="10" fill="var(--text-muted)">
                    Used by Apple vDSP (DSPSplitComplex), Intel IPP, and custom AVX-512 kernels for peak vector port saturation.
                  </text>
                </svg>
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.83rem', lineHeight: 1.55 }}>
                  <strong>Beating the Out-of-Cache Cliff (Bailey&rsquo;s Six-Step FFT):</strong> When{' '}
                  <span className="mono">N = 2²⁰</span> (16 MB in complex128), it exceeds L1 (32–48 KB) and L2
                  (512 KB–2 MB). View the 1D array as a <span className="mono">1024 × 1024</span> 2D matrix:
                  (1) transpose → (2) 1024 independent row FFTs (each 16 KB, fits 100% in L1!) → (3) multiply
                  twiddle matrix → (4) transpose → (5) 1024 column FFTs → (6) transpose!
                </div>
              </Fragment>

              <Fragment index={2}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <strong>Watch out for Power-of-2 Cache-Set Thrashing:</strong> Strides like 4096 bytes map
                  every row to the <em>same</em> L1 cache set (8-way conflict misses!). FFTW &amp; vDSP add
                  tiny padding strides between rows during 2D/six-step FFTs to scatter cache sets evenly.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the subtle trade-off between <strong>AoS</strong> (interleaved) and{' '}
                <strong>SoA</strong> (split-complex): on modern x86 CPUs, <code>vfmaddsub231pd</code> exists
                specifically to help interleaved complex math, and AoS gives better spatial locality when{' '}
                <em>both</em> real and imag parts of one element sit on the same cache line during random
                transposes.
              </p>
              <p>
                Still, for pure vector butterfly throughput (especially in Apple Accelerate <code>vDSP</code>
                and Rust/C AVX-512 kernels), split-complex SoA eliminates register shuffling completely and
                lets compilers emit textbook packed FMAs.
              </p>
            </div>
          ),
        },
        {
          id: 'simd-fftw-pocketfft-rust',
          title: 'FFTW vs. PocketFFT Internals & Split-Complex SIMD Kernel',
          subtitle: 'Codelet generation, dynamic-programming planning, and Hermitian packing',
          tag: 'Library Internals',
          fragments: 1,
          takeaway:
            'FFTW buys peak hardware tuning via runtime planning + wisdom; PocketFFT delivers near-FFTW speed with zero dependencies, tiny binary size, and effortless thread safety.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Dimension</th>
                      <th>FFTW3 (Frigo &amp; Johnson)</th>
                      <th>PocketFFT (Martin Reinecke)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Core Architecture</td>
                      <td>OCaml <span className="mono">genfft</span> emits optimal unrolled C/SIMD DAG codelets</td>
                      <td>Compact header-only C++17 (powers NumPy 1.17+ &amp; SciPy!)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Planning Cost</td>
                      <td>Slow first call (<span className="mono">MEASURE / PATIENT</span> benchmarks CPU); cache via <strong>wisdom</strong></td>
                      <td>Instantaneous (<span className="mono">&lt;10 µs</span>) deterministic factorization plan</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Thread Safety</td>
                      <td><strong>Planner is NOT thread-safe!</strong> Execution is thread-safe once planned</td>
                      <td>Fully thread-safe, zero global mutable state</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>License &amp; Footprint</td>
                      <td>GPL (or paid commercial), large multi-MB binary</td>
                      <td>BSD 3-clause, ~150 KB header-only drop-in</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Best Fit</td>
                      <td>Repeated fixed-size HPC/radar/RF transforms on dedicated hardware</td>
                      <td>Embedded, ML/Python backends, multi-tenant servers, arbitrary N</td>
                    </tr>
                  </tbody>
                </table>
              </Fragment>

              <Fragment index={1}>
                <CodeWalkthrough
                  title="SIMD-Friendly Split-Complex Butterfly (Rust)"
                  filename="fft_soa.rs"
                  language="rust"
                  code={RUST_SOA_CODE}
                  steps={[
                    {
                      title: 'Separate real & imag 4-lane chunks',
                      lines: [3, 4, 5, 6],
                      tag: 'SoA Layout',
                      explanation:
                        'Passing separate 32-byte aligned slices lets LLVM emit packed AVX2/NEON loads with zero de-interleave shuffles.',
                    },
                    {
                      title: 'Branchless lane-wise complex FMA',
                      lines: [8, 9, 10, 11, 12, 13, 14],
                      tag: 'Zero Stalls',
                      explanation:
                        'Every lane computes independently using fused multiply-add instructions; CPU executes all 4 complex butterflies in parallel.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                A famous production bug with FFTW3: calling <code>fftw_plan_dft_1d()</code> concurrently from
                two worker threads without a mutex causes heap corruption and random segfaults — because
                FFTW&rsquo;s planner mutates global wisdom state! Only <code>fftw_execute()</code> (and better
                yet, the new-array execute API <code>fftw_execute_dft()</code>) is lock-free and thread-safe.
              </p>
              <p>
                That operational simplicity is the main reason <strong>NumPy, SciPy, and PyTorch CPU
                backends</strong> adopted <strong>PocketFFT</strong> (BSD-licensed, header-only, thread-safe,
                and remarkably fast across both power-of-2 and mixed-radix sizes).
              </p>
            </div>
          ),
        },
        {
          id: 'simd-benchmarks-sota',
          title: 'Throughput Scaling & 2024–2026 SOTA GPU / ML FFT Stack',
          subtitle: 'From scalar C to cuFFT, VkFFT, Apple vDSP, and FlashFFTConv',
          tag: 'Benchmarks · SOTA',
          fragments: 1,
          takeaway:
            'On GPUs, FFT is overwhelmingly bandwidth-bound — fusion via LTO callbacks, shared-memory caching, and FP16/BF16 Tensor-core layouts dominate 2024–2026 SOTA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Illustrative Relative Throughput for N = 4096 Complex64 FFT (higher = faster)"
                  defaultScale="log"
                  allowScaleToggle={true}
                  items={[
                    { label: 'Direct Naive DFT (C)', sublabel: 'O(N²) scalar loop', value: 1, displayValue: '1×', tone: 'danger' },
                    { label: 'Textbook Radix-2 (scalar C)', sublabel: 'Simple bit-rev + recurrence', value: 320, displayValue: '~320×', tone: 'warn' },
                    { label: 'PocketFFT / SciPy (AVX2)', sublabel: 'Zero-dep header, mixed-radix', value: 1150, displayValue: '~1,150×', tone: 'accent' },
                    { label: 'FFTW3 (MEASURE + AVX2/512)', sublabel: 'Tuned codelets + wisdom', value: 1650, displayValue: '~1,650×', tone: 'teal' },
                    { label: 'cuFFT / VkFFT (batched GPU)', sublabel: 'Resident HBM (excl. PCIe copy!)', value: 28000, displayValue: '~28,000×', tone: 'ok' },
                  ]}
                  footnote="Illustrative order-of-magnitude comparison for N=4096; single-shot GPU calls pay PCIe transfer overhead (~10–50 µs) and only win when data stays GPU-resident or batched."
                />
              </Fragment>

              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 State of the Art in FFT Engineering">
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem' }}>
                      <li>
                        <strong>NVIDIA cuFFT &amp; cuFFTDx:</strong> LTO-IR fused pre/post callbacks eliminate
                        separate global-memory passes (e.g., windowing + FFT + power spectrum in one kernel);
                        device-side <strong>cuFFTDx</strong> embeds FFTs inside custom CUDA kernels.
                      </li>
                      <li>
                        <strong>VkFFT (cross-vendor):</strong> Open-source Vulkan/CUDA/HIP/OpenCL/Metal backend
                        matching or beating cuFFT on many shapes via register-level R2C/C2R fusion and zero-copy
                        padding.
                      </li>
                      <li>
                        <strong>Apple vDSP (Accelerate) &amp; oneMKL / ArmPL:</strong> Hardware-tuned SoA SIMD
                        (NEON/SVE/AMX) delivering top perf-per-watt on M-series laptops and Graviton/Xeon servers.
                      </li>
                      <li>
                        <strong>FlashFFTConv (long-context ML):</strong> Formulates 1D FFT convolution as matrix
                        multiplies on Tensor Cores using Monarch decomposition — accelerating Hyena/Mamba/SSM
                        models at 32k–1M token lengths!
                      </li>
                    </ul>
                  </div>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Always include the caveat when someone pitches &ldquo;let&rsquo;s move our audio FFT to the
                GPU&rdquo;: for a single 1024-sample real-time buffer, copying 4 KB over PCIe costs ~10–20 µs —
                longer than computing the entire FFT on one CPU core (~1–2 µs)! GPUs dominate strictly when
                you run <strong>large batches</strong> (radar cubes, spectrograms, 3D cryo-EM) or keep tensors{' '}
                <strong>device-resident</strong> across an entire ML / DSP pipeline.
              </p>
            </div>
          ),
        },
        {
          id: 'simd-check-layout',
          title: 'Retrieval Check: FFTW Planning & Memory Layout',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Understanding',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Multi-threaded C++ SDR server processing 1MHz RF streams with FFTW3 (N = 16,384)"
              prompt="Which engineering change improves BOTH safety and sustained steady-state throughput?"
              options={[
                {
                  id: 'a',
                  label: 'Create plans once under a mutex on startup (importing saved wisdom), run fftw_execute_dft() lock-free per thread, and switch to rfft for real ADC streams',
                  detail: 'Separates non-thread-safe planning from lock-free execution while halving FLOPs via Hermitian symmetry.',
                },
                {
                  id: 'b',
                  label: 'Call fftw_plan_dft_1d(FFTW_EXHAUSTIVE) inside every worker loop on every frame',
                  detail: 'Re-planning ensures optimal CPU selection as clock speed fluctuates.',
                },
                {
                  id: 'c',
                  label: 'Force interleaved AoS layout and disable AVX2 to eliminate SIMD rounding',
                  detail: 'Scalar code always outperforms SIMD due to fewer pipeline stalls.',
                },
                {
                  id: 'd',
                  label: 'Offload each single 16 KB frame individually across PCIe to cuFFT synchronously',
                  detail: 'GPU FFTs always beat CPU regardless of transfer latency.',
                },
              ]}
              correctId="a"
              explanation="FFTW's planner mutates global state and is NOT thread-safe, plus FFTW_MEASURE/PATIENT/EXHAUSTIVE takes milliseconds to minutes. Always serialize planning at startup (or load serialized wisdom), use the thread-safe new-array execute API (fftw_execute_dft) in hot worker loops, and use real-to-complex (r2c) plans on real ADC data to save ~2× compute and bandwidth."
            />
          ),
          notes: (
            <div>
              <p>
                Real-time audio and SDR postmortems repeatedly trace multi-millisecond stutter spikes back to
                one line of code: someone creating an FFT plan lazily on the first callback inside a
                high-priority real-time thread!
              </p>
            </div>
          ),
        },
        {
          id: 'simd-check-prime-length',
          title: 'Retrieval Check: Choosing Fast Transform Lengths & RFFT Output',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Understanding',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Python scientific pipeline | Real float64 signal of length N = 1,000,003 (prime) | Memory-sensitive server"
              prompt="You want the exact spectrum of this real signal with maximum speed and minimum memory. What is the best choice?"
              options={[
                {
                  id: 'a',
                  label: 'Run complex fft() and zero out the upper half manually after computing',
                  detail: 'Complex FFT is always faster than real RFFT due to simpler symmetry.',
                },
                {
                  id: 'b',
                  label: 'Pad to 1,000,003 × 2 = 2,000,006 to avoid Bluestein overhead',
                  detail: 'Doubling a prime length always produces a power of 2.',
                },
                {
                  id: 'c',
                  label: 'Use rfft() (returning N//2 + 1 = 500,002 unique complex bins) — and if slight zero-padding is allowed for convolution/display, pad to next_fast_len(N) (5-smooth factor)',
                  detail: 'Exploits Hermitian symmetry for ~2× speedup and avoids slower prime-length Bluestein fallback.',
                },
                {
                  id: 'd',
                  label: 'Truncate to 1,000,000 samples silently without checking window/aliasing impact',
                  detail: 'Dropping 3 samples never alters narrowband frequency analysis.',
                },
              ]}
              correctId="c"
              explanation="For real inputs, Hermitian symmetry guarantees X[N−k] = conj(X[k]), so rfft() returns only the ⌊N/2⌋ + 1 unique bins in roughly half the time and RAM. Moreover, prime N = 1,000,003 triggers Bluestein's algorithm (exact O(N log N), but ~3×–5× slower than a smooth composite size). When zero-padding is valid (such as linear convolution or interpolated display), padding to scipy.fft.next_fast_len(N) (factors of 2, 3, 5) recovers full mixed-radix SIMD speed."
            />
          ),
          notes: (
            <div>
              <p>
                Notice the subtle distinction: if you <em>must</em> preserve the exact original DFT bin grid
                (for example, synchronous coherent ADC testing), keep <code>N = 1,000,003</code> with{' '}
                <code>rfft</code>. When zero-padding is mathematically valid (linear convolution, spectral
                interpolation), snap up to <code>next_fast_len(N)</code>!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'staff-production-triage',
      number: '2.4',
      title: 'Staff Production Triage & End-to-End Spectral Pipeline',
      depth: 'sota',
      summary:
        'Diagnose the six most expensive silent FFT bugs in production audio, RF, and vibration systems using a systematic end-to-end checklist and realistic incident trace.',
      prerequisites: ['Topics 01 and 02'],
      terms: [
        'DC Offset Removal',
        'Subnormal / Denormal',
        'FTZ / DAZ',
        'RT Audio XRun',
        'SFDR',
        'Pipeline Verification',
      ],
      slides: [
        {
          id: 'triage-playbook-svg',
          title: 'End-to-End Production Spectral Pipeline & Top 6 Silent Failure Points',
          subtitle: 'Every stage where mathematically "correct" FFT code breaks silently',
          tag: 'Pipeline Map',
          fragments: 2,
          takeaway:
            'Most real-world FFT bugs happen BEFORE or AFTER the fft() call — in DC removal, window scaling, planning latency, or denormal tail stalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <svg
                  viewBox="0 0 760 212"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-elevated)', borderRadius: '10px', border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="End-to-end production spectral pipeline annotated with six silent failure points"
                >
                  {/* Pipeline boxes */}
                  {[
                    { x: 18, label: '1. Frame & Hop', sub: 'Ring Buffer', bug: 'Bug 1: Wrap tail' },
                    { x: 142, label: '2. DC Remove', sub: 'Subtract mean', bug: 'Bug 2: Bin-0 leak' },
                    { x: 266, label: '3. Window', sub: 'Periodic w[n]', bug: 'Bug 3: sym=True' },
                    { x: 390, label: '4. RFFT Plan', sub: 'Pre-planned', bug: 'Bug 4: Plan in RT' },
                    { x: 514, label: '5. Scaling', sub: 'CG vs ENBW', bug: 'Bug 5: +1.76 dB' },
                    { x: 638, label: '6. Post / Tail', sub: 'OLA / dB log', bug: 'Bug 6: Denormals' },
                  ].map((st, idx) => (
                    <g key={st.label}>
                      <rect x={st.x} y="36" width="104" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
                      <text x={st.x + 52} y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">{st.label}</text>
                      <text x={st.x + 52} y="78" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{st.sub}</text>
                      {idx < 5 && (
                        <line x1={st.x + 104} y1="65" x2={st.x + 124} y2="65" stroke="var(--accent)" strokeWidth="2" />
                      )}
                      {/* Down connector to bug box */}
                      <line x1={st.x + 52} y1="94" x2={st.x + 52} y2="122" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 2" />
                      <rect x={st.x} y="122" width="104" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                      <text x={st.x + 52} y="148" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--danger)">{st.bug}</text>
                    </g>
                  ))}
                  <text x="380" y="192" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)" fontWeight="600">
                    Tip: Build a unit-test suite with (a) DC-only, (b) half-bin sine, (c) white noise, and (d) impulse inputs!
                  </text>
                </svg>
              </Fragment>

              <Fragment index={1}>
                <Callout kind="production" title="Golden 4-Signal FFT Verification Harness">
                  <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                    Before trusting any spectral pipeline in production, assert all 4 invariants in CI:
                    (1) <strong>Pure integer-bin cosine A·cos</strong> → peak equals <em>A</em> within 1e−6;
                    (2) <strong>White Gaussian noise (σ²)</strong> → mean PSD equals <em>σ² / fs</em> (proves
                    ENBW scaling); (3) <strong>Unit impulse δ[n]</strong> → flat 0 dB magnitude across all
                    bins; (4) <strong>Constant DC + offset</strong> → low bins stay clean after mean removal.
                  </div>
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Also check IEEE-754 <strong>subnormals (denormals)</strong>: silent audio decay tails near{' '}
                  <span className="mono">1e−38</span> can trigger 10×–100× CPU microcode stalls on x86 unless
                  you enable hardware flush-to-zero (<span className="mono">FTZ / DAZ</span>) in MXCSR!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                In 10 years of reviewing DSP codebases, the core FFT library itself is almost <em>never</em>{' '}
                buggy. Over 90% of outages and wrong measurements come from the 6 red boxes right underneath
                the blue pipeline!
              </p>
              <p>
                Bookmark the <strong>Golden 4-Signal CI Harness</strong>: those four synthetic tests take
                less than 10 milliseconds in CI and catch every single scaling, endpoint, DC-leak, and
                overlap bug immediately.
              </p>
            </div>
          ),
        },
        {
          id: 'triage-silent-bugs-table',
          title: 'Diagnostic Matrix: Symptom → Root Cause → Fast Verification → Fix',
          subtitle: 'Quick-reference playbook for spectral anomalies in production',
          tag: 'Triage Playbook',
          fragments: 1,
          takeaway:
            'Recognize each signature dB error immediately: −6.0 dB = missing Hann CG, +1.76 dB = missing ENBW, rhythmic click = OLA/OLS wrap bug.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Observed Symptom</th>
                      <th>Most Likely Root Cause</th>
                      <th>Fast Verification Check</th>
                      <th>Fix</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Tone amplitude reads 0.5× (−6 dB)</td>
                      <td>Missing Hann coherent gain correction</td>
                      <td>Test unit integer-bin sine</td>
                      <td>Multiply magnitude by <span className="mono">1 / CG</span> (2.0 for Hann)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Noise floor reads +1.76 dB high</td>
                      <td>Divided PSD by <span className="mono">CG²</span> instead of <span className="mono">Σw²</span></td>
                      <td>Integrate PSD vs. time variance</td>
                      <td>Normalize PSD by <span className="mono">fs · Σw[n]²</span></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Huge low-frequency ramp at bins 0–4</td>
                      <td>Unremoved sensor DC offset × window lobe</td>
                      <td>Print <span className="mono">mean(frame)</span></td>
                      <td>Subtract frame mean (or HPF) before window</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Audible buzz at rate fs / L</td>
                      <td>Circular wrap (<span className="mono">N_fft &lt; L+M−1</span>) or COLA violation</td>
                      <td>Feed constant 1.0 stream</td>
                      <td>Pad <span className="mono">N_fft ≥ L+M−1</span> &amp; periodic window</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Periodic 20 ms RT-audio XRuns</td>
                      <td>Lazy FFTW plan creation or page fault on RT thread</td>
                      <td>Profile p99 callback latency</td>
                      <td>Pre-plan + <span className="mono">mlock</span> buffers before start</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>CPU spikes only during quiet pauses</td>
                      <td>Subnormal float32 (~1e−38) microcode trap</td>
                      <td>Check <span className="mono">min|x|</span> in tail</td>
                      <td>Enable FTZ/DAZ or inject tiny −150 dB dither</td>
                    </tr>
                  </tbody>
                </table>
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)', fontSize: '0.82rem' }}>
                  <strong>Single-Sided Factor of 2 Check:</strong> When converting full complex DFT to
                  single-sided <span className="mono">[0 .. fs/2]</span> real spectrum, multiply bins{' '}
                  <span className="mono">1 .. N/2−1</span> by <strong>2</strong> (power by <strong>2</strong>
                  for PSD, amplitude by <strong>2</strong> for magnitude) — do <em>NOT</em> double DC (bin 0)
                  or Nyquist (bin N/2)!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize the two golden dB fingerprints for Hann windows: <strong>−6.02 dB</strong> (exact
                factor of 0.5) screams &ldquo;forgot coherent gain,&rdquo; and <strong>+1.76 dB</strong>
                (<MathFormula tex="10\log_{10}(1.5)" />) screams &ldquo;forgot ENBW when computing noise PSD!&rdquo;
              </p>
            </div>
          ),
        },
        {
          id: 'triage-incident-trace',
          title: 'Incident Postmortem: False Bearing-Fault Alarms & RT XRuns',
          subtitle: 'Tracing a multi-fault spectral anomaly detector outage step-by-step',
          tag: 'Staff Postmortem',
          fragments: 1,
          takeaway:
            'Independent small shortcuts (Rect window + 16× zero-pad + lazy FFTW plan + missing ENBW) compound into silent production outages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Industrial Acoustic Anomaly Detector Incident Trace (fs = 16 kHz)"
                  columns={['Pipeline Field', 'Observed State', 'Transition']}
                  steps={[
                    {
                      label: 'v1.0 Healthy',
                      summary: 'N_data=1024 Hann periodic, N_fft=2048, pre-planned FFTW wisdom, Σw² PSD scaling.',
                      status: 'ok',
                      state: {
                        'Window / Pad': 'Hann (periodic) / 2×',
                        'Dynamic Range': '−55 dB clean floor',
                        'Bearing Fault (−45 dB)': 'DETECTED (SNR +10 dB)',
                        'p99 Latency': '0.4 ms (budget 4 ms)',
                        'PSD Error': '0.0 dB',
                      },
                    },
                    {
                      label: 'v2.0 "Perf Refactor"',
                      summary: 'Engineer removed Hann to "sharpen resolution", added 16× zero-pad, lazy FFTW_MEASURE on hot path.',
                      status: 'fault',
                      state: {
                        'Window / Pad': 'Rectangular / 16×',
                        'Dynamic Range': '−14 dB (flooded!)',
                        'Bearing Fault (−45 dB)': 'MASKED (missed!)',
                        'p99 Latency': '48 ms XRun spikes',
                        'PSD Error': '0.0 dB',
                      },
                    },
                    {
                      label: 'v2.1 Hotfix (partial)',
                      summary: 'Switched to Blackman (−58 dB) and moved plan to init, but divided PSD by CG² instead of Σw².',
                      status: 'fault',
                      state: {
                        'Window / Pad': 'Blackman / 2×',
                        'Dynamic Range': '−60 dB clean floor',
                        'Bearing Fault (−45 dB)': 'DETECTED',
                        'p99 Latency': '0.5 ms',
                        'PSD Error': '+2.38 dB (false alarms!)',
                      },
                    },
                    {
                      label: 'v2.2 Fixed & Verified',
                      summary: 'Blackman (periodic), pre-planned wisdom, ENBW Σw² norm, golden 4-signal CI gate added.',
                      status: 'ok',
                      state: {
                        'Window / Pad': 'Blackman (periodic) / 2×',
                        'Dynamic Range': '−60 dB clean floor',
                        'Bearing Fault (−45 dB)': 'DETECTED (SNR +15 dB)',
                        'p99 Latency': '0.5 ms',
                        'PSD Error': '0.0 dB (CI-verified)',
                      },
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Note on v2.1&rsquo;s +2.38 dB shift:</strong> Blackman&rsquo;s ENBW is{' '}
                  <strong>1.73 bins</strong>, and <MathFormula tex="10\log_{10}(1.73) = +2.38\text{ dB}" /> —
                  enough to trip every fleet-wide broadband noise-floor threshold alarm at 3 AM!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through the 4 states of this realistic postmortem. Notice how v2.1 fixed the missed
                bearing fault and fixed the latency XRuns, yet triggered a brand-new pager storm simply
                because dividing by Blackman&rsquo;s <code>CG²</code> instead of <code>Σw²</code> shifted
                the entire broadband spectrum up by <strong>+2.38 dB</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'triage-check-final',
          title: 'Final Synthesis Check: End-to-End Spectral Engineering',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Understanding',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Production real-time monitor | fs = 48 kHz | Real signal | Detect a −65 dB spur 8 bins from a 0 dB non-integer-bin carrier AND run 24/7 with zero XRuns"
              prompt="Which complete design satisfies accuracy, dynamic range, and real-time latency constraints?"
              options={[
                {
                  id: 'a',
                  label: 'Rectangular window + 16× zero-padding + fftw_plan_dft_1d inside audio callback + normalize by N',
                  detail: 'Zero-padding hides the −13 dB side lobes and dynamic planning handles drift.',
                },
                {
                  id: 'b',
                  label: 'Hann window (sym=True) + complex FFT + divide PSD by CG² + discard first M−1 of N_fft = M',
                  detail: 'Hann reaches −31.5 dB side lobes which suppresses a −65 dB spur cleanly.',
                },
                {
                  id: 'c',
                  label: 'Overlap-Save with N_fft = L + 1 for a 512-tap FIR + naive radix-2 recurrence in float32',
                  detail: 'Saves memory by minimizing N_fft below filter length M.',
                },
                {
                  id: 'd',
                  label: 'Remove DC → periodic Kaiser (β ≥ 9.5) or Blackman–Harris window → pre-planned RFFT (2×–4× pad for peak readout) → scale tones by 1/Σw and PSD by 1/(fs·Σw²) → enable FTZ/DAZ',
                  detail: 'Deep < −70 dB side lobes uncover the −65 dB spur, pre-planned RFFT prevents XRuns, exact CG/ENBW scaling passes CI checks.',
                },
              ]}
              correctId="d"
              explanation="Every stage aligns cleanly: DC removal prevents low-bin smear; periodic Kaiser (β ≥ 9.5) or 4-term Blackman–Harris (−92 dB) beats the −65 dB spur target with margin; pre-planned RFFT eliminates real-time planning XRuns and halves compute; scaling tones by 1/Σw and noise PSD by 1/(fs·Σw²) avoids CG/ENBW errors; and FTZ/DAZ eliminates subnormal CPU stalls."
            />
          ),
          notes: (
            <div>
              <p>
                Congratulations — you now hold the complete end-to-end mental model of discrete spectral
                analysis, from the geometry of the Dirichlet kernel all the way down to AVX-512 SIMD lanes
                and 3 AM production triage!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
