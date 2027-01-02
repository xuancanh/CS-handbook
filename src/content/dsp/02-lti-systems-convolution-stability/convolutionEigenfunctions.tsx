import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  CustomLab,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { LtiImpulseConvolutionLab } from './labs/LtiImpulseConvolutionLab';

export const convolutionEigenfunctionsTopic: Topic = {
  id: 'convolution-eigenfunctions',
  number: '2.2',
  title: 'Convolution, Circular Aliasing & Complex Exponential Eigenfunctions',
  summary:
    'Master flip-and-slide linear convolution, eliminate circular FFT wrap-around with exact zero-padding, prove why complex exponentials are eigenfunctions of every LTI system, and explore modern Overlap-Save and 2024–2026 long-convolution architectures.',
  status: 'ready',
  sections: [
    // =========================================================================
    // Section 2.2.1 — Concept
    // =========================================================================
    {
      id: 'linear-vs-circular-convolution',
      number: '2.2.1',
      title: 'Linear vs. Circular Convolution & Zero-Padding',
      depth: 'concept',
      summary:
        'See the exact geometry of flip-and-slide convolution, why an unpadded FFT quietly wraps the tail onto the head, and how zero-padding prevents time-domain aliasing.',
      terms: [
        'Linear convolution',
        'Support length',
        'Flip-and-slide',
        'Circular convolution',
        'Modulo-N wrap-around',
        'Time-domain aliasing',
        'Zero-padding',
      ],
      slides: [
        {
          id: 'conv-vocab-primer',
          title: 'Two Ways to Slide a Filter: Straight Line vs. Ring Buffer',
          subtitle: 'Motivating problem & plain-English vocabulary primer',
          tag: 'Primer',
          fragments: 2,
          takeaway:
            'Linear convolution grows to length L + M − 1. Circular convolution folds anything past index N − 1 right back onto index 0 unless N ≥ L + M − 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>
                  <strong>Motivating problem:</strong> Direct convolution of a 10-second audio clip with a 1-second reverb takes tens of billions of multiply-adds. Engineers speed it up 1,000× using the FFT — but the FFT secretly computes <em>circular</em> convolution instead of <em>linear</em> convolution! If you forget to pad with zeros, the end of your reverb wraps right back into the beginning as an audible click.
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Linear convolution vocabulary
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem', lineHeight: 1.48 }}>
                      <div>
                        <strong style={{ color: 'var(--teal)' }}>Linear convolution (<MathFormula tex="x * h" />)</strong>: Exact output of an LTI system on an infinite zero-padded axis: <MathFormula tex="y[n] = \sum_k x[k]\,h[n-k]" />.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--accent)' }}>Support length (<MathFormula tex="L + M - 1" />)</strong>: If <MathFormula tex="x" /> has length <MathFormula tex="L" /> and <MathFormula tex="h" /> has length <MathFormula tex="M" />, their linear convolution has exact length <MathFormula tex="L + M - 1" />.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--purple)' }}>Flip-and-slide</strong>: Reverse <MathFormula tex="h[k] \to h[-k]" />, shift right by <MathFormula tex="n" /> to get <MathFormula tex="h[n-k]" />, multiply elementwise with <MathFormula tex="x[k]" />, and sum.
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Circular convolution vocabulary
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem', lineHeight: 1.48 }}>
                      <div>
                        <strong style={{ color: 'var(--danger)' }}>Circular convolution (<MathFormula tex="x \circledast_N h" />)</strong>: Fixed length-<MathFormula tex="N" /> sum where indices wrap modulo <MathFormula tex="N" />: <MathFormula tex="y_N[n] = \sum_{k=0}^{N-1} x[k]\,h[(n-k)\bmod N]" />.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--warn)' }}>Time-domain aliasing</strong>: When <MathFormula tex="N < L + M - 1" />, tail samples at <MathFormula tex="n \ge N" /> fold onto <MathFormula tex="n \bmod N" /> and corrupt the start of the output!
                      </div>
                      <div>
                        <strong style={{ color: 'var(--ok)' }}>Zero-padding</strong>: Appending trailing zeros so both arrays have length <MathFormula tex="N \ge L + M - 1" /> (often next power of 2 for radix-2 FFT speed).
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.68rem 0.9rem', fontSize: '0.82rem' }}>
                  <strong>Algebraic laws of linear convolution (crucial for system pipelines):</strong>{' '}
                  <em>Commutative</em> (<MathFormula tex="x * h = h * x" />),{' '}
                  <em>Associative</em> (<MathFormula tex="x * (h_1 * h_2) = (x * h_1) * h_2" /> — series filters commute!), and{' '}
                  <em>Distributive</em> (<MathFormula tex="x * (h_1 + h_2) = x * h_1 + x * h_2" /> — parallel filters add!).
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why circular convolution exists in the first place: the <strong>Discrete Fourier Transform (DFT)</strong> of length <MathFormula tex="N" /> treats every finite array as if it repeats periodically forever with period <MathFormula tex="N" />. Multiplying two length-<MathFormula tex="N" /> DFTs therefore computes <MathFormula tex="x \circledast_N h" /> — <em>never</em> linear convolution unless you give it breathing room!
              </p>
              <p>
                The algebraic laws at the bottom also give you massive engineering leverage: if you cascade a low-pass filter <MathFormula tex="h_1" /> and a high-pass filter <MathFormula tex="h_2" />, associativity means you can swap their order or pre-convolve them into one single kernel <MathFormula tex="h_{\text{eq}} = h_1 * h_2" /> (in exact arithmetic!).
              </p>
            </>
          ),
        },
        {
          id: 'conv-flip-slide-svg',
          title: 'Visualizing Linear vs. Circular Wrap-Around Aliasing',
          subtitle: 'Why an unpadded ring buffer folds the tail right on top of sample 0',
          tag: 'Diagram',
          fragments: 2,
          takeaway:
            'Circular convolution is literally linear convolution chopped into chunks of length N and stacked on top of each other.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Side-by-side: Linear line (length L+M−1 = 4) vs. Modulo-3 ring (N = 3)
                  </div>
                  <svg viewBox="0 0 740 162" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Comparison of linear convolution axis versus circular modulo-N wrap-around">
                    {/* Left: Linear convolution */}
                    <rect x={14} y={12} width={344} height={138} rx={8} fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth={1.5} />
                    <text x={186} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--teal)">Linear Convolution (safe infinite axis)</text>
                    <line x1={38} y1={108} x2={334} y2={108} stroke="var(--border-strong)" strokeWidth={1.5} />
                    {/* 4 stems: [2, 5, 8, 3] */}
                    <line x1={80} y1={108} x2={80} y2={92} stroke="var(--teal)" strokeWidth={3} />
                    <circle cx={80} cy={92} r={4.5} fill="var(--teal)" />
                    <text x={80} y={84} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--text)" fontFamily="var(--font-mono)">2</text>
                    <text x={80} y={124} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">n=0</text>

                    <line x1={150} y1={108} x2={150} y2={70} stroke="var(--teal)" strokeWidth={3} />
                    <circle cx={150} cy={70} r={4.5} fill="var(--teal)" />
                    <text x={150} y={62} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--text)" fontFamily="var(--font-mono)">5</text>
                    <text x={150} y={124} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">n=1</text>

                    <line x1={220} y1={108} x2={220} y2={48} stroke="var(--teal)" strokeWidth={3} />
                    <circle cx={220} cy={48} r={4.5} fill="var(--teal)" />
                    <text x={220} y={40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--text)" fontFamily="var(--font-mono)">8</text>
                    <text x={220} y={124} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">n=2</text>

                    <rect x={266} y={68} width={48} height={64} rx={5} fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="3 2" />
                    <line x1={290} y1={108} x2={290} y2={84} stroke="var(--danger)" strokeWidth={3} />
                    <circle cx={290} cy={84} r={4.5} fill="var(--danger)" />
                    <text x={290} y={78} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--danger)" fontFamily="var(--font-mono)">3</text>
                    <text x={290} y={124} textAnchor="middle" fontSize={10} fill="var(--danger)" fontFamily="var(--font-mono)">n=3</text>
                    <text x={186} y={142} textAnchor="middle" fontSize={9.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">Tail sample y[3] = 3 sits cleanly at n = 3</text>

                    {/* Arrow between boxes */}
                    <line x1={358} y1={81} x2={376} y2={81} stroke="var(--danger)" strokeWidth={2.2} />
                    <polygon points="376,76 384,81 376,86" fill="var(--danger)" />

                    {/* Right: Circular mod 3 */}
                    <rect x={386} y={12} width={340} height={138} rx={8} fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth={1.5} />
                    <text x={556} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--danger)">Circular Convolution at N = 3 (aliased!)</text>
                    <line x1={410} y1={108} x2={702} y2={108} stroke="var(--border-strong)" strokeWidth={1.5} />

                    {/* n=0 gets 2 + 3 = 5 */}
                    <line x1={466} y1={108} x2={466} y2={70} stroke="var(--danger)" strokeWidth={3.5} />
                    <circle cx={466} cy={70} r={4.8} fill="var(--danger)" />
                    <text x={466} y={62} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--danger)" fontFamily="var(--font-mono)">2+3=5!</text>
                    <text x={466} y={124} textAnchor="middle" fontSize={10} fill="var(--danger)" fontFamily="var(--font-mono)">n=0</text>

                    <line x1={556} y1={108} x2={556} y2={70} stroke="var(--ok)" strokeWidth={3} />
                    <circle cx={556} cy={70} r={4.5} fill="var(--ok)" />
                    <text x={556} y={62} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--text)" fontFamily="var(--font-mono)">5</text>
                    <text x={556} y={124} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">n=1</text>

                    <line x1={646} y1={108} x2={646} y2={48} stroke="var(--ok)" strokeWidth={3} />
                    <circle cx={646} cy={48} r={4.5} fill="var(--ok)" />
                    <text x={646} y={40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--text)" fontFamily="var(--font-mono)">8</text>
                    <text x={646} y={124} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">n=2</text>

                    {/* Wrap-around curved arrow */}
                    <path d="M 684 96 C 684 14, 490 14, 474 50" fill="none" stroke="var(--danger)" strokeWidth={1.8} strokeDasharray="4 3" />
                    <polygon points="469,48 472,58 479,51" fill="var(--danger)" />
                    <text x={556} y={142} textAnchor="middle" fontSize={9.5} fill="var(--danger)" fontFamily="var(--font-mono)">y[3] wraps onto n = 3 mod 3 = 0 (corrupt!)</text>
                  </svg>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.68rem 0.9rem' }}>
                  <MathFormula
                    tex="y_{\text{circ}, N}[n] = \sum_{r=-\infty}^{\infty} y_{\text{lin}}[n - rN], \qquad n \in \{0, 1, \dots, N-1\}"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.2rem' }}>
                    Here <MathFormula tex="r" /> is the wrap index. Notice how <strong>only</strong> the first <MathFormula tex="M - 1" /> indices (<MathFormula tex="0 \le n \le M - 2" />) get corrupted when <MathFormula tex="N \ge L" /> — the remaining samples stay exact! (That exact trick powers Overlap-Save!)
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the dashed red arrow across the right-hand box. Because <MathFormula tex="y_{\text{lin}}" /> has length <MathFormula tex="4" /> (<MathFormula tex="[2, 5, 8, 3]" />) and we squeezed it into a length-<MathFormula tex="3" /> circular buffer, index <MathFormula tex="n = 3" /> has nowhere to go except <MathFormula tex="3 \bmod 3 = 0" />. It adds straight onto <MathFormula tex="y[0] = 2" />, corrupting it to <MathFormula tex="5" />!
              </p>
              <p>
                Meanwhile, indices <MathFormula tex="n = 1" /> and <MathFormula tex="n = 2" /> are completely untouched. In production streaming DSP, realizing <em>exactly which indices get aliased</em> is the key insight behind <strong>Overlap-Save</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'conv-worked-hand',
          title: 'Worked Example: Flip-and-Slide by Hand on x = [1, 2, 3], h = [2, 1]',
          subtitle: 'Compute every single dot product for linear, N = 3 circular, and N = 4 zero-padded',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Every output sample y[n] is a dot product of x[k] with a shifted flipped copy of h; padding to N = 4 eliminates every wrap-around term.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>
                  x = [1, 2, 3] (L = 3) &nbsp;·&nbsp; h = [2, 1] (M = 2) &nbsp;·&nbsp; Flipped h[−k]: h[0]=2, h[1]=1 &nbsp;·&nbsp; Linear len = 3 + 2 − 1 = 4
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                      Linear convolution y_lin[n] (slide h[n−k])
                    </div>
                    <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', lineHeight: 1.65 }}>
                      <div>n=0: x[0]·h[0] = 1×2 = <strong>2</strong></div>
                      <div>n=1: x[0]·h[1] + x[1]·h[0] = 1×1 + 2×2 = <strong>5</strong></div>
                      <div>n=2: x[1]·h[1] + x[2]·h[0] = 2×1 + 3×2 = <strong>8</strong></div>
                      <div>n=3: x[2]·h[1] = 3×1 = <strong>3</strong></div>
                      <div style={{ color: 'var(--teal)', fontWeight: 700, marginTop: '0.25rem' }}>
                        ⇒ y_lin = [2, 5, 8, 3]
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Circular N = 3 vs. Zero-Padded N = 4
                    </div>
                    <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', lineHeight: 1.65 }}>
                      <div><strong>At N = 3</strong> (h_pad = [2, 1, 0]):</div>
                      <div>n=0: 1·h[0] + 2·h[2] + <span style={{ color: 'var(--danger)' }}>3·h[1]</span> = 2+0+<span style={{ color: 'var(--danger)' }}>3</span> = <strong style={{ color: 'var(--danger)' }}>5</strong></div>
                      <div>n=1: 1·h[1] + 2·h[0] + 3·h[2] = 1+4+0 = <strong>5</strong></div>
                      <div>n=2: 1·h[2] + 2·h[1] + 3·h[0] = 0+2+6 = <strong>8</strong></div>
                      <div style={{ color: 'var(--ok)', fontWeight: 700, marginTop: '0.25rem' }}>
                        At N = 4 (x=[1,2,3,0], h=[2,1,0,0]) ⇒ [2, 5, 8, 3] ✓
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Quick sum-of-entries sanity check">
                  For <strong>any</strong> two finite sequences, <MathFormula tex="\sum_n y_{\text{lin}}[n] = \left(\sum_k x[k]\right)\left(\sum_m h[m]\right)" />! Check ours: <MathFormula tex="(1+2+3)(2+1) = 6 \times 3 = 18" />, and <MathFormula tex="2+5+8+3 = 18" />. (Even circular convolution preserves the sum: <MathFormula tex="5+5+8=18" />!)
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This exact example is pre-loaded as the default preset on the very next slide&apos;s interactive lab! Watch the red wrapped diamond <MathFormula tex="h[(0 - 2) \bmod 3] = h[1] = 1" /> appear at <MathFormula tex="k = 2" /> when <MathFormula tex="N = 3" />, and then slide <MathFormula tex="N" /> from <MathFormula tex="3" /> up to <MathFormula tex="4" /> to watch the red error instantly collapse to zero.
            </p>
          ),
        },
        {
          id: 'conv-interactive-lab',
          title: 'Interactive Lab: Linear vs. Circular Convolution & BIBO Checker',
          subtitle: 'Step flip-and-slide, adjust zero-padding N, and probe impulse-response stability',
          tag: 'Lab',
          fragments: 0,
          takeaway:
            'Zero-padding to N ≥ L + M − 1 drives L₂ aliasing error to exactly zero; BIBO stability flips cleanly at |a| = 1.',
          visual: (
            <CustomLab
              title="LTI Convolution & BIBO Stability Lab"
              badge="Interactive Lab"
            >
              <LtiImpulseConvolutionLab />
            </CustomLab>
          ),
          notes: (
            <p>
              Try two quick experiments: (1) On <strong>Linear vs. Circular Convolution</strong>, keep <MathFormula tex="N = 3" /> and step <MathFormula tex="n = 0" /> to inspect the wrapped <MathFormula tex="3 \times 1 = 3" /> contribution, then slide <MathFormula tex="N" /> to <MathFormula tex="4" /> and verify L₂ error becomes 0. (2) Switch to <strong>Impulse Response &amp; BIBO Checker</strong> and compare <em>Causal IIR</em> at <MathFormula tex="a = 0.95" /> vs <MathFormula tex="a = 1.00" />, then click <em>Harmonic</em> to watch <MathFormula tex="h[n] \to 0" /> while the ℓ¹ sum climbs without bound!
            </p>
          ),
        },
        {
          id: 'conv-check-padding',
          title: 'Retrieval Check: Minimum FFT Length & Aliased Indices',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You convolve an audio frame x[n] of length L = 100 with an FIR filter h[n] of length M = 25 using a length-N FFT."
              prompt="What is the minimum N for exact linear convolution, and which output indices are corrupted if you mistakenly pick N = 120?"
              options={[
                {
                  id: 'a',
                  label: 'Minimum N = 125; indices 120..124 are corrupted',
                  detail: 'Circular convolution only loses samples past N−1 without touching index 0.',
                },
                {
                  id: 'b',
                  label: 'Minimum N = 100; all 100 indices are corrupted equally',
                  detail: 'Aliasing spreads uniformly across the entire frame.',
                },
                {
                  id: 'c',
                  label: 'Minimum N = 124 (128 for radix-2); indices 0..3 are corrupted',
                  detail: 'Linear length is 100 + 25 − 1 = 124, so at N = 120 the 4 tail samples (120..123) wrap onto 0..3.',
                },
                {
                  id: 'd',
                  label: 'Minimum N = 124; indices 96..119 are corrupted',
                  detail: 'Circular wrap-around damages the end of the buffer rather than the start.',
                },
              ]}
              correctId="c"
              explanation="Full linear convolution length is L + M − 1 = 100 + 25 − 1 = 124 samples (indexed 0..123). In practice you zero-pad both arrays to N = 128 (next power of 2 for a fast radix-2 FFT). If you mistakenly choose N = 120, the 4 overflow samples at indices 120, 121, 122, 123 wrap modulo 120 and add onto indices 0, 1, 2, 3 — leaving indices 4..119 completely exact!"
            />
          ),
          notes: (
            <p>
              Memorize the exact formula: overflow count = <MathFormula tex="\max(0, L + M - 1 - N)" />. Those overflow samples always land at the <em>front</em> of the buffer (indices <MathFormula tex="0 \dots \text{overflow}-1" />).
            </p>
          ),
        },
      ],
    },

    // =========================================================================
    // Section 2.2.2 — Mechanism
    // =========================================================================
    {
      id: 'complex-exponential-eigenfunctions',
      number: '2.2.2',
      title: 'Complex Exponential Eigenfunctions & Frequency Response',
      depth: 'mechanism',
      summary:
        'Understand why pure tones pass through any LTI filter with their frequency untouched — only scaled and phase-shifted by the eigenvalue H(s), H(z), or H(e^{jω}).',
      terms: [
        'Eigenfunction',
        'Eigenvalue',
        'Complex exponential',
        'Transfer function',
        'Frequency response',
        'Magnitude response',
        'Phase response',
        'ROC',
      ],
      slides: [
        {
          id: 'eigen-vocab-primer',
          title: 'Why Equalizers Never Change a Pure Note’s Pitch',
          subtitle: 'Motivating problem & eigenfunction vocabulary primer',
          tag: 'Primer',
          fragments: 2,
          takeaway:
            'Complex exponentials e^{st} and zⁿ are eigenfunctions of every LTI system: they emerge unchanged in shape, multiplied only by a complex number H.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>
                  <strong>Motivating problem:</strong> Crank the bass slider on a stereo equalizer while playing a 440 Hz tuning fork (pure sine wave). It gets louder or quieter and slightly delayed — it <em>never</em> turns into 880 Hz or adds fuzz! Why do LTI systems leave pure frequencies intact while distorting square waves?
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Linear algebra ↔ Signals dictionary
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem', lineHeight: 1.48 }}>
                      <div>
                        <strong style={{ color: 'var(--accent)' }}>Eigenfunction</strong>: An input signal <MathFormula tex="\phi" /> such that <MathFormula tex="\mathcal{T}\{\phi\} = \lambda\,\phi" />. Just like an eigenvector <MathFormula tex="Av = \lambda v" />, the direction/shape never changes!
                      </div>
                      <div>
                        <strong style={{ color: 'var(--purple)' }}>Eigenvalue (<MathFormula tex="\lambda = H" />)</strong>: A single complex scalar encoding <em>gain</em> <MathFormula tex="|H|" /> and <em>phase shift</em> <MathFormula tex="\angle H" />.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--teal)' }}>Complex exponentials</strong>: <MathFormula tex="e^{st}" /> (continuous, <MathFormula tex="s = \sigma + j\omega" />) and <MathFormula tex="z^n" /> (discrete, <MathFormula tex="z = r e^{j\omega}" />). By Euler&apos;s formula, every cosine is a sum of two complex exponentials!
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Three transforms — one idea
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem', lineHeight: 1.48 }}>
                      <div>
                        <strong style={{ color: 'var(--ok)' }}>Transfer function <MathFormula tex="H(s) / H(z)" /></strong>: Laplace (<MathFormula tex="\int h(t)e^{-st}dt" />) or Z-transform (<MathFormula tex="\sum h[n]z^{-n}" />) — the eigenvalue for general growing/decaying exponentials.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--accent)' }}>Frequency response <MathFormula tex="H(e^{j\omega})" /></strong>: Evaluating <MathFormula tex="H(z)" /> on the unit circle <MathFormula tex="|z|=1" /> (pure steady-state oscillations, <MathFormula tex="\omega \in [-\pi, \pi]" /> rad/sample).
                      </div>
                      <div>
                        <strong style={{ color: 'var(--warn)' }}>ROC (Region of Convergence)</strong>: The set of <MathFormula tex="s" /> or <MathFormula tex="z" /> where the sum/integral converges absolutely. Outside the ROC, the eigenvalue does <em>not</em> exist!
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="The bridge to Fourier, Laplace & Z-transforms">
                  Fourier analysis works solely because complex exponentials diagonalize <strong>every</strong> LTI system simultaneously: messy time-domain convolution (<MathFormula tex="x * h" />) turns into trivial frequency-by-frequency multiplication (<MathFormula tex="H(e^{j\omega}) \cdot X(e^{j\omega})" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                If you remember eigenvectors <MathFormula tex="A v = \lambda v" /> from linear algebra, you already understand the entire frequency domain! An LTI system is a linear operator whose &ldquo;infinite matrix&rdquo; is Toeplitz (constant along every diagonal — that&apos;s time-invariance). The complex exponentials <MathFormula tex="z^n" /> are the exact eigenvectors that diagonalize <em>every</em> Toeplitz operator at once.
              </p>
              <p>
                And why do square waves change shape? Because a square wave is a sum of harmonics (<MathFormula tex="\omega, 3\omega, 5\omega, \dots" />). Each harmonic gets its <em>own</em> different eigenvalue <MathFormula tex="H(e^{jk\omega})" />, so the filter rescales and shifts them unequally!
              </p>
            </>
          ),
        },
        {
          id: 'eigen-svg-diagram',
          title: 'Visualizing the Eigenfunction Action: Scale & Rotate Only',
          subtitle: 'Complex exponential phasor keeps its exact frequency; square wave changes shape',
          tag: 'Diagram',
          fragments: 2,
          takeaway:
            'An LTI system multiplies the rotating phasor e^{jωn} by |H(e^{jω})|·e^{j∠H(e^{jω})} — radius changes by gain, angle rotates by phase.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <svg viewBox="0 0 740 162" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Complex exponential eigenfunction passing through an LTI system as a scaled and rotated phasor">
                    {/* Input phasor circle */}
                    <rect x={14} y={14} width={174} height={134} rx={8} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.4} />
                    <text x={101} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="var(--accent)">{"Input: zⁿ = e^{jωn}"}</text>
                    <circle cx={101} cy={88} r={38} fill="none" stroke="var(--accent)" strokeWidth={1.4} strokeDasharray="3 3" />
                    <line x1={60} y1={88} x2={142} y2={88} stroke="var(--border-strong)" strokeWidth={1} />
                    <line x1={101} y1={46} x2={101} y2={130} stroke="var(--border-strong)" strokeWidth={1} />
                    <line x1={101} y1={88} x2={133} y2={68} stroke="var(--accent)" strokeWidth={2.8} />
                    <circle cx={133} cy={68} r={4} fill="var(--accent)" />
                    <text x={101} y={140} textAnchor="middle" fontSize={9.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">radius = 1, angle = ωn</text>

                    {/* Arrow into LTI */}
                    <line x1={188} y1={81} x2={242} y2={81} stroke="var(--text-muted)" strokeWidth={2.2} />
                    <polygon points="242,76 252,81 242,86" fill="var(--text-muted)" />

                    {/* LTI box */}
                    <rect x={254} y={32} width={202} height={98} rx={8} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.8} />
                    <text x={355} y={62} textAnchor="middle" fontSize={13} fontWeight={800} fill="var(--text)">LTI System h[n]</text>
                    <text x={355} y={84} textAnchor="middle" fontSize={11} fontWeight={650} fill="var(--purple)" fontFamily="var(--font-mono)">{"× H(e^{jω}) = |H|·e^{j∠H}"}</text>
                    <text x={355} y={108} textAnchor="middle" fontSize={9.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">same ω · zero new frequencies</text>

                    {/* Arrow out */}
                    <line x1={456} y1={81} x2={510} y2={81} stroke="var(--ok)" strokeWidth={2.2} />
                    <polygon points="510,76 520,81 510,86" fill="var(--ok)" />

                    {/* Output phasor circle */}
                    <rect x={522} y={14} width={204} height={134} rx={8} fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth={1.4} />
                    <text x={624} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="var(--ok)">{"Output: H(e^{jω}) · e^{jωn}"}</text>
                    <circle cx={624} cy={88} r={38} fill="none" stroke="var(--border-strong)" strokeWidth={1} strokeDasharray="2 3" />
                    <circle cx={624} cy={88} r={26} fill="none" stroke="var(--ok)" strokeWidth={1.5} />
                    <line x1={582} y1={88} x2={666} y2={88} stroke="var(--border-strong)" strokeWidth={1} />
                    <line x1={624} y1={46} x2={624} y2={130} stroke="var(--border-strong)" strokeWidth={1} />
                    <line x1={624} y1={88} x2={649} y2={95} stroke="var(--ok)" strokeWidth={2.8} />
                    <circle cx={649} cy={95} r={4} fill="var(--ok)" />
                    <text x={624} y={140} textAnchor="middle" fontSize={9.5} fill="var(--ok)" fontFamily="var(--font-mono)">radius = |H|, angle = ωn + ∠H</text>
                  </svg>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.68rem 0.9rem', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  <strong>Real-valued cosine shortcut (via Euler + linearity):</strong>{' '}
                  For any real LTI filter (<MathFormula tex="h[n] \in \mathbb{R}" />), <MathFormula tex="H(e^{-j\omega}) = H^*(e^{j\omega})" /> (conjugate symmetry). Therefore:
                  <MathFormula
                    tex="A\cos(\omega_0 n + \phi) \;\xrightarrow{\;\text{LTI}\;}\; A\,|H(e^{j\omega_0})|\cos\!\big(\omega_0 n + \phi + \angle H(e^{j\omega_0})\big)"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the rotating vector (phasor) from left to right. On the left, the unit phasor <MathFormula tex="e^{j\omega n}" /> spins around a circle of radius <MathFormula tex="1" /> at angular speed <MathFormula tex="\omega" /> radians per sample.
              </p>
              <p>
                After passing through the LTI system, the vector still spins at the <strong>exact same speed</strong> <MathFormula tex="\omega" />! Its radius simply shrinks or stretches to <MathFormula tex="|H(e^{j\omega})|" /> (here shown shrunk to ~0.7), and its angle shifts by <MathFormula tex="\angle H(e^{j\omega})" /> (here shown lagging clockwise by <MathFormula tex="-45^\circ" />).
              </p>
            </>
          ),
        },
        {
          id: 'eigen-worked-example',
          title: 'Worked Example: 2-Tap Moving Average at DC, π/2, and Nyquist',
          subtitle: 'Hand-calculating H(e^{jω}) = 0.5 + 0.5·e^{−jω} at three classic frequencies',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Two adjacent samples averaged together pass DC untouched (gain 1), lag mid-band by 45° (−3 dB), and completely erase Nyquist (gain 0).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.84rem' }}>
                  Filter: <MathFormula tex="y[n] = 0.5x[n] + 0.5x[n-1]" /> &nbsp;⇒&nbsp; <MathFormula tex="h = [0.5, 0.5]" /> &nbsp;⇒&nbsp;{' '}
                  <MathFormula tex="H(e^{j\omega}) = \sum_k h[k]e^{-j\omega k} = 0.5 + 0.5e^{-j\omega}" />
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      1. DC (ω = 0, constant x[n] = 1)
                    </div>
                    <div style={{ fontSize: '0.79rem', fontFamily: 'var(--font-mono)', lineHeight: 1.58 }}>
                      <div>e^(−j·0) = 1</div>
                      <div>H(1) = 0.5(1 + 1) = <strong>1.0</strong></div>
                      <div>|H| = 1.0 (0.0 dB)</div>
                      <div>∠H = 0° (no delay shift)</div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      2. Quarter-band (ω = π/2)
                    </div>
                    <div style={{ fontSize: '0.79rem', fontFamily: 'var(--font-mono)', lineHeight: 1.58 }}>
                      <div>e^(−jπ/2) = −j</div>
                      <div>H(j) = 0.5 − 0.5j</div>
                      <div>|H| = √0.5 ≈ <strong>0.707 (−3.01 dB)</strong></div>
                      <div>∠H = <strong>−π/4 (−45°)</strong></div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      3. Nyquist (ω = π, [1, −1, 1, −1])
                    </div>
                    <div style={{ fontSize: '0.79rem', fontFamily: 'var(--font-mono)', lineHeight: 1.58 }}>
                      <div>e^(−jπ) = −1</div>
                      <div>H(−1) = 0.5(1 − 1) = <strong>0.0</strong></div>
                      <div>|H| = 0.0 (−∞ dB notch!)</div>
                      <div>Opposite neighbors cancel!</div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.68rem 0.9rem', fontSize: '0.82rem' }}>
                  <strong>Factored closed form (linear phase check!):</strong>{' '}
                  <MathFormula tex="0.5(1 + e^{-j\omega}) = e^{-j\omega/2}\cos(\omega/2)" />.
                  Notice the phase <MathFormula tex="-\omega/2" /> is strictly proportional to <MathFormula tex="\omega" /> — a constant group delay of exactly <strong>0.5 samples</strong> across all frequencies!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Sanity-check the Nyquist case in your head: feed <MathFormula tex="x = [1, -1, 1, -1, \dots]" /> into a 2-tap moving average. Every output is <MathFormula tex="0.5(1) + 0.5(-1) = 0" />! That&apos;s why the eigenvalue <MathFormula tex="H(-1) = 0" /> makes intuitive sense — it literally places a perfect low-pass null at the highest possible discrete frequency.
            </p>
          ),
        },
        {
          id: 'eigen-derivation',
          title: 'Formal Proof: Why zⁿ and e^{st} Are Eigenfunctions (Plus the ROC Caveat)',
          subtitle: 'Three-line change of variables proving convolution factors out zⁿ',
          tag: 'Proof',
          fragments: 0,
          takeaway:
            'The eigenvalue H(z) = Σ h[k] z^{−k} only holds inside the Region of Convergence (ROC) where the sum converges absolutely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Discrete-Time Eigenfunction Proof (x[n] = zⁿ for all n ∈ ℤ)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Feed eternal complex exponential into convolution sum',
                    tex: 'y[n] = \\sum_{k=-\\infty}^{\\infty} h[k]\\,x[n-k] = \\sum_{k=-\\infty}^{\\infty} h[k]\\,z^{n-k}',
                    note: 'Here k is the lag index and z ∈ ℂ is any nonzero complex constant. Crucially, x[n] = zⁿ must exist for ALL n ∈ (−∞, ∞) — no turn-on transient!',
                  },
                  {
                    label: 'Split exponent and pull zⁿ outside the sum',
                    tex: 'y[n] = \\sum_{k=-\\infty}^{\\infty} h[k]\\,z^n z^{-k} = z^n \\underbrace{\\sum_{k=-\\infty}^{\\infty} h[k]\\,z^{-k}}_{H(z)}',
                    note: 'Because zⁿ does not depend on summation variable k, it factors cleanly to the front!',
                  },
                  {
                    label: 'State the eigenvalue + ROC existence condition',
                    tex: 'y[n] = H(z)\\,z^n \\quad \\text{iff} \\quad \\sum_{k=-\\infty}^{\\infty} |h[k]\\,z^{-k}| < \\infty \\iff z \\in \\text{ROC}',
                    note: 'If z lies outside the ROC (e.g., h[n]=0.5ⁿu[n] at z = 0.2), the infinite sum diverges and zⁿ is NOT a valid eigenfunction. For a BIBO-stable filter, the unit circle |z|=1 is ALWAYS inside the ROC. ∎',
                  },
                ]}
              />
              <Callout kind="pitfall" title="Why causal step inputs have a startup transient">
                In the proof above, <MathFormula tex="x[n] = e^{j\omega n}" /> started at <MathFormula tex="n = -\infty" />. When you feed a real signal that turns on at <MathFormula tex="n = 0" /> (<MathFormula tex="e^{j\omega n}u[n]" />), the early samples exhibit a transient until the filter tail settles — only in steady state (<MathFormula tex="n \to \infty" />) does the output converge to <MathFormula tex="H(e^{j\omega})e^{j\omega n}" /> (assuming BIBO stability!).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              The continuous-time proof is identical line-for-line: substitute <MathFormula tex="x(t) = e^{st}" /> into <MathFormula tex="\int_{-\infty}^{\infty} h(\tau)e^{s(t-\tau)}\,d\tau" />, factor out <MathFormula tex="e^{st}" />, and you get the bilateral Laplace transform <MathFormula tex="H(s) = \int_{-\infty}^{\infty} h(\tau)e^{-s\tau}\,d\tau" />.
            </p>
          ),
        },
        {
          id: 'eigen-check-response',
          title: 'Retrieval Check: Steady-State Response to a Real Cosine',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A real, causal, BIBO-stable LTI filter has frequency response H(e^{jπ/3}) = 0.5 · e^{−jπ/6}. You apply x[n] = 4·cos((π/3)n + π/4)."
              prompt="What is the steady-state output y_ss[n]?"
              options={[
                {
                  id: 'a',
                  label: '2 · cos((π/3)n + π/12)',
                  detail: 'Amplitude multiplies by |H| = 0.5 (4 × 0.5 = 2), phase adds ∠H = −π/6 (π/4 − π/6 = π/12), frequency stays π/3.',
                },
                {
                  id: 'b',
                  label: '4.5 · cos((π/3)n + 5π/12)',
                  detail: 'Gain adds to amplitude and phase rotates forward by +π/6.',
                },
                {
                  id: 'c',
                  label: '2 · cos((π/6)n + π/12)',
                  detail: 'Filter halves the cosine frequency because |H| = 0.5.',
                },
                {
                  id: 'd',
                  label: '2 · cos((π/3)n + π/4) − 0.5·sin((π/3)n)',
                  detail: 'Imaginary part of H creates a separate unscaled sine term.',
                },
              ]}
              correctId="a"
              explanation="Write cos as ½(e^{j(ωn+π/4)} + e^{−j(ωn+π/4)}). Since h[n] is real, H(e^{−jπ/3}) = H*(e^{jπ/3}) = 0.5·e^{+jπ/6}. Multiplying each complex exponential by its eigenvalue scales amplitude by |H| = 0.5 (4 × 0.5 = 2) and shifts phase by ∠H = −π/6 (π/4 − π/6 = 3π/12 − 2π/12 = π/12). Frequency ω = π/3 never changes!"
            />
          ),
          notes: (
            <p>
              This single calculation is the daily bread of RF engineers, control theorists, and audio DSP developers: check <MathFormula tex="|H(e^{j\omega_0})|" /> for gain, add <MathFormula tex="\angle H(e^{j\omega_0})" /> to phase, and leave <MathFormula tex="\omega_0" /> untouched!
            </p>
          ),
        },
      ],
    },

    // =========================================================================
    // Section 2.2.3 — Internals
    // =========================================================================
    {
      id: 'fast-block-convolution-internals',
      number: '2.2.3',
      title: 'Fast Block Convolution, Rust Internals & Compute Cost',
      depth: 'internals',
      summary:
        'Turn streaming infinite audio into fast FFT blocks using Overlap-Save and Overlap-Add, walk through allocation-free Rust state management, and compare MAC cost across kernel lengths.',
      terms: [
        'Overlap-Save (OLS)',
        'Overlap-Add (OLA)',
        'Partitioned convolution',
        'Algorithmic latency',
        'Zero-allocation callback',
      ],
      slides: [
        {
          id: 'block-conv-internals',
          title: 'Streaming Infinite Signals: Overlap-Save (OLS) vs. Overlap-Add (OLA)',
          subtitle: 'Exact linear convolution block-by-block with fixed FFT size N',
          tag: 'Diagram',
          fragments: 2,
          takeaway:
            'Both OLS and OLA break an infinite stream into chunks of size B and run FFTs of size N ≥ B + M − 1. OLS discards M−1 aliased head samples; OLA adds M−1 tail samples across blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Overlap-Save (OLS) pipeline — hop B new samples, FFT size N = B + (M − 1)
                  </div>
                  <svg viewBox="0 0 740 132" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Overlap-Save block convolution diagram showing discarded aliased prefix and valid output block">
                    {/* Input block */}
                    <rect x={16} y={18} width={96} height={38} rx={5} fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth={1.5} />
                    <text x={64} y={41} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--warn)" fontFamily="var(--font-mono)">prev (M−1)</text>
                    <rect x={114} y={18} width={160} height={38} rx={5} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.5} />
                    <text x={194} y={41} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--accent)" fontFamily="var(--font-mono)">new block (B)</text>

                    {/* Arrow to FFT */}
                    <line x1={276} y1={37} x2={316} y2={37} stroke="var(--text-muted)" strokeWidth={2} />
                    <polygon points="316,32 326,37 316,42" fill="var(--text-muted)" />

                    {/* Circular FFT box */}
                    <rect x={328} y={14} width={128} height={46} rx={6} fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth={1.5} />
                    <text x={392} y={34} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--purple)" fontFamily="var(--font-mono)">IFFT(FFT(x)·H)</text>
                    <text x={392} y={50} textAnchor="middle" fontSize={9.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">size N = B + M − 1</text>

                    {/* Arrow to Output */}
                    <line x1={458} y1={37} x2={494} y2={37} stroke="var(--text-muted)" strokeWidth={2} />
                    <polygon points="494,32 504,37 494,42" fill="var(--text-muted)" />

                    {/* Output block */}
                    <rect x={506} y={18} width={92} height={38} rx={5} fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth={1.5} strokeDasharray="4 2" />
                    <text x={552} y={35} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="var(--danger)" fontFamily="var(--font-mono)">DROP M−1</text>
                    <text x={552} y={48} textAnchor="middle" fontSize={8.8} fill="var(--danger)" fontFamily="var(--font-mono)">(aliased!)</text>

                    <rect x={600} y={18} width={124} height={38} rx={5} fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth={1.5} />
                    <text x={662} y={35} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--ok)" fontFamily="var(--font-mono)">KEEP B samples</text>
                    <text x={662} y={48} textAnchor="middle" fontSize={8.8} fill="var(--ok)" fontFamily="var(--font-mono)">exact linear!</text>

                    {/* OLA note bar */}
                    <rect x={16} y={76} width={708} height={42} rx={6} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth={1.2} />
                    <text x={32} y={95} fontSize={10.5} fontWeight={700} fill="var(--text)">Contrast — Overlap-Add (OLA):</text>
                    <text x={218} y={95} fontSize={10.5} fill="var(--text-secondary)">Zero-pad each B-sample input block to N = B + M − 1 (no input overlap).</text>
                    <text x={32} y={110} fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">Output has length B + M − 1 → add its M−1 tail samples onto the head of the NEXT output block.</text>
                  </svg>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, fontSize: '0.81rem', lineHeight: 1.5 }}>
                    <strong style={{ color: 'var(--ok)' }}>Why OLS often wins in hardware/C:</strong> No extra output-addition pass! Only copy the last <MathFormula tex="M-1" /> input samples into the scratch head, run in-place FFT → multiply → IFFT, and emit slice <MathFormula tex="[M-1..N]" />.
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, fontSize: '0.81rem', lineHeight: 1.5 }}>
                    <strong style={{ color: 'var(--purple)' }}>Latency catch:</strong> A single-shot FFT with a 1-second reverb (<MathFormula tex="M = 48{,}000" />) forces a huge buffer. Real-time audio uses <strong>partitioned convolution</strong>: chop <MathFormula tex="h" /> into small segments matching your 128-sample hardware buffer!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of <strong>Overlap-Save</strong> as feeding the FFT a sliding window that intentionally carries <MathFormula tex="M-1" /> old history samples at the front. When circular convolution wraps the tail of the block back onto indices <MathFormula tex="0 \dots M-2" />, those wrapped values only land on the history prefix we already planned to throw away! Every sample from index <MathFormula tex="M-1" /> to <MathFormula tex="N-1" /> is bit-for-bit identical to true linear convolution (up to floating-point rounding).
            </p>
          ),
        },
        {
          id: 'block-conv-rust',
          title: 'Rust Internals: Zero-Allocation Overlap-Save State Manager',
          subtitle: 'Exact slice indexing so the real-time audio thread never allocates or drops a sample',
          tag: 'Code',
          fragments: 0,
          takeaway:
            'Pre-allocating scratch buffers and validating n_fft >= hop + taps - 1 at init time keeps the audio callback deterministic and allocation-free.',
          visual: (
            <CodeWalkthrough
              title="Overlap-Save Block Processor (Real-Time Safe Rust)"
              filename="overlap_save.rs"
              language="rust"
              code={`pub struct OverlapSave {
    taps: usize,       // M = h.len()
    hop: usize,        // B = new input samples per callback
    n_fft: usize,      // N >= B + M - 1 (power of 2)
    input_buf: Vec<f32>,   // length N: [M-1 history | B new | pad]
    spectrum: Vec<[f32; 2]>, // pre-computed FFT(h_padded)
}

impl OverlapSave {
    pub fn process_hop(&mut self, incoming: &[f32], out: &mut [f32]) {
        debug_assert_eq!(incoming.len(), self.hop);
        debug_assert_eq!(out.len(), self.hop);
        let overlap = self.taps - 1;

        // 1. Copy B new samples directly after the M-1 saved history prefix
        self.input_buf[overlap..overlap + self.hop].copy_from_slice(incoming);
        // Zero any extra padding past B + M - 1 (when N is rounded to 2^k)
        self.input_buf[overlap + self.hop..self.n_fft].fill(0.0);

        // 2. Run in-place FFT -> pointwise complex multiply with H -> IFFT
        let freq_out = self.fft_multiply_ifft(&self.spectrum);

        // 3. Discard indices 0..overlap (circularly aliased!). Emit B clean samples.
        out.copy_from_slice(&freq_out[overlap..overlap + self.hop]);

        // 4. Slide the last M-1 samples of this input block to the front for next call
        let tail_start = self.hop;
        self.input_buf.copy_within(tail_start..tail_start + overlap, 0);
    }
}`}
              steps={[
                {
                  title: 'Pre-allocated real-time buffers',
                  lines: [1, 2, 3, 4, 5, 6, 7],
                  tag: 'INIT',
                  explanation:
                    'All Vec allocations happen once during setup. Notice n_fft >= hop + taps - 1 and spectrum holds the pre-computed DFT of the zero-padded impulse response H[k].',
                },
                {
                  title: 'Load new block right after history prefix',
                  lines: [13, 15, 16, 18],
                  tag: 'COPY IN',
                  explanation:
                    'Indices 0..M-1 already hold the tail of the previous input block. Writing incoming[0..B] into overlap..overlap+hop preserves causality; extra power-of-2 slack past B+M-1 is zeroed.',
                },
                {
                  title: 'Discard aliased prefix and emit valid slice',
                  lines: [21, 24],
                  tag: 'NO ALIAS',
                  explanation:
                    'Because circular aliasing only strikes indices 0..overlap, slicing freq_out[overlap..overlap+hop] extracts exactly B linear-convolution outputs with zero overlap-add summation!',
                },
                {
                  title: 'memmove the M-1 tail for the next hop',
                  lines: [27, 28],
                  tag: 'STATE',
                  explanation:
                    'copy_within compiles to a fast overlapping memmove (no heap alloc, no extra buffer) shifting incoming[B-(M-1)..B] into slot 0..M-1 ready for the next callback.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look closely at line 27: <code>let tail_start = self.hop;</code>! Because indices <code>0..overlap</code> held the <em>old</em> history and <code>overlap..overlap+hop</code> held the <em>new</em> samples, the last <code>overlap</code> elements of the combined sequence end at <code>overlap + hop</code> — so they start at <code>(overlap + hop) - overlap = hop</code>! Checking that invariant with a unit test prevents subtle off-by-one boundary clicks.
            </p>
          ),
        },
        {
          id: 'block-conv-metrics',
          title: 'Compute Cost: Direct Time-Domain vs. FFT Overlap-Save',
          subtitle: 'Approximate real multiply-adds (MACs) per output sample across kernel length M',
          tag: 'Metrics',
          fragments: 0,
          takeaway:
            'Direct convolution scales O(M) per sample; FFT Overlap-Save scales O(log M). The crossover typically hits around M ≈ 32–64 taps on modern CPUs.',
          visual: (
            <MetricChart
              title="Approx. Operations per Output Sample (Direct O(M) vs. FFT Overlap-Save O(log N), B ≈ M)"
              defaultScale="log"
              allowScaleToggle
              items={[
                {
                  label: 'M = 8 taps (Direct FIR)',
                  sublabel: 'Simple SIMD loop, zero FFT latency',
                  value: 8,
                  displayValue: '8 ops/sample',
                  tone: 'ok',
                },
                {
                  label: 'M = 64 taps (Direct FIR)',
                  sublabel: 'Near SIMD/FFT crossover point',
                  value: 64,
                  displayValue: '64 ops/sample',
                  tone: 'teal',
                },
                {
                  label: 'M = 64 taps (FFT OLS, N=128)',
                  sublabel: '2× real-FFT + pointwise mul / B',
                  value: 52,
                  displayValue: '~52 ops/sample',
                  tone: 'accent',
                },
                {
                  label: 'M = 512 taps (Direct FIR)',
                  sublabel: 'Starts hurting CPU budget at 48 kHz',
                  value: 512,
                  displayValue: '512 ops/sample',
                  tone: 'warn',
                },
                {
                  label: 'M = 4096 taps (FFT OLS, N=8192)',
                  sublabel: '85 ms room tail — ~40× faster than direct',
                  value: 98,
                  displayValue: '~98 ops/sample',
                  tone: 'accent',
                },
                {
                  label: 'M = 48000 taps (Direct, 1s @ 48 kHz)',
                  sublabel: '2.3B ops/sec per mono channel!',
                  value: 48000,
                  displayValue: '48,000 ops/sample',
                  tone: 'danger',
                },
                {
                  label: 'M = 48000 taps (FFT OLS, N=131072)',
                  sublabel: '~370× fewer ops than direct convolution',
                  value: 130,
                  displayValue: '~130 ops/sample',
                  tone: 'purple',
                },
              ]}
              footnote="Order-of-magnitude illustration: FFT real-transform cost ≈ 2.5·N·log₂(N) FLOPs, two transforms (forward + inverse) plus 6·N pointwise complex mul/add, divided by hop B ≈ N/2. Exact crossover depends on AVX-512/NEON SIMD width and cache locality."
            />
          ),
          notes: (
            <p>
              Toggle between <strong>Log₁₀</strong> and <strong>Linear</strong> scale to feel the gap! For short filters (<MathFormula tex="M \le 32" /> taps, like a tiny anti-aliasing or sharpening kernel), a tight AVX/NEON direct loop wins easily because it stays in registers with zero latency and zero FFT overhead. By <MathFormula tex="M = 48{,}000" /> (a 1-second stereo cathedral reverb at 48 kHz), direct convolution burns billions of ops per second while FFT convolution barely breaks a sweat!
            </p>
          ),
        },
        {
          id: 'block-conv-check',
          title: 'Retrieval Check: Diagnosing Periodic Reverb Crackling',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="An audio plugin applies a 1,024-tap FIR room reverb (M = 1024) to incoming 1,024-sample buffers (B = 1024). To keep things simple, the developer uses a 1,024-point FFT with zero overlap. Listeners report faint rhythmic pops every 21.3 ms (every 1,024 samples at 48 kHz)."
              prompt="What is the root cause and minimal exact fix?"
              options={[
                {
                  id: 'a',
                  label: 'The FIR filter is BIBO unstable; switch to an IIR biquad instead',
                  detail: 'A 1,024-tap FIR can diverge unless converted to feedback poles.',
                },
                {
                  id: 'b',
                  label: 'Circular wrap-around aliasing at every block boundary; pad to N ≥ 2048 and run OLS or OLA',
                  detail: '1024 + 1024 − 1 = 2047 > 1024, so the 1023-sample reverb tail wraps onto the head of every block.',
                },
                {
                  id: 'c',
                  label: 'Denormal CPU spikes every 21.3 ms; flush floats below 1e-18',
                  detail: 'Subnormal numbers happen strictly at block boundaries.',
                },
                {
                  id: 'd',
                  label: 'Double the sample rate to 96 kHz so the FFT covers twice the time',
                  detail: 'Higher sample rate automatically removes periodic discontinuities.',
                },
              ]}
              correctId="b"
              explanation="At B = 1024 and M = 1024, the true linear convolution spans L + M − 1 = 2047 samples. Using an unpadded N = 1024 FFT forces 1023 tail samples to wrap modulo 1024 and overwrite the start of every single block, producing an unmistakable discontinuity at the exact block period (1024 / 48000 = 21.3 ms). Switching to N = 2048 with Overlap-Save (prepend 1023 history samples, drop first 1023 outputs) or Overlap-Add (sum 1023 tail samples into the next block) eliminates the clicks completely."
            />
          ),
          notes: (
            <p>
              Any time you hear or see an artifact repeating at the <strong>exact period of your audio buffer or tile size</strong>, immediately suspect missing zero-padding, wrong overlap length, or a windowing mismatch!
            </p>
          ),
        },
      ],
    },

    // =========================================================================
    // Section 2.2.4 — SOTA & Production Triage
    // =========================================================================
    {
      id: 'sota-and-triage',
      number: '2.2.4',
      title: '2024–2026 SOTA & Staff Production Triage',
      depth: 'sota',
      summary:
        'See how classical LTI convolution and recurrence duality drive modern GPU sequence models (FlashFFTConv, Mamba-2 SSD) and rehearse real-world Staff DSP debugging scenarios.',
      terms: [
        'FlashFFTConv',
        'Monarch decomposition',
        'State Space Duality (SSD)',
        'Mamba-2',
        'Non-uniform partitioned convolution',
        'Limit cycles',
      ],
      slides: [
        {
          id: 'sota-long-conv',
          title: '2024–2026 SOTA: From Cathedral Reverb to Long-Context AI',
          subtitle: 'Why LTI convolution and recurrence duality are back at the center of GPU systems',
          tag: 'SOTA',
          fragments: 2,
          takeaway:
            'Modern long-context architectures rely on the exact same duality you just learned: train via parallel FFT/matrix convolution, infer via O(1) stateful recurrence.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      FlashFFTConv (ICLR 2024)
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      Fu et al. factor long FFTs via <strong>Monarch matrix decomposition</strong> so convolutions run inside GPU Tensor Cores in SRAM instead of memory-bound cuFFT kernels — up to <strong>7.93× faster</strong> than PyTorch FFT conv and scaling to million-token sequences.
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      Mamba-2 / SSD (ICML 2024)
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      Dao &amp; Gu formalize <strong>Structured State Space Duality</strong>: an LTI state-space model is simultaneously a <em>1st-order recurrence</em> (fast streaming inference, like our biquad!), a <em>global convolution</em> (FFT training), and a <em>semiseparable matrix multiply</em> (Tensor Cores).
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--teal)' }}>
                      Non-Uniform Partitioned Conv
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      Production spatial-audio engines (XR head-tracking, DAW reverbs) split long IRs into <strong>growing FFT blocks</strong> (e.g., 64, 64, 128, 256, 1024, 4096): sub-2 ms algorithmic latency at the head + massive FFT efficiency for the multi-second tail.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="The big picture connecting DSP to modern ML">
                  Depthwise <code>Conv1d</code> layers in hybrid Transformer-SSM models (2024–2026) are literally causal short FIR filters; linear state-space layers (<MathFormula tex="h_t = a_t h_{t-1} + b_t x_t" />) are time-varying generalizations of our 1st-order IIR LCCDE whose stability hinges on keeping <MathFormula tex="|a_t| < 1" /> (often enforced via negative log-space decay parameterization)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              It&apos;s remarkable how durable these 19th- and 20th-century invariants are. When you constrain a neural state-space pole to lie strictly inside the unit circle (or left half-plane in continuous time), you are applying the <em>exact same BIBO stability theorem</em> you proved in Section 2.1.2 — just at billion-parameter scale across H100/B200 Tensor Cores!
            </p>
          ),
        },
        {
          id: 'triage-playbook',
          title: 'Staff Production Triage: Four Classic LTI Failure Modes',
          subtitle: 'Symptom → Root Cause → Fast Verification → Production Fix',
          tag: 'Triage',
          fragments: 2,
          takeaway:
            'Real LTI bugs almost never come from the textbook formula — they come from floating-point subnormals, pole quantization, buffer boundaries, and nonzero state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      1. CPU spikes 20–100× during silence
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                      <strong>Root cause:</strong> Decaying IIR feedback (<MathFormula tex="y[n]=a y[n-1]" />) drifts into IEEE-754 subnormal/denormal numbers.<br />
                      <strong>Fix:</strong> Enable FTZ/DAZ bits in CPU FPU state (<code>MXCSR</code> / <code>FPCR</code>) or flush <MathFormula tex="|z_i| < 10^{-18}" /> to exact zero.
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                      2. High-order IIR whistles / NaNs on deploy
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                      <strong>Root cause:</strong> Direct-form coefficient rounding pushes closely spaced poles outside <MathFormula tex="|z|=1" />.<br />
                      <strong>Fix:</strong> Factor into cascaded <strong>second-order biquads (SOS)</strong>, compute in <code>f64</code>, assert Jury triangle before swapping.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      3. Faint buzz/pop every N samples
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                      <strong>Root cause:</strong> Missing zero-padding (<MathFormula tex="N < B + M - 1" />) or off-by-one overlap slice in OLS/OLA.<br />
                      <strong>Fix:</strong> Unit-test chunked block output against direct linear convolution down to <MathFormula tex="10^{-5}" /> max abs error on random noise.
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      4. Startup click or phase cancellation
                    </div>
                    <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                      <strong>Root cause:</strong> Reused buffer left nonzero <MathFormula tex="z_1, z_2" /> state (<MathFormula tex="y_{\text{zi}}" />), or wet/dry mix summed mismatched group delays (FIR vs IIR).<br />
                      <strong>Fix:</strong> Zero state on reset; apply integer/fractional delay compensation on dry path.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Print this slide mentally for system-design and DSP interviews! Whenever you swap a direct FIR loop for FFT Overlap-Save, always keep the naive 6-line direct convolution function as your <strong>golden test oracle</strong> in CI — feeding a white-noise stream split across awkward prime block sizes (like <code>B = 13, 37, 251</code>) catches wrap-around and state-carry bugs immediately.
            </p>
          ),
        },
        {
          id: 'sota-check-triage',
          title: 'Retrieval Check: Production Silence CPU Spike',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A deployed C++ speech-enhancement service runs a cascade of 6 float32 IIR biquad filters at 48 kHz. During active speech, CPU stays at 3%. Whenever a caller goes completely silent for 5 seconds, CPU on that exact core jumps to 68% with zero extra network traffic or allocations."
              prompt="What is the most likely root cause?"
              options={[
                {
                  id: 'a',
                  label: 'The FFT switched from radix-2 to slow DFT mode on all-zero inputs',
                  detail: 'Zero-valued arrays prevent divide-and-conquer butterfly pruning.',
                },
                {
                  id: 'b',
                  label: 'The biquad poles crossed outside the unit circle only during silence',
                  detail: 'Feedback coefficients dynamically grow when input magnitude is zero.',
                },
                {
                  id: 'c',
                  label: 'Silence triggered a non-causal lookahead buffer reallocation',
                  detail: 'IIR biquads allocate extra future samples whenever signal energy drops.',
                },
                {
                  id: 'd',
                  label: 'Exponentially decaying IIR states hit IEEE-754 denormal/subnormal range',
                  detail: 'Multiplying subnormal floats (~10⁻³⁸) triggers slow hardware microcode traps unless FTZ/DAZ or threshold flushing is enabled.',
                },
              ]}
              correctId="d"
              explanation="When x[n] = 0, a stable IIR filter decays geometrically (e.g., 0.99ⁿ) until its state registers drop below normal float32 range (~1.17×10⁻³⁸) and enter subnormal (denormal) territory. On many x86 CPUs without Flush-To-Zero (FTZ) and Denormals-Are-Zero (DAZ) set in MXCSR, each multiply/add traps to slow microcode — spiking CPU 20–100× during silence! Flushing tiny states to 0 or enabling FTZ/DAZ fixes it immediately."
            />
          ),
          notes: (
            <p>
              Real audio DSP veterans can spot this bug from across the room: <em>&ldquo;higher CPU during silence than during loud audio&rdquo;</em> almost always means denormal numbers inside a recursive IIR feedback tail.
            </p>
          ),
        },
        {
          id: 'sota-check-synthesis',
          title: 'Final Retrieval Check: Series LTI System Invariant',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="You cascade two causal, BIBO-stable LTI filters in series: System 1 has impulse response h₁[n] and frequency response H₁(e^{jω}); System 2 has h₂[n] and H₂(e^{jω})."
              prompt="Which property of the combined system y[n] = T₂{T₁{x[n]}} is ALWAYS guaranteed?"
              options={[
                {
                  id: 'a',
                  label: 'The combined impulse response is h₁[n] + h₂[n] and may be unstable',
                  detail: 'Cascading systems adds impulse responses, which can create new poles outside |z| = 1.',
                },
                {
                  id: 'b',
                  label: 'The combined system is strictly non-causal unless h₁ = h₂',
                  detail: 'Applying two causal delays shifts the output backward in time.',
                },
                {
                  id: 'c',
                  label: 'Causal, BIBO stable, h_eq = h₁ * h₂, and H_eq(e^{jω}) = H₁(e^{jω}) · H₂(e^{jω})',
                  detail: 'Convolution is associative/commutative, and ||h₁ * h₂||₁ ≤ ||h₁||₁ · ||h₂||₁ < ∞.',
                },
                {
                  id: 'd',
                  label: 'Swapping T₁ and T₂ always changes the mathematical transfer function H_eq',
                  detail: 'Series filters are non-commutative even in exact arithmetic.',
                },
              ]}
              correctId="c"
              explanation="In exact arithmetic, cascading two LTI systems yields h_eq = h₁ * h₂ (commutative and associative, so T₁→T₂ equals T₂→T₁ mathematically — though float32 ordering still affects dynamic range!). Causality is preserved because convolving two signals supported on n ≥ 0 stays supported on n ≥ 0. BIBO stability is guaranteed because Young's inequality gives ||h₁ * h₂||₁ ≤ ||h₁||₁ · ||h₂||₁ < ∞. And by the eigenfunction property, the eigenvalues multiply: H_eq(e^{jω}) = H₁(e^{jω}) · H₂(e^{jω})."
            />
          ),
          notes: (
            <p>
              That wraps up Chapter 2! Keep those four core invariants front of mind as we move into Fourier transforms, Z-transforms, and filter design in subsequent chapters: <strong>LTI ⇒ convolution with h</strong>, <strong>causality ⇔ h = 0 for negative time</strong>, <strong>BIBO stability ⇔ finite ℓ¹/L¹ norm</strong>, and <strong>complex exponentials ⇒ eigenfunctions with eigenvalue H</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
