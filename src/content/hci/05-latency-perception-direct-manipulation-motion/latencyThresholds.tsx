import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function MillerCardTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Logarithmic perceptual latency scale showing 16.7 ms frame budget, 100 ms instant threshold, 1 second flow threshold, and 10 second attention limit"
    >
      {/* Background bands */}
      <rect x="30" y="54" width="180" height="86" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <rect x="218" y="54" width="190" height="86" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <rect x="416" y="54" width="194" height="86" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <rect x="618" y="54" width="172" height="86" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />

      {/* Top axis line */}
      <line x1="30" y1="36" x2="790" y2="36" stroke="var(--border-strong)" strokeWidth="2" />
      <circle cx="110" cy="36" r="5" fill="var(--ok)" />
      <circle cx="214" cy="36" r="5" fill="var(--accent)" />
      <circle cx="412" cy="36" r="5" fill="var(--warn)" />
      <circle cx="614" cy="36" r="5" fill="var(--danger)" />

      {/* Axis labels */}
      <text x="110" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">16.7 ms (60 Hz)</text>
      <text x="214" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">100 ms</text>
      <text x="412" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">1,000 ms (1 s)</text>
      <text x="614" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">10,000 ms (10 s)</text>

      {/* Band titles */}
      <text x="120" y="79" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--ok)">Instantaneous</text>
      <text x="120" y="99" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Direct causation felt</text>
      <text x="120" y="117" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">No indicator needed</text>

      <text x="313" y="79" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--accent)">Thought Unbroken</text>
      <text x="313" y="99" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Delay noticed, flow intact</text>
      <text x="313" y="117" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Avoid flashing spinners</text>

      <text x="513" y="79" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--warn)">Attention Limit</text>
      <text x="513" y="99" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Working memory drifts</text>
      <text x="513" y="117" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Show skeleton or progress</text>

      <text x="704" y="79" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--danger)">Context Switch</text>
      <text x="704" y="99" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">User leaves the task</text>
      <text x="704" y="117" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Async job + ETA + cancel</text>

      {/* Bottom UI strategy strip */}
      <rect x="30" y="156" width="760" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="176" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Log10 Scale: Each band spans 10x longer wall-clock time — and demands a different feedback contract.
      </text>
      <text x="410" y="192" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Doherty Threshold (400 ms): productivity accelerates when system response stays below ~0.4 s during interactive edits.
      </text>
    </svg>
  );
}

function InpPhaseBreakdownSvg() {
  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Interaction to Next Paint pipeline showing input delay, event handler processing duration, and presentation delay"
    >
      {/* Pointer Event marker */}
      <line x1="48" y1="30" x2="48" y2="145" stroke="var(--text)" strokeWidth="2" />
      <text x="48" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Tap / Click</text>

      {/* Phase 1 */}
      <rect x="52" y="54" width="190" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="147" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">1. Input Delay</text>
      <text x="147" y="98" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Main thread blocked by prior JS</text>

      {/* Phase 2 */}
      <rect x="248" y="54" width="248" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="372" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">2. Processing Duration</text>
      <text x="372" y="98" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Event callbacks + React state/render</text>

      {/* Phase 3 */}
      <rect x="502" y="54" width="240" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="622" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">3. Presentation Delay</text>
      <text x="622" y="98" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Style, layout, paint, GPU composite</text>

      {/* Next Paint marker */}
      <line x1="746" y1="30" x2="746" y2="145" stroke="var(--ok)" strokeWidth="2.5" />
      <text x="746" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Next Paint</text>

      {/* Total Bracket */}
      <line x1="48" y1="136" x2="746" y2="136" stroke="var(--text-secondary)" strokeWidth="1.5" />
      <rect x="260" y="124" width="276" height="24" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="398" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        INP = Total Latency (Target: ≤ 200 ms at p75)
      </text>

      {/* Note */}
      <text x="410" y="172" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Even a 5 ms click handler feels frozen if a 240 ms analytics script stalls Phase 1 (Input Delay).
      </text>
    </svg>
  );
}

