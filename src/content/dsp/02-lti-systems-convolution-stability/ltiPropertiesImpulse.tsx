import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

export const ltiPropertiesImpulseTopic: Topic = {
  id: 'lti-properties-impulse',
  number: '2.1',
  title: 'LTI System Properties, Impulse Response & BIBO Stability',
  summary:
    'Learn why linearity and time-invariance turn any black-box filter into a single impulse response h[n] or h(t), prove when outputs stay bounded, and trace recursive difference equations in C.',
  status: 'ready',
  sections: [
    // =========================================================================
    // Section 2.1.1 — Concept
    // =========================================================================
    {
      id: 'lti-properties-core',
      number: '2.1.1',
      title: 'What Makes a System Linear, Time-Invariant, Causal & Stable',
      depth: 'concept',
      summary:
        'A plain-English introduction to the four core system properties that govern every audio equalizer, sensor filter, and control loop.',
      terms: [
        'System operator',
        'Linearity',
        'Superposition',
        'Time-invariance',
        'Causality',
        'Memorylessness',
        'BIBO stability',
        'LTI',
      ],
      slides: [
        {
          id: 'lti-vocab-primer',
          title: 'Why Four Rules Unlock All of Signal Processing',
          subtitle: 'Motivating problem & plain-English vocabulary primer',
          tag: 'Primer',
          fragments: 2,
          takeaway:
            'If a system obeys Linearity and Time-Invariance (LTI), measuring one tiny kick tells you its response to every possible input forever.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>
                  <strong>Motivating problem:</strong> Suppose you build a microphone noise-canceller or a concert-hall reverb plugin. There are infinitely many possible songs and voices — how can you <em>completely</em> predict the output of your box without testing every song ever written?
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Core vocabulary (on-canvas)
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem', lineHeight: 1.48 }}>
                      <div>
                        <strong style={{ color: 'var(--accent)' }}>System <MathFormula tex="\mathcal{T}\{\cdot\}" /></strong>: A rule or circuit that maps an input signal <MathFormula tex="x[n]" /> (discrete) or <MathFormula tex="x(t)" /> (continuous) to an output <MathFormula tex="y[n]" /> or <MathFormula tex="y(t)" />.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--ok)' }}>Linearity (Superposition)</strong>: Scaling inputs scales outputs (<em>homogeneity</em>), and adding inputs adds outputs (<em>additivity</em>). No constant offset, no clipping, no <MathFormula tex="x^2" />.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--purple)' }}>Time-Invariance (Shift-Invariance)</strong>: The system behaves identically today and tomorrow. Delaying the input by <MathFormula tex="n_0" /> samples only delays the output by <MathFormula tex="n_0" />.
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Real-world safety properties
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem', lineHeight: 1.48 }}>
                      <div>
                        <strong style={{ color: 'var(--teal)' }}>Causality (Non-anticipative)</strong>: Output at time <MathFormula tex="n" /> depends only on present and past inputs (<MathFormula tex="k \le n" />), never future samples. Mandatory for live audio!
                      </div>
                      <div>
                        <strong style={{ color: 'var(--warn)' }}>Memoryless (Static)</strong>: Output at <MathFormula tex="n" /> depends only on <MathFormula tex="x[n]" /> right now (e.g., volume knob <MathFormula tex="y[n]=g x[n]" />). No delay buffers needed.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--danger)' }}>BIBO Stability</strong>: <em>Bounded-Input, Bounded-Output</em> — if <MathFormula tex="|x[n]| \le B_x < \infty" /> for all <MathFormula tex="n" />, then <MathFormula tex="|y[n]| \le B_y < \infty" /> forever. No runaway blow-ups!
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="LTI — the golden combination">
                  When a system is both <strong>Linear</strong> and <strong>Time-Invariant (LTI)</strong>, every input signal can be broken into tiny delayed kicks, processed independently, and summed back up. Checking whether a system is LTI is always the very first step in DSP design.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every engineer who builds audio plugins, radar receivers, or sensor smoothers faces the same question: can we predict a system&apos;s behavior on <em>unseen</em> signals? For an arbitrary nonlinear box (like a neural network or a distorted guitar pedal), the answer is generally no.
              </p>
              <p>
                <strong>LTI</strong> stands for <strong>Linear Time-Invariant</strong>. Linearity gives us <em>superposition</em> — we can decompose complicated signals into simple building blocks and add the results. Time-invariance says the rules do not change as time ticks forward (no time-varying gain knob <MathFormula tex="t \cdot x(t)" /> or sample-rate warping).
              </p>
              <p>
                Notice that <strong>Causality</strong> and <strong>BIBO stability</strong> are separate checkboxes: a system can be LTI and non-causal (offline photo blur looking left and right), or LTI and unstable (an unchecked echo feedback loop with gain &gt; 1).
              </p>
            </>
          ),
        },
        {
          id: 'lti-symmetry-diagram',
          title: 'Visual Commutative Tests for Linearity & Time-Invariance',
          subtitle: 'Two parallel pipelines that must produce identical outputs',
          tag: 'Diagram',
          fragments: 2,
          takeaway:
            'Linearity means "combine then filter = filter then combine." Time-invariance means "delay then filter = filter then delay."',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Test 1 — Linearity (Additivity + Homogeneity)
                  </div>
                  <svg viewBox="0 0 740 148" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Commutative diagram for linearity test">
                    {/* Top path: linear combo then T */}
                    <rect x={16} y={16} width={150} height={44} rx={8} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.5} />
                    <text x={91} y={42} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--text)" fontFamily="var(--font-mono)">a·x₁[n] + b·x₂[n]</text>

                    <line x1={166} y1={38} x2={258} y2={38} stroke="var(--accent)" strokeWidth={2} />
                    <polygon points="258,33 268,38 258,43" fill="var(--accent)" />

                    <rect x={270} y={16} width={170} height={44} rx={8} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.5} />
                    <text x={355} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--text)" fontFamily="var(--font-sans)">{"System T{·}"}</text>

                    <line x1={440} y1={38} x2={528} y2={38} stroke="var(--accent)" strokeWidth={2} />
                    <polygon points="528,33 538,38 528,43" fill="var(--accent)" />

                    <rect x={540} y={16} width={182} height={44} rx={8} fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth={1.5} />
                    <text x={631} y={42} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--ok)" fontFamily="var(--font-mono)">{"y_top = T{a·x₁ + b·x₂}"}</text>

                    {/* Equals badge */}
                    <text x={631} y={80} textAnchor="middle" fontSize={15} fontWeight={800} fill="var(--ok)" fontFamily="var(--font-mono)">= must match ?</text>

                    {/* Bottom path: T then linear combo */}
                    <rect x={16} y={92} width={150} height={44} rx={8} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.5} />
                    <text x={91} y={118} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--text)" fontFamily="var(--font-mono)">x₁[n] , x₂[n]</text>

                    <line x1={166} y1={114} x2={212} y2={114} stroke="var(--purple)" strokeWidth={2} />
                    <polygon points="212,109 222,114 212,119" fill="var(--purple)" />

                    <rect x={224} y={92} width={120} height={44} rx={8} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.5} />
                    <text x={284} y={118} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--text)" fontFamily="var(--font-sans)">T separately</text>

                    <line x1={344} y1={114} x2={382} y2={114} stroke="var(--purple)" strokeWidth={2} />
                    <polygon points="382,109 392,114 382,119" fill="var(--purple)" />

                    <rect x={394} y={92} width={118} height={44} rx={8} fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth={1.5} />
                    <text x={453} y={118} textAnchor="middle" fontSize={11.5} fontWeight={650} fill="var(--purple)" fontFamily="var(--font-mono)">a·y₁ + b·y₂</text>

                    <line x1={512} y1={114} x2={528} y2={114} stroke="var(--purple)" strokeWidth={2} />
                    <polygon points="528,109 538,114 528,119" fill="var(--purple)" />

                    <rect x={540} y={92} width={182} height={44} rx={8} fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth={1.5} />
                    <text x={631} y={118} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--ok)" fontFamily="var(--font-mono)">{"y_bot = a·T{x₁} + b·T{x₂}"}</text>
                  </svg>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Test 2 — Time-Invariance (Delay Commutes with T) &amp; Causality Window
                  </div>
                  <svg viewBox="0 0 740 132" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Commutative diagram for time-invariance test">
                    {/* Top: Delay then T */}
                    <rect x={16} y={14} width={96} height={38} rx={7} fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth={1.4} />
                    <text x={64} y={37} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--text)" fontFamily="var(--font-mono)">x[n]</text>

                    <line x1={112} y1={33} x2={156} y2={33} stroke="var(--teal)" strokeWidth={2} />
                    <polygon points="156,28 166,33 156,38" fill="var(--teal)" />

                    <rect x={168} y={14} width={128} height={38} rx={7} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.4} />
                    <text x={232} y={37} textAnchor="middle" fontSize={11.5} fontWeight={650} fill="var(--text)" fontFamily="var(--font-mono)">Delay by n₀</text>

                    <line x1={296} y1={33} x2={342} y2={33} stroke="var(--teal)" strokeWidth={2} />
                    <polygon points="342,28 352,33 342,38" fill="var(--teal)" />

                    <rect x={354} y={14} width={112} height={38} rx={7} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.4} />
                    <text x={410} y={37} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--text)" fontFamily="var(--font-sans)">System T</text>

                    <line x1={466} y1={33} x2={514} y2={33} stroke="var(--teal)" strokeWidth={2} />
                    <polygon points="514,28 524,33 514,38" fill="var(--teal)" />

                    <rect x={526} y={14} width={198} height={38} rx={7} fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth={1.4} />
                    <text x={625} y={37} textAnchor="middle" fontSize={11.5} fontWeight={650} fill="var(--ok)" fontFamily="var(--font-mono)">{"T{x[n − n₀]}"}</text>

                    {/* Bottom: T then Delay */}
                    <rect x={16} y={78} width={96} height={38} rx={7} fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth={1.4} />
                    <text x={64} y={101} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--text)" fontFamily="var(--font-mono)">x[n]</text>

                    <line x1={112} y1={97} x2={156} y2={97} stroke="var(--warn)" strokeWidth={2} />
                    <polygon points="156,92 166,97 156,102" fill="var(--warn)" />

                    <rect x={168} y={78} width={112} height={38} rx={7} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.4} />
                    <text x={224} y={101} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--text)" fontFamily="var(--font-sans)">System T</text>

                    <line x1={280} y1={97} x2={342} y2={97} stroke="var(--warn)" strokeWidth={2} />
                    <polygon points="342,92 352,97 342,102" fill="var(--warn)" />

                    <rect x={354} y={78} width={128} height={38} rx={7} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.4} />
                    <text x={418} y={101} textAnchor="middle" fontSize={11.5} fontWeight={650} fill="var(--text)" fontFamily="var(--font-mono)">Delay by n₀</text>

                    <line x1={482} y1={97} x2={514} y2={97} stroke="var(--warn)" strokeWidth={2} />
                    <polygon points="514,92 524,97 514,102" fill="var(--warn)" />

                    <rect x={526} y={78} width={198} height={38} rx={7} fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth={1.4} />
                    <text x={625} y={101} textAnchor="middle" fontSize={11.5} fontWeight={650} fill="var(--ok)" fontFamily="var(--font-mono)">y[n − n₀] (replace n→n−n₀)</text>
                  </svg>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Let&apos;s walk cleanly through <strong>Test 1 (Linearity)</strong> from left to right. The top branch scales and adds two signals <em>before</em> feeding them into <MathFormula tex="\mathcal{T}" />. The bottom branch feeds <MathFormula tex="x_1" /> and <MathFormula tex="x_2" /> into <MathFormula tex="\mathcal{T}" /> separately and only combines the outputs afterward. If those two final signals match for <em>every</em> pair of inputs and <em>every</em> pair of constants <MathFormula tex="a, b \in \mathbb{C}" />, the system is linear.
              </p>
              <p>
                A fast sanity check for linearity: plug in the all-zero signal <MathFormula tex="x[n] \equiv 0" />. Setting <MathFormula tex="a = 0, b = 0" /> forces <MathFormula tex="\mathcal{T}\{0\} = 0" />! Any system with a DC offset (like <MathFormula tex="y = 2x + 1" />) fails instantly on zero-in, zero-out.
              </p>
              <p>
                Now trace <strong>Test 2 (Time-Invariance)</strong>. The top branch creates a shifted signal <MathFormula tex="x_d[n] = x[n - n_0]" /> and runs it through <MathFormula tex="\mathcal{T}" />. The bottom branch computes <MathFormula tex="y[n]" /> first and literally replaces every occurrence of <MathFormula tex="n" /> in the output formula with <MathFormula tex="n - n_0" />. Notice the subtle trap: if <MathFormula tex="n" /> appears <em>outside</em> <MathFormula tex="x[\cdot]" /> (like <MathFormula tex="y[n] = n\,x[n]" />) or multiplies the time index (like <MathFormula tex="x[2n]" />), the two paths diverge!
              </p>
            </>
          ),
        },
        {
          id: 'lti-worked-check',
          title: 'Worked Example: Testing Four Tiny Candidate Systems by Hand',
          subtitle: 'Compute small-number counterexamples on x₁ = [1, 2] and x₂ = [0, 3]',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'One single counterexample disproves linearity, time-invariance, or causality — never trust intuition without substituting concrete numbers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>
                  Test inputs (indices n = 0, 1): x₁ = [1, 2], x₂ = [0, 3], scalars a = 1, b = 1 ⇒ x₁+x₂ = [1, 5]
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      1. Affine amplifier: y[n] = 2x[n] + 1
                    </div>
                    <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', lineHeight: 1.55 }}>
                      <div>T{'{'}x₁{'}'} = [3, 5] &nbsp;·&nbsp; T{'{'}x₂{'}'} = [1, 7]</div>
                      <div>T{'{'}x₁{'}'} + T{'{'}x₂{'}'} = [4, 12]</div>
                      <div>T{'{'}x₁+x₂{'}'} = 2·[1, 5] + 1 = [3, 11]</div>
                      <div style={{ color: 'var(--danger)', fontWeight: 700, marginTop: '0.2rem' }}>
                        ✗ [3, 11] ≠ [4, 12] → NOT linear! (TI, Causal, BIBO)
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                      2. Time-ramp gain: y[n] = n · x[n]
                    </div>
                    <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', lineHeight: 1.55 }}>
                      <div>Linear? n(a·x₁+b·x₂) = a·n·x₁+b·n·x₂ ✓</div>
                      <div>Shift n₀ = 1 on x₁[n] = δ[n] (spike at n=0):</div>
                      <div>Top: T{'{'}δ[n−1]{'}'} = n·δ[n−1] = 1·δ[n−1]</div>
                      <div style={{ color: 'var(--warn)', fontWeight: 700, marginTop: '0.2rem' }}>
                        ✗ Bot: y[n−1] = 0 → NOT TI! (Linear, Causal, NOT BIBO)
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                      3. 1-sample predictor: y[n] = x[n + 1]
                    </div>
                    <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', lineHeight: 1.55 }}>
                      <div>Linear &amp; TI? Yes — shifting commutes with +1 ✓</div>
                      <div>At n = 0: y[0] = x[1] = 2 (reads the future!)</div>
                      <div>BIBO? |y[n]| = |x[n+1]| ≤ Bₓ ✓</div>
                      <div style={{ color: 'var(--purple)', fontWeight: 700, marginTop: '0.2rem' }}>
                        ✗ Future dependency → NOT causal! (LTI, BIBO)
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      4. 2-tap smoother: y[n] = 0.5x[n] + 0.5x[n−1]
                    </div>
                    <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', lineHeight: 1.55 }}>
                      <div>T{'{'}x₁{'}'} = [0.5, 1.5] · T{'{'}x₂{'}'} = [0, 1.5] → sum [0.5, 3.0]</div>
                      <div>T{'{'}x₁+x₂{'}'} = [0.5, 0.5·5+0.5·1] = [0.5, 3.0] ✓</div>
                      <div>Only uses n, n−1 (causal). |y[n]| ≤ Bₓ (BIBO) ✓</div>
                      <div style={{ color: 'var(--ok)', fontWeight: 700, marginTop: '0.2rem' }}>
                        ✓ LTI + Causal + BIBO Stable! (Has memory)
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice system #1 (<MathFormula tex="y[n] = 2x[n] + 1" />): people often call this &ldquo;linear&rdquo; because it plots a straight line in high-school algebra. In signals &amp; systems, that is <strong>affine</strong>, not linear — the constant <MathFormula tex="+1" /> breaks zero-in, zero-out and double-counts when you add two outputs!
              </p>
              <p>
                System #2 (<MathFormula tex="y[n] = n\,x[n]" />) is also sneaky: it fails both time-invariance <em>and</em> BIBO stability (feed in the bounded constant <MathFormula tex="x[n] = 1" /> and the output <MathFormula tex="y[n] = n" /> grows to infinity).
              </p>
              <p>
                System #3 (<MathFormula tex="y[n] = x[n+1]" />) reminds us that non-causal filters are completely fine for <strong>offline</strong> batch files (like an image already sitting on disk), just impossible for live streaming microphones without adding a 1-sample latency buffer.
              </p>
            </>
          ),
        },
        {
          id: 'lti-check-properties',
          title: 'Retrieval Check: Spot the Broken LTI Property',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Consider two discrete-time systems:  S1: y[n] = 3x[n] + 2   and   S2: y[n] = x[2n]"
              prompt="Which classification of S1 and S2 is exact?"
              options={[
                {
                  id: 'a',
                  label: 'Both S1 and S2 are LTI',
                  detail: 'Constant offsets and time-scaling preserve superposition and shifts.',
                },
                {
                  id: 'b',
                  label: 'S1 is NOT linear (but is TI); S2 is linear (but NOT TI)',
                  detail: 'S1 fails zero-in/zero-out; S2 maps a delayed input x[n−n₀] to x[2n−n₀] ≠ x[2(n−n₀)].',
                },
                {
                  id: 'c',
                  label: 'S1 is linear (but NOT TI); S2 is LTI',
                  detail: 'S2 only reads input values, so shifting commutes with decimation.',
                },
                {
                  id: 'd',
                  label: 'S1 is non-causal; S2 is causal',
                  detail: 'S1 uses future samples, while S2 downsamples past samples only.',
                },
              ]}
              correctId="b"
              explanation="For S1, T{0} = 2 ≠ 0, which immediately breaks linearity (it is affine), though shifting x to x[n−n₀] still yields y[n−n₀] so S1 is time-invariant. For S2 (2× compressor), scaling and adding commute with evaluating at 2n so it is linear; however, delaying the input by n₀ gives x[2n − n₀], whereas delaying the output gives y[n − n₀] = x[2n − 2n₀] — they differ whenever n₀ ≠ 0! S2 is also non-causal for n > 0 because y[1] = x[2]."
            />
          ),
          notes: (
            <p>
              Always keep the two quickest counterexample tests in your pocket: plug in <MathFormula tex="x[n] \equiv 0" /> to catch affine offsets, and plug in a shifted impulse <MathFormula tex="\delta[n - 1]" /> to catch explicit <MathFormula tex="n" />-dependence or time-axis compression like <MathFormula tex="x[2n]" />.
            </p>
          ),
        },
      ],
    },

    // =========================================================================
    // Section 2.1.2 — Mechanism
    // =========================================================================
    {
      id: 'impulse-response-bibo',
      number: '2.1.2',
      title: 'Impulse Response, Causality & BIBO Stability Criteria',
      depth: 'mechanism',
      summary:
        'Decompose any signal into scaled impulses to discover the impulse response h[n] and h(t), then prove the exact necessary-and-sufficient condition for BIBO stability.',
      terms: [
        'Unit impulse',
        'Dirac delta',
        'Sifting property',
        'Impulse response',
        'FIR',
        'IIR',
        'Absolute summability',
        'Absolute integrability',
        'Marginally stable',
      ],
      slides: [
        {
          id: 'impulse-vocab-primer',
          title: 'One Hand Clap Predicts Every Song in the Concert Hall',
          subtitle: 'Impulse response & stability vocabulary primer',
          tag: 'Primer',
          fragments: 2,
          takeaway:
            'The impulse response h[n] = T{δ[n]} is the complete DNA of an LTI system — causality and BIBO stability can be read directly from h.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>
                  <strong>Motivating problem:</strong> Acoustic engineers measure a cathedral&apos;s reverb by popping a single balloon and recording the fading echoes. That one 3-second recording lets your laptop make <em>any</em> dry vocal sound like it was sung inside that exact cathedral!
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      The impulse building blocks
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem', lineHeight: 1.48 }}>
                      <div>
                        <strong style={{ color: 'var(--accent)' }}>Unit impulse <MathFormula tex="\delta[n]" /></strong>: Discrete Kronecker spike — equals <MathFormula tex="1" /> at <MathFormula tex="n=0" /> and <MathFormula tex="0" /> everywhere else.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--purple)' }}>Dirac delta <MathFormula tex="\delta(t)" /></strong>: Continuous-time ideal unit-area spike: <MathFormula tex="\delta(t)=0" /> for <MathFormula tex="t\ne 0" /> and <MathFormula tex="\int_{-\infty}^{\infty}\delta(t)\,dt = 1" /> (a distribution, not an ordinary function).
                      </div>
                      <div>
                        <strong style={{ color: 'var(--teal)' }}>Sifting property</strong>: Multiplying by a shifted impulse isolates a single value: <MathFormula tex="\sum_k x[k]\delta[n-k] = x[n]" /> and <MathFormula tex="\int x(\tau)\delta(t-\tau)\,d\tau = x(t)" />.
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      System DNA &amp; stability classes
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem', lineHeight: 1.48 }}>
                      <div>
                        <strong style={{ color: 'var(--ok)' }}>Impulse response <MathFormula tex="h[n] / h(t)" /></strong>: The output when the input is a unit impulse: <MathFormula tex="h[n] = \mathcal{T}\{\delta[n]\}" />.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--accent)' }}>FIR vs. IIR</strong>: <em>Finite Impulse Response</em> (<MathFormula tex="h[n]" /> is zero outside a finite window — always BIBO stable!) vs. <em>Infinite Impulse Response</em> (decays or rings forever, usually via feedback).
                      </div>
                      <div>
                        <strong style={{ color: 'var(--danger)' }}>ℓ¹ / L¹ norm</strong>: Sum or integral of absolute values: <MathFormula tex="\|h\|_1 = \sum|h[n]|" /> (DT) or <MathFormula tex="\int|h(t)|\,dt" /> (CT). Finite <MathFormula tex="\|h\|_1" /> = guaranteed BIBO stability!
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                  <div className="lab-grid-3">
                    <div style={{ fontSize: '0.8rem' }}>
                      <strong style={{ color: 'var(--teal)' }}>Causal iff:</strong><br />
                      <MathFormula tex="h[n] = 0 \;\forall n < 0" /> (DT)<br />
                      <MathFormula tex="h(t) = 0 \;\forall t < 0" /> (CT)
                    </div>
                    <div style={{ fontSize: '0.8rem' }}>
                      <strong style={{ color: 'var(--warn)' }}>Memoryless iff:</strong><br />
                      <MathFormula tex="h[n] = c\,\delta[n]" /> (DT)<br />
                      <MathFormula tex="h(t) = c\,\delta(t)" /> (CT)
                    </div>
                    <div style={{ fontSize: '0.8rem' }}>
                      <strong style={{ color: 'var(--ok)' }}>BIBO Stable iff:</strong><br />
                      <MathFormula tex="\sum_{k=-\infty}^{\infty} |h[k]| < \infty" /> (DT)<br />
                      <MathFormula tex="\int_{-\infty}^{\infty} |h(\tau)|\,d\tau < \infty" /> (CT)
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how powerful the <strong>balloon pop analogy</strong> is. A balloon pop approximates a unit impulse <MathFormula tex="\delta(t)" />: super short, flat energy across frequencies. Recording the room&apos;s echo gives <MathFormula tex="h(t)" /> — in audio engineering, those files are literally called <strong>Impulse Responses (IRs)</strong>!
              </p>
              <p>
                Every classical property of an LTI system collapses into a one-line visual check on <MathFormula tex="h" />. Does <MathFormula tex="h[n]" /> have any nonzero bars to the left of <MathFormula tex="n = 0" />? If yes, the system responds before the clap happens — non-causal! Is the total absolute area under <MathFormula tex="|h|" /> finite? If yes, no bounded input can ever make the output explode.
              </p>
            </>
          ),
        },
        {
          id: 'impulse-decomposition-svg',
          title: 'How Linearity + Time-Invariance Turn δ[n] into Convolution',
          subtitle: 'Decompose x[n] into weighted spikes, push each through T, add outputs',
          tag: 'Diagram',
          fragments: 2,
          takeaway:
            'Because each spike x[k]·δ[n−k] produces x[k]·h[n−k], the total output is automatically the convolution sum Σ x[k]·h[n−k].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <svg viewBox="0 0 740 218" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Signal decomposition into scaled shifted impulses passing through an LTI system">
                  {/* Column 1: x[n] = [2, -1, 3] */}
                  <rect x={14} y={14} width={166} height={190} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth={1.3} />
                  <text x={97} y={34} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="var(--text)">1. Input x[n] = [2, −1, 3]</text>
                  <line x1={34} y1={134} x2={160} y2={134} stroke="var(--border-strong)" strokeWidth={1.3} />
                  {/* stems */}
                  <line x1={58} y1={134} x2={58} y2={92} stroke="var(--accent)" strokeWidth={3} />
                  <circle cx={58} cy={92} r={4.5} fill="var(--accent)" />
                  <text x={58} y={84} textAnchor="middle" fontSize={10} fill="var(--accent)" fontFamily="var(--font-mono)">2</text>
                  <text x={58} y={150} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">0</text>

                  <line x1={98} y1={134} x2={98} y2={156} stroke="var(--accent)" strokeWidth={3} />
                  <circle cx={98} cy={156} r={4.5} fill="var(--accent)" />
                  <text x={98} y={170} textAnchor="middle" fontSize={10} fill="var(--accent)" fontFamily="var(--font-mono)">−1</text>
                  <text x={98} y={126} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">1</text>

                  <line x1={138} y1={134} x2={138} y2={70} stroke="var(--accent)" strokeWidth={3} />
                  <circle cx={138} cy={70} r={4.5} fill="var(--accent)" />
                  <text x={138} y={62} textAnchor="middle" fontSize={10} fill="var(--accent)" fontFamily="var(--font-mono)">3</text>
                  <text x={138} y={150} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">2</text>
                  <text x={97} y={192} textAnchor="middle" fontSize={9.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">= 2δ[n] − δ[n−1] + 3δ[n−2]</text>

                  {/* Arrow 1 -> 2 */}
                  <line x1={180} y1={109} x2={212} y2={109} stroke="var(--text-muted)" strokeWidth={2} />
                  <polygon points="212,104 222,109 212,114" fill="var(--text-muted)" />

                  {/* Column 2: 3 scaled shifted impulses */}
                  <rect x={224} y={14} width={148} height={54} rx={7} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.3} />
                  <text x={298} y={45} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--accent)" fontFamily="var(--font-mono)">2 · δ[n]</text>

                  <rect x={224} y={82} width={148} height={54} rx={7} fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth={1.3} />
                  <text x={298} y={113} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--purple)" fontFamily="var(--font-mono)">−1 · δ[n − 1]</text>

                  <rect x={224} y={150} width={148} height={54} rx={7} fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth={1.3} />
                  <text x={298} y={181} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--teal)" fontFamily="var(--font-mono)">3 · δ[n − 2]</text>

                  {/* Arrows into LTI */}
                  <line x1={372} y1={41} x2={410} y2={41} stroke="var(--accent)" strokeWidth={1.8} />
                  <polygon points="410,36 420,41 410,46" fill="var(--accent)" />
                  <line x1={372} y1={109} x2={410} y2={109} stroke="var(--purple)" strokeWidth={1.8} />
                  <polygon points="410,104 420,109 410,114" fill="var(--purple)" />
                  <line x1={372} y1={177} x2={410} y2={177} stroke="var(--teal)" strokeWidth={1.8} />
                  <polygon points="410,172 420,177 410,182" fill="var(--teal)" />

                  {/* Column 3: LTI box */}
                  <rect x={422} y={14} width={78} height={190} rx={8} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.8} />
                  <text x={461} y={102} textAnchor="middle" fontSize={13} fontWeight={800} fill="var(--text)">LTI</text>
                  <text x={461} y={120} textAnchor="middle" fontSize={10.5} fill="var(--text-muted)" fontFamily="var(--font-mono)">{"T{·}"}</text>
                  <text x={461} y={140} textAnchor="middle" fontSize={9.5} fill="var(--ok)" fontFamily="var(--font-mono)">δ → h</text>

                  {/* Arrows out */}
                  <line x1={500} y1={41} x2={530} y2={41} stroke="var(--accent)" strokeWidth={1.8} />
                  <polygon points="530,36 540,41 530,46" fill="var(--accent)" />
                  <line x1={500} y1={109} x2={530} y2={109} stroke="var(--purple)" strokeWidth={1.8} />
                  <polygon points="530,104 540,109 530,114" fill="var(--purple)" />
                  <line x1={500} y1={177} x2={530} y2={177} stroke="var(--teal)" strokeWidth={1.8} />
                  <polygon points="530,172 540,177 530,182" fill="var(--teal)" />

                  {/* Column 4: Scaled shifted impulse responses */}
                  <rect x={542} y={14} width={182} height={54} rx={7} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.3} />
                  <text x={633} y={45} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--accent)" fontFamily="var(--font-mono)">2 · h[n]</text>

                  <rect x={542} y={82} width={182} height={54} rx={7} fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth={1.3} />
                  <text x={633} y={113} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--purple)" fontFamily="var(--font-mono)">−1 · h[n − 1]</text>

                  <rect x={542} y={150} width={182} height={54} rx={7} fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth={1.3} />
                  <text x={633} y={181} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--teal)" fontFamily="var(--font-mono)">3 · h[n − 2]</text>
                </svg>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                  <MathFormula
                    tex="y[n] = \mathcal{T}\!\left\{\sum_{k=-\infty}^{\infty} x[k]\,\delta[n-k]\right\} \stackrel{\text{Lin}}{=} \sum_{k=-\infty}^{\infty} x[k]\,\mathcal{T}\{\delta[n-k]\} \stackrel{\text{TI}}{=} \sum_{k=-\infty}^{\infty} x[k]\,h[n-k] = (x * h)[n]"
                    display
                  />
                </div>
              </Fragment>

              <Fragment index={2}>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5, textAlign: 'center' }}>
                  Each step uses exactly one axiom: <strong>sifting</strong> splits <MathFormula tex="x" /> into spikes → <strong>linearity</strong> pulls the sum and scalar <MathFormula tex="x[k]" /> outside <MathFormula tex="\mathcal{T}" /> → <strong>time-invariance</strong> replaces <MathFormula tex="\mathcal{T}\{\delta[n-k]\}" /> with <MathFormula tex="h[n-k]" />.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram left to right. On the far left sits a tiny 3-sample signal <MathFormula tex="x[n] = [2, -1, 3]" />. By the sifting property, it is literally the sum of three separate spikes: a spike of height <MathFormula tex="2" /> at <MathFormula tex="n=0" />, a spike of height <MathFormula tex="-1" /> at <MathFormula tex="n=1" />, and a spike of height <MathFormula tex="3" /> at <MathFormula tex="n=2" />.
              </p>
              <p>
                Because the center box is <strong>LTI</strong>, we don&apos;t have to feed all three spikes in at once! We feed each unit spike in individually (getting <MathFormula tex="h[n]" />), shift it by the same delay (thanks to <em>time-invariance</em>), multiply it by the spike&apos;s height (thanks to <em>homogeneity</em>), and finally add the three echoes together (thanks to <em>additivity</em>).
              </p>
              <p>
                That gives the famous <strong>convolution sum</strong>! The exact same logic in continuous time replaces the sum with an integral: <MathFormula tex="y(t) = \int_{-\infty}^{\infty} x(\tau)\,h(t-\tau)\,d\tau" />.
              </p>
            </>
          ),
        },
        {
          id: 'impulse-worked-bibo',
          title: 'Worked Example: Three Exponential Responses & the BIBO Trap',
          subtitle: 'Hand-computing Σ |h[n]| for a = 0.5, a = 1.0, and a = 1.5',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'A bounded impulse response is NOT enough for BIBO stability! For a = 1 (accumulator), |h[n]| = 1 forever, yet Σ|h[n]| = ∞.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.84rem' }}>
                  Consider the causal 1st-order IIR system with impulse response{' '}
                  <MathFormula tex="h[n] = a^n u[n]" /> (where <MathFormula tex="u[n]=1" /> for <MathFormula tex="n\ge 0" />, else <MathFormula tex="0" />). Compute <MathFormula tex="\sum_{n=0}^{\infty} |a|^n" />:
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Case A: a = 0.5 (Decaying)
                    </div>
                    <div style={{ fontSize: '0.79rem', fontFamily: 'var(--font-mono)', lineHeight: 1.58 }}>
                      <div>h = [1, 0.5, 0.25, 0.125, …]</div>
                      <div>Σ|h[n]| = 1 / (1 − 0.5)</div>
                      <div style={{ fontWeight: 700, color: 'var(--ok)', marginTop: '0.2rem' }}>
                        = 2.0 &lt; ∞ → BIBO STABLE
                      </div>
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        If |x[n]| ≤ 3, then |y[n]| ≤ 3 × 2 = 6 always.
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                      Case B: a = 1.0 (Accumulator)
                    </div>
                    <div style={{ fontSize: '0.79rem', fontFamily: 'var(--font-mono)', lineHeight: 1.58 }}>
                      <div>h = [1, 1, 1, 1, 1, …]</div>
                      <div>Σ|h[n]| = 1 + 1 + 1 + …</div>
                      <div style={{ fontWeight: 700, color: 'var(--danger)', marginTop: '0.2rem' }}>
                        = ∞ → BIBO UNSTABLE!
                      </div>
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        Bounded input x = u[n] ⇒ y[n] = n + 1 → ∞.
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                      Case C: a = 1.5 (Runaway)
                    </div>
                    <div style={{ fontSize: '0.79rem', fontFamily: 'var(--font-mono)', lineHeight: 1.58 }}>
                      <div>h = [1, 1.5, 2.25, 3.38, …]</div>
                      <div>At n = 20: h[20] ≈ 3,325</div>
                      <div style={{ fontWeight: 700, color: 'var(--danger)', marginTop: '0.2rem' }}>
                        = ∞ → BIBO UNSTABLE!
                      </div>
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        Even a single impulse overflows float32 fast.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Classic interview trap: decaying to 0 still isn't enough!">
                  Consider <MathFormula tex="h[n] = \frac{1}{n}u[n-1]" />. Its impulse response shrinks smoothly toward zero (<MathFormula tex="\lim_{n\to\infty} h[n] = 0" />), yet the harmonic series <MathFormula tex="\sum_{n=1}^{\infty} \frac{1}{n} = \infty" /> diverges! Feed in the bounded step <MathFormula tex="x[n] = u[n]" /> and the output grows like <MathFormula tex="\ln(n) \to \infty" />. You can test this exact preset in the interactive lab in Topic 2.2.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the geometric series resolves all three cases of <MathFormula tex="h[n] = a^n u[n]" />. Whenever <MathFormula tex="|a| < 1" /> (meaning the recursive pole sits strictly inside the unit circle in the z-plane), the total gain bound is exactly <MathFormula tex="\frac{1}{1 - |a|}" />.
              </p>
              <p>
                Case B (<MathFormula tex="a = 1" />) is called <strong>marginally stable</strong> in control theory, because its impulse response stays bounded at <MathFormula tex="1" />. In strict <em>BIBO stability</em>, however, marginal stability is still <strong>BIBO unstable</strong> — feeding a constant DC input of <MathFormula tex="1" /> integrates it into a ramp that climbs to infinity!
              </p>
            </>
          ),
        },
        {
          id: 'impulse-formal-proof',
          title: 'Formal Proof: Absolute Summability ⇔ BIBO Stability',
          subtitle: 'Sufficiency via triangle inequality; necessity via adversarial sign-flipping input',
          tag: 'Proof',
          fragments: 0,
          takeaway:
            'An LTI system is BIBO stable if and only if its impulse response is absolutely summable (DT) or absolutely integrable (CT).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Discrete-Time BIBO Stability Theorem (If and Only If)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Setup & bounded input assumption',
                    tex: '|x[n]| \\le B_x < \\infty \\quad \\forall n \\in \\mathbb{Z}',
                    note: 'Bₓ is a finite upper bound on input magnitude; y[n] = Σ_k h[k]·x[n−k] by commutativity of convolution.',
                  },
                  {
                    label: 'Sufficiency (⇐): triangle inequality bound',
                    tex: '|y[n]| = \\left|\\sum_{k=-\\infty}^{\\infty} h[k]\\,x[n-k]\\right| \\le \\sum_{k=-\\infty}^{\\infty} |h[k]|\\,|x[n-k]| \\le B_x \\sum_{k=-\\infty}^{\\infty} |h[k]|',
                    note: 'Here k is the lag index. If S = Σ|h[k]| < ∞, then |y[n]| ≤ Bₓ·S < ∞ for every n — output is strictly bounded.',
                  },
                  {
                    label: 'Necessity (⇒): construct worst-case bounded input',
                    tex: 'x^*[m] = \\begin{cases} h^*[-m] / |h[-m]| & h[-m] \\ne 0 \\\\ 0 & h[-m] = 0 \\end{cases} \\quad (|x^*[m]| \\le 1)',
                    note: 'For complex h, h* denotes complex conjugate; for real h, x*[m] = sgn(h[−m]) ∈ {−1, 0, +1}. This input is clearly bounded by Bₓ = 1.',
                  },
                  {
                    label: 'Evaluate y[0] at the worst-case alignment',
                    tex: 'y[0] = \\sum_{k=-\\infty}^{\\infty} h[k]\\,x^*[-k] = \\sum_{k=-\\infty}^{\\infty} h[k]\\,\\frac{h^*[k]}{|h[k]|} = \\sum_{k=-\\infty}^{\\infty} |h[k]|',
                    note: 'Every term aligns with positive phase! Therefore, if Σ|h[k]| = ∞, there exists a bounded input (Bₓ = 1) that drives |y[0]| → ∞. ∎',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem', fontSize: '0.82rem' }}>
                <strong>Continuous-Time Analog:</strong> Replacing sums with integrals proves{' '}
                <MathFormula tex="\text{BIBO stable} \iff \int_{-\infty}^{\infty} |h(\tau)|\,d\tau < \infty" /> (where <MathFormula tex="\tau" /> is continuous lag time). For causal systems with rational transfer functions, this holds iff all poles lie strictly in the open left half-plane <MathFormula tex="\text{Re}(p_i) < 0" /> (CT) or strictly inside the unit circle <MathFormula tex="|p_i| < 1" /> (DT).
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read step 3 carefully — it is one of the slickest constructive proofs in engineering! To prove that finite <MathFormula tex="\|h\|_1" /> is <em>necessary</em> (not just helpful), we play adversary and craft a bounded input <MathFormula tex="x^*[m]" /> whose magnitude never exceeds <MathFormula tex="1" />.
              </p>
              <p>
                Whenever <MathFormula tex="h[k]" /> is negative, <MathFormula tex="x^*[-k]" /> picks <MathFormula tex="-1" /> so their product becomes <MathFormula tex="+|h[k]|" />. At time <MathFormula tex="n = 0" />, every single term adds up constructively with zero cancellation! Thus <MathFormula tex="\|h\|_1" /> isn&apos;t just a loose bound — it is the <strong>exact worst-case peak gain</strong> of the filter.
              </p>
            </>
          ),
        },
        {
          id: 'impulse-check-bibo',
          title: 'Retrieval Check: Worst-Case Bounded Input',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A causal LTI filter has impulse response h[n] = (−1)ⁿ u[n]  (so h = [1, −1, 1, −1, 1, …])."
              prompt="Which statement about this filter's stability and worst-case bounded input is TRUE?"
              options={[
                {
                  id: 'a',
                  label: 'BIBO stable because the alternating signs cancel to 0 or 1',
                  detail: 'A constant input x[n] = 1 produces a bounded output [1, 0, 1, 0, …].',
                },
                {
                  id: 'b',
                  label: 'BIBO stable because |h[n]| ≤ 1 for every n',
                  detail: 'Any filter whose impulse response never grows past 1 must be stable.',
                },
                {
                  id: 'c',
                  label: 'BIBO unstable because it is non-causal',
                  detail: 'The (−1)ⁿ factor requires knowing future sign flips.',
                },
                {
                  id: 'd',
                  label: 'BIBO unstable: bounded input x[n] = (−1)ⁿ u[n] gives y[n] = (−1)ⁿ(n+1) → ∞',
                  detail: 'Here Σ|h[n]| = ∞, and an alternating square wave at Nyquist (ω = π) aligns every sign constructively.',
                },
              ]}
              correctId="d"
              explanation="A filter is BIBO stable iff EVERY bounded input gives a bounded output — testing only DC (x = 1) misses the resonance! Because h[n] = (−1)ⁿu[n] has pole at z = −1 (Nyquist frequency ω = π), driving it with the bounded alternating input x[n] = (−1)ⁿu[n] produces y[n] = Σ_{k=0}^n (−1)^{n−k}(−1)^k = (−1)ⁿ(n+1), which grows unboundedly in magnitude. Its ℓ¹ norm is Σ|h[n]| = 1+1+1+… = ∞."
            />
          ),
          notes: (
            <p>
              This is why real-world audio filters must keep conjugate poles strictly <em>inside</em> the unit circle (e.g., radius <MathFormula tex="r \le 0.999" />). A pole sitting right on the unit circle at <MathFormula tex="z = -1" /> looks harmless on a DC step test, yet explodes the moment music energy hits Nyquist!
            </p>
          ),
        },
      ],
    },

    // =========================================================================
    // Section 2.1.3 — Internals
    // =========================================================================
    {
      id: 'difference-differential-internals',
      number: '2.1.3',
      title: 'Difference & Differential Equations in Code & State Traces',
      depth: 'internals',
      summary:
        'Connect recursive LCCDEs to continuous-time RC circuits, step through zero-state vs. nonzero initial conditions, and inspect production C biquad internals.',
      terms: [
        'LCCDE',
        'Zero-input response',
        'Zero-state response',
        'Initial rest',
        'Direct Form II Transposed',
        'Denormal flushing',
        'FTZ / DAZ',
      ],
      slides: [
        {
          id: 'lccde-primer-svg',
          title: 'Difference & Differential Equations: Memory in Hardware & Code',
          subtitle: 'Comparing discrete recursive filters (LCCDE) with analog RC circuits',
          tag: 'Primer + Diagram',
          fragments: 2,
          takeaway:
            'An LCCDE is only LTI when started from initial rest (zero stored energy): nonzero initial state adds a zero-input term that breaks linearity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Discrete-time LCCDE (recursive filter)
                    </div>
                    <MathFormula
                      tex="y[n] = \sum_{m=0}^{M} b_m x[n-m] - \sum_{k=1}^{N} a_k y[n-k]"
                      display
                    />
                    <svg viewBox="0 0 340 118" style={{ width: '100%', height: 'auto', display: 'block', marginTop: '0.35rem' }} role="img" aria-label="First order recursive IIR block diagram">
                      <text x={14} y={36} fontSize={11} fontWeight={650} fill="var(--accent)" fontFamily="var(--font-mono)">x[n]</text>
                      <line x1={44} y1={32} x2={76} y2={32} stroke="var(--accent)" strokeWidth={2} />
                      <rect x={76} y={16} width={44} height={32} rx={5} fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth={1.3} />
                      <text x={98} y={36} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--accent)" fontFamily="var(--font-mono)">b₀</text>
                      <line x1={120} y1={32} x2={166} y2={32} stroke="var(--accent)" strokeWidth={2} />
                      <circle cx={180} cy={32} r={14} fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth={1.6} />
                      <text x={180} y={37} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--text)">+</text>
                      <line x1={194} y1={32} x2={290} y2={32} stroke="var(--ok)" strokeWidth={2} />
                      <text x={296} y={36} fontSize={11} fontWeight={650} fill="var(--ok)" fontFamily="var(--font-mono)">y[n]</text>
                      {/* Feedback path */}
                      <circle cx={260} cy={32} r={3.5} fill="var(--ok)" />
                      <line x1={260} y1={32} x2={260} y2={88} stroke="var(--purple)" strokeWidth={2} />
                      <line x1={260} y1={88} x2={232} y2={88} stroke="var(--purple)" strokeWidth={2} />
                      <rect x={186} y={72} width={46} height={32} rx={5} fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth={1.3} />
                      <text x={209} y={92} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--purple)" fontFamily="var(--font-mono)">z⁻¹</text>
                      <line x1={186} y1={88} x2={150} y2={88} stroke="var(--purple)" strokeWidth={2} />
                      <rect x={108} y={72} width={42} height={32} rx={5} fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth={1.3} />
                      <text x={129} y={92} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--danger)" fontFamily="var(--font-mono)">−a₁</text>
                      <line x1={108} y1={88} x2={92} y2={88} stroke="var(--danger)" strokeWidth={2} />
                      <line x1={92} y1={88} x2={92} y2={58} stroke="var(--danger)" strokeWidth={2} />
                      <line x1={92} y1={58} x2={170} y2={42} stroke="var(--danger)" strokeWidth={2} />
                    </svg>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      <MathFormula tex="b_m" />: feedforward taps (zeros) · <MathFormula tex="a_k" />: feedback taps (poles) · <MathFormula tex="z^{-1}" />: 1-sample register.
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Continuous-time ODE (analog RC low-pass)
                    </div>
                    <MathFormula
                      tex="RC\,\frac{dy(t)}{dt} + y(t) = x(t) \implies h(t) = \frac{1}{RC}e^{-t/(RC)}u(t)"
                      display
                    />
                    <div className="kv-list" style={{ fontSize: '0.8rem', lineHeight: 1.5, marginTop: '0.4rem' }}>
                      <div>
                        <strong style={{ color: 'var(--accent)' }}>Zero-Input Response (<MathFormula tex="y_{\text{zi}}" />)</strong>: Output caused purely by stored initial energy (e.g., capacitor voltage <MathFormula tex="y(0^-)" /> or register <MathFormula tex="y[-1]" />) when <MathFormula tex="x = 0" />.
                      </div>
                      <div>
                        <strong style={{ color: 'var(--ok)' }}>Zero-State Response (<MathFormula tex="y_{\text{zs}}" />)</strong>: Output caused purely by <MathFormula tex="x" /> when all initial memory starts at zero — equals <MathFormula tex="x * h" />!
                      </div>
                      <div>
                        <strong style={{ color: 'var(--purple)' }}>Total response:</strong> <MathFormula tex="y = y_{\text{zi}} + y_{\text{zs}}" /> (matches <em>homogeneous + particular</em> in ODE textbooks).
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="When is an LCCDE strictly LTI?">
                  The equation itself has constant coefficients (<MathFormula tex="a_k, b_m" /> do not depend on <MathFormula tex="n" /> or <MathFormula tex="t" />), <strong>and</strong> the system must start from <strong>initial rest</strong> (all prior outputs/derivatives zero before input turns on). Initial rest kills <MathFormula tex="y_{\text{zi}}" /> so <MathFormula tex="y = y_{\text{zs}} = x * h" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>LCCDE</strong> stands for <em>Linear Constant-Coefficient Difference Equation</em> (in discrete time) or <em>Differential Equation</em> (in continuous time). Instead of storing an infinite impulse response table <MathFormula tex="h[n]" />, a single feedback register <MathFormula tex="z^{-1}" /> lets us compute an <em>infinite</em> exponentially decaying tail in just <strong>two multiplies and one add per sample</strong>!
              </p>
              <p>
                Look at the parallel with an analog RC circuit: voltage across the capacitor plays the exact same role as the discrete register <MathFormula tex="y[n-1]" />. If a technician leaves 5 volts trapped on the capacitor before plugging in your signal, that leftover voltage decays out on its own (<MathFormula tex="y_{\text{zi}}" />) even when <MathFormula tex="x(t) = 0" /> — violating zero-in, zero-out!
              </p>
            </>
          ),
        },
        {
          id: 'lccde-worked-trace',
          title: 'StateTrace: Zero-State vs. Uninitialized Memory Register',
          subtitle: 'Stepping y[n] = 0.5·y[n−1] + x[n] sample-by-sample on x[n] = δ[n]',
          tag: 'State Trace',
          fragments: 0,
          takeaway:
            'A dirty state register y[−1] = 4 contaminates every future sample with 4·(0.5)^{n+1} — breaking linearity and creating startup pops.',
          visual: (
            <StateTrace
              title="Execution trace of y[n] = 0.5·y[n−1] + x[n] (Clean vs. Dirty State)"
              columns={['Signal / Register', 'Value', 'Change from previous sample']}
              steps={[
                {
                  label: 'n = −1 (Before impulse)',
                  summary: 'Compare clean initial rest (y_clean[−1] = 0) against an uninitialized dirty buffer (y_dirty[−1] = 4).',
                  status: 'normal',
                  state: {
                    'x[n] (input)': '0',
                    'y_clean[n] (y[−1]=0)': '0.000',
                    'y_dirty[n] (y[−1]=4)': '4.000',
                    'y_zi (residual error)': '4.000',
                  },
                },
                {
                  label: 'n = 0 (Impulse hits!)',
                  summary: 'x[0] = 1 arrives. Clean path emits h[0] = 1.000; dirty path adds 0.5×4 = 2.000 leftover energy!',
                  status: 'fault',
                  state: {
                    'x[n] (input)': '1',
                    'y_clean[n] (y[−1]=0)': '1.000',
                    'y_dirty[n] (y[−1]=4)': '3.000',
                    'y_zi (residual error)': '2.000',
                  },
                },
                {
                  label: 'n = 1',
                  summary: 'Input drops back to 0. Both paths decay by factor 0.5 — residual error halves to 1.000.',
                  status: 'normal',
                  state: {
                    'x[n] (input)': '0',
                    'y_clean[n] (y[−1]=0)': '0.500',
                    'y_dirty[n] (y[−1]=4)': '1.500',
                    'y_zi (residual error)': '1.000',
                  },
                },
                {
                  label: 'n = 2',
                  summary: 'Clean output equals exact impulse response h[2] = 0.5² = 0.250.',
                  status: 'normal',
                  state: {
                    'x[n] (input)': '0',
                    'y_clean[n] (y[−1]=0)': '0.250',
                    'y_dirty[n] (y[−1]=4)': '0.750',
                    'y_zi (residual error)': '0.500',
                  },
                },
                {
                  label: 'n = 3',
                  summary: 'Because |a| = 0.5 < 1 (BIBO stable), the dirty startup transient dies out exponentially toward 0.',
                  status: 'ok',
                  state: {
                    'x[n] (input)': '0',
                    'y_clean[n] (y[−1]=0)': '0.125',
                    'y_dirty[n] (y[−1]=4)': '0.375',
                    'y_zi (residual error)': '0.250',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through the trace from <MathFormula tex="n=-1" /> to <MathFormula tex="n=3" />. Notice how <MathFormula tex="y_{\text{dirty}} - y_{\text{clean}} = 4 \cdot 0.5^{n+1}" /> is literally the <strong>zero-input response</strong>! In real audio engines, forgetting to zero your biquad delay state on track switch or voice steal produces an audible click/pop — and if <MathFormula tex="|a| \ge 1" />, that uninitialized garbage never decays at all.
            </p>
          ),
        },
        {
          id: 'lccde-code-walkthrough',
          title: 'Production C Biquad Filter: Direct Form II Transposed',
          subtitle: '2nd-order LCCDE with double precision, stability check & denormal protection',
          tag: 'Code',
          fragments: 0,
          takeaway:
            'Direct Form II Transposed minimizes state registers (2) and resists floating-point overflow compared to Direct Form I; flushing denormals prevents 100× CPU spikes.',
          visual: (
            <CodeWalkthrough
              title="Real-Time Audio Biquad (Direct Form II Transposed)"
              filename="biquad_df2t.c"
              language="c"
              code={`#include <math.h>
#include <stdbool.h>

typedef struct {
    double b0, b1, b2;   /* feedforward (zeros) */
    double a1, a2;       /* feedback (poles, a0 = 1) */
    double z1, z2;       /* 2 state registers (initial rest = 0) */
} Biquad;

/* Jury / Schur-Cohn stability test for 2nd-order denominator 1 + a1 z^-1 + a2 z^-2 */
bool biquad_is_bibo_stable(const Biquad *f) {
    return fabs(f->a2) < 1.0 && (1.0 + f->a1 + f->a2) > 0.0
                             && (1.0 - f->a1 + f->a2) > 0.0;
}

/* Process one block of N samples in-place, zero heap allocation */
void biquad_process_block(Biquad *f, float *buf, int n) {
    for (int i = 0; i < n; i++) {
        double x = (double)buf[i];
        double y = f->b0 * x + f->z1;

        f->z1 = f->b1 * x - f->a1 * y + f->z2;
        f->z2 = f->b2 * x - f->a2 * y;

        buf[i] = (float)y;
    }

    /* Flush tiny subnormals (< 1e-18) to avoid x86 microcode stalls */
    if (fabs(f->z1) < 1e-18) f->z1 = 0.0;
    if (fabs(f->z2) < 1e-18) f->z2 = 0.0;
}`}
              steps={[
                {
                  title: 'Minimal state struct in double precision',
                  lines: [4, 5, 6, 7, 8],
                  tag: 'STATE',
                  explanation:
                    'Storing coefficients and delay registers z1, z2 in IEEE-754 double (53-bit mantissa) instead of float (24-bit) drastically cuts coefficient quantization error when poles sit close to the unit circle (e.g., 40 Hz bass EQ at 48 kHz).',
                },
                {
                  title: 'Exact BIBO stability triangle check',
                  lines: [11, 12, 13, 14],
                  tag: 'STABILITY',
                  explanation:
                    'Before enabling new filter coefficients, the Jury stability test guarantees both complex/real poles of 1 + a₁z⁻¹ + a₂z⁻² stay strictly inside |z| < 1 in just 3 comparisons — no expensive root-finding needed!',
                },
                {
                  title: 'DF2T recurrence update order',
                  lines: [19, 20, 22, 23, 25],
                  tag: 'KERNEL',
                  explanation:
                    'Direct Form II Transposed computes y first using the previous z1, then shifts z2 into z1 while accumulating feedforward (b₁, b₂) and feedback (−a₁, −a₂) paths. Note y is written to float only at the boundary.',
                },
                {
                  title: 'Denormal / subnormal tail flushing',
                  lines: [28, 29, 30],
                  tag: 'PROD GUARD',
                  explanation:
                    'When audio goes silent, an exponentially decaying IIR state drops into subnormal range (~10⁻³⁰⁸ for double, ~10⁻³⁸ for float). Without flushing (or enabling hardware FTZ/DAZ bits in MXCSR/FPCR), CPUs can trap to microcode and slow down 20–100×!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              High-order IIR filters (like an 8th-order Butterworth) are almost never run as a single big polynomial in production — tiny rounding errors in high-order coefficients shift roots outside the unit circle! Instead, engineers factor them into cascaded <strong>second-order sections (biquads)</strong> like the one above, validating each section with the 3-line stability triangle.
            </p>
          ),
        },
        {
          id: 'lccde-check-initial-cond',
          title: 'Retrieval Check: Nonzero Initial Rest',
          tag: 'Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="System S is defined by y[n] = 0.8·y[n−1] + x[n] for n ≥ 0, with a fixed nonzero initial condition y[−1] = 2."
              prompt="Why is System S NOT a linear system?"
              options={[
                {
                  id: 'a',
                  label: 'Because x[n] = 0 produces y[n] = 2·0.8ⁿ⁺¹ ≠ 0, violating zero-in, zero-out',
                  detail: 'The fixed initial state adds a constant zero-input term y_zi[n] that breaks both homogeneity and additivity.',
                },
                {
                  id: 'b',
                  label: 'Because feedback terms y[n−1] always make a system nonlinear',
                  detail: 'Only FIR filters without feedback can satisfy superposition.',
                },
                {
                  id: 'c',
                  label: 'Because |0.8| < 1 causes energy loss over time',
                  detail: 'Linearity requires energy conservation (||y|| = ||x||).',
                },
                {
                  id: 'd',
                  label: 'Because y[n] depends on the future value y[n+1]',
                  detail: 'The recurrence is non-causal and therefore cannot be linear.',
                },
              ]}
              correctId="a"
              explanation="Feedback does NOT break linearity — when y[−1] = 0 (initial rest), y[n] = 0.8·y[n−1] + x[n] is completely LTI, causal, and BIBO stable! However, fixing y[−1] = 2 acts like a hidden offset: T{0} = 2·0.8ⁿ⁺¹ ≠ 0, and T{2x} = y_zi + 2·y_zs ≠ 2(y_zi + y_zs). In math, the system is incrementally linear (affine), not linear."
            />
          ),
          notes: (
            <p>
              Always distinguish the <strong>total response</strong> (<MathFormula tex="y_{\text{zi}} + y_{\text{zs}}" />) from the <strong>zero-state response</strong> (<MathFormula tex="y_{\text{zs}}" />). Convolution only computes <MathFormula tex="y_{\text{zs}}" />.
            </p>
          ),
        },
      ],
    },
  ],
};