export const latencyThresholdsTopic: Topic = {
  id: 'latency-thresholds-masking',
  number: '5.1',
  title: 'Perceptual Latency Thresholds & Masking',
  summary:
    'Why 100 ms, 1 s, and 10 s govern human attention, how display frame budgets and INP map onto perception, and how skeletons, optimistic UI, and speculative prefetch hide unavoidable wait time.',
  status: 'ready',
  sections: [
    {
      id: 'miller-card-thresholds',
      number: '5.1.1',
      title: 'Why Wait Time Breaks Thought (100 ms, 1 s, 10 s)',
      depth: 'concept',
      summary:
        'Ground human response-time psychology in Miller (1968), Card et al. (1991), and the Doherty threshold before touching code.',
      terms: [
        'Response-time threshold',
        'Doherty threshold',
        'Perceived latency',
        'Working memory decay',
        'Weber-Fechner law',
      ],
      slides: [
        {
          id: 'hci05-lat-motivation',
          title: 'Two Apps, Same Server Time, Completely Different Feel',
          subtitle: 'Why raw milliseconds alone do not predict whether software feels fast',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Core Mystery</div>
                <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.55 }}>
                  Imagine two note-taking apps that both take <strong>450 ms</strong> to save a tag to the database.
                  App A blanks the card behind a spinner until the server replies. App B highlights the tag in <strong>8 ms</strong> and quietly syncs in the background. Users rate App B as “instant” even though both networks are identical.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Vocabulary Primer (Read First)</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Wall-clock latency:</strong> Real elapsed time measured by a stopwatch from user input to final data commit.</li>
                    <li><strong>Perceived latency:</strong> How long the wait <em>feels</em> to the human visual and attention system.</li>
                    <li><strong>Causality window:</strong> Short delay where the brain binds a screen change directly to its own finger tap.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">More Key Terms</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Working memory:</strong> Tiny mental scratchpad (~4 chunks) that holds your current goal while waiting.</li>
                    <li><strong>Doherty threshold (~400 ms):</strong> Pace where human–computer turn-taking keeps both sides “locked in” flow.</li>
                    <li><strong>JND (Just Noticeable Difference):</strong> Smallest timing change a person can reliably detect (scales with current wait).</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Speed in Human–Computer Interaction is not just a backend engineering metric — it is a <strong>cognitive pacing problem</strong>. Robert Miller (1968), Stuart Card et al. (1991), and Jakob Nielsen (1993) discovered that human perception snaps into distinct behavioral bands roughly separated by powers of ten: <strong>0.1 s, 1 s, and 10 s</strong>.
              </p>
              <p>
                Throughout this chapter you need zero prior systems background: every term like frame budget, Input Delay, or optimistic update is introduced right here before we measure or simulate it. Keep the distinction between <em>wall-clock latency</em> (server timer) and <em>perceived latency</em> (user impression) front and center — great interfaces engineer both.
              </p>
            </>
          ),
        },
        {
          id: 'hci05-lat-diagram',
          title: 'The Miller / Card Perceptual Latency Scale',
          subtitle: 'Every 10x jump in response delay crosses a human cognitive boundary',
          tag: 'Core Diagram',
          visual: <MillerCardTimelineSvg />,
          notes: (
            <>
              <p>Walk left to right across the four perceptual regimes on the logarithmic axis:</p>
              <ul>
                <li><strong>≤ 16.7 ms (60 Hz) / 8.3 ms (120 Hz):</strong> One display refresh frame. While dragging or scrolling, every missed frame causes visible stutter (<em>jank</em>) because the object lags behind your fingertip.</li>
                <li><strong>≤ 100 ms (Instantaneous):</strong> The brain attributes the screen response directly to its own action. Adding a loading spinner inside 100 ms actually hurts by adding visual flash and noise.</li>
                <li><strong>100 ms – 1 s (Flow Unbroken):</strong> The user perceives the computer is “doing work,” but does not lose their goal or switch attention. Keep feedback calm (subtle pressed state or inline fade).</li>
                <li><strong>1 s – 10 s (Attention Limit):</strong> Working memory begins to evaporate. You owe the user continuous proof of progress — a skeleton preserving layout, a step label, or an estimate.</li>
                <li><strong>&gt; 10 s (Context Switch):</strong> People open another tab or unlock their phone. Convert synchronous waits into background jobs with percent progress, ETA, cancel, and completion alerts.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'hci05-lat-worked',
          title: 'Worked Example: Budgets Across a 3-Step Search-to-Save Flow',
          subtitle: 'Calculating how small delays compound in a real user task',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Hand Calculation: One Invoice Lookup</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                      <th style={{ padding: '6px 8px' }}>User Step</th>
                      <th style={{ padding: '6px 8px' }}>Measured Delay</th>
                      <th style={{ padding: '6px 8px' }}>Perceptual Band</th>
                      <th style={{ padding: '6px 8px' }}>Required UI Response</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '6px 8px' }}>1. Keystroke echo in search box</td>
                      <td style={{ padding: '6px 8px', fontFamily: 'var(--font-mono)' }}>12 ms</td>
                      <td style={{ padding: '6px 8px', color: 'var(--ok)', fontWeight: 650 }}>≤ 100 ms (Instant)</td>
                      <td style={{ padding: '6px 8px' }}>Direct character paint; no debounce on input text</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '6px 8px' }}>2. Filter 5,000 rows locally</td>
                      <td style={{ padding: '6px 8px', fontFamily: 'var(--font-mono)' }}>180 ms</td>
                      <td style={{ padding: '6px 8px', color: 'var(--accent)', fontWeight: 650 }}>100 ms–1 s (Flow)</td>
                      <td style={{ padding: '6px 8px' }}>Subtle progress underline after 150 ms delay</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '6px 8px' }}>3. Export full PDF report</td>
                      <td style={{ padding: '6px 8px', fontFamily: 'var(--font-mono)' }}>14,200 ms</td>
                      <td style={{ padding: '6px 8px', color: 'var(--danger)', fontWeight: 650 }}>&gt; 10 s (Abandon)</td>
                      <td style={{ padding: '6px 8px' }}>Queue async job + progress bar + Cancel + toast</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Weber-Fechner Rule (Why 50 ms Differs)</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>
                    If a user perceives changes proportionally (<MathFormula tex="\Delta t / t \approx 0.2" />):
                  </p>
                  <ul className="kv-list" style={{ margin: '6px 0 0', paddingLeft: '1.1rem' }}>
                    <li>Trimming <strong>50 ms</strong> off a <strong>150 ms</strong> click is a <strong>33%</strong> drop → clearly felt!</li>
                    <li>Trimming <strong>50 ms</strong> off a <strong>4,000 ms</strong> export is a <strong>1.25%</strong> drop → invisible!</li>
                  </ul>
                </div>
                <Callout kind="invariant" title="Don't Flash Indicators Below ~150 ms">
                  Showing a spinner immediately on a 120 ms request causes a jarring strobe effect that makes the app feel <em>slower</em> than showing nothing at all. Delay spinner onset by 150–300 ms, then keep it visible for at least 300–500 ms once shown (minimum display hysteresis).
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Weber-Fechner scaling guides engineering ROI. Cutting 50 ms from a 150 ms interaction yields a 33% relative speedup — easily above the ~20% human Just Noticeable Difference (JND). Spending two sprints shaving 50 ms off a 4-second PDF export wastes budget because no human can distinguish 3.95 s from 4.00 s without a stopwatch.
              </p>
              <p>
                For the 14.2 s PDF export, the fix is not a prettier spinner: it is a <strong>workflow boundary change</strong> (enqueue, allow browsing other invoices, report percent done, let the user cancel).
              </p>
            </>
          ),
        },
        {
          id: 'hci05-lat-doherty-chart',
          title: 'Comparing Everyday Latencies on One Scale',
          subtitle: 'From retinal flicker to full-page abandonment on a log-scale chart',
          tag: 'Reference Scale',
          visual: (
            <MetricChart
              title="Human & System Latency Benchmarks (milliseconds, log scale)"
              defaultScale="log"
              items={[
                { label: '120 Hz ProMotion Frame Budget', sublabel: '1 / 120 s', value: 8.3, displayValue: '8.3 ms', tone: 'ok' },
                { label: '60 Hz Standard Frame Budget', sublabel: '1 / 60 s', value: 16.7, displayValue: '16.7 ms', tone: 'ok' },
                { label: 'Miller Instant Causality Limit', sublabel: 'Direct manipulation feel', value: 100, displayValue: '100 ms', tone: 'ok' },
                { label: 'Google Core Web Vitals INP (Good)', sublabel: 'p75 interaction ceiling', value: 200, displayValue: '200 ms', tone: 'accent' },
                { label: 'Doherty Threshold', sublabel: 'Interactive flow peak', value: 400, displayValue: '400 ms', tone: 'accent' },
                { label: 'Card / Nielsen Flow Limit', sublabel: 'Thought interrupts past here', value: 1000, displayValue: '1,000 ms', tone: 'warn' },
                { label: 'Attention Retention Limit', sublabel: 'Async + ETA mandatory', value: 10000, displayValue: '10,000 ms', tone: 'danger' },
              ]}
              footnote="Log scale highlights why interactive UX budgets are 100x tighter than batch jobs."
            />
          ),
          notes: (
            <>
              <p>
                Toggle between <strong>log</strong> and <strong>linear</strong> scale on this chart. In linear mode, every frame budget and even the Doherty threshold collapses into the leftmost sliver next to 10,000 ms. That visual shock is why performance budgets must always be tracked separately for <em>continuous gesture frames</em> (8–16 ms), <em>discrete taps</em> (100–200 ms), and <em>background operations</em> (1–10+ s).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'frame-budgets-inp',
      number: '5.1.2',
      title: 'Frame Budgets, INP & Tail Latency',
      depth: 'mechanism',
      summary:
        'Decompose browser Interaction to Next Paint (INP) and learn why p75/p99 tail spikes define perceived quality more than averages.',
      terms: ['INP', 'Input Delay', 'Processing Duration', 'Presentation Delay', 'Long Task', 'p95 / p99 tail'],
      slides: [
        {
          id: 'hci05-inp-pipeline',
          title: 'Anatomy of Interaction to Next Paint (INP)',
          subtitle: 'Where 250 ms disappears between a finger tap and the updated screen pixel',
          tag: 'Pipeline',
          visual: <InpPhaseBreakdownSvg />,
          notes: (
            <>
              <p>
                In 2024 Google replaced First Input Delay (FID) with <strong>Interaction to Next Paint (INP)</strong> as a Core Web Vital. FID only measured Phase 1 on the <em>first</em> click; INP measures all three phases across the worst (near-max) interactions in the entire page visit.
              </p>
              <p>
                <strong>Phase 1 (Input Delay)</strong> occurs when the browser main thread is already busy running another task (a “Long Task” &gt; 50 ms). <strong>Phase 2 (Processing Duration)</strong> runs your click handler and framework state updates. <strong>Phase 3 (Presentation Delay)</strong> computes CSS layout, paints pixels, and hands the frame to the GPU compositor.
              </p>
            </>
          ),
        },
        {
          id: 'hci05-inp-math',
          title: 'Tail Latency: Why Mean Latency Lies to UX Teams',
          subtitle: 'Working through a concrete 100-tap session to compare Mean vs. p95 vs. INP',
          tag: 'Worked Math',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Formula: Three-Phase INP Sum</div>
                <MathFormula
                  display
                  tex="\mathrm{INP} = \max_{k}\bigl(\underbrace{t_{\text{start},k} - t_{\text{input},k}}_{\text{Input Delay}} + \underbrace{t_{\text{end},k} - t_{\text{start},k}}_{\text{Processing}} + \underbrace{t_{\text{paint},k} - t_{\text{end},k}}_{\text{Presentation}}\bigr)"
                />
                <div style={{ fontSize: '0.81rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  Where <MathFormula tex="k" /> indexes each tap/key/click interaction (above 50 interactions, browsers drop 1 outlier per 50 to compute a robust high-percentile score).
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Sample: 20 Interactions in One Session</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
                    • 19 fast filter toggles: <strong>40 ms</strong> each<br />
                    • 1 garbage-collection / hydration stall: <strong>640 ms</strong><br />
                    • Mean = (19×40 + 640) / 20 = <strong>70 ms</strong> (“Looks great!”)<br />
                    • Reported INP ≈ <strong>640 ms</strong> (“Poor — user felt a freeze!”)
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">How to Break Each Phase</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Phase 1 fix:</strong> Split Long Tasks using <code>scheduler.yield()</code> or move work to Web Workers.</li>
                    <li><strong>Phase 2 fix:</strong> Defer non-urgent re-renders with transitions (React <code>startTransition</code>).</li>
                    <li><strong>Phase 3 fix:</strong> Avoid forced synchronous layout (<code>offsetHeight</code> after style write) and animate only <code>transform</code> / <code>opacity</code>.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Humans remember the <strong>worst moments</strong> of an experience (Kahneman’s <em>peak–end rule</em>), not the arithmetic mean. If 19 clicks take 40 ms and the 20th click freezes for 640 ms right when you hit “Submit,” your trust in the app drops sharply even though the dashboard average reads a cheerful 70 ms.
              </p>
              <p>
                Animating layout properties like <code>height</code>, <code>top</code>, or <code>width</code> forces the browser to recompute geometry for neighboring elements on every frame. Restricting motion to GPU-composited properties (<code>transform</code> and <code>opacity</code>) skips layout and paint so frames finish reliably inside 8.3–16.7 ms.
              </p>
            </>
          ),
        },
        {
          id: 'hci05-inp-check',
          title: 'Quick Check: Diagnosing a Sluggish Button',
          subtitle: 'Apply the three-phase INP model before optimizing the wrong code',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A profiler trace shows a user clicks 'Add to Cart': the event handler itself runs in 4 ms, CSS/layout/paint finishes in 11 ms, yet the button stays visually stuck for 310 ms."
              prompt="Which INP phase is responsible, and what is the highest-leverage fix?"
              options={[
                { id: 'a', label: 'Presentation Delay — switch the button border-radius to a simpler SVG.' },
                { id: 'b', label: 'Processing Duration — memoize the 4 ms click handler with useCallback.' },
                { id: 'c', label: 'Input Delay — break up or yield from a Long Task occupying the main thread when the click arrived.' },
                { id: 'd', label: 'Network TTFB — add a skeleton card behind a 200 ms spinner.' },
              ]}
              correctId="c"
              explanation="Total delay is 310 ms, but Processing (4 ms) + Presentation (11 ms) only account for 15 ms. The missing 295 ms is Input Delay — the click sat queued behind an already-running Long Task on the main thread. Yielding or offloading that background task fixes the stall."
            />
          ),
          notes: (
            <>
              <p>
                Always measure which of the three phases dominates before memoizing React callbacks or rewriting CSS. A 4 ms handler cannot explain a 310 ms freeze.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'latency-masking-optimistic',
      number: '5.1.3',
      title: 'Latency Masking: Skeletons, Optimistic UI & Prefetch',
      depth: 'sota',
      summary:
        'Mask unavoidable network latency with layout-preserving skeletons, reversible optimistic mutations, speculative prefetching, and modern View Transitions.',
      terms: ['Skeleton screen', 'CLS', 'Optimistic UI', 'Rollback reconciliation', 'Speculative prefetch', 'View Transitions API'],
      slides: [
        {
          id: 'hci05-mask-statetrace',
          title: 'State Machine of a Safe Optimistic Mutation',
          subtitle: 'Updating the screen at 0 ms while staying strictly honest about server failure',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Optimistic 'Star Repository' Action With Conflict Rollback"
              columns={['Field', 'Value', 'Meaning']}
              steps={[
                {
                  label: '1. Idle',
                  summary: 'User sees baseline confirmed server state.',
                  status: 'normal',
                  state: { uiStarred: 'false (★ 1,240)', serverConfirmed: 'false (★ 1,240)', pendingQueue: '0 ops', toast: 'none' },
                },
                {
                  label: '2. Click (0 ms)',
                  summary: 'UI mutates immediately — perceived latency stays inside the 100 ms instant band.',
                  status: 'ok',
                  state: { uiStarred: 'true (★ 1,241)', serverConfirmed: 'false (★ 1,240)', pendingQueue: '1 op (idempotency-key: #k9)', toast: 'none (subtle sync badge)' },
                },
                {
                  label: '3a. Server 200 OK',
                  summary: 'Authoritative count reconciles seamlessly (no flash or jump).',
                  status: 'ok',
                  state: { uiStarred: 'true (★ 1,242)', serverConfirmed: 'true (★ 1,242)', pendingQueue: '0 ops', toast: 'none' },
                },
                {
                  label: '3b. Server 500 Fault',
                  summary: 'Clean rollback restores confirmed value AND gives actionable retry — never silently drops user intent.',
                  status: 'fault',
                  state: { uiStarred: 'false (★ 1,240)', serverConfirmed: 'false (★ 1,240)', pendingQueue: '0 ops', toast: 'Could not save star — Retry' },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Optimistic UI turns a 450 ms round-trip into a <strong>0 ms visual echo</strong> — provided the action has a high success rate (&gt; 98%), low blast radius, and clean rollback. Never apply optimistic UI to irreversible financial transfers, destructive deletions, or actions where showing premature “Confirmed” could trigger dangerous downstream human decisions.
              </p>
              <p>
                Notice the <strong>idempotency key</strong> in Step 2: if a flaky mobile connection retries the request, the server increments the star counter once, not twice.
              </p>
            </>
          ),
        },
        {
          id: 'hci05-mask-sota',
          title: '2024–2026 Masking Patterns & Staff Production Triage',
          subtitle: 'Choosing between skeletons, optimistic mutations, speculation rules, and blocking modals',
          tag: 'SOTA & Triage',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Latency Masking Decision Matrix</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                        <th style={{ padding: '6px 8px' }}>Technique</th>
                        <th style={{ padding: '6px 8px' }}>Best Latency Band</th>
                        <th style={{ padding: '6px 8px' }}>Key Invariant</th>
                        <th style={{ padding: '6px 8px' }}>Common Failure Mode</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '6px 8px', fontWeight: 650 }}>Skeleton Screen</td>
                        <td style={{ padding: '6px 8px' }}>300 ms – 3 s (reads)</td>
                        <td style={{ padding: '6px 8px' }}>Matches final box height (CLS ≈ 0)</td>
                        <td style={{ padding: '6px 8px' }}>Generic rectangles that jump when real rows load</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '6px 8px', fontWeight: 650 }}>Optimistic UI</td>
                        <td style={{ padding: '6px 8px' }}>100 ms – 2 s (writes)</td>
                        <td style={{ padding: '6px 8px' }}>Reversible + &gt;98% success + rollback</td>
                        <td style={{ padding: '6px 8px' }}>Silently swallows 500 errors; user loses work</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '6px 8px', fontWeight: 650 }}>Speculation Rules / Hover Prefetch</td>
                        <td style={{ padding: '6px 8px' }}>150 ms – 1.5 s (nav)</td>
                        <td style={{ padding: '6px 8px' }}>Bounded cache + read-only GETs only</td>
                        <td style={{ padding: '6px 8px' }}>Over-fetching blows mobile data / backend QPS</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '6px 8px', fontWeight: 650 }}>Async Job + Toast</td>
                        <td style={{ padding: '6px 8px' }}>&gt; 10 s (exports / builds)</td>
                        <td style={{ padding: '6px 8px' }}>Persistent job status + cancel control</td>
                        <td style={{ padding: '6px 8px' }}>Modal blocks entire workspace during export</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <Callout kind="research" title="2024–2026 Web & App SOTA">
                    Chromium <strong>Speculation Rules API</strong> prerenders likely next pages during hover/pointer-down, cutting navigation LCP to near-zero. Paired with the <strong>View Transitions API</strong> and React 19 <code>useOptimistic</code>, continuity survives network hops without jarring blank frames.
                  </Callout>
                  <Callout kind="pitfall" title="Production Incident: Optimistic Ghost Rows">
                    A team enabled optimistic deletes without storing the deleted record snapshot. When a rate-limit 429 fired, the row stayed vanished locally until manual refresh, convincing support agents the database had dropped records.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every masking technique trades off perceived speed against engineering honesty. Skeleton screens shine for <em>reads</em> because they reserve exact geometry (preventing Cumulative Layout Shift, CLS) and give users an advance map of the page structure. Optimistic UI shines for <em>reversible writes</em> like likes, toggles, and draft reorders.
              </p>
              <p>
                Staff triage question whenever a product feels “laggy”: (1) Can we cut real work or move it off the main thread? (2) Can we prefetch during idle/hover intent? (3) Can we render optimistically with safe rollback? (4) If none apply and wait exceeds 10 s, make it asynchronous.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
